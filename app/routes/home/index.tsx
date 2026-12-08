import type {Route} from "./+types/index";

export function meta({}: Route.MetaArgs) {
  return [
    {title: "Portfolio page | Home"},
    {name: "description", content: "Custom website development"},
  ];
}

export default function Home() {
  console.log("Home page");
  return (
    <section>
      <h2 className="text-3xl font-bold text-black mb-8 text-center">Welcome to My Portfolio</h2>
    </section>
  );
}
