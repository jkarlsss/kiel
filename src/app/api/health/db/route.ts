import { checkDatabaseConnection } from "@/lib/db";

export async function GET() {
  try {
    const database = await checkDatabaseConnection();

    return Response.json({ status: "ok", database });
  } catch {
    return Response.json(
      { status: "error", message: "Database connection failed." },
      { status: 503 },
    );
  }
}
