import { FaAngleDoubleRight, FaShare } from "react-icons/fa";
import newsImage1 from "../../assets/news-1-image.jpg";
import newsImage2 from "../../assets/news-2-image.jpg";
import newsImage3 from "../../assets/news-3-image.jpg";

import Card from "../common/Card";
import SectionHeader from "../common/SectionHeader";

export default function News() {
  const newsItems = [
    {
      date: { day: "21", month: "AUG" },
      title: "My Boss Is Looking To Rent a Cargo Ship",
      excerpt:
        "Donec hendrerit lectus in dolor tepus, a rho ncus enim facilsis. In molestie ne sem ve ti ncidunt. Sed vitae felis nisl.",
      author: "John Mike",
      comments: 32,
      image: newsImage1,
    },
    {
      date: { day: "21", month: "AUG" },
      title: "Its Mission Explore Strange New Worlds To",
      excerpt:
        "Vestibulum maximus orci in ante convallis eg estas. Nulla a ex eget ex susadcipit pulvinar uis a augue id urna pulvinar.",
      author: "John Mike",
      comments: 32,
      image: newsImage2,
    },
    {
      date: { day: "21", month: "AUG" },
      title: "These Are The Voyages of The Starship Enterprise",
      excerpt:
        "Donec hendrerit lectus in dolor tepus, a rho ncus enim facilsis. In molestie ne sem ve ti ncidunt. Sed vitae felis nisl.",
      author: "John Mike",
      comments: 32,
      image: newsImage3,
    },
  ];

  return (
    <section id="blog" className="py-20 bg-white text-sm">
      <div className="container mx-auto px-4">
        <div className="text-center p-3">
          <SectionHeader
            number={"02"}
            firstHalf={"Latest"}
            secondHalf={"News"}
          />
          <p className="text-gray-600 max-w-xl text-xs font-medium mx-auto line-clamp-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
            venenatis augue nec pretium ornare, ante mauris congue dui.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-[80%] mx-auto pt-10">
          {newsItems.map((item, index) => (
            <Card
              key={index}
              className="overflow-hidden group animate-fadeIn rounded-none hover:cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 h-56">
                <div className="absolute inset-0 bg-[#ffb118] opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-[#272b3d] text-white px-4 py-4 rounded-none">
                    <FaShare />
                  </button>
                </div>

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-[#272b3d] border-b-4 border-b-[#ffb118] text-white text-center p-2 px-4 rounded-none group-hover:opacity-0 transition-opacity duration-300">
                  <div className="text-xs font-semibold uppercase mt-1">
                    {item.date.month}
                  </div>
                  <div className="text-xl leading-none">{item.date.day}</div>
                </div>
                <div className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
              <div className="flex items-center gap-4 text-xs bg-[#272b3d] text-white mb-4 p-2 py-4 w-[85%]  border-b-4 border-[#ffb118]">
                <div className="flex items-center gap-1">
                  <span>Posted By: {item.author}</span>
                </div>
                <hr className="w-[1px] h-4 bg-white " />
                <div className="flex items-center gap-1">
                  <span>Comments: {item.comments}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-secondary mb-3 transition-colors line-clamp-2">
                  {item.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {item.excerpt}
                </p>

                <a
                  href="#blog"
                  className="inline-flex px-4 py-2 border border-[#dddddd] text-[#888888] items-center gap-2 group-hover:bg-[#ffb118] group-hover:text-white group-hover:border-0"
                >
                  Read More
                  <FaAngleDoubleRight className="text-sm" />
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
