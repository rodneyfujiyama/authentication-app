import { NextResponse } from "next/server";
import { getRecordById } from "@/data/fakeVerificationData";

interface RouteContext {
  params: {
    id: string;
  };
}

export function GET(_request: Request, { params }: RouteContext) {
  const id = decodeURIComponent(params.id).trim();

  if (!id) {
    return NextResponse.json(
      { message: "Verification ID is required." },
      { status: 400 }
    );
  }

  const record = getRecordById(id);

  if (!record) {
    return NextResponse.json(
      { message: "No verification record found." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    record: {
      id: record.id,
      person: record.person,
      itemType: record.provenance.itemType,
      verified: record.verified,
    },
  });
}
