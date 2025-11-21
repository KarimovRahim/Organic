import React, { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";


import back_6 from "../assets/back_6.png"

import cont_7 from "../assets/cont_7.png"
import cont_8 from "../assets/cont_8.png"
import cont_9 from "../assets/cont_9.png"
import cont_10 from "../assets/cont_10.png"
import cont_11 from "../assets/cont_11.png"
import cont_12 from "../assets/cont_12.png"

const Portfolio = () => {
  const { i18n, t } = useTranslation();

  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);


  const data = [
    {
      id: 1,
      name: t("t146"),
      category: t("t147"),
      img: cont_7,
    },
    {
      id: 2,
      name: t("t148"),
      category: t("t149"),
      img: cont_8,
    },
    {
      id: 3,
      name: t("t150"),
      category: t("t151"),
      img: cont_9,
    },
    {
      id: 4,
      name: t("t152"),
      category: t("t153"),
      img: cont_10,
    },
    {
      id: 5,
      name: t("t154"),
      category: t("t155"),
      img: cont_11,
    },
    {
      id: 6,
      name: t("t156"),
      category: t("t157"),
      img: cont_12,
    }
  ]

  return (
    <div className="w-full flex flex-col items-center dark:bg-gray-900 transition-colors duration-300">
      <div className="w-full h-[474px] flex flex-col justify-center items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${back_6})` }}
      >
        <label htmlFor="" className="font-extrabold text-[70px] text-[#274C5B] transition-colors duration-300">{t("t158")}</label>
      </div>
      <div className="w-[1500px] flex flex-row flex-wrap justify-between mt-[150px] mb-[130px] gap-[45px]">
        {data.map((elem) => {
          return (
            <div key={elem.id} className="w-[450px] flex flex-col transition-all duration-300" data-aos="fade-up" data-aos-delay={elem.id * 100}>
              <img src={elem.img} alt="" className="w-[450px] h-[420px] rounded-[14px] mb-[21px] " />
              <label htmlFor="" className="font-extrabold text-[25px] text-[#274C5B] dark:text-white mb-[3px]">{elem.name}</label>
              <label htmlFor="" className="font-medium text-[22px] italic text-[#7EB693] dark:text-[#68a67d]">{elem.category}</label>
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default Portfolio;