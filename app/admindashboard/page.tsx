"use client";

import { useState, useEffect, useCallback, FormEvent } from "react";
import { motion } from "framer-motion";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD!;
const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#8dd1e1"];

interface Donation {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  country: string;
  amount: number;
  currency: string;
  payment_method: string;
  screenshot_url: string | null;
  created_at: string;
}

interface Total {
  name: string;
  value: number;
}

export default function AdminDashboard() {
  const supabase = createClientComponentClient();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [totals, setTotals] = useState<Total[]>([]);
  const [modalUrl, setModalUrl] = useState<string | null>(null);

  const fetchDonations = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("donations").select("*");
    if (error) {
      console.error("Fetch error:", error);
      setLoading(false);
      return;
    }
    const rows = (data ?? []) as Donation[];
    setDonations(rows);

    const grouped: Record<string, number> = {};
    rows.forEach((d) => {
      grouped[d.currency] = (grouped[d.currency] || 0) + d.amount;
    });
    setTotals(
      Object.entries(grouped).map(([name, value]) => ({ name, value }))
    );

    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchDonations();
    }
  }, [isAuthenticated, fetchDonations]);

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      alert("Incorrect password");
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <motion.form
          onSubmit={handleLogin}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 bg-white rounded-lg shadow-lg w-full max-w-sm"
        >
          <h2 className="text-2xl font-semibold mb-4">Admin Login</h2>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 mb-4 border rounded-lg"
          />
          <Button type="submit" className="w-full">
            Log In
          </Button>
        </motion.form>
      </div>
    );
  }

  return (
    <>
      <div className="p-8 bg-gray-50 min-h-screen space-y-8">
        <h1 className="text-3xl font-bold text-center">Admin Dashboard</h1>

        {/* Totals & Chart */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Total Donations by Currency</CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={totals}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={80}
                    label
                  >
                    {totals.map((entry, idx) => (
                      <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Grand Total</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {totals.map((t, idx) => (
                  <div key={idx} className="text-2xl font-semibold">
                    {t.name}: {t.value.toLocaleString()}
                  </div>
                ))}
                <div className="text-4xl font-bold mt-4">
                  Overall: {donations.reduce((sum, d) => sum + d.amount, 0).toLocaleString()}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* History Table */}
        <Card className="overflow-auto max-h-[50vh]">
          <CardHeader>
            <CardTitle>Donation History</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <table className="w-full table-auto border-collapse">
                <thead>
                  <tr className="bg-gray-200">
                    {[
                      "Name",
                      "Email",
                      "Country",
                      "Amount",
                      "Currency",
                      "Method",
                      "Date",
                      "Screenshot",
                    ].map((h) => (
                      <th key={h} className="p-2 text-left">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {donations.map((d, i) => (
                    <tr key={i} className="border-b even:bg-white">
                      <td className="p-2">{d.first_name} {d.last_name}</td>
                      <td className="p-2">{d.email}</td>
                      <td className="p-2">{d.country}</td>
                      <td className="p-2">{d.amount.toLocaleString()}</td>
                      <td className="#298fde">{d.currency}</td>
                      <td className="p-2">{d.payment_method}</td>
                      <td className="p-2">{new Date(d.created_at).toLocaleString()}</td>
                      <td className="p-2">
                        {d.screenshot_url ? (
                          <Button size="sm" onClick={() => {
                            const { data } = supabase.storage.from('donationscreenshots').getPublicUrl(d.screenshot_url!);
                            setModalUrl(data.publicUrl);
                          }}>
                            Show Screenshot
                          </Button>
                        ) : (
                          <span className="text-gray-500">N/A</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Screenshot Modal */}
      {modalUrl && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative bg-white rounded-lg overflow-hidden max-w-md w-full"
          >
            <Button
              variant="ghost"
              className="absolute top-2 right-2"
              onClick={() => setModalUrl(null)}
            >
              Close
            </Button>
            <Image
              src={modalUrl!}
              alt="Donation Screenshot"
              width={600}
              height={600}
              className="object-contain w-full h-full"
            />
          </motion.div>
        </div>
      )}
    </>
  );
}
