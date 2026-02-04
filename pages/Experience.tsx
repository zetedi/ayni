import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Music, Mountain, Coffee, CloudMoon, Handshake, Heart, Sprout, Users, Droplets, Layers, Footprints, Star, MapPin } from 'lucide-react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase.config';
import { Event } from '../types';
import { EventCard } from '../components/EventCard';

const Experience: React.FC = () => {
  const { t } = useLanguage();
  const [communityEvents, setCommunityEvents] = useState<Event[]>([]);

  useEffect(() => {
    const q = query(
      collection(db, 'events'),
      where('published', '==', true),
      orderBy('order', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const eventsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Event[];
      setCommunityEvents(eventsData);
    });

    return unsubscribe;
  }, []);

  const zones = [
    {
      icon: <Music className="w-5 h-5 md:w-8 md:h-8 text-chartreuse" />,
      title: t('events', 'zones.condor.title'),
      description: t('events', 'zones.condor.desc')
    },
    {
      icon: <Mountain className="w-5 h-5 md:w-8 md:h-8 text-oxblood" />,
      title: t('events', 'zones.puma.title'),
      description: t('events', 'zones.puma.desc')
    },
    {
      icon: <Coffee className="w-5 h-5 md:w-8 md:h-8 text-honey" />,
      title: t('events', 'zones.ukhu.title'),
      description: t('events', 'zones.ukhu.desc')
    },
    {
      icon: <CloudMoon className="w-5 h-5 md:w-8 md:h-8 text-turf" />,
      title: t('events', 'zones.garden.title'),
      description: t('events', 'zones.garden.desc')
    }
  ];

  const collaborationTypes = [
    {
      icon: <Users className="w-5 h-5 md:w-8 md:h-8 text-turf" />,
      title: t('activities', 'types.outreach.title'),
      description: t('activities', 'types.outreach.desc')
    },
    {
      icon: <Sprout className="w-5 h-5 md:w-8 md:h-8 text-chartreuse" />,
      title: t('activities', 'types.sustainable.title'),
      description: t('activities', 'types.sustainable.desc')
    },
    {
      icon: <Handshake className="w-5 h-5 md:w-8 md:h-8 text-honey" />,
      title: t('activities', 'types.partnerships.title'),
      description: t('activities', 'types.partnerships.desc')
    },
    {
      icon: <Heart className="w-5 h-5 md:w-8 md:h-8 text-oxblood" />,
      title: t('activities', 'types.volunteer.title'),
      description: t('activities', 'types.volunteer.desc')
    }
  ];

  const excursions = [
    {
      icon: <Mountain className="w-5 h-5 md:w-8 md:h-8 text-honey" />,
      title: t('activities', 'items.pitusiray.title'),
      description: t('activities', 'items.pitusiray.desc')
    },
    {
      icon: <Droplets className="w-5 h-5 md:w-8 md:h-8 text-chartreuse" />,
      title: t('activities', 'items.urco.title'),
      description: t('activities', 'items.urco.desc')
    },
    {
      icon: <Layers className="w-5 h-5 md:w-8 md:h-8 text-oxblood" />,
      title: t('activities', 'items.chinchero.title'),
      description: t('activities', 'items.chinchero.desc')
    },
    {
      icon: <Footprints className="w-5 h-5 md:w-8 md:h-8 text-turf" />,
      title: t('activities', 'items.huchuy.title'),
      description: t('activities', 'items.huchuy.desc')
    },
    {
      icon: <Star className="w-5 h-5 md:w-8 md:h-8 text-honey" />,
      title: t('activities', 'items.pisac.title'),
      description: t('activities', 'items.pisac.desc')
    },
    {
      icon: <MapPin className="w-5 h-5 md:w-8 md:h-8 text-shadow" />,
      title: t('activities', 'items.ollantaytambo.title'),
      description: t('activities', 'items.ollantaytambo.desc')
    }
  ];

  const buttonStyle = "px-5 py-2 md:px-6 md:py-3 bg-[#263238] border border-honey rounded-full text-white font-medium shadow-lg backdrop-blur-sm hover:bg-[#263238]/90 transition-all text-xs md:text-base";

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed relative"
      style={{ backgroundImage: "url('/fire.jpg')" }} 
    >
       {/* Background Opacity Overlay */}
       <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>

      {/* Main Content Wrapper */}
      <div className="relative z-10 pt-28 md:pt-32 pb-12 md:pb-24 px-4 sm:px-6 lg:px-8">
        
         {/* Single Main Card Container */}
         <div className="max-w-7xl mx-auto bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden">
            
            {/* Header Section */}
            <div className="p-6 md:p-12 text-center bg-white/50">
                <h1 className="text-xl md:text-4xl font-serif font-bold text-shadow mb-3 md:mb-6">{t('experience', 'title')}</h1>
                <p className="text-sm md:text-xl text-gray-700 font-medium max-w-3xl mx-auto">
                {t('experience', 'subtitle')}
                </p>
            </div>

            <hr className="border-gray-200" />

            {/* --- EVENTS SECTION --- */}
            
            {/* Featured Event: Powwow */}
            <div className="p-5 md:p-8 lg:p-12">
                 <div className="text-center mb-6 md:mb-10">
                    <h2 className="text-lg md:text-3xl font-serif font-bold text-shadow mb-2 md:mb-4">{t('events', 'title')}</h2>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg bg-shadow text-white flex flex-col-reverse md:grid md:grid-cols-2">
                    <div className="p-6 md:p-10 flex flex-col justify-center">
                        <div className="mb-4 self-start">
                          <div className="inline-block px-3 py-1 md:px-4 md:py-2 rounded-full bg-[#263238] border border-honey backdrop-blur-sm shadow-md">
                            <span className="uppercase tracking-widest text-honey text-[10px] md:text-xs font-bold">
                              {t('events', 'featured.tag')}
                            </span>
                          </div>
                        </div>
                        <h2 className="text-lg md:text-3xl font-serif font-bold mb-2 text-white">{t('events', 'featured.title')}</h2>
                        <h3 className="text-sm md:text-lg text-honey mb-4 md:mb-6 font-medium">{t('events', 'featured.subtitle')}</h3>
                        
                        <div className="space-y-3 md:space-y-4 text-white/90 mb-6 md:mb-8 leading-relaxed text-xs md:text-sm">
                            <p>{t('events', 'featured.p1')}</p>
                            <p>{t('events', 'featured.p2')}</p>
                            <p className="font-bold italic text-honey/90">{t('events', 'featured.cta')}</p>
                        </div>
                        
                        <button className={buttonStyle + " self-start"}>
                            {t('events', 'featured.btn')}
                        </button>
                    </div>
                    {/* Featured event image - powwow.jpg */}
                    <div className="h-32 md:h-full min-h-[150px] md:min-h-auto bg-cover bg-center" style={{ backgroundImage: "url('/powwow.jpg')" }}>
                         <div className="w-full h-full bg-gradient-to-t from-shadow/80 to-transparent flex items-end p-8">
                         </div>
                    </div>
                </div>
            </div>

            {/* Past Events Section */}
            <div className="p-5 md:p-8 lg:p-12 bg-gray-50/50">
                 <div className="text-center mb-6">
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-shadow text-gray-400 uppercase tracking-widest">{t('events', 'past.title')}</h3>
                </div>
                <div className="max-w-4xl mx-auto">
                    <div className="relative rounded-xl overflow-hidden shadow-md bg-white border border-gray-200 flex flex-col sm:flex-row group">
                         
                         {/* Sold Out Badge */}
                        <div className="absolute top-0 right-0 z-20">
                            <div className="bg-oxblood text-white text-xs md:text-sm font-bold px-4 py-1 shadow-md uppercase tracking-wider">
                                {t('events', 'past.ecstatic.soldOut')}
                            </div>
                        </div>

                        <div className="sm:w-1/3 h-40 sm:h-auto bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500" style={{ backgroundImage: "url('/bloom.png')" }}>
                            <div className="absolute inset-0 bg-black/20"></div>
                        </div>
                        <div className="p-6 flex flex-col justify-center sm:w-2/3">
                            <span className="text-xs font-bold text-gray-400 uppercase mb-1">{t('events', 'past.ecstatic.tag')}</span>
                            <h4 className="text-lg md:text-xl font-bold text-shadow mb-1">{t('events', 'past.ecstatic.title')}</h4>
                            <p className="text-sm text-honey font-medium">{t('events', 'past.ecstatic.subtitle')}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Community Events Section */}
            {communityEvents.length > 0 && (
              <div className="p-5 md:p-8 lg:p-12 bg-gray-50/50">
                <div className="text-center mb-6 md:mb-10">
                  <h2 className="text-lg md:text-3xl font-serif font-bold text-shadow mb-2 md:mb-4">
                    Community Events
                  </h2>
                  <p className="text-gray-600 font-medium max-w-2xl mx-auto text-xs md:text-base">
                    Join us for upcoming gatherings, ceremonies, and workshops
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {communityEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>
            )}

             {/* Event Zones Grid */}
            <div className="p-5 md:p-8 lg:p-12">
                <div className="text-center mb-6 md:mb-10">
                    <h2 className="text-lg md:text-3xl font-serif font-bold text-shadow mb-2 md:mb-4">{t('events', 'zonesTitle')}</h2>
                    <p className="text-gray-600 font-medium max-w-2xl mx-auto text-xs md:text-base">{t('events', 'zonesText')}</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                    {zones.map((zone, index) => (
                        <div key={index} className="p-4 md:p-6 rounded-xl border border-gray-200 hover:border-turf/50 hover:shadow-lg transition-all duration-300 bg-white group shadow-sm">
                            <div className="mb-3 md:mb-4 bg-gray-50 w-10 h-10 md:w-16 md:h-16 rounded-full flex items-center justify-center group-hover:bg-turf/10 transition-colors">
                                {zone.icon}
                            </div>
                            <h3 className="text-base md:text-xl font-bold text-shadow mb-2">{zone.title}</h3>
                            <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                                {zone.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

             <hr className="border-gray-200" />

            {/* --- ACTIVITIES SECTION --- */}

            {/* Featured Activity */}
            <div className="p-5 md:p-8 lg:p-12">
                 <div className="text-center mb-6 md:mb-10">
                    <h2 className="text-lg md:text-3xl font-serif font-bold text-shadow mb-2 md:mb-4">{t('activities', 'title')}</h2>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg bg-turf/90 text-white flex flex-col-reverse md:grid md:grid-cols-2">
                    <div className="p-6 md:p-10 flex flex-col justify-center">
                        <div className="mb-4 self-start">
                          <div className="inline-block px-3 py-1 md:px-4 md:py-2 rounded-full bg-[#263238] border border-honey backdrop-blur-sm shadow-md">
                            <span className="uppercase tracking-widest text-honey text-[10px] md:text-xs font-bold">
                              {t('activities', 'featured.tag')}
                            </span>
                          </div>
                        </div>
                        <h2 className="text-lg md:text-3xl font-serif font-bold mb-3 md:mb-4 text-white">{t('activities', 'featured.title')}</h2>
                        <p className="text-white/90 mb-5 md:mb-8 leading-relaxed text-xs md:text-base">
                            {t('activities', 'featured.desc')}
                        </p>
                        <button className={buttonStyle + " self-start"}>
                            {t('activities', 'featured.btn')}
                        </button>
                    </div>
                    <div className="h-32 md:h-auto bg-cover bg-center" style={{ backgroundImage: "url('/rainbow.jpg')" }}></div>
                </div>
            </div>


            {/* Collaboration Grid */}
            <div className="p-5 md:p-8 lg:p-12 bg-gray-50/50">
                <div className="text-center mb-6 md:mb-10">
                    <h2 className="text-lg md:text-3xl font-serif font-bold text-shadow mb-2 md:mb-4">{t('activities', 'collabTitle')}</h2>
                    <p className="text-gray-600 font-medium max-w-2xl mx-auto text-xs md:text-base">{t('activities', 'collabText')}</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                    {collaborationTypes.map((collab, index) => (
                        <div key={index} className="p-4 md:p-6 rounded-xl border border-gray-200 hover:border-turf/50 hover:shadow-lg transition-all duration-300 bg-white group shadow-sm">
                            <div className="mb-3 md:mb-4 bg-gray-50 w-10 h-10 md:w-16 md:h-16 rounded-full flex items-center justify-center group-hover:bg-turf/10 transition-colors">
                                {collab.icon}
                            </div>
                            <h3 className="text-base md:text-xl font-bold text-shadow mb-2">{collab.title}</h3>
                            <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                                {collab.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <hr className="border-gray-200" />

            {/* Sacred Sites & Excursions Grid */}
            <div className="p-5 md:p-8 lg:p-12">
                <div className="text-center mb-6 md:mb-10">
                    <h2 className="text-lg md:text-3xl font-serif font-bold text-shadow mb-2 md:mb-4">{t('activities', 'excursionsTitle')}</h2>
                    <p className="text-gray-600 font-medium max-w-2xl mx-auto text-xs md:text-base">{t('activities', 'excursionsSubtitle')}</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                    {excursions.map((item, index) => (
                        <div key={index} className="flex flex-col items-center text-center p-4 md:p-6 rounded-xl border border-gray-100 hover:shadow-xl transition-all duration-300 bg-white group shadow-sm">
                             <div className="mb-3 md:mb-4 bg-gray-50 w-14 h-14 md:w-20 md:h-20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm">
                                {item.icon}
                            </div>
                            <h3 className="text-base md:text-xl font-bold text-shadow mb-2 md:mb-3">{item.title}</h3>
                            <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

         </div>
      </div>
    </div>
  );
};

export default Experience;