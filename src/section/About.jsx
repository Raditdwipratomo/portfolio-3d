import { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/Frameworks";

const About = () => {
  const grid2Container = useRef(null);
  return (
    <section id="about" className="c-space section-spacing">
      <h2 className="text-heading">About Me</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1 */}
        <div className="flex items-end grid-default-color grid-1">
          <img
            src="/assets/coding-pov.png"
            alt="Developer workspace setup"
            className="absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"
          />
          <div className="z-10">
            <p className="headtext">Hi, I&apos;m Radit Dwi</p>
            <p className="subtext">
              Over the last 2 years, I have built full-stack web applications
              with React, Next.js, Express.js, and Laravel—focusing on clean
              architecture, security, and responsive UX.
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo" />
        </div>
        {/* Grid 2 */}
        <div className="grid-default-color grid-2">
          <div
            ref={grid2Container}
            className="relative flex items-center justify-center w-full h-full"
          >
            <p className="text-center text-4xl sm:text-5xl text-gray-500 select-none pointer-events-none">
              CODE IS CRAFT
            </p>
            <Card
              text="GRASP"
              style={{ rotate: "22deg", top: "40%", left: "4%" }}
              containerRef={grid2Container}
            />
            <Card
              text="SOLID"
              style={{ rotate: "-18deg", top: "37%", right: "5%" }}
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "12deg", bottom: "6%", right: "5%" }}
              text="Design Patterns"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-18deg", bottom: "6%", left: "5%" }}
              text="Clean APIs"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "15deg", top: "6%", left: "38%" }}
              text="SRP"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "18deg", top: "5%", right: "6%" }}
              containerRef={grid2Container}
              image="/assets/logos/nextjs.svg"
              alt="Next.js"
            />
            <Card
              style={{ rotate: "-15deg", bottom: "7%", left: "42%" }}
              image="/assets/logos/typescript.svg"
              alt="TypeScript"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-20deg", top: "6%", left: "6%" }}
              image="/assets/logos/Express.svg"
              alt="Express.js"
              containerRef={grid2Container}
            />
          </div>
        </div>
        {/* Grid 3 */}
        <div className="grid-black-color grid-3">
          <div className="z-10 w-[50%]">
            <p className="headtext">Time Zone</p>
            <p className="subtext">
              I&apos;m based in Jakarta, Indonesia (GMT+7), and open to remote
              work worldwide.
            </p>
          </div>
          <figure className="absolute left-[30%] top-[10%]">
            <Globe />
          </figure>
        </div>
        {/* Grid 4 */}
        <div className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center headtext">
              Do you want to start a project together?
            </p>
            <CopyEmailButton />
          </div>
        </div>
        {/* Grid 5 */}
        <div className="grid-default-color grid-5">
          <div className="z-10 w-[50%]">
            <p className="headtext">Tech Stack</p>
            <p className="subtext">
              I specialize in TypeScript, React, Next.js, Express.js, Laravel,
              and relational &amp; NoSQL databases to build scalable products.
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
            <Frameworks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
