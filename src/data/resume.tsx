import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";

export const DATA = {
  name: "Nicolás Mena",
  initials: "NM",
  url: "https://nicomena.com",
  location: "Barcelona, Spain",
  locationLink: "https://www.google.com/maps/place/barcelona",
  description:
    "Building internet businesses. Having fun.",
  summary:
    "Indie maker and internet entrepreneur passionate about building and shipping digital products. I specialize in creating scalable web applications and launching online businesses from concept to profitability. Based in Barcelona, I focus on products that solve real problems and create value for users.",
  avatarUrl: "/me.avif",
  skills: [
    { name: "Next.js", icon: NextjsIconDark },
    { name: "React", icon: ReactLight },
    { name: "Typescript", icon: Typescript },
    { name: "Supabase", icon: Postgresql },
    { name: "Framer", icon: Nodejs },
    { name: "Vercel", icon: Docker },
    { name: "MapTiler", icon: Kubernetes },
    { name: "PostHog", icon: Python },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "",
    tel: "",
    social: {
      X: {
        name: "X",
        url: "https://x.com/nicomenax",
        icon: Icons.x,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/nicomena",
        icon: Icons.linkedin,
        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://youtube.com/@nicomenax",
        icon: Icons.youtube,
        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://instagram.com/nicomenax",
        icon: Icons.globe,
        navbar: true,
      },
    },
  },

  work: [],
  education: [
    {
      school: "Universidad de Sevilla",
      href: "https://www.us.es/",
      degree: "Administración de Empresas",
      logoUrl: "/universidad_sevilla.png",
      start: "2000",
      end: "2024",
    },
  ],
  projects: [
    {
      title: "Racket Maps",
      href: "https://racketmaps.com",
      dates: "2023 - Present",
      active: true,
      description:
        "Community platform to discover and review tennis, padel, and pickleball courts worldwide. Features interactive maps, detailed listings, user reviews, photos, and personalized recommendations.",
      technologies: [
        "Next.js",
        "React",
        "Typescript",
        "Supabase",
        "MapTiler",
        "Vercel",
        "PostHog",
        "Resend",
      ],
      links: [
        {
          type: "Website",
          href: "https://racketmaps.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/racketmaps.avif",
      video: "",
    },
    {
      title: "Código Ganador",
      href: "https://codigoganador.com",
      dates: "2023 - Present",
      active: true,
      description:
        "Spanish-language business newsletter breaking down how companies win in the market. Features case studies, marketing strategies, and business model analysis with a premium idea bank.",
      technologies: [
        "Framer",
        "Email Marketing",
      ],
      links: [
        {
          type: "Website",
          href: "https://codigoganador.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/codigoganador.avif",
      video: "",
    },
    {
      title: "Franquicialist",
      href: "https://franquicialist.com",
      dates: "2022 - Present",
      active: true,
      description:
        "Spain's leading franchise directory and portal. Connects entrepreneurs with franchise opportunities and provides comprehensive information about franchise systems.",
      technologies: [
        "Framer",
        "Analytics",
      ],
      links: [
        {
          type: "Website",
          href: "https://franquicialist.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/franquicialist.avif",
      video: "",
    },
    {
      title: "BrunchFlow",
      href: "https://brunchflow.com",
      dates: "2022 - Present",
      active: true,
      description:
        "Custom QR code digital menu solution for restaurants and hospitality businesses. Modernize menu management with beautiful, interactive digital menus.",
      technologies: [
        "Framer",
        "PostHog",
      ],
      links: [
        {
          type: "Website",
          href: "https://brunchflow.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/brunchflow.avif",
      video: "",
    },
  ],
} as const;
