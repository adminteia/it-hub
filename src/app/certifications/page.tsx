import PageHeader from "@/components/PageHeader";
import CertificationBrowser from "@/components/CertificationBrowser";

export const metadata = {
  title: "Certifications",
  description:
    "Entry-level IT certifications for career changers, with costs, study time, starting-order guidance, and free study resources.",
};

export default function CertificationsPage() {
  return (
    <div>
      <PageHeader
        title="Entry-Level Certifications"
        description="Six starter credentials career changers actually see on job posts. Compare who each one is for, what it costs, how long to study, and where to begin."
        accent="var(--green)"
      />

      <section
        aria-labelledby="start-order-heading"
        className="doodle-card mb-8 p-5 sm:p-6"
      >
        <h2
          id="start-order-heading"
          className="font-heading text-lg font-bold"
        >
          A practical starting order
        </h2>
        <p className="mt-2 text-sm font-medium text-muted">
          You do not need every certification on this page. A common path is
          Google IT Support or CompTIA A+ first, then Network+, then Security+.
          Add AWS Cloud Practitioner or AZ-900 when job posts mention those
          clouds. Confirm current exam prices on the official sites before you
          buy a voucher.
        </p>
      </section>

      <CertificationBrowser />
    </div>
  );
}
