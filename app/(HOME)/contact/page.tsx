"use client";

import { useAura } from "@/app/(context)/AuraContext";
import AnimatedBottle from "@/components/ui/AnimatedBottle";
import { useEffect, useRef, useState } from "react";
function useVisible(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}
export default function ContactSection() {
  const { brandData } = useAura();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<any>({});
  const { ref: heroRef, visible: heroVisible } = useVisible(0.1);
  // const { ref: valuesRef, visible: valuesVisible } = useVisible(0.2);
  // const { ref: originsRef, visible: originsVisible } = useVisible(0.1);

  const validate = () => {
    const err: any = {};

    if (!formData.name) err.name = "Required";
    if (!formData.email) err.email = "Required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      err.email = "Invalid email";
    if (!formData.subject) err.subject = "Required";
    if (!formData.message) err.message = "Required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!validate()) return;

    console.log("Form Data:", formData);
  };

  return (
    <section className="w-full text-white">
      {/* 🔥 Banner */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-aura-deep via-aura-navy to-aura-dark" />

        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-3"
          style={{
            backgroundImage: `linear-gradient(rgba(14, 165, 233, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(14, 165, 233, 0.15) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Large decorative text */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-bold text-center pointer-events-none select-none whitespace-nowrap"
          style={{
            fontSize: "clamp(6rem, 15vw, 14rem)",
            color: "rgba(14, 165, 233, 0.02)",
            letterSpacing: "0.1em",
          }}
        >
          CONNECT
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="section-label justify-center mb-6">CONNECT</div>
          <h1
            className="font-display font-bold text-white leading-none mb-6"
            style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}
          >
            <span className="gradient-text">Connect</span> With Us
          </h1>
          <p className="font-body text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Whether you're a distributor, partner, or enthusiast — we’d love to
            hear from you. Discover the craft, passion, and precision behind
            every bottle.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aura-cyan/30 to-transparent" />
      </section>

      {/* 🔥 Main Content */}

      <div
        className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20"
        ref={heroRef}
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div
              className="section-label mb-6"
              style={{
                opacity: heroVisible ? 1 : 0,
                transition: "all 0.8s ease 0.2s",
              }}
            >
              Est. {brandData.founded}
            </div>
            <h1
              className="font-display font-bold text-white leading-none mb-6"
              style={{
                fontSize: "clamp(3rem, 6vw, 4rem)",
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? "translateY(0)" : "translateY(40px)",
                transition: "all 0.9s ease 0.3s",
              }}
            >
              Visit Our <span className="gradient-text">Distillery</span>
            </h1>
            <p
              className="font-body text-slate-400 text-lg leading-relaxed mb-8"
              style={{
                opacity: heroVisible ? 1 : 0,
                transition: "all 0.8s ease 0.5s",
              }}
            >
              Experience our collection firsthand. From handcrafted spirits to
              refined blends, every detail is curated for those who appreciate
              depth and character.
            </p>
            <div
              className="font-display italic text-2xl text-white border-l-2 border-aura-cyan pl-6"
              style={{
                opacity: heroVisible ? 1 : 0,
                transition: "all 0.8s ease 0.7s",
              }}
            >
              {/* Address */}
              <div className="space-y-1 text-base text-gray-300">
                <p>
                  <span className="text-white">Aura Spirits House</span>
                </p>
                <p>Durbar Marg, Kathmandu, Nepal</p>
                <p>📞 +977 9800000000</p>
                <p>✉ contact@auraspirits.com</p>
              </div>

              {/* Hours */}
              <div className="mt-8 text-base">
                <p className="text-gray-400 uppercase tracking-widest mb-2">
                  Opening Hours
                </p>
                <p className="text-gray-300">Mon – Sat: 10:00 AM – 10:00 PM</p>
                <p className="text-gray-300">Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Visual representation */}
          {/* RIGHT: Form */}
          <form
            onSubmit={handleSubmit}
            className="p-10 backdrop-blur-xl border border-[#1d6fa8]/30 shadow-2xl rounded-md"
            style={{
              opacity: heroVisible ? 1 : 0,
              transition: "all 0.8s ease 0.2s",
              background:
                "linear-gradient(145deg, rgba(10,22,40,0.8), rgba(13,34,64,0.6))",
            }}
          >
            <Input
              label="Full Name"
              name="name"
              value={formData.name}
              setFormData={setFormData}
              error={errors.name}
            />

            <Input
              label="Email Address"
              name="email"
              value={formData.email}
              setFormData={setFormData}
              error={errors.email}
            />

            <Input
              label="Subject"
              name="subject"
              value={formData.subject}
              setFormData={setFormData}
              error={errors.subject}
            />

            {/* Message */}
            <div className="mb-6">
              <label className="block text-sm text-gray-300 mb-2">
                Message
              </label>
              <textarea
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full bg-transparent border border-[#1d6fa8]/40 px-4 py-3 text-gray-200 focus:outline-none focus:border-[#0ea5e9] rounded-md"
              />
              {errors.message && (
                <p className="text-red-400 text-xs mt-1">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="btn-primary w-full justify-center mt-6"
            >
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* Reusable Input */
function Input({ label, name, value, setFormData, error }: any) {
  return (
    <div className="mb-6">
      <label className="block text-sm text-gray-300 mb-2">{label}</label>
      <input
        value={value}
        onChange={(e) =>
          setFormData((prev: any) => ({
            ...prev,
            [name]: e.target.value,
          }))
        }
        className="w-full bg-transparent border border-[#1d6fa8]/40 px-4 py-3 text-gray-200 focus:outline-none focus:border-[#0ea5e9] rounded-md"
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}
