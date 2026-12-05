import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";

export const metadata: Metadata = {
  title: "Kebijakan Privasi MAWADDA",
  description: "Bagaimana MAWADDA mengumpulkan, menyimpan dan melindungi data pengguna.",
};

// TODO(client): replace with the privacy policy reviewed by your legal counsel.
export default function PrivasiPage() {
  return (
    <SimplePage title="Kebijakan Privasi">
      <p>Kebijakan privasi lengkap MAWADDA sedang disusun bersama penasihat hukum dan akan dimuat di halaman ini sebelum peluncuran.</p>
    </SimplePage>
  );
}
