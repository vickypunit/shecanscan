"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { whatsappHref } from "@/data/site";
const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .min(8, "Enter a valid phone number.")
    .max(18, "Enter a valid phone number."),
  interest: z.string().min(1, "Choose a topic."),
  consent: z.literal(true, { error: "Please agree before continuing." }),
});
type Values = z.infer<typeof schema>;
export function EnquiryForm({
  kind = "general",
}: {
  kind?: "general" | "corporate" | "appointment";
}) {
  const [link, setLink] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema) });
  const onSubmit = (v: Values) => {
    const msg = `SheCanScan ${kind} enquiry\nName: ${v.name}\nPhone: ${v.phone}\nInterest: ${v.interest}\n\nI understand this opens WhatsApp and I choose whether to send the message.`;
    const url = whatsappHref(msg);
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };
  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <label>
        Name
        <input autoComplete="name" {...register("name")} />
        {errors.name && <em role="alert">{errors.name.message}</em>}
      </label>
      <label>
        Phone number
        <input type="tel" autoComplete="tel" {...register("phone")} />
        {errors.phone && <em role="alert">{errors.phone.message}</em>}
      </label>
      <label>
        What would you like to know?
        <select {...register("interest")} defaultValue="">
          <option value="" disabled>
            Select a topic
          </option>
          <option>Screening information</option>
          <option>Packages and memberships</option>
          <option>Corporate wellness</option>
          <option>Opening updates</option>
          <option>Other enquiry</option>
        </select>
        {errors.interest && <em role="alert">{errors.interest.message}</em>}
      </label>
      <label className="consent">
        <input type="checkbox" {...register("consent")} /> I agree to open
        WhatsApp with this enquiry. I can review or edit it before choosing to
        send.
        {errors.consent && (
          <em role="alert">{errors.consent.message as string}</em>
        )}
      </label>
      <p className="form-note">
        Your details are not stored or sent by this website. WhatsApp opens with
        a draft message that you choose whether to send. Please do not include
        sensitive health information.
      </p>
      <button className="button" type="submit">
        Continue to WhatsApp <span aria-hidden="true">→</span>
      </button>
      {link && (
        <p role="status" className="form-note">
          If WhatsApp did not open,{" "}
          <a className="text-link" href={link} target="_blank" rel="noreferrer">
            continue here
          </a>
          .
        </p>
      )}
    </form>
  );
}
