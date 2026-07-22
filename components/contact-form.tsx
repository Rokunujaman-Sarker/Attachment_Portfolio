"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const resData = await response.json();
        throw new Error(resData.error || "Failed to send message.");
      }

      setIsSubmitted(true);
    } catch (err: any) {
      setError(err.message || "An error occurred while sending your message.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col space-y-4">
      <h3 className="text-xl font-semibold">Send a message</h3>
      <p className="text-sm text-muted-foreground">Feel free to reach out using the form below.</p>
      
      {isSubmitted ? (
        <div className="p-4 rounded-md bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300 border border-green-200 dark:border-green-800 mt-4 flex flex-col space-y-3">
          <div>
            <p className="text-sm font-medium">Message sent successfully!</p>
            <p className="text-xs mt-1 opacity-90">Thank you for reaching out. I will get back to you soon.</p>
          </div>
          <Button variant="outline" className="w-full sm:w-auto self-start" onClick={() => setIsSubmitted(false)}>
            Send another message
          </Button>
        </div>
      ) : (
        <form className="flex flex-col space-y-4 mt-4" onSubmit={handleSubmit}>
          {error && (
            <div className="p-3 rounded-md bg-red-50 text-red-800 border border-red-200 text-sm">
              {error}
            </div>
          )}
          <div className="flex flex-col space-y-2">
            <label htmlFor="name" className="text-sm font-medium leading-none">Name</label>
            <input 
              type="text" 
              id="name" 
              name="name"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
              placeholder="Your Name" 
              required
              disabled={isSubmitting}
            />
          </div>
          <div className="flex flex-col space-y-2">
            <label htmlFor="email" className="text-sm font-medium leading-none">Email</label>
            <input 
              type="email" 
              id="email"
              name="email"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
              placeholder="your.email@example.com" 
              required
              disabled={isSubmitting}
            />
          </div>
          <div className="flex flex-col space-y-2">
            <label htmlFor="subject" className="text-sm font-medium leading-none">Subject</label>
            <input 
              type="text" 
              id="subject" 
              name="subject"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
              placeholder="What is this regarding?" 
              required
              disabled={isSubmitting}
            />
          </div>
          <div className="flex flex-col space-y-2">
            <label htmlFor="message" className="text-sm font-medium leading-none">Message</label>
            <textarea 
              id="message" 
              name="message"
              className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
              placeholder="Your message..." 
              required
              disabled={isSubmitting}
            />
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </form>
      )}
    </div>
  );
}
