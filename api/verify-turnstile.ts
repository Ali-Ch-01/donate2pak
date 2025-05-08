import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { token } = req.body;
  if (!token) return res.status(400).json({ success: false, error: "No token provided" });

  const secret = process.env.TURNSTILE_SECRET_KEY!;
  const verify = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
    }
  );
  const json = await verify.json();
  res.status(200).json(json);
}
