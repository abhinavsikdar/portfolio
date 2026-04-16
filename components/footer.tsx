export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-semibold mb-2">Abhinav Sikdar</h3>
          <p className="text-muted-foreground text-sm">
            Student · Problem Solver · Builder
          </p>
        </div>
        <div className="text-right">
          <p className="text-muted-foreground text-sm mb-1">
            © 2026 Abhinav Sikdar. All rights reserved.
          </p>
          <p className="text-muted-foreground/60 text-sm">
            Built with passion and attention to detail
          </p>
        </div>
      </div>
    </footer>
  )
}
