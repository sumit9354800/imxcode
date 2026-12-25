import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

import { getDb, nextId } from "@/lib/db/client";
import { clientIp, tooMany } from "@/lib/rate-limit";

const optional = (max: number, message: string) => z.string().trim().max(max, message).optional().default("");

const enquirySchema = z.object({
  name: z.string("Please fill all required fields.").trim().min(1, "Please fill all required fields.").max(100, "Name is too long."),
  email: z.email("Please enter a valid email address.").max(150, "Email is too long."),
  company: optional(150, "Company name is too long."),
  phone: optional(30, "Phone number is too long."),
  service: optional(150, "Invalid service selection."),
  projectType: optional(150, "Invalid service selection."),
  message: z.string("Please fill all required fields.").trim().min(1, "Please fill all required fields.").max(5000, "Message is too long."),
  verificationCode: z.string("Please fill all required fields.").min(1, "Please fill all required fields."),
  website: z.string().optional(),
  offer: z.string().trim().max(24).regex(/^[A-Za-z0-9_-]*$/).optional().default(""),
});

type Enquiry = { name: string; email: string; company: string; phone: string; service: string; message: string; offer?: string };

export async function POST(request: Request) {
  try {
    const parsed = enquirySchema.safeParse(await request.json().catch(() => null));

    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.issues[0]?.message ?? "Invalid form data." },
        { status: 400 }
      );
    }

    // Honeypot protection
    if (parsed.data.website) {
      return NextResponse.json({ message: "Invalid submission." }, { status: 400 });
    }

    if (await tooMany(`contact:${clientIp(request.headers)}`, 5, 10 * 60)) {
      return NextResponse.json(
        { message: "Too many enquiries from this connection. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const { name, email, company, phone, message } = parsed.data;
    // Support both existing Home form and Contact page
    const offer = parsed.data.offer.toUpperCase();
    // The offer code goes in the message too, so it shows in the email and in Admin › Enquiries
    const enquiry: Enquiry = {
      name,
      email,
      company,
      phone,
      message: offer ? `${message}\n\nOffer code: ${offer}` : message,
      service: parsed.data.service || parsed.data.projectType,
      ...(offer && { offer }),
    };

    // Save first, so a mail problem never loses an enquiry. Either one is enough.
    const [saved, emailed] = await Promise.all([saveEnquiry(enquiry), emailEnquiry(enquiry)]);

    if (!saved && !emailed) {
      return NextResponse.json(
        { message: "Unable to send your enquiry right now." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "Enquiry submitted successfully." });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

async function saveEnquiry(enquiry: Enquiry) {
  try {
    const db = await getDb();
    if (!db) return false;
    await db.enquiries.insertOne({ _id: await nextId(db, "enquiries"), ...enquiry, status: "New", createdAt: new Date() });
    return true;
  } catch (error) {
    console.error("Enquiry could not be saved:", error);
    return false;
  }
}

async function emailEnquiry({ name, email, company, phone, service: selectedService, message }: Enquiry) {
  const { RESEND_API_KEY, RESEND_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;

  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    console.warn("Enquiry email skipped: set RESEND_API_KEY, RESEND_FROM_EMAIL and CONTACT_TO_EMAIL.");
    return false;
  }

  try {
    const resend = new Resend(RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: RESEND_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],

      replyTo: email,

      subject: `New Project Enquiry — ${name}`,

      html: `
        <!DOCTYPE html>
        <html>
          <body
            style="
              margin: 0;
              padding: 0;
              background: #080808;
              font-family: Arial, Helvetica, sans-serif;
              color: #111111;
            "
          >
            <div
              style="
                max-width: 680px;
                margin: 40px auto;
                background: #ffffff;
                border-radius: 20px;
                overflow: hidden;
              "
            >

              <!-- Header -->
              <div
                style="
                  padding: 32px;
                  background: #080808;
                  color: #ffffff;
                "
              >
                <div
                  style="
                    font-size: 12px;
                    letter-spacing: 4px;
                    text-transform: uppercase;
                    color: #737A1A;
                    margin-bottom: 12px;
                  "
                >
                  IMX Digital Studio
                </div>

                <h1
                  style="
                    margin: 0;
                    font-size: 32px;
                    line-height: 1.1;
                  "
                >
                  New Project Enquiry
                </h1>
              </div>

              <!-- Content -->
              <div style="padding: 32px;">

                <!-- Name -->
                <div style="margin-bottom: 24px;">
                  <div
                    style="
                      font-size: 11px;
                      text-transform: uppercase;
                      letter-spacing: 2px;
                      color: #888888;
                      margin-bottom: 6px;
                    "
                  >
                    Name
                  </div>

                  <div
                    style="
                      font-size: 17px;
                      font-weight: 600;
                    "
                  >
                    ${escapeHtml(name)}
                  </div>
                </div>

                <!-- Email -->
                <div style="margin-bottom: 24px;">
                  <div
                    style="
                      font-size: 11px;
                      text-transform: uppercase;
                      letter-spacing: 2px;
                      color: #888888;
                      margin-bottom: 6px;
                    "
                  >
                    Email
                  </div>

                  <div style="font-size: 17px;">
                    ${escapeHtml(email)}
                  </div>
                </div>

                ${
                  company
                    ? `
                      <!-- Company -->
                      <div style="margin-bottom: 24px;">
                        <div
                          style="
                            font-size: 11px;
                            text-transform: uppercase;
                            letter-spacing: 2px;
                            color: #888888;
                            margin-bottom: 6px;
                          "
                        >
                          Company
                        </div>

                        <div style="font-size: 17px;">
                          ${escapeHtml(company)}
                        </div>
                      </div>
                    `
                    : ""
                }

                ${
                  phone
                    ? `
                      <!-- Phone -->
                      <div style="margin-bottom: 24px;">
                        <div
                          style="
                            font-size: 11px;
                            text-transform: uppercase;
                            letter-spacing: 2px;
                            color: #888888;
                            margin-bottom: 6px;
                          "
                        >
                          Phone
                        </div>

                        <div style="font-size: 17px;">
                          ${escapeHtml(phone)}
                        </div>
                      </div>
                    `
                    : ""
                }

                ${
                  selectedService
                    ? `
                      <!-- Service -->
                      <div style="margin-bottom: 24px;">
                        <div
                          style="
                            font-size: 11px;
                            text-transform: uppercase;
                            letter-spacing: 2px;
                            color: #888888;
                            margin-bottom: 6px;
                          "
                        >
                          Service
                        </div>

                        <div style="font-size: 17px;">
                          ${escapeHtml(selectedService)}
                        </div>
                      </div>
                    `
                    : ""
                }

                <!-- Project Details -->
                <div style="margin-bottom: 8px;">
                  <div
                    style="
                      font-size: 11px;
                      text-transform: uppercase;
                      letter-spacing: 2px;
                      color: #888888;
                      margin-bottom: 6px;
                    "
                  >
                    Project Details
                  </div>
                </div>

                <div
                  style="
                    padding: 18px;
                    background: #f5f5f5;
                    border-radius: 12px;
                    font-size: 15px;
                    line-height: 1.7;
                    white-space: pre-wrap;
                  "
                >
                  ${escapeHtml(message)}
                </div>

                <!-- Footer -->
                <div
                  style="
                    margin-top: 32px;
                    padding-top: 20px;
                    border-top: 1px solid #eeeeee;
                    font-size: 12px;
                    color: #888888;
                  "
                >
                  This enquiry was submitted through the IMX Digital Studio
                  website.
                </div>

              </div>
            </div>
          </body>
        </html>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return false;
    }
    return true;
  } catch (error) {
    console.error("Resend error:", error);
    return false;
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
