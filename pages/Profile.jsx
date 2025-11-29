// Profile.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  ArrowLeft, Edit2, MapPin, Link as LinkIcon, Github, Linkedin,
  Plus, X, Save, Loader2, FolderKanban, Settings
} from 'lucide-react';

const allSkills = [
  'React', 'Node.js', 'Python', 'TypeScript', 'JavaScript', 'AWS', 'Docker', 'GraphQL', 'MongoDB', 'PostgreSQL',
  'Arduino', 'ESP32', 'Raspberry Pi', 'PCB Design', 'KiCad', 'Altium', '3D Printing', 'CAD', 'SolidWorks',
  'TensorFlow', 'PyTorch', 'Machine Learning', 'MQTT', 'Embedded C', 'Soldering', 'Robotics', 'IoT'
];

const roles = [
  { id: 'student', label: 'Student' },
  { id: 'hobbyist', label: 'Hobbyist' },
  { id: 'professional', label: 'Professional' },
  { id: 'mentor', label: 'Mentor' },
];

export default function Profile() {
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  
  const [formData, setFormData] = useState({
    display_name: '',
    bio: '',
    role: 'hobbyist',
    skills: [],
    location: '',
    social_links: { github: '', linkedin: '', website: '' },
  });

  // Fetch current user
  const { data: currentUser } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  // Fetch user profile
  const { data: profile, isLoading } = useQuery({
    queryKey: ['userProfile', currentUser?.email],
    queryFn: async () => {
      const profiles = await base44.entities.UserProfile.filter({ created_by: currentUser.email });
      return profiles[0] || null;
    },
    enabled: !!currentUser,
  });

  // Fetch user's projects
  const { data: myProjects = [] } = useQuery({
    queryKey: ['myProjects', currentUser?.email],
    queryFn: () => base44.entities.Project.filter({ created_by: currentUser.email }, '-created_date', 10),
    enabled: !!currentUser,
  });

  // Initialize form with profile data
  useEffect(() => {
    if (profile) {
      setFormData({
        display_name: profile.display_name || currentUser?.full_name || '',
        bio: profile.bio || '',
        role: profile.role || 'hobbyist',
        skills: profile.skills || [],
        location: profile.location || '',
        social_links: profile.social_links || { github: '', linkedin: '', website: '' },
      });
    } else if (currentUser) {
      setFormData(prev => ({
        ...prev,
        display_name: currentUser.full_name || '',
      }));
    }
  }, [profile, currentUser]);

  // Save profile mutation
  const saveProfile = useMutation({
    mutationFn: async (data) => {
      if (profile) {
        await base44.entities.UserProfile.update(profile.id, data);
      } else {
        await base44.entities.UserProfile.create(data);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['userProfile']);
      setIsEditing(false);
    },
  });

  const handleSave = () => {
    saveProfile.mutate(formData);
  };

  const addSkill = (skill) => {
    const skillToAdd = skill || newSkill.trim();
    if (skillToAdd && !formData.skills.includes(skillToAdd)) {
      setFormData(prev => ({ ...prev, skills: [...prev.skills, skillToAdd] }));
      setNewSkill('');
    }
  };

  const removeSkill = (index) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#008080] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#121212]/80 backdrop-blur-xl border-b border-[#2A2A2A]">
        <div className="max-w-3xl mx-auto px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to={createPageUrl('Dashboard')} className="flex items-center gap-2 text-[#8A8A8A] hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back</span>
            </Link>
            <div className="flex items-center gap-2">
              {isEditing ? (
                <>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 text-[#8A8A8A] hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={saveProfile.isPending}
                    className="flex items-center gap-2 px-4 py-2 bg-[#008080] text-white font-medium rounded-xl hover:bg-[#006666] disabled:opacity-50"
                  >
                    {saveProfile.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    Save
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#1E1E1E] text-white font-medium rounded-xl hover:bg-[#2A2A2A] transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 lg:px-6 py-8">
        {/* Profile Header */}
        <div className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-2xl p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#008080] to-[#006666] flex items-center justify-center text-3xl font-bold text-white">
              {formData.display_name?.[0]?.toUpperCase() || 'U'}
            </div>

            <div className="flex-1">
              {isEditing ? (
                <input
                  type="text"
                  value={formData.display_name}
                  onChange={(e) => setFormData(prev => ({ ...prev, display_name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full px-4 py-2 bg-[#121212] border border-[#2A2A2A] rounded-xl text-xl font-bold text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080] mb-3"
                />
              ) : (
                <h1 className="text-2xl font-bold mb-2">{formData.display_name || 'Your Name'}</h1>
              )}

              {isEditing ? (
                <select
                  value={formData.role}
                  onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                  className="px-4 py-2 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#008080] mb-3"
                >
                  {roles.map(r => (
                    <option key={r.id} value={r.id}>{r.label}</option>
                  ))}
                </select>
              ) : (
                <p className="text-[#008080] capitalize mb-2">{formData.role}</p>
              )}

              {isEditing ? (
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                  placeholder="Tell us about yourself..."
                  rows={3}
                  className="w-full px-4 py-3 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080] resize-none"
                />
              ) : (
                <p className="text-[#8A8A8A]">{formData.bio || 'No bio yet'}</p>
              )}
            </div>
          </div>

          {/* Location */}
          <div className="mt-4 pt-4 border-t border-[#2A2A2A]">
            {isEditing ? (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#6A6A6A]" />
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="Your location"
                  className="flex-1 px-3 py-2 bg-[#121212] border border-[#2A2A2A] rounded-lg text-white text-sm placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080]"
                />
              </div>
            ) : formData.location ? (
              <div className="flex items-center gap-2 text-sm text-[#8A8A8A]">
                <MapPin className="w-4 h-4" />
                {formData.location}
              </div>
            ) : null}
          </div>
        </div>

        {/* Skills */}
        <div className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Skills</h2>
          
          {/* Selected Skills */}
          <div className="flex flex-wrap gap-2 mb-4">
            {formData.skills.map((skill, i) => (
              <span key={i} className="flex items-center gap-1 px-3 py-1.5 bg-[#008080]/20 text-[#008080] rounded-full text-sm">
                {skill}
                {isEditing && (
                  <button onClick={() => removeSkill(i)} className="hover:text-white">
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </span>
            ))}
            {formData.skills.length === 0 && !isEditing && (
              <p className="text-[#6A6A6A] text-sm">No skills added yet</p>
            )}
          </div>

          {/* Add Skills (editing mode) */}
          {isEditing && (
            <>
              <div className="flex flex-wrap gap-2 mb-4">
                {allSkills.filter(s => !formData.skills.includes(s)).slice(0, 8).map((skill) => (
                  <button
                    key={skill}
                    onClick={() => addSkill(skill)}
                    className="px-3 py-1.5 bg-[#2A2A2A] text-[#6A6A6A] rounded-full text-sm hover:bg-[#3A3A3A] hover:text-white transition-colors"
                  >
                    + {skill}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  placeholder="Add custom skill..."
                  className="flex-1 px-4 py-2 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white text-sm placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080]"
                />
                <button onClick={() => addSkill()} className="px-4 py-2 bg-[#2A2A2A] text-white rounded-xl hover:bg-[#3A3A3A]">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Social Links */}
        {isEditing && (
          <div className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-2xl p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4">Social Links</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Github className="w-5 h-5 text-[#6A6A6A]" />
                <input
                  type="url"
                  value={formData.social_links.github}
                  onChange={(e) => setFormData(prev => ({ ...prev, social_links: { ...prev.social_links, github: e.target.value } }))}
                  placeholder="GitHub URL"
                  className="flex-1 px-4 py-2 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white text-sm placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080]"
                />
              </div>
              <div className="flex items-center gap-3">
                <Linkedin className="w-5 h-5 text-[#6A6A6A]" />
                <input
                  type="url"
                  value={formData.social_links.linkedin}
                  onChange={(e) => setFormData(prev => ({ ...prev, social_links: { ...prev.social_links, linkedin: e.target.value } }))}
                  placeholder="LinkedIn URL"
                  className="flex-1 px-4 py-2 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white text-sm placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080]"
                />
              </div>
              <div className="flex items-center gap-3">
                <LinkIcon className="w-5 h-5 text-[#6A6A6A]" />
                <input
                  type="url"
                  value={formData.social_links.website}
                  onChange={(e) => setFormData(prev => ({ ...prev, social_links: { ...prev.social_links, website: e.target.value } }))}
                  placeholder="Website URL"
                  className="flex-1 px-4 py-2 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white text-sm placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080]"
                />
              </div>
            </div>
          </div>
        )}

        {/* My Projects */}
        {!isEditing && (
          <div className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">My Projects</h2>
              <Link to={createPageUrl('AddProject')} className="text-[#008080] text-sm hover:underline">
                + New Project
              </Link>
            </div>

            {myProjects.length === 0 ? (
              <div className="text-center py-8">
                <FolderKanban className="w-10 h-10 text-[#4A4A4A] mx-auto mb-3" />
                <p className="text-[#6A6A6A] mb-4">No projects yet</p>
                <Link
                  to={createPageUrl('AddProject')}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#008080] text-white text-sm font-medium rounded-xl hover:bg-[#006666]"
                >
                  <Plus className="w-4 h-4" />
                  Create Project
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {myProjects.map((project) => (
                  <Link
                    key={project.id}
                    to={createPageUrl('ProjectDetail') + `?id=${project.id}`}
                    className="block p-4 bg-[#121212] rounded-xl hover:bg-[#2A2A2A] transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{project.title}</h3>
                        <p className="text-xs text-[#6A6A6A] capitalize">{project.type} • {project.status?.replace('_', ' ')}</p>
                      </div>
                      <div className="text-sm text-[#008080] font-medium">{project.progress || 0}%</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}