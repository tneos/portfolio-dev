import type {Route} from "./+types/index";
import Hero from "../../components/Hero";

export function meta({}: Route.MetaArgs) {
  return [
    {title: "Portfolio page | Home"},
    {name: "description", content: "Custom website development"},
  ];
}

export default function Home() {
  return (
    <section>
      <Hero name="Thomas" />
    </section>
  );
}
