import SectionHeader from "../common/SectionHeader";
import Card from "../common/Card";
import "./WeProvide.css";
import { FiLink } from "react-icons/fi";
import { AiOutlineTruck } from "react-icons/ai";
import { IoCartOutline, IoBriefcaseOutline } from "react-icons/io5";
import { FaChartBar } from "react-icons/fa";
import { LuSquareParking, LuPackageOpen } from "react-icons/lu";
import { MdOutlineWarehouse } from "react-icons/md";

export default function WeProvide() {
  const services = [
    { index: 1, name: "Loading", icon: <FiLink /> },
    { index: 2, name: "Moving Locally", icon: <AiOutlineTruck /> },
    { index: 3, name: "Storage", icon: <IoCartOutline /> },
    { index: 4, name: "Commercial Relocation", icon: <FaChartBar /> },
    { index: 5, name: "Corporate Relocation", icon: <IoBriefcaseOutline /> },
    { index: 6, name: "Parking", icon: <LuSquareParking /> },
    { index: 7, name: "Packaging", icon: <LuPackageOpen /> },
    { index: 8, name: "Ware Housing", icon: <MdOutlineWarehouse /> },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-size mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionHeader
            number={"05"}
            firstHalf={"What We"}
            secondHalf={"Provide"}
          />
          <p className="italic text-gray-600 leading-relaxed mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maeconas
            venenatis
            <br />
            ante mauris congue dui.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`overflow-hidden group animate-fadeIn h-64 relative flex items-center justify-center provide-bg-image-${service.index}`}
            >
              <div className="text-center p-4 bg-[rgba(46,50,67,0.92)] w-full h-full flex flex-col items-center justify-center gap-4 group-hover:bg-[rgba(46,50,67,0.5)] transition-all duration-300">
                <div className="text-4xl text-[#FFB118] mb-2 transform group-hover:text-white group-hover:scale-125 group-hover:absolute group-hover:top-1/2 group-hover:left-1/2 group-hover:transform group-hover:-translate-x-1/2 group-hover:-translate-y-1/2 transition-all duration-300">
                  {service.icon}
                </div>
                <hr className="border border-white w-5 group-hover:opacity-0 transition-opacity duration-300" />
                <h3 className="text-lg font-bold text-white group-hover:opacity-0 transition-opacity duration-300">
                  {service.name}
                </h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
