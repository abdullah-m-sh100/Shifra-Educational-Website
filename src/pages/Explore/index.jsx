import { Helmet } from "react-helmet-async";
import Hero from "./Hero";
import Categories from "./Categories";
import OfferSection from "./OfferSection";
import FeaturedSection from "./FeaturedSection";
import WhyChoose from "./WhyChoose";
import OurStudents from "./OurStudents";

export default function Explore() {
  return (
    <>
      <Helmet>
        <title>Shifra</title>
      </Helmet>
      <Hero />
      <Categories />
      <OfferSection />
      <FeaturedSection />
      <WhyChoose />
      <OurStudents />
    </>
  );
}
