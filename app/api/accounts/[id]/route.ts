import { accounts } from "../../../lib/accounts";

// GET /api/accounts/1 – один счёт; 404, если счёта нет
export async function GET(
  _request: Request,
  ctx: RouteContext<"/api/accounts/[id]">,
) {
  const { id } = await ctx.params;
  const account = accounts.find((a) => a.id === Number(id));

  if (!account) {
    return Response.json({ error: "Счёт не найден" }, { status: 404 });
  }

  return Response.json(account);
}
