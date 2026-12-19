import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Star, Users, MessageSquareQuote, CheckCircle2, XCircle } from 'lucide-react';
import { testimonialsApi, teamApi } from '../../services/api';
import SeoHelmet from '../../components/common/SeoHelmet';

const AdminHomepage = () => {
  const [activeTab, setActiveTab] = useState('testimonials'); // 'testimonials' | 'team'
  const [testimonials, setTestimonials] = useState([]);
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [showTestimonialForm, setShowTestimonialForm] = useState(false);
  const [testimonialForm, setTestimonialForm] = useState({
    clientName: '',
    clientTitle: '',
    companyName: '',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    content: '',
    projectName: '',
    isFeatured: true,
    displayOrder: 1,
  });

  const [editingTeam, setEditingTeam] = useState(null);
  const [showTeamForm, setShowTeamForm] = useState(false);
  const [teamForm, setTeamForm] = useState({
    fullName: '',
    role: '',
    department: 'Architecture',
    bio: '',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    linkedInUrl: '',
    twitterUrl: '',
    githubUrl: '',
    displayOrder: 1,
    isActive: true,
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [testRes, teamRes] = await Promise.all([
        testimonialsApi.getAll(false),
        teamApi.getAll(true),
      ]);
      if (testRes.success) setTestimonials(testRes.data || []);
      if (teamRes.success) setTeam(teamRes.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSaveTestimonial = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...testimonialForm,
        rating: parseInt(testimonialForm.rating, 10) || 5,
        displayOrder: parseInt(testimonialForm.displayOrder, 10) || 0,
      };
      if (editingTestimonial) {
        await testimonialsApi.update(editingTestimonial.id, payload);
      } else {
        await testimonialsApi.create(payload);
      }
      setShowTestimonialForm(false);
      setEditingTestimonial(null);
      fetchData();
    } catch (err) {
      alert(err.message || 'Failed to save testimonial');
    }
  };

  const handleDeleteTestimonial = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await testimonialsApi.delete(id);
      fetchData();
    } catch (err) {
      alert(err.message || 'Failed to delete testimonial');
    }
  };

  const handleSaveTeam = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...teamForm,
        displayOrder: parseInt(teamForm.displayOrder, 10) || 0,
      };
      if (editingTeam) {
        await teamApi.update(editingTeam.id, payload);
      } else {
        await teamApi.create(payload);
      }
      setShowTeamForm(false);
      setEditingTeam(null);
      fetchData();
    } catch (err) {
      alert(err.message || 'Failed to save team member');
    }
  };

  const handleDeleteTeam = async (id) => {
    if (!window.confirm('Remove this team member?')) return;
    try {
      await teamApi.delete(id);
      fetchData();
    } catch (err) {
      alert(err.message || 'Failed to remove team member');
    }
  };

  return (
    <>
      <SeoHelmet title="Admin – Homepage Testimonials & Team" />

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold font-['Poppins'] text-slate-900 dark:text-white">
              Homepage Endorsements & Team
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Dynamically manage featured client testimonials on the Homepage and leadership profiles.
            </p>
          </div>
          {activeTab === 'testimonials' ? (
            <button
              onClick={() => {
                setEditingTestimonial(null);
                setTestimonialForm({
                  clientName: '',
                  clientTitle: '',
                  companyName: '',
                  avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
                  rating: 5,
                  content: '',
                  projectName: '',
                  isFeatured: true,
                  displayOrder: testimonials.length + 1,
                });
                setShowTestimonialForm(true);
              }}
              className="px-4 py-2 bg-[#9B7EDE] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md self-start cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Testimonial</span>
            </button>
          ) : (
            <button
              onClick={() => {
                setEditingTeam(null);
                setTeamForm({
                  fullName: '',
                  role: '',
                  department: 'Architecture',
                  bio: '',
                  avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
                  linkedInUrl: '',
                  twitterUrl: '',
                  githubUrl: '',
                  displayOrder: team.length + 1,
                  isActive: true,
                });
                setShowTeamForm(true);
              }}
              className="px-4 py-2 bg-[#9B7EDE] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md self-start cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Team Member</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('testimonials')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'testimonials'
                ? 'bg-[#9B7EDE] text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <MessageSquareQuote className="w-4 h-4" />
            <span>Client Testimonials ({testimonials.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('team')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'team'
                ? 'bg-[#9B7EDE] text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Leadership & Team ({team.length})</span>
          </button>
        </div>

        {/* TESTIMONIALS TAB */}
        {activeTab === 'testimonials' && (
          <div className="space-y-6">
            {showTestimonialForm && (
              <div className="glass-card rounded-2xl p-6 border border-[#9B7EDE]/40 space-y-4">
                <h3 className="text-base font-bold font-['Poppins'] text-slate-900 dark:text-white">
                  {editingTestimonial ? `Edit Testimonial: ${editingTestimonial.clientName}` : 'Add Client Testimonial'}
                </h3>
                <form onSubmit={handleSaveTestimonial} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-semibold mb-1">Client Name *</label>
                      <input
                        type="text"
                        required
                        value={testimonialForm.clientName}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, clientName: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Client Title *</label>
                      <input
                        type="text"
                        required
                        value={testimonialForm.clientTitle}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, clientTitle: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Company Name *</label>
                      <input
                        type="text"
                        required
                        value={testimonialForm.companyName}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, companyName: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-semibold mb-1">Project Name</label>
                      <input
                        type="text"
                        value={testimonialForm.projectName}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, projectName: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Avatar URL</label>
                      <input
                        type="url"
                        value={testimonialForm.avatarUrl}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, avatarUrl: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Display Order</label>
                      <input
                        type="number"
                        value={testimonialForm.displayOrder}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, displayOrder: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">Endorsement Quote *</label>
                    <textarea
                      rows={3}
                      required
                      value={testimonialForm.content}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, content: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>

                  <label className="flex items-center gap-2 font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={testimonialForm.isFeatured}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, isFeatured: e.target.checked })}
                      className="w-4 h-4 text-[#9B7EDE] rounded"
                    />
                    <span>Feature on Homepage</span>
                  </label>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => { setShowTestimonialForm(false); setEditingTestimonial(null); }}
                      className="px-4 py-2 border rounded-xl font-semibold"
                    >
                      Cancel
                    </button>
                    <button type="submit" className="px-5 py-2 bg-[#9B7EDE] text-white rounded-xl font-semibold">
                      Save Testimonial
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="glass-card rounded-2xl overflow-hidden border border-slate-200 dark:border-purple-900/30">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-purple-950/40 text-slate-600 dark:text-slate-400 uppercase font-semibold">
                  <tr>
                    <th className="p-3">Client</th>
                    <th className="p-3">Company</th>
                    <th className="p-3">Quote</th>
                    <th className="p-3">Homepage</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-purple-900/20">
                  {loading ? (
                    <tr><td colSpan="5" className="p-6 text-center text-slate-400">Loading testimonials...</td></tr>
                  ) : testimonials.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50/50 dark:hover:bg-purple-950/20">
                      <td className="p-3 font-bold text-slate-900 dark:text-white">{t.clientName} <span className="font-normal text-slate-400">({t.clientTitle})</span></td>
                      <td className="p-3 text-purple-600 dark:text-purple-300">{t.companyName}</td>
                      <td className="p-3 max-w-md truncate text-slate-600 dark:text-slate-300">{t.content}</td>
                      <td className="p-3">
                        {t.isFeatured ? (
                          <span className="text-amber-500 font-bold flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-amber-400" /> Featured
                          </span>
                        ) : <span className="text-slate-400">Standard</span>}
                      </td>
                      <td className="p-3 text-right space-x-2">
                        <button
                          onClick={() => {
                            setEditingTestimonial(t);
                            setTestimonialForm({
                              clientName: t.clientName,
                              clientTitle: t.clientTitle,
                              companyName: t.companyName,
                              avatarUrl: t.avatarUrl,
                              rating: t.rating,
                              content: t.content,
                              projectName: t.projectName,
                              isFeatured: t.isFeatured,
                              displayOrder: t.displayOrder,
                            });
                            setShowTestimonialForm(true);
                          }}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-purple-900/40 text-slate-600 hover:text-purple-600"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteTestimonial(t.id)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-purple-900/40 text-rose-500 hover:bg-rose-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TEAM TAB */}
        {activeTab === 'team' && (
          <div className="space-y-6">
            {showTeamForm && (
              <div className="glass-card rounded-2xl p-6 border border-[#9B7EDE]/40 space-y-4">
                <h3 className="text-base font-bold font-['Poppins'] text-slate-900 dark:text-white">
                  {editingTeam ? `Edit Member: ${editingTeam.fullName}` : 'Add Team Member'}
                </h3>
                <form onSubmit={handleSaveTeam} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-semibold mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={teamForm.fullName}
                        onChange={(e) => setTeamForm({ ...teamForm, fullName: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Role / Title *</label>
                      <input
                        type="text"
                        required
                        value={teamForm.role}
                        onChange={(e) => setTeamForm({ ...teamForm, role: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Department *</label>
                      <input
                        type="text"
                        required
                        value={teamForm.department}
                        onChange={(e) => setTeamForm({ ...teamForm, department: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold mb-1">Avatar URL</label>
                      <input
                        type="url"
                        value={teamForm.avatarUrl}
                        onChange={(e) => setTeamForm({ ...teamForm, avatarUrl: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Display Order</label>
                      <input
                        type="number"
                        value={teamForm.displayOrder}
                        onChange={(e) => setTeamForm({ ...teamForm, displayOrder: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">Bio *</label>
                    <textarea
                      rows={2}
                      required
                      value={teamForm.bio}
                      onChange={(e) => setTeamForm({ ...teamForm, bio: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>

                  <label className="flex items-center gap-2 font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={teamForm.isActive}
                      onChange={(e) => setTeamForm({ ...teamForm, isActive: e.target.checked })}
                      className="w-4 h-4 text-[#9B7EDE] rounded"
                    />
                    <span>Active on Public Website</span>
                  </label>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => { setShowTeamForm(false); setEditingTeam(null); }}
                      className="px-4 py-2 border rounded-xl font-semibold"
                    >
                      Cancel
                    </button>
                    <button type="submit" className="px-5 py-2 bg-[#9B7EDE] text-white rounded-xl font-semibold">
                      Save Member
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="glass-card rounded-2xl overflow-hidden border border-slate-200 dark:border-purple-900/30">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-purple-950/40 text-slate-600 dark:text-slate-400 uppercase font-semibold">
                  <tr>
                    <th className="p-3">Member</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Department</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-purple-900/20">
                  {loading ? (
                    <tr><td colSpan="5" className="p-6 text-center text-slate-400">Loading team members...</td></tr>
                  ) : team.map((m) => (
                    <tr key={m.id} className="hover:bg-slate-50/50 dark:hover:bg-purple-950/20">
                      <td className="p-3 font-bold text-slate-900 dark:text-white">{m.fullName}</td>
                      <td className="p-3 text-slate-600 dark:text-slate-300">{m.role}</td>
                      <td className="p-3 text-purple-600 dark:text-purple-300">{m.department}</td>
                      <td className="p-3">
                        {m.isActive ? (
                          <span className="text-emerald-500 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Active
                          </span>
                        ) : (
                          <span className="text-slate-400 flex items-center gap-1">
                            <XCircle className="w-3.5 h-3.5" /> Hidden
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-right space-x-2">
                        <button
                          onClick={() => {
                            setEditingTeam(m);
                            setTeamForm({
                              fullName: m.fullName,
                              role: m.role,
                              department: m.department,
                              bio: m.bio,
                              avatarUrl: m.avatarUrl,
                              linkedInUrl: m.linkedInUrl || '',
                              twitterUrl: m.twitterUrl || '',
                              githubUrl: m.githubUrl || '',
                              displayOrder: m.displayOrder,
                              isActive: m.isActive,
                            });
                            setShowTeamForm(true);
                          }}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-purple-900/40 text-slate-600 hover:text-purple-600"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteTeam(m.id)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-purple-900/40 text-rose-500 hover:bg-rose-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default AdminHomepage;
