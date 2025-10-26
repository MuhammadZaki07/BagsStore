import "./globals.css";
import { generalSans } from "../fonts/generalSans";
import { BrowserRouter } from "react-router-dom";

export const metadata = {
  title: "E-Commerce App",
  description: "Using General Sans font",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${generalSans.variable} scroll-smooth`}>
      <body
        className={`font-general antialiased`}
      >
        {/* <BrowserRouter> */}
        <main className="max-w-8xl p-3">{children}</main>
        {/* </BrowserRouter> */}
      </body>
    </html>
  );
}
