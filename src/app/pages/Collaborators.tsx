import { Linkedin, Mail, Github } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";

export function Collaborators() {
  const team = [
    {
      name: "CDAC",
      city: "Pune, India",
      bio: "The Centre for Development of Advanced Computing is an Indian autonomous scientific society, operating under the Ministry of Electronics and Information Technology.",
      image:"/images/cdac_log.png",
      linkedin: "#",
      email: "sarah.chen@eduplatform.com",
      github: "#",
    },
    {
      name: "CDOT",
      city: "Delhi, India",
      bio: "The Centre for Development of Telematics is a government-owned autonomous telecom R&D centre in India.",
      image: "images/cdot.png",
      linkedin: "#",
      email: "michael.rodriguez@eduplatform.com",
      github: "#",
    },
    {
      name: "IISC ",
      city: "Bangalore, India",
      bio: "The Indian Institute of Science in Bangalore is a premier public, deemed research university specializing in science, engineering, design, and technology.",
      image: "images/iisc-logo.jpg",
      linkedin: "#",
      email: "priya.patel@eduplatform.com",
      github: "#",
    },
  ];

  const partners = [
    {
      name: "Development Team",
      role: "Platform Development",
      description:
        "Responsible for building and maintaining the platform infrastructure.",
    },
    {
      name: "Academic Contribution",
      role: "Content & Learning Design",
      description:
        "Supporting structured content and conceptual foundation of the platform.",
    },
    {
      name: "Technical Integration",
      role: "AI & System Integration",
      description:
        "Implementation of AI systems and computational tools within the platform.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-[2rem] bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 px-6 py-16 text-white shadow-2xl sm:px-10 lg:px-14 lg:py-20">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-6 sm:text-5xl lg:text-6xl">
                Meet MPPLab Contributors
              </h1>
              <p className="text-xl leading-8 text-white/90 lg:text-2xl">
                Developers and contributors working across system design, implementation, and content development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Expert Team
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Learn from contributors focused on building structured, practical learning experiences through development and research.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-2">{member.city}</p>
                  {/* <p className="text-sm text-gray-600 font-medium mb-3">{member.expertise}</p> */}
                  <p className="text-gray-700 mb-4 text-justify">{member.bio}</p>
                  

{/* To show the mail/linkdin/git of the collaborators:   */}


                  {/* <div className="flex gap-2">
                    <Button variant="outline" size="sm" asChild>
                      
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                        <Linkedin className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <a href={`mailto:${member.email}`}>
                        <Mail className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <a href={member.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4" />

                      </a>
                    </Button>
                  </div> */}



                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              MPPLab{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Partners
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built through contributions across development, research, and system design.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {partners.map((partner, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-2">{partner.name}</h3>
                  <p className="text-blue-600 font-semibold mb-4">{partner.role}</p>
                  <p className="text-gray-700">{partner.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Join MPPLab Community</h2>
          <p className="text-xl mb-8 text-white/90">
            Learn from the best and become part of MPPLab growing network of tech professionals
          </p>
          
{/* to make Explore courses re-direct to courses tab*/}
          <Link to="/courses">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Explore Courses
            </Button>
          </Link>

        </div>
      </section>
    </div>
  );
}
