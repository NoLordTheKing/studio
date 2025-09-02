"use client";

import { useState, useEffect } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { UserNav } from "@/components/user-nav";
import { Save } from "lucide-react";

const settingsSchema = z.object({
  latitude: z.coerce.number().min(-90).max(90),
  longitude: z.coerce.number().min(-180).max(180),
  radius: z.coerce.number().min(1, { message: "Radius must be at least 1 meter." }),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

const defaultSettings: SettingsFormValues = {
  latitude: 37.7749,
  longitude: -122.4194,
  radius: 100,
};

const getSettingsFromLocalStorage = (): SettingsFormValues => {
    if (typeof window === 'undefined') {
        return defaultSettings;
    }
    const savedSettings = localStorage.getItem("geoFenceSettings");
    if (savedSettings) {
        try {
            return JSON.parse(savedSettings);
        } catch (e) {
            return defaultSettings;
        }
    }
    return defaultSettings;
};

export default function SettingsPage() {
  const { toast } = useToast();
  const [settings, setSettings] = useState(getSettingsFromLocalStorage);

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: settings,
  });

  useEffect(() => {
    const savedSettings = getSettingsFromLocalStorage();
    setSettings(savedSettings);
    form.reset(savedSettings);
  }, [form]);

  const onSubmit = (values: SettingsFormValues) => {
    localStorage.setItem("geoFenceSettings", JSON.stringify(values));
    setSettings(values); 
    toast({
      title: "Settings Saved",
      description: "Your geo-fence settings have been updated successfully.",
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
       <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur-sm px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
        <div className="flex-1">
          <h1 className="text-2xl font-semibold">Settings</h1>
          <p className="text-sm text-muted-foreground">Configure application settings.</p>
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <UserNav />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <div className="mx-auto w-full max-w-2xl">
           <Card>
            <CardHeader>
              <CardTitle>Geo-Fence Configuration</CardTitle>
              <CardDescription>
                Set the center and radius for the attendance geo-fence. Students must be within this area to be marked present.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="latitude"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Latitude</FormLabel>
                          <FormControl>
                            <Input type="number" step="any" placeholder="e.g. 37.7749" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="longitude"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Longitude</FormLabel>
                          <FormControl>
                            <Input type="number" step="any" placeholder="e.g. -122.4194" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="radius"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Radius (in meters)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g. 100" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end">
                    <Button type="submit">
                      <Save className="mr-2" />
                      Save Settings
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
