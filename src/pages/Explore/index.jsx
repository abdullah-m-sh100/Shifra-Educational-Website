import React from 'react'
import Hero from './Hero'
import OfferSection from './OfferSection'
import FeaturedSection from './FeaturedSection'
import WhyChoose from './WhyChoose'
import OurStudents from './OurStudents'
import { Helmet } from 'react-helmet-async'

export default function Explore() {
  return (
    <div>
      <Helmet>
        <title>Shifra</title>
      </Helmet>
      <Hero/>
      <OfferSection/>
      <FeaturedSection/>
      <WhyChoose/>
      <OurStudents/>
    </div>
  )
}
