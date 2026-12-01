import { useMemo, useState } from "react";
import Project from "../components/Project";
import { myProjects } from "../constants";
import { motion, useMotionValue, useSpring } from "motion/react";

const CATEGORIES = ["All", "Full-Stack", "Backend", "AI", "Frontend"];

const Projects = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 10, stiffness: 50 });
  const springY = useSpring(y, { damping: 10, stiffness: 50 });

  const handleMouseMove = (e) => {
    x.set(e.clientX + 20);
    y.set(e.clientY + 20);
  };

  const [preview, setPreview] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return myProjects;
    return myProjects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="work"
      onMouseMove={handleMouseMove}
      className="relative c-space section-spacing"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="text-heading">My Selected Projects</h2>
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 text-sm rounded-full border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-lavender text-white border-lavender"
                    : "bg-midnight/60 text-neutral-400 border-white/10 hover:text-white hover:border-white/25"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent mt-12 h-[1px] w-full" />

      {filteredProjects.map((project) => (
        <Project key={project.id} {...project} setPreview={setPreview} />
      ))}

      {preview && (
        <motion.img
          src={preview}
          alt="Project preview"
          className="fixed top-0 left-0 z-40 hidden object-cover h-56 rounded-lg shadow-lg pointer-events-none w-80 md:block"
          style={{ x: springX, y: springY }}
        />
      )}
    </section>
  );
};

export default Projects;
