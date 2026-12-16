import type { Profile } from "@content/types";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ContactSection({ profile }: { profile: Profile | null }) {
  return (
    <section
      id="contact"
      className="container-page scroll-mt-24 space-y-12 pt-24"
    >
      <SectionHeading
        index="06"
        label="Contact"
        title="Let's discuss your project"
      />
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="glass rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <ContactForm />
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <ContactDetails profile={profile} />
        </aside>
      </div>
    </section>
  );
}
