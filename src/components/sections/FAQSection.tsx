"use client";

import React from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Accordion } from '@/components/ui/Accordion';

const faqItems = [
    {
        question: "What does The Stylist do?",
        answer: "AI analyzes your outfits and gives honest style feedback with a detailed score out of 10, considering color theory, fit, and occasion."
    },
    {
        question: "Is it free?",
        answer: "You get a free analysis to start. Our Elite Membership unlocks unlimited analyses, the Smart Wardrobe, and all premium features."
    },
    {
        question: "How does the Shopping Inspector work?",
        answer: "Simply scan fabric tags with your camera to instantly check material quality, durability, and care requirements before you make a purchase."
    },
    {
        question: "What languages are supported?",
        answer: "Currently, we fully support English and Turkish."
    },
    {
        question: "Can I cancel anytime?",
        answer: "Yes, you can cancel your Elite Membership from your App Store settings at any time with no questions asked."
    },
    {
        question: "Is my data safe?",
        answer: "We don't store your photos on our servers. All analysis happens securely via AI, and your wardrobe stays private."
    }
];

export function FAQSection() {
    return (
        <section className="py-24 px-6 lg:px-24 relative max-w-5xl mx-auto w-full">
            <SectionLabel
                title="Frequently Asked Questions"
                subtitle="Everything you need to know about the product and billing."
                centered
            />
            <div className="mt-12">
                <Accordion items={faqItems} />
            </div>
        </section>
    );
}
