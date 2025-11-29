// ProjectDetail.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  ArrowLeft, Code2, Cpu, Layers, Target, Users, MapPin, Calendar,
  Plus, Image, Clock, CheckCircle, AlertTriangle, Lightbulb, Loader2,
  Heart, Share2, MessageSquare
} from 'lucide-react';

const typeConfig = {
  software: { icon: Code2, color: 'text-blue-400', bg: 'bg-blue-400/10', label: 'Software' },
  hardware: { icon: Cpu, color: 'text-orange-400', bg: 'bg-orange-400/10', label: 'Hardware' },
  mixed: { icon: Layers, color: 'text-purple-400', bg: 'bg-purple-400/10', label: 'Mixed' },
};

const updateTypeConfig = {
  update: { icon: MessageSquare, color: 'text-[#008080]', label: 'Update' },
  milestone: { icon: CheckCircle, color: 'text-green-400', label: 'Milestone' },
  problem: { icon: AlertTriangle, color: 'text-red-400', label: 'Problem' },
  solution: { icon: Lightbulb, color: 'text-yellow-400', label: 'Solution' },
};

export default function ProjectDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const projectId = urlParams.get('id');
  const queryClient = useQueryClient();

  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [updateForm, setUpdateForm] = useState({
    type: 'update',
    title: '',
    content: '',
    progress_change: 0,
    time_spent_hours: 0,
  });

  // Fetch project
  const { data: project, isLoading } = useQuery({
    queryKey: ['project', projectId],
    queryFn: async () => {
      const projects = await base44.entities.Project.filter({ id: projectId });
      return projects[0];
    },
    enabled: !!projectId,
  });

  // Fetch progress updates
  const { data: updates = [] } = useQuery({
    queryKey: ['progressUpdates', projectId],
    queryFn: () => base44.entities.ProgressUpdate.filter({ project_id: projectId }, '-created_date', 20),
    enabled: !!projectId,
  });

  // Create update mutation
  const createUpdate = useMutation({
    mutationFn: async (data) => {
      await base44.entities.ProgressUpdate.create({
        ...data,
        project_id: projectId,
      });
      
      // Update project progress if changed
      if (data.progress_change > 0 && project) {
        const newProgress = Math.min(100, (project.progress || 0) + data.progress_change);
        await base44.entities.Project.update(projectId, { progress: newProgress });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['progressUpdates', projectId]);
      queryClient.invalidateQueries(['project', projectId]);
      setShowUpdateForm(false);
      setUpdateForm({ type: 'update', title: '', content: '', progress_change: 0, time_spent_hours: 0 });
    },
  });

  const handleSubmitUpdate = (e) => {
    e.preventDefault();
    if (!updateForm.content.trim()) return;
    createUpdate.mutate(updateForm);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#008080] animate-spin" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[#121212] text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Project not found</h2>
          <Link to={createPageUrl('Dashboard')} className="text-[#008080] hover:underline">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const config = typeConfig[project.type] || typeConfig.software;
  const TypeIcon = config.icon;

  // Calculate total time spent
  const totalHours = updates.reduce((sum, u) => sum + (u.time_spent_hours || 0), 0);

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#121212]/80 backdrop-blur-xl border-b border-[#2A2A2A]">
        <div className="max-w-5xl mx-auto px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to={createPageUrl('Dashboard')} className="flex items-center gap-2 text-[#8A8A8A] hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back</span>
            </Link>
            <div className="flex items-center gap-2">
              <button className="p-2.5 rounded-xl bg-[#1E1E1E] text-[#8A8A8A] hover:text-white transition-colors">
                <Heart className="w-5 h-5" />
              </button>
              <button className="p-2.5 rounded-xl bg-[#1E1E1E] text-[#8A8A8A] hover:text-white transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 lg:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Project Header */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl ${config.bg} flex items-center justify-center`}>
                  <TypeIcon className={`w-6 h-6 ${config.color}`} />
                </div>
                <div>
                  <span className={`text-xs font-medium px-2 py-1 rounded ${config.bg} ${config.color}`}>
                    {config.label}
                  </span>
                  <span className="text-xs text-[#6A6A6A] ml-2 capitalize">{project.status?.replace('_', ' ')}</span>
                </div>
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold mb-3">{project.title}</h1>
              {project.description && (
                <p className="text-[#AAAAAA] leading-relaxed">{project.description}</p>
              )}
            </div>

            {/* Progress Bar */}
            <div className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium">Progress</span>
                <span className="text-2xl font-bold text-[#008080]">{project.progress || 0}%</span>
              </div>
              <div className="h-3 bg-[#2A2A2A] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#008080] to-[#00a0a0] rounded-full transition-all"
                  style={{ width: `${project.progress || 0}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-3 text-sm text-[#6A6A6A]">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{totalHours}h logged</span>
                </div>
                <span>{updates.length} updates</span>
              </div>
            </div>

            {/* Goals */}
            {project.goals?.filter(g => g).length > 0 && (
              <div className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl p-5">
                <h3 className="font-medium mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-[#008080]" />
                  Project Goals
                </h3>
                <div className="space-y-3">
                  {project.goals.filter(g => g).map((goal, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#008080]/20 text-[#008080] flex items-center justify-center text-sm font-medium mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-[#AAAAAA]">{goal}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Progress Updates */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium">Build Journal</h3>
                <button
                  onClick={() => setShowUpdateForm(!showUpdateForm)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#008080] text-white text-sm font-medium rounded-xl hover:bg-[#006666] transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Add Update
                </button>
              </div>

              {/* Update Form */}
              {showUpdateForm && (
                <form onSubmit={handleSubmitUpdate} className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl p-5 mb-4">
                  {/* Update Type */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {Object.entries(updateTypeConfig).map(([type, cfg]) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setUpdateForm(prev => ({ ...prev, type }))}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                          updateForm.type === type
                            ? 'bg-[#008080]/20 text-[#008080]'
                            : 'bg-[#2A2A2A] text-[#8A8A8A] hover:text-white'
                        }`}
                      >
                        <cfg.icon className={`w-4 h-4 ${updateForm.type === type ? cfg.color : ''}`} />
                        {cfg.label}
                      </button>
                    ))}
                  </div>

                  <input
                    type="text"
                    value={updateForm.title}
                    onChange={(e) => setUpdateForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Title (optional)"
                    className="w-full px-4 py-3 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080] mb-3"
                  />

                  <textarea
                    value={updateForm.content}
                    onChange={(e) => setUpdateForm(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="What did you work on?"
                    rows={3}
                    className="w-full px-4 py-3 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080] resize-none mb-3"
                  />

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div>
                      <label className="block text-xs text-[#6A6A6A] mb-1">Progress +%</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={updateForm.progress_change}
                        onChange={(e) => setUpdateForm(prev => ({ ...prev, progress_change: parseInt(e.target.value) || 0 }))}
                        className="w-full px-3 py-2 bg-[#121212] border border-[#2A2A2A] rounded-lg text-white focus:outline-none focus:border-[#008080]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#6A6A6A] mb-1">Time spent (hours)</label>
                      <input
                        type="number"
                        min="0"
                        step="0.5"
                        value={updateForm.time_spent_hours}
                        onChange={(e) => setUpdateForm(prev => ({ ...prev, time_spent_hours: parseFloat(e.target.value) || 0 }))}
                        className="w-full px-3 py-2 bg-[#121212] border border-[#2A2A2A] rounded-lg text-white focus:outline-none focus:border-[#008080]"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowUpdateForm(false)}
                      className="px-4 py-2 text-[#8A8A8A] hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={createUpdate.isPending || !updateForm.content.trim()}
                      className="px-4 py-2 bg-[#008080] text-white font-medium rounded-xl hover:bg-[#006666] disabled:opacity-50"
                    >
                      {createUpdate.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Post Update'}
                    </button>
                  </div>
                </form>
              )}

              {/* Updates List */}
              <div className="space-y-4">
                {updates.length === 0 ? (
                  <div className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl p-8 text-center">
                    <p className="text-[#6A6A6A]">No updates yet. Start documenting your progress!</p>
                  </div>
                ) : (
                  updates.map((update) => {
                    const uConfig = updateTypeConfig[update.type] || updateTypeConfig.update;
                    const UIcon = uConfig.icon;
                    return (
                      <div key={update.id} className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl p-5">
                        <div className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-lg bg-[#2A2A2A] flex items-center justify-center`}>
                            <UIcon className={`w-4 h-4 ${uConfig.color}`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-xs font-medium ${uConfig.color}`}>{uConfig.label}</span>
                              {update.title && <span className="font-medium">{update.title}</span>}
                            </div>
                            <p className="text-[#AAAAAA] text-sm">{update.content}</p>
                            <div className="flex items-center gap-4 mt-3 text-xs text-[#6A6A6A]">
                              {update.progress_change > 0 && (
                                <span className="text-[#008080]">+{update.progress_change}% progress</span>
                              )}
                              {update.time_spent_hours > 0 && (
                                <span>{update.time_spent_hours}h</span>
                              )}
                              <span>{new Date(update.created_date).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Skills Needed */}
            {project.skills_needed?.length > 0 && (
              <div className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl p-5">
                <h3 className="font-medium mb-3">Skills Needed</h3>
                <div className="flex flex-wrap gap-2">
                  {project.skills_needed.map((skill, i) => (
                    <span key={i} className="px-3 py-1.5 bg-[#008080]/20 text-[#008080] rounded-lg text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Project Info */}
            <div className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl p-5">
              <h3 className="font-medium mb-3">Project Info</h3>
              <div className="space-y-3 text-sm">
                {project.location && (
                  <div className="flex items-center gap-2 text-[#8A8A8A]">
                    <MapPin className="w-4 h-4" />
                    <span>{project.location}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-[#8A8A8A]">
                  <Calendar className="w-4 h-4" />
                  <span>Created {new Date(project.created_date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-[#8A8A8A]">
                  <Users className="w-4 h-4" />
                  <span>{project.collaborators?.length || 1} team member{(project.collaborators?.length || 1) !== 1 ? 's' : ''}</span>
                </div>
              </div>
            </div>

            {/* Join Project CTA */}
            <button className="w-full py-3 bg-[#008080] text-white font-medium rounded-xl hover:bg-[#006666] transition-all">
              Request to Join
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}