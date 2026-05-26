import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { signToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminHashB64 = process.env.ADMIN_PASSWORD_HASH_B64;

    if (!adminEmail || !adminHashB64) {
      return NextResponse.json(
        { error: "Server not configured" },
        { status: 500 }
      );
    }

    // Decode base64 to get the actual bcrypt hash (avoids $ sign issues in .env)
    const adminHash = Buffer.from(adminHashB64, "base64").toString("utf8");

    const emailMatch = email?.toLowerCase() === adminEmail.toLowerCase();
    const passwordMatch = emailMatch
      ? await bcrypt.compare(password, adminHash)
      : false;

    if (!emailMatch || !passwordMatch) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const token = await signToken(email);

    const response = NextResponse.json({ ok: true });
    response.cookies.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 8, // 8 hours
      path: "/",
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
