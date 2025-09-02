"use client";

import { markAttendanceWithFacialRecognition } from "@/ai/flows/facial-recognition-attendance";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Camera, CameraOff, CheckCircle, Loader2, MapPin, RefreshCw, XCircle } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

type FacialRecognitionModalProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

type SubmissionStatus = "idle" | "success" | "error";

const defaultSettings = {
  latitude: 37.7749,
  longitude: -122.4194,
  radius: 100,
};

export function FacialRecognitionModal({ isOpen, onOpenChange }: FacialRecognitionModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus>("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [geoFenceSettings, setGeoFenceSettings] = useState(defaultSettings);

  useEffect(() => {
    if (isOpen && typeof window !== 'undefined') {
        const savedSettings = localStorage.getItem("geoFenceSettings");
        if (savedSettings) {
            try {
                setGeoFenceSettings(JSON.parse(savedSettings));
            } catch (e) {
                console.error("Failed to parse geoFenceSettings from localStorage", e);
                setGeoFenceSettings(defaultSettings);
            }
        } else {
            setGeoFenceSettings(defaultSettings);
        }
    }
  }, [isOpen]);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({video: true});
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
      }
    };

    if (isOpen) {
      resetState();
      getCameraPermission();
      getLocation();
    } else {
      stopCamera();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    return () => stopCamera();
  }, [isOpen]);

  const resetState = () => {
    setImageDataUrl(null);
    setLocation(null);
    setIsSubmitting(false);
    setSubmissionStatus("idle");
    setSubmissionMessage("");
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      () => {
        toast({
          variant: "destructive",
          title: "Location Error",
          description: "Could not get your location. Please enable location services.",
        });
      }
    );
  };

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d");
      context?.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg");
      setImageDataUrl(dataUrl);
    }
  };

  const handleSubmit = async () => {
    if (!imageDataUrl || !location) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Photo or location is missing. Please capture a photo and allow location access.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus("idle");
    try {
      const result = await markAttendanceWithFacialRecognition({
        photoDataUri: imageDataUrl,
        latitude: location.latitude,
        longitude: location.longitude,
        geoFenceLatitude: geoFenceSettings.latitude,
        geoFenceLongitude: geoFenceSettings.longitude,
        geoFenceRadius: geoFenceSettings.radius,
      });

      if (result.attendanceMarked) {
        setSubmissionStatus("success");
      } else {
        setSubmissionStatus("error");
      }
      setSubmissionMessage(result.message);
    } catch (error) {
      setSubmissionStatus("error");
      setSubmissionMessage("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderContent = () => {
    if (submissionStatus !== "idle") {
      return (
        <div className="flex flex-col items-center justify-center text-center gap-4 h-80">
          {submissionStatus === 'success' ? (
            <CheckCircle className="h-16 w-16 text-green-500" />
          ) : (
            <XCircle className="h-16 w-16 text-destructive" />
          )}
          <h3 className="text-xl font-semibold">{submissionStatus === 'success' ? "Success!" : "Failed!"}</h3>
          <p className="text-muted-foreground">{submissionMessage}</p>
          <Button onClick={resetState}><RefreshCw /> Try Again</Button>
        </div>
      );
    }

    return (
      <>
        <div className="relative aspect-video w-full overflow-hidden rounded-md bg-muted">
          {imageDataUrl ? (
            <Image src={imageDataUrl} alt="Captured" layout="fill" objectFit="cover" />
          ) : (
            <>
              <video ref={videoRef} autoPlay playsInline muted className="h-full w-full object-cover" />
              { !hasCameraPermission &&
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 p-4 text-center text-white">
                  <CameraOff className="h-8 w-8 mb-2" />
                  <p>Camera access denied. Please enable camera permissions in your browser settings.</p>
                </div>
              }
            </>
          )}
        </div>
        {!hasCameraPermission && (
          <Alert variant="destructive">
            <AlertTitle>Camera Access Required</AlertTitle>
            <AlertDescription>
              Please allow camera access to use this feature.
            </AlertDescription>
          </Alert>
        )}
        <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          {location ? `Location acquired: ${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}` : "Acquiring location..."}
        </p>
        <DialogFooter className="pt-4">
          {imageDataUrl ? (
            <>
              <Button variant="outline" onClick={() => setImageDataUrl(null)}>Retake Photo</Button>
              <Button onClick={handleSubmit} disabled={isSubmitting || !location}>
                {isSubmitting ? <Loader2 className="animate-spin" /> : "Submit Attendance"}
              </Button>
            </>
          ) : (
            <Button onClick={handleCapture} disabled={!hasCameraPermission} className="w-full">
              <Camera className="mr-2" /> Capture Photo
            </Button>
          )}
        </DialogFooter>
      </>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Facial Recognition Attendance</DialogTitle>
          <DialogDescription>
            Center your face in the frame and capture a photo to mark your attendance.
          </DialogDescription>
        </DialogHeader>
        {renderContent()}
        <canvas ref={canvasRef} className="hidden" />
      </DialogContent>
    </Dialog>
  );
}
