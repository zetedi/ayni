import { useState, useEffect } from 'react';
import { User } from 'lucide-react';

interface AvatarProps {
  photoURL: string | null | undefined;
  displayName: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Avatar = ({ photoURL, displayName, size = 'md' }: AvatarProps) => {
  const [imageError, setImageError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 32
  };

  useEffect(() => {
    if (photoURL) {
      // Remove size parameters that might cause issues and add referrer policy
      let cleanedURL = photoURL;

      // For Google profile photos, modify the size parameter to reduce rate limiting
      if (photoURL.includes('googleusercontent.com')) {
        // Replace size parameter or add a smaller size
        cleanedURL = photoURL.replace(/=s\d+-c$/, '=s200-c');
        if (!cleanedURL.includes('=s')) {
          cleanedURL += '?sz=200';
        }
      }

      setImageSrc(cleanedURL);
      setImageError(false);
    }
  }, [photoURL]);

  const handleImageError = () => {
    console.warn('Avatar image failed to load:', imageSrc);
    setImageError(true);
  };

  // Show image if we have a valid imageSrc and no error
  if (imageSrc && !imageError) {
    return (
      <img
        src={imageSrc}
        alt={displayName}
        onError={handleImageError}
        className={`${sizeClasses[size]} rounded-full object-cover border-2 border-honey flex-shrink-0`}
        referrerPolicy="no-referrer"
        loading="lazy"
      />
    );
  }

  // Fallback to icon or initials
  const initials = displayName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className={`${sizeClasses[size]} rounded-full bg-honey flex items-center justify-center border-2 border-honey flex-shrink-0`}>
      {initials ? (
        <span className="text-shadow font-bold text-sm">{initials}</span>
      ) : (
        <User size={iconSizes[size]} className="text-shadow" />
      )}
    </div>
  );
};
