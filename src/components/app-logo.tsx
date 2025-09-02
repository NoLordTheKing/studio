import Image from 'next/image';
import type { FC } from 'react';

export const AppLogo: FC = () => {
  return (
    <div className="flex items-center gap-2.5 px-2">
      <Image src="/icon.svg" alt="AttendAI logo" width={32} height={32} />
      <h1 className="text-lg font-bold text-primary tracking-tight">AttendAI</h1>
    </div>
  );
};
