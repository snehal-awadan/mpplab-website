import { Link } from "react-router-dom";

import {
  BookOpen,
  Clock,
  Users,
  // Star,
  Award,
  Search,
  Filter,
  Layers,
  Lightbulb,
  Bot,
} from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { useState } from "react";

export function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Courses" },
    { id: "simulation", name: "Simulation" },
    { id: "Advanced Data Engineering & Infrastructure", name: "Data Pipeline" },
    { id: "Machine Learning", name: "AI/ML" },
    { id: "Mathematical Optimization", name: "HPC"},
    { id: "Optimization Techniques", name: "MOGA" },
    // { id: "Software Testing", name: "ATRC"}
  ];

  const courses = [
      {
      id: "milp",
      title: "NSM-MPPLab HPC System Architecture",
      category: "Mathematical Optimization",
      description: "An introductory course that familiarizes learners with the NSM-MPPLab High-Performance Computing (HPC) environment, its computing resources, and the fundamentals of parallel computing.",
      image: "images/our-platform.png",
      instructor: "Mr. Pratik",
      duration: "02 weeks",
      students: "4,100",
      //rating: 4.8,
      level: "Basics",
      //price: "$199",
    },
    {
      id: "simulation",
      title: "5G Network Simulation and Performance Evaluation in an Urban Environment",
      category: "simulation",
      description:
        "Simulate and Evaluate telecommunication traffic scenarios in 5G mobile networks using the OMNeT++ simulation framework.",
      image:
        "/images/simulation.png",
      instructor: "Mr. Pankaj & Ms. Neha",
      duration: "02 weeks",
      students: "2,450",
      //rating: 4.9,
      level: "Basics",
      // price: "$299",
    },
    {
      id: "datahandler",
      title: "HPC-Based Distributed Data Pipeline",
      category: "Advanced Data Engineering & Infrastructure",
      description:
        "Design a Framework to efficiently handle data streams, ensuring seamless ingestion, processing, and storage.",
      image:
        "images/dl.png",
      instructor: "Mr Aniket & Mr. Adwait",
      duration: "02 weeks",
      students: "1,890",
      //rating: 4.8,
      level: "Basics",
      //price: "$399",
    },
    {
      id: "aiml",
      title: "AI/ML-Based Congestion Prediction and Anomaly Detection in Telecom Networks",
      category: "Machine Learning",
      description:
        "Design and develop an AI/ML-based traffic prediction model to accurately forecast network congestion using historical and real-time throughput data.",
      image:
        "images/ai-ml.png",
      instructor: "Mr. Neetiraj & Ms. Snehal",
      duration: "02 weeks",
      students: "3,200",
      //rating: 4.5,
      level: "Basics",
      //price: "$349",
    },
    {
      id: "lpga",
      title: "Multicommodity Network Flow Optimization",
      category: "Optimization Techniques",
      description:
      "The study of the Multicommodity Flow Problem solved by using variants of the Multi-Objective Genetic Algorithm (MOGA) approach rather than the conventional linear programming.",
      image:
        "images/Moga.png",
      instructor: "Mr. Pratik & Mr. Akash",
      duration: "02 weeks",
      students: "1,650",
      //rating: 4.7,
      level: "Basics",
      //price: "$329",
    },
    // {
    //   id: "atrc",
    //   title: "Acceptance Test Readiness Criteria",
    //   category: "Software Testing",
    //   description:
    //     "To verify that the system complies with all functional, performance, and safety requirements to ensure readiness for operational deployment.",
    //   image:"images/ats.png",
    //   instructor: "Mr. Pratik, Mr. Akash. Mr. Aniket & Mr. Adwait",
    //   duration: "12 weeks",
    //   students: "1,320",
    //   rating: 4.6,
    //   level: "Intermediate",
    //   //price: "$379",
    // },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-green-100 text-green-700 border-green-200";
      case "Intermediate":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Advanced":
        return "bg-purple-100 text-purple-700 border-purple-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-[2rem] bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 px-6 py-16 text-white shadow-2xl sm:px-10 lg:px-14 lg:py-20">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-6 sm:text-5xl lg:text-6xl">
                Explore MPPLAb Courses
              </h1>
              <p className="text-xl leading-8 text-white/90 lg:text-2xl">
                Choose from our comprehensive catalog of expert-led courses designed
                to advance your career
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            
              <Input
                placeholder="Search courses..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={
                    selectedCategory === category.id ? "default" : "outline"
                  }
                  onClick={() => setSelectedCategory(category.id)}
                  className={
                    selectedCategory === category.id
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      : ""
                  }
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <p className="text-gray-600">
              Showing {filteredCourses.length} course
              {filteredCourses.length !== 1 ? "s" : ""}
            </p>
          </div>

          {/* <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"> */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">

            {/* {filteredCourses.map((course) => (
              <Card
                key={course.id}
                //className="overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-600"
                className="overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-600 lg:col-span-2"
              > */}

              {filteredCourses.map((course, index) => (
          <Card
            key={course.id}
            className={`overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-600 lg:col-span-2 ${
              filteredCourses.length === 5 && index === 3
                ? "lg:col-start-2"
                : filteredCourses.length === 5 && index === 4
                ? "lg:col-start-4"
                : ""
            }`}
          >
            
                <div className="aspect-video overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>



                <CardContent className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <Badge
                      variant="outline"
                      className={getLevelColor(course.level)}
                    >
                      {course.level}
                    </Badge>
                    <div className="flex items-center gap-1">
                      {/* <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> */}
                      {/* <span className="font-semibold">{course.rating}</span> */}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {course.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <BookOpen className="w-4 h-4" />
                      <span>{course.instructor}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                      {/* <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{course.students}</span>
                      </div> */}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t mt-auto">
                    <div>
                      <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {/* {course.price} */}
                      </span>
                    </div>
                    <Link to={`/courses/${course.id}`}>
                      <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                        View Course
                      </Button>
                    </Link>
                  </div>
                  
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">
                No courses found matching your criteria
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              What You'll{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Get
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 ">
            {[
              {
                icon: <Award className="w-8 h-8 " />,
                title: "Certification",
                description: "Course completion certificate to showcase your learning",
              },
              {
                icon: <Bot className="w-8 h-8" />,
                title: "AI Learning Support",
                description: "Get help through a domain-specific chatbot based on course content",
              },
              {
                icon: <Layers className="w-8 h-8" />,
                title: "Structured Learning",
                description: "Follow organized modules designed for step-by-step understanding",
              },
              {
                icon: <Lightbulb className="w-8 h-8" />,
                title: "Concept-Focused Content",
                description: "Learn through clear explanations and practical examples",
              },

            ].map((benefit, index) => (
              <Card
              key={index}
              className="text-center border-2 hover:shadow-xl hover:-translate-y-1 hover:border-blue-500 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center text-blue-600">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
