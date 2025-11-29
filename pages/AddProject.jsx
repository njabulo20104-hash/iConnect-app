// AddProject.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { 
  ArrowLeft, Image, Plus, X, CheckCircle, Sparkles, Target,
  Code2, Cpu, Layers, Eye, EyeOff, Loader2
} from 'lucide-react';

const projectTypes = [
  { id: 'software', label: 'Software', icon: Code2, desc: 'Web, Mobile, AI/ML projects' },
  { id: 'hardware', label: 'Hardware', icon: Cpu, desc: 'IoT, PCB, Embedded systems' },
  { id: 'mixed', label: 'Mixed', icon: Layers, desc: 'Full-stack hardware + software' },
];

const categories = {
  software: ['web', 'mobile', 'ai_ml', 'other'],
  hardware: ['iot', 'embedded', 'pcb', 'robotics', 'mechanical', 'other'],
  mixed: ['iot', 'robotics', 'other'],
};

const suggestedSkills = {
  software: ['React', 'Node.js', 'Python', 'TypeScript', 'AWS', 'Docker', 'GraphQL', 'MongoDB', 'PostgreSQL', 'TensorFlow'],
  hardware: ['Arduino', 'ESP32', 'Raspberry Pi', 'PCB Design', 'KiCad', '3D Printing', 'Soldering', 'CAD', 'Embedded C'],
  mixed: ['React', 'Node.js', 'Arduino', 'ESP32', 'MQTT', 'Python', 'IoT Protocols', 'CAD'],
};

