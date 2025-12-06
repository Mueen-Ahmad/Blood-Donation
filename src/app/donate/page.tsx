"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { useState } from "react";

export default function DonatePage() {
    const [loading, setLoading] = useState(false);

    const bloodGroups = [
        { label: "A+", value: "A+" },
        { label: "A-", value: "A-" },
        { label: "B+", value: "B+" },
        { label: "B-", value: "B-" },
        { label: "AB+", value: "AB+" },
        { label: "AB-", value: "AB-" },
        { label: "O+", value: "O+" },
        { label: "O-", value: "O-" },
    ];

    const locations = [
        { label: "Dhaka", value: "Dhaka" },
        { label: "Chittagong", value: "Chittagong" },
        { label: "Sylhet", value: "Sylhet" },
        { label: "Khulna", value: "Khulna" },
        { label: "Rajshahi", value: "Rajshahi" },
        { label: "Barisal", value: "Barisal" },
        { label: "Rangpur", value: "Rangpur" },
        { label: "Mymensingh", value: "Mymensingh" },
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // TODO: Integrate with Google Sheets API
        await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulating API call
        alert("Thank you for registering as a donor!");
        setLoading(false);
    };

    return (
        <div className="container mx-auto px-4 py-10 max-w-2xl">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl text-brand-red">Be a Hero, Donate Blood</CardTitle>
                    <CardDescription>
                        Register as a blood donor and help save lives in your area.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                            <Input label="Full Name" placeholder="Your Name" required />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Select label="Blood Group" options={bloodGroups} required />
                                <Input label="Phone Number" placeholder="017..." required />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Select label="District" options={locations} required />
                                <Input label="Age" type="number" min="18" max="65" required />
                            </div>
                            <Input label="Last Donation Date (Optional)" type="date" />
                        </div>

                        <Button type="submit" className="w-full bg-brand-red hover:bg-brand-darkRed" isLoading={loading}>
                            Register as Donor
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
