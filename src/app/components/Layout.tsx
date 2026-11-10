// import { useState, useEffect } from "react";
// import { Outlet, Link, useLocation } from "react-router";
// import { Menu, X } from "lucide-react";
// import { FloatingChatbot } from "./FloatingChatbot";
// import { MPPLABLogo } from "./MPPLABLogo";

// export function Layout() {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 20);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   useEffect(() => {
//     setMobileMenuOpen(false);
//   }, [location]);

//   const navLinks = [
//     { to: "/", label: "Home" },
//     { to: "/about", label: "About" },
//     { to: "/collaborators", label: "Collaborators" },
//     { to: "/courses", label: "Courses" },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
//       {/* Navigation */}
//       <nav
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//           scrolled
//             ? "bg-white/95 backdrop-blur-md shadow-lg"
//             : "bg-transparent"
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16">
//             {/* Logo */}
//             <Link to="/" className="flex items-center space-x-2">
//               <MPPLABLogo
//                 iconClassName="h-10 w-10"
//                 textClassName="hidden sm:block"
//               />
//             </Link>

//             {/* Desktop Navigation */}
//             <div className="hidden md:flex items-center space-x-8">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.to}
//                   to={link.to}
//                   className={`text-gray-700 hover:text-blue-600 transition-colors relative group ${
//                     location.pathname === link.to ||
//                     (link.to !== "/" && location.pathname.startsWith(link.to))
//                       ? "text-blue-600"
//                       : ""
//                   }`}
//                 >
//                   {link.label}
//                   <span
//                     className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300 ${
//                       location.pathname === link.to ||
//                       (link.to !== "/" &&
//                         location.pathname.startsWith(link.to))
//                         ? "w-full"
//                         : ""
//                     }`}
//                   />
//                 </Link>
//               ))}
//             </div>

//             {/* Mobile menu button */}
//             <button
//               className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             >
//               {mobileMenuOpen ? (
//                 <X className="w-6 h-6" />
//               ) : (
//                 <Menu className="w-6 h-6" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         {mobileMenuOpen && (
//           <div className="md:hidden bg-white border-t border-gray-200">
//             <div className="px-4 py-4 space-y-3">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.to}
//                   to={link.to}
//                   className={`block py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors ${
//                     location.pathname === link.to ||
//                     (link.to !== "/" && location.pathname.startsWith(link.to))
//                       ? "bg-blue-50 text-blue-600"
//                       : "text-gray-700"
//                   }`}
//                 >
//                   {link.label}
//                 </Link>
//               ))}
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* Main Content */}
//       <main className="pt-16">
//         <Outlet />
//       </main>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-white mt-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//             <div className="md:col-span-2">
//               <div className="flex items-center space-x-2 mb-4">
//                 <MPPLABLogo showSubtitle />
//               </div>
//               <p className="text-gray-400 max-w-md">
//                 MPPLAB builds practical learning experiences around mathematical
//                 thinking, parallel programming, and modern computing workflows.
//               </p>
//             </div>
//             <div>
//               <h4 className="mb-4">Quick Links</h4>
//               <ul className="space-y-2">
//                 {navLinks.map((link) => (
//                   <li key={link.to}>
//                     <Link
//                       to={link.to}
//                       className="text-gray-400 hover:text-white transition-colors"
//                     >
//                       {link.label}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//             <div>
//               <h4 className="mb-4">Contact</h4>
//               <ul className="space-y-2 text-gray-400">
//                 <li>support@mpplab.com</li>
//                 <li>+1 (555) 123-4567</li>
//               </ul>
//             </div>
//           </div>
//           <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
//             <p>&copy; 2026 MPPLAB. All rights reserved.</p>
//           </div>
//         </div>
//       </footer>

//       {/* Floating Chatbot */}
//       <FloatingChatbot />
//     </div>
//   );
// }


import { useState, useEffect } from "react";
// import { Outlet, Link, useLocation } from "react-router";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Menu, X, Cpu, Home, Info, Users, BookOpen } from "lucide-react";
import { Button } from "./ui/button";
// import { FloatingChatbot } from "./FloatingChatbot";

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: "/", label: "Home", icon: Home },
    { to: "/about", label: "About", icon: Info },
    { to: "/collaborators", label: "Collaborators", icon: Users },
    { to: "/courses", label: "Courses", icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MPPLAB
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-3">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.to ||
                  (link.to !== "/" && location.pathname.startsWith(link.to));
                const Icon = link.icon;
                
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                  >
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      className={
                        isActive
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-md"
                          : "hover:bg-blue-50 hover:text-blue-600 transition-all duration-300"
                      }
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {link.label}
                    </Button>
                  </Link>
                );
              })}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.to ||
                  (link.to !== "/" && location.pathname.startsWith(link.to));
                const Icon = link.icon;
                
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                  >
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      className={`w-full justify-start ${
                        isActive
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                          : "hover:bg-blue-50 hover:text-blue-600"
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {link.label}
                    </Button>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-xl">MPPLAB</span>
              </div>
              <p className="text-gray-400 max-w-md">
                Mathematical Parallel Programming Lab at C-DAC - Empowering HPC software developers through advanced mathematical algorithms and parallel computing frameworks.
              </p>
            </div>
            <div>
              <h4 className="mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-gray-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-xl cursor-pointer"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>mpplab@cdac.in</li>
                <li>C-DAC, Pune</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2026 MPPLAB - C-DAC. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating Chatbot */}
      {/* <FloatingChatbot /> */}
    </div>
  );
}


