import React, { useState } from 'react';
import {
  Database,
  Key,
  Shield,
  Terminal,
  Users,
  UsersRound,
  Lock,
  Plus,
  Mail,
  Trash2,
  Check,
  X,
} from 'lucide-react';

type SettingsTab = 'agent' | 'rules' | 'data' | 'integrations' | 'users' | 'teams' | 'permissions';

export type OrgRole = 'admin' | 'member' | 'oncall';

export interface MockTeam {
  id: string;
  name: string;
  description: string;
  environmentAccess: string[];
}

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: OrgRole;
  teamIds: string[];
  status: 'active' | 'pending';
}

const ROLE_LABELS: Record<OrgRole, string> = {
  admin: 'Admin',
  member: 'Member',
  oncall: 'On-call (read-only)',
};

const ENV_OPTIONS = ['Production', 'Staging', 'Dev'];

const PERMISSION_MATRIX: { key: string; label: string; description: string; admin: boolean; member: boolean; oncall: boolean }[] = [
  {
    key: 'view',
    label: 'View console',
    description: 'Overview, issues, graphs, logs, analyze, alerts (read)',
    admin: true,
    member: true,
    oncall: true,
  },
  {
    key: 'investigate',
    label: 'Investigate & export',
    description: 'Open issues, copy evidence, export timelines',
    admin: true,
    member: true,
    oncall: true,
  },
  {
    key: 'ack',
    label: 'Acknowledge alerts',
    description: 'Ack / snooze incidents without changing config',
    admin: true,
    member: true,
    oncall: true,
  },
  {
    key: 'settings',
    label: 'Org settings',
    description: 'Agent, rules, retention, integrations',
    admin: true,
    member: false,
    oncall: false,
  },
  {
    key: 'users',
    label: 'Users & teams',
    description: 'Invite, roles, team membership',
    admin: true,
    member: false,
    oncall: false,
  },
  {
    key: 'env',
    label: 'Manage environments',
    description: 'Add/remove environments and API endpoints',
    admin: true,
    member: true,
    oncall: false,
  },
  {
    key: 'billing',
    label: 'Billing & API keys',
    description: 'Plans, invoices, secrets',
    admin: true,
    member: false,
    oncall: false,
  },
];

const initialTeams: MockTeam[] = [
  {
    id: 'team-platform',
    name: 'Platform',
    description: 'Core infra and observability',
    environmentAccess: ['Production', 'Staging', 'Dev'],
  },
  {
    id: 'team-app',
    name: 'Application',
    description: 'Product services and releases',
    environmentAccess: ['Staging', 'Dev'],
  },
  {
    id: 'team-oncall',
    name: 'Primary on-call',
    description: 'Rotation for incidents',
    environmentAccess: ['Production', 'Staging'],
  },
];

const initialUsers: MockUser[] = [
  {
    id: 'u1',
    name: 'Jordan Lee',
    email: 'jordan@example.com',
    role: 'admin',
    teamIds: ['team-platform'],
    status: 'active',
  },
  {
    id: 'u2',
    name: 'Sam Rivera',
    email: 'sam@example.com',
    role: 'member',
    teamIds: ['team-app', 'team-platform'],
    status: 'active',
  },
  {
    id: 'u3',
    name: 'Alex Chen',
    email: 'alex@example.com',
    role: 'oncall',
    teamIds: ['team-oncall'],
    status: 'active',
  },
  {
    id: 'u4',
    name: 'Riley Park',
    email: 'riley@example.com',
    role: 'member',
    teamIds: ['team-app'],
    status: 'pending',
  },
];

function roleBadgeClass(role: OrgRole): string {
  switch (role) {
    case 'admin':
      return 'bg-violet-500/15 text-violet-300 border-violet-500/25';
    case 'member':
      return 'bg-blue-500/15 text-blue-300 border-blue-500/25';
    case 'oncall':
      return 'bg-amber-500/15 text-amber-200 border-amber-500/30';
    default:
      return 'bg-gray-800 text-gray-400 border-gray-700';
  }
}

const navBtn = (active: boolean) =>
  `w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117] ${
    active ? 'bg-gray-800 text-white' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
  }`;

