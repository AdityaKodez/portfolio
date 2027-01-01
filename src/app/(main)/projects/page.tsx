import { projects } from "#site/content";
import { ProjectsList } from "@/components/sections/projects-list";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: `Projects | ${siteConfig.name}`,
  description: "Projects I've built.",
  openGraph: {
    title: `Projects | ${siteConfig.name}`,
    description: "Projects I've built.",
    url: `${siteConfig.origin}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Link
        href="/"
        className="fixed top-36 left-[calc(50%_-_24rem)] hidden md:block"
      >
        <ArrowLeft className="size-4" />
      </Link>

      <ProjectsList projects={projects} />
    </>
  );
}
