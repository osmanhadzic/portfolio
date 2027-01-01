import "@/icons/register-resume";
import { Icon } from "@iconify/react/dist/offline";
import { useTranslation } from "react-i18next";
import resume from "@/seo/resume.json";

const Resume = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-[#1f1f1f] px-3 py-5 pb-20 md:px-0">
      <div className="py-10 text-center">
        <h2 className="mb-4 text-xl font-medium uppercase tracking-widest text-white">
          {t("resume.title")}
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={resume.pdf}
            download
            className="bg-blue-500 hover:bg-blue-700 flex transform items-center rounded px-4 py-2 font-semibold text-white shadow-lg transition duration-200 ease-in-out hover:scale-105"
          >
            <Icon icon="mdi:download" className="mr-2" width="20" height="20" />
            {t("resume.title")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Resume;
