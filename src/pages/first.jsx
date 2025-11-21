import React, { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";


import back from "../assets/back.png"
import back1 from "../assets/back1.png"
import back2 from "../assets/back2.png"
import back3 from "../assets/back3.png"
import card from "../assets/card.png"
import card2 from "../assets/card2.png"
import hero from "../assets/hero.png"
import icon from "../assets/icon.png"
import icon2 from "../assets/icon2.png"

import cont from "../assets/cont.png"
import cont2 from "../assets/cont2.png"
import cont3 from "../assets/cont3.png"
import cont4 from "../assets/cont4.png"
import cont5 from "../assets/cont5.png"
import cont6 from "../assets/cont6.png"
import cont7 from "../assets/cont7.png"
import cont8 from "../assets/cont8.png"
import stars from "../assets/stars.png"
import avatar from "../assets/avatar.png"
import box from "../assets/box.png"
import box1 from "../assets/box1.png"
import box2 from "../assets/box2.png"

const First = () => {
  const { i18n, t } = useTranslation();

  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);

  const data = [
    {
      id: 1,
      name: t("t76"),
      category: t("t77"),
      price: "$13.00",
      old_price: "$20.00",
      img: cont,
    },
    {
      id: 2,
      name: t("t78"),
      category: t("t79"),
      price: "$14.00",
      old_price: "$20.00",
      img: cont2,
    },
    {
      id: 3,
      name: t("t80"),
      category: t("t81"),
      price: "$15.00",
      old_price: "$20.00",
      img: cont3,
    },
    {
      id: 4,
      name: t("t82"),
      category: t("t83"),
      price: "$17.00",
      old_price: "$20.00",
      img: cont4,
    },
    {
      id: 5,
      name: t("t84"),
      category: t("t85"),
      price: "$11.00",
      old_price: "$20.00",
      img: cont5,
    },
    {
      id: 6,
      name: t("t86"),
      category: t("t87"),
      price: "$12.00",
      old_price: "$20.00",
      img: cont6,
    },
    {
      id: 7,
      name: t("t88"),
      category: t("t89"),
      price: "$17.00",
      old_price: "$20.00",
      img: cont7,
    },
    {
      id: 8,
      name: t("t90"),
      category: t("t91"),
      price: "$15.00",
      old_price: "$20.00",
      img: cont8,
    },
  ]


  return (
    <div className="w-full flex flex-col items-center m-auto dark:bg-gray-900 transition-colors duration-300">
      <div className="w-full h-[900px]" style={{ backgroundImage: `url(${back})` }}>
        <div className="w-[530px] flex flex-col gap-[25px] mt-[200px] ml-[260px]">
          <label htmlFor="" className="font-normal text-[36px] text-[#68A47F] dark:text-[#7EB693] transition-colors duration-300">{t("t24")}</label>
          <label htmlFor="" className="font-extrabold text-[70px] text-[#274C5B] mb-[25px] transition-colors duration-300" data-aos-duration="800" data-aos="fade-right">{t("t22")}</label>
          <button className="w-[220px] h-[81px] rounded-[21px] bg-[#EFD372] dark:bg-[#7EB693] font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300" data-aos-duration="800" data-aos="zoom-in">{t("t23")}</button>
        </div>
      </div>
      <div className="w-[1400px] flex flex-row justify-between mt-[150px] mb-[150px]">
        <div className="w-[680px] bg-no-repeat rounded-[21px] h-[370px] flex flex-col"
          style={{ backgroundImage: `url(${card2})` }} data-aos-duration="800" data-aos="fade-right">
          <div className="w-[280px] flex flex-col gap-[7px] mt-[110px] ml-[55px]">
            <label htmlFor="" className="font-normal text-[36px] italic text-[#FFFFFF] transition-colors duration-300">{t("t25")}</label>
            <label htmlFor="" className="font-extrabold text-[40px] text-[#FFFFFF] transition-colors duration-300">{t("t26")}</label>
          </div>
        </div>
        <div className="w-[680px] bg-no-repeat rounded-[21px] h-[370px] flex flex-col"
          style={{ backgroundImage: `url(${card})` }} data-aos-duration="800" data-aos="fade-left">
          <div className="w-[280px] flex flex-col gap-[7px] mt-[110px] ml-[55px]">
            <label htmlFor="" className="font-normal text-[36px] italic text-[#7EB693] dark:text-[#68a67d] transition-colors duration-300">{t("t27")}</label>
            <label htmlFor="" className="font-extrabold text-[40px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t28")}</label>
          </div>
        </div>
      </div>
      <div className="w-full h-[1100px] flex flex-row items-center justify-center bg-[#f9f8f8] dark:bg-gray-800 mb-[150px] transition-colors duration-300">
        <img src={hero} alt="" className="w-[911px] h-[867px]" data-aos-duration="800" data-aos="fade-right" />
        <div className="w-[702px] flex flex-col ml-[-70px]">
          <label htmlFor="" className="font-normaal text-[36px] italic text-[#7EB693] dark:text-[#68a67d] mb-[9px] transition-colors duration-300">{t("t36")}</label>
          <label htmlFor="" className="font-extrabold text-[50px] text-[#274C5B] dark:text-white mb-3.5 transition-colors duration-300" data-aos-duration="800" data-aos="fade-left">{t("t29")}</label>
          <label htmlFor="" className="font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 mb-[50px] transition-colors duration-300" data-aos-duration="800" data-aos="fade-left" data-aos-delay="100">{t("t30")}</label>
          <div className="w-[560px] h-[390px] flex flex-col justify-between">
            <div className="w-full h-[100px] flex flex-row gap-[19px]" data-aos-duration="800" data-aos="fade-up" data-aos-delay="200">
              <img src={icon} alt="" className="w-[100px] h-[100px]" />
              <label htmlFor="" className="w-[444px] flex flex-col font-extrabold text-[25px] text-[#274C5B] dark:text-white transition-colors duration-300">
                {t("t31")}
                <span className="font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 transition-colors duration-300">{t("t32")}</span>
              </label>
            </div>
            <div className="w-full h-[100px] flex flex-row gap-[19px] mt-[19px]" data-aos-duration="800" data-aos="fade-up" data-aos-delay="300">
              <img src={icon2} alt="" className="w-[100px] h-[100px]" />
              <label htmlFor="" className="w-[444px] flex flex-col font-extrabold text-[25px] text-[#274C5B] dark:text-white transition-colors duration-300">
                {t("t33")}
                <span className="font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 transition-colors duration-300">{t("t34")}</span>
              </label>
            </div>
            <button className="w-[220px] h-[81px] mt-[46px] bg-[#274C5B] dark:bg-[#7EB693] rounded-[18px] font-bold text-[20px] text-[#FFFFFF] transition-colors duration-300" data-aos-duration="800" data-aos="zoom-in" data-aos-delay="400">{t("t35")}</button>
          </div>
        </div>
      </div>
      <div className="w-[1400px] flex flex-col items-center mt-[180px]">
        <label htmlFor="" className="font-medium text-[36px] italic text-[#7EB693] dark:text-[#68a67d] mb-[9px] transition-colors duration-300" data-aos-duration="800" data-aos="fade-down">{t("t37")}</label>
        <label htmlFor="" className="font-extrabold text-[50px] text-[#274C5B] dark:text-white mb-[41px] transition-colors duration-300" data-aos-duration="800" data-aos="fade-down" data-aos-delay="100">{t("t38")}</label>
        <div className="w-full flex flex-row flex-wrap gap-[19px] justify-between mb-[122px]">
          {data.map((elem) => {
            return (
              <div key={elem.id} className="w-[335px] rounded-[30px] flex flex-col bg-[#F9F8F8] dark:bg-gray-800 p-[30px] transition-all duration-300 hover:scale-105" data-aos-duration="800" data-aos="fade-up" data-aos-delay={elem.id * 50}>
                <div className="w-full">
                  <label htmlFor="" className="bg-[#274C5B] dark:bg-[#7EB693] rounded-[14px] font-bold text-[16px] text-[#FFFFFF] pt-1.5 pb-1.5 pr-3 pl-3 transition-colors duration-300">{elem.category}</label>
                  <Link to={`/singe/${elem.id}`}>
                    <div className="w-[280px] h-[325px] bg-center bg-cover bg-no-repeat mt-[15px]"
                      style={{ backgroundImage: `url(${elem.img})` }}
                    ></div>
                  </Link>
                  <label htmlFor="" className="font-semibold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300">{elem.name}</label>
                  <div className="w-[280px] border-b-3 border-b-solid border-b-[#DEDDDD] dark:border-b-gray-600 mt-[7px] mb-[11px] transition-colors duration-300">
                    {/* BORDER */}
                  </div>
                  <div className="w-[280px] flex flex-row justify-between">
                    <div>
                      <span className="font-semibold text-[15px] text-[#D8D8D8] dark:text-gray-500 line-through transition-colors duration-300">{elem.old_price}</span>
                      <span className="ml-[9px] font-bold text-[18px] text-[#274C5B] dark:text-white transition-colors duration-300">{elem.price}</span>
                    </div>
                    <img src={stars} alt="" className="w-[85px] h-[19px]" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <button className="w-[220px] h-[81px] bg-[#274C5B] dark:bg-[#7EB693] rounded-[19px] font-bold text-[20px] text-[#FFFFFF] transition-colors duration-300" data-aos-duration="800" data-aos="zoom-in">
          {t("t39")}
        </button>
      </div>
      <div className="w-full h-[1300px] flex flex-col items-center">
        <div className="w-[1100px] mt-[170px] flex flex-col items-center">
          <label htmlFor="" className="font-medium text-[36px] italic text-[#7EB693] dark:text-[#68a67d] transition-colors duration-300" data-aos-duration="800" data-aos="fade-down">{t("t40")}</label>
          <label htmlFor="" className="font-extrabold text-[50px] text-[#274C5B] dark:text-white transition-colors duration-300" data-aos-duration="800" data-aos="fade-down" data-aos-delay="100">{t("t41")}</label>
          <img src={avatar} alt="" className="w-[115px] h-[115px] rounded-[60px] mt-[60px] mb-[21px]" data-aos-duration="800" data-aos="zoom-in" />
          <img src={stars} alt="" className="w-[123px] h-[27px] mb-[25px]" />
          <label htmlFor="" className="w-[780px] font-medium text-[18.5px] text-[#525C60] dark:text-gray-300 text-center mb-[21px] transition-colors duration-300" data-aos-duration="800" data-aos="fade-up">
            {t("t42")}
          </label>
          <label htmlFor="" className="font-semibold text-[25px] text-[#274C5B] dark:text-white transition-colors duration-300" data-aos-duration="800" data-aos="fade-up" data-aos-delay="100">{t("t43")}</label>
          <label htmlFor="" className="font-medium text-[15px] text-[#274C5B] dark:text-gray-300 mb-[230px] transition-colors duration-300" data-aos-duration="800" data-aos="fade-up" data-aos-delay="200">{t("t44")}</label>
        </div>
        <div className="w-[1100px] flex flex-row justify-between mb-[170px]">
          <div className="w-[211px] h-[211px] rounded-[500px] bg-[#F1F1F1] dark:bg-gray-700 border-7 border-solid border-[#7EB693] flex flex-col justify-center items-center transition-all duration-300" data-aos-duration="800" data-aos="flip-left">
            <label htmlFor="" className="font-extrabold text-[50px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t45")}</label>
            <label htmlFor="" className="font-semibold text-[18px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t46")}</label>
          </div>
          <div className="w-[211px] h-[211px] rounded-[500px] bg-[#F1F1F1] dark:bg-gray-700 border-7 border-solid border-[#7EB693] flex flex-col justify-center items-center transition-all duration-300" data-aos-duration="800" data-aos="flip-left" data-aos-delay="100">
            <label htmlFor="" className="font-extrabold text-[50px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t47")}</label>
            <label htmlFor="" className="font-semibold text-[18px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t48")}</label>
          </div>
          <div className="w-[211px] h-[211px] rounded-[500px] bg-[#F1F1F1] dark:bg-gray-700 border-7 border-solid border-[#7EB693] flex flex-col justify-center items-center transition-all duration-300" data-aos-duration="800" data-aos="flip-left" data-aos-delay="200">
            <label htmlFor="" className="font-extrabold text-[50px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t49")}</label>
            <label htmlFor="" className="font-semibold text-[18px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t50")}</label>
          </div>
          <div className="w-[211px] h-[211px] rounded-[500px] bg-[#F1F1F1] dark:bg-gray-700 border-7 border-solid border-[#7EB693] flex flex-col justify-center items-center transition-all duration-300" data-aos-duration="800" data-aos="flip-left" data-aos-delay="300">
            <label htmlFor="" className="font-extrabold text-[50px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t51")}</label>
            <label htmlFor="" className="font-semibold text-[18px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t52")}</label>
          </div>
        </div>
      </div>
      <div className="w-full bg-[#274C5B] dark:bg-gray-800 flex flex-col items-center transition-colors duration-300">
        <div className="w-[1400px] mt-[200px] flex flex-row justify-between items-end mb-[50px]">
          <div className="h-[120px] flex flex-col justify-between">
            <label htmlFor="" className="font-medium text-[36px] italic text-[#7EB693] dark:text-[#68a67d] transition-colors duration-300" data-aos-duration="800" data-aos="fade-right">{t("t27")}</label>
            <label htmlFor="" className="font-extrabold text-[50px] text-[#FFFFFF] transition-colors duration-300" data-aos-duration="800" data-aos="fade-right" data-aos-delay="100">{t("t53")}</label>
          </div>
          <button className="w-[260px] h-[81px] bg-[#EFD372] dark:bg-[#7EB693] rounded-[18px] font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300" data-aos-duration="800" data-aos="zoom-in">{t("t54")}</button>
        </div>
        <div className="w-[1400px] flex flex-row flex-wrap gap-[19px] justify-between mb-[200px]">
          {data.slice(4).map((elem) => {
            return (
              <div key={elem.id} className="w-[335px] rounded-[30px] flex flex-col bg-[#F9F8F8] dark:bg-gray-700 p-[30px] transition-all duration-300 hover:scale-105" data-aos-duration="800" data-aos="fade-up" data-aos-delay={elem.id * 50}>
                <div className="w-full">
                  <label htmlFor="" className="bg-[#274C5B] dark:bg-[#7EB693] rounded-[14px] font-bold text-[16px] text-[#FFFFFF] pt-1.5 pb-1.5 pr-3 pl-3 transition-colors duration-300">{elem.category}</label>
                  <div className="w-[280px] h-[325px] bg-center bg-cover bg-no-repeat mt-[15px]"
                    style={{ backgroundImage: `url(${elem.img})` }}
                  ></div>
                  <label htmlFor="" className="font-semibold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300">{elem.name}</label>
                  <div className="w-[280px] border-b-3 border-b-solid border-b-[#DEDDDD] dark:border-b-gray-600 mt-[7px] mb-[11px] transition-colors duration-300">
                    {/* BORDER */}
                  </div>
                  <div className="w-[280px] flex flex-row justify-between">
                    <div>
                      <span className="font-semibold text-[15px] text-[#D8D8D8] dark:text-gray-500 line-through transition-colors duration-300">{elem.old_price}</span>
                      <span className="ml-[9px] font-bold text-[18px] text-[#274C5B] dark:text-white transition-colors duration-300">{elem.price}</span>
                    </div>
                    <img src={stars} alt="" className="w-[85px] h-[19px]" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div className="w-full flex flex-row items-center">
        <img src={back1} alt="" className="w-[952px] h-[931px]" data-aos-duration="800" data-aos="fade-right" />
        <div className="w-[800px] rounded-[14px] bg-[#FFFFFF] dark:bg-gray-800 flex flex-col p-[90px] ml-[-90px] transition-colors duration-300" data-aos-duration="800" data-aos="fade-left">
          <label data-aos="fade-left" data-aos-duration="400" className="font-medium text-[36px] italic text-[#7EB693] dark:text-[#68a67d] mb-[11px] transition-colors duration-300">{t("t55")}</label>
          <label data-aos="fade-left" data-aos-duration="600" className="w-[470px] font-extrabold text-[50px] text-[#274C5B] dark:text-white mb-[35px] transition-colors duration-300">{t("t56")}</label>
          <label data-aos="fade-left" data-aos-duration="800" className="font-bold text-[25px] text-[#274C5B] dark:text-white mb-[7px] transition-colors duration-300">{t("t57")}</label>
          <label data-aos="fade-left" data-aos-duration="1000" className="w-[600px] font-medium text-[18.5px] text-[#274C5B] dark:text-gray-300 mb-[35px] transition-colors duration-300">{t("t58")}</label>
          <label data-aos="fade-left" data-aos-duration="1200" className="font-bold text-[25px] text-[#274C5B] dark:text-white mb-[7px] transition-colors duration-300">{t("t59")}</label>
          <label data-aos="fade-left" data-aos-duration="1400" className="w-[600px] font-medium text-[18.5px] text-[#274C5B] dark:text-gray-300 mb-[35px] transition-colors duration-300">{t("t60")}</label>
          <label data-aos="fade-left" data-aos-duration="1600" className="font-bold text-[25px] text-[#274C5B] dark:text-white mb-[7px] transition-colors duration-300">{t("t61")}</label>
          <label data-aos="fade-left" data-aos-duration="1800" className="w-[600px] font-medium text-[18.5px] text-[#274C5B] dark:text-gray-300 transition-colors duration-300">{t("t62")}</label>
        </div>
      </div>
      <div className="w-full bg-[#F1F8F4] dark:bg-gray-800 flex flex-col transition-colors duration-300">
        <div className="w-full h-[583px] mt-[200px] mb-[200px] flex flex-row justify-between">
          <div className="w-[612px] h-[583px] bg-center bg-cover bg-no-repeat flex flex-col justify-center items-center"
            style={{ backgroundImage: `url(${box})` }} data-aos-duration="800" data-aos="zoom-in">
            <div className="w-[320px] h-[90px] rounded-[14px] bg-[#FFFFFF] dark:bg-gray-700 flex flex-col justify-center items-center transition-colors duration-300">
              <label htmlFor="" className="font-medium text-[25px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t63")}</label>
            </div>
          </div>
          <div className="w-[612px] h-[583px] bg-center bg-cover bg-no-repeat flex flex-col justify-center items-center"
            style={{ backgroundImage: `url(${box1})` }} data-aos-duration="800" data-aos="zoom-in" data-aos-delay="100">
            <div className="w-[320px] h-[90px] rounded-[14px] bg-[#FFFFFF] dark:bg-gray-700 flex flex-col justify-center items-center transition-colors duration-300">
              <label htmlFor="" className="font-medium text-[25px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t64")}</label>
            </div>
          </div>
          <div className="w-[612px] h-[583px] bg-center bg-cover bg-no-repeat flex flex-col justify-center items-center"
            style={{ backgroundImage: `url(${box2})` }} data-aos-duration="800" data-aos="zoom-in" data-aos-delay="200">
            <div className="w-[320px] h-[90px] rounded-[14px] bg-[#FFFFFF] dark:bg-gray-700 flex flex-col justify-center items-center transition-colors duration-300">
              <label htmlFor="" className="font-medium text-[25px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t65")}</label>
            </div>
          </div>
        </div>
      </div>
      <div className="w-[1400px] mt-[180px] flex flex-col mb-[200px]">
        <div className="w-full flex flex-row justify-between items-end mb-[50px]">
          <div className="h-[180px] flex flex-col justify-between">
            <label htmlFor="" className="font-medium text-[36px] italic text-[#7EB693] dark:text-[#68a67d] transition-colors duration-300" data-aos-duration="800" data-aos="fade-right">{t("t66")}</label>
            <label htmlFor="" className="w-[800px] font-extrabold text-[50px] text-[#274C5B] dark:text-white transition-colors duration-300" data-aos-duration="800" data-aos="fade-right" data-aos-delay="100">{t("t67")}</label>
          </div>
          <button className="w-[220px] h-[71px] rounded-[14px] border-2 border-solid border-[#274C5B] dark:border-[#7EB693] font-bold text-[20px] text-[#274C5B] dark:text-white transition-colors duration-300" data-aos-duration="800" data-aos="zoom-in">{t("t68")}</button>
        </div>
        <div className="w-[1400px] flex flex-row justify-between">
          <div className="w-[680px] flex flex-col items-center">
            <img src={back2} alt="" className="w-[677px] h-[524px] rounded-[18px]" data-aos-duration="800" data-aos="fade-right" />
            <div className="w-[620px] flex flex-col p-[50px] rounded-[18px] shadow-2xl dark:shadow-gray-900/50 mt-[-280px] bg-[#FFFFFF] dark:bg-gray-800 transition-all duration-300" data-aos-duration="800" data-aos="fade-up">
              <label htmlFor="" className="font-medium text-[18px] text-[#274C5B] dark:text-white mb-[15px] transition-colors duration-300">{t("t69")}</label>
              <label htmlFor="" className="font-extrabold text-[25px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t70")}</label>
              <label htmlFor="" className="w-[444px] font-medium text-[25px] text-[#525C60] dark:text-gray-300 mb-[15px] transition-colors duration-300">{t("t71")}</label>
              <button className="w-[220px] h-[81px] rounded-[18px] bg-[#EFD372] dark:bg-[#7EB693] font-bold text-[20px] text-[#274C5B] dark:text-white mb-[21px] transition-colors duration-300">{t("t72")}</button>
            </div>
          </div>
          <div className="w-[680px] flex flex-col items-center">
            <img src={back3} alt="" className="w-[677px] h-[524px] rounded-[18px]" data-aos-duration="800" data-aos="fade-left" />
            <div className="w-[620px] flex flex-col p-[50px] rounded-[18px] shadow-2xl dark:shadow-gray-900/50 mt-[-280px] bg-[#FFFFFF] dark:bg-gray-800 transition-all duration-300" data-aos-duration="800" data-aos="fade-up" data-aos-delay="100">
              <label htmlFor="" className="font-medium text-[18px] text-[#274C5B] dark:text-white mb-[15px] transition-colors duration-300">{t("t69")}</label>
              <label htmlFor="" className="font-extrabold text-[25px] text-[#274C5B] dark:text-white transition-colors duration-300">{t("t73")}</label>
              <label htmlFor="" className="w-[444px] font-medium text-[25px] text-[#525C60] dark:text-gray-300 mb-[15px] transition-colors duration-300">{t("t71")}</label>
              <button className="w-[220px] h-[81px] rounded-[18px] bg-[#EFD372] dark:bg-[#7EB693] font-bold text-[20px] text-[#274C5B] dark:text-white mb-[21px] transition-colors duration-300">{t("t72")}</button>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default First