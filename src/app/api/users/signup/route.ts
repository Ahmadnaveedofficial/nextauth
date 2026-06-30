import { dbConnect } from "@/database/dbConfig";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { sendEmail } from "@/helpers/mailer";
dbConnect();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, email, password } = body;
    console.log(body);

    const user = await User.findOne({ email });
    if (user) {
      return NextResponse.json(
        { message: "User Already Exist" },
        { status: 400 },
      );
    }

    const salt = await await bcryptjs.genSalt(10);
    const hashPassword = await bcryptjs.hash(password, salt);

    const newUser = new User({
      username,
      email,
      password: hashPassword,
    });

    const savedUser = await newUser.save();
    console.log(savedUser);

    const userId=savedUser._id;
    // send verification email

    await sendEmail({ email, emailType: "VERIFY", userId: userId });

    return NextResponse.json({
      message: "User Register Successfully",
      success: true,
      savedUser,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
