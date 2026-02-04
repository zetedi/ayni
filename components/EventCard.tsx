import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, MapPin } from 'lucide-react';
import { Event } from '../types';

interface EventCardProps {
  event: Event;
}

export const EventCard = ({ event }: EventCardProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (event.images.length <= 1) return;
    setCurrentImageIndex((prev) => (prev + 1) % event.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (event.images.length <= 1) return;
    setCurrentImageIndex((prev) => (prev - 1 + event.images.length) % event.images.length);
  };

  return (
    <div className="flex flex-col rounded-xl border border-honey/20 hover:shadow-xl transition-all duration-300 bg-shadow/50 backdrop-blur-sm group shadow-sm overflow-hidden">
      {event.images.length > 0 && (
        <div className="h-64 relative group/image">
          <div
            className="w-full h-full bg-cover bg-center transition-all duration-500"
            style={{ backgroundImage: `url(${event.images[currentImageIndex]})` }}
          ></div>

          {event.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-shadow/70 text-honey p-2 rounded-full opacity-0 group-hover/image:opacity-100 hover:bg-shadow transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-shadow/70 text-honey p-2 rounded-full opacity-0 group-hover/image:opacity-100 hover:bg-shadow transition-all"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          {event.images.length > 1 && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {event.images.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full shadow-sm transition-colors ${
                    idx === currentImageIndex ? 'bg-honey' : 'bg-honey/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-['Antic_Didone'] text-2xl text-honey mb-2">
          {event.title}
        </h3>

        {event.subtitle && (
          <p className="text-honey/80 text-sm mb-3">
            {event.subtitle}
          </p>
        )}

        <p className="text-honey/70 mb-4 flex-1">
          {event.description}
        </p>

        <div className="flex flex-wrap gap-4 text-sm text-honey/60">
          {event.date && (
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{event.date}</span>
            </div>
          )}
          {event.location && (
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>{event.location}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
