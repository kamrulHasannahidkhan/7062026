import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Content from "@/models/Content";

function withCors(res: NextResponse) {
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return res;
}

export async function OPTIONS() {
  return withCors(new NextResponse(null, { status: 204 }));
}

export async function GET() {
  await connectDB();
  const content = await Content.findOne();
  return withCors(
    NextResponse.json(content || { title: "", headline: "" })
  );
}

export async function POST(req: NextRequest) {
  await connectDB();

  const { title, headline } = await req.json();

  let content = await Content.findOne();
  if (!content) content = new Content();

  if (title !== undefined) content.title = title;
  if (headline !== undefined) content.headline = headline;

  await content.save();
  return withCors(NextResponse.json(content));
}