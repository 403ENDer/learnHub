import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "../../db";
import User from "../../models/User";

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const { name, email, password } = await request.json();

    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 409 }
      );
    }

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user with default dashboard values
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      enrolledCourses: [],
      progress: {},
      totalCourses: 0,
      hoursLearned: 0,
      certificates: 0,
      avgProgress: 0,
      recentActivities: [],
    });

    await newUser.save();

    // Remove password from response
    const userResponse = {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      enrolledCourses: newUser.enrolledCourses,
      progress: newUser.progress,
      totalCourses: newUser.totalCourses,
      hoursLearned: newUser.hoursLearned,
      certificates: newUser.certificates,
      avgProgress: newUser.avgProgress,
      recentActivities: newUser.recentActivities,
    };

    return NextResponse.json(
      {
        message: "User created successfully",
        user: userResponse,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
