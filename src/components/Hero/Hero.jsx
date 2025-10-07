import Button from "../common/Button";
import heroHuman from "../../assets/hero-human-image.png";
import "./Hero.css";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-[75vh] overflow-hidden flex justify-between items-center hero-bg-image"
    >
      <div className="text-white animate-fadeIn bg-[rgba(39,43,61,0.9)] w-full md:w-[50%] h-full flex flex-col justify-center items-center text-start">
        <div className="px-4">
          <p className=" font-semibold text-sm uppercase tracking-wider mb-4 animate-slideInLeft">
            WE PROVIDE
          </p>
          <h3 className="text-4xl md:text-5xl lg:text-4xl font-semibold mb-6 leading-tight animate-slideInLeft animation-delay-200">
            WORLD CLASS <span className="text-[#ffb118]">LOGISTIC</span>
            <br />
            SERVICES
          </h3>
          <p className="text-gray-300 mb-8 max-w-xl animate-slideInLeft animation-delay-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
            is, augue nec pretium ornare, ante mauris congue dui, eu porttit
            psum non purus ellentesque sit amet.
          </p>
          <div className="flex flex-wrap gap-4 animate-slideInLeft animation-delay-600">
            <Button
              size="md"
              className="bg-transparent text-white hover:bg-[#ffb118] border-2 border-white hover:border-[#ffb118] hover:text-white rounded-none"
            >
              Get Started
            </Button>
            <Button
              size="md"
              variant="outline"
              className="bg-transparent border-2 border-white hover:bg-[#ffb118] text-white hover:border-[#ffb118] hover:text-white rounded-none"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>

      <div className="relative animate-fadeIn animation-delay-400 md:w-[50%] hidden md:block h-full">
        <div className="relative z-10">
          <img
            src={heroHuman}
            alt="Professional delivery person in warehouse"
            className="w-full object-contain max-h-[720px]"
          />
        </div>
      </div>
    </section>
  );
}
