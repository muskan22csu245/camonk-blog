import { Button } from './ui/button';

interface HeaderProps {
  onCreateClick: () => void;
}

export function Header({ onCreateClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-center justify-between py-4">
          <div className="text-base font-bold text-slate-900 tracking-tight">
            CA Monk
          </div>

          <nav className="hidden sm:flex items-center gap-8 text-sm text-slate-600">
            <a href="#" className="hover:text-slate-900 transition-colors font-medium">Articles</a>
            <a href="#" className="hover:text-slate-900 transition-colors font-medium">Resources</a>
            <a href="#" className="hover:text-slate-900 transition-colors font-medium">About</a>
          </nav>

          <Button
            onClick={onCreateClick}
            size="sm"
            className="bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-all duration-200"
          >
            New Article
          </Button>
        </div>
      </div>
    </header>
  );
}
