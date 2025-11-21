import React, { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";

import back_4 from "../assets/back_4.png";
import hero_1 from "../assets/hero_1.png";
import cont_1 from "../assets/cont_1.png";
import cont_2 from "../assets/cont_2.png";
import cont_3 from "../assets/cont_3.png";
import cont_4 from "../assets/cont_4.png";
import cont_5 from "../assets/cont_5.png";
import cont_6 from "../assets/cont_6.png";

const Pages = () => {
  const { i18n, t } = useTranslation();

  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);


  return (
    <div className="w-full flex flex-col items-center dark:bg-gray-900 transition-colors duration-300">
      <div className="w-full h-[474px] flex flex-col justify-center items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${back_4})` }}
      >
        <label htmlFor="" className="font-extrabold text-[70px] text-[#274C5B] transition-colors duration-300">{t("t3")}</label>
      </div>
      <div className="w-[1400px] mt-[200px] flex flex-col items-center">
        <label htmlFor="" className="font-medium text-[36px] italic text-[#7EB693] dark:text-[#68a67d] mb-[9px]" data-aos="fade-down">{t("t119")}</label>
        <label htmlFor="" className="w-[550px] font-extrabold text-[50px] text-[#274C5B] dark:text-white text-center mb-[11px]" data-aos="fade-down" data-aos-delay="100">{t("t120")}</label>
        <div className="w-full flex flex-row justify-center">
          <div className="w-[400px] flex flex-col items-end gap-[39px] mr-[-70px] relative">
            <div className="w-full flex flex-col items-end" data-aos="fade-right" data-aos-delay="200">
              <img src={cont_1} alt="" className="w-[50px] h-[50px] mb-[5px]" />
              <label htmlFor="" className="font-extrabold text-[25px] text-[#274C5B] dark:text-white">{t("t121")}</label>
              <label htmlFor="" className="font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 text-end">{t("t122")}</label>
            </div>
            <div className="w-full flex flex-col items-end" data-aos="fade-right" data-aos-delay="300">
              <img src={cont_2} alt="" className="w-[50px] h-[50px] mb-[5px]" />
              <label htmlFor="" className="font-extrabold text-[25px] text-[#274C5B] dark:text-white">{t("t123")}</label>
              <label htmlFor="" className="font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 text-end">{t("t124")}</label>
            </div>
            <div className="w-full flex flex-col items-end" data-aos="fade-right" data-aos-delay="400">
              <img src={cont_3} alt="" className="w-[50px] h-[50px] mb-[5px]" />
              <label htmlFor="" className="font-extrabold text-[25px] text-[#274C5B] dark:text-white">{t("t125")}</label>
              <label htmlFor="" className="font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 text-end">{t("t126")}</label>
            </div>
          </div>
          <img src={hero_1} alt="" className="w-[740px]" data-aos="zoom-in" data-aos-delay="500" />
          <div className="w-[400px] flex flex-col items-start gap-[39px] ml-[-70px]">
            <div className="w-full flex flex-col items-start" data-aos="fade-left" data-aos-delay="200">
              <img src={cont_4} alt="" className="w-[50px] h-[50px] mb-[5px]" />
              <label htmlFor="" className="font-extrabold text-[25px] text-[#274C5B] dark:text-white">{t("t127")}</label>
              <label htmlFor="" className="font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 text-start">{t("t128")}</label>
            </div>
            <div className="w-full flex flex-col items-start" data-aos="fade-left" data-aos-delay="300">
              <img src={cont_5} alt="" className="w-[50px] h-[50px] mb-[5px]" />
              <label htmlFor="" className="font-extrabold text-[25px] text-[#274C5B] dark:text-white">{t("t129")}</label>
              <label htmlFor="" className="font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 text-start">{t("t130")}</label>
            </div>
            <div className="w-full flex flex-col items-start" data-aos="fade-left" data-aos-delay="400">
              <img src={cont_6} alt="" className="w-[50px] h-[50px] mb-[5px]" />
              <label htmlFor="" className="font-extrabold text-[25px] text-[#274C5B] dark:text-white">{t("t131")}</label>
              <label htmlFor="" className="font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 text-start">{t("t132")}</label>
            </div>
          </div>
        </div>
        <button className="w-[220px] h-[81px] bg-[#FFFFFF] dark:bg-gray-800 rounded-[18px] border-4 border-solid border-[#274C5B] dark:border-[#7EB693] font-extrabold text-[20px] text-[#274C5B] dark:text-white mt-[30px] mb-[100px] transition-all duration-300 hover:scale-110" data-aos="fade-up" data-aos-delay="600">{t("t133")}</button>
      </div>
    </div>
  );
};

export default Pages;