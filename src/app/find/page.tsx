"use client";

import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/Card";
import { Phone, MapPin } from "lucide-react";

export default function FindDonorsPage() {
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

    // Dummy data
    const donors = [
        { id: 1, name: "Rahim Uddin", group: "A+", district: "Dhaka", lastDonation: "3 months ago" },
        { id: 2, name: "Karim Hasan", group: "A+", district: "Dhaka", lastDonation: "1 month ago" },
        { id: 3, name: "Sumaiya Akter", group: "O-", district: "Chittagong", lastDonation: "Available" },
        { id: 4, name: "Jamil Ahmed", group: "B+", district: "Sylhet", lastDonation: "Available" },
        { id: 5, name: "Nusrat Jahan", group: "AB+", district: "Dhaka", lastDonation: "2 weeks ago" },
    ];

    return (
        <div className="container mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">Find Blood Donors</h1>

            {/* Search Filter */}
            <div className="bg-white p-6 rounded-lg shadow-sm mb-10 border">
                <form className="grid grid-cols-1 md:grid-cols-3 gap-4 item-end">
                    <Select label="Blood Group" options={bloodGroups} />
                    <Select label="District" options={locations} />
                    <div className="flex items-end">
                        <Button className="w-full bg-brand-red hover:bg-brand-darkRed">Search</Button>
                    </div>
                </form>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {donors.map((donor) => (
                    <Card key={donor.id} className="hover:shadow-md transition-shadow contact-card">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <CardTitle className="text-lg">{donor.name}</CardTitle>
                                <span className="bg-red-50 text-brand-red px-2 py-1 rounded text-sm font-bold border border-red-100">
                                    {donor.group}
                                </span>
                            </div>
                        </CardHeader>
                        <CardContent className="text-sm text-gray-600 space-y-2">
                            <div className="flex items-center">
                                <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                                {donor.district}
                            </div>
                            <div>
                                Status: <span className={donor.lastDonation === "Available" ? "text-green-600 font-medium" : "text-gray-500"}>{donor.lastDonation}</span>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline" className="w-full">
                                <Phone className="h-4 w-4 mr-2" /> Call Donor
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
