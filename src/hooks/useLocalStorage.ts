import { useState, useEffect } from 'react';
import { AppData } from '../types';

const STORAGE_KEY = 'cat_life_data';

const initialData: AppData = {
  cats: [],
  weightRecords: [],
  growthRecords: [],
  dailyRecords: [],
  medicalRecords: [],
  milestones: [],
  diaries: [],
};

export const useLocalStorage = () => {
  const [data, setData] = useState<AppData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialData;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const addCat = (cat: Omit<CatProfile, 'id'>) => {
    const newCat = { ...cat, id: crypto.randomUUID() };
    setData(prev => ({ ...prev, cats: [...prev.cats, newCat] }));
    return newCat.id;
  };

  const updateCat = (id: string, updates: Partial<CatProfile>) => {
    setData(prev => ({
      ...prev,
      cats: prev.cats.map(cat => cat.id === id ? { ...cat, ...updates } : cat)
    }));
  };

  const deleteCat = (id: string) => {
    setData(prev => ({
      ...prev,
      cats: prev.cats.filter(cat => cat.id !== id),
      weightRecords: prev.weightRecords.filter(r => r.catId !== id),
      growthRecords: prev.growthRecords.filter(r => r.catId !== id),
      dailyRecords: prev.dailyRecords.filter(r => r.catId !== id),
      medicalRecords: prev.medicalRecords.filter(r => r.catId !== id),
      milestones: prev.milestones.filter(r => r.catId !== id),
      diaries: prev.diaries.filter(r => r.catId !== id),
    }));
  };

  const addWeightRecord = (record: Omit<WeightRecord, 'id'>) => {
    const newRecord = { ...record, id: crypto.randomUUID() };
    setData(prev => ({ ...prev, weightRecords: [...prev.weightRecords, newRecord] }));
  };

  const addMedicalRecord = (record: Omit<MedicalRecord, 'id'>) => {
    const newRecord = { ...record, id: crypto.randomUUID() };
    setData(prev => ({ ...prev, medicalRecords: [...prev.medicalRecords, newRecord] }));
  };

  const addDailyRecord = (record: Omit<DailyRecord, 'id'>) => {
    const newRecord = { ...record, id: crypto.randomUUID() };
    setData(prev => ({ ...prev, dailyRecords: [...prev.dailyRecords, newRecord] }));
  };

  const addDiaryEntry = (entry: Omit<DiaryEntry, 'id'>) => {
    const newEntry = { ...entry, id: crypto.randomUUID() };
    setData(prev => ({ ...prev, diaries: [...prev.diaries, newEntry] }));
  };

  return {
    data,
    addCat,
    updateCat,
    deleteCat,
    addWeightRecord,
    addMedicalRecord,
    addDailyRecord,
    addDiaryEntry,
  };
};
