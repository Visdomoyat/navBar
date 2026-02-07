import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "NavBar" },
    { name: "description", content: "Welcome to Navbars!" },
  ];
}

export default function Home() {
  return <Navbar />;
}
