import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { decryptText, encryptText, isAdminAuthenticated } from "@/lib/security";

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  budget: string;
  description: string;
  status: "new" | "contacted" | "closed";
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const ENC_FILE = path.join(DATA_DIR, "enquiries.enc");

async function readEnquiries(): Promise<Enquiry[]> {
  try {
    const raw = await fs.readFile(ENC_FILE, "utf-8");
    const decrypted = decryptText(raw.trim());
    const parsed = JSON.parse(decrypted);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeEnquiries(enquiries: Enquiry[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const encrypted = encryptText(JSON.stringify(enquiries));
  await fs.writeFile(ENC_FILE, encrypted, "utf-8");
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const enquiries = await readEnquiries();
  const sorted = [...enquiries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  return NextResponse.json({ enquiries: sorted });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, phone, service, budget, description } = body ?? {};

    if (!name || !email || !description) {
      return NextResponse.json(
        { error: "Name, email, and description are required." },
        { status: 400 }
      );
    }

    const enquiries = await readEnquiries();
    const newEnquiry: Enquiry = {
      id: `enq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      name: String(name).trim(),
      email: String(email).trim(),
      company: company ? String(company).trim() : "",
      phone: phone ? String(phone).trim() : "",
      service: service ? String(service) : "software-development",
      budget: budget ? String(budget) : "",
      description: String(description).trim(),
      status: "new",
      createdAt: new Date().toISOString(),
    };

    enquiries.unshift(newEnquiry);
    await writeEnquiries(enquiries);

    return NextResponse.json({ enquiry: { id: newEnquiry.id } }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to save enquiry." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { id, status } = body ?? {};

    if (!id || !["new", "contacted", "closed"].includes(status)) {
      return NextResponse.json({ error: "Invalid id or status." }, { status: 400 });
    }

    const enquiries = await readEnquiries();
    const idx = enquiries.findIndex((e) => e.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    enquiries[idx] = { ...enquiries[idx], status };
    await writeEnquiries(enquiries);

    return NextResponse.json({ enquiry: enquiries[idx] });
  } catch {
    return NextResponse.json({ error: "Failed to update enquiry." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Enquiry id is required." }, { status: 400 });
    }

    const enquiries = await readEnquiries();
    const filtered = enquiries.filter((e) => e.id !== id);
    await writeEnquiries(filtered);

    return NextResponse.json({ deleted: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete enquiry." }, { status: 500 });
  }
}
