import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Save, User } from 'lucide-react';
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../../firebase.config';
import { useAuth } from '../../context/AuthContext';
import { Avatar } from '../../components/Avatar';
import { Event } from '../../types';

export default function EventManager() {
  const { userProfile } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Partial<Event> | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'events'), orderBy('order', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const eventsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Event[];
      setEvents(eventsData);
    });

    return unsubscribe;
  }, []);

  const handleCreate = () => {
    setEditingEvent({
      title: '',
      subtitle: '',
      description: '',
      images: [],
      published: false,
      order: events.length,
      date: '',
      location: ''
    });
    setIsEditing(true);
  };

  const handleEdit = (event: Event) => {
    setEditingEvent(event);
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (!editingEvent || !userProfile) return;

    setLoading(true);
    try {
      if (editingEvent.id) {
        // Update existing event
        const eventRef = doc(db, 'events', editingEvent.id);
        await updateDoc(eventRef, {
          ...editingEvent,
          updatedAt: serverTimestamp()
        });
      } else {
        // Create new event
        await addDoc(collection(db, 'events'), {
          ...editingEvent,
          createdBy: userProfile.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }
      setIsEditing(false);
      setEditingEvent(null);
    } catch (error) {
      console.error('Error saving event:', error);
      alert('Failed to save event');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (eventId: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return;

    try {
      await deleteDoc(doc(db, 'events', eventId));
    } catch (error) {
      console.error('Error deleting event:', error);
      alert('Failed to delete event');
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditingEvent(null);
  };

  return (
    <div className="min-h-screen bg-shadow p-4 md:p-8 pt-28 md:pt-32">
      <div className="max-w-6xl mx-auto">
        {/* Admin Header with Avatar */}
        <div className="bg-shadow/50 backdrop-blur-sm border border-honey/20 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar
                photoURL={userProfile?.photoURL || null}
                displayName={userProfile?.displayName || 'Admin'}
                size="lg"
              />
              <div>
                <h2 className="text-honey text-xl font-medium">{userProfile?.displayName}</h2>
                <p className="text-honey/60 text-sm">Admin Dashboard</p>
              </div>
            </div>
          </div>
        </div>

        {/* Page Title and Create Button */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <h1 className="font-['Antic_Didone'] text-3xl md:text-4xl text-honey">
            Manage Events
          </h1>
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 bg-honey text-shadow px-6 py-3 rounded-lg hover:bg-honey/90 transition-colors shadow-lg text-lg font-medium w-full md:w-auto justify-center"
          >
            <Plus size={24} />
            Create New Event
          </button>
        </div>

        {/* Events List */}
        <div className="space-y-4 mb-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-shadow/50 backdrop-blur-sm border border-honey/20 rounded-lg p-6 flex flex-col md:flex-row items-start justify-between gap-4"
            >
              <div className="flex-1 w-full">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-['Antic_Didone'] text-xl text-honey">
                    {event.title}
                  </h3>
                  {event.published ? (
                    <span className="text-xs bg-turf/20 text-turf px-2 py-1 rounded">
                      Published
                    </span>
                  ) : (
                    <span className="text-xs bg-oxblood/20 text-oxblood px-2 py-1 rounded">
                      Draft
                    </span>
                  )}
                  {event.createdBy === userProfile?.uid && (
                    <span className="text-xs bg-honey/20 text-honey px-2 py-1 rounded flex items-center gap-1">
                      <User size={12} />
                      Created by you
                    </span>
                  )}
                </div>
                <p className="text-honey/70 text-sm mb-2">{event.subtitle}</p>
                <p className="text-honey/60 text-sm line-clamp-2">
                  {event.description}
                </p>
                <div className="flex flex-wrap gap-4 mt-3 text-xs text-honey/50">
                  <span>{event.images.length} images</span>
                  {event.date && <span>📅 {event.date}</span>}
                  {event.location && <span>📍 {event.location}</span>}
                </div>
              </div>
              <div className="flex gap-2 md:flex-col">
                <button
                  onClick={() => handleEdit(event)}
                  className="p-2 text-honey hover:bg-honey/10 rounded transition-colors"
                  title="Edit event"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => handleDelete(event.id)}
                  className="p-2 text-oxblood hover:bg-oxblood/10 rounded transition-colors"
                  title="Delete event"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}

          {events.length === 0 && (
            <div className="text-center text-honey/50 py-12">
              No events yet. Create your first event!
            </div>
          )}
        </div>

        {/* Edit Modal */}
        {isEditing && editingEvent && (
          <div className="fixed inset-0 bg-shadow/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-shadow border border-honey/20 rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-['Antic_Didone'] text-2xl text-honey">
                  {editingEvent.id ? 'Edit Event' : 'Create Event'}
                </h2>
                <button
                  onClick={handleCancel}
                  className="text-honey/70 hover:text-honey"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-honey/80 text-sm mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={editingEvent.title || ''}
                    onChange={(e) =>
                      setEditingEvent({ ...editingEvent, title: e.target.value })
                    }
                    className="w-full bg-shadow/50 border border-honey/20 rounded px-4 py-2 text-honey focus:outline-none focus:border-honey"
                  />
                </div>

                <div>
                  <label className="block text-honey/80 text-sm mb-2">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={editingEvent.subtitle || ''}
                    onChange={(e) =>
                      setEditingEvent({ ...editingEvent, subtitle: e.target.value })
                    }
                    className="w-full bg-shadow/50 border border-honey/20 rounded px-4 py-2 text-honey focus:outline-none focus:border-honey"
                  />
                </div>

                <div>
                  <label className="block text-honey/80 text-sm mb-2">
                    Description *
                  </label>
                  <textarea
                    value={editingEvent.description || ''}
                    onChange={(e) =>
                      setEditingEvent({ ...editingEvent, description: e.target.value })
                    }
                    rows={4}
                    className="w-full bg-shadow/50 border border-honey/20 rounded px-4 py-2 text-honey focus:outline-none focus:border-honey"
                  />
                </div>

                <div>
                  <label className="block text-honey/80 text-sm mb-2">
                    Images (comma-separated URLs)
                  </label>
                  <textarea
                    value={editingEvent.images?.join(', ') || ''}
                    onChange={(e) =>
                      setEditingEvent({
                        ...editingEvent,
                        images: e.target.value.split(',').map((url) => url.trim()).filter(Boolean)
                      })
                    }
                    rows={3}
                    className="w-full bg-shadow/50 border border-honey/20 rounded px-4 py-2 text-honey focus:outline-none focus:border-honey"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-honey/80 text-sm mb-2">
                      Date
                    </label>
                    <input
                      type="text"
                      value={editingEvent.date || ''}
                      onChange={(e) =>
                        setEditingEvent({ ...editingEvent, date: e.target.value })
                      }
                      placeholder="e.g., March 15, 2026"
                      className="w-full bg-shadow/50 border border-honey/20 rounded px-4 py-2 text-honey focus:outline-none focus:border-honey"
                    />
                  </div>

                  <div>
                    <label className="block text-honey/80 text-sm mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={editingEvent.location || ''}
                      onChange={(e) =>
                        setEditingEvent({ ...editingEvent, location: e.target.value })
                      }
                      placeholder="e.g., Sacred Valley"
                      className="w-full bg-shadow/50 border border-honey/20 rounded px-4 py-2 text-honey focus:outline-none focus:border-honey"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-honey/80 text-sm mb-2">
                    Order
                  </label>
                  <input
                    type="number"
                    value={editingEvent.order || 0}
                    onChange={(e) =>
                      setEditingEvent({ ...editingEvent, order: parseInt(e.target.value) })
                    }
                    className="w-full bg-shadow/50 border border-honey/20 rounded px-4 py-2 text-honey focus:outline-none focus:border-honey"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="published"
                    checked={editingEvent.published || false}
                    onChange={(e) =>
                      setEditingEvent({ ...editingEvent, published: e.target.checked })
                    }
                    className="w-4 h-4"
                  />
                  <label htmlFor="published" className="text-honey/80">
                    Published (visible on Events page)
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 text-honey/70 hover:text-honey transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={loading || !editingEvent.title || !editingEvent.description}
                  className="flex items-center gap-2 bg-honey text-shadow px-4 py-2 rounded-lg hover:bg-honey/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save size={18} />
                  {loading ? 'Saving...' : 'Save'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Floating Action Button for quick access */}
        <button
          onClick={handleCreate}
          className="fixed bottom-6 right-6 bg-honey text-shadow p-4 rounded-full shadow-2xl hover:bg-honey/90 transition-all hover:scale-110 z-40"
          title="Create new event"
        >
          <Plus size={28} />
        </button>
      </div>
    </div>
  );
}
