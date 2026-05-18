/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Map as MapIcon, 
  Search, 
  History, 
  Award, 
  ChevronRight, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  FileText, 
  Unlock, 
  Info,
  Timer,
  Video,
  Plus,
  ArrowLeft,
  X,
  CreditCard,
  Wallet,
  CheckCircle2,
  Trophy
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ViewState, Item, Reward } from './types.ts';

const SAMPLE_ITEMS: Item[] = [
  {
    id: '1',
    name: 'AirPods Pro',
    category: 'Electronics',
    location: '중앙도서관 2층 휴게실',
    reportedAt: '10분 전',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2EClFX0_jsYVP-GVDPXjVlTOep60cclQ2S_d8tZKsTFmnB8wIBLEl7GYRKoTyaAs0FI-x7XvPbMg3jJCyjpgVcJhmbX7xDYa3fJGizdXQ-XGznisfhFFLHW8py6RMx_imx6dpOxyZOy3hAkBr7k3MKBPOm_WcTj6svMn6NyN4WJ4rNz9Tb_g4jQBxsKpdiEpKGXT0kpgrThqvB70nZD4RELi1fumSkFs8m3PtIBGa7KIjTIhpSf6yK98ToTQJLFh0YsH5VUZll2U',
    lockerHub: 'Central Hub B-12',
    description: 'Left inside a white case on 3rd floor study table.',
    verified: true,
  },
  {
    id: '2',
    name: 'Black Leather Wallet',
    category: 'Daily',
    location: '학생회관 식당 출구',
    reportedAt: '32분 전',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmkVWcSKLFKptnLOSB-o-305RjWqjODG8JGmkD_6IGWKTclaXaCQ5GAwfGkSriXkpm2SMtbYBAzv8lPGVaqmzKqA5X7J1mVf5F3FJj6tFbcjWHkNRJwdEotpODqWBteCxL6Jl4jTGqs_t8QNk7p3YN_5xlg25yMhYdPWR5e9USSQ-tZM2LkLmcKQnURt4IMm6MJdmJb_LtJL9dTkdDafZH8LRDcLgSMzLWDFADbBr2a_CDsL8GBd--PmlBd9cwrL0KudWoc2qsolo',
    description: 'A premium leather bifold wallet.',
    verified: true,
  },
];

const PARTNER_REWARDS: Reward[] = [
  {
    id: 'r1',
    name: '캠퍼스 카페 아메리카노',
    category: 'Beverage',
    points: 500,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnht511lg7Q9-1AJD4gJJ-gj-bIn5unfcQIDNPyB2qO9wBfkYtqVS4JciLAUMlqtHHKG7eOY-mBy8gfsQOdojYBBcPfbcar3ASbxU9cLgRSVQ1kq93gMQNGR1yy-jZBXLxuNSefwact0JgGp3QEPySi60dPORRvEPgMAPBCgZlZv53rqcQmEOWmLS4Q36D5gSkEuUdZdPQpd16MOYjdOLaZ5dUPzUsmi2VYT0-wsSnSdW4bqvTc-cOZuJjrAiVpTBK8pdUjSKKG_M',
    description: '교내 전 매장 사용 가능'
  },
  {
    id: 'r2',
    name: '프린트 스테이션 10매권',
    category: 'Service',
    points: 200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBu7dh-9wGBTcVPWzKTT-ClU7ZDR1c-TvAnjjxfbef6wz65z_kiunXYlIR0qw1COG2kxtUxRWDZtb3RgTVKhI8ta6lNOtggIUuOSt5QY071-1imxRYBYrJSBQuFefvGn9OKlT01y0MXRVpsub6iQSl2wwK-9wbs7gWR6SUAINn6V2zsqmhtpBBkWKLT3EASRSZXwBZKHg5SKEe4MBqtwPIk4fyh_qDA_Sr7KIgRW0Jb4c5iFMGXmDTLrwiypxFAAIDD66S9jbGUfWk',
    description: '흑백/컬러 공용 사용'
  }
];

