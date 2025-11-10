import React from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { services } from "../constans";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";

const ServiceCard = ({ index, title, icon, short }) => {
  return (
    <Tilt className="xs:w-[250px] w-full">
      <motion.div
        variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
        className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
      >
        <div
          options={{
            max: 45,
            scale: 1,
            speed: 450,
          }}
          className="bg-tertiary rounded-[20px] py-5 px-8 min-h-[240px] flex justify-evenly items-center flex-col"
        >
          <img src={icon} alt="title" className="w-16 h-16 object-contain" />
          <h3 className="text-secondary text-[20px] font-bold text-center">
            {title}
          </h3>
          {short && (
            <p className="text-white-100 text-[14px] text-center mt-3 max-h-[4.5rem] overflow-hidden">{short}</p>
          )}
        </div>
      </motion.div>
    </Tilt>
  );
};

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>
          Automatisieren Sie Ihren Vertrieb <br /> und steigern Sie Ihren Umsatz!
        </h2>
        <p className={styles.sectionSubText}>
          <span className="text-[#915eff]">Ihr Weg zu mehr Profit</span>
        </p>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
  Stellen Sie sich vor: Ihre Verkaufsprozesse laufen 24/7 automatisch – während Sie sich auf Wachstum und Strategie konzentrieren.
  AI‑gesteuerte Workflows qualifizieren Leads, vereinbaren Termine und erledigen wiederkehrende Aufgaben, 
  sodass Sie mehr Zeit für wichtige Entscheidungen gewinnen. Unsere Lösungen automatisieren Vertriebs- und Marketing‑Tasks, 
  personalisieren Kundenansprache und optimieren Conversion-Rates. Das Ergebnis: mehr Umsatz, weniger Aufwand und skalierbares Wachstum.
      </motion.p>

      <div className="mt-20 flex flex-wrap gap-10">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
