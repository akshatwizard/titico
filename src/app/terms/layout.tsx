import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms for using the Titico Textiles website and making an enquiry.",
  openGraph: {
    title: "Terms | Titico Textiles",
    description:
      "Terms for using the Titico Textiles website and making an enquiry.",
    url: "https://www.titicoexports.com/terms",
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
    canonical: "https://www.titicoexports.com/terms",
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
