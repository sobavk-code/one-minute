import type { Metadata } from "next";
import "@/landings-kit/styles/fonts.scss";

export const metadata: Metadata = {
  title: "Задания к уроку за минуту — Ассистент преподавателя",
  description: "Укажите предмет, тему и класс. ИИ создаст задания подходящего уровня.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
