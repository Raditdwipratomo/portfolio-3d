import { lazy, Suspense } from "react";
import { useMediaQuery } from "react-responsive";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/ParallaxBackground";

const HeroCanvas = lazy(() => import("../components/HeroCanvas"));

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  return (
    <section
      id="home"
      className="relative flex items-start justify-center md:items-start md:justify-start w-full min-h-screen overflow-hidden"
    >
      <div className="relative z-10 w-full container mx-auto max-w-7xl c-space">
        <HeroText />
      </div>
      <ParallaxBackground />
      <figure className="absolute inset-0 w-full h-screen">
        <Suspense fallback={null}>
          <HeroCanvas isMobile={isMobile} />
        </Suspense>
      </figure>
    </section>
  );
};

export default Hero;
