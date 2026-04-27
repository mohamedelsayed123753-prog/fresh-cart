import * as zod from"zod"

export const signupschema = zod.object({
  name: zod.string().min(1, "Please Enter Your Name"),
  email: zod.string().email("Enter Your Email"),
  password: zod.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/ , "Minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"),
  rePassword: zod.string().min(1, "Please confirm your password"),
  phone: zod.string().min(1, "Please enter your phone number")
}).refine((data) => data.password === data.rePassword, {
  message: "Passwords do not match",
  path: ["rePassword"], 
});

export  type SignUpDataType = zod.infer<typeof  signupschema>  