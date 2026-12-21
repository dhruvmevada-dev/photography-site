"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, MapPin, Send } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Say Hello
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight text-obsidian sm:text-5xl">
              Leave a <span className="text-obsidian/45">Quick Note</span>
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-obsidian/75 sm:text-base">
              I don’t take on paid shoots or client bookings, but I always love
              connecting with fellow photography enthusiasts, travelers, or
              anyone who enjoyed a frame or story here.
            </p>

            <div className="mt-8 space-y-4 border-t border-obsidian/10 pt-6 text-sm">
              <div className="flex items-center gap-3 text-obsidian/85">
                <Mail className="h-4 w-4 text-emerald-accent" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-emerald-accent"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-obsidian/85">
                <MapPin className="h-4 w-4 text-emerald-accent" />
                <span>{siteConfig.location}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-obsidian/12 bg-cream-soft p-6 shadow-sm sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-accent" />
                  <h2 className="mt-4 font-display text-2xl font-bold text-obsidian">
                    Note Sent
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    Thanks for stopping by and writing—I appreciate it!
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full bg-obsidian px-6 py-2.5 text-xs font-semibold text-cream"
                  >
                    Write Another Note
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                      >
                        Your Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        required
                        type="text"
                        placeholder="Maya"
                        className="mt-2 w-full rounded-xl border border-obsidian/15 bg-cream px-4 py-3 text-sm text-obsidian focus:border-emerald-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="maya@example.com"
                        className="mt-2 w-full rounded-xl border border-obsidian/15 bg-cream px-4 py-3 text-sm text-obsidian focus:border-emerald-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Which photo caught your eye, or just say hi..."
                      className="mt-2 w-full rounded-xl border border-obsidian/15 bg-cream px-4 py-3 text-sm text-obsidian focus:border-emerald-accent focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-accent px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-bright sm:w-auto"
                  >
                    <span>Send Note</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
