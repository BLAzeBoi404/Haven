import React from 'react';
import { X, Star, Calendar, MapPin, CheckCircle, Briefcase, ThumbsUp } from 'lucide-react';

export default function UserProfileModal({ user, isOpen, onClose, roleView }) {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-[fadeIn_0.3s_ease-out]"
        onClick={onClose}
      ></div>
      
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden relative z-10 animate-[scaleIn_0.3s_ease-out]">
        <div className="bg-emerald-900 h-32 relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm p-2 rounded-full text-white hover:bg-white hover:text-slate-900 transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="px-8 pb-8 relative">
          <div className="absolute -top-16 left-8 w-32 h-32 bg-white rounded-full p-2 shadow-xl">
            <div className="w-full h-full bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-4xl font-black">
              {user.name.charAt(0)}
            </div>
          </div>

          <div className="pt-20">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-black text-slate-900 flex items-center gap-2">
                  {user.name}
                  {user.verified && <CheckCircle className="w-6 h-6 text-blue-500" />}
                </h2>
                <div className="flex items-center gap-4 text-slate-500 mt-2 font-medium">
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {user.location}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> На Haven з 2023</span>
                </div>
              </div>
              <div className="bg-emerald-50 px-4 py-2 rounded-2xl text-center border border-emerald-100">
                <div className="flex items-center justify-center gap-1 text-yellow-500 font-black text-xl">
                  <Star className="w-5 h-5 fill-yellow-500" />
                  {user.rating}
                </div>
                <div className="text-xs text-slate-500 font-medium">{user.reviewsCount} відгуків</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-xl text-blue-600"><Briefcase className="w-6 h-6" /></div>
                <div>
                  <div className="text-2xl font-black text-slate-900">{user.completedJobs}</div>
                  <div className="text-sm text-slate-500 font-medium">Виконаних робіт</div>
                </div>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center gap-4">
                <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600"><ThumbsUp className="w-6 h-6" /></div>
                <div>
                  <div className="text-2xl font-black text-slate-900">{user.successRate}%</div>
                  <div className="text-sm text-slate-500 font-medium">Успішність</div>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-4">Опис профілю</h3>
            <p className="text-slate-600 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-100">
              {user.bio}
            </p>

            {roleView === 'client' && (
              <button className="w-full mt-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-emerald-600/30 hover:-translate-y-1">
                Найняти спеціаліста
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}