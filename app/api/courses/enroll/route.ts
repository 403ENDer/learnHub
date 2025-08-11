import { NextRequest, NextResponse } from "next/server";
import dbConnect from "../../db";
import User from "../../models/User";
import { sendEnrollmentEmail } from "../../utils/email";
import { mockCourses } from "@/lib/mock-data";

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const { userId, courseId } = await request.json();

    // Validate input
    if (!userId || !courseId) {
      return NextResponse.json(
        { error: "User ID and course ID are required" },
        { status: 400 }
      );
    }

    // Find user
    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Check if course exists in mock data
    const course = mockCourses.find((c: any) => c.id === courseId);
    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Check if user is already enrolled
    if (user.enrolledCourses.includes(courseId)) {
      return NextResponse.json(
        { error: "User is already enrolled in this course" },
        { status: 409 }
      );
    }

    // Add course to enrolled courses
    user.enrolledCourses.push(courseId);

    // Initialize progress for the course
    user.progress.set(courseId, 0);

    // Calculate hours learned (using course duration)
    const durationInWeeks = parseInt(course.duration.split(" ")[0]);
    const hoursPerWeek = 5; // Assuming 5 hours per week
    const totalHours = durationInWeeks * hoursPerWeek;

    // Update hours learned (take the maximum of current hours or new course hours)
    user.hoursLearned = Math.max(user.hoursLearned, totalHours);

    // Add recent activity
    user.recentActivities.push({
      action: "enrolled",
      courseId: courseId,
      courseName: course.title,
      timestamp: new Date(),
    });

    // Keep only the 3 most recent activities
    if (user.recentActivities.length > 3) {
      user.recentActivities = user.recentActivities.slice(-3);
    }

    await user.save();

    // Send enrollment email
    try {
      await sendEnrollmentEmail(user.email, user.name, course.title);
    } catch (emailError) {
      console.error("Failed to send enrollment email:", emailError);
      // Don't fail the enrollment if email fails
    }

    // Prepare response
    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      enrolledCourses: user.enrolledCourses,
      progress: Object.fromEntries(user.progress),
      totalCourses: user.totalCourses,
      hoursLearned: user.hoursLearned,
      certificates: user.certificates,
      avgProgress: user.avgProgress,
      recentActivities: user.recentActivities,
    };

    return NextResponse.json(
      {
        message: "Successfully enrolled in course",
        user: userResponse,
        course: {
          id: course.id,
          title: course.title,
          duration: course.duration,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Enrollment error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
