import { useState } from "react";
import { SlCalender } from "react-icons/sl";
import { FaShoppingCart, FaTruck } from "react-icons/fa";
import {
  FaHouseChimneyWindow,
  FaEarthAsia,
  FaPeopleGroup,
} from "react-icons/fa6";
import SectionHeader from "../common/SectionHeader";

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const services = [
    {
      title: "Always Available",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maeconas venen augue nec pretium ornare.",
      icon: <SlCalender />,
    },
    {
      title: "Best Offers",
      description:
        "Nam ultrices enim eu mattis canrau. Nam consectetur urna eget eif. Ictiur pulvinar sae cenas.",
      icon: <FaShoppingCart />,
    },
    {
      title: "Residential Moves",
      description:
        "Morbi volutpat consequat cdinodium. Proin vel rutrum est, quisax rahus justo. Quisque et tortor sem.",
      icon: <FaHouseChimneyWindow />,
    },
    {
      title: "Corporate Relocation",
      description:
        "Vestibulum maximus orci in ante con vallis egestas. Nulla a ex eget ex au ivinar. Duis a augue id urna",
      icon: <FaTruck />,
    },
    {
      title: "International Moves",
      description:
        "Ut non magna pelientesque, sceleritq erat ut, ultrices brem. Morbi ni ouzero, efficitur varius orci.",
      icon: <FaEarthAsia />,
    },
    {
      title: "Military Moving",
      description:
        "Nam ultrices enim eu mattis canrau. Nam consectetur urna eget eif. Ictiur pulvinar sae cenas.",
      icon: <FaPeopleGroup />,
    },
  ];

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  return (
    <section className="py-16 px-6 bg-white">
      <div className="container-size mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionHeader number={"01"} firstHalf="Our" secondHalf="Services" />
          <p className="italic text-gray-600 leading-relaxed mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maeconas
            venenatis
            <br />
            augue nec pretium ornare, ante mauris congue dui.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative flex flex-col items-center text-center  pt-6 pb-8 px-6 rounded-md ${
                hoveredIndex === index
                  ? "bg-[#272B3D] text-white transition ease-in-out duration-500"
                  : "bg-[#F5F5F5]"
              }`}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className={`rounded-full absolute -top-5 -left-5 border p-5 ${
                  hoveredIndex === index
                    ? "bg-yellow-400 border-solid border-yellow-400 transition ease-in-out duration-400 text-black"
                    : "bg-[#F5F5F5] border-dashed"
                }`}
              >
                {service.icon}
              </button>
              <h3 className={`text-xl font-semibold mb-4`}>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