export default function App() {
  const [view, setView] = useState<ViewState>('home');
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [showOTP, setShowOTP] = useState(false);
  const [points, setPoints] = useState(1250);

  // Animation variants
  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface overflow-x-hidden">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 flex justify-between items-center px-4 py-3 bg-surface border-b border-outline-variant">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUhn7ZcOXNjLP_QwF_7_8qREZ3qdRmOx-LigJVhVr7rHVy-_GpIzYu6aED01IUBmQqZzHMuKzGkeFCE6rXUNLgzER_XoJ1-Ws-l2ZQ3UWdrgSOdlnF5OtEVBivHCvi8Nr44MNGK9c-zjtT__FStlk5rL4BR-Hi6erasvVu_damQY8NWxOiuMcOuTBEgwTBbX1qvSy3vsIHvdtCmPs5_qo3WlC964qOCWiFrVebf4wO09MHr7opdd4pRCAdOc8-GThw8bASo_uYyiw" 
              alt="Profile" 
              className="w-full h-full object-cover" 
            />
          </div>
          <h1 className="text-xl font-bold text-primary tracking-tight" id="app-title">LinkLocker</h1>
        </div>
        <button 
          onClick={() => setView('rewards')}
          className="flex items-center bg-surface-container-high px-4 py-2 rounded-full border border-outline-variant transition-colors hover:bg-surface-container-highest"
        >
          <Trophy className="w-5 h-5 text-primary mr-2 fill-primary/20" />
          <span className="text-sm font-bold text-primary font-mono">{points.toLocaleString()} pts</span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col pb-20 relative">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div 
              key="home"
              {...pageVariants}
              className="flex-1 flex flex-col overflow-hidden"
            >
              {/* Map Canvas Background */}
              <div className="absolute inset-0 z-0 bg-surface-container-low pointer-events-none overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFXIKE4S9c8DcoywowJ0X-tTu3_A88KEtCA9JujxxVl0KwwfNnUw-rIwIlEqRlgKyJmKBoXELfd--iX55gcDmNZEf37zi_MqmH1MySTNgbyJVgza21xfQed4MEyEPl6HV13she-IDru4AGEkWfFjJJdKFXQxWtmIHMInM3aoLBDOCrwsmu_t9wiRDD7qE--IYsDzn3B1LTfzHLz7Beka7Ux61wsOW0TMW6FeIzNtkA2iCQNZCCIH6RKK9I6pj3wRPfCcn2UiK_3qU" 
                  alt="Map"
                  className="w-full h-full object-cover opacity-60 scale-110"
                />
              </div>

              {/* Floating Search Bar */}
              <div className="relative z-10 px-4 mt-4">
                <div className="bg-surface-container-lowest shadow-lg rounded-xl flex items-center px-4 py-3 border border-outline-variant">
                  <Search className="w-5 h-5 text-on-surface-variant mr-3" />
                  <input 
                    type="text" 
                    placeholder="에타에서 헤매지 마세요! 물건 찾기..."
                    className="flex-1 bg-transparent border-none text-base text-on-surface placeholder-on-surface-variant focus:ring-0"
                  />
                  <X className="w-5 h-5 text-on-surface-variant opacity-0 hover:opacity-100 cursor-pointer" />
                </div>
              </div>

              {/* Map Pins (Locker Hubs) */}
              <div className="relative flex-1 z-10 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 pointer-events-auto">
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="flex flex-col items-center group cursor-pointer"
                  >
                    <div className="bg-primary text-white px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2 border-2 border-surface-container-lowest">
                      <Unlock className="w-4 h-4 fill-white/20" />
                      <span className="text-xs font-bold whitespace-nowrap">Locker A (12)</span>
                    </div>
                    <div className="w-1 h-3 bg-primary shadow-lg" />
                  </motion.div>
                </div>

                <div className="absolute bottom-1/2 right-1/4 pointer-events-auto">
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="flex flex-col items-center group cursor-pointer"
                  >
                    <div className="bg-primary text-white px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2 border-2 border-surface-container-lowest">
                      <Unlock className="w-4 h-4 fill-white/20" />
                      <span className="text-xs font-bold whitespace-nowrap">Locker B (5)</span>
                    </div>
                    <div className="w-1 h-3 bg-primary shadow-lg" />
                  </motion.div>
                </div>
              </div>

              {/* Bottom Sheet Header/List */}
              <div className="relative z-20 bg-surface-container-lowest rounded-t-3xl shadow-[0_-8px_24px_rgba(0,0,0,0.1)] border-t border-outline-variant">
                <div className="w-full flex justify-center py-3">
                  <div className="w-12 h-1.5 bg-outline-variant rounded-full" />
                </div>
                
                <div className="px-4 pb-4">
                  <div className="flex justify-between items-end mb-4">
                    <div>
                      <h2 className="text-xl font-bold text-on-surface">최근 습득물</h2>
                      <p className="text-sm text-on-surface-variant font-medium">내 물건, 여기서 1분 만에 확인 가능합니다.</p>
                    </div>
                    <button className="text-primary font-bold text-sm flex items-center group">
                      전체보기 <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {SAMPLE_ITEMS.map((item) => (
                      <motion.div 
                        key={item.id}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setSelectedItem(item);
                          setView('detail');
                        }}
                        className="flex items-center gap-4 bg-surface p-3 rounded-xl border border-outline-variant hover:bg-surface-container-high transition-colors cursor-pointer"
                      >
                        <div className="w-16 h-16 rounded-lg bg-surface-container-highest overflow-hidden relative flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          <div className="absolute top-1 right-1 bg-primary p-0.5 rounded-full border border-surface">
                            <ShieldCheck className="w-3 h-3 text-white fill-white/20" />
                          </div>
                        </div>
                        <div className="flex-grow min-w-0">
                          <div className="flex justify-between items-start">
                            <h3 className="font-bold text-on-surface truncate">{item.name}</h3>
                            <span className="text-[10px] font-bold text-on-surface-variant bg-surface-variant px-2 py-0.5 rounded-full">{item.reportedAt}</span>
                          </div>
                          <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-1">
                            <MapPin className="w-3 h-3" /> {item.location}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* FAB */}
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="fixed bottom-24 right-4 z-40 bg-primary-container text-white px-5 py-4 rounded-2xl shadow-xl flex items-center gap-2 group"
              >
                <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform" />
                <span className="font-bold">분실 신고</span>
              </motion.button>
            </motion.div>
          )}

          {view === 'detail' && selectedItem && (
            <motion.div 
              key="detail"
              {...pageVariants}
              className="flex-1 px-4 pt-4"
            >
              <button 
                onClick={() => setView('home')}
                className="mb-4 flex items-center text-on-surface-variant font-medium text-sm hover:text-primary"
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> back to map
              </button>

              <div className="space-y-6">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-outline-variant bg-surface-container-high aspect-video">
                  <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 bg-primary/90 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm">
                      <ShieldCheck className="w-4 h-4 fill-white/20" /> Official Campus Verified
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold text-primary uppercase tracking-widest">{selectedItem.category}</span>
                    <h1 className="text-3xl font-bold text-on-surface" id="item-detail-title">{selectedItem.name}</h1>
                  </div>

                  <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant space-y-4">
                    <div className="flex items-start gap-4 p-3 rounded-xl bg-surface-container-low">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-on-surface-variant uppercase">Found at</p>
                        <p className="font-bold text-on-surface">{selectedItem.location}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-3 rounded-xl">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-on-surface-variant uppercase">Description</p>
                        <p className="text-sm text-on-surface">{selectedItem.description}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-3 rounded-xl">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Clock className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-on-surface-variant uppercase">Reported</p>
                        <p className="text-sm text-on-surface">{selectedItem.reportedAt} ago</p>
                      </div>
                    </div>

                    <div className="pt-4 space-y-3">
                      <button 
                        onClick={() => setShowOTP(true)}
                        className="w-full bg-primary-container text-white text-lg font-bold py-4 rounded-xl shadow-md hover:bg-primary transition-all active:scale-95 flex items-center justify-center gap-3 animate-pulse-subtle"
                        id="reserve-button"
                      >
                        <Unlock className="w-6 h-6" /> 찾아가기 예약
                      </button>
                      <p className="text-center text-xs font-medium text-on-surface-variant">비대면으로 안전하게 수령하세요.</p>
                    </div>
                  </div>

                  <div className="bg-secondary-container/40 p-4 rounded-xl border border-secondary-container flex items-center gap-3">
                    <Info className="w-5 h-5 text-on-secondary-container" />
                    <p className="text-xs font-semibold text-on-secondary-container">수령 시 학생증 인증이 필요할 수 있습니다.</p>
                  </div>
                </div>

                <div className="pt-2 pb-10">
                  <h3 className="font-bold text-on-surface-variant text-sm mb-3">Safety Procedure</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { icon: <Plus className="w-5 h-5" />, label: '1. 앱 예약' },
                      { icon: <CreditCard className="w-5 h-5" />, label: '2. 비밀번호' },
                      { icon: <CheckCircle2 className="w-5 h-5" />, label: '3. 수령완료' }
                    ].map((step, i) => (
                      <div key={i} className="bg-surface-container p-4 rounded-xl text-center flex flex-col items-center gap-2 border border-outline-variant/30">
                        <div className="text-primary">{step.icon}</div>
                        <span className="text-[10px] font-bold text-on-surface truncate w-full">{step.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'rewards' && (
            <motion.div 
              key="rewards"
              {...pageVariants}
              className="flex-1 px-4 pt-6 pb-20"
            >
              <div className="flex flex-col items-center text-center space-y-6 mb-10">
                <div className="relative w-40 h-40 flex items-center justify-center">
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute inset-0 bg-primary-container/10 rounded-full animate-ping shadow-[0_0_40px_rgba(30,64,175,0.2)]" 
                  />
                  <div className="relative bg-primary-container p-8 rounded-full shadow-2xl border-4 border-white">
                    <CheckCircle2 className="w-16 h-16 text-white" />
                  </div>
                </div>
                
                <div className="space-y-1">
                  <h1 className="text-2xl font-bold text-on-surface" id="reward-compl-title">수령이 완료되었습니다!</h1>
                  <p className="text-on-surface-variant font-medium">성공적으로 물품을 찾아가셨습니다.</p>
                </div>

                <div className="w-full max-w-md bg-primary text-white rounded-2xl p-6 shadow-xl relative overflow-hidden group">
                  <div className="absolute -right-6 -top-6 opacity-10 group-hover:scale-110 transition-transform duration-700">
                    <History className="w-48 h-48" />
                  </div>
                  <div className="relative z-10 text-left">
                    <p className="text-xs font-bold text-on-primary-container uppercase tracking-widest mb-1">리워드 적립 완료</p>
                    <h2 className="text-2xl font-black">+100 Coins 즉시 적립</h2>
                  </div>
                </div>

                <div className="w-full max-w-md bg-surface-container-low border border-outline-variant rounded-2xl p-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-tertiary-container text-white rounded-lg">
                      <Wallet className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold text-on-surface-variant">보유 포인트 합계</span>
                  </div>
                  <span className="text-xl font-black text-primary font-mono">1,350 pts</span>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-lg font-bold text-on-surface">캠퍼스 파트너 교환</h3>
                  <button className="text-primary font-bold text-sm flex items-center">
                    전체보기 <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {PARTNER_REWARDS.map((reward) => (
                    <motion.div 
                      key={reward.id}
                      whileHover={{ y: -4 }}
                      className="bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group"
                    >
                      <div className="h-40 bg-surface-container overflow-hidden">
                        <img src={reward.image} alt={reward.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 bg-secondary-container text-on-secondary-container rounded uppercase tracking-wider">{reward.category}</span>
                          <span className="text-sm font-black text-primary font-mono">{reward.points} pts</span>
                        </div>
                        <h4 className="font-bold text-on-surface">{reward.name}</h4>
                        <p className="text-xs text-on-surface-variant font-medium mt-1">{reward.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* OTP Modal */}
      <AnimatePresence>
        {showOTP && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowOTP(false)}
              className="absolute inset-0 bg-on-surface/40 backdrop-blur-md" 
            />
            
            <motion.div 
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-sm bg-surface-container-lowest rounded-3xl shadow-2xl border border-outline-variant p-8 flex flex-col items-center gap-6"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Unlock className="w-8 h-8 text-primary" />
              </div>

              <div className="text-center space-y-1">
                <h3 className="text-2xl font-bold text-on-surface">수령 OTP 발급 완료</h3>
                <p className="text-sm text-on-surface-variant font-medium">본인 확인을 위한 보안 코드입니다</p>
              </div>

              <div className="flex items-center justify-center gap-3">
                <div className="flex gap-1.5">
                  {[6, 4, 8].map((n, i) => (
                    <div key={i} className="w-12 h-16 bg-surface-container-high rounded-xl flex items-center justify-center text-3xl font-black text-primary shadow-sm border-b-4 border-primary">
                      {n}
                    </div>
                  ))}
                </div>
                <div className="w-2 h-1 bg-outline-variant rounded-full" />
                <div className="flex gap-1.5">
                  {[6, 2, 1].map((n, i) => (
                    <div key={i} className="w-12 h-16 bg-surface-container-high rounded-xl flex items-center justify-center text-3xl font-black text-primary shadow-sm border-b-4 border-primary">
                      {n}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 bg-error-container text-on-error-container rounded-full animate-pulse">
                <Timer className="w-4 h-4" />
                <span className="text-sm font-bold font-mono">02:58</span>
              </div>

              <div className="w-full bg-surface-container p-4 rounded-xl border border-outline-variant/30 text-center space-y-2">
                <p className="text-xs font-bold text-on-surface">사물함 화면에 코드를 입력하고 물건을 꺼내주세요.</p>
                <div className="flex items-center justify-center gap-1.5 text-error">
                  <Video className="w-3 h-3" />
                  <span className="text-[10px] font-bold">도난 방지를 위해 수령 시 얼굴이 촬영됩니다.</span>
                </div>
              </div>

              <button 
                onClick={() => {
                  setShowOTP(false);
                  setView('rewards');
                  setPoints(prev => prev + 100);
                }}
                className="w-full bg-primary text-white font-bold py-4 rounded-2xl hover:opacity-90 active:scale-95 transition-all shadow-lg"
              >
                수령 완료
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-surface-container-lowest/80 backdrop-blur-md border-t border-outline-variant px-6 py-2 pb-6 flex justify-between items-center shadow-[0_-4px_12px_rgba(0,0,0,0.05)] rounded-t-2xl">
        <NavItem active={view === 'home'} onClick={() => setView('home')} icon={<MapIcon className="w-6 h-6" />} label="Map" />
        <NavItem active={false} onClick={() => {}} icon={<Search className="w-6 h-6" />} label="Search" />
        <NavItem active={false} onClick={() => {}} icon={<History className="w-6 h-6" />} label="Records" />
        <NavItem active={view === 'rewards'} onClick={() => setView('rewards')} icon={<Award className="w-6 h-6" />} label="Rewards" fill />
      </nav>
    </div>
  );
}

function NavItem({ active, onClick, icon, label }: { 
  active: boolean, 
  onClick: () => void, 
  icon: React.ReactNode, 
  label: string,
  fill?: boolean
}) {
  return (
    <motion.button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 min-w-[64px] transition-colors relative ${active ? 'text-primary' : 'text-on-surface-variant'}`}
      whileTap={{ scale: 0.9 }}
    >
      <div className={`p-1 rounded-full ${active ? 'bg-primary-container/10' : ''}`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-indicator"
          className="absolute -top-2 w-8 h-1 bg-primary rounded-full" 
        />
      )}
    </motion.button>
  );
}

