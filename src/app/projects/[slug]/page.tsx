import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/CaseStudy";
import {
  getPortfolioForPage,
  getPublicPortfolio,
} from "@/lib/content/public-projection";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  // Strictly pre-render only public-approved slugs. Drafts never enter static build artifacts.
  const publicPortfolio = getPublicPortfolio();
  return publicPortfolio.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const portfolio = getPortfolioForPage();
  const project = portfolio.projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Case Study Not Found | Alaa Eldeen Ahmed Taha",
    };
  }

  return {
    title: `${project.title} | Alaa Eldeen Ahmed Taha`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const portfolio = getPortfolioForPage();
  const index = portfolio.projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = portfolio.projects[index];
  const nextProject =
    portfolio.projects.length > 1
      ? portfolio.projects[(index + 1) % portfolio.projects.length]
      : null;

  return <CaseStudy project={project} nextProject={nextProject} />;
}
