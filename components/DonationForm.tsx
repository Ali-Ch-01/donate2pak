// app/components/DonationForm.tsx
"use client";
/* eslint-disable @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { motion } from "framer-motion";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";
import { Turnstile } from "@marsidev/react-turnstile";


const fieldAnim = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

const COUNTRIES = [
  "Afghanistan","Albania","Algeria","Andorra","Angola","Antigua & Barbuda","Argentina",
  "Armenia","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados",
  "Belarus","Belgium","Belize","Benin","Bhutan","Bolivia","Bosnia & Herzegovina","Botswana",
  "Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Côte d’Ivoire","Cabo Verde","Cambodia",
  "Cameroon","Canada","Central African Republic","Chad","Chile","China","Colombia","Comoros",
  "Congo, Dem. Rep.","Congo, Rep.","Costa Rica","Croatia","Cuba","Cyprus","Czechia","Denmark",
  "Djibouti","Dominica","Dominican Republic","Ecuador","Egypt","El Salvador","Equatorial Guinea",
  "Eritrea","Estonia","Eswatini","Ethiopia","Federated States of Micronesia","Fiji","Finland",
  "France","Gabon","Gambia","Georgia","Germany","Ghana","Greece","Grenada","Guatemala","Guinea",
  "Guinea-Bissau","Guyana","Haiti","Honduras","Hungary","Iceland","India","Indonesia","Iran",
  "Iraq","Ireland","Israel","Italy","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kiribati",
  "Korea, North","Korea, South","Kosovo","Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho",
  "Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Madagascar","Malawi","Malaysia",
  "Maldives","Mali","Malta","Marshall Islands","Mauritania","Mauritius","Mexico","Moldova",
  "Monaco","Mongolia","Montenegro","Morocco","Mozambique","Myanmar","Namibia","Nauru","Nepal",
  "Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Macedonia","Norway","Oman",
  "Pakistan","Palau","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland",
  "Portugal","Qatar","Romania","Russia","Rwanda","Saint Kitts & Nevis","Saint Lucia",
  "Saint Vincent & the Grenadines","Samoa","San Marino","Sao Tome & Principe","Saudi Arabia",
  "Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","Solomon Islands",
  "Somalia","South Africa","Spain","Sri Lanka","Sudan","Suriname","Sweden","Switzerland","Syria",
  "Taiwan","Tajikistan","Tanzania","Thailand","Timor-Leste","Togo","Tonga","Trinidad & Tobago","Tunisia",
  "Turkey","Turkmenistan","Tuvalu","Uganda","Ukraine","United Arab Emirates","United Kingdom",
  "United States","Uruguay","Uzbekistan","Vanuatu","Vatican City","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"
];

const CURRENCIES = ["PKR", "USD", "EUR", "GBP", "AED", "INR", "JPY", "CAD", "AUD"];

export function DonationForm() {
  const [token, setToken] = useState<string | null>(null);
  const supabase = createClientComponentClient();
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    country: "",
    amount: "",
    currency: "PKR",
    payment_method: "",
  });
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [status, setStatus] = useState<string>("");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    console.debug("Field change", name, value);
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    console.debug("File selected", file);
    setScreenshot(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Submitting…");
    console.debug("Submit payload:", form, { screenshot });

    let screenshot_url: string | null = null;
    if (screenshot) {
      console.debug("Uploading screenshot…");
      const { data, error } = await supabase.storage
        .from("donationscreenshots")
        .upload(`${Date.now()}_${screenshot.name}`, screenshot, {
          cacheControl: "3600",
          upsert: false,
        });
      console.debug("Upload result:", { data, error });
      if (error) {
        setStatus("Upload error: " + error.message);
        return;
      }
      screenshot_url = data.path;
    }

    console.debug("Inserting donation record…");
    const { data: insertData, error: insertError } = await supabase
      .from("donations")
      .insert([{ ...form, amount: parseFloat(form.amount), screenshot_url }]);
    console.debug("Insert result:", { insertData, insertError });
    if (insertError) {
      setStatus("Insert error: " + insertError.message);
      return;
    }

    setStatus("Thank you for donating!");
    setForm({
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      country: "",
      amount: "",
      currency: "PKR",
      payment_method: "",
    });
    setScreenshot(null);
  };

  const copy = (val: string) =>
    navigator.clipboard.writeText(val).then(() => {
      setStatus(`Copied ${val}`);
      console.debug("Copied to clipboard:", val);
    });

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial="initial"
      animate="animate"
      className="w-full max-w-lg sm:max-w-2xl lg:max-w-3xl mx-auto bg-black/20 backdrop-blur-lg p-8 rounded-2xl space-y-6 text-white"
    >

      {/* Name & Contact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {["first_name","last_name","email","phone"].map((field) => {
          const type = field === "email" ? "email" : field === "phone" ? "tel" : "text";
          const placeholder = field
            .split("_")
            .map((w) => w[0].toUpperCase() + w.slice(1))
            .join(" ");
          return (
            <motion.input
              key={field}
              variants={fieldAnim}
              whileFocus={{ scale: 1.02 }}
              required={field !== "phone"}
              type={type}
              name={field}
              value={(form as any)[field]}
              onChange={onChange}
              placeholder={placeholder + (field === "phone" ? " (optional)" : "")}
              className="p-3 rounded-lg w-full text-gray-900"
            />
          );
        })}
      </div>

      {/* Country & Amount */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <motion.select
          variants={fieldAnim}
          whileFocus={{ scale: 1.02 }}
          required
          name="country"
          value={form.country}
          onChange={onChange}
          className="p-3 rounded-lg w-full text-gray-900"
        >
          <option value="">Select Country…</option>
          {COUNTRIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </motion.select>

        <motion.input
          variants={fieldAnim}
          whileFocus={{ scale: 1.02 }}
          required
          name="amount"
          value={form.amount}
          onChange={onChange}
          placeholder="Amount"
          type="number"
          className="p-3 rounded-lg w-full text-gray-900"
        />
      </div>

      {/* Currency */}
      <motion.div variants={fieldAnim} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <motion.select
          variants={fieldAnim}
          whileFocus={{ scale: 1.02 }}
          name="currency"
          value={form.currency}
          onChange={onChange}
          className="p-3 rounded-lg w-full text-gray-900"
        >
          {CURRENCIES.map((cur) => (
            <option key={cur} value={cur}>
              {cur}
            </option>
          ))}
        </motion.select>

        {/* Payment Method */}
        <motion.select
          variants={fieldAnim}
          whileFocus={{ scale: 1.02 }}
          required
          name="payment_method"
          value={form.payment_method}
          onChange={onChange}
          className="p-3 rounded-lg w-full text-gray-900"
        >
          <option value="">Payment Method…</option>
          <option>Binance ID</option>
          <option>TRC20</option>
          <option>Pakistani Bank Account</option>
        </motion.select>
      </motion.div>

      {/* Payment Details */}
      <motion.div variants={fieldAnim}>
        <h3 className="font-semibold mb-2">Payment Details</h3>
        <div className="space-y-2">
          {[
            { label: "Binance ID", value: "179290815" },
            { label: "TRC20 Address", value: "TVxQqQ3ijrbJjfrbLjTS8YUdbGBsFYTRp9" },
            { label: "Name: RA Traders, Bank: Faysal Bank, IBAN", value: "PK83FAYS3578301000003354" },
          ].map((method) => (
            <div
              key={method.value}
              className="flex items-center justify-between bg-white/30 p-3 rounded-lg"
            >
              <span>
                {method.label}
                {method.value !== method.label && `: ${method.value}`}
              </span>
              <Copy
                className="cursor-pointer"
                size={18}
                onClick={() => copy(method.value)}
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Screenshot Upload */}
      <motion.div variants={fieldAnim}>
        <h3 className="font-semibold mb-2">Upload Screenshot (optional)</h3>
        <label className="block p-6 border-2 border-dashed border-white rounded-lg text-center cursor-pointer">
          {screenshot ? screenshot.name : "Click to upload or drag & drop"}
          <input
            type="file"
            accept="image/*"
            onChange={onFile}
            className="hidden"
          />
        </label>
      </motion.div>

      {/* Cloudflare Turnstile */}
      <Turnstile
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
        onSuccess={(t) => setToken(t)}
        onError={() => alert("Verification failed.")}
        onExpire={() => setToken(null)}
      />


      {/* Submit Button */}
      <motion.div variants={fieldAnim}>
        <Button
          type="submit"
          className="w-full bg-white text-green-700 py-3 rounded-lg"
        >
          Donate
        </Button>
      </motion.div>

      {/* Status Message */}
      {status && (
        <motion.p variants={fieldAnim} className="text-center mt-2">
          {status}
        </motion.p>
      )}
    </motion.form>
  );
}