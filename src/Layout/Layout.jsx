import React, { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import { Link, Outlet } from 'react-router-dom'
import AOS from "aos";
import "aos/dist/aos.css";
import Switch from '../components/swintcher';


import logo from "../assets/logo.png"
import follow from "../assets/follow.png"
import back4 from "../assets/back4.png"

const Layout = () => {

  const [lang, setLang] = useState("");
  const { i18n, t } = useTranslation();

  const handleLang = (e) => {
    const selectedLang = e.target.value;
    setLang(selectedLang);
    i18n.changeLanguage(selectedLang);
  };

  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const userTheme = localStorage.getItem('theme');

    const isDarkTheme =
      userTheme === 'dark' ||
      (!userTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);

    if (isDarkTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    setIsDark(isDarkTheme);
  }, []);


  const handleToggle = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.classList.toggle('dark', newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  return (
    <div className="w-[2025px] flex flex-col items-center m-auto dark:bg-gray-900 transition-colors duration-300">
      <div className="w-[1800px] h-[70px] mt-[30px] mb-[60px] flex flex-row justify-between items-center">
        <img src={logo} alt="" className="w-[200px] h-[53px]" />
        <div className="gap-[41px] h-[30px] flex flex-row justify-between">
          <Link to={"/Home"}>
            <label htmlFor="" className="font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t1")}</label>
          </Link>
          <Link to={"/About"}>
            <label htmlFor="" className="font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t2")}</label>
          </Link>
          <Link to={"/Pages"}>
            <label htmlFor="" className="font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t3")}</label>
          </Link>
          <Link to={"/Shop"}>
            <label htmlFor="" className="font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t4")}</label>
          </Link>
          <Link to={"/404"}>
            <label htmlFor="" className="font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t5")}</label>
          </Link>
          <Link to={"/Portfolio"}>
            <label htmlFor="" className="font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t6")}</label>
          </Link>
          <Link to={"/Team"}>
            <label htmlFor="" className="font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t159")}</label>
          </Link>
          {/* <Link to={"/404"}>
            <label htmlFor="" className="font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300">404</label>
          </Link> */}

        </div>
        <select value={lang} onChange={handleLang} className="bg-white dark:bg-gray-800 text-[#274C5B] dark:text-white rounded-lg p-2 transition-colors duration-300">
          <option value="en">English</option>
          <option value="ru">Русский</option>
          <option value="tj">Точики</option>
        </select>
        <Switch darkChecked={isDark} darkOnchange={handleToggle} />
      </div>

      <Outlet />

      <div className="w-[1400px] h-[323px] rounded-[14px] bg-center bg-cover bg-no-repeat flex flex-col justify-center items-center mt-[70px] mb-[190px]"
        style={{ backgroundImage: `url(${back4})` }}
      >
        <div className="w-[1200px] h-[100px] flex flex-row justify-between items-center">
          <label htmlFor="" className="w-[357px] font-extrabold text-[50px] text-[#FFFFFF] transition-colors duration-300">{t("t74")}</label>
          <div className="flex flex-row gap-[11px]">
            <input placeholder='Your E-Mail Address' type="text" className="w-[350px] h-[81px] border-none rounded-[18px] bg-[#FFFFFF] dark:bg-gray-800 p-[21px] text-gray-500 dark:text-gray-300 text-[20px] transition-colors duration-300" />
            <button className="w-[220px] h-[81px] bg-[#274C5B] dark:bg-[#7EB693] rounded-[18px] font-bold text-[20px] text-[#FFFFFF] transition-colors duration-300">{t("t75")}</button>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-row justify-center gap-[100px] mt-[70px]">
        <div className="w-[290px] h-[300px] flex flex-col items-end pr-[50px] border-r-3 border-r-solib border-r-[#d4d4d4] dark:border-r-gray-600 transition-colors duration-300">
          <label htmlFor="" className="font-bold text-[30px] text-[#274C5B] dark:text-white mb-[35px] transition-colors duration-300">{t("t8")}</label>
          <label htmlFor="" className="font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t9")}</label>
          <label htmlFor="" className="font-medium text-[18px] text-[#274C5B] dark:text-gray-300 mb-[21px] transition-colors duration-300">{t("t10")}</label>
          <label htmlFor="" className="font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t11")}</label>
          <label htmlFor="" className="font-medium text-[18px] text-[#274C5B] dark:text-gray-300 mb-[21px] transition-colors duration-300">{t("t12")}</label>
          <label htmlFor="" className="font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t13")}</label>
          <label htmlFor="" className="font-medium text-[18px] text-[#274C5B] dark:text-gray-300 transition-colors duration-300">{t("t14")}</label>
        </div>
        <div className="w-[500px] flex flex-col items-center mb-[200px]">
          <img src={logo} alt="" className="w-[200px] h-[53px]" />
          <label htmlFor="" className="font-medium text-[18px] text-[#274C5B] dark:text-gray-300 text-center mt-[23px] mb-[50px] transition-colors duration-300">
            {t("t21")}
          </label>
          <img src={follow} alt="" className="w-[285px] h-[60px]" />
        </div>
        <div className="w-[290px] h-[300px] flex flex-col items-start pl-[50px] border-l-3 border-l-solib border-l-[#d4d4d4] dark:border-l-gray-600 transition-colors duration-300">
          <label htmlFor="" className="font-bold text-[30px] text-[#274C5B] dark:text-white mb-[30px] transition-colors duration-300">{t("t15")}</label>
          <label htmlFor="" className="font-medium text-[18px] text-[#274C5B] dark:text-gray-300 mb-[21px] transition-colors duration-300">{t("t16")}</label>
          <label htmlFor="" className="font-medium text-[18px] text-[#274C5B] dark:text-gray-300 mb-[21px] transition-colors duration-300">{t("t17")}</label>
          <label htmlFor="" className="font-medium text-[18px] text-[#274C5B] dark:text-gray-300 mb-[21px] transition-colors duration-300">{t("t18")}</label>
          <label htmlFor="" className="font-medium text-[18px] text-[#274C5B] dark:text-gray-300 mb-[21px] transition-colors duration-300">{t("t19")}</label>
          <label htmlFor="" className="font-medium text-[18px] text-[#274C5B] dark:text-gray-300 transition-colors duration-300">{t("t20")}</label>
        </div>
      </div>
      <label htmlFor="" className="font-black text-[19px] text-[#525C60] dark:text-gray-400 m-auto mb-[21px] transition-colors duration-300">{t("t7")}</label>
    </div>
  )
}

export default Layout