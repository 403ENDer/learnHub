"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Clock, Bell, BellOff } from "lucide-react";

interface StudyTimeSchedulerProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
}

export function StudyTimeScheduler({
  isOpen,
  onClose,
  userId,
}: StudyTimeSchedulerProps) {
  const [scheduleTime, setScheduleTime] = useState("09:00");
  const [isLoading, setIsLoading] = useState(false);
  const [currentReminder, setCurrentReminder] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen && userId) {
      fetchCurrentReminder();
    }
  }, [isOpen, userId]);

  const fetchCurrentReminder = async () => {
    try {
      const response = await fetch(`/api/reminders?userId=${userId}`);
      const data = await response.json();

      if (data.reminder) {
        setCurrentReminder(data.reminder);
        setScheduleTime(data.reminder.scheduleTime);
      }
    } catch (error) {
      console.error("Error fetching reminder:", error);
    }
  };

  const handleSetReminder = async () => {
    setIsLoading(true);

    try {
      const response = await fetch("/api/reminders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          scheduleTime,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setCurrentReminder(data.reminder);
        toast({
          title: "Study reminder set! ⏰",
          description: `You'll receive daily reminders at ${scheduleTime}`,
        });
        onClose();
      } else {
        toast({
          title: "Error setting reminder",
          description: data.error || "Something went wrong",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error setting reminder:", error);
      toast({
        title: "Error setting reminder",
        description: "Please try again later",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeactivateReminder = async () => {
    setIsLoading(true);

    try {
      const response = await fetch(`/api/reminders?userId=${userId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok) {
        setCurrentReminder(null);
        toast({
          title: "Reminder deactivated",
          description: "Daily study reminders have been turned off",
        });
        onClose();
      } else {
        toast({
          title: "Error deactivating reminder",
          description: data.error || "Something went wrong",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error deactivating reminder:", error);
      toast({
        title: "Error deactivating reminder",
        description: "Please try again later",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>Schedule Study Time</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {currentReminder && currentReminder.isActive ? (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Bell className="h-4 w-4 text-green-600" />
                  <span className="font-medium text-green-800">
                    Active Reminder
                  </span>
                </div>
                <p className="text-sm text-green-700">
                  Daily study reminders are set for{" "}
                  {currentReminder.scheduleTime}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="time">Update Reminder Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div className="flex space-x-2">
                  <Button
                    onClick={handleSetReminder}
                    disabled={isLoading}
                    className="flex-1"
                  >
                    {isLoading ? "Updating..." : "Update Time"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleDeactivateReminder}
                    disabled={isLoading}
                  >
                    <BellOff className="mr-2 h-4 w-4" />
                    Turn Off
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Bell className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-blue-800">
                    Set Daily Reminder
                  </span>
                </div>
                <p className="text-sm text-blue-700">
                  Choose a time to receive daily study reminders via email
                </p>
              </div>

              <div>
                <Label htmlFor="time">Study Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  className="mt-1"
                />
              </div>

              <Button
                onClick={handleSetReminder}
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? "Setting..." : "Set Reminder"}
              </Button>
            </div>
          )}

          <div className="text-xs text-gray-600 space-y-1">
            <p>• Reminders are sent daily at your chosen time</p>
            <p>• You can update or deactivate reminders anytime</p>
            <p>• Reminders include links to your enrolled courses</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
