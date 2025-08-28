import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'llms.txt generation for App Platform Apps',
  description: 'The Pitch\nImagine a feature in App Platform that could generate the llms.txt file from your site? We don\'t have a concept for this at all. \nConsider this: App Addons\n We could have a set of 1st party (and partner) tools that can operate',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}