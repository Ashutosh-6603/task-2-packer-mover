import "./Footer.css";
import MiddleFooter from "./MiddleFooter";
import UpperFooter from "./UpperFooter";
import BottomFooter from "./BottomFooter";

export default function Footer() {
  return (
    <div className="bg-image">
      <div className="bg-[rgba(46,50,67,0.92)]">
        <UpperFooter />
        <hr className="border solid border-[#454754]" />
        <MiddleFooter />
        <hr className="border solid border-[#454754]" />
        <BottomFooter />
      </div>
    </div>
  );
}
