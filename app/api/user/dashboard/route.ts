import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../db';
import User from '../../models/User';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Find user
    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Get recent activities (last 3)
    const recentActivities = user.recentActivities
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 3);

    // Prepare dashboard data
    const dashboardData = {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      statistics: {
        totalCourses: user.totalCourses,
        hoursLearned: user.hoursLearned,
        certificates: user.certificates,
        avgProgress: user.avgProgress,
      },
      enrolledCourses: user.enrolledCourses,
      progress: Object.fromEntries(user.progress),
      recentActivities: recentActivities.map(activity => ({
        action: activity.action,
        courseId: activity.courseId,
        courseName: activity.courseName,
        timestamp: activity.timestamp,
        timeAgo: getTimeAgo(activity.timestamp),
      })),
    };

    return NextResponse.json(dashboardData, { status: 200 });

  } catch (error) {
    console.error('Dashboard error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Helper function to get time ago
function getTimeAgo(timestamp: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - new Date(timestamp).getTime()) / 1000);

  if (diffInSeconds < 60) {
    return `${diffInSeconds} seconds ago`;
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  }
} 