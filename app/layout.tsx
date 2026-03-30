import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ashrafulalam.dev"),
  title: "Ashraful Alam — Pearson College UWC '27",
  description:
    "Student from Bangladesh at Pearson College UWC, Yale Young Global Scholar, competitive programmer, and AI & software enthusiast.",
  openGraph: {
    title: "Ashraful Alam — Pearson College UWC '27",
    description:
      "Student from Bangladesh at Pearson College UWC, Yale Young Global Scholar, competitive programmer, and AI & software enthusiast.",
    images: ["/profile.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Ashraful Alam",
              url: "https://ashrafulalam.dev",
              sameAs: [
                "https://github.com/coderAshraful",
                "https://www.linkedin.com/in/ashraful132/",
              ],
              jobTitle: "Student",
              affiliation: {
                "@type": "EducationalOrganization",
                name: "Pearson College UWC",
              },
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
