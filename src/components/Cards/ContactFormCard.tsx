"use client";

import { motion } from "motion/react";
import { toast } from "sonner";
import { useState, useEffect } from "react";

import { BsSend, BsSendCheck } from "react-icons/bs";
import { Card } from "../ui/card";

export const ContactFormCard = () => {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [formValues, setFormValues] = useState({
    senderName: "",
    senderEmail: "",
    reasonToContact: "AI / ML Opportunity",
    senderMsg: "",
  });

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    const submittedEmail = formValues.senderEmail;

    const sendEmailPromise = new Promise(async (resolve, reject) => {
      try {
        const response = await fetch("/api/send", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            senderName: formValues.senderName,
            senderEmail: formValues.senderEmail,
            reasonToContact: formValues.reasonToContact,
            senderMsg: formValues.senderMsg,
          }),
        });

        const data = await response.json();

        if (response.ok) {
          setIsSent(true);
          setFormValues({
            senderName: "",
            senderEmail: "",
            reasonToContact: "AI / ML Opportunity",
            senderMsg: "",
          });
          resolve(data.message);
        } else {
          reject(new Error(data.error || "Failed to send message"));
        }
      } catch (error) {
        reject(error);
      } finally {
        setIsSending(false);
      }
    });

    toast.promise(sendEmailPromise, {
      loading: "Sending your message...",
      success: "Message received! I'll get back to you soon.",
      error: (error) => {
        if (error.message?.includes("not valid")) {
          return `The email address entered is not valid (${submittedEmail}). Please use a real email.`;
        }
        return (
          error.message ||
          "An error occurred while sending your message. Please try again later."
        );
      },
    });
  };

  useEffect(() => {
    if (!isSent) return;
    const timer = setTimeout(() => setIsSent(false), 3000);
    return () => clearTimeout(timer);
  }, [isSent]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormValues({
      ...formValues,
      [e.target.name]: e.target.value,
    });
  };

  const inputClass =
    "w-full px-4 py-3 text-sm rounded-xl bg-input/80 border border-border text-foreground placeholder:text-muted-foreground/70 outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all duration-200";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="glass-card rounded-2xl p-6 sm:p-7 gap-0">
        <h3 className="text-lg font-semibold font-nasalization text-foreground mb-5">
          Send a Message
        </h3>

        <form onSubmit={sendEmail} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="senderName"
                className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
              >
                Name
              </label>
              <input
                id="senderName"
                required
                type="text"
                placeholder="Your Name"
                name="senderName"
                onChange={handleChange}
                value={formValues.senderName}
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="senderEmail"
                className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
              >
                Email
              </label>
              <input
                id="senderEmail"
                required
                type="email"
                placeholder="you@example.com"
                name="senderEmail"
                onChange={handleChange}
                value={formValues.senderEmail}
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reasonToContact"
              className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
            >
              Reason
            </label>
            <select
              id="reasonToContact"
              required
              name="reasonToContact"
              onChange={handleChange}
              value={formValues.reasonToContact}
              className={inputClass}
            >
              <option className="bg-[#0d121f] text-slate-100" value="AI / ML Opportunity">
                AI / ML Opportunity
              </option>
              <option className="bg-[#0d121f] text-slate-100" value="Project inquiries">
                Project Inquiry
              </option>
              <option className="bg-[#0d121f] text-slate-100" value="Collaboration request">
                Collaboration Request
              </option>
              <option className="bg-[#0d121f] text-slate-100" value="General inquiries">
                General Inquiry
              </option>
              <option className="bg-[#0d121f] text-slate-100" value="Feedback/Question">
                Feedback / Question
              </option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="senderMsg"
              className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
            >
              Message
            </label>
            <textarea
              id="senderMsg"
              placeholder="Tell me about the role, project, or idea..."
              rows={4}
              name="senderMsg"
              onChange={handleChange}
              value={formValues.senderMsg}
              required
              className={`${inputClass} resize-none`}
            />
          </div>

          <motion.button
            type="submit"
            disabled={isSending}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full btn-primary px-6 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSending ? (
              <>
                <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                Sending...
              </>
            ) : isSent ? (
              <>
                <BsSendCheck className="w-4 h-4" />
                Sent!
              </>
            ) : (
              <>
                <BsSend className="w-4 h-4" />
                Send Message
              </>
            )}
          </motion.button>
        </form>
      </Card>
    </motion.div>
  );
};
