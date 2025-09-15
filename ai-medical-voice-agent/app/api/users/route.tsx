import React from "react";
import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { currentUser, EmailAddress } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { a } from "motion/react-client";
import { NextRequest, NextResponse } from "next/server";
import { use } from "react";


// export async function POST(req: NextRequest){
//     const user = await currentUser();
//     try {
//         // Check if user exists
//         const users = await db.select().from(usersTable)
//         //@ts-ignore
//         .where(eq(usersTable.email, user?.primaryEmailAddress?.emailAddress));
//         // if not, create a new user 
//         if(users.length==0){
//             const newUser = await db.insert(usersTable).values({
//                 name: user?.fullName || "No Name",
//                 email: user?.primaryEmailAddress?.emailAddress || "",
//                 credits: 10
//                 //@ts-ignore
//             }).returning({usersTable});
//         return NextResponse.json(newUser[0]?.usersTable);
//         }
//         return NextResponse.json(users[0]);
        
//     } catch (e) {
//         return NextResponse.json(e);
//     }
// }
export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("Received body:", body);

    // do something with body, e.g. save to DB
    return NextResponse.json({ success: true, user: body });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
export async function GET(req: NextRequest) {
    const user = await currentUser();
    if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const email = user?.primaryEmailAddress?.emailAddress;
        if (!email) {
            return NextResponse.json({ error: "User email not found" }, { status: 400 });
        }
        const users = await db.select().from(usersTable).where(eq(usersTable.email, email));
        if (users.length === 0) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        return NextResponse.json(users[0]);
    } catch (err) {
        console.error("API error:", err);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}   
// export async function GET(req: NextRequest){
//     const user = await currentUser();
//     if(!user){
//         return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }
//     try {
//         const users = await db.select().from(usersTable).where(eq(usersTable.email, user?.primaryEmailAddress?.emailAddress));
//         if (users.length === 0) {
//             return NextResponse.json({ error: "User not found" }, { status: 404 });
//         }
//         return NextResponse.json(users[0]);
//     } catch (err) {
//         console.error("API error:", err);
//         return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
//     }
// }