
        import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Input, Switch, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button, Badge, Avatar } from "@heroui/react";
import { HomeIcon, UserIcon, ChatBubbleLeftIcon, Cog6ToothIcon, BellIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [notifications, setNotifications] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  const handleThemeToggle = (val) => {
  setIsDark(val);
  };

  useEffect(() => {
  // Apply theme to root
  const root = document.documentElement;
  if (isDark) {
  root.removeAttribute('data-theme');
  } else {
  root.setAttribute('data-theme', 'light');
  }
  }, [isDark]);

  useEffect(() => {
  // Example: reset menu on route change
  setIsMenuOpen(false);
  }, [location.pathname]);
        return (
            <div className="min-h-screen w-full bg-[var(--color-background)] text-[var(--color-text)] flex">
    {/* Sidebar */}
    <aside className="hidden md:flex md:w-72 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)]/60 backdrop-blur-md">
    <div className="flex items-center gap-2 p-5 border-b border-[var(--color-border)]">
    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] shadow-primary" />
    <span className="text-lg font-semibold text-[var(--color-text)]">Doctor's AI Assistant</span>
    </div>
    <nav className="flex-1 p-3">
    <ul className="space-y-1">
    <li>
    <NavLink to="/dashboard" activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary)]" className="flex items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-[var(--color-primary)]/10 text-[var(--color-text)]">
    <HomeIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Dashboard</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/patients" activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary)]" className="flex items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-[var(--color-primary)]/10 text-[var(--color-text)]">
    <UserIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Patients</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/calls" activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary)]" className="flex items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-[var(--color-primary)]/10 text-[var(--color-text)]">
    <ChatBubbleLeftIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Calls</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/settings" activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary)]" className="flex items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-[var(--color-primary)]/10 text-[var(--color-text)]">
    <Cog6ToothIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Settings</span>
    </NavLink>
    </li>
    </ul>
    </nav>
    <div className="p-4 border-t border-[var(--color-border)]">
    <div className="rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
    <p className="text-sm text-[var(--color-text)]">Tip: Use the global search to quickly find patients and calls.</p>
    </div>
    </div>
    </aside>

    {/* Main area */}
    <div className="flex-1 flex flex-col min-w-0">
    {/* Header Bar */}
    <Navbar maxWidth="xl" className="sticky top-0 z-40 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
    <NavbarContent justify="start" className="md:hidden">
    <NavbarMenuToggle className="text-[var(--color-text)]" onClick={() => setIsMenuOpen(!isMenuOpen)} />
    <NavbarBrand>
    <span className="text-[var(--color-text)] font-semibold">Doctor's AI Assistant</span>
    </NavbarBrand>
    </NavbarContent>

    <NavbarContent className="hidden md:flex" justify="start">
    <NavbarItem className="w-96 max-w-full">
    <Input
    aria-label="Search all"
    placeholder="Search patients, calls, and more..."
    value={search}
    onValueChange={setSearch}
    classNames={{
    inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    </NavbarItem>
    </NavbarContent>

    <NavbarContent justify="end" className="gap-3">
    <NavbarItem className="hidden md:flex">
    <Switch
    isSelected={isDark}
    onValueChange={handleThemeToggle}
    size="sm"
    thumbIcon={({isSelected, className}) => isSelected ? <span className={`inline-block ${className}`}><span className="w-3 h-3 rounded-full bg-[var(--color-text)] inline-block" /></span> : <span className={`inline-block ${className}`}><span className="w-3 h-3 rounded-full bg-[var(--color-text)] inline-block" /></span>}
    >
    <span className="text-[var(--color-text)] text-sm">{isDark ? 'Dark' : 'Light'}</span>
    </Switch>
    </NavbarItem>
    <NavbarItem>
    <Dropdown>
    <DropdownTrigger>
    <Badge content={notifications} color="danger">
    <Button variant="light" className="rounded-full min-w-0 w-10 h-10 p-0 bg-[var(--color-surface)] border border-[var(--color-border)]">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    </Badge>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[220px]" }}>
    <DropdownItem key="n1" className="text-[var(--color-text)]">No new notifications</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarItem>
    <NavbarItem>
    <Dropdown>
    <DropdownTrigger>
    <Button variant="light" className="rounded-full p-0 bg-[var(--color-surface)] border border-[var(--color-border)]">
    <div className="flex items-center gap-2 px-2">
    <Avatar size="sm" className="w-7 h-7" />
    <span className="hidden lg:inline text-[var(--color-text)] text-sm">You</span>
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[200px]" }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]">Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
    <DropdownItem key="logout" className="text-[var(--color-text)]" color="danger">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarItem>
    </NavbarContent>

    <NavbarMenu className="md:hidden bg-[var(--color-surface)]/80 backdrop-blur-md border-t border-[var(--color-border)]">
    <NavbarMenuItem>
    <div className="px-2 py-2">
    <Input
    aria-label="Search all"
    placeholder="Search patients, calls, and more..."
    value={search}
    onValueChange={setSearch}
    classNames={{
    inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    </div>
    </NavbarMenuItem>
    <NavbarMenuItem>
    <NavLink to="/dashboard" className="flex items-center gap-3 rounded-xl px-3 py-2 text-[var(--color-text)]">
    <HomeIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Dashboard</span>
    </NavLink>
    </NavbarMenuItem>
    <NavbarMenuItem>
    <NavLink to="/patients" className="flex items-center gap-3 rounded-xl px-3 py-2 text-[var(--color-text)]">
    <UserIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Patients</span>
    </NavLink>
    </NavbarMenuItem>
    <NavbarMenuItem>
    <NavLink to="/calls" className="flex items-center gap-3 rounded-xl px-3 py-2 text-[var(--color-text)]">
    <ChatBubbleLeftIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Calls</span>
    </NavLink>
    </NavbarMenuItem>
    <NavbarMenuItem>
    <NavLink to="/settings" className="flex items-center gap-3 rounded-xl px-3 py-2 text-[var(--color-text)]">
    <Cog6ToothIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Settings</span>
    </NavLink>
    </NavbarMenuItem>
    </NavbarMenu>
    </Navbar>

    {/* Content area */}
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
    {children}
    </main>
    </div>
    </div>
        );
        }
