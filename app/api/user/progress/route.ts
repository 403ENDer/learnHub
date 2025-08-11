import { NextRequest, NextResponse } from "next/server";
import dbConnect from "../../db";
import User from "../../models/User";
import { mockCourses } from "../../../../lib/mock-data";

export async function PUT(request: NextRequest) {
  try {
    await dbConnect();

    const { userId, courseId, progress } = await request.json();

    // Validate input
    if (!userId || !courseId || progress === undefined) {
      return NextResponse.json(
        { error: "User ID, course ID, and progress are required" },
        { status: 400 }
      );
    }

    // Validate progress value
    if (progress < 0 || progress > 100) {
      return NextResponse.json(
        { error: "Progress must be between 0 and 100" },
        { status: 400 }
      );
    }

    // Find user
    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Check if user is enrolled in the course
    if (!user.enrolledCourses.includes(courseId)) {
      return NextResponse.json(
        { error: "User is not enrolled in this course" },
        { status: 404 }
      );
    }

    // Find course for activity logging
    const course = mockCourses.find((c) => c.id === courseId);

    // Update progress
    user.progress.set(courseId, progress);

    // Add recent activity
    user.recentActivities.push({
      action: "progress_updated",
      courseId: courseId,
      courseName: course?.title || "Unknown Course",
      timestamp: new Date(),
    });

    // Keep only the 3 most recent activities
    if (user.recentActivities.length > 3) {
      user.recentActivities = user.recentActivities.slice(-3);
    }

    // Check if course is completed (progress = 100)
    if (progress === 100) {
      user.certificates += 1;
      user.recentActivities.push({
        action: "course_completed",
        courseId: courseId,
        courseName: course?.title || "Unknown Course",
        timestamp: new Date(),
      });
    }

    await user.save();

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
        message: "Progress updated successfully",
        user: userResponse,
        courseProgress: {
          courseId,
          progress,
          completed: progress === 100,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Progress update error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
