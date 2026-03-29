import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ResponseLogger } from "@/components/response-logger";
import { cookies } from "next/headers";
import { ReadyNotifier } from "@/components/ready-notifier";
import { Providers } from "./providers";
import FarcasterWrapper from "@/components/FarcasterWrapper";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestId = cookies().get("x-request-id")?.value;

  return (
    <html lang="en">
      <head>
        {requestId && <meta name="x-request-id" content={requestId} />}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* We removed <ReadyNotifier /> because standard web apps load automatically! */}
        
        <Providers>
          {/* We removed <FarcasterWrapper> because we are no longer using Farcaster SDK! */}
          {children}
        </Providers>

        {/* You can keep this if you use it for debugging, otherwise you can remove it too */}
        <ResponseLogger />
      </body>
    </html>
  );
}

export const metadata: Metadata = {
        title: "chuks.dev",
        description: "welcome to chuks notes\r\n\r\nwhat you see here: all my guides on drops, discord roles and $0 opportunities",
        other: { "fc:frame": JSON.stringify({"version":"next","imageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/thumbnail_cmj5j4tcy000004ju5jg96sfw-EWZWNGiEBkSTvuw06Sq0DXHRFXFVaA","button":{"title":"Open with Ohara","action":{"type":"launch_frame","name":"chuks.dev","url":"https://station-torn-519.app.ohara.ai","splashImageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/farcaster/splash_images/splash_image1.svg","splashBackgroundColor":"#ffffff"}}}
        ) }
    };
