export default function ErrorPage({ status = 500 }: { status?: number }) {
  // Render a 404 not found page
  if (status === 404) {
    return <h1>404 - Page not found</h1>;
  }

  return <h1>Oh no...</h1>;
}
