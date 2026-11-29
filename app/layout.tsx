import type { Metadata } from "next";
import { Geist, Geist_Mono , Sour_Gummy} from "next/font/google";
import "@/app/globals.css";
import ClickSpark from "@/components/ClickSpark";
import { ThemeProvider } from "@/components/themeprovider";
import { ModeToggle } from "@/components/theme";
import { domain } from "@/lib/utils";


const sourGummy= Sour_Gummy({
  subsets: ["latin"],
})
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL(domain),
  title: {
    default: "Rust Full Stack Developer & Backend Engineer | Ashish Agarwal",
    template: "%s | Ashish Agarwal",
  },
  description:
    "Rust developer building reliable backend systems, REST APIs and production web apps with Rust, Next.js, SvelteKit and Tauri.",
  alternates: { canonical: "/" },

  openGraph: {
    title: "Ashish Agarwal | Rust Full Stack Developer",
    description: "Backend systems, APIs and web apps built with Rust, Next.js, SvelteKit and Tauri.",
    url: "/",
    siteName: "Ashish Agarwal",
    locale: "en_US",
    type: "website",
    // image comes from opengraph-image (see step 2)
  },

  twitter: {
    card: "summary_large_image",
    title: "Ashish Agarwal | Rust Full Stack Developer",
    description: "Backend systems, APIs and web apps built with Rust, Next.js, SvelteKit and Tauri.",
    creator: "@your_twitter_handle", // optional
  },

  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.className} ${geistMono.className} ${sourGummy.className} antialiased`}
      >
         <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >

        <span className="fixed top-0 left-0 w-full h-fit  z-50 bg-red-950 p-1 text-white text-center  hidden md:block  text-sm "> working as a Full Stack Developer but want new opportunities , freelancing , internships : @aviinashgarwal@gmail.com  </span>
        <span className="fixed top-0 left-0 w-full h-fit  z-50 bg-red-950 p-1 text-white text-center  block md:hidden  text-sm "> working as a Full Stack Developer but want new opportunities   </span>
        <ClickSpark
  sparkColor='#fff'
  sparkSize={10}
  sparkRadius={15}
  sparkCount={8}
  duration={400}
>
  <ModeToggle/>
  

        {children}
</ClickSpark>
       
  </ThemeProvider>
      </body>
    </html>
  );
}

