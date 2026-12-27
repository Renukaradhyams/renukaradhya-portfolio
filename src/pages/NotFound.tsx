const NotFound = () => (
  <main className="wrap flex min-h-screen flex-col items-start justify-center">
    <h1 className="section-title">This page doesn't exist</h1>
    <p className="mt-4 text-muted-foreground">The link may be old or mistyped.</p>
    <a href="/" className="btn btn-primary mt-8">Go to the portfolio</a>
  </main>
);

export default NotFound;
