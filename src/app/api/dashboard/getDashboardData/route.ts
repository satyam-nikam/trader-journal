import { getAuthenticatedUser, UnauthorizedError } from "@/lib/auth";
import { getDashboard } from "@/services/dashboard.service";
import { DASHBOARD_FILTERS } from "@/types/dashboard.types";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { userId } = getAuthenticatedUser(req);
    const param = req.nextUrl.searchParams.get("filter");
    const filter = DASHBOARD_FILTERS.find((f) => f === param) ?? "30days";
    return NextResponse.json({ success: true, ...(await getDashboard(userId, filter)) });
  } catch (error) {
    const unauthorized = error instanceof UnauthorizedError;
    if (!unauthorized) console.error(error);
    return NextResponse.json(
      { success: false, message: unauthorized ? "Unauthorized" : "Unable to load dashboard" },
      { status: unauthorized ? 401 : 500 },
    );
  }
}
