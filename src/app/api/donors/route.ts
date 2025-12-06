import { NextResponse } from "next/server";
import { addDonorToSheet, getDonorsFromSheet, type Donor } from "@/lib/googleSheets";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, bloodGroup, phone, district, lastDonation } = body;

        const newDonor: Donor = {
            id: crypto.randomUUID(),
            name,
            bloodGroup,
            phone,
            district,
            lastDonation: lastDonation || "Available",
            createdAt: new Date().toISOString(),
        };

        await addDonorToSheet(newDonor);

        return NextResponse.json({ success: true, message: "Donor registered successfully" }, { status: 201 });
    } catch (error) {
        console.error("Error registering donor:", error);
        return NextResponse.json({ success: false, message: "Failed to register donor" }, { status: 500 });
    }
}

export async function GET(request: Request) {
    try {
        const donors = await getDonorsFromSheet();
        return NextResponse.json(donors);
    } catch (error) {
        console.error("Error fetching donors:", error);
        return NextResponse.json({ success: false, message: "Failed to fetch donors" }, { status: 500 });
    }
}
