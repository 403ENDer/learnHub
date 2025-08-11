"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import type { Course } from "@/lib/mock-data"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Star, Users, Clock, Mail } from "lucide-react"

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  const { user } = useAuth()
  const { toast } = useToast()
  const [isEnrolling, setIsEnrolling] = useState(false)

  const isEnrolled = user?.enrolledCourses.includes(course.id)

  const handleEnroll = async () => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please log in to enroll in courses.",
        variant: "destructive",
      })
      return
    }

    setIsEnrolling(true)

    // Simulate API call and email sending
    setTimeout(() => {
      toast({
        title: "Enrollment successful! 📧",
        description: `Course details for "${course.title}" have been sent to ${user.email}`,
      })
      setIsEnrolling(false)
    }, 1500)
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48">
        <Image src={course.image || "/placeholder.svg"} alt={course.title} fill className="object-cover" />
        <Badge className="absolute top-4 left-4 bg-white text-gray-900">{course.level}</Badge>
        <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-sm">{course.duration}</div>
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary">{course.domain}</Badge>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{course.rating}</span>
          </div>
        </div>

        <h3 className="font-semibold text-lg line-clamp-2 mb-2">
          <Link href={`/courses/${course.id}`} className="hover:text-primary transition-colors">
            {course.title}
          </Link>
        </h3>

        <p className="text-gray-600 text-sm line-clamp-3 mb-3">{course.description}</p>

        <div className="flex flex-wrap gap-1 mb-3">
          {course.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
          {course.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{course.tags.length - 3} more
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>{course.students.toLocaleString()}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{course.duration}</span>
          </div>
        </div>

        <div className="space-y-2">
          {isEnrolled ? (
            <Button className="w-full" asChild>
              <Link href={`/courses/${course.id}`}>Continue Learning</Link>
            </Button>
          ) : (
            <Button className="w-full" onClick={handleEnroll} disabled={isEnrolling}>
              {isEnrolling ? (
                <>
                  <Mail className="mr-2 h-4 w-4 animate-pulse" />
                  Sending Details...
                </>
              ) : (
                "Get Course"
              )}
            </Button>
          )}
          <Button variant="outline" className="w-full bg-transparent" asChild>
            <Link href={`/courses/${course.id}`}>View Details</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
