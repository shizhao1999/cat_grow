import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ArrowLeft, Camera, Trash2, Save, Cat } from 'lucide-react';
import { CatProfile, CatGender, CatSource } from '../types';

const AddCatPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, addCat, updateCat, deleteCat } = useLocalStorage();
  const existingCat = data.cats.find(c => c.id === id);

  const [formData, setFormData] = useState<Omit<CatProfile, 'id'>>({
    name: '',
    gender: 'male',
    breed: '',
    birthday: '',
    color: '',
    source: 'adoption',
    isNeutered: false,
    avatar: undefined,
  });

  useEffect(() => {
    if (existingCat) {
      const { id: _, ...rest } = existingCat;
      setFormData(rest);
    }
  }, [existingCat]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (id) {
      updateCat(id, formData);
    } else {
      addCat(formData);
    }
    navigate('/');
  };

  const handleDelete = () => {
    if (id && window.confirm('确定要删除这只猫咪的所有记录吗？此操作不可撤销。')) {
      deleteCat(id);
      navigate('/');
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatar: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center mb-4">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-400">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-gray-800">{id ? '编辑猫咪' : '添加猫咪'}</h2>
        <div className="w-10"></div>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex flex-col items-center">
          <div className="relative group">
            <div className="w-24 h-24 bg-pink-100 rounded-3xl overflow-hidden border-2 border-white shadow-md">
              {formData.avatar ? (
                <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-primary/40">
                  <Cat size={40} />
                </div>
              )}
            </div>
            <label className="absolute -bottom-2 -right-2 bg-primary text-white p-2 rounded-2xl shadow-lg cursor-pointer">
              <Camera size={16} />
              <input type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            </label>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">姓名</label>
            <input 
              required
              type="text" 
              className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              placeholder="主子的尊姓大名"
              value={formData.name}
              onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">性别</label>
              <select 
                className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                value={formData.gender}
                onChange={e => setFormData(prev => ({ ...prev, gender: e.target.value as CatGender }))}
              >
                <option value="male">小公猫</option>
                <option value="female">小母猫</option>
                <option value="other">未知</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">品种</label>
              <input 
                type="text" 
                className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="例如：英短蓝猫"
                value={formData.breed}
                onChange={e => setFormData(prev => ({ ...prev, breed: e.target.value }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">生日</label>
              <input 
                type="date" 
                className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                value={formData.birthday}
                onChange={e => setFormData(prev => ({ ...prev, birthday: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">来源</label>
              <select 
                className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                value={formData.source}
                onChange={e => setFormData(prev => ({ ...prev, source: e.target.value as CatSource }))}
              >
                <option value="adoption">领养</option>
                <option value="purchase">购买</option>
                <option value="stray">流浪救助</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">花色</label>
            <input 
              type="text" 
              className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              placeholder="例如：三花、橘白"
              value={formData.color}
              onChange={e => setFormData(prev => ({ ...prev, color: e.target.value }))}
            />
          </div>

          <div className="flex items-center gap-2 p-1">
            <input 
              id="neutered"
              type="checkbox" 
              className="w-5 h-5 rounded-lg border-pink-200 text-primary focus:ring-primary"
              checked={formData.isNeutered}
              onChange={e => setFormData(prev => ({ ...prev, isNeutered: e.target.checked }))}
            />
            <label htmlFor="neutered" className="text-sm font-bold text-gray-700">已绝育</label>
          </div>
        </div>

        <div className="flex gap-4 pt-6">
          {id && (
            <button 
              type="button"
              onClick={handleDelete}
              className="flex-1 bg-white border-2 border-red-100 text-red-500 font-bold py-4 rounded-3xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              <Trash2 size={20} />
              删除
            </button>
          )}
          <button 
            type="submit"
            className="flex-[2] bg-primary text-white font-bold py-4 rounded-3xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-transform"
          >
            <Save size={20} />
            {id ? '保存修改' : '确认添加'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCatPage;
