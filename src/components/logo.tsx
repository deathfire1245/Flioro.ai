import { Bot } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center font-bold", className)}>
      <div className="p-1.5 bg-primary rounded-md">
        <Bot className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="ml-2 font-headline text-xl text-foreground">LeadFlow AI</span>
    </div>
  );
}
