const API_BASE = 'https://api.alquran.cloud/v1';

export const quranApi = {
  getAllSurahs: async () => {
    const response = await fetch(`${API_BASE}/surah`);
    const data = await response.json();
    return data.data;
  },

  getSurah: async (number: number) => {
    const response = await fetch(`${API_BASE}/surah/${number}`);
    const data = await response.json();
    return data.data;
  },

  getAyah: async (reference: string) => {
    const response = await fetch(`${API_BASE}/ayah/${reference}`);
    const data = await response.json();
    return data.data;
  }
};
