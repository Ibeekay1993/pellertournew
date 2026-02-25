
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Index';
import States from '@/pages/States';
import StatePage from '@/pages/StatePage';
import Collaborate from '@/pages/Collaborate';
import Auth from '@/pages/Auth';
import AdminLayout from '@/layouts/AdminLayout';

// Admin Pages
import AdminDashboard from '@/pages/admin/Dashboard';
import AdminGallery from '@/pages/admin/Gallery';
import AdminCollaborations from '@/pages/admin/Collaborations';
import AdminPosts from '@/pages/admin/Posts';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/states" element={<States />} />
      <Route path="/states/:stateSlug" element={<StatePage />} />
      <Route path="/collaborate" element={<Collaborate />} />
      <Route path="/auth" element={<Auth />} />

      {/* Admin Routes */}
      <Route 
        path="/admin" 
        element={<AdminLayout><AdminDashboard /></AdminLayout>} 
      />
      <Route 
        path="/admin/dashboard" 
        element={<AdminLayout><AdminDashboard /></AdminLayout>} 
      />
      <Route 
        path="/admin/gallery" 
        element={<AdminLayout><AdminGallery /></AdminLayout>} 
      />
       <Route 
        path="/admin/collaborations" 
        element={<AdminLayout><AdminCollaborations /></AdminLayout>} 
      />
       <Route 
        path="/admin/posts" 
        element={<AdminLayout><AdminPosts /></AdminLayout>} 
      />
    </Routes>
  );
}

export default App;
