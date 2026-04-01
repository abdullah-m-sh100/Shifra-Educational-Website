import React from 'react'
import CoursesHero from './CoursesHero'
import Categories from './Categories'
import { Helmet } from 'react-helmet-async'

export default function Courses() {
  return (
    <div>
       <Helmet>
        <title>Shifra - Courses</title>
      </Helmet>
      <CoursesHero/>
      <Categories/>
    </div>
  )
}
