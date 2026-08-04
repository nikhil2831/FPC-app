'use server';

import db from '@/lib/db';

export async function getSettings() {
  try {
    const [rows] = await db.query('SELECT setting_key, setting_value FROM system_settings');
    const settings = {};
    rows.forEach(row => {
      settings[row.setting_key] = row.setting_value;
    });
    return { success: true, data: settings };
  } catch (error) {
    console.error('Failed to get settings:', error);
    return { success: false, error: 'Failed to fetch settings from database' };
  }
}

export async function saveSettings(settingsData) {
  try {
    // Start a transaction if needed, or just execute multiple queries
    for (const [key, value] of Object.entries(settingsData)) {
      await db.query(
        `INSERT INTO system_settings (setting_key, setting_value) 
         VALUES (?, ?) 
         ON DUPLICATE KEY UPDATE setting_value = ?`,
        [key, String(value), String(value)]
      );
    }
    return { success: true };
  } catch (error) {
    console.error('Failed to save settings:', error);
    return { success: false, error: 'Failed to save settings to database' };
  }
}
