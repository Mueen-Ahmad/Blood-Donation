import Link from "next/link";
import { Droplet } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t bg-brand-background">
            <div className="container mx-auto px-4 py-8 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <Droplet className="h-6 w-6 text-brand-red fill-brand-red" />
                            <span className="text-xl font-bold text-gray-900">JibonRekha</span>
                        </div>
                        <p className="text-sm text-gray-500">
                            Connecting blood donors with those in need. A non-profit initiative to save lives in Bangladesh.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><Link href="/" className="hover:text-brand-red">Home</Link></li>
                            <li><Link href="/find" className="hover:text-brand-red">Search Donors</Link></li>
                            <li><Link href="/request" className="hover:text-brand-red">Blood Requests</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Join Us</h3>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><Link href="/donate" className="hover:text-brand-red">Become a Donor</Link></li>
                            <li><Link href="/login" className="hover:text-brand-red">Donor Login</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Contact</h3>
                        <p className="text-sm text-gray-500">
                            Dhaka, Bangladesh<br />
                            Email: support@jibonrekha.com
                        </p>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t text-center text-sm text-gray-500">
                    © {new Date().getFullYear()} JibonRekha. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
