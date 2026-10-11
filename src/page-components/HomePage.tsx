"use client";
import { Hero } from '../sections/Hero'
import { Upcoming } from '../sections/Upcoming'
import { Divider } from '../sections/Divider'
import { About } from '../sections/About'
import { Events } from '../sections/Events'
import { SpecialEvents } from '../sections/SpecialEvents'
import { FAQ } from '../sections/FAQ'
import { Feedbacks } from '../sections/Feedbacks'
import { Offer } from '../sections/Offer'

export function HomePage() {
  return (
    <>
      <Hero />
      <Upcoming />
      <Divider />
      <About />
      <Events />
      <SpecialEvents />
      <FAQ />
      <Divider />
      <Feedbacks />
      <Offer />
    </>
  )
}
