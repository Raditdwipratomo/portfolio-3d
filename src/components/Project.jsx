import { useState } from "react";
import ProjectDetails from "./ProjectDetails";

const Project = ({
  title,
  category,
  description,
  subDescription,
  href,
  image,
  tags,
  setPreview,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        className="flex flex-col justify-between gap-6 py-8 sm:flex-row sm:items-center sm:py-10"
        onMouseEnter={() => setPreview(image)}
        onMouseLeave={() => setPreview(null)}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="object-cover w-full h-44 rounded-xl border border-white/10 sm:hidden"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-2xl">{title}</p>
              {category && (
                <span className="px-2.5 py-0.5 text-xs rounded-full bg-indigo text-neutral-300 border border-white/10">
                  {category}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2 text-sand">
              {tags.map((tag) => (
                <span key={tag.id} className="text-sm md:text-base">
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setPreview(null);
            setIsOpen(true);
          }}
          aria-label={`Read more about ${title}`}
          className="inline-flex items-center self-start gap-2 text-sm text-neutral-300 hover:text-white sm:self-center cursor-pointer hover-animation shrink-0"
        >
          <span>Read More</span>
          <img src="/assets/arrow-right.svg" alt="" className="w-5" />
        </button>
      </div>
      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
      {isOpen && (
        <ProjectDetails
          title={title}
          description={description}
          subDescription={subDescription}
          image={image}
          tags={tags}
          href={href}
          closeModal={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Project;
