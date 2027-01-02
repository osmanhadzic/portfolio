import { useTranslation } from "react-i18next";

const Skills = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-[#1f1f1f] text-white">
      <div className="mx-auto max-w-[1120px] px-6 py-16">
        <h2 className="mb-6 text-[34px] font-bold leading-[1.2]">
          {t("skills.title")}
        </h2>
        <dl>
          {t("skills.groups", { returnObjects: true }).map((group) => (
            <div
              key={group.name}
              className="flex flex-wrap gap-x-12 gap-y-0.5 border-t border-[#5a5a5a] py-3.5"
            >
              <dt className="flex-[1_1_200px] font-semibold text-yellow">
                {group.name}
              </dt>
              <dd className="min-w-0 flex-[3_1_420px] text-lg">
                {group.items}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Skills;
