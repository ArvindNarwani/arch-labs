import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const isPortalHost = host.startsWith("portal.");
  const path = request.nextUrl.pathname;

  const isAsset =
    path.startsWith("/_next") ||
    path.startsWith("/api") ||
    /\.(?:svg|png|jpg|jpeg|webp|gif|ico|woff2?|txt|xml)$/.test(path);

  // portal.arch-labs.studio serves the portal at its root.
  const needsRewrite = isPortalHost && !path.startsWith("/portal") && !isAsset;
  const effectivePath = needsRewrite
    ? path === "/"
      ? "/portal"
      : `/portal${path}`
    : path;

  const isPortal = effectivePath.startsWith("/portal");
  const isLogin = effectivePath === "/portal/login";

  // Nothing to do on the public site.
  if (!isPortal && !isPortalHost) return NextResponse.next();

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next();

  // Keep redirects clean on the portal subdomain (/login instead of /portal/login).
  const portalUrl = (portalPath: string) => {
    const target = request.nextUrl.clone();
    target.pathname = isPortalHost
      ? portalPath.replace(/^\/portal/, "") || "/"
      : portalPath;
    target.search = "";
    return target;
  };

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (isPortal && !isLogin && !user) {
    const redirectUrl = portalUrl("/portal/login");
    redirectUrl.searchParams.set("next", effectivePath);
    return NextResponse.redirect(redirectUrl);
  }

  if (isLogin && user) {
    return NextResponse.redirect(portalUrl("/portal"));
  }

  // Two-factor policy: Admins and Reviewers must enroll; anyone with a
  // verified factor must complete the challenge before using the portal.
  if (isPortal && user) {
    const exempt =
      isLogin || effectivePath === "/portal/mfa" || effectivePath.startsWith("/portal/security");

    if (!exempt) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role,status")
        .eq("id", user.id)
        .maybeSingle();

      if (profile && profile.status === "active") {
        const [{ data: factors }, { data: aal }] = await Promise.all([
          supabase.auth.mfa.listFactors(),
          supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
        ]);

        const verified = (factors?.all ?? []).filter((f) => f.status === "verified");

        if (verified.length > 0 && aal?.nextLevel === "aal2" && aal.currentLevel !== "aal2") {
          const redirectUrl = portalUrl("/portal/mfa");
          redirectUrl.searchParams.set("next", effectivePath);
          return NextResponse.redirect(redirectUrl);
        }

        if (verified.length === 0 && (profile.role === "admin" || profile.role === "reviewer")) {
          const redirectUrl = portalUrl("/portal/security");
          redirectUrl.searchParams.set("required", "1");
          return NextResponse.redirect(redirectUrl);
        }
      }
    }
  }

  if (isPortal) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  if (needsRewrite) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = effectivePath;
    const rewrite = NextResponse.rewrite(rewriteUrl);
    response.cookies.getAll().forEach((cookie) => rewrite.cookies.set(cookie));
    rewrite.headers.set("X-Robots-Tag", "noindex, nofollow");
    return rewrite;
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
