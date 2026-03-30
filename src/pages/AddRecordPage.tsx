import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ArrowLeft, Save, Activity, Shield, Heart, FileText, Camera } from 'lucide-react';
import { format } from 'date-fns';

const AddRecordPage: React.FC = () => {
  const { catId, type } = useParams<{ catId: string, type: string }>();
  const navigate = useNavigate();
  const { data, addWeightRecord, addMedicalRecord, addDailyRecord } = useLocalStorage();
  const cat = data.cats.find(c => c.id === catId);

  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [weight, setWeight] = useState('');
  const [note, setNote] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [nextReminder, setNextReminder] = useState('');
  const [food, setFood] = useState('');
  const [water, setWater] = useState('');
  const [poop, setPoop] = useState('正常');
  const [mood, setMood] = useState('开心');

  if (!cat) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (type === 'weight') {
      addWeightRecord({ catId: catId!, date, weight: parseFloat(weight), note });
    } else if (['vaccine', 'deworming', 'medical', 'checkup'].includes(type!)) {
      addMedicalRecord({
        catId: catId!,
        date,
        type: type as any,
        name: name || (type === 'vaccine' ? '接种疫苗' : type === 'deworming' ? '进行驱虫' : '医疗检查'),
        description,
        nextReminderDate: nextReminder || undefined,
      });
    } else if (type === 'daily') {
      addDailyRecord({
        catId: catId!,
        date,
        food,
        water,
        poop,
        mood,
        note,
      });
    }

    navigate(`/cat/${catId}`);
  };

  const getTitle = () => {
    switch(type) {
      case 'weight': return '记录体重';
      case 'vaccine': return '记录疫苗';
      case 'deworming': return '记录驱虫';
      case 'medical': return '记录医疗';
      case 'daily': return '日常记录';
      default: return '添加记录';
    }
  };

  const getIcon = () => {
    switch(type) {
      case 'weight': return <Activity className="text-blue-400" />;
      case 'vaccine': return <Shield className="text-blue-400" />;
      case 'deworming': return <Heart className="text-green-400" />;
      case 'daily': return <FileText className="text-orange-400" />;
      default: return <Activity className="text-primary" />;
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center mb-4">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-400">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-gray-800">{getTitle()}</h2>
        <div className="w-10"></div>
      </header>

      <div className="bg-white p-4 rounded-3xl border border-pink-50 flex items-center gap-3">
        <div className="p-2 bg-pink-50 rounded-xl">
          {getIcon()}
        </div>
        <div>
          <p className="text-xs text-gray-400">正在为记录</p>
          <p className="text-sm font-bold text-gray-800">{cat.name}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">日期</label>
            <input 
              required
              type="date" 
              className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              value={date}
              onChange={e => setDate(e.target.value)}
            />
          </div>

          {type === 'weight' && (
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">体重 (kg)</label>
              <input 
                required
                type="number" 
                step="0.01"
                placeholder="0.00"
                className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-xl font-bold text-primary"
                value={weight}
                onChange={e => setWeight(e.target.value)}
              />
            </div>
          )}

          {(type === 'vaccine' || type === 'deworming' || type === 'medical') && (
            <>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">项目名称</label>
                <input 
                  required
                  type="text" 
                  placeholder={type === 'vaccine' ? '疫苗名称' : type === 'deworming' ? '驱虫药品牌' : '疾病症状/诊断'}
                  className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">详细说明</label>
                <textarea 
                  rows={3}
                  className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="补充更多细节..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">下次提醒 (可选)</label>
                <input 
                  type="date" 
                  className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  value={nextReminder}
                  onChange={e => setNextReminder(e.target.value)}
                />
              </div>
            </>
          )}

          {type === 'daily' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">食物</label>
                  <input 
                    type="text" 
                    placeholder="吃啥了"
                    className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    value={food}
                    onChange={e => setFood(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">饮水</label>
                  <input 
                    type="text" 
                    placeholder="喝多不"
                    className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    value={water}
                    onChange={e => setWater(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">排便</label>
                  <select 
                    className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    value={poop}
                    onChange={e => setPoop(e.target.value)}
                  >
                    <option value="正常">正常</option>
                    <option value="软便">软便</option>
                    <option value="拉稀">拉稀</option>
                    <option value="便秘">便秘</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">心情</label>
                  <select 
                    className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    value={mood}
                    onChange={e => setMood(e.target.value)}
                  >
                    <option value="开心">开心</option>
                    <option value="调皮">调皮</option>
                    <option value="懒洋洋">懒洋洋</option>
                    <option value="不爽">不爽</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {type !== 'daily' && (
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">备注</label>
              <textarea 
                rows={2}
                className="w-full bg-white border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="记录一些有趣的小事..."
                value={note}
                onChange={e => setNote(e.target.value)}
              />
            </div>
          )}
        </div>

        <button 
          type="submit"
          className="w-full bg-primary text-white font-bold py-4 rounded-3xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-transform"
        >
          <Save size={20} />
          保存记录
        </button>
      </form>
    </div>
  );
};

export default AddRecordPage;
