// API utility functions for LearnHub

export const enrollInCourse = async (userId: string, courseId: string) => {
  try {
    const response = await fetch("/api/courses/enroll", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId, courseId }),
    });

    if (response.ok) {
      const data = await response.json();
      return { success: true, data };
    } else {
      const error = await response.json();
      return { success: false, error: error.error };
    }
  } catch (error) {
    console.error("Enrollment error:", error);
    return { success: false, error: "Network error" };
  }
};

export const updateProgress = async (
  userId: string,
  courseId: string,
  progress: number
) => {
  try {
    const response = await fetch("/api/user/progress", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId, courseId, progress }),
    });

    if (response.ok) {
      const data = await response.json();
      return { success: true, data };
    } else {
      const error = await response.json();
      return { success: false, error: error.error };
    }
  } catch (error) {
    console.error("Progress update error:", error);
    return { success: false, error: "Network error" };
  }
};

export const getDashboardData = async (userId: string) => {
  try {
    const response = await fetch(`/api/user/dashboard?userId=${userId}`);

    if (response.ok) {
      const data = await response.json();
      return { success: true, data };
    } else {
      const error = await response.json();
      return { success: false, error: error.error };
    }
  } catch (error) {
    console.error("Dashboard fetch error:", error);
    return { success: false, error: "Network error" };
  }
};
