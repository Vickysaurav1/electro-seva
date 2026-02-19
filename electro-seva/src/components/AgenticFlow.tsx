"use client";

import { useMemo, useState } from "react";

const WHATSAPP_NUMBER = "918292265878";

const devices = [
  "Air Conditioner",
  "Television",
  "Refrigerator",
  "Washing Machine",
  "Heater",
  "Cooler",
  "Microwave",
  "Water Purifier",
  "Mixer/Grinder",
  "Laptop/PC",
  "Mobile Phone",
  "Inverter",
  "Other",
];

type Step = 1 | 2 | 3 | 4;

type FormState = {
  device: string;
  serviceType: string;
  issue: string;
  address: string;
  whatsapp: string;
};

const initialState: FormState = {
  device: "",
  serviceType: "",
  issue: "",
  address: "",
  whatsapp: "",
};

export default function AgenticFlow() {
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormState>(initialState);
  const [confirmed, setConfirmed] = useState(false);
  const [ripple, setRipple] = useState(false);

  const whatsappUrl = useMemo(() => {
    const message =
      `New service request:\n` +
      `Device: ${form.device}\n` +
      `Service type: ${form.serviceType}\n` +
      `Issue: ${form.issue}\n` +
      `Address: ${form.address}\n` +
      `WhatsApp: ${form.whatsapp}\n\n` +
      `Please assign a technician.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }, [form]);

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const canContinueStep1 = form.device.trim().length > 0;
  const canContinueStep2 = form.serviceType.trim().length > 0;
  const canContinueStep3 = form.issue.trim().length > 5;
  const canContinueStep4 =
    form.address.trim().length > 5 && form.whatsapp.trim().length >= 10;

  const resetFlow = () => {
    setForm(initialState);
    setStep(1);
    setConfirmed(false);
    setRipple(false);
  };

  return (
    <section className="flow">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-orbit" aria-hidden="true" />
      <div className="bg-spark" aria-hidden="true" />
      <div className="flow-shell">
        <header className="site-header">
          <div className="logo-wordmark">Electro Seva</div>
          <div className="header-copy">
            <span className="flow-badge">Electro Seva • Bettiah</span>
            <h1>Repair help that feels effortless.</h1>
            <p>
              A calm, guided flow for your appliances. We listen first, then
              send the right technician.
            </p>
          </div>
          <div className="header-actions">
            <a className="btn btn-outline" href="tel:+918292265878">
              Call now
            </a>
            <a
              className="btn btn-solid"
              href="https://wa.me/918292265878"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </header>

        <div className={`flow-card ${ripple ? "card-ripple" : ""}`}>
          <span className="signal-line" aria-hidden="true" />
          <div className="progress-track" aria-hidden="true">
            <span
              className="progress-fill"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
          <div className="flow-steps">Step {step} of 4</div>

          {step === 1 && (
            <div className="flow-step">
              <h2>What do you want to get repaired?</h2>
              <div className="chip-grid">
                {devices.map((item) => (
                  <button
                    key={item}
                    type="button"
                  className={
                    form.device === item
                      ? "chip chip-active"
                      : "chip"
                  }
                  onClick={() => updateField("device", item)}
                >
                  {item}
                </button>
                ))}
              </div>
              <div className="flow-actions">
                <button
                  className="btn btn-solid"
                  type="button"
                  disabled={!canContinueStep1}
                  onClick={() => setStep(2)}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flow-step">
              <h2>What kind of help do you need?</h2>
              <div className="chip-grid">
                {[
                  "Servicing / Maintenance",
                  "Repair / Fix issue",
                  "Installation",
                  "Other",
                ].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={
                      form.serviceType === item
                        ? "chip chip-active"
                        : "chip"
                    }
                    onClick={() => updateField("serviceType", item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <div className="flow-actions">
                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() => setStep(1)}
                >
                  Back
                </button>
                <button
                  className="btn btn-solid"
                  type="button"
                  disabled={!canContinueStep2}
                  onClick={() => setStep(3)}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flow-step">
              <h2>Describe the problem briefly.</h2>
              <label>
                Problem details
                <textarea
                  value={form.issue}
                  onChange={(event) => updateField("issue", event.target.value)}
                  placeholder="Example: AC not cooling, TV no display, noise, leakage"
                  rows={4}
                />
              </label>
              <div className="flow-actions">
                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() => setStep(2)}
                >
                  Back
                </button>
                <button
                  className="btn btn-solid"
                  type="button"
                  disabled={!canContinueStep3}
                  onClick={() => setStep(4)}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flow-step">
              <h2>Where should we send the technician?</h2>
              <label>
                Service address
                <input
                  value={form.address}
                  onChange={(event) => updateField("address", event.target.value)}
                  placeholder="Area, landmark, house number"
                />
              </label>
              <label>
                Mobile / WhatsApp number
                <input
                  value={form.whatsapp}
                  onChange={(event) =>
                    updateField("whatsapp", event.target.value)
                  }
                  placeholder="10-digit mobile number"
                />
              </label>
              <div className="summary">
                <div>
                  <span>Device</span>
                  <strong>{form.device}</strong>
                </div>
                <div>
                  <span>Service type</span>
                  <strong>{form.serviceType}</strong>
                </div>
                <div>
                  <span>Issue</span>
                  <strong>{form.issue}</strong>
                </div>
              </div>
              <div className="flow-actions">
                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() => setStep(3)}
                >
                  Back
                </button>
                <a
                  className="btn btn-solid"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => {
                    setRipple(true);
                    setConfirmed(true);
                    window.setTimeout(() => setRipple(false), 600);
                  }}
                >
                  Submit request
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="flow-footer">
          <p>Need help right now? WhatsApp us at 8292265878.</p>
        </div>
      </div>

      {confirmed && (
        <div className="modal">
          <div className="modal-card">
            <h2>Service request sent!</h2>
            <p>
              We have received your request. Our team will call you within 30
              minutes to confirm the visit.
            </p>
            <button className="btn btn-solid" type="button" onClick={resetFlow}>
              Done
            </button>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <h3>Electro Seva</h3>
            <p>
              Doorstep repairs for Bettiah. Simple, trusted, and human.
            </p>
          </div>
          <div>
            <h4>Service hours</h4>
            <p>Mon – Sun • 9:00 AM – 8:00 PM</p>
          </div>
          <div>
            <h4>Contact</h4>
            <p>Call/WhatsApp: 8292265878</p>
          </div>
        </div>
        <p className="footer-note">
          © 2026 Electro Seva. All rights reserved.
        </p>
      </footer>
    </section>
  );
}
