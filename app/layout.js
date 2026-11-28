import './globals.css';
import { Inter } from "next/font/google";
import { headers } from 'next/headers';
import { getLocaleConfig } from '@/lib/locales';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: 'FaceHub — Your Creative AI Workspace',
  description: 'Create images, generate videos, shape audio and bring creative workflows together in one FaceHub workspace.',
  applicationName: 'FaceHub',
};

export default async function RootLayout({ children }) {
  const headerList = await headers();
  const { htmlLang } = getLocaleConfig(headerList.get('x-locale'));

  return (
    <html lang={htmlLang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('theme')==='light')document.documentElement.setAttribute('data-theme','light')}catch(e){}" }} />
      </head>
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
