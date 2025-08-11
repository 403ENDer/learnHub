import { NextRequest, NextResponse } from "next/server";
import dbConnect from "../db";
import Reminder from "../models/Reminder";
import { sendReminderEmail } from "../utils/email";

// GET - Get user's reminder
export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    const reminder = await Reminder.findOne({ userId });
    
    return NextResponse.json({ reminder });
  } catch (error) {
    console.error("Get reminder error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST - Create or update reminder
export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    
    const { userId, scheduleTime } = await request.json();

    if (!userId || !scheduleTime) {
      return NextResponse.json(
        { error: "User ID and schedule time are required" },
        { status: 400 }
      );
    }

    // Validate time format
    const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (!timeRegex.test(scheduleTime)) {
      return NextResponse.json(
        { error: "Time must be in HH:MM format (24-hour)" },
        { status: 400 }
      );
    }

    // Upsert reminder (create or update)
    const reminder = await Reminder.findOneAndUpdate(
      { userId },
      { 
        userId, 
        scheduleTime,
        isActive: true 
      },
      { 
        upsert: true, 
        new: true,
        runValidators: true 
      }
    );

    return NextResponse.json(
      { 
        message: "Study reminder set successfully",
        reminder 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Set reminder error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// DELETE - Deactivate reminder
export async function DELETE(request: NextRequest) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    const reminder = await Reminder.findOneAndUpdate(
      { userId },
      { isActive: false },
      { new: true }
    );

    if (!reminder) {
      return NextResponse.json(
        { error: "Reminder not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { 
        message: "Study reminder deactivated",
        reminder 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete reminder error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
} 