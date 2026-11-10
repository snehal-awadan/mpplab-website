import { useParams, Link } from "react-router-dom";
import { courses } from "../data/courses";

import {
  BookOpen,
  //Clock,
 // Users,
  //Star,
  Award,
  CheckCircle,
  PlayCircle,
  Download,
  MessageSquare,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Progress } from "../components/ui/progress";
import { useState } from "react";
import { FloatingChatbot } from "../components/FloatingChatbot";


export function CourseDetail() {
  const { courseId } = useParams();
  const course = courses[courseId as string];

  if (!course) {
    return <div>Course not found</div>;
  }

  // For Simulation course:

  // const course = {
  //   id: courseId,
  //   title: "Large Simulation",
  //   description:
  //     "Simulate and Evaluate telecommunication traffic scenarios in 5G mobile networks using the OMNeT++ simulation framework.",
  //   longDescription:
  //   "Simulate and Evaluate telecommunication traffic scenarios in 5G mobile networks using the OMNeT++ simulation framework. The study focuses on a realistic urban environment (Pune city using the Manhattan mobility model) to analyze network behavior under dense user conditions.",
  //   image:
  //     "/images/simulation.png",
  //   instructor: {
  //     name: "Mr Pankaj & Ms. Neha",
  //     bio: "Project Engineers",
  //     image:"/images/cdac-logo.png",   
  //     },
  //   duration: "04 weeks",
  //   students: "2,450",
  //   rating: 4.9,
  //   level: "Intermediate",
  //   price: "$299",
  //   curriculum: [
  //     {
  //       module: "Module 1: Python Fundamentals",
  //       lessons: [
  //         "Introduction to Python",
  //         "Variables and Data Types",
  //         "Control Flow and Loops",
  //         "Functions and Modules",
  //       ],
  //     },
  //     {
  //       module: "Module 2: Data Manipulation with Pandas",
  //       lessons: [
  //         "Introduction to Pandas",
  //         "DataFrames and Series",
  //         "Data Cleaning Techniques",
  //         "Merging and Joining Data",
  //       ],
  //     },
  //     {
  //       module: "Module 3: Data Visualization",
  //       lessons: [
  //         "Matplotlib Basics",
  //         "Advanced Plotting Techniques",
  //         "Seaborn for Statistical Graphics",
  //         "Interactive Visualizations",
  //       ],
  //     },
  //     {
  //       module: "Module 4: Statistical Analysis",
  //       lessons: [
  //         "Descriptive Statistics",
  //         "Probability Distributions",
  //         "Hypothesis Testing",
  //         "Correlation and Regression",
  //       ],
  //     },
  //     {
  //       module: "Module 5: Machine Learning Basics",
  //       lessons: [
  //         "Introduction to ML",
  //         "Supervised Learning",
  //         "Unsupervised Learning",
  //         "Model Evaluation",
  //       ],
  //     },
  //     {
  //       module: "Module 6: Final Project",
  //       lessons: [
  //         "Project Planning",
  //         "Data Collection and Preparation",
  //         "Analysis and Modeling",
  //         "Presentation and Deployment",
  //       ],
  //     },
  //   ],
  //   skills: [
  //         "5G Network Fundamentals",
  //         "OMNeT++ Simulation",
  //         "Telecommunication Traffic Analysis",
  //         "Urban Mobility Modeling",
  //         "Manhattan Mobility Framework",
  //         "Network Performance Evaluation",
  //         "Dense User Scenario Testing",
  //         "Real-world Smart City Simulation",
  //         "Latency & Throughput Analysis",
  //         "Wireless Infrastructure Optimization",
  //         "Simulation-Based Problem Solving",
  //         "Practical Telecom Research",
  //   ],
  //   requirements: [
  //     "Basic understanding of networking concepts",
  //     "Familiarity with computer systems and simulations",
  //     "OMNeT++ installation and setup capability",
  //     "Computer with adequate processing power",
  //     "Analytical and problem-solving mindset"
  //   ],
  // };

  return (
    <div>
      {/* Hero Section */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-[2rem] bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 px-6 py-10 text-white shadow-2xl sm:px-10 lg:px-14 lg:py-14">
            <div className="mb-4">
              <Link to="/courses" className="flex items-center gap-2 text-white/80 hover:text-white">
                ← Back to Courses
              </Link>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="space-y-6 lg:col-span-2">
                <Badge variant="secondary" className="bg-white/20">
                  {course.level}
                </Badge>
                <h1 className="text-4xl font-bold lg:text-5xl">
                  {course.title}
                </h1>
                <p className="text-xl text-white/90">{course.description}</p>

                <div className="flex flex-wrap gap-6 text-white/90">
                  <div className="flex items-center gap-2">
                    {/* <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" /> */}
                    {/* <span className="font-semibold">{course.rating}</span> */}
                  </div>
                  <div className="flex items-center gap-2">
                    {/* <Users className="w-5 h-5" /> */}
                    {/* <span>{course.students} students</span> */}
                  </div>
                  <div className="flex items-center gap-2">
                    {/* <Clock className="w-5 h-5" /> */}
                    {/* <span>{course.duration}</span> */}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src={course.instructor.image}
                    alt={course.instructor.name}
                    className="h-12 w-12 rounded-full"
                  />
                  <div>
                    <p className="font-semibold">{course.instructor.name}</p>
                    <p className="text-sm text-white/80">{course.instructor.bio}</p>
                  </div>
                </div>
              </div>

              {/* Enrollment Card */}
              <div className="lg:col-span-1">
                <Card className="sticky top-24">
                  <CardContent className="p-6 space-y-4">
                    <div className="aspect-video rounded-lg overflow-hidden">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-center">
                      <div className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-4xl font-bold text-transparent">
                        {/* {course.price} */}
                      </div>


                    {/* To redire to the moodle from course: */}
                    <a href={course.moodleLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      size="lg"
                      className="mb-2 w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      Enroll Now
                    </Button>
                  </a>




                      {/* <p className="text-sm text-gray-600">
                        30-day money-back guarantee
                      </p> */}
                    </div>

                    <div className="border-t pt-4 space-y-3">
                      {/* <div className="flex items-center gap-3 text-sm">
                        <PlayCircle className="w-5 h-5 text-blue-600" />
                        <span>48 video lectures</span>
                      </div> */}
                      <div className="flex items-center gap-3 text-sm">
                        <Download className="w-5 h-5 text-blue-600" />
                        <span>Downloadable resources</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Award className="w-5 h-5 text-blue-600" />
                        <span>Certificate of completion</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MessageSquare className="w-5 h-5 text-blue-600" />
                        <span>AI chatbot assistance</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="overview" className="space-y-8">

            {/* <TabsList className="grid w-full grid-cols-4 lg:w-auto"> */}  
                {/* remove curriculum from courses */}
                <TabsList className="grid w-full grid-cols-1 lg:w-auto">

              <TabsTrigger value="overview">Overview</TabsTrigger>
              {/* <TabsTrigger value="curriculum">Curriculum</TabsTrigger> */}
              {/* <TabsTrigger value="instructor">Team</TabsTrigger> */}
              {/* <TabsTrigger value="reviews">Reviews</TabsTrigger> */}
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-4">About This Course</h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {course.longDescription}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">What You'll Learn</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {course.skills.map((skill, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{skill}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">Requirements</h2>
                  <ul className="space-y-3">
                    {course.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <ChevronRight className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>


{/* Commnent out curriculum box: */}

            {/* <TabsContent value="curriculum" className="space-y-4">
              <h2 className="text-3xl font-bold mb-6">Course Curriculum</h2>
              {course.curriculum.map((module, moduleIndex) => (
                <Card key={moduleIndex}>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center justify-between">
                      {module.module}
                      <Badge variant="outline">
                        {module.lessons.length} lessons
                      </Badge>
                    </h3>
                    <div className="space-y-2">
                      {module.lessons.map((lesson, lessonIndex) => (
                        <div
                          key={lessonIndex}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <PlayCircle className="w-5 h-5 text-blue-600" />
                          <span className="text-gray-700">{lesson}</span>
                          <span className="ml-auto text-sm text-gray-500">
                            {Math.floor(Math.random() * 20 + 10)} min
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent> */}

            <TabsContent value="instructor">
              <Card>
                <CardContent className="p-8">
                  <div className="flex items-start gap-6 mb-6">
                    <img
                      src={course.instructor.image}
                      alt={course.instructor.name}
                      className="w-24 h-24 rounded-full"
                    />
                    <div>
                      <h2 className="text-3xl font-bold mb-2">
                        {course.instructor.name}
                      </h2>
                      <p className="text-lg text-gray-600 mb-4">
                        {course.instructor.bio}
                      </p>
                      <div className="flex gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          {/* <Star className="w-4 h-4" /> */}
                          {/* <span>4.9 Instructor Rating</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>10,000+ Students</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4" />
                          <span>8 Courses</span> */}

                          <span className="flex items-center gap-2" >Domain Specialists</span>
                          <span className="flex items-center gap-2" >Research & Development Team</span>
                          <span className="flex items-center gap-2" >Deployment-Focused Learning</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">





                  </p>
                </CardContent>
              </Card>
            </TabsContent>

{/* Stars and Review sample: */}
            <TabsContent value="reviews" className="space-y-4">
              <Card>

                <CardContent className="p-8">
                  {/* <div className="flex items-center gap-8 mb-8">
                    <div className="text-center">
                      <div className="text-6xl font-bold text-gray-900">
                        {course.rating}
                      </div>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                      <p className="text-gray-600 mt-2">Course Rating</p>
                    </div>
                    <div className="flex-1 space-y-2">
                      {[5, 4, 3, 2, 1].map((stars) => (
                        <div key={stars} className="flex items-center gap-4">
                          <div className="flex items-center gap-1 w-20">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{stars} stars</span>
                          </div>
                          <Progress
                            value={stars === 5 ? 85 : stars === 4 ? 12 : 3}
                            className="flex-1"
                          />
                          <span className="text-sm text-gray-600 w-12">
                            {stars === 5 ? "85%" : stars === 4 ? "12%" : "3%"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div> */}


                  {/* Sample Reviews */}

                  <div className="space-y-6">
                    {[
                      {
                        name: "John Smith",
                        rating: 5,
                        comment:
                          "The content is well-structured and the instructor explains complex concepts in an easy-to-understand way.",
                        date: "2 weeks ago",
                      },
                      // {
                      //   name: "Emily Chen",
                      //   rating: 5,
                      //   comment:
                      //     "This course exceeded my expectations. The hands-on projects really helped solidify my understanding of data science concepts.",
                      //   date: "1 month ago",
                      // },
                      // {
                      //   name: "Michael Brown",
                      //   rating: 4,
                      //   comment:
                      //     "Great course overall. Would have liked more advanced topics, but perfect for beginners and intermediate learners.",
                      //   date: "2 months ago",
                      // },
                    ].map((review, index) => (
                      <div
                        key={index}
                        className="border-b pb-6 last:border-b-0"
                      >
                        <div className="flex items-center gap-4 mb-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                            {review.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold">{review.name}</p>
                            <div className="flex items-center gap-2">
                              <div className="flex gap-1">
                                {/* {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${i < review.rating
                                      ? "fill-yellow-400 text-yellow-400"
                                      : "text-gray-300"
                                      }`}
                                  />
                                ))} */}
                              </div>
                              <span className="text-sm text-gray-600">
                                {review.date}
                              </span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                      </div>
                    ))}
                  </div>

                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
