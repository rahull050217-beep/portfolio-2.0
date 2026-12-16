import { Inter } from "next/font/google";
import "./globals.css";
import CursorGlow from "../components/CursorGlow";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Rahull — Full Stack Developer",
  description: "Portfolio of Rahull, a full stack developer.",
  openGraph: {
    title: "Rahull — Full Stack Developer",
    description: "Full Stack Developer building fast, modern, responsive web apps.",
    images: ["/asset/me.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t){document.documentElement.setAttribute("data-theme",t)}}catch(e){}`,
          }}
        />
      </head>
      <body>
        <div className="bg-glow" aria-hidden="true">
          <span></span>
          <span></span>
        </div>
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}