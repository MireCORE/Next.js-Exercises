type RouteContext = {
  params: Promise<{
    username: string;
  }>;
};

export async function GET(
  _request: Request,
  { params }: RouteContext,
) {
  const { username } = await params;

  return Response.json({ username });
}
