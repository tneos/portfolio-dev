import type {Route} from "./+types/index";

export function meta({}: Route.MetaArgs) {
  return [
    {title: "Portfolio page | Home"},
    {name: "description", content: "Custom website development"},
  ];
}

export default function Home() {
  return <>Homepage</>;
}
