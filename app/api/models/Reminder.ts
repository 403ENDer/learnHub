import mongoose from "mongoose";

export interface IReminder extends mongoose.Document {
  userId: string;
  scheduleTime: string; // Format: "HH:MM" (24-hour)
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const reminderSchema = new mongoose.Schema<IReminder>(
  {
    userId: {
      type: String,
      required: true,
      ref: "User",
    },
    scheduleTime: {
      type: String,
      required: true,
      validate: {
        validator: function(v: string) {
          // Validate time format HH:MM
          return /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
        },
        message: "Time must be in HH:MM format (24-hour)"
      }
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Ensure one reminder per user
reminderSchema.index({ userId: 1 }, { unique: true });

export default mongoose.models.Reminder ||
  mongoose.model<IReminder>("Reminder", reminderSchema); 