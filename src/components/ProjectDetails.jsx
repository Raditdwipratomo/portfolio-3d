import { useEffect } from "react";
import { motion } from "motion/react";

const ProjectDetails = ({
  title,
  description,
  subDescription,
  image,
  tags,
  href,
  closeModal,
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  const isGitHub = href?.includes("github.com");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center w-full h-full p-4 overflow-y-auto bg-black/60 backdrop-blur-sm"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <motion.div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto border shadow-lg rounded-2xl bg-gradient-to-l from-midnight to-navy border-white/10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close project details"
          className="absolute z-10 p-2 rounded-sm top-4 right-4 bg-midnight/90 hover:bg-gray-600 cursor-pointer"
        >
          <img src="/assets/close.svg" alt="" className="w-6 h-6" />
        </button>

        <img
          src={image}
          alt={title}
          className="object-cover w-full max-h-80 rounded-t-2xl"
        />

        <div className="p-5 sm:p-6">
          <h5
            id="project-modal-title"
            className="mb-2 text-2xl font-bold text-white"
          >
            {title}
          </h5>
          <p className="mb-3 font-normal text-neutral-300">{description}</p>
          {subDescription.map((subDesc, idx) => (
            <p key={idx} className="mb-2.5 text-sm font-normal text-neutral-400">
              • {subDesc}
            </p>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-5 pt-4 border-t border-white/10">
            <div className="flex flex-wrap gap-3">
              {tags.map((tag) => (
                <img
                  src={tag.path}
                  alt={tag.name}
                  title={tag.name}
                  key={tag.id}
                  className="rounded-lg size-9 hover-animation"
                />
              ))}
            </div>
            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-white cursor-pointer hover-animation"
              >
                {isGitHub ? "Source Code" : "Live Demo"}
                <img src="/assets/arrow-up.svg" className="size-4" alt="" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;
