import React from "react";
import SectionHeader from "../common/SectionHeader";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";
import Card from "../common/Card";
import "./Team.css";

export default function Team() {
  const teamMembers = [
    {
      index: 1,
      name: "Micheal Wagou",
      position: "CEO / Founder",
      description:
        "Lorem ipsum dolor sit amet, co nsectetur adipiscing elit. Ma ecenas venenatis, augue ne cpretium ornare.",
      image: "../../assets/card-image-1.png",
    },
    {
      index: 2,
      name: "John Harris",
      position: "Manager",
      description:
        "Lorem ipsum dolor sit amet, co nsectetur adipiscing elit. Ma ecenas venenatis, augue ne cpretium ornare.",
      image: "../../assets/card-image-2.png",
    },
    {
      index: 3,
      name: "Chries Hemsworth",
      position: "Manager",
      description:
        "Lorem ipsum dolor sit amet, co nsectetur adipiscing elit. Ma ecenas venenatis, augue ne cpretium ornare.",
      image: "../../assets/card-image-3.png",
    },
    {
      index: 4,
      name: "George Hilson",
      position: "Delivery Boy",
      description:
        "Lorem ipsum dolor sit amet, co nsectetur adipiscing elit. Ma ecenas venenatis, augue ne cpretium ornare.",
      image: "../../assets/card-image-4.png",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-size mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionHeader number={"04"} firstHalf={"Our"} secondHalf={"Team"} />
          <p className="italic text-gray-600 leading-relaxed mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maeconas
            venenatis
            <br />
            augue nec pretium ornare, ante mauris congue dui.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="relative group">
              <div className="absolute bottom-0 left-0 right-0 bg-opacity-90 p-4 z-10 transition-all duration-300 group-hover:opacity-0 group-hover:translate-y-2 bg-[#272B3D] text-white text-center">
                <h3 className="text-xl font-bold text-secondary mb-1">
                  {member.name}
                </h3>
                <p className="text-primary font-semibold text-sm">
                  {member.position}
                </p>
              </div>

              <Card
                className="overflow-hidden group animate-fadeIn h-96 relative"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110 team-bg-image-${member.index}`}
                >
                  <div className="absolute inset-0 bg-opacity-20 group-hover:bg-opacity-40 transition-all duration-300"></div>
                </div>

                <div className="absolute inset-0 bg-[#272B3D] transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 p-6 flex flex-col justify-center">
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-secondary mb-2 text-white">
                      {member.name}
                    </h3>
                    <p className="text-primary font-semibold text-sm mb-4 text-white">
                      {member.position}
                    </p>
                    <p className="text-sm mb-4 text-white">
                      {member.description}
                    </p>

                    <div className="flex justify-center space-x-4">
                      <a
                        href="#"
                        className="text-gray-600 hover:text-primary transition-colors"
                      >
                        <FaFacebook size={18} />
                      </a>
                      <a
                        href="#"
                        className="text-gray-600 hover:text-primary transition-colors"
                      >
                        <FaTwitter size={18} />
                      </a>
                      <a
                        href="#"
                        className="text-gray-600 hover:text-primary transition-colors"
                      >
                        <FaLinkedin size={18} />
                      </a>
                      <a
                        href="#"
                        className="text-gray-600 hover:text-primary transition-colors"
                      >
                        <FaInstagram size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
