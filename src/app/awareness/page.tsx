import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { CheckCircle2, XCircle, Info } from "lucide-react";

export default function AwarenessPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto space-y-12">

                {/* Header */}
                <section className="text-center space-y-6">
                    <h1 className="text-4xl font-bold text-brand-red font-bengali">Why Donate Blood?</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Blood donation is a harmless, painless, and absolutely safe activity. In fact, it is healthy for the donor.
                        Your one donation can save up to 3 lives.
                    </p>
                </section>

                {/* Eligibility */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card className="border-green-100 bg-green-50/50">
                        <CardHeader>
                            <CardTitle className="flex items-center text-green-700">
                                <CheckCircle2 className="mr-2 h-6 w-6" /> Who Can Donate?
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3 text-gray-700">
                                <li className="flex items-start"><span className="mr-2">•</span> Age between 18 and 60 years.</li>
                                <li className="flex items-start"><span className="mr-2">•</span> Weight at least 50 kg (110 lbs).</li>
                                <li className="flex items-start"><span className="mr-2">•</span> Hemoglobin level at least 12.5 g/dL.</li>
                                <li className="flex items-start"><span className="mr-2">•</span> Pulse rate between 50 and 100 per minute without irregularities.</li>
                                <li className="flex items-start"><span className="mr-2">•</span> Blood pressure within normal limits.</li>
                                <li className="flex items-start"><span className="mr-2">•</span> Must be 3 months (90 days) since your last donation.</li>
                            </ul>
                        </CardContent>
                    </Card>

                    <Card className="border-red-100 bg-red-50/50">
                        <CardHeader>
                            <CardTitle className="flex items-center text-red-700">
                                <XCircle className="mr-2 h-6 w-6" /> Who Impossible to Donate?
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3 text-gray-700">
                                <li className="flex items-start"><span className="mr-2">•</span> HIV positive or have hepatitis B or C.</li>
                                <li className="flex items-start"><span className="mr-2">•</span> Suffering from cardiac arrest, hypertension or kidney ailments.</li>
                                <li className="flex items-start"><span className="mr-2">•</span> Had a major surgery or tattoo in the last 6 months.</li>
                                <li className="flex items-start"><span className="mr-2">•</span> Pregnant or breastfeeding.</li>
                                <li className="flex items-start"><span className="mr-2">•</span> Taken antibiotics in the last 48 hours.</li>
                            </ul>
                        </CardContent>
                    </Card>
                </section>

                {/* Process */}
                <section>
                    <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center font-bengali">The Donation Process</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
                            <div className="bg-brand-red/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-red font-bold text-xl">1</div>
                            <h3 className="font-bold mb-2">Registration</h3>
                            <p className="text-sm text-gray-600">Fill out a simple form with your basic details and medical history.</p>
                        </div>
                        <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
                            <div className="bg-brand-red/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-red font-bold text-xl">2</div>
                            <h3 className="font-bold mb-2">Screening</h3>
                            <p className="text-sm text-gray-600">A quick health checkup including hemoglobin test and blood pressure check.</p>
                        </div>
                        <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
                            <div className="bg-brand-red/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-red font-bold text-xl">3</div>
                            <h3 className="font-bold mb-2">Donation</h3>
                            <p className="text-sm text-gray-600">The actual donation takes about 10-15 minutes. It's safe and sterile.</p>
                        </div>
                        <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
                            <div className="bg-brand-red/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-red font-bold text-xl">4</div>
                            <h3 className="font-bold mb-2">Refreshment</h3>
                            <p className="text-sm text-gray-600">Rest for a few minutes and enjoy some juice and cookies.</p>
                        </div>
                    </div>
                </section>

                {/* Benefits */}
                <section className="bg-brand-blue text-white rounded-xl p-8 md:p-12">
                    <div className="flex items-start gap-6 flex-col md:flex-row">
                        <div className="bg-white/10 p-4 rounded-full min-w-16 h-16 flex items-center justify-center">
                            <Info className="h-8 w-8 text-white" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-4">Did you know?</h3>
                            <p className="opacity-90 leading-relaxed">
                                Regular blood donation is beneficial for the donor too. It lowers the risk of heart disease and stroke by reducing iron overload in the blood. It also stimulates the production of new red blood cells, keeping you healthy and vital.
                            </p>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
}
