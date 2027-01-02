import { useTranslation } from "react-i18next";
import site from "@/seo/site.json";

const cardClass = "flex min-w-0 flex-col rounded border border-ink p-6 sm:p-7";
const linkClass =
  "inline-block py-2.5 font-semibold underline underline-offset-4";

const Projects = () => {
  const { t } = useTranslation();

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1120px] scroll-mt-4 px-6 py-[72px]"
    >
      <h2 className="mb-8 text-[34px] font-bold leading-[1.2]">
        {t("projects.title")}
      </h2>
      <div className="flex flex-wrap items-stretch gap-6">
        <article className={`${cardClass} flex-[3_1_420px]`}>
          <h3 className="text-[28px] font-bold leading-[1.2]">AgroNode</h3>
          <p className="mt-3">{t("projects.agronode.description")}</p>
          <ol
            aria-label={t("projects.agronode.path_label")}
            className="my-6 flex flex-wrap gap-2"
          >
            {t("projects.agronode.path", { returnObjects: true }).map(
              (step) => (
                <li
                  key={step.name}
                  className="flex-[1_1_88px] rounded bg-chip px-3 py-2.5 leading-[1.3]"
                >
                  <strong className="block text-[15px] font-bold">
                    {step.name}
                  </strong>
                  <span className="text-[13px]">{step.does}</span>
                </li>
              ),
            )}
          </ol>
          <p className="mb-6 text-[15px]">
            <strong className="font-bold">{t("projects.my_role")}</strong>{" "}
            {t("projects.agronode.role")}
          </p>
          <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={site.links.agronode}
              aria-label="AgroNode GitHub"
              className={linkClass}
            >
              GitHub
            </a>
            <a href="/blog/greenhouse" className={linkClass}>
              {t("projects.agronode.article")}
            </a>
          </div>
        </article>

        <article className={`${cardClass} flex-[2_1_300px]`}>
          <h3 className="text-[28px] font-bold leading-[1.2]">LogSeeker</h3>
          <p className="mt-3">{t("projects.logseeker.description")}</p>
          <pre className="my-6 whitespace-pre-wrap rounded bg-[#1f1f1f] p-4 text-sm leading-[1.6] text-[#f2ead6] [overflow-wrap:anywhere]">
            $ ./log-seeker analyze-type-log app.csv ERROR --format csv
          </pre>
          <p className="mb-6 text-[15px]">
            <strong className="font-bold">{t("projects.my_role")}</strong>{" "}
            {t("projects.logseeker.role")}
          </p>
          <div className="mt-auto">
            <a
              href={site.links.logseeker}
              aria-label="LogSeeker GitHub"
              className={linkClass}
            >
              GitHub
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Projects;
