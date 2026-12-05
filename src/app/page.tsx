export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 bg-background px-gutter py-section text-foreground">
      <p className="font-mono text-sm text-muted-foreground">
        Design tokens · TASK-006
      </p>
      <h1 className="font-display text-4xl font-medium tracking-tight">
        Portfólio
      </h1>
      <p className="text-primary">bg-background · text-foreground · primary</p>
    </main>
  );
}
