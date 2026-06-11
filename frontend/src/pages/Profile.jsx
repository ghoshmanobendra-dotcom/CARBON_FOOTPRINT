import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import AppNavbar from '../components/layout/AppNavbar';
import Footer from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const initials = user?.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'U';

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      name: user?.name || '',
      location: user?.location || 'India',
      dietType: user?.dietType || 'omnivore',
      vehicleType: user?.vehicleType || 'petrol',
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await authAPI.updateMe(data);
      updateUser(res.data.data.user);
      toast.success('Profile updated successfully! 🌿');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppNavbar />

      <div style={{ flex: 1, padding: '48px 0 64px', background: 'var(--bg)' }}>
        <div className="container" style={{ maxWidth: 640 }}>
          <h1 className="font-display" style={{ fontSize: 32, color: 'var(--primary)', marginBottom: 4 }}>Profile Settings</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: 36 }}>Manage your account and preferences.</p>

          {/* Avatar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 36, padding: 24, background: 'white', border: '1px solid var(--border)', borderRadius: 16 }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 24 }}>
              {initials}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 18, color: 'var(--text)' }}>{user?.name}</div>
              <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>{user?.email}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                Member since {new Date(user?.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="card" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="input-group">
              <label className="input-label">Full Name</label>
              <input className="input" {...register('name', { required: true })} />
            </div>

            <div className="input-group">
              <label className="input-label">Location / City</label>
              <input className="input" {...register('location')} />
            </div>

            <div className="input-group">
              <label className="input-label">Diet Type</label>
              <select className="input" {...register('dietType')} style={{ cursor: 'pointer' }}>
                <option value="vegan">🌱 Vegan</option>
                <option value="vegetarian">🥗 Vegetarian</option>
                <option value="omnivore">🍗 Omnivore</option>
              </select>
            </div>

            <div className="input-group">
              <label className="input-label">Primary Vehicle</label>
              <select className="input" {...register('vehicleType')} style={{ cursor: 'pointer' }}>
                <option value="none">🚶 None / Walk</option>
                <option value="bike">🚴 Bike</option>
                <option value="ev">⚡ Electric Vehicle</option>
                <option value="petrol">🚗 Petrol Car</option>
                <option value="diesel">🚙 Diesel Car</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading} style={{ padding: '12px 0', marginTop: 8 }}>
              {loading ? <><span className="spinner" /> Saving...</> : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
