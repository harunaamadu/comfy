import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

/**
 * Temporary in-memory DB
 * Replace later
 */
const users: any[] = [];

export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, password } = body;

  if (!email || !password) {
    return NextResponse.json(
      { error: "Missing fields" },
      { status: 400 }
    );
  }

  const exists = users.find((u) => u.email === email);
  if (exists) {
    return NextResponse.json(
      { error: "User already exists" },
      { status: 400 }
    );
  }

  const hashed = await bcrypt.hash(password, 10);

  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password: hashed,
  };

  users.push(newUser);

  return NextResponse.json({ success: true });
}