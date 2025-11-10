import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";
import "react-vertical-timeline-component/style.min.css";
import { styles } from "../styles";
import { experiences } from "../constans";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => {
  // Extract any points that contain example KPIs so we can show them prominently
  const kpiLines = (experience.points || []).filter((p) =>
    p.toLowerCase().includes("beispiel-kpi")
  );

  return (
    <VerticalTimelineElement
      contentStyle={{ background: "#1d1836", color: "#fff" }}
      contentArrowStyle={{ borderRight: "7px solid #232631" }}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className="flex justify-center items-center w-full h-full">
          <img
            src={experience.icon}
            alt={experience.company_name}
            className="w-[60%] h-[60%] object-contain"
          />
        </div>
      }
    >
      <div>
        <h3 className="text-secondary text-[24px] font-bold">
          {experience.title}
        </h3>
        <p
          className="text-secondary text-[16px] font-semibold"
          style={{ margin: 0 }}
        >
          {experience.company_name}
        </p>
      </div>

      {kpiLines.length > 0 && (
        <div className="mt-4 p-3 rounded-md bg-gradient-to-r from-[#131025] to-[#1b1630]">
          <strong className="text-[#ffd580] text-sm">Beispiel-KPIs</strong>
          <div className="mt-2 space-y-1">
            {kpiLines.map((k, i) => (
              <p key={`kpi-${i}`} className="text-white-100 text-[14px]">
                {k.replace(/Beispiel-?KPIs?:?/i, "").trim()}
              </p>
            ))}
          </div>
        </div>
      )}

      <ul className="mt-5 list-disc ml-5 space-y-2 ">
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className="text-white-100 text-[14px] pl-1 tracking-wider"
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Der Schlüssel zum Erfolg</p>
        <h2 className={styles.sectionHeadText}>Der Prozess</h2>
      </motion.div>
      <div className="mt-20 flex flex-col">
        <VerticalTimeline>
          {experiences.map((experience, index) => (
            <ExperienceCard key={index} experience={experience} />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
