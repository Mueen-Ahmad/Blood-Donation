import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Droplet } from "lucide-react";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-2">
                    <Droplet className="h-6 w-6 text-brand-red fill-brand-red" />
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-red to-brand-darkRed">
                        JibonRekha
                    </span>
                </Link>

                <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    <Link href="/" className="transition-colors hover:text-brand-red">
                        Home
                    </Link>
                    <Link href="/find" className="transition-colors hover:text-brand-red">
                        Find Donors
                    </Link>
                    <Link href="/request" className="transition-colors hover:text-brand-red">
                        Request Blood
                    </Link>
                    <Link href="/donate" className="transition-colors hover:text-brand-red">
                        Be a Donor
                    </Link>
                </nav>

                <div className="flex items-center space-x-4">
                    <Link href="/donate">
                        <Button variant="primary" size="sm">
                            Donate Now
                        </Button>
                    </Link>
                </div>
            </div>
        </header>
    );
}
