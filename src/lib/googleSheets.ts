import { GoogleSpreadsheet } from "google-spreadsheet";
import { JWT } from "google-auth-library";

// Config variables
const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID;
const GOOGLE_CLIENT_EMAIL = process.env.GOOGLE_CLIENT_EMAIL;
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

if (!SPREADSHEET_ID || !GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY) {
    // console.error("Google Sheets credentials are missing.");
}

const serviceAccountAuth = new JWT({
    email: GOOGLE_CLIENT_EMAIL,
    key: GOOGLE_PRIVATE_KEY,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

export const doc = new GoogleSpreadsheet(SPREADSHEET_ID as string, serviceAccountAuth);

export async function getSheet(title: string) {
    try {
        await doc.loadInfo();
        let sheet = doc.sheetsByTitle[title];
        if (!sheet) {
            sheet = await doc.addSheet({ headerValues: ["id", "name", "bloodGroup", "phone", "district", "lastDonation", "createdAt"] });
        }
        return sheet;
    } catch (error) {
        console.error("Error loading doc or sheet:", error);
        return null;
    }
}

export type Donor = {
    id: string;
    name: string;
    bloodGroup: string;
    phone: string;
    district: string;
    lastDonation: string;
    createdAt: string;
}

export async function addDonorToSheet(donor: Donor) {
    const sheet = await getSheet('Donors');
    if (sheet) {
        await sheet.addRow(donor);
    }
}

export async function getDonorsFromSheet() {
    const sheet = await getSheet('Donors');
    if (!sheet) return [];

    const rows = await sheet.getRows();
    return rows.map(row => ({
        id: row.get('id'),
        name: row.get('name'),
        bloodGroup: row.get('bloodGroup'),
        phone: row.get('phone'),
        district: row.get('district'),
        lastDonation: row.get('lastDonation'),
        createdAt: row.get('createdAt'),
    }));
}
