import type {Route} from "./+types/index";
import FeaturedProjects from "~/components/FeaturedProjects";
import AboutPreview from "~/components/AboutPreview";
import type {Project} from "~/types";

export function meta({}: Route.MetaArgs) {
  return [
    {title: "Portfolio page | Home"},
    {name: "description", content: "Custom website development"},
  ];
}

// loader fetches projects data(loader function outside of component)
export async function loader({request}: Route.LoaderArgs): Promise<{projects: Project[]}> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/projects`);
  const data = await res.json();

  // Return object(array of Project type)
  return {projects: data};
}

const HomePage = ({loaderData}: Route.ComponentProps) => {
  const {projects} = loaderData;

  return (
    <>
      <FeaturedProjects projects={projects} count={2} />
      <AboutPreview />
    </>
  );
};

export default HomePage;
