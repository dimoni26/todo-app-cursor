export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-border bg-card mt-12 sm:mt-16">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground">TaskMaster</h3>
            <p className="text-muted-foreground text-sm mt-1">Your personal task management companion</p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              About
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Help
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Contact
            </a>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8">
          <p className="text-muted-foreground text-sm text-center">© {currentYear} TaskMaster. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
