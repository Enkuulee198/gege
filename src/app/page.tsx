
"use client";

import Link from "next/link";
import Image from "next/image";

import GlassSurface from "@/components/animated/GlassSurface";
import { RegisterForm } from "@/components/register/form/RegisterForm";

import Particles from "@/components/animated/Particles";
import SlicedWaves from "@/components/animated/SlicedWaves";
import Shuffle from "@/components/animated/Shuffle";
import Crosshair from "@/components/animated/Crosshair";
import FallingText from "@/components/animated/FallingText";

const headline =
  "Every great story\nbegins with a name.\nLet this be the start\nof yours.";

const Home = () => {
  return (
    <div className="isolate mx-auto flex min-h-dvh w-full max-w-[86rem] flex-col px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      {/* Background */}
      <Crosshair
        color="#ffffff"
        thickness={1}
        opacity={0.85}
        targetEffect="lock"
        showCoordinates={true}
        clickPulse={true}
        style={{}}
      />

      <div className="pointer-events-none fixed inset-0 -z-10">
        <SlicedWaves dpr={1} />

        <Particles
          particleColors={["#9955ff", "#ce96ff", "#7b72ff"]}
          particleCount={700}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={55}
          glow={0.5}
          twinkle={0.3}
          moveParticlesOnHover
          hoverEffect="parallax"
          drift="down"
          driftSpeed={0.8}
          alphaParticles
          disableRotation
          pixelRatio={1}
          style={{}}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center border-b border-[#cab0ef24] py-2 lg:py-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-bold tracking-tight"
        >
          <span className="grid size-8 place-items-center rounded-xl bg-[#c5a6ff] text-[#211030]">
            <Image src="/icon.svg" alt="" width={32} height={32} />
          </span>
          Astra
        </Link>
      </header>

      {/* Main */}
      <main className="relative z-10 mx-auto grid min-h-0 w-full max-w-[38rem] flex-1 grid-cols-1 content-center gap-2 py-3 sm:py-5 lg:max-w-[76rem] lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-8 xl:gap-20">
        <section className="relative z-10 min-w-0">
          <Shuffle
            text={headline}
            tag="h1"
            textAlign="left"
            shuffleDirection="right"
            duration={0.6}
            shuffleTimes={2}
            animationMode="random"
            stagger={0.04}
            triggerOnce={true}
            triggerOnHover={false}
            className="h-48 w-full whitespace-pre-line text-4xl font-serif font-bold leading-tight text-[#faf5ff] sm:h-56 sm:text-5xl md:h-64 lg:h-80 xl:h-96 2xl:h-112"
            onShuffleComplete={() => {}}
            colorFrom="#9955ff"
            colorTo="#ce96ff"
            color="#faf5ff"
            accentColor="#7b72ff"
          />

          <div className="relative mx-[5%] mt-4 h-[400px] w-[90%]">
            <FallingText
              text="Some sentences are built to last. This one falls apart on contact."
              highlightWords={["falls", "apart"]}
              trigger="hover"
              fontSize="2rem"
              gravity={1}
              restoreDelay={2}
              variant="text"
              split="words"
              order="random"
              bounciness={0.2}
              scatter={0.5}
              stagger={0.03}
              cursorPush={0.5}
              mouseConstraintStiffness={0.2}
              accentColor="#5b8cff"
              draggable
              wireframes={false}
            />
          </div>
        </section>

        {/* Register Form */}
        <div className="flex min-w-0 flex-col justify-center">
          <GlassSurface
            width="100%"
            height="auto"
            contentClassName="h-auto! flex-col items-stretch! p-0!"
          >
            <RegisterForm />
          </GlassSurface>
        </div>
      </main>
    </div>
  );
};

export default Home;
