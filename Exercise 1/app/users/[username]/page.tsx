type PageProps = {
  params: Promise<{
    username: string;
  }>;
};

export default async function UserPage({ params }: PageProps) {
  const { username } = await params;

  return (
    <main>
      <h1>Welcome, {username}</h1>
      <p>The username above was read from the dynamic URL segment.</p>
    </main>
  );
}
