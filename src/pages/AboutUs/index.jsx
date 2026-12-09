import { Helmet } from "react-helmet-async";
import Hero from "./Hero";
import Values from "./Values";
import Stats from "./Stats";
import OurTeam from "./OurTeam";

export default function AboutUs() {
  return (
    <>
      <Helmet>
        <title>Shifra - About Us</title>
      </Helmet>
      <Hero />
      <Values />
      <Stats />
      <OurTeam />
    </>
  );
}
