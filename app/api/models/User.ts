import mongoose from "mongoose";

export interface IUser extends mongoose.Document {
  name: string;
  email: string;
  password: string;
  enrolledCourses: string[];
  progress: Record<string, number>;
  totalCourses: number;
  hoursLearned: number;
  certificates: number;
  avgProgress: number;
  recentActivities: Array<{
    action: string;
    courseId?: string;
    courseName?: string;
    timestamp: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    enrolledCourses: [
      {
        type: String,
        default: [],
      },
    ],
    progress: {
      type: Map,
      of: Number,
      default: {},
    },
    totalCourses: {
      type: Number,
      default: 0,
    },
    hoursLearned: {
      type: Number,
      default: 0,
    },
    certificates: {
      type: Number,
      default: 0,
    },
    avgProgress: {
      type: Number,
      default: 0,
    },
    recentActivities: [
      {
        action: {
          type: String,
          required: true,
        },
        courseId: String,
        courseName: String,
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Pre-save middleware to update dashboard statistics
userSchema.pre("save", function (next) {
  // Update total courses
  this.totalCourses = this.enrolledCourses.length;

  // Calculate average progress
  if (this.enrolledCourses.length > 0) {
    const totalProgress = Object.values(this.progress).reduce(
      (sum, progress) => sum + progress,
      0
    );
    this.avgProgress = Math.round(totalProgress / this.enrolledCourses.length);
  } else {
    this.avgProgress = 0;
  }

  next();
});

export default mongoose.models.User ||
  mongoose.model<IUser>("User", userSchema);
