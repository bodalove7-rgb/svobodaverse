import { assertSameOrigin, FamilyCoreError, familyCoreErrorResponse, guestTables, tokenHash, noStoreJson, parseBody, requireFamilyText } from "@/app/lib/family-core";
export const runtime="edge";
export async function POST(request:Request) { try {
 assertSameOrigin(request);
 const label=requireFamilyText((await parseBody(request)).name,"Your display name",40);
 if(label.length<2) throw new FamilyCoreError(400,"Please use at least two characters for your name.");
 const db=await guestTables(), now=Date.now(), window=Math.floor(now/60000);
 const bucket="join:"+await tokenHash(request.headers.get("cf-connecting-ip")||"unknown");
 await db.prepare("INSERT INTO family_guest_rates VALUES (?,?,1) ON CONFLICT(bucket) DO UPDATE SET count=CASE WHEN window=excluded.window THEN count+1 ELSE 1 END,window=excluded.window").bind(bucket,window).run();
 const rate=await db.prepare("SELECT count FROM family_guest_rates WHERE bucket=?").bind(bucket).first<{count:number}>();
 if((rate?.count||0)>10) throw new FamilyCoreError(429,"Please wait a minute before joining again.");
 const bytes=crypto.getRandomValues(new Uint8Array(32)), token=Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
 await db.prepare("DELETE FROM family_guest_sessions WHERE expires<?").bind(now).run();
 await db.prepare("INSERT INTO family_guest_sessions VALUES (?,?,?,?)").bind(await tokenHash(token),"guest-"+crypto.randomUUID(),label,now+30*86400000).run();
 return noStoreJson({label,message:"Welcome. Shared family cards and notes are ready; no email is needed."},{headers:{"Set-Cookie":`svx_family_guest=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=2592000${new URL(request.url).protocol==="https:"?"; Secure":""}`}});
 } catch(e) {return familyCoreErrorResponse(e);} }
