import { Outlet } from 'react-router-dom';
import GuestNavbar from '../components/GuestNavbar';

export default function GuestLayout() {
  return (
    <div>
      <GuestNavbar />
      <main style={{ padding: '20px', maxWidth: '1200px', margin: 'auto' }}>
        <Outlet />
      </main>
    </div>
  );
}