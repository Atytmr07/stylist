"use client";

import React from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Button } from '@/components/ui/Button';

export function ContactSection() {
    return (
        <section className="py-24 px-6 lg:px-24 relative">
            <div className="max-w-4xl mx-auto w-full">
                <SectionLabel
                    title="Get in Touch"
                    subtitle="Have a question or feedback? We'd love to hear from you."
                    centered
                />

                <form
                    className="mt-12 max-w-xl mx-auto space-y-6"
                    onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const name = formData.get('name') as string;
                        const message = formData.get('message') as string;
                        const subject = `Hello The Stylist Team - from ${name}`;
                        window.location.href = `mailto:hello@thestylist.app?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
                    }}
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                            <input
                                id="name"
                                name="name"
                                required
                                className="w-full h-12 px-4 rounded-xl bg-background border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                                placeholder="James Bond"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="w-full h-12 px-4 rounded-xl bg-background border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                                placeholder="james@example.com"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows={5}
                            required
                            className="w-full py-3 px-4 rounded-xl bg-background border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors resize-none"
                            placeholder="How can we help..."
                        />
                    </div>
                    <Button type="submit" size="lg" className="w-full rounded-xl">
                        Send Message
                    </Button>
                </form>
            </div>
        </section>
    );
}
