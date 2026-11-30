import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { addStreamingVideo, deleteStreamingVideo } from "@/lib/analyticsStore";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Non autorisé." }, { status: 401 });
  }

  let body: {
    name?: string;
    serviceSlug?: string;
    quote?: string;
    videoUrl?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  const result = await addStreamingVideo({
    name: String(body.name ?? ""),
    serviceSlug: String(body.serviceSlug ?? ""),
    quote: String(body.quote ?? ""),
    videoUrl: String(body.videoUrl ?? "")
  });

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
  }

  return NextResponse.json({ ok: true, item: result.item });
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Non autorisé." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id") ?? "";
  if (!id) {
    return NextResponse.json({ ok: false, error: "Identifiant manquant." }, { status: 400 });
  }

  const deleted = await deleteStreamingVideo(id);
  if (!deleted) {
    return NextResponse.json({ ok: false, error: "Vidéo introuvable." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
