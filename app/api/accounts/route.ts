import { accounts } from "../../lib/accounts";

// GET /api/accounts            – список счетов
// GET /api/accounts?search=морг – поиск по номеру или владельцу
export async function GET(request: Request) {
  const search = new URL(request.url).searchParams.get("search")?.trim().toLowerCase();

  const result = search
    ? accounts.filter(
        (a) =>
          a.ownerName.toLowerCase().includes(search) ||
          a.number.toLowerCase().includes(search),
      )
    : accounts;

  return Response.json(result);
}
