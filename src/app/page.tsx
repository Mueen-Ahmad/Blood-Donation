import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { Search, Heart, Clock, MapPin } from "lucide-react";

export default function Home() {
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

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-brand-red text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-bengali">
            রক্ত দিন, জীবন বাঁচান
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-brand-cream opacity-90">
            Connecting blood donors with patients in real-time across Bangladesh.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/find">
              <Button size="lg" className="bg-white text-brand-red hover:bg-gray-100 border-none w-full sm:w-auto">
                <Search className="mr-2 h-5 w-5" /> Find Blood
              </Button>
            </Link>
            <Link href="/donate">
              <Button size="lg" variant="secondary" className="bg-brand-blue hover:bg-opacity-90 w-full sm:w-auto">
                <Heart className="mr-2 h-5 w-5" /> Be a Donor
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Search */}
      <section className="py-10 px-4 -mt-10">
        <div className="container mx-auto">
          <Card className="max-w-4xl mx-auto shadow-lg border-none">
            <CardContent className="p-6">
              <form className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <Select label="Blood Group" options={bloodGroups} />
                <Select label="District / City" options={locations} />
                <Button className="w-full bg-brand-red hover:bg-brand-darkRed">
                  Search Donors
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Recent Requests */}
      <section className="py-16 px-4 bg-brand-background">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Urgent Requests</h2>
            <Link href="/request">
              <Button variant="outline">View All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold">
                      O+ (Urgent)
                    </span>
                    <span className="text-gray-500 text-xs flex items-center">
                      <Clock className="h-3 w-3 mr-1" /> 2h ago
                    </span>
                  </div>
                  <CardTitle className="mt-2 text-lg">Fatema Begum</CardTitle>
                </CardHeader>
                <CardContent className="pb-3 text-sm text-gray-600 space-y-2">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                    Dhaka Medical College
                  </div>
                  <p>Needs 2 bags of O+ blood immediately specifically for surgery.</p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" size="sm">Contact Requester</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Info */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <h3 className="text-4xl font-bold text-brand-red mb-2">1,000+</h3>
              <p className="text-gray-600">Registered Donors</p>
            </div>
            <div className="p-6">
              <h3 className="text-4xl font-bold text-brand-red mb-2">500+</h3>
              <p className="text-gray-600">Lives Saved</p>
            </div>
            <div className="p-6">
              <h3 className="text-4xl font-bold text-brand-red mb-2">64</h3>
              <p className="text-gray-600">Districts Covered</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
