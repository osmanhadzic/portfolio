import { useTranslation } from "react-i18next";

const linkClass =
  "inline-flex rounded-sm border border-gray-dark px-4 py-2 text-sm font-medium text-gray-dark shadow-card transition-shadow hover:shadow-card-hover dark:border-white dark:text-white";

const Projects = () => {
  const { t } = useTranslation();
  const details = ["audience", "role", "stage"] as const;

  return (
    <section className="bg-yellow px-4 py-10 dark:bg-[#494949] sm:px-6 lg:px-8">
      <h2 className="mb-10 text-center text-xl font-medium uppercase tracking-widest text-gray-dark dark:text-white">
        {t("projects.title")}
      </h2>

      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        {t("projects.projects", { returnObjects: true }).map((project) => (
          <article
            key={project.title}
            className="flex flex-col rounded-sm border border-gray-dark bg-white p-6 text-gray-dark shadow-card dark:border-white dark:bg-gray-dark dark:text-white"
          >
            <h3 className="mb-2 text-2xl font-semibold">{project.title}</h3>
            <p className="leading-7">{project.description}</p>

            <dl className="mt-4 space-y-1 text-sm">
              {details.map((key) => (
                <div key={key}>
                  <dt className="inline font-semibold">
                    {t(`projects.labels.${key}`)}:{" "}
                  </dt>
                  <dd className="inline">{project[key]}</dd>
                </div>
              ))}
            </dl>

            <ul
              aria-label={t("projects.labels.technologies")}
              className="mt-4 flex flex-wrap gap-2"
            >
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-xl bg-yellow px-[5px] py-[2px] text-sm dark:bg-[#919191]"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub`}
                className={linkClass}
              >
                GitHub
              </a>
              {/* A full page load opens the article at the top; <Link> keeps the scroll position. */}
              {"article" in project && project.article && (
                <a href={project.article.url} className={linkClass}>
                  {project.article.title}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
