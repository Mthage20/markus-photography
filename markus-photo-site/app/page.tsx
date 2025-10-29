    import { getPhotos } from "./lib/getPhotos";
    import Gallery from "./components/Gallery";

    export default function Home() {
      const photos = getPhotos();

      return (
        <main className="min-h-screen bg-neutral-50 text-neutral-900">
          <header className="text-center py-10">
            <h1 className="text-3xl font-light tracking-tight">
              Markus — Photography
            </h1>
          </header>

          <Gallery photos={photos} />

          <footer className="text-center py-8 text-sm text-neutral-500">
            © {new Date().getFullYear()} Markus. All rights reserved.
          </footer>
        </main>
      );
    }
