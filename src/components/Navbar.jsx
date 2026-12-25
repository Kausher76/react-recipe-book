import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Moon, Search, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const CUISINES = ['Indian', 'American', 'British', 'Chinese', 'Thai'];

const Navbar = () => {
  const navigate = useNavigate();
  // Initial value is set by the script in index.html
  const [dark, setDark] = useState(document.documentElement.classList.contains('dark'));
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    document.querySelector('meta[name="theme-color"]').content = dark ? '#0a0a0a' : '#ffffff';
  }, [dark]);
  const toggleTheme = () => {
    setDark(!dark);
    try {
      localStorage.setItem('theme', dark ? 'light' : 'dark');
    } catch {
      // Storage blocked: the choice lasts until reload
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const query = new FormData(e.target).get('q').trim();
    if (query) navigate(`/search/${encodeURIComponent(query)}`);
  };

  return (
    <header className="z-10 bg-background lg:sticky lg:top-0">
      <div className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 px-4 py-4 md:px-8 lg:grid-cols-[auto_minmax(0,1fr)_auto_auto] lg:px-10">
        <Link to="/" className="justify-self-start text-lg font-medium tracking-tight">
          Recipe Book
        </Link>
        <form
          role="search"
          onSubmit={handleSubmit}
          className="relative order-1 col-span-2 lg:order-none lg:col-span-1 lg:max-w-lg"
        >
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            name="q"
            type="search"
            placeholder="Search recipes"
            aria-label="Search recipes"
            className="h-10 border-transparent bg-muted pl-9 dark:bg-muted"
          />
        </form>
        <nav
          aria-label="Cuisines"
          className="order-2 col-span-2 -mx-2 flex gap-1 overflow-x-auto p-1 [scrollbar-width:none] lg:order-none lg:col-span-1 lg:mx-0"
        >
          {CUISINES.map((c) => (
            <Button
              key={c}
              asChild
              variant="ghost"
              size="lg"
              className="font-normal text-muted-foreground hover:bg-transparent aria-[current=page]:text-foreground aria-[current=page]:underline aria-[current=page]:underline-offset-8 dark:hover:bg-transparent"
            >
              <NavLink to={`/category/${c.toLowerCase()}`}>{c}</NavLink>
            </Button>
          ))}
        </nav>
        <Button
          variant="ghost"
          size="icon"
          className="size-10"
          onClick={toggleTheme}
          aria-label="Dark mode"
          aria-pressed={dark}
          title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? <Sun /> : <Moon />}
        </Button>
      </div>
    </header>
  );
};

export default Navbar;
