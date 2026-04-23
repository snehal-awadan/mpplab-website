import { Link } from "react-router";
import {
  BookOpen,
  Clock,
  Users,
  Star,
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
    { id: "data-science", name: "Data Science" },
    { id: "machine-learning", name: "Machine Learning" },
    { id: "web-dev", name: "Web Development" },
    { id: "cloud", name: "Cloud Computing" },
  ];

  const courses = [
    {
      id: "1",
      title: "Complete Data Science Masterclass",
      category: "data-science",
      description:
        "Master data analysis, visualization, and statistical modeling with Python. Learn to extract insights from complex datasets.",
      image:
        "https://images.unsplash.com/photo-1760900199593-381d2716a970?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMHRlY2hub2xvZ3klMjBhaXxlbnwxfHx8fDE3NzQ4NTk0NzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      instructor: "Dr. Sarah Chen",
      duration: "12 weeks",
      students: "2,450",
      rating: 4.9,
      level: "Beginner",
      price: "$299",
    },
    {
      id: "2",
      title: "Advanced Machine Learning & AI",
      category: "machine-learning",
      description:
        "Deep dive into neural networks, deep learning, and cutting-edge AI techniques. Build real-world ML applications.",
      image:
        "https://images.unsplash.com/photo-1589313388773-9e27fc31e1aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxweXRob24lMjBtYWNoaW5lJTIwbGVhcm5pbmclMjBuZXVyYWwlMjBuZXR3b3JrfGVufDF8fHx8MTc3NDg1OTY5NXww&ixlib=rb-4.1.0&q=80&w=1080",
      instructor: "Dr. Priya Patel",
      duration: "16 weeks",
      students: "1,890",
      rating: 4.8,
      level: "Advanced",
      price: "$399",
    },
    {
      id: "3",
      title: "Full Stack Web Development",
      category: "web-dev",
      description:
        "Learn modern web development with React, Node.js, and databases. Build production-ready web applications.",
      image:
        "https://images.unsplash.com/photo-1687603863378-0761c86232bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZyUyMGphdmFzY3JpcHR8ZW58MXx8fHwxNzc0ODU5Njk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      instructor: "James Wilson",
      duration: "14 weeks",
      students: "3,200",
      rating: 4.9,
      level: "Intermediate",
      price: "$349",
    },
    {
      id: "4",
      title: "Cloud Computing & DevOps",
      category: "cloud",
      description:
        "Master AWS, Docker, Kubernetes, and CI/CD pipelines. Deploy and scale applications in the cloud.",
      image:
        "https://images.unsplash.com/photo-1506399558188-acca6f8cbf41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlcnMlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NDc2MTQ2OHww&ixlib=rb-4.1.0&q=80&w=1080",
      instructor: "David Kumar",
      duration: "10 weeks",
      students: "1,650",
      rating: 4.7,
      level: "Intermediate",
      price: "$329",
    },
    {
      id: "5",
      title: "Python Programming Fundamentals",
      category: "data-science",
      description:
        "Start your programming journey with Python. Learn syntax, data structures, and problem-solving skills.",
      image:
        "https://images.unsplash.com/photo-1702047048032-e734daa2473d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBsYXB0b3AlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzc0ODU5Njk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      instructor: "Michael Rodriguez",
      duration: "8 weeks",
      students: "4,100",
      rating: 4.8,
      level: "Beginner",
      price: "$199",
    },
    {
      id: "6",
      title: "Computer Vision & Image Processing",
      category: "machine-learning",
      description:
        "Learn to build AI systems that can see and understand visual data. Work with OpenCV, CNNs, and more.",
      image:
        "https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlZHVjYXRpb24lMjB0ZWNobm9sb2d5JTIwY2xhc3Nyb29tfGVufDF8fHx8MTc3NDg1OTQ3MHww&ixlib=rb-4.1.0&q=80&w=1080",
      instructor: "Dr. Lisa Zhang",
      duration: "12 weeks",
      students: "1,320",
      rating: 4.9,
      level: "Advanced",
      price: "$379",
    },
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
                Explore Our Courses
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
          <div className="flex flex-col md:flex-row gap-4">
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <Card
                key={course.id}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-600"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge
                      variant="outline"
                      className={getLevelColor(course.level)}
                    >
                      {course.level}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{course.rating}</span>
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
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{course.students}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div>
                      <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {course.price}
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

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Award className="w-8 h-8" />,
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
              <Card key={index} className="text-center border-2">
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
