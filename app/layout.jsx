import "./globals.css";

export const metadata = {
  title: "Unnati Agarwal — Data Scientist · Healthcare & Insurance Analytics",
  description:
    "Data scientist building predictive models on clinical and claims data — Mayo Clinic, BCBS Arizona, and Arizona State University. Available for 2026 roles.",
  keywords: [
    "Unnati Agarwal",
    "Data Scientist",
    "Healthcare Analytics",
    "Insurance Analytics",
    "Machine Learning",
    "Mayo Clinic",
    "BCBS Arizona",
    "Biomedical Informatics",
    "Phoenix",
  ],
  authors: [{ name: "Unnati Agarwal" }],
  openGraph: {
    title: "Unnati Agarwal — Data Scientist",
    description:
      "Predictive models on clinical and claims data. Mayo Clinic · BCBS Arizona · ASU.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=IBM+Plex+Mono:wght@300;400;500&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        {children}
      </body>
    </html>
  );
}
