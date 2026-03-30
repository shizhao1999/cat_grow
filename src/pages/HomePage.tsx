import React from 'react';
import { Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Plus, ChevronRight, Cat } from 'lucide-react';
import { motion } from 'framer-motion';

const HomePage: React.FC = () => {
  const { data } = useLocalStorage();
  const { cats } = data;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">你好，铲屎官!</h2>
          <p className="text-gray-500 text-sm mt-1">今天又是被主子宠幸的一天~</p>
        </div>
        <div className="bg-pink-100 text-primary text-xs font-bold px-3 py-1 rounded-full">
          已入住 {cats.length} 只小猫
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {cats.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border-2 border-dashed border-pink-100">
            <div className="w-24 h-24 bg-pink-50 rounded-full flex items-center justify-center mb-4">
              <Cat size={48} className="text-primary/40" />
            </div>
            <p className="text-gray-400">还没有添加猫咪哦</p>
            <Link 
              to="/add-cat"
              className="mt-4 bg-primary text-white px-6 py-2 rounded-full font-bold shadow-lg shadow-primary/20 flex items-center gap-2"
            >
              <Plus size={18} />
              添加第一只
            </Link>
          </div>
        ) : (
          cats.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link 
                to={`/cat/${cat.id}`}
                className="bg-white p-4 rounded-3xl shadow-sm border border-pink-50 flex items-center gap-4 hover:shadow-md transition-shadow active:scale-[0.98]"
              >
                <div className="w-16 h-16 bg-pink-100 rounded-2xl overflow-hidden flex-shrink-0">
                  {cat.avatar ? (
                    <img src={cat.avatar} alt={cat.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-primary/40">
                      <Cat size={32} />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-800">{cat.name}</h3>
                  <p className="text-sm text-gray-500">{cat.breed} · {cat.gender === 'male' ? '小公猫' : '小母猫'}</p>
                </div>
                <ChevronRight size={20} className="text-gray-300" />
              </Link>
            </motion.div>
          ))
        )}
      </div>

      {cats.length > 0 && (
        <div className="bg-gradient-to-br from-pink-50 to-orange-50 p-5 rounded-3xl border border-white/50 shadow-inner">
          <h4 className="font-bold text-gray-700 mb-2">💡 养猫小贴士</h4>
          <p className="text-sm text-gray-500 leading-relaxed">
            定期驱虫和接种疫苗是保障猫咪健康的关键。别忘了记录主子的体重变化，突然的体重减轻可能是健康的预警信号。
          </p>
        </div>
      )}
    </div>
  );
};

export default HomePage;
