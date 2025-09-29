"use client";
import React, { useState } from "react";

const ContactPage = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const res = await fetch("/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
      }),
    });

    if (res.ok) {
      setStatus("✅ Message sent successfully!");
      e.currentTarget.reset();
    } else {
      setStatus("❌ Failed to send message. Try again later.");
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-green-700 mb-6">Contact Me</h1>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
        <input
          name="name"
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded"
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          className="w-full p-3 border rounded h-32"
          required
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        >
          Send Message
        </button>
      </form>
      {status && <p className="mt-4">{status}</p>}
    </div>
  );
};

export default ContactPage;
