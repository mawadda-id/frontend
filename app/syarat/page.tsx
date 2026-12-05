import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan MAWADDA",
  description: "Ketentuan penggunaan, langganan dan pengembalian dana MAWADDA.",
};

// TODO(client): replace with the terms (including the refund policy) reviewed by your legal counsel.
export default function SyaratPage() {
  return (
    <SimplePage title="Syarat & Ketentuan">
      <p>Syarat dan ketentuan lengkap MAWADDA, termasuk ketentuan langganan dan pengembalian dana, sedang disusun dan akan dimuat di halaman ini sebelum peluncuran.</p>
    </SimplePage>
  );
}
