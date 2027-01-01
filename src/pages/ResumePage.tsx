import Seo from "@/seo/Seo";
import resume from "@/seo/resume.json";
import site from "@/seo/site.json";
import { Link } from "react-router-dom";

const buttonClass =
  "inline-flex rounded-sm border border-gray-dark px-4 py-2 text-sm font-medium text-gray-dark shadow-card transition-shadow hover:shadow-card-hover dark:border-white dark:text-white";
const headingClass =
  "mb-4 mt-8 border-b border-gray-dark pb-1 text-xl font-semibold dark:border-white";
const linkClass = "underline hover:text-gray dark:hover:text-gray-light";

/** Text of public/Osman-Hadzic-CV.pdf. Update src/seo/resume.json together with the PDF. */
export default function ResumePage() {
  return (
    <>
      <Seo
        title={site.resume.title}
        description={site.resume.description}
        canonical="/resume"
      />
      <div className="min-h-screen bg-yellow px-4 py-10 dark:bg-[#494949] sm:px-6 lg:px-8">
        <main className="mx-auto w-full max-w-5xl">
          <div className="mb-6 flex flex-wrap gap-3">
            <Link to="/" className={buttonClass}>
              Home
            </Link>
            <a href={resume.pdf} download className={buttonClass}>
              Download PDF
            </a>
          </div>

          <article className="rounded-sm border border-gray-dark bg-white p-6 text-gray-dark shadow-card dark:border-white dark:bg-gray-dark dark:text-white">
            <h1 className="mb-2 text-3xl font-bold">{resume.name}</h1>
            <p>{resume.location}</p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {resume.links.map(({ label, url }) => (
                <li key={url}>
                  <a href={url} className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <h2 className={headingClass}>Professional Summary</h2>
            <p className="leading-7">{resume.summary}</p>

            {resume.sections.map((section) => (
              <section key={section.title}>
                <h2 className={headingClass}>{section.title}</h2>
                <div className="space-y-6">
                  {section.items.map((item) => (
                    <div key={item.title}>
                      <div className="flex flex-wrap justify-between gap-x-4">
                        <h3 className="text-lg font-semibold">
                          {"url" in item && item.url ? (
                            <a href={item.url} className={linkClass}>
                              {item.title}
                            </a>
                          ) : (
                            item.title
                          )}
                        </h3>
                        {item.period && <p>{item.period}</p>}
                      </div>
                      <div className="flex flex-wrap justify-between gap-x-4 text-sm">
                        <p>{item.subtitle}</p>
                        <p>{item.note}</p>
                      </div>
                      {item.points.length > 0 && (
                        <ul className="mt-2 list-disc space-y-1 pl-6 leading-7">
                          {item.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <h2 className={headingClass}>Technical Skills</h2>
            <ul className="space-y-1">
              {resume.skills.map((skill) => (
                <li key={skill.title}>
                  <strong className="font-semibold">{skill.title}:</strong>{" "}
                  {skill.text}
                </li>
              ))}
            </ul>
          </article>
        </main>
      </div>
    </>
  );
}
