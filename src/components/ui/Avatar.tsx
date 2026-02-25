import { cn } from '@/lib/utils';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  hasStory?: boolean;
  className?: string;
}

export function Avatar({ src, alt, size = 'md', hasStory = false, className }: AvatarProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  const ringSize = {
    sm: 'p-[2px]',
    md: 'p-[2px]',
    lg: 'p-[3px]',
    xl: 'p-[4px]',
  };

  return (
    <div className={cn('relative inline-block', className)}>
      <div
        className={cn(
          'rounded-full flex items-center justify-center',
          hasStory ? 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600' : 'bg-transparent',
          ringSize[size]
        )}
      >
        <div className="bg-white rounded-full p-[2px] w-full h-full flex items-center justify-center overflow-hidden">
             <img
                src={src}
                alt={alt}
                className={cn('rounded-full object-cover w-full h-full')}
                referrerPolicy="no-referrer"
              />
        </div>
      </div>
    </div>
  );
}
