import { Menu } from 'lucide-react';

interface HeaderProps {
  title: React.ReactNode;
  right?: React.ReactNode;
}

export function Header({ title, right }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-white sticky top-0 z-10">
      <button className="p-2 -ml-2 text-gray-700 hover:bg-gray-50 rounded-full">
        <Menu className="w-5 h-5" />
      </button>
      <div className="font-semibold text-base">{title}</div>
      <div className="flex items-center gap-2">{right}</div>
    </header>
  );
}
