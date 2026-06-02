import type { Metadata } from "next";
import "./styles/base.css";
import StyleNav from "./components/StyleNav";

export const metadata: Metadata = {
  title: "Vi Nguyen | Full-stack Software Engineer",
  description:
    "Full-stack software engineer building enterprise web systems, AI workflows, and automation-heavy internal tools.",
  openGraph: {
    title: "Vi Nguyen | Full-stack Software Engineer",
    description:
      "React, TypeScript, Python, Django, FastAPI, cloud deployments, and AI-driven automation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <StyleNav />
        {children}
      </body>
    </html>
  );
}
