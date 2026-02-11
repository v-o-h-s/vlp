"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const lmsFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  lmsName: z.string().min(2, "Please specify the LMS name"),
  institution: z.string().min(2, "Please enter your institution name"),
  message: z.string().optional(),
});

type LMSFormValues = z.infer<typeof lmsFormSchema>;

interface LMSRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LMSRequestModal({ isOpen, onClose }: LMSRequestModalProps) {
  const form = useForm<LMSFormValues>({
    resolver: zodResolver(lmsFormSchema),
    defaultValues: {
      name: "",
      email: "",
      lmsName: "",
      institution: "",
      message: "",
    },
  });

  const onSubmit = async (data: LMSFormValues) => {
    // Handle submit later as requested
    console.log("Form submitted:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    form.reset();
    onClose();
    alert("Request submitted successfully!");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg rounded-3xl p-8 border-none shadow-2xl">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-2xl font-bold text-gray-900">
            Request LMS Integration
          </DialogTitle>
          <DialogDescription className="text-gray-500">
            Fill out the form below to request a new LMS integration for Vollio.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold text-gray-700">
                    Full Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="John Doe"
                      className="rounded-xl border-gray-200 focus:border-indigo-500 outline-none transition-all px-4 py-2.5 h-auto"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold text-gray-700">
                      Work Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="john@university.edu"
                        className="rounded-xl border-gray-200 focus:border-indigo-500 outline-none transition-all px-4 py-2.5 h-auto"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-xs font-medium" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="institution"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold text-gray-700">
                      Institution
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Stanford University"
                        className="rounded-xl border-gray-200 focus:border-indigo-500 outline-none transition-all px-4 py-2.5 h-auto"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-xs font-medium" />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="lmsName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold text-gray-700">
                    Which LMS do you use?
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. Canvas, Brightspace, Sakai"
                      className="rounded-xl border-gray-200 focus:border-indigo-500 outline-none transition-all px-4 py-2.5 h-auto"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold text-gray-700">
                    Additional Notes (Optional)
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Anything else you'd like to tell us?"
                      className="rounded-xl border-gray-200 focus:border-indigo-500 outline-none transition-all resize-none px-4 py-2.5"
                      rows={3}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs font-medium" />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="w-full bg-primary hover:bg-primary/90 text-white py-6 rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 transition-all active:scale-[0.98] mt-4"
            >
              {form.formState.isSubmitting ? "Submitting..." : "Send Request"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
