import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prashant Timmapur | Software Engineer Portfolio",
  description:
    "Experienced software engineer with 12+ years building scalable solutions across enterprise SaaS, fintech, and cloud infrastructure. Based in Bengaluru, India.",
  keywords: [
    "Prashant Timmapur",
    "Software Engineer",
    "Full Stack Developer",
    "Bengaluru",
    "Java",
    "React",
    "AWS",
    "Microservices",
    "System Design",
  ],
  authors: [{ name: "Prashant Timmapur" }],
  openGraph: {
    title: "Prashant Timmapur | Software Engineer Portfolio",
    description:
      "12+ years building scalable software solutions. Explore my interactive portfolio and chat with my AI assistant.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prashant Timmapur | Software Engineer Portfolio",
    description:
      "12+ years building scalable software solutions. Explore my interactive portfolio.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
