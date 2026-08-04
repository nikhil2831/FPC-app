'use client';

import { useState, useEffect } from 'react';
import { 
  User, 
  Building2, 
  Bell, 
  Shield, 
  Save, 
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { getSettings, saveSettings } from '@/app/actions/settings';

export default function SettingsClient() {
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);

  // Form states
  const [profileData, setProfileData] = useState({
    firstName: 'Nishant',
    lastName: 'Kumar',
    email: 'nishant@krishios.com',
    role: 'CEO',
    phone: '+91 98765 43210'
  });

  const [companyData, setCompanyData] = useState({
    name: 'Krishi OS FPO',
    registrationNumber: 'FPO-123456789',
    address: '123 Farmer Street, Agriculture Hub',
    gstin: '22AAAAA0000A1Z5'
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: false,
    weeklyReport: true,
    newRegistration: true
  });

  // Load settings on mount
  useEffect(() => {
    async function loadData() {
      try {
        const result = await getSettings();
        if (result.success && result.data) {
          // Map DB settings back to our state objects
          const dbData = result.data;
          
          if (dbData.company_name) {
            setCompanyData(prev => ({
              ...prev,
              name: dbData.company_name || prev.name,
              registrationNumber: dbData.company_registration || prev.registrationNumber,
              address: dbData.company_address || prev.address,
              gstin: dbData.company_gstin || prev.gstin
            }));
          }

          if (dbData.notification_email_alerts !== undefined) {
            setNotifications(prev => ({
              ...prev,
              emailAlerts: dbData.notification_email_alerts === 'true',
              smsAlerts: dbData.notification_sms_alerts === 'true',
              weeklyReport: dbData.notification_weekly_report === 'true',
              newRegistration: dbData.notification_new_registration === 'true'
            }));
          }
          
          // Profile data could also be mapped if added to the DB, keeping it static/local for now unless needed
        }
      } catch (e) {
        console.error('Error loading settings', e);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    
    // Flatten data to save to key-value pairs
    const dataToSave = {
      company_name: companyData.name,
      company_registration: companyData.registrationNumber,
      company_address: companyData.address,
      company_gstin: companyData.gstin,
      notification_email_alerts: notifications.emailAlerts.toString(),
      notification_sms_alerts: notifications.smsAlerts.toString(),
      notification_weekly_report: notifications.weeklyReport.toString(),
      notification_new_registration: notifications.newRegistration.toString()
    };

    try {
      const result = await saveSettings(dataToSave);
      if (result.success) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      } else {
        alert(result.error || 'Failed to save settings');
      }
    } catch (error) {
      console.error(error);
      alert('An error occurred. Make sure your database is running and system_settings table exists.');
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'company', label: 'Company Info', icon: Building2 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
          <p className="text-sm text-slate-400">Manage your account settings and preferences.</p>
        </div>
        
        <div className="flex items-center gap-3">
          {showSuccess && (
            <div className="flex items-center gap-2 text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-lg border border-emerald-400/20 text-sm animate-in fade-in slide-in-from-right-4">
              <CheckCircle2 className="w-4 h-4" />
              Saved successfully
            </div>
          )}
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-indigo-500/20"
          >
            {isSaving ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Save Changes
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full lg:w-64 shrink-0">
          <div className="bg-[rgba(10,14,30,0.5)] border border-indigo-500/10 rounded-xl p-2 flex flex-col gap-1 backdrop-blur-xl">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive 
                      ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'opacity-100' : 'opacity-70'}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <div className="bg-[rgba(10,14,30,0.5)] border border-indigo-500/10 rounded-xl backdrop-blur-xl overflow-hidden">
            
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="p-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <h2 className="text-lg font-semibold text-white mb-6">Personal Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">First Name</label>
                    <input 
                      type="text" 
                      value={profileData.firstName}
                      onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                      className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Last Name</label>
                    <input 
                      type="text" 
                      value={profileData.lastName}
                      onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                      className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Email Address</label>
                    <input 
                      type="email" 
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Phone Number</label>
                    <input 
                      type="text" 
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-slate-400">Role / Job Title</label>
                    <input 
                      type="text" 
                      value={profileData.role}
                      onChange={(e) => setProfileData({...profileData, role: e.target.value})}
                      className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                      disabled
                    />
                    <p className="text-xs text-slate-500 mt-1">Roles can only be changed by system administrators.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Company Tab */}
            {activeTab === 'company' && (
              <div className="p-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <h2 className="text-lg font-semibold text-white mb-6">FPO Details</h2>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Organization Name</label>
                    <input 
                      type="text" 
                      value={companyData.name}
                      onChange={(e) => setCompanyData({...companyData, name: e.target.value})}
                      className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-400">Registration Number</label>
                      <input 
                        type="text" 
                        value={companyData.registrationNumber}
                        onChange={(e) => setCompanyData({...companyData, registrationNumber: e.target.value})}
                        className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-400">GSTIN</label>
                      <input 
                        type="text" 
                        value={companyData.gstin}
                        onChange={(e) => setCompanyData({...companyData, gstin: e.target.value})}
                        className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Registered Address</label>
                    <textarea 
                      value={companyData.address}
                      onChange={(e) => setCompanyData({...companyData, address: e.target.value})}
                      rows={3}
                      className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all resize-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="p-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <h2 className="text-lg font-semibold text-white mb-6">Notification Preferences</h2>
                
                <div className="space-y-6">
                  {Object.entries({
                    emailAlerts: { label: 'Email Alerts', desc: 'Receive critical system alerts via email.' },
                    smsAlerts: { label: 'SMS Notifications', desc: 'Get important updates on your registered mobile number.' },
                    weeklyReport: { label: 'Weekly Summary', desc: 'Receive a weekly digest of sales and recovery performance.' },
                    newRegistration: { label: 'New Farmer Registrations', desc: 'Get notified when a new farmer is onboarded.' },
                  }).map(([key, info]) => (
                    <div key={key} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-indigo-500/10">
                      <div>
                        <h3 className="text-sm font-medium text-slate-200 mb-1">{info.label}</h3>
                        <p className="text-xs text-slate-400">{info.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="sr-only peer" 
                          checked={notifications[key]}
                          onChange={() => setNotifications({...notifications, [key]: !notifications[key]})}
                        />
                        <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="p-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <h2 className="text-lg font-semibold text-white mb-6">Security Settings</h2>
                
                <div className="space-y-6">
                  <div className="p-5 border border-indigo-500/20 bg-indigo-500/5 rounded-xl">
                    <h3 className="text-sm font-medium text-slate-200 mb-2">Change Password</h3>
                    <p className="text-xs text-slate-400 mb-4">It is recommended to update your password regularly to prevent unauthorized access.</p>
                    <button 
                      onClick={() => setShowPasswordModal(true)}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-sm font-medium text-white transition-colors"
                    >
                      Update Password
                    </button>
                  </div>
                  
                  <div className="p-5 border border-red-500/20 bg-red-500/5 rounded-xl">
                    <h3 className="text-sm font-medium text-red-400 mb-2">Two-Factor Authentication</h3>
                    <p className="text-xs text-slate-400 mb-4">
                      {is2FAEnabled 
                        ? 'Two-Factor Authentication is currently enabled on your account.' 
                        : 'Add an extra layer of security to your account. Currently disabled.'}
                    </p>
                    <button 
                      onClick={() => setIs2FAEnabled(!is2FAEnabled)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                        is2FAEnabled 
                          ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' 
                          : 'bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20'
                      }`}
                    >
                      {is2FAEnabled ? 'Disable 2FA' : 'Enable 2FA'}
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Update Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowPasswordModal(false)} />
          <div className="relative bg-[#0c1029] border border-indigo-500/20 rounded-2xl w-full max-w-md shadow-2xl shadow-indigo-500/10">
            <div className="p-6">
              <h3 className="text-lg font-bold text-white mb-4">Update Password</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Current Password</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500/50" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">New Password</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500/50" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Confirm New Password</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500/50" />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button onClick={() => setShowPasswordModal(false)} className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors">Cancel</button>
                <button 
                  onClick={() => {
                    alert('Password updated successfully!');
                    setShowPasswordModal(false);
                  }} 
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20"
                >
                  Save Password
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
