import * as z from "zod";

export const signUpSchema = z
  .object({
    name: z
      .string()
      .nonempty({ message: "Name is required" })
      .min(3, { message: "Name must be at least 3 characters long" })
      .max(20, { message: "Name must be at most 20 characters long" }),
    username: z
      .string()
      .nonempty({ message: "Username is required" })
      .regex(/^[a-zA-Z0-9_]+$/, {
        message: "Username can only contain letters, numbers, and underscores",
      })
      .min(3, { message: "Username must be at least 3 characters long" })
      .max(30, { message: "Username must be at most 30 characters long" }),
    email: z.string().email({ message: "Invalid email address" }),
    dateOfBirth: z
      .string()
      .nonempty({ message: "Date of Birth is required" })
      .refine(
        (value) => {
          const birthDate = new Date(value);
          const today = new Date();

          const age = today.getFullYear() - birthDate.getFullYear();
          const hasHadBirthday =
            today.getMonth() > birthDate.getMonth() ||
            (today.getMonth() === birthDate.getMonth() &&
              today.getDate() >= birthDate.getDate());
          return age > 18 || (age === 18 && hasHadBirthday);
        },
        {
          message: "You must be at least 18 years old",
        },
      ),
    gender: z.string().nonempty({ message: "Gender is required" }),
    password: z
      .string()
      .nonempty({ message: "Password is required" })
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        {
          message:
            "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character",
        },
      ),
    rePassword: z
      .string()
      .nonempty({ message: "Confirm Password is required" }),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });
type SignUpFormData = z.infer<typeof signUpSchema>;

export const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().nonempty({ message: "Password is required" }),
});
type LoginFormData = z.infer<typeof loginSchema>;

export const changePasswordSchema = z.object({
  password: z.string().nonempty({ message: "Password is required" }),
  newPassword: z
    .string()
    .nonempty({ message: "New Password is required" })
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      {
        message:
          "New Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character",
      },
    ),
});
type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;

export type { ChangePasswordFormData, SignUpFormData, LoginFormData };
