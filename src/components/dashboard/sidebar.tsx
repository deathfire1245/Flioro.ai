'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid,
  Workflow,
  Users,
  Mail,
  CreditCard,
  Plug,
  Settings,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const navItems = [
  { href: '/dashboard', icon: LayoutGrid, label: 'Dashboard' },
  { href: '/dashboard/workflows', icon: Workflow, label: 'Workflows' },
  { href: '/dashboard/leads', icon: Users, label: 'Leads' },
  { href: '/dashboard/email-activity', icon: Mail, label: 'Email Activity' },
  { href: '/dashboard/tokens-billing', icon: CreditCard, label: 'Tokens & Billing' },
  { href: '/dashboard/api-connections', icon: Plug, label: 'API Connections' },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);

  return (
    <TooltipProvider>
      <aside
        className={cn(
          'relative flex h-dvh flex-col border-r bg-background transition-all duration-300 ease-in-out',
          isCollapsed ? 'w-20' : 'w-64'
        )}
      >
        <div className={cn('flex h-16 items-center border-b px-6', isCollapsed && 'justify-center')}>
            {!isCollapsed ? <Logo /> : <Link href="/dashboard"><Workflow className="h-8 w-8"/></Link>}
        </div>

        <nav className="flex-1 space-y-2 p-4">
          {navItems.map((item) => (
            <Tooltip key={item.href} delayDuration={0}>
                 <TooltipTrigger asChild>
                    <Link href={item.href}>
                         <Button
                            variant={pathname === item.href ? 'secondary' : 'ghost'}
                            className={cn('w-full', isCollapsed ? 'justify-center' : 'justify-start')}
                        >
                            <item.icon className="h-5 w-5" />
                            {!isCollapsed && <span className="ml-4">{item.label}</span>}
                            <span className="sr-only">{item.label}</span>
                        </Button>
                    </Link>
                 </TooltipTrigger>
                 {isCollapsed && <TooltipContent side="right">{item.label}</TooltipContent>}
            </Tooltip>
          ))}
        </nav>
        
        <div className="mt-auto border-t p-4">
           <Button variant="ghost" onClick={toggleSidebar} className="w-full justify-center">
               {isCollapsed ? <ChevronsRight className="h-5 w-5" /> : <ChevronsLeft className="h-5 w-5" />}
               <span className="sr-only">Toggle sidebar</span>
           </Button>
        </div>
      </aside>
    </TooltipProvider>
  );
}
