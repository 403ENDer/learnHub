"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Award, Download, X } from "lucide-react";
import Image from "next/image";

interface CertificateViewerProps {
  isOpen: boolean;
  onClose: () => void;
  enrolledCourses: string[];
}

export function CertificateViewer({ isOpen, onClose, enrolledCourses }: CertificateViewerProps) {
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(
    null
  );

  // Map course IDs to certificate data
  const allCertificates = [
    {
      courseId: "1",
      id: "web-dev",
      title: "Complete Web Development Bootcamp",
      date: "December 2024",
      image: "/certificate-sample.png",
    },
    {
      courseId: "2",
      id: "data-science",
      title: "Data Science with Python",
      date: "November 2024",
      image: "/certificate-sample.png",
    },
    {
      courseId: "3",
      id: "ui-ux",
      title: "UI/UX Design Masterclass",
      date: "October 2024",
      image: "/certificate-sample.png",
    },
    {
      courseId: "4",
      id: "digital-marketing",
      title: "Digital Marketing Strategy",
      date: "September 2024",
      image: "/certificate-sample.png",
    },
    {
      courseId: "5",
      id: "react-native",
      title: "Mobile App Development with React Native",
      date: "August 2024",
      image: "/certificate-sample.png",
    },
    {
      courseId: "6",
      id: "cloud-computing",
      title: "Cloud Computing with AWS",
      date: "July 2024",
      image: "/certificate-sample.png",
    },
  ];

  // Filter certificates to only show enrolled courses
  const certificates = allCertificates.filter(cert => 
    enrolledCourses.includes(cert.courseId)
  );

  const handleDownload = (certificate: (typeof certificates)[0]) => {
    // In a real implementation, this would download the actual certificate
    const link = document.createElement("a");
    link.href = certificate.image;
    link.download = `${certificate.title
      .replace(/\s+/g, "-")
      .toLowerCase()}-certificate.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Award className="h-5 w-5" />
            <span>Your Certificates</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {certificates.map((certificate) => (
            <div
              key={certificate.id}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg">{certificate.title}</h3>
                  <p className="text-gray-600">Completed: {certificate.date}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDownload(certificate)}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </div>

              <div className="relative h-64 bg-gray-100 rounded-lg overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Award className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Certificate Preview</p>
                    <p className="text-sm text-gray-500">{certificate.title}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {certificates.length === 0 && (
            <div className="text-center py-8">
              <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No certificates yet
              </h3>
              <p className="text-gray-600">
                Complete courses to earn certificates and showcase your skills!
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
