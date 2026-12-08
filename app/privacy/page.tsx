import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy/" } };

export default function Privacy() {
  return (
    <>
      <PageHead title="Privacy" />
      <section className="band">
        <div className="wrap grid gap-4 max-w-[70ch]">
          <p>This website does not store the details you type into the enquiry form. When you submit it, your details are put into a message that you send yourself on WhatsApp or Instagram.</p>
          <p>We use what you send only to plan and deliver your order, and we do not share it with anyone else.</p>
          <p>If you would like us to delete your messages or order details, message {site.name} on Instagram @{site.instagram}.</p>
        </div>
      </section>
    </>
  );
}
