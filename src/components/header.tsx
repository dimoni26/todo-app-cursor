export default function Header() {
  return (
    <header className="w-full border-b border-border bg-card sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-4 sm:py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">✓ TaskMaster</h1>
            <p className="text-muted-foreground text-sm mt-1">Organize your tasks and boost productivity</p>
          </div>
          <div className="text-4xl">📝</div>
        </div>
      </div>
    </header>
  )
}
