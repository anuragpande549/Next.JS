// import React from 'react'
import Link from "next/link"
import { Spotlight } from "./ui/Spotlight"
import { Button } from "./ui/moving-border"
function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center w-full min-h-[40rem] py-16 md:py-0 overflow-hidden bg-black">
      <Spotlight
        className="absolute -top-40 left-0 md:-top-20 md:left-60"
        fill="white"
      />
      <div className="relative z-10 w-full max-w-2xl px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
          Master the Art of Music
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8">
          Unlock your musical potential with expert-led courses, hands-on practice, and a vibrant community. Start your journey today and elevate your skills to new heights.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/course"
          >
      <Button
        borderRadius="1.75rem"
        className="bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800"
      >
        Borders are cool
      </Button>
          </Link>

        </div>
      </div>
    </section>
  )
}

export default HeroSection