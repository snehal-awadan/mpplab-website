import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Users, Award, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { MPPLABLogo } from "../components/MPPLABLogo";
import EventNotification from "../pages/EventNotification"
import AnnouncementBar from "../pages/AnnouncementBar"

export function Home() {
  const features = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Expert-Led Courses",
      description:
        "Learn from industry professionals with hands-on experience",
    },

    {
      icon: <Award className="w-8 h-8" />,
      title: "Certification",
      description:
        "Earn certificates upon course completion to showcase your learning",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "AI-Powered Assistance",
      description:
        "Get help from RAG-based chatbot throughout learning journey",
    },
  ];

  // const stats = [
  //   { value: "50+", label: "Expert Courses" },
  //   { value: "10K+", label: "Active Learners" },
  //   { value: "95%", label: "Success Rate" },
  //   { value: "24/7", label: "AI Support" },
  // ];

  return (
    <div>
      {/* Hero Section */}
      
      <section className="relative pb-20 overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10" />
 
         <div className="relative">
            {/* <div className="x-[0.5in] overflow-hidden shadow-2xl rounded-3xl">
               <img
                 src="/images/cdac-pune.png"
                 alt="C-DAC Pune"
                 className="block w-full h-auto object-contain" />
             </div> */}


              {/* New container :
                - Image container
                - EventNotification */}

             <div className="space-y-6">

            <div className="x-[0.5in] overflow-hidden shadow-2xl rounded-3xl">
              <img
               // src="/images/cdac-pune.png"
                //src = "images/mpplab-nsm-dst.jpg"
                src = 'images/image1.jpg'
                alt="C-DAC Pune"
                className="block w-full h-auto object-contain"
              />
            </div>

          </div>             

<div className="space-y-6">

  <div className="relative overflow-hidden shadow-2xl rounded-3xl">

    {/* Original Background Image */}
    {/* <img
      src="images/Pasted image.png"
      alt="MPPLab"
      className="block w-full h-auto object-contain"
    /> */}

    {/* Text Block on Left Side */}
    <div className="absolute left-[5%] top-[35%] w-[43%]">

      {/* Main Heading */}
      <h1
        //className="font-bold text-[#092B7A] text-[clamp(28px,3vw,60px)] leading-tight text-left"
        //className="font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-[clamp(28px,3vw,60px)] leading-tight text-left"
        className="font-sans font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-[clamp(28px,3vw,60px)] leading-tight text-left"

  // style={{ fontFamily: "Arial, sans-serif" }}

        //style={{ fontFamily: "Arial, sans-serif" }}
      >
        <b>MPPLab</b>
      </h1>

      {/* Funding Acknowledgement */}
      <p
        className="mt-3 font-medium text-[#092B7A] text-[clamp(13px,1.4vw,30px)] leading-snug text-left"
        style={{ fontFamily: "Arial, sans-serif" }}
      >
        Funded by NSM, MeitY
      </p>

    </div>

  </div>

</div>

            <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-14 lg:px-8">
              <div className="grid lg:grid-cols-3 gap-10 items-start"></div>
              <div className="mx-auto max-w-5xl space-y-7 text-center">
              
                <h1 className="text-3xl font-bold leading-tight text-slate-950 sm:text-4xl lg:text-5xl transition-all duration-200 hover:scale-105 hover:black cursor-default ">
                Mathematical Programming in Parallel
                <span className="block">Laboratory  </span>
              </h1>

              <p className="mx-auto max-w-3xl text-xl leading-8 text-gray-600">
              High Impact Applications of Optimizations and statatics (Big-Data) on Multi-Pletaflop Systems
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                
                <Link to="/courses">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 group">
                    Explore Courses
                    
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-all duration-300 hover:bg-white/25 hover:scale-110 hover:shadow-xl cursor-pointer" />
                  </Button>
                </Link>

                <Link to="/about">
                  <Button size="lg" variant="outline">
                    Learn More
                  </Button>
                </Link>


               {/* <Link to="/courses">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 group">
                    Events  
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-all duration-300 hover:bg-white/25 hover:scale-110 hover:shadow-xl cursor-pointer" />
                  </Button>
                </Link> */}
                
              </div>
            </div>
          {/* </div>
        </div> */}

        </div>

        {/* <div className="lg:col-span-1 flex justify-center lg:justify-end -mt -m-18">
            <EventNotification />
        </div> */}

        <div className="w-full col-span-full "> 
          <AnnouncementBar />
        </div>

        </div>
      </section>

      {/* Stats Section */}
      {/* <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-gray-600 mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MPPLab
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We combine cutting-edge technology with expert instruction to
              deliver the best learning experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-2 hover:border-blue-600 transition-all duration-300 hover:shadow-lg"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center text-blue-600">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Project Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src = '/images/mpplab-system-2.png'
                alt="Data science and AI"
                className="rounded-3xl shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">
                About MPPLab {" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Platform
                </span>
              </h2>
              <p className="text-lg text-gray-600">
                MPPLab is a learning project focused on Mathematical Parallel
                Programming Lab work. It connects mathematical thinking with
                practical programming skills so learners can understand ideas
                deeply and implement them with confidence.
              </p>
              <p className="text-lg text-gray-600">
                Through structured lessons, hands-on experiments, and guided
                exploration, MPPLAB helps learners move from theory to real
                implementation in modern computing environments.
              </p>
              <Link to="/about">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:bg-white/25 hover:scale-110 hover:shadow-xl cursor-pointer">
                  Learn More About MPPLab
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 text-white">
            <CardContent className="p-12 text-center space-y-6">
              <h2 className="text-4xl font-bold">
                Start Exploring Structured Learning
              </h2>
              <p className="text-xl text-white/90">
                Access organized courses and use AI-assisted support to understand concepts more effectively.
              </p>
              <div className="flex justify-center gap-4">
                <Link to="/courses">
                  <Button
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-gray-100">
                    Browse Courses
                  </Button>
                </Link>
                <Link to="/collaborators">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    Meet MPPLab Team
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}






