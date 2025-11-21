import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";

import cont from "../assets/cont.png";
import cont2 from "../assets/cont2.png";
import cont3 from "../assets/cont3.png";
import cont4 from "../assets/cont4.png";
import cont5 from "../assets/cont5.png";
import cont6 from "../assets/cont6.png";
import cont7 from "../assets/cont7.png";
import cont8 from "../assets/cont8.png";
import cont9 from "../assets/cont9.png";
import cont10 from "../assets/cont10.png";
import cont11 from "../assets/cont11.png";
import cont12 from "../assets/cont12.png";
import stars from "../assets/stars.png";

const LastPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();

  const api = [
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
  ];

  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);


  const product = api.find(item => item.id === parseInt(id));

  if (!product) {
    return (
      <div className="w-full flex flex-col items-center justify-center h-screen dark:bg-gray-900 transition-colors duration-300">
        <div className="text-center" data-aos="fade-up">
          <label className="font-extrabold text-[50px] text-[#274C5B] dark:text-white mb-4">Product Not Found</label>
          <Link to="/shop" className="text-[#274C5B] dark:text-[#7EB693] font-semibold text-lg hover:underline transition-colors duration-300">
            ← Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center pt-8 dark:bg-gray-900 transition-colors duration-300">
      <div className="w-[1200px]">
        <Link to="/shop" className="text-[#274C5B] dark:text-[#7EB693] font-semibold mb-6 inline-block transition-colors duration-300" data-aos="fade-right">
          ← Back to Shop
        </Link>

        <div className="w-full flex flex-row bg-[#F9F8F8] dark:bg-gray-800 rounded-[30px] p-8 mb-[70px] transition-colors duration-300" data-aos="fade-up">
          <div className="w-1/2 flex justify-center">
            <div className="w-[400px] h-[400px] bg-center bg-cover bg-no-repeat rounded-[20px]"
              style={{ backgroundImage: `url(${product.img})` }}
            ></div>
          </div>

          <div className="w-1/2 flex flex-col justify-center">
            <div>
              <label htmlFor="" className="bg-[#274C5B] dark:bg-[#7EB693] rounded-[14px] font-bold text-[16px] text-[#FFFFFF] pt-1.5 pb-1.5 pr-3 pl-3 inline-block mb-4 transition-colors duration-300">
                {product.category}
              </label>
            </div>

            <label htmlFor="" className="font-bold text-[40px] text-[#274C5B] dark:text-white mb-4 transition-colors duration-300">
              {product.name}
            </label>

            <div className="flex items-center mb-6">
              <img src={stars} alt="" className="w-[120px] h-[25px]" />
              <span className="ml-3 text-gray-500 dark:text-gray-400 transition-colors duration-300">(128 reviews)</span>
            </div>

            <div className="mb-6">
              <span className="font-semibold text-[20px] text-[#D8D8D8] dark:text-gray-500 line-through mr-3 transition-colors duration-300">
                {product.old_price}
              </span>
              <span className="font-bold text-[28px] text-[#274C5B] dark:text-white transition-colors duration-300">
                {product.price}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LastPage;