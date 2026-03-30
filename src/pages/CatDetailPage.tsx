import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { 
  ArrowLeft, Edit, Plus, Activity, Heart, Shield, 
  Calendar, FileText, ChevronRight, Cat as CatIcon,
  TrendingUp, TrendingDown, Clock
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { format, differenceInMonths, parseISO } from 'date-fns';
import { zhCN } from 'date-fns/locale';

const CatDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data } = useLocalStorage();
  const cat = data.cats.find(c => c.id === id);
  const weightRecords = data.weightRecords.filter(r => r.catId === id).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const medicalRecords = data.medicalRecords.filter(r => r.catId === id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  const [activeTab, setActiveTab] = useState<'overview' | 'growth' | 'medical'>('overview');

  if (!cat) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <CatIcon size={64} className="text-gray-300 mb-4" />
        <p className="text-gray-500">哎呀，没找到这只小猫...</p>
        <button onClick={() => navigate('/')} className="mt-4 text-primary font-bold">返回首页</button>
      </div>
    );
  }

  const latestWeight = weightRecords.length > 0 ? weightRecords[weightRecords.length - 1].weight : null;
  const prevWeight = weightRecords.length > 1 ? weightRecords[weightRecords.length - 2].weight : null;
  const weightDiff = latestWeight && prevWeight ? (latestWeight - prevWeight).toFixed(2) : null;

  const ageInMonths = cat.birthday ? differenceInMonths(new Date(), parseISO(cat.birthday)) : 0;
  const ageInYears = ageInMonths / 12;
  let humanAge: string;
  
  if (ageInYears <= 1) {
    humanAge = (ageInYears * 15).toFixed(1);
  } else if (ageInYears <= 2) {
    humanAge = (15 + (ageInYears - 1) * 9).toFixed(1);
  } else {
    humanAge = (24 + (ageInYears - 2) * 4).toFixed(1);
  }

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center mb-4">
        <button onClick={() => navigate('/')} className="p-2 -ml-2 text-gray-400">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-gray-800">{cat.name}</h2>
        <Link to={`/edit-cat/${cat.id}`} className="p-2 -mr-2 text-gray-400">
          <Edit size={20} />
        </Link>
      </header>

      {/* Profile Card */}
      <div className="bg-white p-5 rounded-[2.5rem] shadow-sm border border-pink-50 flex items-center gap-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-pink-50 rounded-bl-[2.5rem] -z-10 opacity-50"></div>
        <div className="w-20 h-20 bg-pink-100 rounded-3xl overflow-hidden flex-shrink-0 border-2 border-white shadow-sm">
          {cat.avatar ? (
            <img src={cat.avatar} alt={cat.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-primary/40">
              <CatIcon size={40} />
            </div>
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-gray-800">{cat.name}</h3>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${cat.gender === 'male' ? 'bg-blue-50 text-blue-500' : 'bg-pink-50 text-pink-500'}`}>
              {cat.gender === 'male' ? '小公猫' : '小母猫'}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">{cat.breed} · {ageInMonths}个月</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-xs bg-orange-50 text-orange-400 px-2 py-0.5 rounded-full font-medium">人类 {humanAge} 岁</span>
            {cat.isNeutered && <span className="text-xs bg-green-50 text-green-400 px-2 py-0.5 rounded-full font-medium">已绝育</span>}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white/50 p-1 rounded-2xl gap-1 border border-pink-50">
        {(['overview', 'growth', 'medical'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === tab ? 'bg-white text-primary shadow-sm' : 'text-gray-400'
            }`}
          >
            {tab === 'overview' ? '总览' : tab === 'growth' ? '成长' : '医疗'}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-3xl border border-pink-50 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div className="p-2 bg-blue-50 text-blue-400 rounded-2xl">
                    <Activity size={20} />
                  </div>
                  {weightDiff && (
                    <div className={`flex items-center text-[10px] font-bold ${Number(weightDiff) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {Number(weightDiff) >= 0 ? <TrendingUp size={12} className="mr-0.5" /> : <TrendingDown size={12} className="mr-0.5" />}
                      {Math.abs(Number(weightDiff))}kg
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-400">当前体重</p>
                <p className="text-xl font-bold text-gray-800">{latestWeight ? `${latestWeight}kg` : '--'}</p>
              </div>
            <div className="bg-white p-4 rounded-3xl border border-pink-50 shadow-sm">
                <div className="p-2 bg-orange-50 text-orange-400 rounded-2xl w-fit mb-2">
                  <Heart size={20} />
                </div>
                <p className="text-xs text-gray-400">喂养建议</p>
                <p className="text-sm font-bold text-gray-800">
                  {latestWeight ? `${Math.round(latestWeight * 50)} - ${Math.round(latestWeight * 60)}g / 天` : '待完善体重'}
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-pink-50 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-gray-800 flex items-center gap-2">
                  <Clock size={18} className="text-primary" />
                  待办提醒
                </h4>
                <button className="text-xs text-primary font-bold">全部</button>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-pink-50/30 rounded-2xl border border-pink-50/50">
                  <div className="p-2 bg-white rounded-xl text-primary shadow-sm">
                    <Shield size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-700">体内驱虫</p>
                    <p className="text-[10px] text-gray-400">建议 2026-04-15 前完成</p>
                  </div>
                  <button className="text-[10px] bg-primary text-white px-2 py-1 rounded-full font-bold">去完成</button>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-pink-50 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-gray-800 flex items-center gap-2">
                  <FileText size={18} className="text-blue-400" />
                  最近记录
                </h4>
                <Link to={`/cat/${cat.id}/add-record/daily`} className="text-primary"><Plus size={20} /></Link>
              </div>
              <p className="text-center py-8 text-gray-300 text-sm">还没有日常记录哦~</p>
            </div>
          </div>
        )}

        {activeTab === 'growth' && (
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-3xl border border-pink-50 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-bold text-gray-800">体重趋势 (kg)</h4>
                <Link to={`/cat/${cat.id}/add-record/weight`} className="p-1 bg-pink-50 text-primary rounded-lg">
                  <Plus size={18} />
                </Link>
              </div>
              <div className="h-48 w-full">
                {weightRecords.length > 1 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weightRecords}>
                      <defs>
                        <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#FFB6C1" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#FFB6C1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                      <XAxis 
                        dataKey="date" 
                        tick={{fontSize: 10}} 
                        axisLine={false} 
                        tickLine={false}
                        tickFormatter={(val) => format(parseISO(val), 'MM-dd')}
                      />
                      <YAxis tick={{fontSize: 10}} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                        labelFormatter={(val) => format(parseISO(val), 'yyyy-MM-dd')}
                      />
                      <Area type="monotone" dataKey="weight" stroke="#FFB6C1" strokeWidth={3} fillOpacity={1} fill="url(#colorWeight)" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-gray-300 text-sm">
                    <TrendingUp size={32} className="mb-2 opacity-20" />
                    需要至少2次记录生成图表
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-pink-50 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-pink-50 flex justify-between items-center">
                <h4 className="font-bold text-gray-800">历史体重</h4>
              </div>
              <div className="divide-y divide-pink-50">
                {weightRecords.slice().reverse().map(record => (
                  <div key={record.id} className="p-4 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-gray-700">{record.weight} kg</p>
                      <p className="text-[10px] text-gray-400">{format(parseISO(record.date), 'yyyy-MM-dd')}</p>
                    </div>
                    {record.note && <p className="text-xs text-gray-400 italic max-w-[150px] truncate">{record.note}</p>}
                  </div>
                ))}
                {weightRecords.length === 0 && <p className="p-8 text-center text-gray-300 text-sm">暂无体重记录</p>}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'medical' && (
          <div className="space-y-4">
            <div className="flex gap-4">
              <Link 
                to={`/cat/${cat.id}/add-record/vaccine`}
                className="flex-1 bg-white p-4 rounded-3xl border border-pink-50 shadow-sm flex flex-col items-center gap-2"
              >
                <div className="p-2 bg-blue-50 text-blue-400 rounded-2xl">
                  <Shield size={20} />
                </div>
                <span className="text-xs font-bold text-gray-600">疫苗</span>
              </Link>
              <Link 
                to={`/cat/${cat.id}/add-record/deworming`}
                className="flex-1 bg-white p-4 rounded-3xl border border-pink-50 shadow-sm flex flex-col items-center gap-2"
              >
                <div className="p-2 bg-green-50 text-green-400 rounded-2xl">
                  <Heart size={20} />
                </div>
                <span className="text-xs font-bold text-gray-600">驱虫</span>
              </Link>
              <Link 
                to={`/cat/${cat.id}/add-record/medical`}
                className="flex-1 bg-white p-4 rounded-3xl border border-pink-50 shadow-sm flex flex-col items-center gap-2"
              >
                <div className="p-2 bg-orange-50 text-orange-400 rounded-2xl">
                  <Activity size={20} />
                </div>
                <span className="text-xs font-bold text-gray-600">医疗</span>
              </Link>
            </div>

            <div className="bg-white rounded-3xl border border-pink-50 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-pink-50">
                <h4 className="font-bold text-gray-800">医疗记录</h4>
              </div>
              <div className="divide-y divide-pink-50">
                {medicalRecords.map(record => (
                  <div key={record.id} className="p-4 flex gap-4">
                    <div className={`p-2 h-fit rounded-xl ${
                      record.type === 'vaccine' ? 'bg-blue-50 text-blue-400' : 
                      record.type === 'deworming' ? 'bg-green-50 text-green-400' : 'bg-orange-50 text-orange-400'
                    }`}>
                      {record.type === 'vaccine' ? <Shield size={16} /> : record.type === 'deworming' ? <Heart size={16} /> : <Activity size={16} />}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <p className="font-bold text-gray-700 text-sm">{record.name}</p>
                        <p className="text-[10px] text-gray-400">{format(parseISO(record.date), 'yyyy-MM-dd')}</p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{record.description}</p>
                      {record.nextReminderDate && (
                        <p className="text-[10px] text-primary font-medium mt-1 flex items-center gap-1">
                          <Calendar size={10} />
                          下次提醒: {format(parseISO(record.nextReminderDate), 'yyyy-MM-dd')}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
                {medicalRecords.length === 0 && <p className="p-8 text-center text-gray-300 text-sm">暂无医疗记录</p>}
              </div>
            </div>
          </div>
        )}
      </div>

      <button className="w-full bg-primary text-white font-bold py-4 rounded-[2rem] flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-transform sticky bottom-20">
        <Plus size={20} />
        快速记录
      </button>
    </div>
  );
};

export default CatDetailPage;
