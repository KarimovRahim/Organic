import React, { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";


import back_3 from "../assets/back_3.png"

import cont from "../assets/cont.png"
import cont2 from "../assets/cont2.png"
import cont3 from "../assets/cont3.png"
import cont4 from "../assets/cont4.png"
import cont5 from "../assets/cont5.png"
import cont6 from "../assets/cont6.png"
import cont7 from "../assets/cont7.png"
import cont8 from "../assets/cont8.png"
import cont9 from "../assets/cont9.png"
import cont10 from "../assets/cont10.png"
import cont11 from "../assets/cont11.png"
import cont12 from "../assets/cont12.png"
import stars from "../assets/stars.png";

const Shop = () => {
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
    {
      id: 9,
      name: t("t115"),
      category: t("t85"),
      price: "$11.00",
      old_price: "$20.00",
      img: cont9,
    },
    {
      id: 10,
      name: t("t116"),
      category: t("t87"),
      price: "$12.00",
      old_price: "$20.00",
      img: cont10,
    },
    {
      id: 11,
      name: t("t117"),
      category: t("t89"),
      price: "$17.00",
      old_price: "$20.00",
      img: cont11,
    },
    {
      id: 12,
      name: t("t118"),
      category: t("t91"),
      price: "$15.00",
      old_price: "$20.00",
      img: cont12,
    },
  ]


  return (
    <div className="w-full flex flex-col items-center dark:bg-gray-900 transition-colors duration-300">
      <div className="w-full h-[474px] flex flex-col justify-center items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${back_3})` }}
      >
        <label htmlFor="" className="font-extrabold text-[70px] text-[#274C5B] transition-colors duration-300">{t("t4")}</label>
      </div>
      <div className="w-[1500px] flex flex-row flex-wrap gap-[19px] justify-between mt-[120px] mb-[122px]">
        {data.map((elem) => {
          return (
            <div key={elem.id} className="w-[335px] rounded-[30px] flex flex-col bg-[#F9F8F8] dark:bg-gray-800 p-[30px] transition-all duration-300 hover:scale-105" data-aos="fade-up" data-aos-delay={elem.id * 50}>
              <div className="w-full">
                <label htmlFor="" className="bg-[#274C5B] dark:bg-[#7EB693] rounded-[14px] font-bold text-[16px] text-[#FFFFFF] pt-1.5 pb-1.5 pr-3 pl-3 transition-colors duration-300">{elem.category}</label>
                <Link to={`/singe/${elem.id}`}>
                  <div className="w-[280px] h-[325px] bg-center bg-cover bg-no-repeat mt-[15px]"
                    style={{ backgroundImage: `url(${elem.img})` }}
                  ></div>
                </Link>
                <label htmlFor="" className="font-semibold text-[20px] text-[#274C5B] dark:text-white">{elem.name}</label>
                <div className="w-[280px] border-b-3 border-b-solid border-b-[#DEDDDD] dark:border-b-gray-600 mt-[7px] mb-[11px]">
                  {/* BORDER */}
                </div>
                <div className="w-[280px] flex flex-row justify-between">
                  <div>
                    <span className="font-semibold text-[15px] text-[#D8D8D8] dark:text-gray-500 line-through">{elem.old_price}</span>
                    <span className="ml-[9px] font-bold text-[18px] text-[#274C5B] dark:text-white">{elem.price}</span>
                  </div>
                  <img src={stars} alt="" className="w-[85px] h-[19px]" />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default Shop;