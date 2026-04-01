import React from "react";
import Hero from "./Hero";
import OurTeam from "./OurTeam";
import { Helmet } from "react-helmet-async";

export default function AboutUs() {
  return (
    <div>
       <Helmet>
        <title>Shifra - About Us</title>
      </Helmet>
      <Hero />
      <OurTeam />
    </div>
  );
}
