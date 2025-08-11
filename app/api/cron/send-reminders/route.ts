import { NextRequest, NextResponse } from "next/server";
import dbConnect from "../../db";
import Reminder from "../../models/Reminder";
import User from "../../models/User";
import { sendReminderEmail } from "../../utils/email";

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    // Get current time in HH:MM format
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, "0")}:${now
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;

    // Find all active reminders for the current time
    const activeReminders = await Reminder.find({
      isActive: true,
      scheduleTime: currentTime,
    });

    if (activeReminders.length === 0) {
      return NextResponse.json({
        message: "No reminders to send at this time",
        currentTime,
        activeReminders: [],
      });
    }

    const sentEmails = [];
    const failedEmails = [];

    // Send emails to each user with active reminders
    for (const reminder of activeReminders) {
      try {
        // Get user details
        const user = await User.findById(reminder.userId);

        if (!user) {
          console.error(`User not found for reminder: ${reminder.userId}`);
          failedEmails.push({
            userId: reminder.userId,
            error: "User not found",
          });
          continue;
        }

        // Send reminder email
        await sendReminderEmail(user.email, user.name);

        sentEmails.push({
          userId: reminder.userId,
          userEmail: user.email,
          userName: user.name,
        });

        console.log(`Reminder sent to ${user.email} at ${currentTime}`);
      } catch (error) {
        console.error(
          `Failed to send reminder to user ${reminder.userId}:`,
          error
        );
        failedEmails.push({
          userId: reminder.userId,
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    }

    return NextResponse.json({
      message: "Reminder processing completed",
      currentTime,
      totalReminders: activeReminders.length,
      sentEmails,
      failedEmails,
    });
  } catch (error) {
    console.error("Cron job error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// GET endpoint for testing
export async function GET() {
  try {
    await dbConnect();

    const reminders = await Reminder.find({ isActive: true });

    return NextResponse.json({
      message: "Reminders status",
      totalActiveReminders: reminders.length,
      reminders: reminders.map((r) => ({
        userId: r.userId,
        scheduleTime: r.scheduleTime,
        isActive: r.isActive,
      })),
    });
  } catch (error) {
    console.error("Get reminders error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
