import { NextResponse } from "next/server";
import { doc, getSheet } from "@/lib/googleSheets";

type BloodRequest = {
    id: string;
    patientName: string;
    bloodGroup: string;
    units: string;
    hospital: string;
    district: string;
    contact: string;
    emergency: string; // "yes" | "no"
    createdAt: string;
}

async function addRequestToSheet(req: BloodRequest) {
    let sheet = await getSheet('Requests');
    if (!sheet) {
        // Since getSheet might fail if credentials are bad, handle gracefully
        return;
    }
    // Check if headers match, if not set them (only works on new sheets usually)
    // For now assuming getSheet handles it.
    // If headers are missing in getSheet for 'Requests', add them:
    if (sheet.headerValues.length === 0) {
        await sheet.setHeaderRow(["id", "patientName", "bloodGroup", "units", "hospital", "district", "contact", "emergency", "createdAt"]);
    }

    await sheet.addRow(req);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { patientName, bloodGroup, units, hospital, district, contact, emergency } = body;

        const newRequest: BloodRequest = {
            id: crypto.randomUUID(),
            patientName,
            bloodGroup,
            units,
            hospital,
            district,
            contact,
            emergency: emergency ? "yes" : "no",
            createdAt: new Date().toISOString(),
        };

        await addRequestToSheet(newRequest);

        return NextResponse.json({ success: true, message: "Request posted successfully" }, { status: 201 });
    } catch (error) {
        console.error("Error posting request:", error);
        return NextResponse.json({ success: false, message: "Failed to post request" }, { status: 500 });
    }
}

export async function GET(request: Request) {
    try {
        const sheet = await getSheet('Requests');
        if (!sheet) return NextResponse.json([]);
        const rows = await sheet.getRows();
        const requests = rows.map(row => ({
            id: row.get('id'),
            patientName: row.get('patientName'),
            bloodGroup: row.get('bloodGroup'),
            units: row.get('units'),
            hospital: row.get('hospital'),
            district: row.get('district'),
            contact: row.get('contact'),
            emergency: row.get('emergency'),
            createdAt: row.get('createdAt'),
        }));
        return NextResponse.json(requests);
    } catch (error) {
        console.error("Error fetching requests:", error);
        return NextResponse.json({ success: false, message: "Failed to fetch requests" }, { status: 500 });
    }
}
