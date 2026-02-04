import { useAuth } from '../context/AuthContext';

export default function DebugAuth() {
  const { user, userProfile } = useAuth();

  return (
    <div className="min-h-screen bg-shadow text-honey p-8 pt-32">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Auth Debug Info</h1>

        <div className="bg-shadow/50 border border-honey/20 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Firebase Auth User:</h2>
          <pre className="bg-black/20 p-4 rounded overflow-auto text-sm">
            {JSON.stringify({
              uid: user?.uid,
              email: user?.email,
              displayName: user?.displayName,
              photoURL: user?.photoURL,
              providerId: user?.providerId
            }, null, 2)}
          </pre>
        </div>

        <div className="bg-shadow/50 border border-honey/20 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Firestore User Profile:</h2>
          <pre className="bg-black/20 p-4 rounded overflow-auto text-sm">
            {JSON.stringify(userProfile, null, 2)}
          </pre>
        </div>

        {user?.photoURL && (
          <div className="bg-shadow/50 border border-honey/20 rounded-lg p-6 mt-6">
            <h2 className="text-xl font-bold mb-4">Photo URL Test:</h2>
            <p className="mb-4 break-all">URL: {user.photoURL}</p>
            <img
              src={user.photoURL}
              alt="Profile"
              className="w-32 h-32 rounded-full"
              onLoad={() => console.log('Image loaded successfully')}
              onError={(e) => console.error('Image failed to load', e)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
