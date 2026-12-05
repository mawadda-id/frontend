import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";
import { StoreButtons } from "@/components/StoreButtons";

export const metadata: Metadata = {
  title: "Masuk ke akun MAWADDA",
  description: "Masuk ke akun MAWADDA lewat aplikasi Android atau iPhone.",
};

// TODO(client): point this at the real web sign-in once it exists.
export default function MasukPage() {
  return (
    <SimplePage title="Masuk ke akun MAWADDA">
      <p>Akun MAWADDA dibuka lewat aplikasi. Unduh atau buka aplikasi di ponsel Anda, lalu masuk dengan akun yang sudah terverifikasi.</p>
      <StoreButtons />
    </SimplePage>
  );
}
