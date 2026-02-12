import Image from 'next/image';
import { cn } from '@/lib/utils';
import mascot from '@/app/mascot.png';

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center font-bold", className)}>
      <Image src={mascot} alt="Flioro mascot" width={40} height={40} />
      <span className="ml-2 font-headline text-xl text-foreground">Flioro</span>
    </div>
  );
}
