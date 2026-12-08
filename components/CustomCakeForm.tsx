"use client";

import { useSearchParams } from "next/navigation";
import { cakes } from "@/content/cakes";
import { EnquiryForm } from "./EnquiryForm";

/** ?cake=slug se form mein cake ka naam pehle se bhar deta hai. */
export function CustomCakeForm() {
  const slug = useSearchParams().get("cake");
  const preset = cakes.find((c) => c.slug === slug)?.name;
  return <EnquiryForm key={preset ?? "none"} preset={preset} />;
}
