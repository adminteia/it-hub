import PageHeader from "@/components/PageHeader";
import PortfolioBuilderForm from "@/components/PortfolioBuilderForm";

export const metadata = {
  title: "Portfolio Builder",
  description:
    "Grade a career-changer portfolio for first-job readiness, preview the site, download standalone HTML, or publish it on nxthop.",
};

export default function PortfolioBuilderPage() {
  return (
    <div>
      <PageHeader
        title="Portfolio Builder"
        description="Turn labs, certs, and transferable experience into a first-job portfolio. Get a live readiness score, preview the site, download a standalone HTML file, or publish it at nxthop.io/p/your-name."
        accent="var(--pink)"
      />
      <PortfolioBuilderForm />
    </div>
  );
}
