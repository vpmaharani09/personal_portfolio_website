import type { Metadata } from "next";
import { Inter, Calistoga, Roboto, Poppins, Montserrat, Open_Sans } from "next/font/google";
import { twMerge } from "tailwind-merge";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const calistoga = Calistoga({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: "400",
});

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: "400",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: "400",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
});

const title = "Vidya Prita Maharani – Mobile & Web Dev";
const socialDescription =
  "Flutter’s my main thing, but I also love crafting cool websites with React & Next. Come see my projects!";
const socialImage = {
  url: "/myphoto.png",
  width: 1200,
  height: 630,
  alt: title,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://itsrani.tech"),
  title,
  description:
    "Hey! I'm Rani — I’ve been building mobile apps for 4 years using Flutter. I also enjoy building web stuff with React and Next.js. Check out some of my work here!",
  keywords: [
    "Software Engineer",
    "Vidya Prita Maharani",
    "itsrani.tech",
    "itsrani.codes",
    "Flutter Dev",
    "React Dev",
    "Next.js Dev",
    "Women in Tech",
    "Indonesian Developer",
    "Dev Portfolio",
    "Jakarta Developer",
    "Jakarta Tech",
    "Jakarta Software Engineer",
  ],
  authors: [{ name: "Vidya Prita Maharani", url: "https://itsrani.tech" }],
  creator: "Vidya Prita Maharani",
  icons: {
    icon: "/myicon.png",
    shortcut: "/myicon.png",
    apple: "/myicon.png",
  },
  openGraph: {
    title,
    description: socialDescription,
    url: "https://itsrani.tech",
    siteName: "itsrani.tech",
    images: [socialImage],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: socialDescription,
    images: [socialImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={twMerge(
          inter.variable,
          calistoga.variable,
          roboto.variable,
          poppins.variable,
          montserrat.variable,
          openSans.variable,
          "bg-black-100 text-white antialiased font-sans"
        )}
      >
        {children}
      </body>
    </html>
  );
}
