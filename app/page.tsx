// app/pages.tsx
import Head from "next/head";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Icons } from "@/components/ui/icons";

const topDonations = [
  { name: "Ali Khan", amount: 50000 },
  { name: "Ayesha Iqbal", amount: 30000 },
  { name: "Zain Ahmed", amount: 20000 },
  { name: "Sara Malik", amount: 15000 },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Stand With Pakistan</title>
      </Head>

      <main className="font-sans antialiased">

        {/* Hero */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
          <Image
            src="/images/pakistan-flag.jpg"
            alt="Pakistan Flag"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative z-10 px-8 py-12 max-w-2xl text-center
                          bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl">
            <h1 className="font-jameel text-white text-6xl md:text-8xl drop-shadow-lg mb-4">
              One Nation, One Heart
            </h1>
            <p className="text-white text-lg md:text-2xl mb-8">
              Your compassion can change lives. Support war victims in Pakistan today.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-green-500 to-green-700
                         text-white shadow-lg hover:scale-105 transition-transform"
              asChild
            >
              <a href="#donate">Donate Now</a>
            </Button>
          </div>
        </section>

        {/* Victims’ Stories */}
        <section className="py-24 bg-gray-50">
          <h2 className="font-jameel text-4xl text-center text-gray-900 mb-16">
            Victims’ Stories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
            {[
              "story1.jpg",
              "story2.jpg",
              "story3.jpg",
              "story4.jpg",
              "story5.jpg",
              "story6.jpg",
            ].map((img, idx) => (
              <Card
                key={idx}
                className="overflow-hidden rounded-xl shadow-lg transition-transform
                           hover:scale-105 bg-white/90 border border-gray-200"
              >
                <CardHeader className="p-0">
                  <div className="relative h-64 w-full">
                    <Image
                      src={`/images/${img}`}
                      alt={`Story ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-xl text-gray-900 mb-2">
                    “They destroyed our homes, but not our spirit.”
                  </CardTitle>
                  <p className="text-gray-700">
                    A brief glimpse into resilience—every donation fuels hope.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Top Donations Dashboard */}
        <section className="py-24 bg-white">
          <h2 className="font-jameel text-4xl text-center text-gray-900 mb-16">
            Top Donations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
            {topDonations.map((donor, idx) => (
              <div
                key={idx}
                className="p-6 text-center rounded-xl shadow-md transition-shadow
                           hover:shadow-xl bg-green-50 border border-green-200"
              >
                <div className="text-4xl font-bold text-green-700 mb-2">
                  ₨{donor.amount.toLocaleString()}
                </div>
                <div className="text-lg text-gray-900 font-medium">
                  {donor.name}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Where Your Donations Go */}
        <section className="py-24 bg-gray-50">
          <h2 className="font-jameel text-4xl text-center text-gray-900 mb-16">
            Where Your Donations Go
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-6">
            {[
              {
                icon: <Icons.medical size={56} className="mx-auto text-green-600" />,
                title: "Medical Aid",
                percent: 75,
              },
              {
                icon: <Icons.home size={56} className="mx-auto text-green-600" />,
                title: "Shelter Support",
                percent: 50,
              },
              {
                icon: <Icons.food size={56} className="mx-auto text-green-600" />,
                title: "Food & Supplies",
                percent: 90,
              },
            ].map((item, idx) => (
              <Card
                key={idx}
                className="p-8 text-center bg-white/90 border border-gray-200
                           rounded-xl shadow-lg transition-all hover:bg-white"
              >
                {item.icon}
                <h3 className="text-2xl font-semibold mt-4 mb-2 text-gray-900">
                  {item.title}
                </h3>
                <Progress value={item.percent} className="h-4 rounded-full bg-gray-200" />
                <p className="mt-2 text-gray-700">{item.percent}% funded</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Donation CTA */}
        <section id="donate" className="py-24 bg-green-900">
          <h2 className="font-jameel text-4xl text-center text-white mb-8">
            Make a Donation
          </h2>
          <div className="flex flex-wrap justify-center gap-6 mb-12 px-6">
            {["₨500", "₨1,000", "₨5,000", "Custom"].map((amt, idx) => (
              <Button
                key={idx}
                variant="outline"
                className="border-white text-white hover:bg-white/20 transition"
              >
                {amt}
              </Button>
            ))}
          </div>
          <div
            className="max-w-4xl mx-auto p-8 flex flex-col lg:flex-row items-center gap-12
                       bg-white/10 border border-white/20 backdrop-blur-sm rounded-2xl px-6"
          >
            <div className="text-center">
              <p className="font-medium mb-2 text-gray-900">Bank Transfer Details</p>
              <Image src="/images/qr-code.png" alt="QR Code" width={140} height={140} />
            </div>
            <div className="text-gray-900 max-w-md text-center lg:text-left">
              <p>
                100% of your donation is audited and sent directly to verified NGOs in Pakistan.
              </p>
            </div>
          </div>
        </section>

        {/* Share Section */}
        <section className="py-24 bg-gray-900">
          <h2 className="font-jameel text-4xl text-center text-white mb-8">
            Share the Message
          </h2>
          <div className="flex flex-wrap justify-center gap-6 mb-6 px-6">
            {["Whatsapp", "Instagram", "Facebook", "X"].map((sns) => (
              <Button
                key={sns}
                variant="ghost"
                className="uppercase text-white hover:text-green-400 transition"
              >
                {sns}
              </Button>
            ))}
          </div>
          <div className="max-w-lg mx-auto px-6">
            <Textarea
              readOnly
              rows={3}
              className="bg-white text-gray-900"
              defaultValue="Join me in supporting #TogetherForPakistan – every share amplifies hope. 🇵🇰"
            />
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 bg-gray-950 text-gray-400">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 px-6">
            <nav className="flex gap-8">
              {["About", "Partners", "Contact", "Privacy"].map((link) => (
                <a key={link} href="#" className="hover:text-white transition">
                  {link}
                </a>
              ))}
            </nav>
            <div className="text-center">
              <p className="text-gray-400">© 2025 Stand With Pakistan</p>
              <p className="mt-1 text-green-400">🇵🇰 May peace prevail—for all nations</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
