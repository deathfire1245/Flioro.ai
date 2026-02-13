import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import Link from 'next/link';
import { LogOut, Menu } from 'lucide-react';
import Image from 'next/image';
import Sidebar from '@/components/dashboard/sidebar';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import mascot from '@/app/mascot.png';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh w-full md:grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr]">
      <div className="hidden border-r bg-background md:block">
        <Sidebar />
      </div>
      <div className="flex flex-col">
        <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
                <Sidebar />
            </SheetContent>
          </Sheet>
          
          <div className="flex w-full items-center justify-end gap-4">
            <div className="flex items-center gap-2 rounded-md border bg-secondary px-3 py-1.5 text-sm font-medium">
                <Image src={mascot} alt="Token" width={20} height={20} />
                <span className="font-semibold">180</span>
            </div>
            <Avatar>
              <Image src="https://picsum.photos/seed/user-avatar/40/40" alt="User avatar" width={40} height={40} />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <Button variant="ghost" size="icon" asChild>
              <Link href="/">
                <LogOut className="h-4 w-4" />
                <span className="sr-only">Logout</span>
              </Link>
            </Button>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
