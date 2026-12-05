import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";
import { PHOTO_CREDITS } from "@/lib/credits";

export const metadata: Metadata = {
  title: "Kredit foto MAWADDA",
  description: "Sumber dan lisensi foto yang dipakai di situs MAWADDA.",
};

export default function KreditPage() {
  return (
    <SimplePage title="Kredit foto">
      <p>Foto berikut berasal dari Wikimedia Commons dan dipakai sesuai lisensinya.</p>
      <ul className="credit-list">
        {PHOTO_CREDITS.map((c) => (
          <li key={c.page}>
            <a href={c.page}>{c.what}</a>, oleh {c.by}, <a href={c.licenceUrl}>{c.licence}</a>
          </li>
        ))}
      </ul>
      <p>Nama dan logo Google Play serta App Store adalah merek dagang pemiliknya.</p>
    </SimplePage>
  );
}
