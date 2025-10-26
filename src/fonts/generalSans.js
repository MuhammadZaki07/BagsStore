import localFont from "next/font/local";

export const generalSans = localFont({
  src: [
    // Extralight
    {
      path: "./general-sans/GeneralSans-Extralight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "./general-sans/GeneralSans-ExtralightItalic.woff2",
      weight: "200",
      style: "italic",
    },

    // Light
    {
      path: "./general-sans/GeneralSans-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./general-sans/GeneralSans-LightItalic.woff2",
      weight: "300",
      style: "italic",
    },

    // Regular
    {
      path: "./general-sans/GeneralSans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./general-sans/GeneralSans-Italic.woff2",
      weight: "400",
      style: "italic",
    },

    // Medium
    {
      path: "./general-sans/GeneralSans-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./general-sans/GeneralSans-MediumItalic.woff2",
      weight: "500",
      style: "italic",
    },

    // Semibold
    {
      path: "./general-sans/GeneralSans-Semibold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./general-sans/GeneralSans-SemiboldItalic.woff2",
      weight: "600",
      style: "italic",
    },

    // Bold
    {
      path: "./general-sans/GeneralSans-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./general-sans/GeneralSans-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },

    // Variable (optional)
    {
      path: "./general-sans/GeneralSans-Variable.woff2",
      weight: "200 700",
      style: "normal",
    },
    {
      path: "./general-sans/GeneralSans-VariableItalic.woff2",
      weight: "200 700",
      style: "italic",
    },
  ],
  variable: "--font-general-sans",
  display: "swap",
});
