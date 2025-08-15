import LEADS from "./leads.json";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const search = searchParams.get("search");
  const status = searchParams.get("status");
  const page = Number(searchParams.get("page") || 1);
  const limit = Number(searchParams.get("limit") || 10);

  console.log({ search, status, page, limit });

  let data = LEADS;

  if (search) {
    data = data.filter((lead) =>
      lead.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (status) {
    data = data.filter((lead) => lead.status === status);
  }

  const totalCount = data.length;

  data = data.slice((page - 1) * limit, page * limit);

  return Response.json({
    message: "Success",
    data,
    totalCount,
  });
}
