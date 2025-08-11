"use client";

import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar";
import { mockCourses } from "@/lib/mock-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Clock,
  Award,
  TrendingUp,
  Calendar,
  Target,
  Star,
} from "lucide-react";
import { StudyTimeScheduler } from "@/components/study-time-scheduler";
import { CertificateViewer } from "@/components/certificate-viewer";

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [showStudyScheduler, setShowStudyScheduler] = useState(false);
  const [showCertificateViewer, setShowCertificateViewer] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const enrolledCourses = mockCourses.filter((course) =>
    user.enrolledCourses.includes(course.id)
  );

  const completedCourses = enrolledCourses.filter(
    (course) =>
      (user.progress[course.domain.toLowerCase().replace(" ", "-")] || 0) ===
      100
  );

  const inProgressCourses = enrolledCourses.filter((course) => {
    const progress =
      user.progress[course.domain.toLowerCase().replace(" ", "-")] || 0;
    return progress > 0 && progress < 100;
  });

  const totalHours = 47; // Mock data
  const certificates = enrolledCourses.length; // Count of enrolled courses

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-2xl">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
              <p className="text-gray-600">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Courses
              </CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{enrolledCourses.length}</div>
              <p className="text-xs text-muted-foreground">
                {inProgressCourses.length} in progress
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Hours Learned
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalHours}</div>
              <p className="text-xs text-muted-foreground">+12 this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Enrolled Courses
              </CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{certificates}</div>
              <p className="text-xs text-muted-foreground">
                {completedCourses.length} completed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Enrollment Rate
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Math.round(
                  (enrolledCourses.length / mockCourses.length) * 100
                )}
                %
              </div>
              <p className="text-xs text-muted-foreground">
                {enrolledCourses.length} of {mockCourses.length} courses
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Enrolled Courses */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5" />
                  <span>Continue Learning</span>
                </CardTitle>
                <CardDescription>Your enrolled courses</CardDescription>
              </CardHeader>
              <CardContent>
                {enrolledCourses.length > 0 ? (
                  <div className="space-y-4">
                    {enrolledCourses.map((course) => {
                      const progress =
                        user.progress[
                          course.domain.toLowerCase().replace(" ", "-")
                        ] || 0;
                      return (
                        <div
                          key={course.id}
                          className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                              src={course.image || "/placeholder.svg"}
                              alt={course.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-gray-900 truncate">
                              {course.title}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {course.domain}
                            </p>
                            <div className="mt-2">
                              <div className="flex items-center justify-between text-sm mb-1">
                                <span>Progress</span>
                                <span>{progress}%</span>
                              </div>
                              <Progress value={progress} className="h-2" />
                            </div>
                          </div>
                          <Button
                            onClick={() =>
                              window.open(course.youtubeUrl, "_blank")
                            }
                          >
                            Continue
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No enrolled courses</p>
                    <Button asChild>
                      <Link href="/courses">Browse Courses</Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* All Enrolled Courses */}
            <Card>
              <CardHeader>
                <CardTitle>All My Courses</CardTitle>
                <CardDescription>
                  Your complete learning library
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {enrolledCourses.map((course) => {
                    const progress =
                      user.progress[
                        course.domain.toLowerCase().replace(" ", "-")
                      ] || 0;
                    const isCompleted = progress === 100;

                    return (
                      <div
                        key={course.id}
                        className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="relative h-32 mb-3 rounded-lg overflow-hidden">
                          <Image
                            src={course.image || "/placeholder.svg"}
                            alt={course.title}
                            fill
                            className="object-cover"
                          />
                          {isCompleted && (
                            <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full">
                              <Award className="h-4 w-4" />
                            </div>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Badge variant="secondary" className="text-xs">
                            {course.domain}
                          </Badge>
                          <h3 className="font-medium line-clamp-2">
                            {course.title}
                          </h3>
                          <div className="flex items-center justify-between text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span>{course.rating}</span>
                            </div>
                            <span>{progress}% complete</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                          <Button
                            size="sm"
                            className="w-full"
                            onClick={() =>
                              window.open(course.youtubeUrl, "_blank")
                            }
                          >
                            {isCompleted ? "Review" : "Continue"}
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress by Domain */}
            <Card>
              <CardHeader>
                <CardTitle>Learning Progress</CardTitle>
                <CardDescription>Progress by domain</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(user.progress).map(([domain, progress]) => (
                    <div key={domain}>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="font-medium capitalize">
                          {domain.replace("-", " ")}
                        </span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {user.recentActivities && user.recentActivities.length > 0 ? (
                    user.recentActivities.map((activity, index) => {
                      const getActivityColor = (action: string) => {
                        switch (action) {
                          case "enrolled":
                            return "bg-blue-500";
                          case "completed":
                            return "bg-green-500";
                          case "started":
                            return "bg-purple-500";
                          default:
                            return "bg-gray-500";
                        }
                      };

                      const getActivityIcon = (action: string) => {
                        switch (action) {
                          case "enrolled":
                            return "📚";
                          case "completed":
                            return "✅";
                          case "started":
                            return "🚀";
                          default:
                            return "📝";
                        }
                      };

                      const formatTimeAgo = (timestamp: Date) => {
                        const now = new Date();
                        const diff =
                          now.getTime() - new Date(timestamp).getTime();
                        const hours = Math.floor(diff / (1000 * 60 * 60));
                        const days = Math.floor(hours / 24);

                        if (days > 0) {
                          return `${days} day${days > 1 ? "s" : ""} ago`;
                        } else if (hours > 0) {
                          return `${hours} hour${hours > 1 ? "s" : ""} ago`;
                        } else {
                          return "Just now";
                        }
                      };

                      return (
                        <div
                          key={index}
                          className="flex items-center space-x-3"
                        >
                          <div
                            className={`w-2 h-2 ${getActivityColor(
                              activity.action
                            )} rounded-full`}
                          ></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">
                              {getActivityIcon(activity.action)}{" "}
                              {activity.action.charAt(0).toUpperCase() +
                                activity.action.slice(1)}
                              {activity.courseName &&
                                ` in ${activity.courseName}`}
                            </p>
                            <p className="text-xs text-gray-600">
                              {formatTimeAgo(activity.timestamp)}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-sm text-gray-600">
                        No recent activities
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" asChild>
                  <Link href="/courses">Browse New Courses</Link>
                </Button>
                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => setShowStudyScheduler(true)}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Study Time
                </Button>
                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => setShowCertificateViewer(true)}
                >
                  <Award className="mr-2 h-4 w-4" />
                  View Certificates
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Study Time Scheduler */}
      <StudyTimeScheduler
        isOpen={showStudyScheduler}
        onClose={() => setShowStudyScheduler(false)}
        userId={user.id}
      />

      {/* Certificate Viewer */}
      <CertificateViewer
        isOpen={showCertificateViewer}
        onClose={() => setShowCertificateViewer(false)}
        enrolledCourses={user.enrolledCourses}
      />
    </div>
  );
}
