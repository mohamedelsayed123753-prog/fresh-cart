import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const nextAuthConfig: NextAuthOptions = {
  providers: [
    Credentials({
      name: "freshcart",
      credentials: {
        email: { placeholder: "Enter Your Email" },
        password: {},
      },
      async authorize(Credentials) {
        const res = await fetch(
          "https://ecommerce.routemisr.com/api/v1/auth/signin",
          {
            body: JSON.stringify(Credentials),
            method: "post",
            headers: {
              "Content-Type": "application/json",
            },
          },
        )
        const finalres = await res.json();
        console.log("finalres", finalres);
        if (finalres.message === "success") {
          return {
            id: "1",
            name: finalres.name,
            email: finalres.email,
            realTokenFromBackend: finalres.token,
          };
        }

        return null;
      },
    }),
  ],

  pages: {
    signIn: "/login",
    
  },

  callbacks: {
    jwt(params) {
      if (params.user) {
        params.token.realTokenFromBackend = params.user.realTokenFromBackend;
      
      }
         
      console.log("params from mody", params);
      return params.token;
    },
    session(params) {
      console.log("params from session", params);

      return params.session;
    },
  },
  
};

// secret: process.env.BETTER_AUTH_SECRET
