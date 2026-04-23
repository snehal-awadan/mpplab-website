import { Link } from "react-router";
import { ArrowRight, BookOpen, Users, Award, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { MPPLABLogo } from "../components/MPPLABLogo";


export function Home() {
  const features = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Expert-Led Courses",
      description:
        "Learn from industry professionals with years of hands-on experience",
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
        "Get instant help from our RAG-based chatbot throughout your learning journey",
    },
  ];

  const stats = [
    { value: "50+", label: "Expert Courses" },
    { value: "10K+", label: "Active Learners" },
    { value: "95%", label: "Success Rate" },
    { value: "24/7", label: "AI Support" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10" />
        <div className="max-w-7xl mx-auto relative">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(460px,1.2fr)] lg:gap-14">
            <div className="space-y-8 max-w-2xl">
              
              {/* <div className="inline-block">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm">
                  Mathematical Parallel Programming Lab
                </span>
              </div> */}
              
              <MPPLABLogo showSubtitle />
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Learn Mathematics and Parallel Programming with{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  MPPLAB
                </span>
              </h1>
              <p className="max-w-xl text-xl leading-8 text-gray-600">
                Explore structured learning in mathematical foundations,
                parallel programming, and applied computing through practical
                content, guided study, and project-oriented support.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/courses">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 group"
                  >
                    Explore Courses
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-all duration-300 hover:bg-white/25 hover:scale-110 hover:shadow-xl cursor-pointer" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative min-h-[360px] sm:min-h-[460px] lg:min-h-[560px]">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-blue-600/25 to-purple-600/25 blur-3xl" />
              <img
                src= 'images/mpplab-image.jpg'
                alt="Modern education technology"
                className="relative h-full w-full rounded-[2rem] object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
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
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MPPLAB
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
                src = '/images/platform.png'
                alt="Data science and AI"
                className="rounded-3xl shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">
                About Our{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Platform
                </span>
              </h2>
              <p className="text-lg text-gray-600">
                MPPLAB is a learning project focused on Mathematical Parallel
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
                  Learn More About Us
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
                    Meet Our Team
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
