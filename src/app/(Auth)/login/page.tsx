"use client";

import MyInput from "@/app/_components/MyInput";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Controller, useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { loginDataType, loginschema } from "./login.schema";
import { LoginAction } from "./login.action";
import { signIn } from "next-auth/react";

export default function Signup() {
  const router = useRouter()
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },

    resolver: zodResolver(loginschema)
  });

  async function  handlelogin(values : loginDataType) {
    console.log("values", values);
    // const { ok: LoginOk } = await LoginAction(values);
    // if(LoginOk) {
    //   toast.success("Sign in Done" , {
    //     position: "top-center" , 
    //     richColors: true
    //   })
    //   router.push("/")
    // }

    // else {
    //   toast.error("oops sign in error" , {
    //     position: "top-center",
    //     richColors: true
    //   })
    // }

signIn("credentials" , {...values , redirect: true ,  callbackUrl:"/"})



  }
  return (
    <>
      <div className="bg-amber-50 p-3 mx-auto">
        <h1 className=" text-2xl my-3"> Login page</h1>

        <form action="" onSubmit={form.handleSubmit(handlelogin)}>
         

          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>email</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter Your email"
                  autoComplete="off"
                />

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>password</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter Your password"
                  autoComplete="off"
                  type="password"
                />

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Button className="w-full my-4 cursor-pointer text-xl">
            {" "}
            Login Now
          </Button>
        </form>
      </div>
    </>
  );
}
