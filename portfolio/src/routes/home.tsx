import { HomePage } from "~/components/home-page";
import { pageDescription, pageTitle } from "~/lib/seo";

import type { Route } from "./+types/home";

export function meta(_: Route.MetaArgs) {
  return [{ title: pageTitle("en") }, { name: "description", content: pageDescription("en") }];
}

export default function HomeRoute() {
  return <HomePage locale="en" />;
}
