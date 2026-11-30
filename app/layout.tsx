import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nimmi Matrimony | Meaningful connections, lasting relationships",
  description: "Discover meaningful matrimonial connections with Nimmi Matrimony. A thoughtful space for individuals and families to begin their next chapter.",
  applicationName: "Nimmi Matrimony",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
