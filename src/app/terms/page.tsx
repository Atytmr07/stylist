import React from 'react';
import NextLink from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
    title: 'Terms of Use (EULA) | The Stylist',
    description: 'Terms of Use and End User License Agreement for The Stylist app.',
};

export default function TermsOfUse() {
    return (
        <main className="min-h-screen bg-[#FDFBF8] text-[#4B3C34] py-20 px-6 lg:px-24 font-body selection:bg-[#C3A05A]/30">
            <div className="max-w-3xl mx-auto">
                <NextLink href="/" className="inline-flex items-center gap-2 text-[#75655A] hover:text-[#C3A05A] transition-colors mb-12 group">
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    <span className="text-sm font-bold tracking-widest uppercase">Back to Home</span>
                </NextLink>

                {/* Header */}
                <header className="mb-16">
                    <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Terms of Use (EULA)</h1>
                    <p className="text-[#75655A] text-sm tracking-widest uppercase font-bold">Last Updated: December 29, 2025</p>
                </header>

                {/* Content */}
                <div className="space-y-12 text-lg leading-relaxed">

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">1. Acceptance of Terms</h2>
                        <p>
                            By downloading or using "The Stylist," you agree to be bound by these Terms of Use and Apple&apos;s Standard End User License Agreement (EULA). If you do not agree, please do not use the App.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">2. Disclaimer: Entertainment Purposes Only</h2>
                        <div className="space-y-6">
                            <div>
                                <strong className="block mb-2 text-[#4B3C34]">AI Advice:</strong>
                                <p>The App uses Artificial Intelligence to provide fashion feedback and style scores. This information is for entertainment and informational purposes only. We do not guarantee that the advice will result in social success or professional advancement.</p>
                            </div>
                            <div>
                                <strong className="block mb-2 text-[#4B3C34]">"Roast" Feature:</strong>
                                <p>The App includes a "Roast" feature designed to provide humorous, critical, and harsh feedback. By using this feature, you acknowledge its satirical nature and waive any claims regarding emotional distress.</p>
                            </div>
                            <div>
                                <strong className="block mb-2 text-[#4B3C34]">Shopping Decisions:</strong>
                                <p>We are not responsible for any clothing purchases or financial decisions you make based on the App&apos;s recommendations.</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">3. Payments, Credits, and Refunds</h2>
                        <div className="space-y-6">
                            <div>
                                <strong className="block mb-2 text-[#4B3C34]">Virtual Currency:</strong>
                                <p>You may purchase "Credits" to perform analyses. These credits have no real-world monetary value and are non-transferable.</p>
                            </div>
                            <div>
                                <strong className="block mb-2 text-[#4B3C34]">Refund Policy:</strong>
                                <p>All purchases are processed directly by Apple. All sales are final. We do not have the ability to issue cash refunds. Refund requests must be directed to Apple Support.</p>
                            </div>
                            <div>
                                <strong className="block mb-2 text-[#4B3C34]">Technical Errors & Credit Restoration:</strong>
                                <p>In the rare event of a technical error (e.g., app crash) where you lose a credit without receiving a result, please contact us at <a href="mailto:help.subflow@gmail.com" className="text-[#C3A05A] hover:underline underline-offset-4">help.subflow@gmail.com</a>. We will verify the error and manually restore your lost credits. We are committed to fair service.</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">4. Subscriptions</h2>
                        <p>
                            If you purchase a subscription, it will automatically renew unless canceled at least 24 hours before the end of the current period. You can manage or cancel your subscription in your Apple ID Account Settings.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">5. User Conduct</h2>
                        <p>
                            You agree not to upload content that is illegal, explicit, or violates the rights of others. We reserve the right to terminate access for users who violate these terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">6. Limitation of Liability</h2>
                        <p>
                            To the maximum extent permitted by law, "The Stylist" shall not be liable for any indirect, incidental, or consequential damages arising from your use of the App. The App is provided "AS IS" without warranties of any kind.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-heading text-2xl font-bold mb-4 text-[#C3A05A]">7. Contact Information</h2>
                        <p>
                            For support, credit issues, or legal inquiries, please contact: <a href="mailto:help.subflow@gmail.com" className="text-[#C3A05A] font-bold hover:underline underline-offset-4">help.subflow@gmail.com</a>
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
