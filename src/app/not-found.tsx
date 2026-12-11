import Link from "next/link";
import "./globals.css";

export default function RootNotFound() {
  return (
    <html lang="es">
      <body className="flex min-h-screen items-center bg-black-base px-6 text-ink-0">
        <div className="mx-auto w-full max-w-7xl">
          <h1 className="v-display max-w-[16ch] text-6xl md:text-8xl">Página no encontrada</h1>
          <p className="mt-8 max-w-[46ch] text-xl text-ink-1">La página que buscas no existe o cambió de lugar.</p>
          <Link href="/" className="mt-12 inline-block bg-signal px-7 py-4 font-extrabold uppercase text-petrol">
            Volver al inicio
          </Link>
        </div>
      </body>
    </html>
  );
}
