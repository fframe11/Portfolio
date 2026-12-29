"use client";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function GithubRedirectCard() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="w-full h-fit max-w-sm overflow-hidden shadow-lg transition-all duration-300 ease-in-out transform hover:scale-102 mt-5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardContent className="p-8 flex flex-col items-center text-center">
        <div className="mb-5">
          <Github
            className={`w-12 h-12 transition-colors duration-300 ease-out ${
              isHovered ? "text-primary" : "text-muted-foreground"
            }`}
          />
        </div>
        <h2 className="font-heading text-xl tracking-tight lg:text-3xl duration-300">
          Direct Channels
        </h2>
        <p className="mt-2 mb-6 text-sm text-muted-foreground">
          Explore repositories, connect on LinkedIn, or reach out directly via
          email.
        </p>
        <div className="w-full space-y-2 text-left text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 flex-shrink-0" />
            <span>witchayut.kgn@gmail.com</span>
          </div>
          <div className="flex items-center gap-2">
            <Linkedin className="w-4 h-4 flex-shrink-0" />
            <span>linkedin.com/in/witchayut-kgn</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="px-8 pb-8 pt-0 flex flex-col gap-3">
        <Link
          href={siteConfig.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "w-full bg-transparent border-2 transition-all duration-300 py-5"
          )}
        >
          <span className="mr-2">GitHub (@{siteConfig.username})</span>
          <ExternalLink className="w-4 h-4" />
        </Link>
        <Link
          href={siteConfig.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "default" }),
            "w-full transition-all duration-300 py-5"
          )}
        >
          <span className="mr-2">Connect on LinkedIn</span>
          <ExternalLink className="w-4 h-4" />
        </Link>
      </CardFooter>
      <div
        className={`h-1 bg-primary transition-all duration-300 ease-out ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      ></div>
    </Card>
  );
}
