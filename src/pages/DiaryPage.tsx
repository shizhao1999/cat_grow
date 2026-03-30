import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Plus, Image as ImageIcon, Heart, Calendar, ArrowLeft, Camera, Trash2, Edit } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

const DiaryPage: React.FC = () => {
  const { data, addDiaryEntry } = useLocalStorage();
  const { diaries, cats } = data;
  const [showAdd, setShowAdd] = useState(false);
  const [content, setContent] = useState('');
  const [catId, setCatId] = useState(cats[0]?.id || '');
  const [image, setImage] = useState<string | null>(null);

  const sortedDiaries = [...diaries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !catId) return;

    addDiaryEntry({
      catId,
      content,
      date: new Date().toISOString(),
      images: image ? [image] : [],
      mood: '开心',
    });

    setContent('');
    setImage(null);
    setShowAdd(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6 relative pb-20">
      <header className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">成长时光轴</h2>
        <button 
          onClick={() => setShowAdd(true)}
          className="bg-primary text-white p-2 rounded-2xl shadow-lg shadow-primary/20"
        >
          <Plus size={24} />
        </button>
      </header>

      {diaries.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-300">
          <ImageIcon size={64} className="mb-4 opacity-20" />
          <p>记录下主子的每一个瞬间吧~</p>
        </div>
      ) : (
        <div className="space-y-8 relative before:absolute before:left-[1.375rem] before:top-2 before:bottom-2 before:w-0.5 before:bg-pink-100">
          {sortedDiaries.map((entry, index) => {
            const cat = cats.find(c => c.id === entry.catId);
            return (
              <motion.div 
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="pl-10 relative"
              >
                <div className="absolute left-0 top-1 w-11 h-11 bg-white border-4 border-[#FFF9F9] rounded-2xl shadow-sm overflow-hidden flex items-center justify-center z-10">
                  {cat?.avatar ? (
                    <img src={cat.avatar} alt={cat.name} className="w-full h-full object-cover" />
                  ) : (
                    <Heart size={20} className="text-primary" />
                  )}
                </div>
                
                <div className="bg-white p-4 rounded-3xl border border-pink-50 shadow-sm space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                      {format(parseISO(entry.date), 'yyyy年MM月dd日 HH:mm')}
                    </span>
                    <span className="text-xs font-bold text-primary">{cat?.name}</span>
                  </div>
                  
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{entry.content}</p>
                  
                  {entry.images && entry.images.length > 0 && (
                    <div className="grid grid-cols-1 gap-2 rounded-2xl overflow-hidden">
                      {entry.images.map((img, i) => (
                        <img key={i} src={img} alt="diary" className="w-full h-auto object-cover max-h-60" />
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Add Diary Overlay */}
      <AnimatePresence>
        {showAdd && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-end justify-center p-4"
            onClick={() => setShowAdd(false)}
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-white w-full max-w-lg rounded-t-[2.5rem] p-6 space-y-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-800">记一笔</h3>
                <button onClick={() => setShowAdd(false)} className="text-gray-400">取消</button>
              </div>

              <form onSubmit={handleAdd} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">选择小猫</label>
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {cats.map(cat => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCatId(cat.id)}
                        className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                          catId === cat.id ? 'bg-primary text-white shadow-md' : 'bg-pink-50 text-gray-400'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  required
                  rows={4}
                  className="w-full bg-pink-50/30 border border-pink-100 rounded-3xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                  placeholder="这一刻发生了什么..."
                  value={content}
                  onChange={e => setContent(e.target.value)}
                />

                <div className="flex gap-4">
                  <div className="relative group">
                    <div className="w-20 h-20 bg-pink-50 rounded-2xl overflow-hidden border border-pink-100 flex items-center justify-center">
                      {image ? (
                        <img src={image} alt="preview" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon size={24} className="text-pink-200" />
                      )}
                    </div>
                    <label className="absolute inset-0 cursor-pointer">
                      <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                    </label>
                    {image && (
                      <button 
                        type="button"
                        onClick={() => setImage(null)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg"
                      >
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>
                  <div className="flex-1 flex items-center">
                    <p className="text-[10px] text-gray-400">点击左侧添加照片，记录主子的盛世美颜~</p>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-primary text-white font-bold py-4 rounded-3xl shadow-lg shadow-primary/20 active:scale-95 transition-transform"
                >
                  发布
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DiaryPage;
