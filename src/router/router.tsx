import { Suspense } from "react";
import { createHashRouter } from "react-router-dom";
import type { RouteObject } from "react-router-dom";
import routes from "./routes/index";
import Fallback from "@src/components/progress/Fallback";
import LoginGuard from "@src/components/routes/LoginGuard";
import AuthGuard from "@src/components/routes/AuthGuard";
import NotFound from "@src/components/routes/NotFound";

const routeObjects: RouteObject[] = [
  ...routes.map(({ component: Component, path, withAuth }) => {
    // withAuth = halaman auth (mis. sign-in): user yang sudah login diarahkan ke "/".
    // Selain itu halaman terproteksi: user yang belum login diarahkan ke "/sign-in".
    const Guard = withAuth ? LoginGuard : AuthGuard;

    return {
      path,
      element: (
        <Suspense fallback={<Fallback />}>
          <Guard>
            <Component />
          </Guard>
        </Suspense>
      ),
    };
  }),
  // Catch all route for 404
  { path: "*", element: <NotFound /> },
];

// URL berbentuk /mosly/#/path, jadi server cukup menyajikan index.html.
// Untuk navigasi di luar komponen React (mis. di thunk), pakai router.navigate().
const router = createHashRouter(routeObjects);

export default router;
