import { headers } from "next/headers";
import jwt from "jsonwebtoken";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }
  const { email, name, role } = session.user;
  const token = jwt.sign({ email, name, role }, process.env.JWT_SECRET, { expiresIn: "1h" });
  return Response.json({ token });
}
