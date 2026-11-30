import {
  Target,
  Eye,
  Zap,
  Users,
  TrendingUp,
  Cog,
  Layers,
} from "lucide-react";
import { Card, CardContent } from "../components/ui/card";


export function About() {
  const values = [
    {
      icon: <Target className="w-10 h-10" />,
      title: "Purpose",
      description:
        "To make structured and practical learning accessible through well-organized content and simple, usable tools.",
    },

    {
      icon: <Layers className="w-8 h-8" />,
      title: "Approach",
      description:
        "We focus on clarity, structured content, and real implementation, ensuring learners can understand and apply concepts effectively.",
    },

  ];

  const achievements = [
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Structured Learning",
      description: "Organized modules for clear understanding",

    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "95% Success Rate",
      description: "Student course completion",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Courses",
      description: "Across multiple domains",
    },
  ];

  const timeline = [
    {
      year: "2021",
      title: "Foundation",
      description:
        <p> MPPLab was formally established through collaboration between  <strong>C-DAC Pune , C-DOT Delhi, and IISc Bangalore </strong> laying the groundwork for a unified approach to high productivity computing.</p>,
    },

    {
      year: "2022-23",
      title: "Capacity Building",
      description:
        "Training programs and research initiatives expanded, focusing on parallel computing and enabling developers and researchers to work with modern computational systems.",
    },

    {
      year: "2024-25",
      title: "System Integration",
      description: 
      <p> Large-scale HPC systems and indigenous technologies were deployed under the National Supercomputing Mission (NSM), creating the distributed <strong> “virtual laboratory” </strong> environment for MPPLab.</p> ,
    },

    {
      year: "2026",
      title: "Towards Next-Gen Computing",
      description:
        "The platform is evolving to integrate HPC, AI, and emerging technologies, with a focus on scalability, innovation, and self-reliant system design.",
    },

  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-[2rem] bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 px-6 py-16 text-white shadow-2xl sm:px-10 lg:px-14 lg:py-20">
            <div className="max-w-3xl text-center mx-auto space-y-6">
              <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">
                About MPPLAB
              </h1>
              <p className="text-xl leading-8 text-white/90 lg:text-2xl">
                Mathematical Parallel Programming Lab brings together clear
                mathematical reasoning, practical coding, and modern learning
                tools
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-2 hover:border-blue-600 transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8 space-y-4 text-center">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center text-blue-600">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-semibold">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


      {/* Our Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">



{/* Story Introduction */}
<div className="max-w-4xl mx-auto text-center space-y-6 mb-12">
  {/* <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
    About the Laboratory
  </p> */}

  <h2 className="text-4xl sm:text-3xl font-bold">
    A Unified Environment for{" "}
    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
      High-Productivity Computing
    </span>
  </h2>

  <div className="space-y-4">
  <p className="text-lg text-gray-600 leading-relaxed">
   <b>M</b>athematical <b>P</b>rogramming in <b>P</b>arallel <b>Lab</b>oratory is a
    virtual High-Performance Computing (HPC) initiative designed
    to provide a unified environment for high-productivity computing.
  </p>

  <p className="text-lg text-gray-600 leading-relaxed">
    It brings together <b>SMP and Cray</b> cluster architectures, combining
    shared-memory and distributed-memory computing capabilities.
  </p>

  <p className="text-lg text-gray-600 leading-relaxed">
    The laboratory provides a platform for learning, experimentation,
    application scaling, and performance evaluation across diverse
    computing resources.
  </p>
</div>

</div>

{/* Infrastructure Image */}
{/* <div className="mb-10">
  <img
    src="images/our-platform.png"
    alt="NSM-MPPLab HPC Infrastructure"
    className="w-full h-[280px] sm:h-[500px] object-cover rounded-2xl shadow-xl"
    //className="w-full h-[400px] sm:h-[650px] object-cover rounded-2xl shadow-xl"

  />
</div> */}

{/* Architecture Highlights */}
<div className="grid md:grid-cols-3 gap-6 ">
  <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100  hover:border-blue-500 hover:shadow-lg transition-all duration-300">
    <h3 className="text-center text-xl font-bold text-gray-900 mb-2">SMP Architecture</h3>
    <p className="text-gray-600 text-center">
      Shared-memory computing environment for computational workloads.
    </p>
  </div>

  <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100  hover:border-blue-500 hover:shadow-lg transition-all duration-300">
    <h3 className="text-center text-xl font-bold text-gray-900 mb-2">Cray Cluster</h3>
    <p className="text-gray-600 text-center">
      Cluster-based computing environment supporting distributed processing.
    </p>
  </div>

  <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100  hover:border-blue-500 hover:shadow-lg transition-all duration-300">
    <h3 className="text-center text-xl font-bold text-gray-900 mb-2">Unified HPC Environment</h3>
    <p className="text-gray-600 text-center">
      An integrated platform for learning, experimentation, and application scaling.
    </p>
  </div>
</div>

        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Our{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-8">
                <div className="flex-shrink-0 w-24 text-right">
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {item.year}
                  </div>
                </div>
                <div className="flex-shrink-0 w-px bg-gradient-to-b from-blue-600 to-purple-600 relative">
                  <div className="absolute top-2 -left-2 w-5 h-5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600" />
                </div>
                <Card className="flex-1 border-2">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2 ">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            MPPLab{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Impact
            </span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className="border-2 hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center text-blue-600">
                    {achievement.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{achievement.title}</h3>
                  <p className="text-gray-600">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Focus */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-4xl font-bold">
                Built for Structured, Content-Driven Learning
              </h2>

              <p className="text-xl text-white/90">
                The platform integrates a domain-specific AI system that works directly with course materials to provide <b>accurate, context-aware responses</b>. 
                Instead of generic answers, the system is designed to support focused learning through structured content and real-time interaction.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full transition-all duration-300 hover:bg-white/25 hover:scale-110 hover:shadow-xl cursor-pointer">
                  RAG-AI Technology 
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full transition-all duration-300 hover:bg-white/25 hover:scale-110 hover:shadow-xl cursor-pointer">
                  Adaptive Learning
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full transition-all duration-300 hover:bg-white/25 hover:scale-110 hover:shadow-xl cursor-pointer">
                  Real-Time Query Processing
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full transition-all duration-300 hover:bg-white/25 hover:scale-110 hover:shadow-xl cursor-pointer">
                  Contextual Response Generation
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
