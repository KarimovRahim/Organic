import React, { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";


import back_7 from "../assets/back_7.jpg"

import follow_1 from "../assets/follow_1.png"
import person_1 from "../assets/person_1.png"
import person_2 from "../assets/person_2.png"
import person_3 from "../assets/person_3.png"
import person_4 from "../assets/person_4.png"
import person_5 from "../assets/person_5.png"
import person_6 from "../assets/person_6.png"

const Team = () => {
  const { i18n, t } = useTranslation();

  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);


  const data = [
    {
      id: 1,
      name: t("t163"),
      category: t("t164"),
      img: person_1,
    },
    {
      id: 2,
      name: t("t165"),
      category: t("t166"),
      img: person_2,
    },
    {
      id: 3,
      name: t("t167"),
      category: t("t168"),
      img: person_3,
    },
    {
      id: 4,
      name: t("t169"),
      category: t("t170"),
      img: person_4,
    },
    {
      id: 5,
      name: t("t171"),
      category: t("t172"),
      img: person_5,
    },
    {
      id: 6,
      name: t("t173"),
      category: t("t174"),
      img: person_6,
    }
  ]

  return (
    <div className="w-full flex flex-col items-center dark:bg-gray-900 transition-colors duration-300">
      <div className="w-full h-[474px] flex flex-col justify-center items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${back_7})` }}
      >
        <label htmlFor="" className="font-extrabold text-[70px] text-[#274C5B] transition-colors duration-300">{t("t160")}</label>
      </div>
      <div className="w-[850px] flex flex-col items-center mt-[70px] m-auto">
        <label htmlFor="" className="font-medium text-[36px] italic text-[#7EB693] dark:text-[#68a67d]">{t("t160")}</label>
        <label htmlFor="" className="font-extrabold text-[50px] text-[#274C5B] dark:text-white mb-[15px]">{t("t161")}</label>
        <label htmlFor="" className="font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 text-center">{t("t162")}</label>
      </div>
      <div className="w-[1500px] flex flex-row flex-wrap justify-between mt-[50px] mb-[130px] gap-[45px]">
        {data.map((elem) => {
          return (
            <div key={elem.id} className="w-[450px] flex flex-col bg-[#F9F8F8] dark:bg-gray-800 rounded-[19px] shadow-2xl dark:shadow-gray-900/50 transition-all duration-300" data-aos="fade-up" data-aos-delay={elem.id * 100}>
              <img src={elem.img} alt="" className="w-[450px] rounded-[14px]" />
              <div className="w-full flex flex-row justify-between items-end p-[35px]">
                <div className="flex flex-col">
                  <label htmlFor="" className="font-extrabold text-[25px] text-[#274C5B] dark:text-white mb-[3px]">{elem.name}</label>
                  <label htmlFor="" className="font-medium text-[22px] italic text-[#7EB693] dark:text-[#68a67d]">{elem.category}</label>
                </div>
                <img src={follow_1} alt="" className="w-[100px] h-[23px]" />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default Team;