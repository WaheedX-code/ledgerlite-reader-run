import { createHash, randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, UnauthenticatedError } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function hashApiKey(rawKey: string): string {
  return createHash("sha256").update(rawKey).digest("hex");
}

export async function POST(_req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const rawKey = `llk_live_${randomBytes(32).toString("base64url")}`;
    const hashed = hashApiKey(rawKey);

    await prisma.user.update({
      where: { id: user.id },
      data: { apiKey: hashed },
    });

    return NextResponse.json({ apiKey: rawKey }, { status: 201 });
  } catch (e) {
    if (e instanceof UnauthenticatedError) {
      return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });
    }
    throw e;
  }
}

export async function DELETE(_req: NextRequest) {
  try {
    const user = await getCurrentUser();
    await prisma.user.update({
      where: { id: user.id },
      data: { apiKey: null },
    });
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    if (e instanceof UnauthenticatedError) {
      return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });
    }
    throw e;
  }
}

export async function GET(_req: NextRequest) {
  try {
    const user = await getCurrentUser();
    return NextResponse.json({ hasApiKey: Boolean(user.apiKey) });
  } catch (e) {
    if (e instanceof UnauthenticatedError) {
      return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });
    }
    throw e;
  }
}

