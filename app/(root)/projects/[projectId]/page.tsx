import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Icons } from "@/components/common/icons";
import ProjectDescription from "@/components/projects/project-description";
import { buttonVariants } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import CustomTooltip from "@/components/ui/custom-tooltip";
import { Projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { cn, formatDateFromObj } from "@/lib/utils";
import profileImg from "@/public/profile-img.jpg";

interface ProjectPageProps {
  params: Promise<{
    projectId: string;
  }>;
}

export default async function Project({ params }: ProjectPageProps) {
  const { projectId } = await params;
  const project = Projects.find((val) => val.id === projectId);
  if (!project) {
    redirect("/projects");
  }

  return (
    <article className="container relative max-w-3xl py-6 lg:py-10">
      <Link
        href="/projects"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "absolute left-[-200px] top-14 hidden xl:inline-flex"
        )}
      >
        <Icons.chevronLeft className="mr-2 h-4 w-4" />
        All Projects
      </Link>
      <div>
        <time
          dateTime={project.startDate.toISOString()}
          className="block text-sm text-muted-foreground"
        >
          {formatDateFromObj(project.startDate)}
        </time>
        <h1 className="flex items-start justify-between gap-4 mt-2 font-heading text-3xl leading-tight sm:text-4xl lg:text-5xl">
          <span>{project.companyName}</span>
          <div className="flex items-center flex-shrink-0 pt-1">
            {project.githubLink && (
              <CustomTooltip text="View source code on GitHub">
                <Link
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icons.gitHub className="w-6 ml-3 text-muted-foreground hover:text-foreground" />
                </Link>
              </CustomTooltip>
            )}
            {project.websiteLink && (
              <CustomTooltip text="Open verified live demo">
                <Link
                  href={project.websiteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icons.externalLink className="w-6 ml-3 text-muted-foreground hover:text-foreground" />
                </Link>
              </CustomTooltip>
            )}
          </div>
        </h1>
        <ChipContainer textArr={project.category} />

        {(project.websiteLink || project.githubLink) && (
          <div className="mt-5 flex flex-wrap gap-3">
            {project.websiteLink && (
              <Link
                href={project.websiteLink}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ size: "sm" }))}
              >
                <Icons.externalLink className="w-4 h-4 mr-2" />
                Open Live Demo
              </Link>
            )}
            {project.githubLink && (
              <Link
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" })
                )}
              >
                <Icons.gitHub className="w-4 h-4 mr-2" />
                Source Code
              </Link>
            )}
          </div>
        )}

        <div className="mt-5 flex space-x-4">
          <Link
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-sm"
          >
            <Image
              src={profileImg}
              alt={siteConfig.authorName}
              width={42}
              height={42}
              className="rounded-full bg-background object-cover"
            />

            <div className="flex-1 text-left leading-tight">
              <p className="font-medium">{siteConfig.authorName}</p>
              <p className="text-[12px] text-muted-foreground">
                @{siteConfig.username}
              </p>
            </div>
          </Link>
        </div>
      </div>

      <Image
        src={project.companyLogoImg}
        alt={project.companyName}
        width={720}
        height={405}
        className="my-8 w-full rounded-md border bg-muted transition-colors"
        priority
      />

      <div className="mb-7">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-2">
          Tech Stack
        </h2>
        <ChipContainer textArr={project.techStack} />
      </div>

      <div className="mb-7">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-2">
          Overview &amp; Highlights
        </h2>
        <ProjectDescription
          paragraphs={project.descriptionDetails.paragraphs}
          bullets={project.descriptionDetails.bullets}
        />
      </div>

      <div className="mb-7">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-5">
          Screenshots &amp; Architecture
        </h2>
        {project.pagesInfoArr.map((page, ind) => (
          <div key={ind} className="mb-8">
            <h3 className="flex items-center font-heading text-xl leading-tight lg:text-xl mt-3">
              <Icons.star className="h-5 w-5 mr-2 flex-shrink-0" /> {page.title}
            </h3>
            <div>
              {page.description && (
                <p className="mt-2 text-muted-foreground">{page.description}</p>
              )}
              {page.imgArr.map((img, imgInd) => (
                <Image
                  src={img}
                  key={imgInd}
                  alt={`${project.companyName} — ${page.title}`}
                  width={720}
                  height={405}
                  className="my-4 w-full rounded-md border bg-muted transition-colors"
                  priority={ind === 0 && imgInd === 0}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <hr className="mt-12" />
      <div className="flex justify-center py-6 lg:py-10">
        <Link
          href="/projects"
          className={cn(buttonVariants({ variant: "ghost" }))}
        >
          <Icons.chevronLeft className="mr-2 h-4 w-4" />
          All Projects
        </Link>
      </div>
    </article>
  );
}
