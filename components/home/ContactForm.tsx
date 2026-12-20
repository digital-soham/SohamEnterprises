"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Send, Loader2, CheckCircle2, MessageCircle, Mail } from "lucide-react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { getWhatsAppUrl } from "@/lib/contact";

const INDUSTRIES = [
  "Soap",
  "Candle",
  "Cosmetic",
  "Perfumer / Fragrance",
  "Ayurvedic / Herbal",
  "Spa or Salon",
  "Distributor",
  "Other",
] as const;

const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name is required")
    .max(100, "Name is too long")
    .regex(/^[a-zA-Z0-9\s.,'&()-]*$/, "Please enter a valid name or company name"),
  phone: z
    .string()
    .trim()
    .min(10, "Phone number is required")
    .max(15, "Phone number is too long")
    .regex(/^\+?[0-9\s-]*$/, "Invalid phone number format"),
  productName: z
    .string()
    .trim()
    .min(2, "Product name is required")
    .max(150, "Product name is too long"),
  quantity: z
    .string()
    .trim()
    .min(1, "Quantity is required")
    .max(100, "Quantity is too long"),
  industry: z.enum(INDUSTRIES, {
    message: "Please select your industry",
  }),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .toLowerCase()
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .max(1000, "Message is too long")
    .refine((val) => !/<script|onload|onclick/i.test(val), "Invalid characters detected")
    .optional()
    .or(z.literal("")),
});

