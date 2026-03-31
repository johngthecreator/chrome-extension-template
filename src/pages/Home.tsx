export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center flex-1 gap-4 p-6">
      <h1 className="text-2xl font-semibold">Chrome Extension Template</h1>
      <p className="text-muted-foreground text-sm">
        Edit <code className="font-mono bg-muted px-1 py-0.5 rounded">src/pages/Home.tsx</code> to get started.
      </p>
      <a
        href="https://johngorriceta.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-primary underline underline-offset-4"
      >
        johngorriceta.com
      </a>
    </main>
  );
}
