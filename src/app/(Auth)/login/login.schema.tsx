import * as zod from"zod"

export const loginschema = zod.object({
  
  email: zod.string().email("Enter Your Email"),
  password: zod.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/ , "Minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"),
  
})
export  type loginDataType = zod.infer<typeof  loginschema>  