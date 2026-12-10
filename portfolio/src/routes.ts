import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("fr", "routes/home-fr.tsx"),
  route("work/:slug", "routes/case-study.tsx"),
  route("fr/work/:slug", "routes/case-study-fr.tsx"),
  route("api/contact", "routes/api-contact.ts"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
