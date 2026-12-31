import { NextResponse } from "next/server";

import { registerUser } from "@/services/auth.service";
import { registerSchema } from "@/validations/auth.validation";

export async function POST(
  req: Request
) {
  try {
    const body = await req.json();

    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: parsed.error.issues[0].message },
        { status: 400 },
      );
    }
    const { fullName, email, password } = parsed.data;
    const user = await registerUser(fullName, email, password);

    return NextResponse.json({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong",
      },
      {
        status: 400,
      }
    );
  }
}