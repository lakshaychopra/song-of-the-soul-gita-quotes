'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import '@uiw/react-md-editor/markdown-editor.css';
import '@uiw/react-markdown-preview/markdown.css';

const MDEditor = dynamic(
  () => import('@uiw/react-md-editor'),
  { ssr: false }
);

interface Story {
  _id?: string;
  title: string;
  content: string;
  type: 'general' | 'jyotirlinga';
  jyotirlingaName?: string;
  slug?: string;
  metaDescription?: string;
}

const JYOTIRLINGAS = [
  'somnath',
  'mallikarjuna',
  'mahakaleshwar',
  'omkareshwar',
  'kedarnath',
  'bhimashankar',
  'kashi-vishwanath',
  'trimbakeshwar',
  'vaidyanath',
  'nageshwar',
  'rameshwar',
  'grishneshwar'
];

export default function AdminPanel() {
  const [stories, setStories] = useState<Story[]>([]);
  const [editingStory, setEditingStory] = useState<Story | null>(null);
  const [newStory, setNewStory] = useState<Story>({
    title: '',
    content: '',
    type: 'general',
    jyotirlingaName: '',
    metaDescription: '',
  });
  const [isCreating, setIsCreating] = useState(false);
  const router = useRouter();

  const fetchStories = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/stories', {
        credentials: 'include'
      });
      if (response.ok) {
        const data = await response.json();
        setStories(data);
      } else if (response.status === 401) {
        router.push('/admin/login');
      }
    } catch (error) {
      console.error('Error fetching stories:', error);
    }
  }, [router]);

  useEffect(() => {
    fetchStories();
  }, [fetchStories]);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { 
      method: 'POST',
      credentials: 'include'
    });
    router.push('/admin/login');
  };

  const handleSave = async (story: Story) => {
    try {
      const method = story._id ? 'PUT' : 'POST';
      const url = story._id ? `/api/admin/stories/${story._id}` : '/api/admin/stories';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(story),
        credentials: 'include'
      });

      if (response.ok) {
        fetchStories();
        setEditingStory(null);
        setIsCreating(false);
        setNewStory({
          title: '',
          content: '',
          type: 'general',
          jyotirlingaName: '',
          metaDescription: '',
        });
      }
    } catch (error) {
      console.error('Error saving story:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this story?')) return;
    
    try {
      const response = await fetch(`/api/admin/stories/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (response.ok) {
        fetchStories();
      }
    } catch (error) {
      console.error('Error deleting story:', error);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Admin Panel - Shiva Purana Stories</h1>
        <button onClick={handleLogout} style={{ padding: '0.5rem 1rem', background: '#666', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      {!isCreating && !editingStory && (
        <button onClick={() => setIsCreating(true)} style={{ padding: '0.5rem 1rem', background: '#333', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '2rem' }}>
          Add New Story
        </button>
      )}

      {(isCreating || editingStory) && (
        <div style={{ background: '#f5f5f5', padding: '2rem', borderRadius: '8px', marginBottom: '2rem' }}>
          <h2>{editingStory ? 'Edit Story' : 'Create New Story'}</h2>
          <form onSubmit={(e) => {
            e.preventDefault();
            handleSave(editingStory || newStory);
          }}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Title</label>
              <input
                type="text"
                value={editingStory ? editingStory.title : newStory.title}
                onChange={(e) => editingStory 
                  ? setEditingStory({ ...editingStory, title: e.target.value })
                  : setNewStory({ ...newStory, title: e.target.value })
                }
                required
                style={{ width: '100%', padding: '0.5rem', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Type</label>
              <select
                value={editingStory ? editingStory.type : newStory.type}
                onChange={(e) => {
                  const type = e.target.value as 'general' | 'jyotirlinga';
                  if (editingStory) {
                    setEditingStory({ ...editingStory, type });
                  } else {
                    setNewStory({ ...newStory, type });
                  }
                }}
                style={{ width: '100%', padding: '0.5rem', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
              >
                <option value="general">General Story</option>
                <option value="jyotirlinga">Jyotirlinga Story</option>
              </select>
            </div>

            {(editingStory?.type === 'jyotirlinga' || newStory.type === 'jyotirlinga') && (
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Jyotirlinga Name</label>
                <select
                  value={editingStory ? editingStory.jyotirlingaName : newStory.jyotirlingaName}
                  onChange={(e) => editingStory 
                    ? setEditingStory({ ...editingStory, jyotirlingaName: e.target.value })
                    : setNewStory({ ...newStory, jyotirlingaName: e.target.value })
                  }
                  required
                  style={{ width: '100%', padding: '0.5rem', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
                >
                  <option value="">Select Jyotirlinga</option>
                  {JYOTIRLINGAS.map(name => (
                    <option key={name} value={name}>{name}</option>
                  ))}
                </select>
              </div>
            )}

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Meta Description (Optional)</label>
              <input
                type="text"
                value={editingStory ? editingStory.metaDescription || '' : newStory.metaDescription || ''}
                onChange={(e) => editingStory 
                  ? setEditingStory({ ...editingStory, metaDescription: e.target.value })
                  : setNewStory({ ...newStory, metaDescription: e.target.value })
                }
                style={{ width: '100%', padding: '0.5rem', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Content</label>
              <MDEditor
                value={editingStory ? editingStory.content : newStory.content}
                onChange={(value) => editingStory 
                  ? setEditingStory({ ...editingStory, content: value || '' })
                  : setNewStory({ ...newStory, content: value || '' })
                }
                height={400}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" style={{ padding: '0.5rem 1rem', background: '#333', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Save Story
              </button>
              <button 
                type="button" 
                onClick={() => {
                  setEditingStory(null);
                  setIsCreating(false);
                  setNewStory({
                    title: '',
                    content: '',
                    type: 'general',
                    jyotirlingaName: '',
                    metaDescription: '',
                  });
                }}
                style={{ padding: '0.5rem 1rem', background: '#999', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div>
        <h2>Existing Stories</h2>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {stories.map(story => (
            <div key={story._id} style={{ background: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
              <h3>{story.title}</h3>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>
                Type: {story.type} {story.jyotirlingaName && `(${story.jyotirlingaName})`}
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <button 
                  onClick={() => setEditingStory(story)}
                  style={{ padding: '0.25rem 0.75rem', background: '#333', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(story._id!)}
                  style={{ padding: '0.25rem 0.75rem', background: '#d33', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}