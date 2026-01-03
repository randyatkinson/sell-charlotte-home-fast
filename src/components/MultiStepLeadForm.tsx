"use client";

import { useMemo, useState } from "react";

type Reason =
  | "Foreclosure"
  | "Inherited"
  | "Divorce"
  | "Repairs Needed"
  | "Tired Landlord / Tenants"
  | "Job Relocation"
  | "Other";

type Condition = "Great" | "Needs Minor Repairs" | "Needs Major Repairs" | "Not Sure";

type FormState = {
  address: string;
  reason: Reason | "";
  condition: Condition | "";
  name: string;
  phone: string;
  email: string;
  timeline: string;
  notes: string;
  sourcePage: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidPhone(phone: string) {
  // loose US validation; accept digits, spaces, (), -, +.
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10;
}

export default function MultiStepLeadForm({
  title = "Get Your Fair Cash Offer",
  subtitle = "Answer a few quick questions. No obligation. No pressure.",
  sourcePage = "",
}: {
  title?: string;
  subtitle?: string;
  sourcePage?: string;
}) {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const [data, setData] = useState<FormState>({
    address: "",
    reason: "",
    condition: "",
    name: "",
    phone: "",
    email: "",
    timeline: "",
    notes: "",
    sourcePage,
  });

  const progress = useMemo(() => Math.round((step / 4) * 100), [step]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  function next() {
    setErrorMsg("");

    // per-step validation
    if (step === 1) {
      if (!data.address.trim()) return setErrorMsg("Please enter the property address.");
    }
    if (step === 2) {
      if (!data.reason) return setErrorMsg("Please select a reason.");
    }
    if (step === 3) {
      if (!data.condition) return setErrorMsg("Please select the property condition.");
    }
    if (step === 4) {
      if (!data.name.trim()) return setErrorMsg("Please enter your name.");
      if (!isValidPhone(data.phone)) return setErrorMsg("Please enter a valid phone number.");
      if (data.email.trim() && !isValidEmail(data.email)) {
        return setErrorMsg("Please enter a valid email (or leave it blank).");
      }
    }

    setStep((s) => Math.min(4, s + 1));
  }

  function back() {
    setErrorMsg("");
    setStep((s) => Math.max(1, s - 1));
  }

  async function submit() {
    setErrorMsg("");

    // final validation (step 4)
    if (!data.address.trim()) return setErrorMsg("Please enter the property address.");
    if (!data.reason) return setErrorMsg("Please select a reason.");
    if (!data.condition) return setErrorMsg("Please select the property condition.");
    if (!data.name.trim()) return setErrorMsg("Please enter your name.");
    if (!isValidPhone(data.phone)) return setErrorMsg("Please enter a valid phone number.");
    if (data.email.trim() && !isValidEmail(data.email)) {
      return setErrorMsg("Please enter a valid email (or leave it blank).");
    }

    try {
      setStatus("submitting");

      const form = new FormData();
      form.append("address", data.address);
      form.append("reason", data.reason);
      form.append("condition", data.condition);
      form.append("name", data.name);
      form.append("phone", data.phone);
      form.append("email", data.email);
      form.append("timeline", data.timeline);
      form.append("notes", data.notes);
      form.append("sourcePage", data.sourcePage || window.location.pathname);

      const res = await fetch("/api/lead", {
        method: "POST",
        body: form,
      });

      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(txt || "Request failed");
      }

      setStatus("success");
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setErrorMsg("Something went wrong submitting the form. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center">Request Received ✅</h2>
        <p className="mt-4 text-center text-gray-600">
          Thanks! We’ll review your info and reach out ASAP.
        </p>

        <div className="mt-6 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div><b>Address:</b> {data.address}</div>
          <div><b>Reason:</b> {data.reason}</div>
          <div><b>Condition:</b> {data.condition}</div>
          <div><b>Name:</b> {data.name}</div>
          <div><b>Phone:</b> {data.phone}</div>
          {data.email ? <div><b>Email:</b> {data.email}</div> : null}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">{title}</h2>
          <p className="mt-2 text-gray-600">{subtitle}</p>
        </div>
        <div className="text-sm text-gray-600 whitespace-nowrap">{progress}%</div>
      </div>

      <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
        <div className="h-2 bg-green-600 rounded-full" style={{ width: `${progress}%` }} />
      </div>

      {errorMsg ? (
        <div className="mt-6 bg-red-50 border border-red-200 text-red-700 rounded-lg p-4">
          {errorMsg}
        </div>
      ) : null}

      {/* Step Content */}
      <div className="mt-6">
        {step === 1 ? (
          <div>
            <h3 className="text-lg font-semibold">Step 1: Property Address</h3>
            <input
              value={data.address}
              onChange={(e) => update("address", e.target.value)}
              placeholder="123 Main St, Charlotte, NC"
              className="mt-3 w-full border border-gray-300 rounded-md px-4 py-3"
            />
            <p className="mt-2 text-sm text-gray-500">
              We’ll use this to estimate a fair cash offer.
            </p>
          </div>
        ) : null}

        {step === 2 ? (
          <div>
            <h3 className="text-lg font-semibold">Step 2: Why are you selling?</h3>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {(
                [
                  "Foreclosure",
                  "Inherited",
                  "Divorce",
                  "Repairs Needed",
                  "Tired Landlord / Tenants",
                  "Job Relocation",
                  "Other",
                ] as Reason[]
              ).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => update("reason", r)}
                  className={`text-left border rounded-lg px-4 py-3 hover:border-green-600 ${
                    data.reason === r ? "border-green-600 bg-green-50" : "border-gray-300 bg-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div>
            <h3 className="text-lg font-semibold">Step 3: Property condition</h3>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {( ["Great","Needs Minor Repairs","Needs Major Repairs","Not Sure"] as Condition[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => update("condition", c)}
                  className={`text-left border rounded-lg px-4 py-3 hover:border-green-600 ${
                    data.condition === c ? "border-green-600 bg-green-50" : "border-gray-300 bg-white"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700">Ideal timeline (optional)</label>
              <input
                value={data.timeline}
                onChange={(e) => update("timeline", e.target.value)}
                placeholder="ASAP / 30 days / 60+ days"
                className="mt-2 w-full border border-gray-300 rounded-md px-4 py-3"
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700">Notes (optional)</label>
              <textarea
                value={data.notes}
                onChange={(e) => update("notes", e.target.value)}
                placeholder="Anything we should know?"
                className="mt-2 w-full border border-gray-300 rounded-md px-4 py-3 min-h-[110px]"
              />
            </div>
          </div>
        ) : null}

        {step === 4 ? (
          <div>
            <h3 className="text-lg font-semibold">Step 4: Where should we reach you?</h3>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                value={data.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your name"
                className="w-full border border-gray-300 rounded-md px-4 py-3"
              />
              <input
                value={data.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="Phone number"
                className="w-full border border-gray-300 rounded-md px-4 py-3"
              />
            </div>

            <input
              value={data.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="Email (optional)"
              className="mt-4 w-full border border-gray-300 rounded-md px-4 py-3"
            />

            <p className="mt-3 text-sm text-gray-500">
              Your info is secure and never shared.
            </p>
          </div>
        ) : null}
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={back}
          disabled={step === 1 || status === "submitting"}
          className={`px-4 py-2 rounded-md border ${
            step === 1 ? "opacity-40 cursor-not-allowed" : "hover:border-gray-500"
          }`}
        >
          Back
        </button>

        {step < 4 ? (
          <button
            type="button"
            onClick={next}
            className="px-6 py-3 rounded-md bg-green-600 hover:bg-green-700 text-white font-semibold"
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={status === "submitting"}
            className="px-6 py-3 rounded-md bg-green-600 hover:bg-green-700 text-white font-semibold disabled:opacity-60"
          >
            {status === "submitting" ? "Submitting..." : "Get My Cash Offer"}
          </button>
        )}
      </div>
    </div>
  );
}
