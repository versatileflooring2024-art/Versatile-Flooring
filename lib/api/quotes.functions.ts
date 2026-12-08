"use server";
import { desc, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db";
import { quoteRequests } from "@/lib/db/schema";
import { requireAdmin } from "@/lib/api/auth.functions";

const quoteSchema = z.object({
 firstName: z.string().trim().min(1).max(80), lastName: z.string().trim().min(1).max(80),
 phone: z.string().trim().min(7).max(30), email: z.string().trim().email().max(320),
 city: z.string().trim().min(1).max(120),
 flooringType: z.enum(["Vinyl","Laminate","Engineered hardwood","Solid hardwood","Not sure yet"]),
 area: z.string().trim().min(1).max(100),
 installation: z.enum(["Supply and installation","Supply only","Installation only","Not sure"]),
 projectDetails: z.string().trim().max(3000).default("")
});

export async function createQuoteRequest(args: { data: z.input<typeof quoteSchema> }) {
 const data = quoteSchema.parse(args.data);
 await db.run(sql.raw("CREATE TABLE IF NOT EXISTS quote_requests (id INTEGER PRIMARY KEY AUTOINCREMENT, first_name TEXT NOT NULL, last_name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT NOT NULL, city TEXT NOT NULL, flooring_type TEXT NOT NULL, area TEXT NOT NULL, installation TEXT NOT NULL, project_details TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'new', email_sent INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT (datetime('now')) )"));
 const inserted = await db.insert(quoteRequests).values({
  firstName:data.firstName,lastName:data.lastName,phone:data.phone,email:data.email,city:data.city,
  flooringType:data.flooringType,area:data.area,installation:data.installation,projectDetails:data.projectDetails
 }).returning({id:quoteRequests.id});
 const id = inserted[0]?.id;
 let emailSent = false;
 const apiKey = process.env.RESEND_API_KEY;
 if (apiKey) {
  const lines = ["Name: "+data.firstName+" "+data.lastName,"Email: "+data.email,"Phone: "+data.phone,"City: "+data.city,"Flooring: "+data.flooringType,"Area: "+data.area,"Service: "+data.installation,"Project details: "+(data.projectDetails || "Not provided"),"Request ID: "+id];
  try {
   const response = await fetch("https://api.resend.com/emails", {
    method:"POST",headers:{Authorization:"Bearer "+apiKey,"Content-Type":"application/json"},
    body:JSON.stringify({from:process.env.RESEND_FROM_EMAIL || "Versatile Flooring <onboarding@resend.dev>",to:["info@versatileflooring.ca"],subject:"New flooring quote request #"+id,text:lines.join("\n"),reply_to:data.email})
   });
   emailSent = response.ok;
   if (!response.ok) console.error("Quote notification email failed:",await response.text());
  } catch(error) { console.error("Quote notification email failed:",error); }
  if(emailSent && id) await db.update(quoteRequests).set({emailSent:1}).where(eq(quoteRequests.id,id)).run();
 }
 return {success:true,id,emailSent};
}
export async function listQuoteRequests() {
 await requireAdmin();
 const requests = await db.select().from(quoteRequests).orderBy(desc(quoteRequests.createdAt)).all();
 return {requests,total:requests.length};
}
export async function updateQuoteRequestStatus(args:{data:{id:number;status:"new"|"contacted"|"quoted"|"completed"}}) {
 await requireAdmin();
 const data=z.object({id:z.number().int().positive(),status:z.enum(["new","contacted","quoted","completed"])}).parse(args.data);
 await db.update(quoteRequests).set({status:data.status}).where(eq(quoteRequests.id,data.id)).run();
 return {success:true};
}
