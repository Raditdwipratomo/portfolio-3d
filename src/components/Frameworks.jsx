import { OrbitingCircles } from "./OrbitingCircles";

const skills = [
  "typescript",
  "nextjs",
  "react",
  "tailwindcss",
  "javascript",
  "Express",
  "Laravel",
  "PHP",
  "mongodb",
  "postgree",
  "prisma",
  "mysql",
  "zustand",
  "zod",
  "threejs",
  "vitejs",
  "git",
];

const reversedSkills = [...skills].reverse();

export function Frameworks() {
  return (
    <div className="relative flex h-[15rem] w-full flex-col items-center justify-center">
      <OrbitingCircles iconSize={40}>
        {skills.map((skill) => (
          <Icon key={skill} src={`/assets/logos/${skill}.svg`} alt={skill} />
        ))}
      </OrbitingCircles>
      <OrbitingCircles iconSize={25} radius={100} reverse speed={2}>
        {reversedSkills.map((skill) => (
          <Icon key={skill} src={`/assets/logos/${skill}.svg`} alt={skill} />
        ))}
      </OrbitingCircles>
    </div>
  );
}

const Icon = ({ src, alt }) => (
  <img
    src={src}
    alt={alt}
    title={alt}
    className="duration-200 rounded-sm hover:scale-110"
  />
);
