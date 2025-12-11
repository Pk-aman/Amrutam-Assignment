import { ChevronLeft } from "lucide-react";
import LogoName from "../assets/logo/LogoName.png";
import ProfilePic from "../assets/images/ProfilePic.png";

const AmrutamHeader: React.FC = () => {
  return (
    <header className="w-full bg-white">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 lg:gap-3">
            <button className="bg-gray-300 p-3 mr-4 rounded-full">
              <ChevronLeft />
            </button>
            <img src={LogoName} alt="Amrutam Logo" className="h-10 lg:h-12" />
          </div>

          {/* User Avatar - Desktop */}
          <div className="hidden lg:flex items-center gap-2 ml-2">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-800">Name</p>
              <p className="text-xs text-gray-500">Department</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden">
              <img
                src={ProfilePic}
                alt="User"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AmrutamHeader;
