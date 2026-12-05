import Link from "next/link";
import { Logo } from "./Logo";

/** A short inner page (Masuk, Privasi, Syarat) on the same system. */
export function SimplePage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <header className="nav">
        <div className="wrap nav__bar">
          <Logo href="/" />
          <div className="nav__actions">
            <Link className="nav__link" href="/">
              Kembali ke beranda
            </Link>
          </div>
        </div>
      </header>
      <main id="top" className="simple-page">
        <div className="wrap">
          <h1>{title}</h1>
          <div className="simple-page__body">{children}</div>
        </div>
      </main>
    </>
  );
}
