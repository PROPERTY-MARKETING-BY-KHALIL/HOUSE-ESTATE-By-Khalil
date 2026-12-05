import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-3xl font-extrabold">Privacy Policy</h1>
      <p className="mt-2 text-muted">How {site.name} handles your information.</p>
      <p className="mt-5 max-w-3xl">
        When you send a form on this website, your details are stored in your own browser
        (localStorage) and, if you choose, sent to us on WhatsApp. We collect your name,
        phone, email and property requirements only to answer your enquiry and follow up.
        We do not sell your information and do not use it for advertising. You may ask us
        for a copy of your information, a correction, or deletion at any time by messaging 0332-3244021 
        with the words &ldquo;Delete my data&rdquo;.
      </p>
        <p className="mt-4 max-w-3xl">
          Our website chat assistant is a built-in, rule-based guide: it runs entirely
          in your own browser using the property listings published on this website,
          and it does not send your chat messages to an external AI service or store
          them on a server. If you submit the assistant&rsquo;s callback form, your
          details are handled exactly like our other forms — saved in your browser
          (localStorage) and sent to us on WhatsApp when you submit.
        </p>
    </section>
  );
}
