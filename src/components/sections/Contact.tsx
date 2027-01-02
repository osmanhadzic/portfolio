import { useTranslation } from "react-i18next";
import site from "@/seo/site.json";

const linkClass = "py-2.5 font-semibold underline underline-offset-4";

const Contact = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="scroll-mt-4 bg-page">
      <div className="mx-auto max-w-[1120px] px-6 pt-16">
        <h2 className="text-[34px] font-bold leading-[1.2]">
          {t("contact.title")}
        </h2>
        <p className="mb-6 mt-3 max-w-[34em]">{t("contact.text")}</p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          <a
            href={`mailto:${site.links.email}`}
            className="inline-flex min-h-[48px] items-center rounded bg-btn px-6 font-semibold text-btn-ink"
          >
            {site.links.email}
          </a>
          <a href={site.links.linkedin} className={linkClass}>
            LinkedIn
          </a>
          <a href={site.links.github} className={linkClass}>
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
