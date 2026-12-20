type PageProps = {
  params: Promise<{
    slug?: string[];
  }>;
};

export default async function BlogPage({ params }: PageProps) {
  const { slug } = await params;
  const visitedPath = slug?.join("/") ?? "";

  return (
    <main>
      <h1>You visited: /{visitedPath}</h1>
      <p>
        Try <code>/blog</code>, <code>/blog/news</code>, or
        <code> /blog/news/nextjs</code>.
      </p>
    </main>
  );
}
