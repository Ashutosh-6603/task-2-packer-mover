import { FaRegCopyright } from "react-icons/fa6";

export default function BottomFooter() {
  return (
    <div className="container-size flex flex-col sm:flex-row items-center justify-between text-white py-5 px-4 sm:px-6 lg:px-0 gap-4 sm:gap-0">
      <div className="flex items-center text-xs sm:text-sm gap-2">
        <FaRegCopyright className="text-xs sm:text-sm" />
        <p>2017, All Right Reserved - by EYECIX</p>
      </div>
      <div className="text-xs sm:text-sm flex items-center gap-3 sm:gap-5">
        <p>Terms and conditions</p>
        <span className="h-4 border border-[#6b6d7a] hidden sm:block"></span>
        <p>Privacy Policy</p>
      </div>
    </div>
  );
}
