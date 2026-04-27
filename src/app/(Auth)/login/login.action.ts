"use server";

import { cookies } from "next/headers";
import { loginDataType } from "./login.schema";

export async function LoginAction(values: loginDataType) {
  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/auth/signin",
    {
      body: JSON.stringify(values),
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  const finalres = await res.json();
  console.log("finalres", finalres);
  const MyCookies = await cookies();
  MyCookies.set("token", finalres.token,{
    httpOnly: true, 
    secure: true , 
    sameSite: "strict"
  });
  return { ok: res.ok, message: finalres.message };
}