export default function AddProject() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: '',
    category: '',
    visibility: 'public',
    skills_needed: [],
    goals: ['', '', ''],
    location: '',
  });
  
  const [newSkill, setNewSkill] = useState('');

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddSkill = (skill) => {
    const skillToAdd = skill || newSkill.trim();
    if (skillToAdd && formData.skills_needed.length < 10 && !formData.skills_needed.includes(skillToAdd)) {
      updateField('skills_needed', [...formData.skills_needed, skillToAdd]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (index) => {
    updateField('skills_needed', formData.skills_needed.filter((_, i) => i !== index));
  };

  const updateGoal = (index, value) => {
    const newGoals = [...formData.goals];
    newGoals[index] = value;
    updateField('goals', newGoals);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.type) return;
    
    setIsSubmitting(true);
    
    const projectData = {
      title: formData.title,
      description: formData.description,
      type: formData.type,
      category: formData.category || 'other',
      visibility: formData.visibility,
      skills_needed: formData.skills_needed,
      goals: formData.goals.filter(g => g.trim()),
      location: formData.location,
      progress: 0,
      status: 'planning',
    };

    const created = await base44.entities.Project.create(projectData);
    setIsSubmitting(false);
    setShowSuccess(true);
    
    setTimeout(() => {
      navigate(createPageUrl('ProjectDetail') + `?id=${created.id}`);
    }, 1500);
  };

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
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !formData.title || !formData.type}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#008080] text-white font-medium rounded-xl hover:bg-[#006666] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Create Project
            </button>
          </div>
        </div>
      </header>

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-24 right-6 z-50 flex items-center gap-3 px-5 py-4 bg-green-500/20 border border-green-500/30 text-green-400 rounded-xl">
          <CheckCircle className="w-5 h-5" />
          <span>Project created! Redirecting...</span>
        </div>
      )}

      <main className="max-w-3xl mx-auto px-4 lg:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">Create New Project</h1>
          <p className="text-[#6A6A6A]">Share your work and find collaborators</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Project Type */}
          <div>
            <label className="block text-sm font-medium text-[#AAAAAA] mb-3">
              Project Type <span className="text-[#FFA07A]">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {projectTypes.map((pt) => (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => { updateField('type', pt.id); updateField('category', ''); updateField('skills_needed', []); }}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    formData.type === pt.id
                      ? 'border-[#008080] bg-[#008080]/10'
                      : 'border-[#2A2A2A] bg-[#1E1E1E] hover:border-[#3A3A3A]'
                  }`}
                >
                  <pt.icon className={`w-5 h-5 mb-2 ${formData.type === pt.id ? 'text-[#008080]' : 'text-[#6A6A6A]'}`} />
                  <p className={`font-medium text-sm ${formData.type === pt.id ? 'text-[#008080]' : 'text-white'}`}>{pt.label}</p>
                  <p className="text-xs text-[#6A6A6A] mt-1">{pt.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-[#AAAAAA] mb-2">
              Project Title <span className="text-[#FFA07A]">*</span>
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => updateField('title', e.target.value)}
              placeholder="Give your project a name"
              className="w-full px-4 py-3 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080] transition-colors"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-[#AAAAAA] mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="What are you building? What problem does it solve?"
              rows={4}
              className="w-full px-4 py-3 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080] transition-colors resize-none"
            />
          </div>

          {/* Category */}
          {formData.type && (
            <div>
              <label className="block text-sm font-medium text-[#AAAAAA] mb-2">Category</label>
              <div className="flex flex-wrap gap-2">
                {categories[formData.type]?.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => updateField('category', cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                      formData.category === cat
                        ? 'bg-[#008080] text-white'
                        : 'bg-[#1E1E1E] text-[#8A8A8A] hover:bg-[#2A2A2A] hover:text-white'
                    }`}
                  >
                    {cat.replace('_', '/')}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Skills Needed */}
          {formData.type && (
            <div>
              <label className="block text-sm font-medium text-[#AAAAAA] mb-2">
                Skills Needed <span className="text-[#6A6A6A] text-xs">(helps match collaborators)</span>
              </label>
              
              {/* Selected skills */}
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.skills_needed.map((skill, i) => (
                  <span key={i} className="flex items-center gap-1 px-3 py-1.5 bg-[#008080]/20 text-[#008080] rounded-full text-sm">
                    {skill}
                    <button type="button" onClick={() => handleRemoveSkill(i)} className="hover:text-white">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>

              {/* Suggested skills */}
              <div className="flex flex-wrap gap-2 mb-3">
                {suggestedSkills[formData.type]?.filter(s => !formData.skills_needed.includes(s)).slice(0, 6).map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleAddSkill(skill)}
                    className="px-3 py-1.5 bg-[#1E1E1E] text-[#6A6A6A] rounded-full text-sm hover:bg-[#2A2A2A] hover:text-white transition-colors"
                  >
                    + {skill}
                  </button>
                ))}
              </div>

              {/* Custom skill input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                  placeholder="Add custom skill..."
                  className="flex-1 px-4 py-2.5 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080] transition-colors text-sm"
                />
                <button type="button" onClick={() => handleAddSkill()} className="px-4 py-2.5 bg-[#2A2A2A] text-white rounded-xl hover:bg-[#3A3A3A] transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Goals */}
          <div>
            <label className="block text-sm font-medium text-[#AAAAAA] mb-2">
              <Target className="w-4 h-4 inline mr-1" />
              Project Goals <span className="text-[#6A6A6A] text-xs">(max 3)</span>
            </label>
            <div className="space-y-2">
              {formData.goals.map((goal, i) => (
                <input
                  key={i}
                  type="text"
                  value={goal}
                  onChange={(e) => updateGoal(i, e.target.value)}
                  placeholder={`Goal ${i + 1}...`}
                  className="w-full px-4 py-2.5 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080] transition-colors text-sm"
                />
              ))}
            </div>
          </div>

          {/* Visibility */}
          <div>
            <label className="block text-sm font-medium text-[#AAAAAA] mb-3">Visibility</label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => updateField('visibility', 'public')}
                className={`flex-1 p-3 rounded-xl border-2 transition-all ${
                  formData.visibility === 'public'
                    ? 'border-[#008080] bg-[#008080]/10'
                    : 'border-[#2A2A2A] bg-[#1E1E1E] hover:border-[#3A3A3A]'
                }`}
              >
                <Eye className={`w-5 h-5 mx-auto mb-1 ${formData.visibility === 'public' ? 'text-[#008080]' : 'text-[#6A6A6A]'}`} />
                <p className="text-sm font-medium">Public</p>
              </button>
              <button
                type="button"
                onClick={() => updateField('visibility', 'private')}
                className={`flex-1 p-3 rounded-xl border-2 transition-all ${
                  formData.visibility === 'private'
                    ? 'border-[#008080] bg-[#008080]/10'
                    : 'border-[#2A2A2A] bg-[#1E1E1E] hover:border-[#3A3A3A]'
                }`}
              >
                <EyeOff className={`w-5 h-5 mx-auto mb-1 ${formData.visibility === 'private' ? 'text-[#008080]' : 'text-[#6A6A6A]'}`} />
                <p className="text-sm font-medium">Private</p>
              </button>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-[#AAAAAA] mb-2">Location <span className="text-[#6A6A6A] text-xs">(optional)</span></label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => updateField('location', e.target.value)}
              placeholder="e.g., San Francisco, CA or Remote"
              className="w-full px-4 py-3 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080] transition-colors"
            />
          </div>

          {/* Cover Image */}
          <div>
            <label className="block text-sm font-medium text-[#AAAAAA] mb-2">Cover Image</label>
            <div className="aspect-video bg-[#1E1E1E] border-2 border-dashed border-[#2A2A2A] rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-[#008080] transition-colors">
              <Image className="w-10 h-10 text-[#4A4A4A] mb-2" />
              <span className="text-sm text-[#6A6A6A]">Click to upload</span>
            </div>
          </div>

          {/* Submit (mobile) */}
          <div className="pt-6 border-t border-[#2A2A2A] sm:hidden">
            <button 
              type="submit" 
              disabled={isSubmitting || !formData.title || !formData.type}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#008080] text-white font-semibold rounded-xl disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              Create Project
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}