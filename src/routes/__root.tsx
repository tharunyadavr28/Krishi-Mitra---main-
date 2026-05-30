import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { LanguageProvider } from "@/lib/language";
import { AuthProvider } from "@/lib/auth";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "KrishiMitra — Simple Help for Farmers" },
      {
        name: "description",
        content:
          "KrishiMitra: easy voice questions, weather, crop help, government schemes and call support for farmers.",
      },
      { name: "author", content: "KrishiMitra" },
      { property: "og:title", content: "KrishiMitra — Simple Help for Farmers" },
      {
        property: "og:description",
        content: "Voice help, weather, crop advice, schemes and support — built for farmers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "KrishiMitra — Simple Help for Farmers" },
      { name: "description", content: "KrishiMitra is a multilingual AI farming assistant for Indian farmers." },
      { property: "og:description", content: "KrishiMitra is a multilingual AI farming assistant for Indian farmers." },
      { name: "twitter:description", content: "KrishiMitra is a multilingual AI farming assistant for Indian farmers." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/d62cca2d-4fc4-451e-9505-9f6805d8a198/id-preview-f1bdcf79--dd58b7fc-70ff-4555-abcd-d0ad71c1cf72.lovable.app-1779428672186.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/d62cca2d-4fc4-451e-9505-9f6805d8a198/id-preview-f1bdcf79--dd58b7fc-70ff-4555-abcd-d0ad71c1cf72.lovable.app-1779428672186.png" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sora:wght@600;700;800&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Outlet />
      </LanguageProvider>
    </AuthProvider>
  );
}
