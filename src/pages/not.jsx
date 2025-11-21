import React, { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";


import back_8 from "../assets/back_8.png"

const NotFound = () => {
  const { i18n, t } = useTranslation();

  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);


  return (
    <div className="w-full flex flex-col items-center dark:bg-gray-900 transition-colors duration-300">
      <div className="w-full h-[898px] flex flex-col justify-center items-end bg-cover bg-center bg-no-repeat mb-[70px]"
        style={{ backgroundImage: `url(${back_8})` }}
      >
        <div className="w-[533px] flex flex-col mr-[260px]">
          <label htmlFor="" className="font-black text-[280px] text-[#8FA8A8] dark:text-gray-600 transition-colors duration-300" data-aos="fade-down">404</label>
          <label htmlFor="" className="font-extrabold text-[70px] text-[#274C5B] dark:text-white mt-[-100px] transition-colors duration-300" data-aos="fade-right">{t("t175")}</label>
          <label htmlFor="" className="font-semibold text-[18px] text-[#525C60] dark:text-gray-300 mb-[21px] transition-colors duration-300" data-aos="fade-up">{t("t176")}</label>
          <button className="w-[270px] h-[81px] rounded-[19px] bg-[#274C5B] dark:bg-[#7EB693] font-bold text-[20px] text-[#FFFFFF] transition-colors duration-300 hover:scale-105" data-aos="zoom-in">
            <Link to="/Home">{t("t177")}</Link>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;