"use client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { QrCode } from "lucide-react";
import Image from "next/image";

type QrCodeModalProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export function QrCodeModal({ isOpen, onOpenChange }: QrCodeModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>QR Code Attendance</DialogTitle>
          <DialogDescription>
            Scan this QR code with your device to mark your attendance.
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center justify-center p-4">
          <div className="relative h-64 w-64 rounded-lg border-4 border-primary p-4 shadow-lg">
            <Image
              src="https://picsum.photos/256/256"
              alt="QR Code"
              data-ai-hint="qr code"
              width={256}
              height={256}
              className="rounded-md"
            />
             <div className="absolute inset-0 flex items-center justify-center bg-background/80">
              <div className="flex flex-col items-center gap-2 text-center">
                <QrCode className="h-10 w-10 text-primary"/>
                <p className="font-semibold text-primary">Sample QR Code</p>
                <p className="text-xs text-muted-foreground">This is a placeholder image.</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
