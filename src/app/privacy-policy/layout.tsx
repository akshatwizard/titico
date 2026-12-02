import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Titico Textiles collects and uses information sent through the website and contact forms.",
  openGraph: {
    title: "Privacy Policy | Titico Textiles",
    description:
      "How Titico Textiles collects and uses information sent through the website and contact forms.",
    url: "https://www.titicoexports.com/privacy-policy",
    images: [
      {
        url: "/images/logo/new-logo.png",
        width: 1200,
        height: 630,
        alt: "Titico Textiles — Premium Fabric Exporters, Varanasi",
      },
    ],
  },
  alternates: {
    canonical: "https://www.titicoexports.com/privacy-policy",
  },
};

export default function PrivacyPolicyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
