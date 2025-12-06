"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { useState } from "react";

export default function RequestPage() {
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
        await new Promise((resolve) => setTimeout(resolve, 2000));
        alert("Request posted successfully!");
        setLoading(false);
    };

    return (
        <div className="container mx-auto px-4 py-10 max-w-2xl">
            <Card className="border-red-100 shadow-md">
                <CardHeader className="bg-red-50 rounded-t-lg">
                    <CardTitle className="text-2xl text-red-700">Request Blood</CardTitle>
                    <CardDescription className="text-red-600/80">
                        Post a blood request. Connect with donors instantly.
                    </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                            <Input label="Patient Name" placeholder="Patient Name" required />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Select label="Blood Group Needed" options={bloodGroups} required />
                                <Input label="Units Required" type="number" min="1" required />
                            </div>
                            <Input label="Hospital Name & Address" placeholder="e.g. Dhaka Medical College, Ward 5" required />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Select label="District" options={locations} required />
                                <Input label="Contact Number" placeholder="017..." required />
                            </div>
                            <div className="flex items-center space-x-2 mt-2">
                                <input type="checkbox" id="emergency" className="h-4 w-4 text-brand-red focus:ring-brand-red border-gray-300 rounded" />
                                <label htmlFor="emergency" className="text-sm font-medium text-red-600">
                                    Critical / Emergency Request
                                </label>
                            </div>
                        </div>

                        <Button type="submit" variant="danger" className="w-full" isLoading={loading}>
                            Post Request
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
