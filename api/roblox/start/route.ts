import { NextResponse } from "next/server";
import { randomInt } from "crypto";
import { getSupabaseAdmin, getSupabaseUserClient } from "@/lib/supabase/server";

const wordBank = [
  "apple", "bridge", "cloud", "dragon", "forest",
  "gold", "island", "jungle", "moon", "ocean",
  "piano", "river", "silver", "tiger", "winter",
];

function makePhrase() {
  return Array.from(
    { length: 3 },
    () => wordBank[randomInt(wordBank.length)]
  ).join("-");
}

export async function POST(request: Request) {
  try {
    const supabase = await getSupabaseUserClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "You must be logged in first." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const robloxUsername = String(body.robloxUsername || "").trim();

    if (!robloxUsername || robloxUsername.length > 20) {
      return NextResponse.json(
        { error: "Enter a valid Roblox username." },
        { status: 400 }
      );
    }

    const robloxResponse = await fetch(
      "https://users.roblox.com/v1/usernames/users",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usernames: [robloxUsername],
          excludeBannedUsers: true,
        }),
        cache: "no-store",
      }
    );

    if (!robloxResponse.ok) {
      return NextResponse.json(
        { error: "Could not check that Roblox username. Try again." },
        { status: 502 }
      );
    }

    const robloxData = await robloxResponse.json();
    const robloxUser = robloxData.data?.[0];

    if (!robloxUser) {
      return NextResponse.json(
        { error: "Roblox username not found." },
        { status: 404 }
      );
    }

    const admin = getSupabaseAdmin();
    const phrase = makePhrase();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

    const { error } = await admin
      .from("pending_verifications")
      .insert({
        user_id: user.id,
        roblox_user_id: String(robloxUser.id),
        roblox_username: robloxUser.name,
        phrase,
        expires_at: expiresAt,
      });

    if (error) {
      return NextResponse.json(
        { error: "Could not create verification. Try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      phrase,
      robloxUsername: robloxUser.name,
      robloxUserId: String(robloxUser.id),
      expiresAt,
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