export default function Settings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('agent');
  const [teams, setTeams] = useState<MockTeam[]>(initialTeams);
  const [users, setUsers] = useState<MockUser[]>(initialUsers);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<OrgRole>('member');
  const [inviteTeamId, setInviteTeamId] = useState<string>(initialTeams[0]?.id ?? '');
  const [teamFormOpen, setTeamFormOpen] = useState(false);
  const [newTeamName, setNewTeamName] = useState('');
  const [newTeamDesc, setNewTeamDesc] = useState('');
  const [newTeamEnvs, setNewTeamEnvs] = useState<string[]>(['Staging', 'Dev']);

  const updateUserRole = (userId: string, role: OrgRole) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role } : u)));
  };

  const removeUser = (userId: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  };

  const toggleUserTeam = (userId: string, teamId: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        const has = u.teamIds.includes(teamId);
        return {
          ...u,
          teamIds: has ? u.teamIds.filter((id) => id !== teamId) : [...u.teamIds, teamId],
        };
      }),
    );
  };

  const submitInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const email = inviteEmail.trim();
    if (!email) return;
    const id = `u-${Date.now()}`;
    setUsers((prev) => [
      ...prev,
      {
        id,
        name: email.split('@')[0] ?? 'Invited',
        email,
        role: inviteRole,
        teamIds: inviteTeamId ? [inviteTeamId] : [],
        status: 'pending',
      },
    ]);
    setInviteEmail('');
    setInviteOpen(false);
  };

  const submitNewTeam = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newTeamName.trim();
    if (!name) return;
    const id = `team-${Date.now()}`;
    setTeams((prev) => [
      ...prev,
      { id, name, description: newTeamDesc.trim() || '—', environmentAccess: [...newTeamEnvs] },
    ]);
    setNewTeamName('');
    setNewTeamDesc('');
    setNewTeamEnvs(['Staging', 'Dev']);
    setTeamFormOpen(false);
  };

  const toggleNewTeamEnv = (env: string) => {
    setNewTeamEnvs((prev) => (prev.includes(env) ? prev.filter((e) => e !== env) : [...prev, env]));
  };

  const removeTeam = (teamId: string) => {
    setTeams((prev) => prev.filter((t) => t.id !== teamId));
    setUsers((prev) =>
      prev.map((u) => ({
        ...u,
        teamIds: u.teamIds.filter((id) => id !== teamId),
      })),
    );
  };

  const accessTab = activeTab === 'users' || activeTab === 'teams' || activeTab === 'permissions';

  return (
    <div className="h-full flex flex-col animate-in fade-in duration-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-100 mb-2">Settings</h2>
        <p className="text-gray-400">
          Configure the agent, data policies, integrations, and who can change what in your organization.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-3 space-y-1 max-h-none lg:max-h-[calc(100vh-12rem)] lg:overflow-y-auto pr-1">
          <p className="px-4 pt-1 pb-2 text-[10px] font-semibold uppercase tracking-wider text-gray-600">Infrastructure</p>
          <button type="button" onClick={() => setActiveTab('agent')} className={navBtn(activeTab === 'agent')}>
            <Terminal className="w-4 h-4 shrink-0" />
            Agent config
          </button>
          <button type="button" onClick={() => setActiveTab('rules')} className={navBtn(activeTab === 'rules')}>
            <Shield className="w-4 h-4 shrink-0" />
            Rules engine
          </button>
          <button type="button" onClick={() => setActiveTab('data')} className={navBtn(activeTab === 'data')}>
            <Database className="w-4 h-4 shrink-0" />
            Data retention
          </button>
          <button type="button" onClick={() => setActiveTab('integrations')} className={navBtn(activeTab === 'integrations')}>
            <Key className="w-4 h-4 shrink-0" />
            Integrations
          </button>

          <p className="px-4 pt-4 pb-2 text-[10px] font-semibold uppercase tracking-wider text-gray-600">Organization</p>
          <button type="button" onClick={() => setActiveTab('users')} className={navBtn(activeTab === 'users')}>
            <Users className="w-4 h-4 shrink-0" />
            Users
          </button>
          <button type="button" onClick={() => setActiveTab('teams')} className={navBtn(activeTab === 'teams')}>
            <UsersRound className="w-4 h-4 shrink-0" />
            Teams
          </button>
          <button type="button" onClick={() => setActiveTab('permissions')} className={navBtn(activeTab === 'permissions')}>
            <Lock className="w-4 h-4 shrink-0" />
            Roles & permissions
          </button>
        </div>

        <div className="lg:col-span-9 space-y-6">
          {activeTab === 'agent' && (
            <>
              <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-200 mb-4">Docker daemon connection</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1.5">Docker host</label>
                    <input
                      type="text"
                      defaultValue="unix:///var/run/docker.sock"
                      className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-300 font-mono text-sm focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="tls" className="rounded border-gray-700 bg-[#0D1117]" />
                    <label htmlFor="tls" className="text-sm text-gray-400">
                      Use TLS (Docker over TCP)
                    </label>
                  </div>
                </div>
              </div>

              <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-200 mb-4">Log ingestion</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1.5">Max log lines per container</label>
                    <select className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-300 text-sm focus:border-blue-500 outline-none">
                      <option>1000 lines</option>
                      <option>5000 lines</option>
                      <option>10000 lines</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1.5">Ignore containers (regex)</label>
                    <input
                      type="text"
                      defaultValue="^kube-system/.*|^datadog-agent$"
                      className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-300 font-mono text-sm focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'rules' && (
            <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-200 mb-4">Rules engine configuration</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-gray-300 font-medium">Enable AI explanations</h4>
                    <p className="text-sm text-gray-500">Use LLM to generate detailed root cause analysis.</p>
                  </div>
                  <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer shrink-0">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm" />
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-800">
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">Confidence threshold</label>
                  <input type="range" min="0" max="100" defaultValue="80" className="w-full" />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>More alerts</span>
                    <span>High confidence only</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'data' && (
            <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-200 mb-4">Data retention</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">Keep logs for</label>
                  <select className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-300 text-sm focus:border-blue-500 outline-none">
                    <option>7 days</option>
                    <option>14 days</option>
                    <option>30 days</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">Keep alerts for</label>
                  <select className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-300 text-sm focus:border-blue-500 outline-none">
                    <option>30 days</option>
                    <option>90 days</option>
                    <option>1 year</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'integrations' && (
            <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-200 mb-4">Integrations</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-800 rounded-lg gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center font-bold text-gray-300 shrink-0">S</div>
                    <div className="min-w-0">
                      <h4 className="text-gray-300 font-medium">Slack</h4>
                      <p className="text-xs text-gray-500">Send alerts to Slack channels</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm rounded transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-600"
                  >
                    Configure
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-800 rounded-lg gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center font-bold text-gray-300 shrink-0">P</div>
                    <div className="min-w-0">
                      <h4 className="text-gray-300 font-medium">PagerDuty</h4>
                      <p className="text-xs text-gray-500">Trigger incidents in PagerDuty</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm rounded transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-600"
                  >
                    Configure
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-200">Users</h3>
                  <p className="text-sm text-gray-500 mt-1">Invite people and assign roles. On-call is read-only in the console.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setInviteOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
                >
                  <Plus className="w-4 h-4" />
                  Invite user
                </button>
              </div>

              <div className="bg-[#161B22] border border-gray-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-800 text-left text-gray-500">
                        <th className="px-4 py-3 font-medium">User</th>
                        <th className="px-4 py-3 font-medium hidden md:table-cell">Role</th>
                        <th className="px-4 py-3 font-medium hidden lg:table-cell">Teams</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                        <th className="px-4 py-3 font-medium w-24" />
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id} className="border-b border-gray-800/80 last:border-0 hover:bg-gray-800/20">
                          <td className="px-4 py-3">
                            <div className="font-medium text-gray-200">{u.name}</div>
                            <div className="text-gray-500 text-xs">{u.email}</div>
                            <div className="md:hidden mt-2">
                              <select
                                value={u.role}
                                onChange={(e) => updateUserRole(u.id, e.target.value as OrgRole)}
                                className="bg-[#0D1117] border border-gray-700 rounded-lg px-2 py-1 text-xs text-gray-300 focus:border-blue-500 outline-none"
                                aria-label={`Role for ${u.name}`}
                              >
                                {(Object.keys(ROLE_LABELS) as OrgRole[]).map((r) => (
                                  <option key={r} value={r}>
                                    {ROLE_LABELS[r]}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </td>
                          <td className="px-4 py-3 hidden md:table-cell">
                            <select
                              value={u.role}
                              onChange={(e) => updateUserRole(u.id, e.target.value as OrgRole)}
                              className={`w-full max-w-[200px] bg-[#0D1117] border rounded-lg px-3 py-1.5 text-xs font-medium focus:border-blue-500 outline-none ${roleBadgeClass(u.role)}`}
                              aria-label={`Role for ${u.name}`}
                            >
                              {(Object.keys(ROLE_LABELS) as OrgRole[]).map((r) => (
                                <option key={r} value={r} className="bg-[#161B22] text-gray-200">
                                  {ROLE_LABELS[r]}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-3 hidden lg:table-cell">
                            <div className="flex flex-wrap gap-1.5">
                              {teams.length === 0 ? (
                                <span className="text-gray-600 text-xs">No teams</span>
                              ) : (
                                teams.map((t) => (
                                  <label
                                    key={t.id}
                                    className="inline-flex items-center gap-1.5 text-xs text-gray-400 cursor-pointer select-none"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={u.teamIds.includes(t.id)}
                                      onChange={() => toggleUserTeam(u.id, t.id)}
                                      className="rounded border-gray-600 bg-[#0D1117] text-blue-600 focus:ring-blue-500/50"
                                    />
                                    {t.name}
                                  </label>
                                ))
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`text-xs font-medium px-2 py-0.5 rounded border ${
                                u.status === 'active'
                                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                  : 'bg-amber-500/10 text-amber-300 border-amber-500/25'
                              }`}
                            >
                              {u.status === 'active' ? 'Active' : 'Pending invite'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => removeUser(u.id)}
                              className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
                              aria-label={`Remove ${u.name}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="text-xs text-gray-600">
                Demo only: changes stay in this browser session. Production would sync to your identity provider and audit log.
              </p>
            </>
          )}

          {activeTab === 'teams' && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-200">Teams</h3>
                  <p className="text-sm text-gray-500 mt-1">Group members and scope which environments they can access.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setTeamFormOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-200 text-sm font-medium rounded-lg border border-gray-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-600"
                >
                  <Plus className="w-4 h-4" />
                  New team
                </button>
              </div>

              <div className="space-y-3">
                {teams.map((t) => (
                  <div key={t.id} className="bg-[#161B22] border border-gray-800 rounded-xl p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h4 className="text-gray-100 font-semibold">{t.name}</h4>
                      <p className="text-sm text-gray-500 mt-1">{t.description}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {t.environmentAccess.map((env) => (
                          <span
                            key={env}
                            className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#0D1117] border border-gray-700 text-gray-400"
                          >
                            {env}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-gray-600 mt-3">
                        {users.filter((u) => u.teamIds.includes(t.id)).length} member
                        {users.filter((u) => u.teamIds.includes(t.id)).length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeTeam(t.id)}
                      className="self-start sm:self-center px-3 py-1.5 text-xs text-gray-500 hover:text-red-400 border border-gray-800 hover:border-red-500/30 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
                    >
                      Remove team
                    </button>
                  </div>
                ))}
                {teams.length === 0 && (
                  <div className="text-center py-12 text-gray-500 text-sm border border-dashed border-gray-800 rounded-xl">
                    No teams yet. Create one to assign environment access.
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'permissions' && (
            <>
              <div className="mb-2">
                <h3 className="text-lg font-semibold text-gray-200">Roles & permissions</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Reference matrix for the demo app. Matches the on-call read-only banner in the shell: only Admin and Member can change org settings;
                  On-call can investigate but not reconfigure.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {(Object.keys(ROLE_LABELS) as OrgRole[]).map((role) => (
                  <div
                    key={role}
                    className={`rounded-xl border p-4 ${role === 'admin' ? 'border-violet-500/30 bg-violet-500/5' : role === 'member' ? 'border-blue-500/20 bg-blue-500/5' : 'border-amber-500/25 bg-amber-500/5'}`}
                  >
                    <h4 className={`text-sm font-semibold ${role === 'admin' ? 'text-violet-200' : role === 'member' ? 'text-blue-200' : 'text-amber-200'}`}>
                      {ROLE_LABELS[role]}
                    </h4>
                    <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                      {role === 'admin' && 'Full org control: users, teams, billing, and all technical settings.'}
                      {role === 'member' && 'Day-to-day engineering: all views plus environments; cannot manage users or billing.'}
                      {role === 'oncall' && 'Incident response: read the console, acknowledge alerts, no settings or user admin.'}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-[#161B22] border border-gray-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm min-w-[640px]">
                    <thead>
                      <tr className="border-b border-gray-800 bg-[#0D1117]/80">
                        <th className="px-4 py-3 text-left font-medium text-gray-400 w-[40%]">Permission</th>
                        <th className="px-3 py-3 text-center font-medium text-violet-300 w-[20%]">Admin</th>
                        <th className="px-3 py-3 text-center font-medium text-blue-300 w-[20%]">Member</th>
                        <th className="px-3 py-3 text-center font-medium text-amber-200 w-[20%]">On-call</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PERMISSION_MATRIX.map((row) => (
                        <tr key={row.key} className="border-b border-gray-800/80 last:border-0">
                          <td className="px-4 py-3">
                            <div className="text-gray-200 font-medium">{row.label}</div>
                            <div className="text-xs text-gray-600 mt-0.5">{row.description}</div>
                          </td>
                          <td className="px-3 py-3 text-center">
                            {row.admin ? <Check className="w-5 h-5 text-emerald-400 mx-auto" aria-label="Yes" /> : <X className="w-5 h-5 text-gray-600 mx-auto" aria-label="No" />}
                          </td>
                          <td className="px-3 py-3 text-center">
                            {row.member ? <Check className="w-5 h-5 text-emerald-400 mx-auto" aria-label="Yes" /> : <X className="w-5 h-5 text-gray-600 mx-auto" aria-label="No" />}
                          </td>
                          <td className="px-3 py-3 text-center">
                            {row.oncall ? <Check className="w-5 h-5 text-emerald-400 mx-auto" aria-label="Yes" /> : <X className="w-5 h-5 text-gray-600 mx-auto" aria-label="No" />}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {!accessTab && (
            <div className="flex justify-end">
              <button
                type="button"
                className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
              >
                Save configuration
              </button>
            </div>
          )}
        </div>
      </div>

      {inviteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(e) => e.target === e.currentTarget && setInviteOpen(false)}
        >
          <div
            className="bg-[#161B22] border border-gray-800 rounded-xl w-full max-w-md shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="invite-title"
          >
            <div className="p-6 border-b border-gray-800 flex items-center justify-between">
              <h2 id="invite-title" className="text-lg font-bold text-gray-100 flex items-center gap-2">
                <Mail className="w-5 h-5 text-blue-400" />
                Invite user
              </h2>
              <button
                type="button"
                onClick={() => setInviteOpen(false)}
                className="p-1 rounded-lg text-gray-500 hover:text-gray-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-600"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={submitInvite} className="p-6 space-y-4">
              <div>
                <label htmlFor="invite-email" className="block text-sm font-medium text-gray-400 mb-1.5">
                  Email
                </label>
                <input
                  id="invite-email"
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@company.com"
                  className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-200 focus:border-blue-500 outline-none"
                  autoFocus
                />
              </div>
              <div>
                <label htmlFor="invite-role" className="block text-sm font-medium text-gray-400 mb-1.5">
                  Role
                </label>
                <select
                  id="invite-role"
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as OrgRole)}
                  className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-300 text-sm focus:border-blue-500 outline-none"
                >
                  {(Object.keys(ROLE_LABELS) as OrgRole[]).map((r) => (
                    <option key={r} value={r}>
                      {ROLE_LABELS[r]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="invite-team" className="block text-sm font-medium text-gray-400 mb-1.5">
                  Initial team
                </label>
                <select
                  id="invite-team"
                  value={inviteTeamId}
                  onChange={(e) => setInviteTeamId(e.target.value)}
                  className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-300 text-sm focus:border-blue-500 outline-none"
                >
                  <option value="">None</option>
                  {teams.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setInviteOpen(false)}
                  className="px-4 py-2 text-sm text-gray-400 hover:text-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-600 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!inviteEmail.trim()}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-sm font-medium rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Send invite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {teamFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(e) => e.target === e.currentTarget && setTeamFormOpen(false)}
        >
          <div
            className="bg-[#161B22] border border-gray-800 rounded-xl w-full max-w-md shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="team-title"
          >
            <div className="p-6 border-b border-gray-800 flex items-center justify-between">
              <h2 id="team-title" className="text-lg font-bold text-gray-100">
                New team
              </h2>
              <button
                type="button"
                onClick={() => setTeamFormOpen(false)}
                className="p-1 rounded-lg text-gray-500 hover:text-gray-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-600"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={submitNewTeam} className="p-6 space-y-4">
              <div>
                <label htmlFor="team-name" className="block text-sm font-medium text-gray-400 mb-1.5">
                  Name
                </label>
                <input
                  id="team-name"
                  type="text"
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  placeholder="e.g. SRE East"
                  className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-200 focus:border-blue-500 outline-none"
                  autoFocus
                />
              </div>
              <div>
                <label htmlFor="team-desc" className="block text-sm font-medium text-gray-400 mb-1.5">
                  Description
                </label>
                <input
                  id="team-desc"
                  type="text"
                  value={newTeamDesc}
                  onChange={(e) => setNewTeamDesc(e.target.value)}
                  placeholder="Short purpose"
                  className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-200 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <span className="block text-sm font-medium text-gray-400 mb-2">Environment access</span>
                <div className="flex flex-wrap gap-3">
                  {ENV_OPTIONS.map((env) => (
                    <label key={env} className="inline-flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newTeamEnvs.includes(env)}
                        onChange={() => toggleNewTeamEnv(env)}
                        className="rounded border-gray-600 bg-[#0D1117]"
                      />
                      {env}
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setTeamFormOpen(false)}
                  className="px-4 py-2 text-sm text-gray-400 hover:text-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-600 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newTeamName.trim()}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-sm font-medium rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Create team
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
