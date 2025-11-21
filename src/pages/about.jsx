import React, { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";

import back_1 from "../assets/back_1.png"
import back_2 from "../assets/back_2.png"

import card_1 from "../assets/card_1.png"
import card_2 from "../assets/card_2.png"
import card_3 from "../assets/card_3.png"
import icon_1 from "../assets/icon_1.png"
import icon_2 from "../assets/icon_2.png"
import icon_3 from "../assets/icon_3.png"
import icon_4 from "../assets/icon_4.png"

const About = () => {
  const { i18n, t } = useTranslation();

  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);


  return (
    <div className="w-full dark:bg-gray-900 transition-colors duration-300" >
      <div className="w-full h-[474px] flex flex-col justify-center items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${back_1})` }}
      >
        <label htmlFor="" className="font-extrabold text-[70px] text-[#274C5B] transition-colors duration-300">{t("t92")}</label>
      </div>
      <div className="w-full flex flex-row justify-center items-center gap-[41px]">
        <img src={back_2} alt="" className="w-[976px] h-[929px]" data-aos="fade-right" />
        <div className="w-[675px] flex flex-col">
          <label htmlFor="" className="font-medium text-[36px] italic text-[#7EB693] dark:text-[#68a67d] mb-[9px] transition-colors duration-300">{t("t92")}</label>
          <label htmlFor="" className="w-[800px] font-extrabold text-[50px] text-[#274C5B] dark:text-white mb-[15px] transition-colors duration-300">{t("t93")}</label>
          <label htmlFor="" className="w-[670px] font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 mb-[21px] transition-colors duration-300">{t("t94")}</label>
          <label htmlFor="" className="w-[670px] font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 mb-[50px] transition-colors duration-300">{t("t95")}</label>
          <div className="w-full flex flex-row justify-between mb-[60px]">
            <div className="w-[300px] h-[60px] flex flex-rwo justify-center items-center gap-[15px]" data-aos="fade-up" data-aos-delay="200">
              <img src={card_1} alt="" className="w-[46px] h-[46px]" />
              <label htmlFor="" className="w-[225px] font-medium text-[25px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t96")}</label>
            </div>
            <div className="w-[300px] h-[60px] flex flex-rwo justify-center items-center gap-[15px]" data-aos="fade-up" data-aos-delay="300">
              <img src={card_2} alt="" className="w-14 h-14" />
              <label htmlFor="" className="w-[225px] font-medium text-[25px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t97")}</label>
            </div>
          </div>
          <button className="w-[220px] h-[81px] rounded-[19px] bg-[#274C5B] dark:bg-[#7EB693] font-bold text-[20px] text-[#FFFFFF] transition-colors duration-300" data-aos="zoom-in">{t("t98")}</button>
        </div>
      </div>
      <div className="w-full flex flex-row justify-center bg-[#F9F8F8] dark:bg-gray-800 transition-colors duration-300">
        <div className="w-[1400px] mt-[190px] mb-[190px] flex flex-col items-center">
          <div className="w-full flex flex-row justify-between mb-[70px]">
            <div className="w-[680px] flex flex-col">
              <label htmlFor="" className="font-medium text-[36px] italic text-[#7EB693] dark:text-[#68a67d] mb-[9px] transition-colors duration-300">{t("t99")}</label>
              <label htmlFor="" className="w-[670px] font-extrabold text-[50px] text-[#274C5B] dark:text-white mb-[25px] transition-colors duration-300">{t("t101")}</label>
              <label htmlFor="" className="w-[670px] font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 mb-[38px] transition-colors duration-300">{t("t102")}</label>
              <div className="w-[500px] flex flex-col items-start">
                <button className="w-[340px] h-[81px] rounded-[49px] bg-[#ECECEC] dark:bg-gray-700 font-medium text-[20px] text-[#274C5B] dark:text-white mb-[13px] transition-colors duration-300" data-aos="fade-right">{t("t103")}</button>
                <label htmlFor="" className="w-[444px] self-end font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 mb-[25px] transition-colors duration-300">{t("t104")}</label>
                <button className="w-[340px] h-[81px] rounded-[49px] bg-[#ECECEC] dark:bg-gray-700 font-medium text-[20px] text-[#274C5B] dark:text-white mb-[13px] transition-colors duration-300" data-aos="fade-right" data-aos-delay="100">{t("t105")}</button>
                <label htmlFor="" className="w-[444px] self-end font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 transition-colors duration-300">{t("t106")}</label>
              </div>
            </div>
            <img src={card_3} alt="" className="w-[680px] h-[580px] rounded-[18px]" data-aos="fade-left" />
          </div>
          <div className="w-[1200px] flex flex-row justify-between">
            <div className="w-[260px] flex flex-col items-center rounded-[30px] bg-[#FFFFFF] dark:bg-gray-700 p-[30px] transition-all duration-300" data-aos="flip-up" data-aos-delay="200">
              <img src={icon_1} alt="" className="w-[95px] h-[95px] mb-[15px]" />
              <label htmlFor="" className="font-bold text-[25px] text-[#274C5B] dark:text-white mb-[11px] transition-colors duration-300">{t("t107")}</label>
              <label htmlFor="" className="w-[185px] font-medium text-[18px] text-[#525C60] dark:text-gray-300 text-center mb-[21px] transition-colors duration-300">{t("t108")}</label>
            </div>
            <div className="w-[260px] flex flex-col items-center rounded-[30px] bg-[#FFFFFF] dark:bg-gray-700 p-[30px] transition-all duration-300" data-aos="flip-up" data-aos-delay="300">
              <img src={icon_2} alt="" className="w-[95px] h-[95px] mb-[15px]" />
              <label htmlFor="" className="font-bold text-[25px] text-[#274C5B] dark:text-white mb-[11px] transition-colors duration-300">{t("t109")}</label>
              <label htmlFor="" className="w-[185px] font-medium text-[18px] text-[#525C60] dark:text-gray-300 text-center mb-[21px] transition-colors duration-300">{t("t110")}</label>
            </div>
            <div className="w-[260px] flex flex-col items-center rounded-[30px] bg-[#FFFFFF] dark:bg-gray-700 p-[30px] transition-all duration-300" data-aos="flip-up" data-aos-delay="400">
              <img src={icon_3} alt="" className="w-[95px] h-[95px] mb-[15px]" />
              <label htmlFor="" className="font-bold text-[25px] text-[#274C5B] dark:text-white mb-[11px] transition-colors duration-300">{t("t111")}</label>
              <label htmlFor="" className="w-[185px] font-medium text-[18px] text-[#525C60] dark:text-gray-300 text-center mb-[21px] transition-colors duration-300">{t("t112")}</label>
            </div>
            <div className="w-[260px] flex flex-col items-center rounded-[30px] bg-[#FFFFFF] dark:bg-gray-700 p-[30px] transition-all duration-300" data-aos="flip-up" data-aos-delay="500">
              <img src={icon_4} alt="" className="w-[95px] h-[95px] mb-[15px]" />
              <label htmlFor="" className="w-[210px] font-bold text-[25px] text-[#274C5B] dark:text-white mb-[11px] transition-colors duration-300">{t("t113")}</label>
              <label htmlFor="" className="w-[185px] font-medium text-[18px] text-[#525C60] dark:text-gray-300 text-center mb-[21px] transition-colors duration-300">{t("t114")}</label>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default About;