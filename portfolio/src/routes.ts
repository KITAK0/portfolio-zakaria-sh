import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [index("routes/home.tsx"), route("fr", "routes/home-fr.tsx")] satisfies RouteConfig;
