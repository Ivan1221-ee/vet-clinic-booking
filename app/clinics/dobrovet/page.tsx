import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ДоброВет — свободные приёмы | VetMap",
};

const appointments = [
  { dateTime: "2027-01-18T10:00:00+03:00", time: "10:00", doctor: "Анна Иванова" },
  { dateTime: "2027-01-18T12:30:00+03:00", time: "12:30", doctor: "Олег Петров" },
  { dateTime: "2027-01-19T15:00:00+03:00", time: "15:00", doctor: "Анна Иванова" },
];

const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Moscow",
});

export default function ClinicPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <Link href="/" className="text-body font-semibold text-primary">
        На главную
      </Link>
      <h1 className="mt-6 text-display font-semibold">Ветклиника «ДоброВет»</h1>
      <section aria-labelledby="appointments-title" className="mt-8">
        <h2 id="appointments-title" className="text-title font-semibold">
          Свободные приёмы
        </h2>
        <p className="mt-2 text-caption text-secondary">
          Тестовое расписание. Время московское.
        </p>
        <ul className="mt-4 grid gap-3">
          {appointments.map(({ dateTime, time, doctor }) => (
            <li
              key={dateTime}
              className="flex flex-wrap justify-between gap-2 rounded-card border border-line bg-surface p-4 text-body"
            >
              <time dateTime={dateTime} className="font-semibold">
                {dateFormat.format(new Date(dateTime))}, {time}
              </time>
              <span>{doctor}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
