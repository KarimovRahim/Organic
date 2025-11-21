import React, { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";

import back_5 from "../assets/back_5.png"
import hero_2 from "../assets/hero_2.png"
import card_4 from "../assets/card_4.png"
import card_5 from "../assets/card_5.png"


const SingleShop = () => {
  const { i18n, t } = useTranslation();
  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);


  return (
    <div className="w-full flex flex-col items-center dark:bg-gray-900 transition-colors duration-300">
      <div className="w-full h-[474px] flex flex-col justify-center items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${back_5})` }}
      >
        <label htmlFor="" className="font-extrabold text-[70px] text-[#274C5B] transition-colors duration-300">{t("t145")}</label>
      </div>
      <div className="w-[1400px] flex flex-col items-center mt-[170px] mb-[130px]">
        <img src={hero_2} alt="" className="w-full mb-[78px]" data-aos="fade-up" />
        <div className="w-[940px] flex flex-col mb-[70px]">
          <label htmlFor="" className="font-extrabold text-[50px] text-[#274C5B] dark:text-white mb-[18px]" data-aos="fade-right">{t("t134")}</label>
          <label htmlFor="" className="font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 mb-[25px]" data-aos="fade-right" data-aos-delay="100">{t("t135")}</label>
          <label htmlFor="" className="font-medium text-[18.5px] text-[#525C60] dark:text-gray-300" data-aos="fade-right" data-aos-delay="200">{t("t136")}</label>
        </div>
        <div className="w-[940px] flex flex-col">
          <div className="w-full flex flex-row justify-between mb-[29px]">
            <img src={card_4} alt="" className="w-[380px] h-[250px] rounded-[20px]" data-aos="zoom-in" />
            <div className="w-[540px] h-[250px] bg-[#F9F8F8] dark:bg-gray-800 rounded-[20px] p-[39px] flex flex-col transition-all duration-300" data-aos="zoom-in">
              <label htmlFor="" className="font-medium text-[25px] text-[#274C5B] dark:text-white">{t("t137")}</label>
              <label htmlFor="" className="font-normal text-[18.5px] text-[#525C60] dark:text-gray-300">{t("t138")}</label>
            </div>
          </div>
          <div className="w-full flex flex-row justify-between mb-[29px]">
            <div className="w-[540px] h-[250px] bg-[#F9F8F8] dark:bg-gray-800 rounded-[20px] p-[39px] flex flex-col transition-all duration-300" data-aos="zoom-in">
              <label htmlFor="" className="font-medium text-[25px] text-[#274C5B] dark:text-white">{t("t139")}</label>
              <label htmlFor="" className="font-normal text-[18.5px] text-[#525C60] dark:text-gray-300">{t("t140")}</label>
            </div>
            <img src={card_5} alt="" className="w-[380px] h-[250px] rounded-[20px]" data-aos="zoom-in" />
          </div>
        </div>
        <div className="w-[940px] flex flex-col items-start">
          <label htmlFor="" className="font-extrabold text-[35px] text-[#274C5B] dark:text-white mb-[11px]" data-aos="fade-up">{t("t141")}</label>
          <label htmlFor="" className="font-medium text-[18px] text-[#525C60] dark:text-gray-300 mb-[60px]" data-aos="fade-up" data-aos-delay="100">{t("t142")}</label>
          <div className="w-[820px] flex flex-row justify-between">
            <div className="w-[390px] h-[100px] bg-[#F9F8F8] dark:bg-gray-800 rounded-[100px] flex flex-row justify-center items-center gap-[25px] transition-all duration-300" data-aos="flip-left">
              <button className="w-[70px] h-[70px] bg-[#7EB693] rounded-[100px] font-bold text-[25px] text-[#FFFFFF]">01</button>
              <label htmlFor="" className="font-semibold text-[25px] text-[#274C5B] dark:text-white">{t("t143")}</label>
            </div>
            <div className="w-[390px] h-[100px] bg-[#F9F8F8] dark:bg-gray-800 rounded-[100px] flex flex-row justify-center items-center gap-[25px] transition-all duration-300" data-aos="flip-right">
              <button className="w-[70px] h-[70px] bg-[#7EB693] rounded-[100px] font-bold text-[25px] text-[#FFFFFF]">02</button>
              <label htmlFor="" className="font-semibold text-[25px] text-[#274C5B] dark:text-white">{t("t144")}</label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleShop;