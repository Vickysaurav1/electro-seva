"use client";

import { useMemo } from "react";

const WHATSAPP_NUMBER = "7779931663"; // Electro Seva WhatsApp number

const devices = [
  "Air Conditioner",
  "Television",
  "Refrigerator",
  "Washing Machine",
  "Heater",
  "Cooler",
  "Microwave",
  "Other",
];

export default function RequestForm() {
  const whatsappBase = useMemo(() => `https://wa.me/${WHATSAPP_NUMBER}`, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message =
      `New service request:\n` +
      `Name: ${formData.get("name")}\n` +
      `Phone: ${formData.get("phone")}\n` +
      `Address: ${formData.get("address")}\n` +
      `Device: ${formData.get("device")}\n` +
      `Issue: ${formData.get("issue")}` +
      (formData.get("time")
        ? `\nPreferred time: ${formData.get("time")}`
        : "") +
      "\n\nPlease assign a technician.";

    const url = `${whatsappBase}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
  };

  return (
    <>
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" placeholder="Your full name" required />
      </label>
      <label>
        Phone number
        <input name="phone" placeholder="10-digit mobile number" required />
      </label>
      <label>
        Address
        <input name="address" placeholder="Area, street, landmark" required />
      </label>
      <label>
        Device
        <select name="device" required>
          <option value="">Select a device</option>
          {devices.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label>
        Problem details
        <textarea
          name="issue"
          rows={3}
          placeholder="Example: AC not cooling properly"
          required
        />
      </label>
      <label>
        Preferred time (optional)
        <input name="time" placeholder="Today after 5 PM" />
      </label>
      <button className="btn btn-solid" type="submit">
        Send request on WhatsApp
      </button>
    </form>
    </>
  );
}