type FormData = z.infer<typeof formSchema>;

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastEnquiryUrls, setLastEnquiryUrls] = useState<{ whatsapp: string; mailto: string } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      industry: "Soap",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setIsSubmitted(false);

    const now = new Date();
    const formattedDate = `${String(now.getDate()).padStart(2, "0")}/${String(
      now.getMonth() + 1
    ).padStart(2, "0")}/${now.getFullYear()}`;

    const lines = [
      "*New Wholesale Enquiry — Soham Enterprises*",
      `Date: ${formattedDate}`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Product: ${data.productName}`,
      `Quantity: ${data.quantity}`,
      `Industry: ${data.industry}`,
      data.email ? `Email: ${data.email}` : "",
      data.message ? `Notes: ${data.message}` : "",
    ].filter(Boolean);

    const summaryText = lines.join("\n");

    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch {
      // Non-blocking: WhatsApp and Email handoff still work immediately
    }
    const whatsappUrl = getWhatsAppUrl(summaryText);
    const mailtoUrl = `mailto:sohamessentialoilsofficial@gmail.com?subject=${encodeURIComponent(
      `Wholesale Enquiry: ${data.productName} (${data.quantity})`
    )}&body=${encodeURIComponent(summaryText)}`;

    setLastEnquiryUrls({ whatsapp: whatsappUrl, mailto: mailtoUrl });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setIsSubmitting(false);
    setIsSubmitted(true);
    reset();
    toast.success("Enquiry prepared! Send on WhatsApp or Email to our Kalbadevi desk.");
  };

  return (
    <div className="w-full h-full flex flex-col justify-center">
      <div className="mb-4 lg:mb-8">
        <h3 className="text-lg lg:text-2xl font-serif text-white mb-1.5 lg:mb-2">
          Send us an Enquiry
        </h3>
        <p className="text-white/60 text-[10px] lg:text-sm font-light">
          Share your required product, quantity, and industry for a quote.
        </p>
      </div>

      {isSubmitted && (
        <div
          role="status"
          className="mb-6 p-4 rounded-xl bg-[#25D366]/15 border border-[#25D366]/40 text-white flex flex-col gap-3 text-xs lg:text-sm"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 size={18} className="text-[#25D366] shrink-0 mt-0.5" />
            <span>
              Your enquiry is ready! If WhatsApp did not open automatically, use the direct buttons below to reach our Kalbadevi desk immediately.
            </span>
          </div>
          {lastEnquiryUrls && (
            <div className="flex flex-wrap gap-2 pl-7">
              <a
                href={lastEnquiryUrls.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] text-[#0b2619] font-bold text-xs hover:brightness-110 transition"
              >
                <MessageCircle size={14} /> Send on WhatsApp
              </a>
              <a
                href={lastEnquiryUrls.mailto}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white font-medium text-xs hover:bg-white/20 transition"
              >
                <Mail size={14} /> Send via Email
              </a>
            </div>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 lg:space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-6">
          <UnderlineInput
            id="enquiry-name"
            label="Full Name"
            {...register("name")}
            error={errors.name?.message}
          />
          <UnderlineInput
            id="enquiry-phone"
            label="Phone Number"
            type="tel"
            {...register("phone")}
            error={errors.phone?.message}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-6">
          <UnderlineInput
            id="enquiry-product"
            label="Product Name (e.g. Lavender Oil)"
            {...register("productName")}
            error={errors.productName?.message}
          />
          <UnderlineInput
            id="enquiry-quantity"
            label="Quantity (e.g. 500 ml, 5 kg, 25 kg)"
            {...register("quantity")}
            error={errors.quantity?.message}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-6">
          <div className="relative pt-2 lg:pt-4">
            <label htmlFor="enquiry-industry" className="block text-[10px] lg:text-xs text-white/60 mb-1">
              Industry
            </label>
            <select
              id="enquiry-industry"
              {...register("industry")}
              className="w-full bg-[#1A3C2F] border-b border-white/20 text-white focus:outline-none focus:border-[#d4af37] transition-all py-1.5 lg:py-2 text-sm lg:text-base"
            >
              {INDUSTRIES.map((ind) => (
                <option key={ind} value={ind} className="bg-[#1A3C2F] text-white">
                  {ind}
                </option>
              ))}
            </select>
            {errors.industry && (
              <span className="text-red-400 text-xs mt-1 block">{errors.industry.message}</span>
            )}
          </div>

          <UnderlineInput
            id="enquiry-email"
            label="Email Address (Optional)"
            type="email"
            {...register("email")}
            error={errors.email?.message}
          />
        </div>

        <div className="relative group pt-1 lg:pt-3">
          <textarea
            id="enquiry-message"
            {...register("message")}
            placeholder=" "
            rows={2}
            className={`peer w-full bg-transparent border-b border-white/20 text-white placeholder-transparent focus:outline-none focus:border-[#d4af37] transition-all resize-none py-1.5 lg:py-2 text-sm lg:text-base ${
              errors.message ? "border-red-500" : ""
            }`}
          />
          <label htmlFor="enquiry-message" className="absolute left-0 top-1 lg:top-2 text-[10px] lg:text-sm text-white/50 transition-all peer-placeholder-shown:text-sm lg:peer-placeholder-shown:text-base peer-placeholder-shown:text-white/50 peer-placeholder-shown:top-3 lg:peer-placeholder-shown:top-4 peer-focus:-top-1.5 lg:peer-focus:-top-2 peer-focus:text-[9px] lg:peer-focus:text-xs peer-focus:text-[#d4af37]">
            Additional notes (Optional)
          </label>
          {errors.message && (
            <span className="text-red-400 text-xs mt-1 block">{errors.message.message}</span>
          )}
        </div>

        <motion.button
          whileHover={{ scale: 1.02, boxShadow: "0 10px 30px -10px rgba(212, 175, 55, 0.3)" }}
          whileTap={{ scale: 0.98 }}
          disabled={isSubmitting}
          type="submit"
          className="w-full bg-[#d4af37] text-[#1A3C2F] py-2.5 lg:py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-[#eace6e] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-1 lg:mt-4 shadow-lg shadow-[#d4af37]/10 text-xs lg:text-base"
        >
          {isSubmitting ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <>
              Send Enquiry <Send size={16} className="lg:w-[18px] lg:h-[18px]" />
            </>
          )}
        </motion.button>
      </form>
    </div>
  );
}

function UnderlineInput({ id, label, error, type = "text", ...props }: any) {
  return (
    <div className="relative group pt-2 lg:pt-4">
      <input
        id={id}
        type={type}
        placeholder=" "
        className={`peer w-full bg-transparent border-b border-white/20 text-white placeholder-transparent focus:outline-none focus:border-[#d4af37] transition-all py-1.5 lg:py-2 text-sm lg:text-base ${
          error ? "border-red-500" : ""
        }`}
        {...props}
      />
      <label htmlFor={id} className="absolute left-0 top-2 lg:top-4 text-[10px] lg:text-sm text-white/50 transition-all peer-placeholder-shown:text-sm lg:peer-placeholder-shown:text-base peer-placeholder-shown:text-white/50 peer-placeholder-shown:top-3.5 lg:peer-placeholder-shown:top-6 peer-focus:-top-1 lg:peer-focus:top-0 peer-focus:text-[9px] lg:peer-focus:text-xs peer-focus:text-[#d4af37] pointer-events-none">
        {label}
      </label>
      {error && <span className="text-red-400 text-xs mt-1 block">{error}</span>}
    </div>
  );
}
