import "@fontsource-variable/manrope";
import "./style.css";
export const metadata = {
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
