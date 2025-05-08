"use client";
// app/pages.tsx
import Head from "next/head";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Icons } from "@/components/ui/icons";
import { DonationForm } from "@/components/DonationForm";
import { useState, useEffect } from "react";
import { MessageCircle, Facebook, X, Link as LinkIcon } from "lucide-react";


const topDonors = [
  { name: "Ali Khan", amount: 50_000, curr: "PKR" },
  { name: "Ayesha Iqbal", amount: 30_000, curr: "PKR" },
  { name: "Zain Ahmed", amount: 20_000, curr: "PKR" },
  { name: "Sara Malik", amount: 15_000, curr: "PKR" },
  { name: "John Smith", amount: 50, curr: "USD" },
  { name: "Emma Johnson", amount: 100, curr: "USD" },
  { name: "Michael Lee", amount: 150, curr: "USD" },
  { name: "Olivia Brown", amount: 500, curr: "USD" },
  { name: "Ahmed Al Maktoum", amount: 300, curr: "AED" },
  { name: "Fatima Al Zarooni", amount: 250, curr: "AED" },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export default function Home() {
  // prepare looping slider data
  const looped = [...topDonors, ...topDonors];
  const halfWidth = topDonors.length * 200; // px per card approx
  const shareText = "Join me in supporting #Pakistan – every share amplifies hope. 🇵🇰";
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);

  // run only on the client
  useEffect(() => {
    setShareUrl(window.location.href);
  }, []);

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // share options: href will only be valid once mounted===true
  const shareOptions = [
    {
      name: "WhatsApp",
      icon: <MessageCircle size={20} />,
      href: `https://api.whatsapp.com/send?text=${encodeURIComponent(
        shareText + " " + shareUrl
      )}`,
    },
    {
      name: "Facebook",
      icon: <Facebook size={20} />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        shareUrl
      )}`,
    },
    {
      name: "X",
      icon: <X size={20} />,
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        shareText
      )}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: copied ? "Link Copied!" : "Copy Link",
      icon: <LinkIcon size={20} />,
      onClick: copyLink,
    },
  ];

  return (
    <>
      <Head>
        <title>Stand With Pakistan</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="font-sans antialiased text-gray-900">

{/* Hero */}
<motion.section
  {...fadeInUp}
  className="relative h-[40vh] sm:h-screen flex flex-col justify-center items-center overflow-hidden bg-black"
>
  {/* smaller animated flag background on mobile */}
  <motion.div
    className="absolute inset-0 transform scale-105 sm:scale-100"
    initial={{ opacity: 0.2, scale: 1 }}
    animate={{ opacity: [0.2, 0.3, 0.2], scale: [1, 1.03, 1] }}
    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
  >
    <Image
      src="/pakistanflag.jpg"
      alt="Pakistan Flag"
      fill
      className="object-cover object-center filter brightness-100"
    />
  </motion.div>

  <div className="absolute inset-0 bg-black/30" />
  
  {/* tighter text container */}
  <div className="relative z-10 px-4 py-6 sm:px-6 sm:py-8 max-w-[85%] sm:max-w-md md:max-w-lg text-center bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl">
    <h1 className="font-jameel text-2xl sm:text-3xl md:text-6xl text-white drop-shadow-lg mb-2">
      Stand With Pakistan
    </h1>
    <p className="text-xs sm:text-sm md:text-lg text-white mb-4 leading-snug">
      Every donation brings life‐saving aid—medical care, shelter, food and hope—to families shattered by conflict.
    </p>
    <Button
      size="sm"
      className="bg-gradient-to-r from-green-500 to-green-700 text-white shadow hover:scale-105 transition-transform px-4 py-2"
      asChild
    >
      <a href="#donate">Donate Now</a>
    </Button>
  </div>
</motion.section>


  {/* Top Donors Slider */}
<section className="py-16 bg-white px-4 overflow-hidden">
  <h2 className="font-jameel text-3xl sm:text-4xl text-center mb-8">
    Top Donors
  </h2>
  <div className="overflow-hidden">
    <motion.div
      className="flex gap-4"
      style={{ width: `${looped.length * 200}px` }}
      initial={{ x: 0 }}
      animate={{ x: -halfWidth }}
      transition={{ duration: 40, ease: "linear", repeat: Infinity }}
    >
      {looped.map((d, i) => {
        let formattedAmount: string;
        if (d.curr === "PKR") {
          formattedAmount = `₨${d.amount.toLocaleString()}`;
        } else if (d.curr === "USD") {
          formattedAmount = `$${d.amount.toLocaleString()}`;
        } else if (d.curr === "AED") {
          formattedAmount = `د.إ ${d.amount.toLocaleString()}`;
        } else {
          formattedAmount = `${d.curr} ${d.amount.toLocaleString()}`;
        }

        return (
          <div
            key={i}
            className="w-48 p-4 text-center rounded-xl shadow-md bg-green-50 border border-green-200 flex-shrink-0"
          >
            <div className="text-2xl font-bold mb-1 text-green-700">
              {formattedAmount}
            </div>
            <div className="text-sm font-medium">{d.name}</div>
          </div>
        );
      })}
    </motion.div>
  </div>
</section>

{/* How Funds Are Used */}
<motion.section
  {...fadeInUp}
  className="py-12 sm:py-16 bg-gray-50 px-4"
>
  <h2 className="font-jameel text-2xl sm:text-3xl text-center mb-8 sm:mb-12">
    How Funds Are Used
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
    {[
      { Icon: Icons.medical, title: "Medical Aid", percent: 25 },
      { Icon: Icons.home, title: "Shelter", percent: 10 },
      { Icon: Icons.food, title: "Food & Supplies", percent: 30 },
    ].map(({ Icon, title, percent }, idx) => (
      <motion.div
        key={idx}
        {...fadeInUp}
        whileHover={{ scale: 1.03 }}
        className="p-4 sm:p-6 text-center bg-white/90 border border-gray-200 rounded-xl shadow-lg"
      >
        <Icon size={36} className="mx-auto text-green-600 mb-4" />
        <h3 className="text-lg sm:text-xl font-semibold mb-2">{title}</h3>
        <Progress
          value={percent}
          className="h-2 sm:h-3 rounded-full bg-gray-200"
        />
        <p className="mt-1 text-xs sm:text-sm">{percent}% funded</p>
      </motion.div>
    ))}
  </div>
</motion.section>

{/* Donation CTA with flag-colors gradient */}
<motion.section
id="donate"
  {...fadeInUp}
  className="relative flex flex-col items-center py-12 px-4"
>
  {/* gradient background resembling Pakistan flag */}
  <div className="absolute inset-0 bg-gradient-to-r from-white to-green-700" />

  {/* animated heading at top center */}
  <motion.h1
    variants={fadeInUp}
    initial="initial"
    animate="animate"
    className="relative text-4xl sm:text-5xl text-center text-white mb-8"
  >
    Make a Life-Saving Donation
  </motion.h1>

  {/* form container, width-constrained */}
  <div className="relative w-full max-w-lg">
    <DonationForm />
  </div>
</motion.section>

{/* Victims’ Stories */}
<motion.section {...fadeInUp} className="py-16 sm:py-24 bg-gray-50 px-4">
  <h2 className="font-jameel text-3xl sm:text-4xl text-center mb-12">
    Hear Their Stories
  </h2>

  {/* horizontal scroll on mobile, grid on sm+ */}
  <div className="overflow-x-auto sm:overflow-x-visible">
    <div
      className="
        flex gap-6
        snap-x snap-mandatory
        sm:grid sm:grid-cols-3 sm:snap-none
      "
    >
      {[
        {
          image: "/news1.jpg",
          alt: "Missiles over Pakistan",
          title: "India threw 3 missiles at different locations in Pakistan, leaving several injured",
          description: "Date: May 7, 2025",
        },
        {
          image: "/news2.webp",
          alt: "Jets and drones downed",
          title: "Pakistan takes down 5 Indian fighter jets and drones",
          description: "Date: May 8, 2025",
        },
        {
          image: "/news3.jpg",
          alt: "Spy drones destroyed",
          title: "India sent 29 Israeli spy drones, all taken down by Pak Army",
          description: "Date: May 8, 2025",
        },
      ].map((story, idx) => (
        <div
          key={idx}
          className="
            snap-start sm:snap-none
            flex-shrink-0 sm:flex-shrink
            w-[80%] sm:w-auto
          "
        >
          <Card className="overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow bg-white/90">
            <CardHeader className="p-0">
              <div className="relative w-full h-48">
                <Image
                  src={story.image}
                  alt={story.alt}
                  fill
                  className="object-cover"
                />
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <CardTitle className="text-xl font-semibold mb-2">
                {story.title}
              </CardTitle>
              <p className="text-gray-700">{story.description}</p>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  </div>
</motion.section>

        {/* Share Section */}
        <motion.section {...fadeInUp} className="py-16 bg-green-800 px-4">
      <h2 className="font-jameel text-3xl sm:text-4xl text-center text-white mb-8">
        Spread the Word
      </h2>

      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {shareOptions.map((opt) =>
          opt.href ? (
            <motion.a
              key={opt.name}
              href={opt.href}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeInUp}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white uppercase px-4 py-2 rounded-lg transition"
            >
              {opt.icon}
              <span className="text-sm sm:text-base">{opt.name}</span>
            </motion.a>
          ) : (
            <motion.button
              key={opt.name}
              onClick={opt.onClick}
              variants={fadeInUp}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white uppercase px-4 py-2 rounded-lg transition"
            >
              {opt.icon}
              <span className="text-sm sm:text-base">{opt.name}</span>
            </motion.button>
          )
        )}
      </div>

      <motion.p {...fadeInUp} className="text-center text-white/70 italic max-w-md mx-auto">
        {shareText}
      </motion.p>
    </motion.section>

{/* Footer */}
<motion.footer {...fadeInUp} className="py-12 bg-gray-950 text-gray-400 px-4">
  <div className="max-w-5xl mx-auto text-center space-y-1">
    <p>© 2025 Stand With Pakistan</p>
    <p className="text-green-400">🇵🇰 Peace, Unity & Hope</p>
    <p className="text-xs text-gray-500 mt-2">
      All contributions shall be deemed irrevocable upon receipt and, following the netting of administrative, operational, compliance, and related disbursements, shall be remitted to accredited non-governmental organizations in strict accordance with applicable laws, regulations, and governance policies.
    </p>
  </div>
</motion.footer>

      </main>
    </>
  );
}
