MINT-YouTubing Workshop - Asset Management
==========================================

BILDVERWENDUNG
--------------
Die Website nutzt Bilder aus dem Hauptverzeichnis.

HERO-BILD:
- Datei: Spirale_mit_Logo-1600x900.jpg
- Verwendung: Hero-Section mit Parallax-Effekt
- Empfohlene Auflösung: mind. 1920x1080px
- Format: JPEG, optimiert für Web (Qualität 80-90%)

WEITERE BILDER (Optional):
Weitere Bilder aus dem Ordner können bei Bedarf ergänzt werden:
- In Galerie-Sektionen
- Als Hintergrundbilder für Sektionen
- In Testimonials oder Team-Bereichen

BILDOPTIMIERUNG
---------------
Für beste Performance empfehlen wir:
1. Bilder in modernen Formaten (WebP mit JPEG-Fallback) bereitstellen
2. Responsive Images mit srcset nutzen
3. Kompression: JPEG bei Qualität 80-85%, WebP bei Qualität 75-80%
4. Maximale Breite: 2560px (für Retina-Displays)

BEISPIEL FÜR RESPONSIVE IMAGES:
<img 
  src="image-800w.jpg" 
  srcset="image-400w.jpg 400w,
          image-800w.jpg 800w,
          image-1200w.jpg 1200w,
          image-1600w.jpg 1600w"
  sizes="(max-width: 768px) 100vw, 
         (max-width: 1200px) 80vw,
         1200px"
  alt="Beschreibung"
  loading="lazy">

DATEINAMEN-KONVENTION
---------------------
Für neue Bilder empfehlen wir:
- Kleinbuchstaben, Bindestriche statt Leerzeichen
- Sprechende Namen: hero-workshop.jpg, team-photo.jpg
- Breite im Dateinamen: hero-1920x1080.jpg
- Keine Umlaute oder Sonderzeichen

BARRIEREFREIHEIT
----------------
Wichtig für alle Bilder:
- Alt-Text beschreibend und präzise
- Dekorative Bilder: alt="" (leerer String)
- Komplexe Infografiken: Alternativtext + Langbeschreibung

PERFORMANCE-TIPPS
-----------------
✓ Native Lazy Loading nutzen (loading="lazy")
✓ Hero-Bild mit loading="eager" für sofortiges Laden
✓ Bilder komprimieren (z.B. mit TinyPNG, Squoosh)
✓ CDN für schnellere Auslieferung erwägen
✓ WebP-Format für moderne Browser

DARK MODE
---------
Falls Bilder in beiden Modi gut aussehen sollen:
- Neutrale, kontrastreiche Motive wählen
- Bei Bedarf separate Bilder für Dark Mode via CSS:

@media (prefers-color-scheme: dark) {
  .hero-image {
    filter: brightness(0.7);
  }
}

WEITERE RESSOURCEN
------------------
- Bildkomprimierung: https://squoosh.app
- Format-Konverter: https://cloudconvert.com
- Responsive Images: https://responsiveimages.org

Bei Fragen: info@example.com

