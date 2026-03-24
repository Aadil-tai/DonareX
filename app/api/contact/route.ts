import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Contact from "@/models/Contact";

// Public: Submit contact form
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const contact = new Contact({ name, email, message });
    await contact.save();

    return NextResponse.json({ message: "Thank you..! We'll be in touch soon" });
  } catch (error) {
    console.error("Error saving contact form:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

