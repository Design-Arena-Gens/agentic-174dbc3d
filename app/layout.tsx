"use client";

import "./globals.css";
import { ReactNode } from "react";

const fontClass = "font-sans";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className={fontClass}>
        <header className="app-header">
          <h1>Arrangeur Kabyle</h1>
          <p>
            Générateur d&apos;arrangements inspirés des styles kabyles pour vos
            compositions.
          </p>
        </header>
        <main className="app-main">{children}</main>
        <footer className="app-footer">
          <span>
            Créé pour explorer les textures orchestrales et rythmiques de la
            musique kabyle contemporaine.
          </span>
        </footer>
      </body>
    </html>
  );
}
