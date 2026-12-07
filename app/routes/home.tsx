import type {Route} from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [{title: "Portfolio page"}, {name: "description", content: "Custom website development"}];
}

export default function Home() {
  return (
    <>
      <h1>Portfolio</h1>
    </>
  );
}
