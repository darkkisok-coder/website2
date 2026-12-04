import { NextResponse } from "next/server";
import {
  getSupabaseAdmin,
  getSupabaseUserClient,
} from "@/lib/supabase/server";

export async function POST() {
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

    const admin = getSupabaseAdmin();

    const { data: pending, error: pendingError } = await admin
      .from("pending_verifications")
      .select("*")
      .eq("user_id", user.id)
      .gt("expires_at", new Date().toISOString())
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (pendingError || !pending) {
      return NextResponse.json(
        { error: "No active verification found. Start again." },
        { status: 404 }
      );
    }

    const robloxResponse = await fetch(
      `https://users.roblox.com/v1/users/${pending.roblox_user_id}`,
      { cache: "no-store" }
    );

    if (!robloxResponse.ok) {
      return NextResponse.json(
        { error: "Could not check your Roblox profile. Try again." },
        { status: 502 }
      );
    }

    const robloxProfile = await robloxResponse.json();
    const description = String(robloxProfile.description || "");

    if (!description.includes(pending.phrase)) {
      return NextResponse.json(
        {
          error: "Verification phrase not found in your Roblox profile bio yet.",
        },
        { status: 400 }
      );
    }

    const { error: insertError } = await admin
      .from("roblox_accounts")
      .insert({
        user_id: user.id,
        roblox_user_id: pending.roblox_user_id,
        roblox_username: pending.roblox_username,
        verified_at: new Date().toISOString(),
      });

    if (insertError) {
      return NextResponse.json(
        { error: "Could not save your verified account." },
        { status: 500 }
      );
    }

    await admin
      .from("pending_verifications")
      .delete()
      .eq("id", pending.id)
      .eq("user_id", user.id);

    return NextResponse.json({
      success: true,
      robloxUsername: pending.roblox_username,
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
