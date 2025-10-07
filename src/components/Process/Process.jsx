import { useState } from "react";
import SectionHeader from "../common/SectionHeader";
import { FaRightLong } from "react-icons/fa6";
import { IoDocumentTextOutline } from "react-icons/io5";
import { SlSocialDropbox } from "react-icons/sl";
import { AiOutlineDoubleRight, AiOutlineTruck } from "react-icons/ai";
import { TiShoppingCart } from "react-icons/ti";

export default function Process() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const processSteps = [
    {
      id: 1,
      icon: <IoDocumentTextOutline className="text-7xl mx-auto" />,
      title: "Book Your Order",
      number: "1",
    },
    {
      id: 2,
      icon: <SlSocialDropbox className="text-7xl mx-auto" />,
      title: "Pack Your Things",
      number: "2",
    },
    {
      id: 3,
      icon: <AiOutlineTruck className="text-7xl mx-auto" />,
      title: "Move Your Things",
      number: "3",
    },
    {
      id: 4,
      icon: <TiShoppingCart className="text-7xl mx-auto" />,
      title: "Deliver Your Things",
      number: "4",
    },
  ];

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  const ProcessStep = ({ step, index, isLast }) => (
    <>
      <div className="flex flex-col items-center">
        <div
          className="border-2 border-solid border-[#272B3D] px-4 py-6 relative cursor-pointer transition-all duration-300 hover:bg-[#272B3D] hover:shadow-lg hover:text-white"
          onMouseEnter={() => handleMouseEnter(index)}
          onMouseLeave={handleMouseLeave}
        >
          {step.icon}

          <div
            className={`rounded-full bg-[#272B3D] border-2 border-white absolute -top-5 left-1/2 -translate-x-1/2 text-white w-10 h-10 flex items-center justify-center transition-all duration-300 ${
              hoveredIndex === index
                ? "opacity-0 scale-50"
                : "opacity-100 scale-100"
            }`}
          >
            {step.number}
          </div>

          <div
            className={`rounded-full bg-[#FFB118] border-2 border-white absolute top-1/2 -right-5 -translate-y-1/2 text-white w-10 h-10 flex items-center justify-center transition-all duration-300 ${
              hoveredIndex === index
                ? "opacity-100 scale-100"
                : "opacity-0 scale-50"
            }`}
          >
            <AiOutlineDoubleRight />
          </div>
        </div>
        <p className="text-center font-semibold mt-4">{step.title}</p>
      </div>

      {!isLast && (
        <div className="flex items-center justify-center mx-4 mb-9">
          <FaRightLong className="text-2xl text-gray-400" />
        </div>
      )}
    </>
  );

  return (
    <section className="py-16 bg-white">
      <div className="container-size mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionHeader
            number={"03"}
            firstHalf={"Our"}
            secondHalf={"Process"}
          />
          <p className="italic text-gray-600 leading-relaxed mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maeconas
            venenatis
            <br />
            augue nec pretium ornare, ante mauris congue dui.
          </p>
        </div>

        <div className="flex items-center justify-center flex-wrap gap-4 lg:gap-0">
          {processSteps.map((step, index) => (
            <ProcessStep
              key={step.id}
              step={step}
              index={index}
              isLast={index === processSteps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
