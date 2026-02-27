import React from 'react';
import NextLink from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
    title: 'Privacy Policy | The Stylist',
    description: 'Privacy Policy for The Stylist app. Learn how we protect your personal data and photos.',
};

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen bg-[#FDFBF8] text-[#4B3C34] py-20 px-6 lg:px-24 font-body selection:bg-[#C3A05A]/30">
            <div className="max-w-3xl mx-auto">
                <NextLink href="/" className="inline-flex items-center gap-2 text-[#75655A] hover:text-[#C3A05A] transition-colors mb-12 group">
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    <span className="text-sm font-bold tracking-widest uppercase">Back to Home</span>
                </NextLink>

                {/* Header */}
                <header className="mb-16">
                    <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
                    <p className="text-[#75655A] text-sm tracking-widest uppercase font-bold">Last Updated: December 29, 2025</p>
                </header>

                {/* Content */}
                <div className="space-y-12 text-lg leading-relaxed">

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">1. Introduction</h2>
                        <p>
                            Welcome to "The Stylist" ("we," "our," or "us"). We respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you use our mobile application.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">2. Information We Collect</h2>
                        <div className="space-y-6">
                            <div>
                                <strong className="block mb-2 text-[#4B3C34]">Images (Transiently Processed):</strong>
                                <p>We collect images you upload (e.g., photos of outfits, clothing labels) solely for the purpose of performing AI analysis.</p>
                            </div>
                            <div>
                                <strong className="block mb-2 text-[#4B3C34]">Usage Data:</strong>
                                <p>We may collect anonymous data regarding app performance, crash reports, and feature usage to improve stability.</p>
                            </div>
                            <div>
                                <strong className="block mb-2 text-[#4B3C34]">Purchase History:</strong>
                                <p>We track purchase status through third-party providers (RevenueCat and Apple) to manage your credits and subscriptions. We do not have access to your credit card details or billing address.</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">3. How We Use Your Information</h2>
                        <ul className="list-disc pl-6 space-y-2 text-[#4B3C34]">
                            <li><strong className="font-bold">To Provide Services:</strong> To analyze your style, rate your outfits, and detect fabric quality using Artificial Intelligence.</li>
                            <li><strong className="font-bold">To Improve the App:</strong> To fix bugs and ensure the app runs smoothly.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">4. ZERO RETENTION POLICY (Data Safety)</h2>
                        <p className="mb-6">We understand the sensitivity of personal photos. To ensure your safety:</p>
                        <div className="space-y-6">
                            <div>
                                <strong className="block mb-2 text-[#4B3C34]">No Storage:</strong>
                                <p>We <strong className="text-red-900 font-bold">DO NOT</strong> store your personal photos on our servers. Images are sent to our AI processor, analyzed, and immediately discarded.</p>
                            </div>
                            <div>
                                <strong className="block mb-2 text-[#4B3C34]">No Training:</strong>
                                <p>We <strong className="text-red-900 font-bold">DO NOT</strong> use your face or body images to train public AI models.</p>
                            </div>
                            <div>
                                <strong className="block mb-2 text-[#4B3C34]">No Selling:</strong>
                                <p>We <strong className="text-red-900 font-bold">DO NOT</strong> sell, trade, or rent your personal data to third parties.</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">5. Third-Party Services</h2>
                        <p className="mb-6">We use trusted third-party services to operate the app. These services have their own privacy policies:</p>
                        <ul className="list-disc pl-6 space-y-2 text-[#4B3C34]">
                            <li><strong className="font-bold">OpenAI API:</strong> Used for image analysis and text generation.</li>
                            <li><strong className="font-bold">RevenueCat:</strong> Used for managing in-app purchases and subscriptions.</li>
                            <li><strong className="font-bold">Google Firebase / Crashlytics:</strong> Used for anonymous crash reporting.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">6. User Rights</h2>
                        <p>
                            Since we do not require account registration and do not store your photos, you do not need to request data deletion. Deleting the application from your device effectively removes all locally stored data.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">7. Contact Us</h2>
                        <p>
                            If you have any questions about this Privacy Policy, please contact us at: <a href="mailto:help.subflow@gmail.com" className="text-[#C3A05A] font-bold hover:underline underline-offset-4">help.subflow@gmail.com</a>
                        </p>
                    </section>

                </div>

                {/* Simple Footer for Legal Page */}
                <div className="mt-24 pt-8 border-t border-[#E8E2D9] text-center text-sm text-[#75655A]">
                    &copy; {new Date().getFullYear()} The Stylist App. All rights reserved.
                </div>
            </div>
        </main>
    );
}
