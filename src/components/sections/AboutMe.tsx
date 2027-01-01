import { Icon } from "@iconify/react/dist/offline";
import { useTranslation } from "react-i18next";

const AboutMe = () => {
  const { t } = useTranslation();

  const originalImageName = String(t("about_me.image"));
  const imageBaseName = originalImageName.replace(/\.[^/.]+$/, "");
  const profileAlt = "Osman Hadžić";

  return (
    <section className="bg-gray-800 dark:bg-gray-900 relative py-5 md:py-10">
      <h2 className="text-gray-100 dark:text-gray-200 text-center text-xl font-medium uppercase tracking-widest">
        {t("about_me.title")}
      </h2>

      <div className="flex flex-col items-center justify-center gap-10 px-10 pb-10 md:flex-row md:pb-0">
        <div className="text-center md:w-1/3">
          <div className="bg-gray-100 dark:bg-gray-800 mb-[30px] mt-[55px] inline-block p-4 pb-10 shadow-card">
            <picture>
              <source
                type="image/webp"
                srcSet={`/images/${imageBaseName}-200.webp 200w, /images/${imageBaseName}-400.webp 400w`}
                sizes="200px"
              />
              <img
                src={`/images/${imageBaseName}-200.jpeg`}
                srcSet={`/images/${imageBaseName}-200.jpeg 200w, /images/${imageBaseName}-400.jpeg 400w`}
                sizes="200px"
                alt={profileAlt}
                width={200}
                height={200}
                loading="lazy"
                decoding="async"
                className="w-[200px] rounded"
              />
            </picture>
            <div className="mt-3 flex justify-between">
              {t("about_me.tech_stacks", { returnObjects: true })?.map(
                (tech: string) => (
                  <Icon
                    key={tech}
                    icon={tech}
                    style={{
                      fontSize: 50,
                      color: "#E5E5E5", // Light gray color for icons
                    }}
                  />
                ),
              )}
            </div>
          </div>
        </div>
        <div className="md:w-2/3">
          <div className="border-gray-600 dark:border-gray-700 rounded-sm border">
            <div className="border-gray-600 dark:border-gray-700 bg-gray-200 dark:bg-gray-800 flex items-center gap-3 border-b px-3 py-2">
              <Icon icon="emojione:red-circle" width={10} />
              <Icon icon="twemoji:yellow-circle" width={10} />
              <Icon icon="twemoji:green-circle" width={10} />
            </div>
            <div
              className="text-gray-800 dark:text-gray-300 p-3 text-justify"
              style={{
                height: "auto",
                fontSize: "132%",
                lineHeight: "200%",
              }}
            >
              <br />
              <span className="dark:text-gray-300 font-mono text-xl font-medium">
                {t("about_me.greeting")}{" "}
              </span>
              <br />
              <br />
              <p className="dark:text-gray-300 text-sl font-small font-mono whitespace-pre-line">
                {t("about_me.content")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
