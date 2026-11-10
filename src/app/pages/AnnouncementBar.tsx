import { Link } from "react-router-dom";

export default function AnnouncementBar() {
  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 shadow-md">

      <div className="flex items-center">

        {/* Left Label */}
        <div className="bg-blue-600 px-4 py-3 text-white font-semibold whitespace-nowrap">
          📢 Latest Updates
        </div>

        {/* Scrolling Area */}
        <div className="overflow-hidden flex-1">

          <div className="whitespace-nowrap animate-marquee px-6 py-3 text-slate-700">

            <span className="mr-16">
              {/* MPPLab Workshop  on <strong>  27 & 28 August 2026  </strong>  */}

              MPPLab Hands-on Training   &nbsp;&nbsp; •  <strong>  27 & 28 August 2026 &nbsp;&nbsp; </strong>  •   Hands-on session on applications implemented on the MPPLAB HPC system

            <a
            href="https://www.cdac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-10 text-blue-600 font-semibold hover:underline">
              Register →
            </a>
                        
            </span>
            <span className="mr-10">
              MPPLab Hands-on Training 
            </span>

            <span className="mr-10">
              
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}


