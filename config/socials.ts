import { Icons } from "@/components/common/icons";

interface SocialInterface {
  name: string;
  username: string;
  icon: any;
  link: string;
}

export const SocialLinks: SocialInterface[] = [
  {
    name: "GitHub",
    username: "@fframe11",
    icon: Icons.gitHub,
    link: "https://github.com/fframe11",
  },
  {
    name: "LinkedIn",
    username: "Witchayut Kaewngern",
    icon: Icons.linkedin,
    link: "https://www.linkedin.com/in/witchayut-kgn",
  },
  {
    name: "Email",
    username: "witchayut.kgn@gmail.com",
    icon: Icons.gmail,
    link: "mailto:witchayut.kgn@gmail.com",
  },
];
