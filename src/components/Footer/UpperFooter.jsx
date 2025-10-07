import { IoLocationOutline } from "react-icons/io5";
import { LuPhoneCall } from "react-icons/lu";
import { AiOutlineMail } from "react-icons/ai";

export default function UpperFooter() {
  return (
    <div className="container-size flex flex-col lg:flex-row gap-4 md:gap-6 lg:gap-8 justify-between px-4 sm:px-6 lg:px-0">
      <div className="text-white bg-[#272B3D] border border-[#454754] flex items-start justify-between py-4 px-6 md:pl-9 md:pr-4 my-8 md:my-20 w-full lg:w-1/3">
        <div className="flex-1">
          <p className="font-semibold text-lg md:text-xl">Meet Us At</p>
          <p className="text-xs sm:text-sm mt-2">
            Vestibulum maximus orci in ante convallis egestas
          </p>
        </div>
        <IoLocationOutline className="text-4xl sm:text-5xl md:text-6xl text-[#FFB118] ml-2 md:ml-1 flex-shrink-0" />
      </div>

      <div className="text-white bg-[#272B3D] border border-[#454754] flex items-start justify-between py-4 px-6 md:pl-9 md:pr-4 my-8 md:my-20 w-full lg:w-1/3">
        <div className="flex-1">
          <p className="font-semibold text-lg md:text-xl">Contact Us At</p>
          <div className="text-xs sm:text-sm mt-2">
            <p>00 987 654 32</p>
            <p>+123 456 78</p>
          </div>
        </div>
        <LuPhoneCall className="text-4xl sm:text-5xl md:text-6xl text-[#FFB118] ml-2 md:ml-1 flex-shrink-0" />
      </div>

      <div className="text-white bg-[#272B3D] border border-[#454754] flex items-start justify-between py-4 px-6 md:pl-9 md:pr-4 my-8 md:my-20 w-full lg:w-1/3">
        <div className="flex-1">
          <p className="font-semibold text-lg md:text-xl">Mail Us At</p>
          <div className="text-xs sm:text-sm mt-2">
            <p>info@example.com</p>
            <p>movers@abc.com</p>
          </div>
        </div>
        <AiOutlineMail className="text-4xl sm:text-5xl md:text-6xl text-[#FFB118] ml-2 md:ml-1 flex-shrink-0" />
      </div>
    </div>
  );
}
