import { useTranslation } from "react-i18next";
import site from "@/seo/site.json";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section id="top" className="bg-page">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-x-16 gap-y-10 px-6 pb-[72px] pt-14">
        <div className="min-w-0 flex-[999_1_480px]">
          <h1 className="text-[clamp(42px,6vw,72px)] font-bold leading-[1.05] tracking-[-0.02em]">
            {site.author}
          </h1>
          <p className="mt-3.5 text-[clamp(21px,2.4vw,28px)] font-semibold leading-[1.3]">
            {t("hero.role")}
          </p>
          <p className="mt-5 max-w-[32em] text-[19px]">{t("hero.pitch")}</p>
          <p className="mt-5 font-semibold">{t("hero.open")}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="/resume"
              className="inline-flex min-h-[48px] items-center rounded bg-btn px-[26px] font-semibold text-btn-ink"
            >
              {t("hero.resume")}
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center rounded border border-ink px-[26px] font-semibold"
            >
              {t("hero.contact")}
            </a>
          </div>
        </div>
        <div className="flex-[0_1_280px] bg-card px-3.5 pb-[18px] pt-3.5 shadow-card">
          <picture>
            <source type="image/webp" srcSet="/images/myProfile-400.webp" />
            <img
              src="/images/myProfile-400.jpeg"
              alt={site.author}
              width={252}
              height={252}
              className="aspect-square w-full object-cover object-[50%_20%]"
            />
          </picture>
          <p className="mt-3.5 text-center text-[15px] font-semibold">
            {t("hero.place")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
