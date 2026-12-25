import "@fontsource-variable/manrope";
import "./style.css";
import { siteUrl } from "./site";
export const metadata = {
  metadataBase: new URL(siteUrl),
  verification: { google: "Rzvft5W1BkwqJtzduPkZLteHXBizvU9y-XWe8-HIcVY" },
  title: "Ferrari — Коллекция V8",
  description:
    "Три поколения среднемоторных Ferrari. Характеристики, галерея и 3D-обзор 458 Spider.",
  icons: { icon: "/horse.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
