import { useTranslation } from "react-i18next";

const Experience = () => {
  const { t } = useTranslation();

  return (
    <section id="experience" className="scroll-mt-4 bg-page">
      <div className="mx-auto max-w-[1120px] px-6 py-[72px]">
        <h2 className="mb-8 text-[34px] font-bold leading-[1.2]">
          {t("experience.title")}
        </h2>
        {t("experience.jobs", { returnObjects: true }).map((job) => (
          <article
            key={job.company}
            className="flex flex-wrap gap-x-12 gap-y-3 border-t border-ink py-7"
          >
            <div className="flex-[1_1_240px]">
              <h3 className="text-[22px] font-bold leading-[1.3]">
                {job.company}
              </h3>
              <p className="mt-1 font-semibold">{job.title}</p>
              <p className="mt-1 text-[15px]">{job.years}</p>
            </div>
            <ul className="flex min-w-0 flex-[3_1_420px] list-disc flex-col gap-2.5 pl-5">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
