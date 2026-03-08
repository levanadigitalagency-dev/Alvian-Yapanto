"use client";

import { useState } from "react";
import { ArrowRight, Github, Instagram, Linkedin, CheckCircle, Loader2, AlertCircle } from "lucide-react";

export interface SocialLinks {
  github: string;
  instagram: string;
  linkedin: string;
  twitter: string;
}

type Status = "idle" | "loading" | "success" | "error";

export default function Contact({ social }: { social: SocialLinks }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        const data = await res.json();
        setErrorMsg(data.error ?? "Failed to send message.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  };

  const inputClass =
    "w-full bg-[#ececec] outline-none rounded-lg px-4 py-3 text-[#333333] placeholder-[#aaa] text-base focus:ring-2 focus:ring-[#333333]/30 transition";
  const isLoading = status === "loading";

  return (
    <section id="contact" className="relative w-full py-10 px-4">

      {/* Mobile Layout */}
      <div className="flex flex-col md:hidden gap-5">

        {/* Header */}
        <div>
          <p className="text-[#333333] font-medium text-base mb-1">Contact me</p>
          <h2 className="text-3xl font-bold text-[#333333] tracking-tight mb-2 leading-tight">
            Get in touch
          </h2>
          <p className="text-[#555555] text-base leading-relaxed mb-4">
            Need academic support or want to discuss your thesis requirements?
            Send a message and I will respond personally.
          </p>
          {/* Social Icons */}
          <div className="flex flex-row items-center gap-5">
            {social.github && (
              <a href={social.github} target="_blank" rel="noopener noreferrer" className="text-[#333333] hover:text-zinc-500 transition">
                <Github size={22} strokeWidth={2} />
              </a>
            )}
            {social.instagram && (
              <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="text-[#333333] hover:text-zinc-500 transition">
                <Instagram size={22} strokeWidth={2} />
              </a>
            )}
            {social.linkedin && (
              <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#333333] hover:text-zinc-500 transition">
                <Linkedin size={22} strokeWidth={2} />
              </a>
            )}
            {social.twitter && (
              <a href={social.twitter} target="_blank" rel="noopener noreferrer" className="text-[#333333] hover:text-zinc-500 transition font-bold text-base leading-none">
                𝕏
              </a>
            )}
          </div>
        </div>

        {/* Form */}
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1.5">
            <label className="text-[#333333] font-medium text-base">Name</label>
            <input type="text" placeholder="John Doe" value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className={inputClass} required disabled={isLoading} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[#333333] font-medium text-base">Email</label>
            <input type="email" placeholder="example@gmail.com" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              className={inputClass} required disabled={isLoading} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[#333333] font-medium text-base">How can i help you?</label>
            <textarea placeholder="Your Message..." rows={6} value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              className={`${inputClass} resize-none`} required disabled={isLoading} />
          </div>

          {status === "success" && (
            <div className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm font-medium">
              <CheckCircle className="w-5 h-5 shrink-0" />
              Thank you! Your message was sent. I&apos;ll respond shortly.
            </div>
          )}
          {status === "error" && (
            <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm font-medium">
              <AlertCircle className="w-5 h-5 shrink-0" />
              {errorMsg}
            </div>
          )}

          <div className="flex justify-start mt-1">
            <button type="submit" disabled={isLoading}
              className="flex items-center p-1 rounded-full bg-[#333333] group hover:bg-black transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed">
              <span className="bg-white text-[#333333] px-5 py-2.5 rounded-full text-base font-semibold group-hover:bg-gray-100 transition-colors min-w-[130px] text-center">
                {isLoading ? "Sending..." : "Send Message"}
              </span>
              <span className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full text-white">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
              </span>
            </button>
          </div>
        </form>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:grid grid-cols-2 gap-16 lg:gap-24 items-start">

        {/* Left: Info */}
        <div className="flex flex-col">
          <p className="text-[#333333] font-medium text-lg mb-5">Contact me</p>
          <h2 className="text-4xl font-semibold text-[#333333] tracking-tight mb-2.5 leading-tight">
            Get in touch
          </h2>
          <p className="text-[#333333] text-base leading-relaxed mb-5">
            Need academic support or want to discuss your thesis?<br />
            Send a message and I will respond personally.
          </p>
          {/* Social Icons */}
          <div className="flex flex-row items-center gap-5">
            {social.github && (
              <a href={social.github} target="_blank" rel="noopener noreferrer" className="text-[#333333] hover:text-zinc-500 transition">
                <Github size={22} strokeWidth={2} />
              </a>
            )}
            {social.instagram && (
              <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="text-[#333333] hover:text-zinc-500 transition">
                <Instagram size={22} strokeWidth={2} />
              </a>
            )}
            {social.linkedin && (
              <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#333333] hover:text-zinc-500 transition">
                <Linkedin size={22} strokeWidth={2} />
              </a>
            )}
            {social.twitter && (
              <a href={social.twitter} target="_blank" rel="noopener noreferrer" className="text-[#333333] hover:text-zinc-500 transition font-bold text-base leading-none">
                𝕏
              </a>
            )}
          </div>
        </div>

        {/* Right: Form */}
        <form className="flex flex-col gap-4 w-full" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1.5">
            <label className="text-[#333333] font-medium text-base">Name</label>
            <input type="text" placeholder="John Doe" value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className={inputClass} required disabled={isLoading} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[#333333] font-medium text-base">Email</label>
            <input type="email" placeholder="example@gmail.com" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              className={inputClass} required disabled={isLoading} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[#333333] font-medium text-base">How can i help you?</label>
            <textarea placeholder="Your Message..." rows={6} value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              className={`${inputClass} resize-none`} required disabled={isLoading} />
          </div>

          {status === "success" && (
            <div className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm font-medium">
              <CheckCircle className="w-5 h-5 shrink-0" />
              Thank you! Your message was sent. I&apos;ll respond shortly.
            </div>
          )}
          {status === "error" && (
            <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm font-medium">
              <AlertCircle className="w-5 h-5 shrink-0" />
              {errorMsg}
            </div>
          )}

          <div className="flex justify-start mt-1">
            <button type="submit" disabled={isLoading}
              className="flex items-center p-1 rounded-full bg-[#333333] group hover:bg-black transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed">
              <span className="bg-white text-[#333333] px-5 py-2.5 rounded-full text-base font-semibold group-hover:bg-gray-100 transition-colors min-w-[130px] text-center">
                {isLoading ? "Sending..." : "Send Message"}
              </span>
              <span className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full text-white">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
              </span>
            </button>
          </div>
        </form>

      </div>

    </section>
  );
}
