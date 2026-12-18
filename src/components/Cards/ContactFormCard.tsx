"use client";

import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { useState, useEffect, useRef } from "react";

import { BsSend, BsSendCheck } from "react-icons/bs";
import { FaArrowRight, FaArrowLeft, FaCheck } from "react-icons/fa6";
import { Card } from "../ui/card";

const STEPS = [
  {
    key: "senderName" as const,
    label: "Name",
    question: "First, what's your name?",
    placeholder: "Enter your full name",
  },
  {
    key: "senderEmail" as const,
    label: "Email",
    question: "What's your email address?",
    placeholder: "you@example.com",
  },
  {
    key: "reasonToContact" as const,
    label: "Purpose",
    question: "What is the purpose of reaching out?",
    placeholder: "e.g. AI / ML role, project inquiry, collaboration...",
  },
  {
    key: "senderMsg" as const,
    label: "Message",
    question: "Anything else you'd like to say?",
    placeholder: "Share details about the role, project, or message...",
  },
];

const PURPOSE_SUGGESTIONS = [
  "AI / ML Opportunity",
  "Project Inquiry",
  "Collaboration",
  "Say Hello",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactFormCard = () => {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [stepError, setStepError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [formValues, setFormValues] = useState({
    senderName: "",
    senderEmail: "",
    reasonToContact: "",
    senderMsg: "",
  });

  const inputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const hasInteractedRef = useRef(false);

  useEffect(() => {
    // Only focus when user actively navigates between steps — never on initial page load
    // (otherwise the browser auto-scrolls the page down to the Contact section).
    if (!hasInteractedRef.current) return;
    const timer = setTimeout(() => {
      if (step < 3) {
        inputRef.current?.focus({ preventScroll: true });
      } else {
        textareaRef.current?.focus({ preventScroll: true });
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => {
    if (!isSent) return;
    const timer = setTimeout(() => {
      setIsSent(false);
      setStep(0);
      setDirection(-1);
    }, 3500);
    return () => clearTimeout(timer);
  }, [isSent]);

  const currentStep = STEPS[step];

  const validateStep = (index: number): string => {
    const value = formValues[STEPS[index].key].trim();
    if (!value) {
      if (index === 0) return "Please enter your name.";
      if (index === 1) return "Please enter your email address.";
      if (index === 2) return "Please describe your purpose.";
      return "Please write a short message before sending.";
    }
    if (index === 1 && !EMAIL_REGEX.test(value)) {
      return "Please enter a valid email address.";
    }
    return "";
  };

  const handleNext = () => {
    const error = validateStep(step);
    if (error) {
      setStepError(error);
      return;
    }
    setStepError("");
    if (step < STEPS.length - 1) {
      hasInteractedRef.current = true;
      setDirection(1);
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStepError("");
    if (step > 0) {
      hasInteractedRef.current = true;
      setDirection(-1);
      setStep((prev) => prev - 1);
    }
  };

  const jumpToStep = (target: number) => {
    hasInteractedRef.current = true;
    if (target <= step) {
      setStepError("");
      setDirection(target < step ? -1 : 1);
      setStep(target);
      return;
    }
    for (let i = step; i < target; i++) {
      const error = validateStep(i);
      if (error) {
        setStepError(error);
        setStep(i);
        return;
      }
    }
    setStepError("");
    setDirection(1);
    setStep(target);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (stepError) setStepError("");
    setFormValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleNext();
    }
  };

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();

    // If not on final step yet, advance instead of submitting
    if (step < STEPS.length - 1) {
      handleNext();
      return;
    }

    const error = validateStep(step);
    if (error) {
      setStepError(error);
      return;
    }

    setStepError("");
    setIsSending(true);
    const submittedEmail = formValues.senderEmail.trim();

    const sendEmailPromise = new Promise(async (resolve, reject) => {
      try {
        const response = await fetch("/api/send", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            senderName: formValues.senderName.trim(),
            senderEmail: submittedEmail,
            reasonToContact: formValues.reasonToContact.trim(),
            senderMsg: formValues.senderMsg.trim(),
          }),
        });

        const data = await response.json();

        if (response.ok) {
          setIsSent(true);
          setFormValues({
            senderName: "",
            senderEmail: "",
            reasonToContact: "",
            senderMsg: "",
          });
          resolve(data.message);
        } else {
          reject(new Error(data.error || "Failed to send message"));
        }
      } catch (err) {
        reject(err);
      } finally {
        setIsSending(false);
      }
    });

    toast.promise(sendEmailPromise, {
      loading: "Sending your message...",
      success: "Message received! I'll get back to you soon.",
      error: (err) => {
        if (err.message?.includes("not valid")) {
          return `The email address entered is not valid (${submittedEmail}). Please use a real email.`;
        }
        return (
          err.message ||
          "An error occurred while sending your message. Please try again later."
        );
      },
    });
  };

  const inputClass =
    "w-full px-4 py-3.5 text-sm sm:text-base rounded-xl bg-input/80 border border-border text-foreground placeholder:text-muted-foreground/70 outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all duration-200";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="glass-card rounded-2xl p-6 sm:p-7 gap-0 overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/70 to-transparent" />

        {/* Header + Step Counter */}
        <div className="flex items-center justify-between gap-4 mb-5">
          <h3 className="text-lg font-semibold font-nasalization text-foreground">
            Send a Message
          </h3>
          {!isSent && (
            <span className="font-mono text-xs text-primary">
              Step {step + 1} of {STEPS.length}
            </span>
          )}
        </div>

        {/* Stepper Pills & Progress Bar */}
        <div className="space-y-3 mb-6">
          <div className="grid grid-cols-4 gap-2">
            {STEPS.map((item, idx) => {
              const isCompleted = isSent || idx < step;
              const isCurrent = !isSent && idx === step;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => !isSent && jumpToStep(idx)}
                  disabled={isSent}
                  className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-mono transition-all duration-200 border ${
                    isCurrent
                      ? "bg-primary/15 border-primary/60 text-primary"
                      : isCompleted
                        ? "bg-accent/10 border-accent/35 text-accent hover:bg-accent/20"
                        : "bg-card/50 border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isCompleted ? (
                    <FaCheck className="w-2.5 h-2.5 flex-shrink-0" />
                  ) : (
                    <span>{idx + 1}.</span>
                  )}
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="h-1 w-full rounded-full bg-border/60 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
              animate={{
                width: isSent
                  ? "100%"
                  : `${((step + 1) / STEPS.length) * 100}%`,
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        {/* Guided Form Body */}
        {isSent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-10 text-center space-y-3"
          >
            <div className="w-12 h-12 rounded-full bg-accent/15 border border-accent/40 text-accent mx-auto flex items-center justify-center">
              <BsSendCheck className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-foreground">
              Message Sent!
            </h4>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto">
              Thanks for reaching out. I&apos;ve received your note and will get
              back to you soon.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={sendEmail} noValidate className="space-y-5">
            <div className="min-h-[168px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentStep.key}
                  initial={{ opacity: 0, x: direction > 0 ? 24 : -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -24 : 24 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-3"
                >
                  <label
                    htmlFor={currentStep.key}
                    className="block text-base sm:text-lg font-semibold text-foreground"
                  >
                    {currentStep.question}
                  </label>

                  {step === 0 && (
                    <input
                      ref={inputRef}
                      id="senderName"
                      name="senderName"
                      type="text"
                      placeholder={currentStep.placeholder}
                      value={formValues.senderName}
                      onChange={handleChange}
                      onKeyDown={handleKeyDown}
                      autoComplete="name"
                      className={inputClass}
                    />
                  )}

                  {step === 1 && (
                    <input
                      ref={inputRef}
                      id="senderEmail"
                      name="senderEmail"
                      type="email"
                      placeholder={currentStep.placeholder}
                      value={formValues.senderEmail}
                      onChange={handleChange}
                      onKeyDown={handleKeyDown}
                      autoComplete="email"
                      className={inputClass}
                    />
                  )}

                  {step === 2 && (
                    <div className="space-y-3">
                      <input
                        ref={inputRef}
                        id="reasonToContact"
                        name="reasonToContact"
                        type="text"
                        placeholder={currentStep.placeholder}
                        value={formValues.reasonToContact}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                        className={inputClass}
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {PURPOSE_SUGGESTIONS.map((suggestion) => (
                          <button
                            key={suggestion}
                            type="button"
                            onClick={() => {
                              setStepError("");
                              setFormValues((prev) => ({
                                ...prev,
                                reasonToContact: suggestion,
                              }));
                            }}
                            className={`text-[11px] font-mono px-2.5 py-1 rounded-full border transition-colors ${
                              formValues.reasonToContact === suggestion
                                ? "bg-primary/20 border-primary/60 text-primary"
                                : "bg-card/60 border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                            }`}
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-3">
                      <textarea
                        ref={textareaRef}
                        id="senderMsg"
                        name="senderMsg"
                        rows={4}
                        placeholder={currentStep.placeholder}
                        value={formValues.senderMsg}
                        onChange={handleChange}
                        className={`${inputClass} resize-none`}
                      />
                      {/* Compact recap of previous steps */}
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground font-mono">
                        <span>
                          <strong className="text-foreground/80">From:</strong>{" "}
                          {formValues.senderName} ({formValues.senderEmail})
                        </span>
                        <span>
                          <strong className="text-foreground/80">Purpose:</strong>{" "}
                          {formValues.reasonToContact}
                        </span>
                      </div>
                    </div>
                  )}

                  {stepError && (
                    <p className="text-xs text-destructive font-medium">
                      {stepError}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-border/50">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="btn-glass px-4 py-2.5 rounded-xl text-sm font-medium inline-flex items-center gap-2"
                >
                  <FaArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>
              ) : (
                <span className="text-xs text-muted-foreground font-mono">
                  Press Enter ↵ to continue
                </span>
              )}

              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 ml-auto"
                >
                  Next
                  <FaArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSending}
                  className="btn-primary px-6 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 ml-auto disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSending ? (
                    <>
                      <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <BsSend className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        )}
      </Card>
    </motion.div>
  );
};
