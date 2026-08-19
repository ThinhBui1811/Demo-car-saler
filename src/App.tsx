import React, { useState } from 'react';

// --- DATA MOCKS ---
const VEHICLES = [
  {
    id: 1,
    name: 'Mercedes-Benz S-Class',
    category: 'Sedan',
    price: 'Từ 5.099.000.000 VNĐ',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Mercedes-Benz GLE',
    category: 'SUV',
    price: 'Từ 4.669.000.000 VNĐ',
    image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Mercedes-Benz C-Class',
    category: 'Sedan',
    price: 'Từ 1.709.000.000 VNĐ',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Ford Ranger Raptor',
    category: 'Bán tải',
    price: 'Từ 1.299.000.000 VNĐ',
    image: 'https://images.unsplash.com/photo-1559404281-22920235316e?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 5,
    name: 'BMW X5',
    category: 'SUV',
    price: 'Từ 4.159.000.000 VNĐ',
    image: 'https://images.unsplash.com/photo-1556800531-15b9c1d1d8df?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 6,
    name: 'Audi A8L',
    category: 'Sedan',
    price: 'Từ 5.800.000.000 VNĐ',
    image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80&auto=format&fit=crop',
  }
];

const CATEGORIES = ['Tất cả', 'Sedan', 'SUV', 'Bán tải'];

const PRICING_DATA = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&q=80&auto=format&fit=crop',
    name: 'Mercedes-Benz S-Class',
    version: 'S 450 L Luxury',
    category: 'Sedan',
    price: '5.099.000.000 VNĐ',
    status: 'Sẵn giao ngay',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=400&q=80&auto=format&fit=crop',
    name: 'Mercedes-Benz GLE',
    version: 'GLE 450 4MATIC',
    category: 'SUV',
    price: '4.669.000.000 VNĐ',
    status: 'Đặt hàng',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=400&q=80&auto=format&fit=crop',
    name: 'Mercedes-Benz C-Class',
    version: 'C 300 AMG',
    category: 'Sedan',
    price: '1.709.000.000 VNĐ',
    status: 'Sẵn giao ngay',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1559404281-22920235316e?w=400&q=80&auto=format&fit=crop',
    name: 'Ford Ranger Raptor',
    version: '2.0L Bi-Turbo 4x4',
    category: 'Bán tải',
    price: '1.299.000.000 VNĐ',
    status: 'Sẵn giao ngay',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1556800531-15b9c1d1d8df?w=400&q=80&auto=format&fit=crop',
    name: 'BMW X5',
    version: 'xDrive40i M Sport',
    category: 'SUV',
    price: '4.159.000.000 VNĐ',
    status: 'Đặt hàng',
  },
];

// --- COMPONENTS (Ready for Blade extraction) ---

function Header({ 
  isAuth, 
  onLogout, 
  onOpenLoginModal,
  currentPage,
  onNavigate
}: { 
  isAuth: boolean; 
  onLogout: () => void; 
  onOpenLoginModal: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Danh sách menu đầy đủ
  const MENU_ITEMS = ['Trang chủ', 'Dòng xe', 'Giới thiệu', 'Dịch vụ', 'Tin tức', 'Liên hệ'];

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-brand-black/90 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        {/* Blade: href="{{ url('/') }}" */}
        <a 
          href="{{ url('/') }}" 
          onClick={(e) => {
            e.preventDefault();
            onNavigate('Trang chủ');
          }}
          className="text-2xl font-bold tracking-tight text-white no-underline hover:text-white"
        >
          Thinh<span className="text-brand-silver/70 font-light">Auto</span>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-10">
          {MENU_ITEMS.map((item) => {
            const isActive = item === currentPage;
            return (
              <a 
                key={item} 
                href={item === 'Trang chủ' ? "{{ url('/') }}" : "#"} 
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item);
                }}
                className={`relative py-1 text-sm transition-colors ${
                  isActive 
                    ? 'font-bold text-white' 
                    : 'font-medium text-brand-silver hover:text-brand-blue'
                }`}
              >
                {item}
                {/* Gạch chân tinh tế gần sát chữ cho item đang active */}
                {isActive && (
                  <span className="absolute left-0 -bottom-1.5 w-full h-[2px] bg-brand-silver rounded-full shadow-[0_0_8px_rgba(232,232,237,0.5)]"></span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Auth / CTA */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* Simulated @guest block */}
          {!isAuth && (
            <>
              <button 
                onClick={onOpenLoginModal}
                className="border border-brand-silver/50 text-brand-silver px-5 py-2.5 rounded-full text-sm font-medium hover:border-brand-blue hover:bg-brand-blue hover:text-white transition-all"
              >
                Đăng nhập
              </button>
              <button 
                onClick={() => onNavigate('Đăng ký lái thử')}
                className="bg-brand-blue text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-blue-900 transition-colors shadow-[0_0_15px_rgba(10,25,47,0.5)]"
              >
                Đăng ký lái thử
              </button>
            </>
          )}

          {/* Simulated @auth block */}
          {isAuth && (
            <>
              <div className="relative">
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-1.5 p-2 rounded-full text-brand-silver hover:text-white hover:bg-white/10 transition-all focus:outline-none"
                  title="Tài khoản của tôi"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}>
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-48 bg-[#1a1a1c] border border-white/10 rounded-xl shadow-2xl py-2 flex flex-col z-50 overflow-hidden">
                    <a href="#" className="px-4 py-2.5 text-sm text-brand-silver hover:bg-white/5 hover:text-white transition-colors">Hồ sơ của tôi</a>
                    <a href="#" className="px-4 py-2.5 text-sm text-brand-silver hover:bg-white/5 hover:text-white transition-colors">Lịch sử đặt xe</a>
                    <div className="h-px bg-white/10 my-1"></div>
                    <button 
                      onClick={() => {
                        onLogout();
                        setIsDropdownOpen(false);
                      }} 
                      className="w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-500/10 hover:text-red-400 text-left transition-colors font-medium"
                    >
                      Đăng xuất
                    </button>
                  </div>
                )}
              </div>
              <button 
                onClick={() => onNavigate('Đăng ký lái thử')}
                className="bg-brand-blue text-white px-5 py-2.5 ml-2 rounded-full text-sm font-medium hover:bg-blue-900 transition-colors shadow-[0_0_15px_rgba(10,25,47,0.5)]"
              >
                Đăng ký lái thử
              </button>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-brand-silver hover:text-white transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {isMenuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-brand-black border-b border-white/10 absolute top-20 left-0 w-full py-4 px-6 flex flex-col gap-4 shadow-2xl">
          {/* Simulated @auth mobile user greeting */}
          {isAuth && (
            <div className="py-3 border-b border-white/10 mb-2">
              <p className="text-sm font-medium text-brand-silver/70">Xin chào,</p>
              <p className="text-lg font-bold text-white">Nguyễn Văn A</p>
            </div>
          )}

          {MENU_ITEMS.map((item) => {
            const isActive = item === currentPage;
            return (
              <a 
                key={item} 
                href={item === 'Trang chủ' ? "{{ url('/') }}" : "#"} 
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item);
                  setIsMenuOpen(false);
                }}
                className={`text-base py-2.5 border-b border-white/5 transition-colors flex items-center justify-between ${
                  isActive 
                    ? 'font-bold text-white' 
                    : 'font-medium text-brand-silver hover:text-white'
                }`}
              >
                {item}
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-silver shadow-[0_0_8px_rgba(232,232,237,0.5)]"></span>
                )}
              </a>
            );
          })}

          {/* Mobile Auth actions */}
          <div className="flex flex-col gap-3 mt-4">
            {!isAuth ? (
              <>
                <button 
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenLoginModal();
                  }}
                  className="w-full border border-brand-silver/50 text-brand-silver px-6 py-3.5 rounded-full text-sm font-medium hover:border-brand-blue hover:bg-brand-blue hover:text-white transition-all"
                >
                  Đăng nhập
                </button>
              <button 
                onClick={() => {
                  onNavigate('Đăng ký lái thử');
                  setIsMenuOpen(false);
                }}
                className="w-full bg-brand-blue text-white px-6 py-3.5 rounded-full text-sm font-medium hover:bg-blue-900 transition-colors shadow-[0_0_15px_rgba(10,25,47,0.5)]"
              >
                Đăng ký lái thử
              </button>
              </>
            ) : (
              <>
                <div className="flex flex-col gap-1 bg-white/5 rounded-xl p-2 mb-2">
                  <a href="#" className="text-sm font-medium text-brand-silver py-2 px-3 rounded-lg hover:bg-white/10 hover:text-white transition-colors">Hồ sơ của tôi</a>
                  <a href="#" className="text-sm font-medium text-brand-silver py-2 px-3 rounded-lg hover:bg-white/10 hover:text-white transition-colors">Lịch sử đặt xe</a>
                </div>
                <button 
                  onClick={() => {
                    onLogout();
                    setIsMenuOpen(false);
                  }}
                  className="text-sm font-medium text-red-500 py-2.5 text-left px-3 hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-colors"
                >
                  Đăng xuất
                </button>
              <button 
                onClick={() => {
                  onNavigate('Đăng ký lái thử');
                  setIsMenuOpen(false);
                }}
                className="w-full bg-brand-blue text-white px-6 py-3.5 mt-2 rounded-full text-sm font-medium hover:bg-blue-900 transition-colors shadow-[0_0_15px_rgba(10,25,47,0.5)]"
              >
                Đăng ký lái thử
              </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

function LoginModal({ 
  isOpen, 
  onClose, 
  onLoginSuccess,
  onSwitchToRegister,
  onSwitchToForgot
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onLoginSuccess: () => void; 
  onSwitchToRegister: () => void;
  onSwitchToForgot: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm transition-opacity">
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-md bg-brand-black rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-brand-silver/70 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Modal Content */}
        <div className="p-8 sm:p-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold tracking-tight text-white mb-2">Đăng nhập hệ thống</h2>
            <p className="text-sm font-light text-brand-silver/70">
              Chào mừng bạn quay trở lại Thinh Auto
            </p>
          </div>

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              onLoginSuccess();
            }}
            className="flex flex-col gap-5"
          >
            {/* Laravel CSRF Token simulation */}
            <input type="hidden" name="_token" defaultValue="csrf-token-placeholder" />
            
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-brand-silver">Email</label>
              <input 
                type="email" 
                name="email"
                placeholder="Nhập email của bạn"
                required
                className="w-full bg-white/5 border border-brand-silver/20 rounded-lg px-4 py-3 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-brand-silver">Mật khẩu</label>
              <input 
                type="password" 
                name="password"
                placeholder="Nhập mật khẩu"
                required
                className="w-full bg-white/5 border border-brand-silver/20 rounded-lg px-4 py-3 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
              />
            </div>

            {/* Options */}
            <div className="flex items-center justify-between mt-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  name="remember"
                  className="w-4 h-4 rounded border-brand-silver/30 text-brand-blue focus:ring-brand-blue bg-transparent"
                />
                <span className="text-sm font-light text-brand-silver/80 group-hover:text-white transition-colors">
                  Ghi nhớ đăng nhập
                </span>
              </label>
              <a 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  onSwitchToForgot();
                }}
                className="text-sm font-medium text-brand-blue hover:text-blue-400 transition-colors"
              >
                Quên mật khẩu?
              </a>
            </div>

            {/* Submit CTA */}
            <button 
              type="submit"
              className="w-full bg-brand-blue text-white font-medium px-4 py-3.5 mt-4 rounded-lg hover:bg-blue-900 transition-colors shadow-lg shadow-brand-blue/20"
            >
              Đăng nhập
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-sm font-light text-brand-silver/70 mt-8">
            Chưa có tài khoản?{' '}
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                onSwitchToRegister();
              }}
              className="font-medium text-white hover:text-brand-blue transition-colors"
            >
              Đăng ký ngay
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

function RegisterModal({ 
  isOpen, 
  onClose, 
  onRegisterSuccess,
  onSwitchToLogin
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onRegisterSuccess: () => void; 
  onSwitchToLogin: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm transition-opacity">
      <div 
        className="relative w-full max-w-md bg-brand-black rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 max-h-[95vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-brand-silver/70 hover:text-white transition-colors z-10"
          aria-label="Close modal"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="p-8 sm:p-10 overflow-y-auto custom-scrollbar">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold tracking-tight text-white mb-2">Tạo Tài Khoản</h2>
            <p className="text-sm font-light text-brand-silver/70">
              Điền thông tin của bạn để trải nghiệm dịch vụ đẳng cấp
            </p>
          </div>

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              onRegisterSuccess();
            }}
            className="flex flex-col gap-4"
          >
            {/* Laravel CSRF Token simulation */}
            <input type="hidden" name="_token" defaultValue="csrf-token-placeholder" />

            {/* Họ và tên */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-brand-silver">Họ và tên</label>
              <input 
                type="text" 
                name="full_name"
                placeholder="Nhập họ và tên"
                required
                className="w-full bg-white/5 border border-brand-silver/20 rounded-lg px-4 py-3 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
              />
            </div>

            {/* Số điện thoại */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-brand-silver">Số điện thoại</label>
              <input 
                type="tel" 
                name="phone"
                placeholder="Nhập số điện thoại"
                required
                className="w-full bg-white/5 border border-brand-silver/20 rounded-lg px-4 py-3 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-brand-silver">Email</label>
              <input 
                type="email" 
                name="email"
                placeholder="Nhập email của bạn"
                required
                className="w-full bg-white/5 border border-brand-silver/20 rounded-lg px-4 py-3 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-brand-silver">Mật khẩu</label>
              <input 
                type="password" 
                name="password"
                placeholder="Nhập mật khẩu"
                required
                className="w-full bg-white/5 border border-brand-silver/20 rounded-lg px-4 py-3 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
              />
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-brand-silver">Xác nhận mật khẩu</label>
              <input 
                type="password" 
                name="password_confirmation"
                placeholder="Nhập lại mật khẩu"
                required
                className="w-full bg-white/5 border border-brand-silver/20 rounded-lg px-4 py-3 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
              />
            </div>

            {/* Submit CTA */}
            <button 
              type="submit"
              className="w-full bg-brand-blue text-white font-medium px-4 py-3.5 mt-4 rounded-lg hover:bg-blue-900 transition-colors shadow-lg shadow-brand-blue/20"
            >
              Đăng ký tài khoản
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-sm font-light text-brand-silver/70 mt-8">
            Đã có tài khoản?{' '}
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                onSwitchToLogin();
              }}
              className="font-medium text-white hover:text-brand-blue transition-colors"
            >
              Đăng nhập
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

function ForgotPasswordModal({ 
  isOpen, 
  onClose, 
  onSubmitSuccess,
  onSwitchToLogin
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onSubmitSuccess: () => void; 
  onSwitchToLogin: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm transition-opacity">
      <div 
        className="relative w-full max-w-md bg-brand-black rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-brand-silver/70 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="p-8 sm:p-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold tracking-tight text-white mb-2">Khôi phục mật khẩu</h2>
            <p className="text-sm font-light text-brand-silver/70 mt-3 leading-relaxed">
              Vui lòng nhập địa chỉ email bạn đã đăng ký. Chúng tôi sẽ gửi cho bạn một liên kết để đặt lại mật khẩu.
            </p>
          </div>

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              // Simulating success behavior: you might want to show a toast message here instead of just closing it
              onSubmitSuccess();
            }}
            className="flex flex-col gap-5"
          >
            {/* Laravel CSRF Token simulation */}
            <input type="hidden" name="_token" defaultValue="csrf-token-placeholder" />
            
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-brand-silver">Email</label>
              <input 
                type="email" 
                name="email"
                placeholder="Nhập email của bạn"
                required
                className="w-full bg-white/5 border border-brand-silver/20 rounded-lg px-4 py-3 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
              />
            </div>

            {/* Submit CTA */}
            <button 
              type="submit"
              className="w-full bg-brand-blue text-white font-medium px-4 py-3.5 mt-2 rounded-lg hover:bg-blue-900 transition-colors shadow-lg shadow-brand-blue/20"
            >
              Gửi liên kết khôi phục
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-brand-silver/10 text-center">
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                onSwitchToLogin();
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-silver hover:text-white transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              Quay lại Đăng nhập
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroBanner({ onNavigate }: { onNavigate: (p: string) => void }) {
  const slides = [
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=2000&q=80", 
    "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=2000&q=80",
    "https://images.unsplash.com/photo-1503376712347-49591e0a29bd?w=2000&q=80",
    "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=2000&q=80"
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  React.useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isHovered, slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToSlide = (index: number) => setCurrentSlide(index);

  return (
    <section 
      className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-brand-black pt-20 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Cấu trúc ảnh Slider (Fade Effect) */}
      {slides.map((src, index) => (
        <div 
          key={index}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-0' : 'opacity-0 -z-10'
          }`}
        >
          <img 
            src={src} 
            alt={`Showroom slide ${index + 1}`} 
            className="w-full h-full object-cover opacity-60"
          />
        </div>
      ))}
      
      {/* Overlay tĩnh */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/30 to-transparent z-10" />

      {/* Nội dung tĩnh */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full text-center md:text-left flex flex-col items-center md:items-start mt-20 pointer-events-none">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white max-w-3xl leading-[1.1] pointer-events-auto">
          Thinh Auto – Vững Bước Thành Công
        </h1>
        <p className="mt-6 text-lg md:text-xl text-brand-silver max-w-xl font-light pointer-events-auto">
          Trải nghiệm sự sang trọng trên từng cây số. Khám phá các dòng xe đẳng cấp và dịch vụ đặc quyền dành riêng cho bạn.
        </p>
        <div className="mt-10 pointer-events-auto">
          <button 
            onClick={() => onNavigate('Dòng xe')}
            className="group flex items-center gap-3 bg-white text-brand-black px-8 py-3.5 rounded-full text-base font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.15)] hover:shadow-[0_8px_30px_rgba(255,255,255,0.3)]"
          >
            Khám phá ngay
            <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </div>

      {/* Mũi tên điều hướng (Left/Right Arrows) */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white hover:border-brand-blue hover:bg-brand-blue/80 transition-all opacity-0 group-hover:opacity-100 focus:outline-none"
        aria-label="Previous slide"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
      
      <button 
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white hover:border-brand-blue hover:bg-brand-blue/80 transition-all opacity-0 group-hover:opacity-100 focus:outline-none"
        aria-label="Next slide"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </button>

      {/* Dấu chấm chỉ báo (Dots / Indicators) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-500 rounded-full focus:outline-none ${
              index === currentSlide 
                ? 'w-8 h-2.5 bg-brand-blue' 
                : 'w-2.5 h-2.5 bg-brand-silver/50 hover:bg-white'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

function CarCard({ car, onNavigate }: { car: typeof VEHICLES[0], onNavigate: (p: string, id?: number) => void }) {
  return (
    <div className="group flex flex-col rounded-2xl bg-brand-gray overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer" onClick={() => onNavigate('Chi tiết xe', car.id)}>
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#e5e5ea] relative">
        <img 
          src={car.image} 
          alt={car.name} 
          className="w-full h-full object-cover object-center mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.05]"
        />
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold tracking-tight text-brand-black group-hover:text-brand-blue transition-colors">{car.name}</h3>
        </div>
        <p className="text-sm text-brand-muted mb-6">{car.category}</p>
        <p className="text-lg font-bold text-brand-blue mt-auto mb-6">{car.price}</p>
        
        <div className="flex items-center gap-3 w-full">
          <button className="flex-1 py-2.5 px-4 rounded-full border border-brand-black text-brand-black text-sm font-medium hover:bg-brand-black hover:text-white transition-colors">
            Khám phá
          </button>
          <button onClick={(e) => { e.stopPropagation(); /* Prevent navigating to detail if user clicks Nhận báo giá */ }} className="flex-1 py-2.5 px-4 rounded-full bg-brand-blue text-white text-sm font-medium hover:bg-blue-900 transition-colors">
            Nhận báo giá
          </button>
        </div>
      </div>
    </div>
  );
}

function VehicleLineup({ onNavigate }: { onNavigate: (p: string, id?: number) => void }) {
  const [activeTab, setActiveTab] = useState('Tất cả');

  const filteredVehicles = activeTab === 'Tất cả' 
    ? VEHICLES 
    : VEHICLES.filter(v => v.category === activeTab);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-brand-black mb-4">Danh mục xe nổi bật</h2>
          <p className="text-brand-muted font-light max-w-2xl mx-auto">
            Khám phá bộ sưu tập những mẫu xe hơi sang trọng, hiện đại và mạnh mẽ nhất đang có mặt tại showroom của chúng tôi.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === category 
                  ? 'bg-brand-black text-white' 
                  : 'bg-brand-gray text-brand-muted hover:text-brand-black'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((car) => (
            <CarCard key={car.id} car={car} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      title: 'Bảo hành chính hãng 5 năm',
      desc: 'An tâm trên mọi hành trình với chính sách bảo hành dài hạn, theo tiêu chuẩn khắt khe nhất toàn cầu.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      )
    },
    {
      title: 'Dịch vụ bảo dưỡng 24/7',
      desc: 'Đội ngũ kỹ thuật viên chuyên nghiệp luôn sẵn sàng hỗ trợ bạn bất kể ngày đêm, dù bạn ở đâu.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      )
    },
    {
      title: 'Phụ tùng chính hãng',
      desc: 'Cam kết sử dụng 100% phụ tùng thay thế chính hãng, đảm bảo tuổi thọ và hiệu năng tối đa cho xế yêu.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      )
    }
  ];

  return (
    <section className="py-24 bg-brand-gray border-t border-brand-silver/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-semibold tracking-tight text-brand-black mb-4">Dịch vụ đẳng cấp</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {services.map((service, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start group">
              <div className="w-16 h-16 rounded-2xl bg-white border border-brand-silver flex items-center justify-center text-brand-black mb-6 group-hover:bg-brand-black group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-medium tracking-tight text-brand-black mb-3">{service.title}</h3>
              <p className="text-brand-muted font-light leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <footer className="bg-brand-blue text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="flex flex-col gap-6">
            <a href="#" className="text-3xl font-bold tracking-tight text-white">
              Thinh<span className="text-white/60 font-light">Auto</span>
            </a>
            <p className="text-white/70 font-light text-sm leading-relaxed">
              Nhà phân phối xe hơi chính hãng hàng đầu, mang đến những trải nghiệm di chuyển đẳng cấp và an toàn nhất.
            </p>
            <div className="text-white/70 text-sm flex flex-col gap-2">
              <p>Hotline: 1900 xxxx</p>
              <p>Email: contact@thinhauto.vn</p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-6">Menu nhanh</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/70 font-light">
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('Trang chủ'); }} className="hover:text-white transition-colors">Trang chủ</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('Giới thiệu'); }} className="hover:text-white transition-colors">Giới thiệu</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('Dòng xe'); }} className="hover:text-white transition-colors">Dòng xe</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('Dịch vụ'); }} className="hover:text-white transition-colors">Dịch vụ</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('Tin tức'); }} className="hover:text-white transition-colors">Tin tức</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('Liên hệ'); }} className="hover:text-white transition-colors">Liên hệ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-6">Chính sách</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/70 font-light">
              <li><a href="#" className="hover:text-white transition-colors">Chính sách bảo hành</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Chính sách trả góp</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bảo mật thông tin</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Điều khoản sử dụng</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-6">Đăng ký nhận bản tin</h4>
            <p className="text-sm text-white/70 font-light mb-4 leading-relaxed">
              Nhận thông tin mới nhất về các dòng xe và chương trình khuyến mãi.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email của bạn" 
                className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                required
              />
              <button 
                type="submit" 
                className="w-full bg-white text-brand-blue font-medium text-sm px-4 py-2.5 rounded-md hover:bg-gray-100 transition-colors"
              >
                Đăng ký
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} Thinh Auto. All rights reserved.</p>
          <p>Thiết kế bởi Nhóm/Sinh Viên Thinh</p>
        </div>
      </div>
    </footer>
  );
}

function SkeletonCard() {
  return (
    <div className="flex flex-col rounded-xl bg-brand-gray overflow-hidden border border-brand-silver/50 animate-pulse">
      <div className="aspect-[4/3] w-full bg-brand-silver/40"></div>
      <div className="p-5 flex flex-col gap-4">
        <div className="h-6 bg-brand-silver/40 rounded w-3/4"></div>
        <div className="h-4 bg-brand-silver/30 rounded w-1/2"></div>
        <div className="h-8 bg-brand-silver/40 rounded w-full mt-2"></div>
        <div className="flex gap-2 mt-4">
          <div className="h-10 bg-brand-silver/30 rounded flex-1"></div>
          <div className="h-10 bg-brand-silver/30 rounded flex-1"></div>
        </div>
      </div>
    </div>
  );
}

function CarsIndexPage({ onNavigate, compareList, onToggleCompare }: { onNavigate: (p: string, id?: number) => void, compareList: typeof VEHICLES, onToggleCompare: (c: typeof VEHICLES[0]) => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(10000000000);
  const [isLoading, setIsLoading] = useState(false);

  React.useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(t);
  }, [submittedQuery, selectedBrands, selectedTypes, maxPrice]);

  const allVehicles = [...VEHICLES, ...VEHICLES.map(v => ({...v, id: v.id + 10}))];

  const parsePrice = (priceStr: string) => {
    const numericStr = priceStr.replace(/\D/g, '');
    return parseInt(numericStr, 10) || 0;
  };

  const handleBrandToggle = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const handleTypeToggle = (type: string) => {
    setSelectedTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSubmittedQuery('');
    setSelectedBrands([]);
    setSelectedTypes([]);
    setMaxPrice(10000000000);
  };

  const matchSearchQuery = (carName: string, query: string) => {
    const normalize = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, '');
    const nName = normalize(carName);
    const nQuery = normalize(query);
    
    if (nName.includes(nQuery)) return true;
    
    // Fuzzy matching cho các hãng xe quen thuộc
    const aliases: Record<string, string[]> = {
      'mercedes': ['mec', 'merc', 'mer', 'mecc'],
      'bmw': ['bim', 'beem', 'bm', 'bi em'],
      'audi': ['au', 'ao', 'ao di'],
      'porsche': ['por', 'pos', 'pot', 'porsche', 'pọt', 'pót'],
      'lexus': ['lex', 'lech', 'lếch', 'léc'],
      'ford': ['pho', 'for', 'fot', 'phò'],
      'toyota': ['toy', 'toi'],
      'honda': ['hon'],
      'hyundai': ['hun', 'hyun', 'huyn']
    };

    for (const [brand, brandAliases] of Object.entries(aliases)) {
      if (nName.includes(brand) && brandAliases.some(a => a.includes(nQuery) || nQuery.includes(a))) {
        return true;
      }
    }
    
    return false;
  };

  const displayedVehicles = allVehicles.filter(car => {
    // 1. Keyword search
    if (submittedQuery.trim() && !matchSearchQuery(car.name, submittedQuery)) {
      return false;
    }
    // 2. Brand filter (check if car.name contains any of selected brands)
    if (selectedBrands.length > 0 && !selectedBrands.some(brand => car.name.includes(brand))) {
      return false;
    }
    // 3. Category/Type filter
    if (selectedTypes.length > 0 && !selectedTypes.includes(car.category)) {
      return false;
    }
    // 4. Price filter
    if (parsePrice(car.price) > maxPrice) {
      return false;
    }
    return true;
  });

  return (
    <div className="w-full">
      {/* Page Header (Banner phụ) */}
      <section className="relative w-full h-[33vh] min-h-[300px] flex flex-col justify-center items-center bg-brand-black overflow-hidden mt-20">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=2000&q=80&auto=format&fit=crop"
            alt="Luxury car driving in night"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center px-6">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4">
            Khám Phá Các Dòng Xe Đẳng Cấp
          </h1>
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-sm text-brand-silver/70 font-light">
            <a href="#" className="hover:text-white transition-colors">Trang chủ</a>
            <span>/</span>
            <span className="text-white font-medium">Dòng xe</span>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-10">

          {/* Left Column: Smart Filter (25%) */}
          <aside className="w-full lg:w-1/4 flex-shrink-0">
            <div className="bg-brand-gray rounded-xl p-6 sticky top-28">
              <h2 className="text-lg font-semibold text-brand-black mb-6">Bộ lọc tìm kiếm</h2>

              {/* Brand Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-brand-text mb-3">Thương hiệu</h3>
                <div className="flex flex-col gap-2">
                  {['Mercedes-Benz', 'BMW', 'Audi', 'Lexus', 'Porsche', 'Ford'].map(brand => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={selectedBrands.includes(brand)}
                        onChange={() => handleBrandToggle(brand)}
                        className="w-4 h-4 rounded border-brand-silver/50 text-brand-blue focus:ring-brand-blue accent-brand-blue" 
                      />
                      <span className="text-sm text-brand-text group-hover:text-brand-black transition-colors">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Body Type Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-brand-text mb-3">Kiểu dáng</h3>
                <div className="flex flex-col gap-2">
                  {['Sedan', 'SUV', 'Hatchback', 'Bán tải'].map(type => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={selectedTypes.includes(type)}
                        onChange={() => handleTypeToggle(type)}
                        className="w-4 h-4 rounded border-brand-silver/50 text-brand-blue focus:ring-brand-blue accent-brand-blue" 
                      />
                      <span className="text-sm text-brand-text group-hover:text-brand-black transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-8">
                <h3 className="text-sm font-medium text-brand-text mb-3">Khoảng giá (VNĐ)</h3>
                <div className="flex flex-col gap-4">
                  <input 
                    type="range" 
                    min="0" 
                    max="10000000000" 
                    step="100000000"
                    value={Number.isNaN(maxPrice) ? 0 : maxPrice}
                    onChange={(e) => setMaxPrice(parseInt(e.target.value) || 0)}
                    className="w-full accent-brand-blue" 
                  />
                  <div className="flex items-center justify-between text-xs text-brand-muted">
                    <span>0đ</span>
                    <span className="font-medium text-brand-blue">{maxPrice >= 10000000000 ? '10 Tỷ+' : `${(maxPrice / 1000000000).toFixed(1)} Tỷ`}</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={resetFilters}
                className="w-full border border-brand-silver text-brand-muted font-medium py-3 rounded-lg hover:border-brand-black hover:text-brand-black transition-colors"
              >
                Xoá bộ lọc
              </button>
            </div>
          </aside>

          {/* Right Column: Car Grid (75%) */}
          <div className="w-full lg:w-3/4 flex flex-col gap-8">

            {/* ── Search Bar ── */}
            {/* Blade: <form method="GET" action="{{ route('cars.index') }}"> */}
            <form
              method="GET"
              action="{{ route('cars.index') }}"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmittedQuery(searchQuery);
                setShowSuggestions(false);
              }}
              className="w-full relative"
            >
              <div className="flex items-stretch gap-0 rounded-lg overflow-hidden border border-brand-silver bg-white shadow-sm transition-all focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-brand-blue/20">
                {/* Search icon decoration */}
                <span className="flex items-center pl-4 pr-2 text-brand-muted pointer-events-none flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                </span>

                {/* Input */}
                <input
                  type="text"
                  name="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  placeholder="Nhập tên xe bạn muốn tìm... (VD: Camry, Everest)"
                  className="flex-1 min-w-0 py-3.5 pr-3 bg-transparent text-sm text-brand-text placeholder:text-brand-muted/70 focus:outline-none"
                />

                {/* Submit Button */}
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-brand-blue text-white px-5 py-3.5 text-sm font-medium hover:bg-blue-900 active:bg-blue-950 transition-colors flex-shrink-0"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                  <span className="hidden sm:inline">Tìm kiếm</span>
                </button>
              </div>

              {/* Suggestions Dropdown */}
              {showSuggestions && searchQuery.trim() && (
                <div className="absolute top-full left-0 w-full mt-2 bg-white border border-brand-silver/50 rounded-xl shadow-xl z-50 overflow-hidden">
                  {allVehicles
                    .filter(car => matchSearchQuery(car.name, searchQuery))
                    .slice(0, 5)
                    .map((car, idx) => (
                      <div 
                        key={idx}
                        onClick={() => {
                          setSearchQuery(car.name);
                          setSubmittedQuery(car.name);
                          setShowSuggestions(false);
                        }}
                        className="px-4 py-3 hover:bg-brand-gray cursor-pointer flex items-center justify-between border-b border-brand-silver/30 last:border-0"
                      >
                        <span className="text-sm font-medium text-brand-black">{car.name}</span>
                        <span className="text-xs text-brand-muted">{car.category}</span>
                      </div>
                  ))}
                  {allVehicles.filter(car => matchSearchQuery(car.name, searchQuery)).length === 0 && (
                     <div className="px-4 py-3 text-sm text-brand-muted text-center italic">Không có gợi ý nào phù hợp.</div>
                  )}
                </div>
              )}

              {/* Result count hint */}
              {submittedQuery.trim() && (
                <div className="mt-2.5 flex items-center justify-between text-sm">
                  <p className="text-brand-muted">
                    Kết quả cho <span className="font-medium text-brand-black">"{submittedQuery}"</span> — {displayedVehicles.length} xe
                  </p>
                  <button
                    type="button"
                    onClick={() => { setSearchQuery(''); setSubmittedQuery(''); }}
                    className="text-brand-blue hover:underline font-medium text-xs"
                  >
                    Xóa tìm kiếm
                  </button>
                </div>
              )}
            </form>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayedVehicles.length === 0 ? (
                <div className="col-span-full flex flex-col items-center justify-center py-20 gap-4 text-center">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand-silver">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                  <p className="text-brand-muted font-light">Không tìm thấy xe nào phù hợp với từ khóa <span className="font-medium text-brand-black">"{submittedQuery}"</span>.</p>
                  <button
                    onClick={() => resetFilters()}
                    className="mt-2 px-5 py-2.5 rounded-full bg-brand-blue text-white text-sm font-medium hover:bg-blue-900 transition-colors"
                  >
                    Xem tất cả xe
                  </button>
                </div>
              ) : isLoading ? (
                Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
              ) : displayedVehicles.map((car, idx) => (
                <div key={`${car.id}-${idx}`} className="group flex flex-col rounded-xl bg-brand-gray overflow-hidden border border-brand-silver/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-white relative p-4 flex items-center justify-center cursor-pointer" onClick={() => onNavigate('Chi tiết xe', car.id)}>
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-cover rounded-lg mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.05] drop-shadow-md"
                    />
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-brand-black mb-1 line-clamp-1 cursor-pointer hover:text-brand-blue transition-colors" onClick={() => onNavigate('Chi tiết xe', car.id)}>{car.name}</h3>
                    <p className="text-xs text-brand-muted mb-3">{car.category}</p>

                    <p className="text-xl font-bold text-brand-blue mb-4">{car.price}</p>

                    <div className="flex items-center gap-4 mb-6 pt-4 border-t border-brand-silver/50 text-xs font-medium text-brand-text">
                      <div className="flex items-center gap-1.5" title="Số chỗ ngồi">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-muted"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                        <span>5</span>
                      </div>
                      <div className="flex items-center gap-1.5" title="Loại hộp số">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-muted"><circle cx="12" cy="12" r="3"/><path d="M19 12h-4"/><path d="M5 12H9"/><path d="M12 19v-4"/><path d="M12 5v4"/></svg>
                        <span>Tự động</span>
                      </div>
                      <div className="flex items-center gap-1.5" title="Động cơ">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-muted"><rect x="3" y="10" width="18" height="4" rx="2"/><path d="M6 10V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/><path d="M6 14v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2"/></svg>
                        <span>2.0L</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-auto">
                      <button onClick={() => onToggleCompare(car)} className={`flex-1 py-2 px-3 rounded-lg border text-sm font-medium transition-colors text-center ${compareList.some(c => c.id === car.id) ? 'bg-brand-black text-white border-brand-black' : 'border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white'}`}>
                        {compareList.some(c => c.id === car.id) ? 'Đã thêm so sánh' : 'Thêm vào so sánh'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {/* using <button> instead of Kit Button: user explicitly requested using their custom CSS variables for styling to match design system colors which kit components do not support */}
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-brand-silver text-brand-text hover:bg-brand-gray transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              {/* using <button> instead of Kit Button: user explicitly requested using their custom CSS variables for styling to match design system colors which kit components do not support */}
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-brand-blue text-white font-medium shadow-md">
                1
              </button>
              {/* using <button> instead of Kit Button: user explicitly requested using their custom CSS variables for styling to match design system colors which kit components do not support */}
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-brand-silver text-brand-text hover:bg-brand-gray transition-colors">
                2
              </button>
              {/* using <button> instead of Kit Button: user explicitly requested using their custom CSS variables for styling to match design system colors which kit components do not support */}
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-brand-silver text-brand-text hover:bg-brand-gray transition-colors">
                3
              </button>
              <span className="w-10 h-10 flex items-center justify-center text-brand-muted">...</span>
              {/* using <button> instead of Kit Button: user explicitly requested using their custom CSS variables for styling to match design system colors which kit components do not support */}
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-brand-silver text-brand-text hover:bg-brand-gray transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}



function AboutTeaser({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
        {/* Nửa trái: Hình ảnh */}
        <div className="w-full lg:w-1/2 relative group">
          {/* Lớp viền nền tạo chiều sâu */}
          <div className="absolute inset-0 bg-brand-blue/10 translate-x-4 translate-y-4 rounded-2xl transition-transform duration-700 group-hover:translate-x-6 group-hover:translate-y-6"></div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1000&q=80" 
              alt="Luxury Car Steering Wheel" 
              className="w-full aspect-[4/3] object-cover transition-transform duration-1000 group-hover:scale-105" 
            />
          </div>
        </div>
        
        {/* Nửa phải: Nội dung */}
        <div className="w-full lg:w-1/2 flex flex-col items-start">
          <span className="text-brand-blue font-semibold tracking-widest text-sm uppercase mb-3">
            Về Thinh Auto
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-black mb-6 leading-tight tracking-tight">
            Biểu Tượng Của Sự <br/><span className="text-brand-silver">Đẳng Cấp & Hoàn Mỹ</span>
          </h2>
          <p className="text-brand-muted leading-relaxed mb-8 font-light text-lg">
            Chúng tôi không chỉ bán những chiếc xe hơi, chúng tôi trao gửi những giá trị sống đích thực. Với hơn một thập kỷ kinh nghiệm, Thinh Auto tự hào mang đến trải nghiệm vượt trên mọi sự mong đợi cho từng khách hàng.
          </p>
          
          <ul className="flex flex-col gap-4 mb-10 w-full">
            {[
              'Đại lý phân phối ủy quyền chính hãng.',
              'Dịch vụ bảo hành, bảo dưỡng tiêu chuẩn toàn cầu.',
              'Đội ngũ chuyên gia tận tâm, chuyên nghiệp.'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4 text-brand-black font-medium group/item cursor-default">
                <div className="w-6 h-6 rounded-full bg-brand-gray flex items-center justify-center text-brand-blue group-hover/item:bg-brand-blue group-hover/item:text-white transition-colors duration-300">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                {item}
              </li>
            ))}
          </ul>
          
          <button 
            onClick={() => onNavigate('Giới thiệu')}
            className="group flex items-center gap-3 bg-brand-black text-white px-8 py-3.5 rounded-full font-medium hover:bg-gray-800 hover:scale-105 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
          >
            Khám phá câu chuyện của chúng tôi
            <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    {
      name: "Anh Tuấn Anh",
      role: "Doanh nhân",
      content: "Chất lượng dịch vụ tại Thinh Auto thực sự ở một đẳng cấp khác. Từ lúc bước vào showroom cho đến khi nhận xe, mọi thứ đều vô cùng hoàn hảo và chuyên nghiệp.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80"
    },
    {
      name: "Chị Lan Phương",
      role: "CEO Tech Company",
      content: "Tôi rất ấn tượng với đội ngũ tư vấn viên. Họ am hiểu sâu sắc về từng dòng xe và giúp tôi chọn được chiếc xe hoàn toàn ưng ý. Sẽ tiếp tục ủng hộ Thinh Auto.",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&q=80"
    },
    {
      name: "Anh Hoàng Nam",
      role: "Nhà đầu tư BĐS",
      content: "Chính sách hậu mãi và bảo dưỡng cực kỳ tốt. Lái xe sang đôi khi lo lắng về bảo trì nhưng Thinh Auto đã mang lại cho tôi sự an tâm tuyệt đối trên mọi nẻo đường.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80"
    }
  ];

  return (
    <section className="py-24 bg-brand-black text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold tracking-widest text-sm uppercase mb-3 block">Đánh giá khách hàng</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Sự Hài Lòng Của Bạn,<br/>Niềm Tự Hào Của Chúng Tôi</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-[#1a1a1c] border border-white/5 rounded-2xl p-8 flex flex-col hover:-translate-y-2 transition-transform duration-500 shadow-2xl group">
              <div className="flex gap-1 mb-6 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                ))}
              </div>
              <p className="text-brand-silver/90 font-light leading-relaxed mb-8 flex-1 italic group-hover:text-white transition-colors">
                "{review.content}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover border-2 border-brand-silver/20" />
                <div>
                  <h4 className="font-semibold text-white">{review.name}</h4>
                  <p className="text-xs text-brand-silver/60">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsTeaser({ onNavigate }: { onNavigate: (p: string) => void }) {
  const news = [
    {
      title: "Khám phá siêu phẩm S-Class 2026 vừa cập bến Showroom",
      date: "15 Tháng 10, 2026",
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
      category: "Tin tức"
    },
    {
      title: "Chương trình ưu đãi bảo dưỡng mùa mưa lên đến 50%",
      date: "02 Tháng 10, 2026",
      image: "https://images.unsplash.com/photo-1632823462943-26f0bcf67ef1?w=800&q=80",
      category: "Khuyến mãi"
    },
    {
      title: "Hành trình trải nghiệm các dòng xe SUV đẳng cấp tại Đà Lạt",
      date: "28 Tháng 9, 2026",
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80",
      category: "Sự kiện"
    }
  ];

  return (
    <section className="py-24 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-brand-blue font-semibold tracking-widest text-sm uppercase mb-3 block">Tin tức & Sự kiện</span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-black tracking-tight">Cập Nhật Mới Nhất</h2>
          </div>
          <button 
            onClick={() => onNavigate('Tin tức')}
            className="flex items-center gap-2 text-brand-black font-medium hover:text-brand-blue transition-colors group"
          >
            Xem tất cả tin tức
            <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item, idx) => (
            <div key={idx} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-silver/50 flex flex-col">
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-brand-black">
                  {item.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="text-sm text-brand-muted mb-3 flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                  {item.date}
                </span>
                <h3 className="text-lg font-bold text-brand-black mb-4 group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h3>
                <div className="mt-auto">
                  <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-brand-black group-hover:text-brand-blue transition-colors">
                    Đọc tiếp
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section className="py-20 bg-brand-blue relative overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <img src="https://images.unsplash.com/photo-1503376712347-49591e0a29bd?w=2000&q=80" alt="CTA Background" className="w-full h-full object-cover opacity-10 mix-blend-overlay" />
      </div>
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Sẵn Sàng Cầm Lái Cùng Thinh Auto?</h2>
        <p className="text-white/80 text-lg font-light mb-10 max-w-2xl mx-auto">Hãy để chúng tôi đánh thức đam mê tốc độ trong bạn. Lựa chọn dòng xe yêu thích và đặt lịch lái thử hoàn toàn miễn phí ngay hôm nay.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto bg-white text-brand-blue px-10 py-4 rounded-full font-bold hover:bg-brand-gray hover:-translate-y-1 transition-all duration-300 shadow-[0_10px_30px_rgba(255,255,255,0.2)]">
            Đăng ký lái thử
          </button>
          <button className="w-full sm:w-auto bg-transparent border-2 border-white/50 text-white px-10 py-4 rounded-full font-medium hover:border-white hover:bg-white/10 transition-all duration-300">
            Xem Bảng Giá
          </button>
        </div>
      </div>
    </section>
  );
}

function HomePage({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <div className="w-full bg-white flex flex-col">
      <HeroBanner onNavigate={onNavigate} />
      <AboutTeaser onNavigate={onNavigate} />
      <VehicleLineup onNavigate={onNavigate} />
      <Testimonials />
      <Services />
      <NewsTeaser onNavigate={onNavigate} />
      <CTABanner />
    </div>
  );
}

function AboutPage() {
  return (
    <div className="w-full">
      {/* Page Header (Banner phụ) */}
      <section className="about-hero relative w-full h-[33vh] min-h-[300px] flex flex-col justify-center items-center bg-brand-black overflow-hidden mt-20">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1563720223185-11003d516935?w=2000&q=80&auto=format&fit=crop"
            alt="Luxury showroom"
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4">
            Về Thinh Auto – Khẳng Định Đẳng Cấp & Uy Tín
          </h1>
          <div className="flex items-center justify-center gap-2 text-sm text-brand-silver/70 font-light">
            <a href="#" className="hover:text-white transition-colors">Trang chủ</a>
            <span>/</span>
            <span className="text-white font-medium">Giới thiệu</span>
          </div>
        </div>
      </section>

      {/* Khối Câu chuyện & Tầm nhìn (Brand Story & Vision) */}
      <section className="about-story py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full md:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative">
            <img 
              src="https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=1000&q=80&auto=format&fit=crop" 
              alt="Brand Story" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl"></div>
          </div>
          <div className="w-full md:w-1/2 flex flex-col items-start text-left">
            <span className="inline-block py-1.5 px-3 rounded-full bg-brand-gray text-brand-blue text-xs font-semibold tracking-wider mb-4 border border-brand-silver/50">
              HÀNH TRÌNH PHÁT TRIỂN
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-brand-black mb-6 leading-tight">
              Đồng hành cùng sự thành công của bạn trên từng cây số
            </h2>
            <div className="space-y-4 text-brand-muted font-light leading-relaxed">
              <p>
                Được thành lập với khát vọng mang đến chuẩn mực mới cho ngành công nghiệp ô tô hạng sang tại Việt Nam, Thinh Auto tự hào là đại lý phân phối xe chính hãng hàng đầu, nơi hội tụ của những thương hiệu xe hơi danh tiếng nhất thế giới.
              </p>
              <p>
                Tầm nhìn của chúng tôi không chỉ dừng lại ở việc bán xe, mà là kiến tạo một hệ sinh thái dịch vụ 5 sao. Sứ mệnh của Thinh Auto là đồng hành cùng khách hàng trong mọi khoảnh khắc, từ khi chọn lựa chiếc xe mơ ước cho đến những trải nghiệm bảo dưỡng chuyên nghiệp, tận tâm nhất.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Khối Con số ấn tượng (Key Metrics) */}
      <section className="about-stats py-16 bg-brand-black text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { num: '10+', label: 'Năm kinh nghiệm trong ngành ô tô' },
            { num: '5.000+', label: 'Khách hàng tin tưởng sở hữu xe' },
            { num: '100%', label: 'Xe đạt kiểm định chất lượng chính hãng' },
            { num: '24/7', label: 'Dịch vụ bảo dưỡng & cứu hộ chuyên nghiệp' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-[#1a1a1c] border border-white/5 rounded-2xl p-8 flex flex-col items-center text-center shadow-xl hover:-translate-y-1 transition-transform duration-300">
              <span className="text-4xl md:text-5xl font-bold text-blue-400 mb-4 drop-shadow-sm">{stat.num}</span>
              <span className="text-sm text-brand-silver/80 font-light leading-relaxed">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Khối Giá trị cốt lõi (Core Values) */}
      <section className="about-core-values py-20 bg-brand-gray border-y border-brand-silver/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-brand-black">Giá Trị Cốt Lõi</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Uy tín hàng đầu',
                desc: 'Minh bạch tuyệt đối về giá niêm yết, hợp đồng, các chính sách pháp lý và thủ tục vay vốn.',
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                )
              },
              {
                title: 'Dịch vụ tận tâm',
                desc: 'Đội ngũ chuyên viên tư vấn tài chính, thủ tục lăn bánh tận tình, hỗ trợ khách hàng 24/7.',
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                )
              },
              {
                title: 'Hậu mãi vượt trội',
                desc: 'Xưởng dịch vụ đạt tiêu chuẩn quốc tế, cung cấp phụ tùng chính hãng và bảo dưỡng định kỳ.',
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                )
              }
            ].map((value, idx) => (
              <div key={idx} className="core-values-card bg-white rounded-2xl p-8 border border-brand-silver/50 hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className="w-14 h-14 rounded-full bg-brand-gray border border-brand-silver/80 flex items-center justify-center text-brand-blue mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-brand-black mb-3">{value.title}</h3>
                <p className="text-sm text-brand-muted font-light leading-relaxed flex-1">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Khối Không gian Showroom & Đội ngũ (Showroom & Experts) */}
      <section className="about-showroom py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-brand-black mb-4">Không gian Showroom Đẳng cấp</h2>
            <p className="text-brand-muted font-light leading-relaxed">
              Tọa lạc tại vị trí đắc địa, showroom Thinh Auto được thiết kế theo tiêu chuẩn toàn cầu, mang đến không gian trưng bày xe VIP và khu vực bàn giao xe sang trọng, ấm cúng.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[250px]">
            <div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 rounded-2xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&q=80&auto=format&fit=crop" alt="Showroom main" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            </div>
            <div className="rounded-2xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80&auto=format&fit=crop" alt="Customer service" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            </div>
            <div className="rounded-2xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1616423640778-28d1b53229bd?w=600&q=80&auto=format&fit=crop" alt="Car handover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Khối Call-to-Action (CTA Section) */}
      <section className="about-cta py-20 bg-brand-black text-center border-t border-brand-silver/10">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-8">
            Bạn đã sẵn sàng sở hữu chiếc xe mơ ước?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="{{ route('cars.index') }}" 
              onClick={(e) => { e.preventDefault(); }}
              className="w-full sm:w-auto px-8 py-3.5 bg-brand-blue text-white rounded-full font-medium hover:bg-blue-900 transition-colors shadow-lg"
            >
              Khám phá các dòng xe
            </a>
            <button className="w-full sm:w-auto px-8 py-3.5 bg-transparent border-2 border-brand-silver/70 text-brand-silver rounded-full font-medium hover:bg-white/10 hover:border-white hover:text-white transition-all">
              Đăng ký lái thử ngay
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServicesPage() {
  return (
    <div className="w-full">
      {/* Hero Banner Dịch vụ */}
      <section className="services-hero relative w-full h-[40vh] min-h-[350px] flex flex-col justify-center items-center bg-brand-black overflow-hidden mt-20">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1632823462943-26f0bcf67ef1?w=2000&q=80&auto=format&fit=crop"
            alt="Modern Auto Workshop"
            className="w-full h-full object-cover opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent" />
        </div>
        <div className="relative z-10 text-center px-6 mt-10">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4">
            Dịch Vụ Hậu Mãi & Bảo Dưỡng 5 Sao
          </h1>
          <p className="text-sm md:text-lg text-brand-silver/80 font-light mb-6">
            Chăm sóc xế cưng của bạn bởi đội ngũ chuyên gia hàng đầu và phụ tùng chính hãng.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-brand-silver/70 font-light">
            <a href="#" className="hover:text-white transition-colors">Trang chủ</a>
            <span>/</span>
            <span className="text-white font-medium">Dịch vụ</span>
          </div>
        </div>
      </section>

      {/* Khối Danh mục Dịch vụ (Service Grid) */}
      <section className="services-grid py-20 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-brand-black">Danh Mục Dịch Vụ</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Bảo dưỡng định kỳ',
                desc: 'Duy trì phong độ đỉnh cao cho chiếc xe của bạn.',
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
              },
              {
                title: 'Sửa chữa & Đồng sơn',
                desc: 'Phục hồi vẻ đẹp nguyên bản với công nghệ sơn hiện đại.',
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              },
              {
                title: 'Phụ tùng chính hãng',
                desc: 'Đảm bảo 100% phụ tùng thay thế chuẩn nhà máy.',
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="21.17" y1="8" x2="12" y2="8"/><line x1="3.95" y1="6.06" x2="8.54" y2="14"/></svg>
              },
              {
                title: 'Cứu hộ 24/7',
                desc: 'Luôn đồng hành cùng bạn trên mọi nẻo đường.',
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 border-2 border-transparent hover:border-brand-blue hover:shadow-xl transition-all duration-300 group flex flex-col">
                <div className="text-brand-silver group-hover:text-brand-blue transition-colors mb-6">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-brand-black mb-3">{service.title}</h3>
                <p className="text-sm text-brand-muted font-light leading-relaxed flex-1">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Khối Quy trình Dịch vụ (Service Process) */}
      <section className="services-process py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold tracking-tight text-brand-black">Quy Trình Dịch Vụ Tinh Gọn</h2>
          </div>
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4">
            {/* Connecting Line for Desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] bg-brand-silver/50 -translate-y-1/2 z-0 border-t-2 border-dashed border-brand-silver"></div>

            {[
              { step: '1', title: 'Đặt lịch trực tuyến' },
              { step: '2', title: 'Tiếp nhận & Kiểm tra' },
              { step: '3', title: 'Báo giá & Thi công' },
              { step: '4', title: 'Bàn giao xe' },
            ].map((process, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center bg-white px-4">
                <div className="w-16 h-16 rounded-full bg-brand-black text-white flex items-center justify-center text-xl font-bold mb-4 shadow-lg border-4 border-white">
                  {process.step}
                </div>
                <h3 className="text-sm font-semibold text-brand-black uppercase tracking-wider">{process.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Khối Form Đặt lịch Dịch vụ (Booking Form) */}
      <section className="services-booking py-20 bg-brand-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row bg-[#1a1a1c] rounded-3xl overflow-hidden shadow-2xl border border-white/5">
            {/* Cột trái */}
            <div className="w-full lg:w-1/2 relative min-h-[300px] lg:min-h-full flex flex-col justify-end p-10">
              <div className="absolute inset-0 w-full h-full">
                <img 
                  src="https://images.unsplash.com/photo-1598342410313-0597d394e1d1?w=800&q=80&auto=format&fit=crop" 
                  alt="Service Advisor" 
                  className="w-full h-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent"></div>
              </div>
              <div className="relative z-10 max-w-md">
                <h3 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">Tiết kiệm thời gian chờ đợi.</h3>
                <p className="text-brand-silver/80 font-light text-lg">Đặt lịch bảo dưỡng ngay hôm nay để nhận được sự chăm sóc tốt nhất từ các chuyên gia Thinh Auto.</p>
              </div>
            </div>

            {/* Cột phải: Form */}
            <div className="w-full lg:w-1/2 p-8 md:p-12">
              <form 
                action="{{ route('services.book') }}" 
                method="POST" 
                className="flex flex-col gap-6"
                onSubmit={(e) => e.preventDefault()} // Ngăn reload cho bản React Preview
              >
                {/* Laravel CSRF Token simulation */}
                <input type="hidden" name="_token" defaultValue="csrf-token-placeholder" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-brand-silver">Họ và tên</label>
                    <input type="text" name="name" placeholder="Nguyễn Văn A" required className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-brand-silver">Số điện thoại</label>
                    <input type="tel" name="phone" placeholder="09xxxxxxx" required className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-brand-silver">Dòng xe đang sử dụng</label>
                    <input type="text" name="car_model" placeholder="VD: Mercedes C300" className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-brand-silver">Ngày muốn đặt lịch</label>
                    <input type="date" name="date" required className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all [color-scheme:dark]" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-brand-silver">Nội dung yêu cầu</label>
                  <textarea name="message" rows={4} placeholder="Mô tả tình trạng xe hoặc yêu cầu dịch vụ..." className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all resize-none"></textarea>
                </div>

                <button type="submit" className="w-full bg-brand-blue text-white font-medium px-4 py-4 mt-2 rounded-lg hover:bg-blue-900 transition-colors shadow-lg shadow-brand-blue/20">
                  Gửi Yêu Cầu Đặt Lịch
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

function ContactPage() {
  return (
    <div className="w-full">
      {/* Hero Banner Liên hệ */}
      <section className="contact-hero relative w-full h-[300px] flex flex-col justify-center items-center bg-brand-black overflow-hidden mt-20">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=2000&q=80&auto=format&fit=crop"
            alt="Showroom Exterior"
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent" />
        </div>
        <div className="relative z-10 text-center px-6 mt-6">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-3">
            Liên Hệ Với Thinh Auto
          </h1>
          <p className="text-sm md:text-base text-brand-silver/80 font-light mb-4">
            Chúng tôi luôn sẵn sàng lắng nghe và đồng hành cùng bạn.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-brand-silver/70 font-light">
            <a href="#" className="hover:text-white transition-colors">Trang chủ</a>
            <span>/</span>
            <span className="text-white font-medium">Liên hệ</span>
          </div>
        </div>
      </section>

      {/* Khu vực Nội dung chính */}
      <section className="contact-content py-20 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Cột trái: Thông tin Showroom & Bản đồ */}
          <div className="flex flex-col">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-brand-black mb-8">
              Thông tin liên hệ
            </h2>
            
            <div className="flex flex-col gap-6 mb-10">
              <div className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-full bg-white border border-brand-silver/50 flex items-center justify-center flex-shrink-0 text-brand-black group-hover:text-brand-blue group-hover:border-brand-blue transition-all shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <div>
                  <p className="text-sm text-brand-muted mb-1 font-medium">Địa chỉ Showroom</p>
                  <p className="text-base text-brand-black leading-relaxed">Showroom Thinh Auto, TP. Cao Lãnh, Đồng Tháp</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-full bg-white border border-brand-silver/50 flex items-center justify-center flex-shrink-0 text-brand-black group-hover:text-brand-blue group-hover:border-brand-blue transition-all shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <div>
                  <p className="text-sm text-brand-muted mb-1 font-medium">Hotline Hỗ Trợ</p>
                  <p className="text-base text-brand-black mb-1"><span className="font-medium">Bán hàng:</span> 0909.XXX.XXX</p>
                  <p className="text-base text-brand-black"><span className="font-medium">Dịch vụ:</span> 0919.XXX.XXX</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-full bg-white border border-brand-silver/50 flex items-center justify-center flex-shrink-0 text-brand-black group-hover:text-brand-blue group-hover:border-brand-blue transition-all shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
                <div>
                  <p className="text-sm text-brand-muted mb-1 font-medium">Email</p>
                  <p className="text-base text-brand-black">cskh@thinhauto.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-full bg-white border border-brand-silver/50 flex items-center justify-center flex-shrink-0 text-brand-black group-hover:text-brand-blue group-hover:border-brand-blue transition-all shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                </div>
                <div>
                  <p className="text-sm text-brand-muted mb-1 font-medium">Giờ làm việc</p>
                  <p className="text-base text-brand-black">08:00 - 18:00 (Thứ 2 - Chủ Nhật)</p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="w-full aspect-video rounded-xl overflow-hidden border border-brand-silver/50 shadow-md">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3924.627295505187!2d105.6324675!3d10.4507008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310a6504a29a1bd1%3A0xc39f8f41530e70ba!2zVHAuIENhbyBMw6NuaCwgxJDhu5NuZyBUaMOhcCwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1700000000000!5m2!1svi!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Cột phải: Form Gửi Tin Nhắn */}
          <div className="flex flex-col">
            <div className="bg-[#1a1a1c] rounded-2xl p-8 md:p-10 shadow-2xl border border-white/5">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-8">
                Gửi Yêu Cầu Tư Vấn
              </h2>
              <form 
                action="{{ route('contact.submit') }}" 
                method="POST" 
                className="flex flex-col gap-5"
                onSubmit={(e) => e.preventDefault()}
              >
                <input type="hidden" name="_token" defaultValue="csrf-token-placeholder" />

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-brand-silver">Họ và tên <span className="text-red-500">*</span></label>
                  <input type="text" name="full_name" required className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3.5 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all" placeholder="Nhập họ và tên của bạn" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-brand-silver">Số điện thoại <span className="text-red-500">*</span></label>
                  <input type="tel" name="phone" required className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3.5 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all" placeholder="Nhập số điện thoại liên hệ" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-brand-silver">Email</label>
                  <input type="email" name="email" className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3.5 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all" placeholder="Nhập địa chỉ email (không bắt buộc)" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-brand-silver">Chủ đề</label>
                  <div className="relative">
                    <select name="subject" className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all appearance-none [&>option]:text-brand-black">
                      <option value="Tư vấn mua xe">Tư vấn mua xe</option>
                      <option value="Hỗ trợ dịch vụ">Hỗ trợ dịch vụ</option>
                      <option value="Phản ánh chất lượng">Phản ánh chất lượng</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-silver">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-brand-silver">Nội dung tin nhắn</label>
                  <textarea name="message" rows={4} className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3.5 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all resize-none" placeholder="Vui lòng để lại lời nhắn chi tiết..."></textarea>
                </div>

                <button type="submit" className="w-full bg-brand-blue text-white font-medium text-base px-4 py-4 mt-4 rounded-lg hover:bg-blue-600 transition-colors shadow-lg shadow-brand-blue/20">
                  Gửi Tin Nhắn
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  React.useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 z-50 p-3.5 rounded-full bg-brand-blue text-white shadow-[0_4px_15px_rgba(10,25,47,0.4)] transition-all duration-300 hover:bg-brand-black hover:shadow-2xl hover:-translate-y-1 focus:outline-none ${
        isVisible ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-4'
      }`}
      aria-label="Trở lại đầu trang"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="19" x2="12" y2="5"></line>
        <polyline points="5 12 12 5 19 12"></polyline>
      </svg>
    </button>
  );
}

function AuthLayout({ children, imageSrc, onBack, title, subtitle }: { children: React.ReactNode, imageSrc: string, onBack?: () => void, title?: string, subtitle?: string }) {
  return (
    <div className="flex min-h-[calc(100vh-80px)] w-full bg-white mt-20">
      {/* Nửa trái: Hình ảnh */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-brand-black">
        <img src={imageSrc} alt="Background" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-blue/60 to-transparent"></div>
        {(title || subtitle) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
            <a href="#" className="text-5xl font-bold tracking-tight text-white mb-4 no-underline">
              Thinh<span className="text-brand-silver/70 font-light">Auto</span>
            </a>
            {title && <p className="text-brand-silver text-lg font-light tracking-wide">{title}</p>}
            {subtitle && <p className="text-brand-silver/70 text-sm mt-2 font-light">{subtitle}</p>}
          </div>
        )}
      </div>
      
      {/* Nửa phải: Form */}
      <div className="flex flex-col w-full lg:w-1/2 items-center justify-center p-8 sm:p-12 lg:p-16 xl:p-24 bg-brand-gray/30 relative">
        {onBack && (
          <button 
            onClick={(e) => { e.preventDefault(); onBack(); }}
            className="absolute top-8 left-8 flex items-center gap-1.5 text-sm font-medium text-brand-muted hover:text-brand-black transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Quay lại
          </button>
        )}
        <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-8 sm:p-10">
          {children}
        </div>
      </div>
    </div>
  );
}

function LoginPage({ onNavigate, onBack, onLoginSuccess }: { onNavigate: (p: string) => void, onBack: () => void, onLoginSuccess: () => void }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthLayout 
      imageSrc="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=1200&q=80&auto=format&fit=crop"
      onBack={onBack}
      title="Khẳng Định Đẳng Cấp & Uy Tín"
      subtitle="Trải nghiệm mua sắm và dịch vụ xe hơi hạng sang."
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold tracking-tight text-brand-black">Đăng nhập</h2>
      </div>

      <form 
        onSubmit={(e) => { e.preventDefault(); onLoginSuccess(); }}
        className="flex flex-col gap-5"
      >
        <input type="hidden" name="_token" defaultValue="csrf-token-placeholder" />
        
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-text">Email</label>
          <input 
            type="email" 
            name="email"
            placeholder="Nhập email của bạn"
            required
            className="w-full bg-brand-gray border border-brand-silver rounded-lg px-4 py-3 text-brand-black placeholder:text-brand-muted focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-text">Mật khẩu</label>
          <div className="relative">
            <input 
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Nhập mật khẩu"
              required
              className="w-full bg-brand-gray border border-brand-silver rounded-lg px-4 py-3 pr-10 text-brand-black placeholder:text-brand-muted focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-black transition-colors"
            >
              {showPassword ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mt-1">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input 
              type="checkbox" 
              name="remember"
              className="w-4 h-4 rounded border-brand-silver text-brand-blue focus:ring-brand-blue bg-white"
            />
            <span className="text-sm font-medium text-brand-muted group-hover:text-brand-black transition-colors">
              Ghi nhớ đăng nhập
            </span>
          </label>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); onNavigate('Quên mật khẩu'); }}
            className="text-sm font-medium text-brand-blue hover:text-blue-700 transition-colors"
          >
            Quên mật khẩu?
          </a>
        </div>

        <button 
          type="submit"
          className="w-full bg-brand-blue text-white font-medium text-base px-4 py-3.5 mt-2 rounded-lg hover:bg-blue-900 transition-colors shadow-lg shadow-brand-blue/20"
        >
          Đăng nhập
        </button>
      </form>

      <p className="text-center text-sm font-medium text-brand-muted mt-6">
        Bạn chưa có tài khoản?{' '}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); onNavigate('Đăng ký'); }}
          className="text-brand-blue hover:text-blue-700 transition-colors"
        >
          Đăng ký ngay
        </a>
      </p>
    </AuthLayout>
  );
}

function RegisterPage({ onNavigate, onBack }: { onNavigate: (p: string) => void, onBack: () => void }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState('');

  const has8Chars = password.length >= 8;
  const hasUpperAndLower = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  const CheckIcon = ({ active }: { active: boolean }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={active ? "text-brand-blue" : "text-brand-muted"}>
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );

  return (
    <AuthLayout 
      imageSrc="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1200&q=80&auto=format&fit=crop"
      onBack={onBack}
      title="Bắt đầu hành trình của bạn"
      subtitle="Tạo tài khoản để nhận những đặc quyền dành riêng cho khách hàng Thinh Auto."
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold tracking-tight text-brand-black">Tạo Tài Khoản</h2>
      </div>

      <form 
        onSubmit={(e) => { e.preventDefault(); onNavigate('Đăng nhập'); }}
        className="flex flex-col gap-4"
      >
        <input type="hidden" name="_token" defaultValue="csrf-token-placeholder" />

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-text">Họ và tên</label>
          <input 
            type="text" 
            name="full_name"
            placeholder="Nhập họ và tên"
            required
            className="w-full bg-brand-gray border border-brand-silver rounded-lg px-4 py-3 text-brand-black focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-text">Số điện thoại</label>
          <input 
            type="tel" 
            name="phone"
            placeholder="Nhập số điện thoại"
            required
            className="w-full bg-brand-gray border border-brand-silver rounded-lg px-4 py-3 text-brand-black focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-text">Email</label>
          <input 
            type="email" 
            name="email"
            placeholder="Nhập email của bạn"
            required
            className="w-full bg-brand-gray border border-brand-silver rounded-lg px-4 py-3 text-brand-black focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-text">Mật khẩu</label>
          <div className="relative">
            <input 
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Tạo mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-brand-gray border border-brand-silver rounded-lg px-4 py-3 pr-10 text-brand-black focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-black transition-colors"
            >
              {showPassword ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-text">Xác nhận mật khẩu</label>
          <div className="relative">
            <input 
              type={showConfirmPassword ? "text" : "password"}
              name="password_confirmation"
              placeholder="Nhập lại mật khẩu"
              required
              className="w-full bg-brand-gray border border-brand-silver rounded-lg px-4 py-3 pr-10 text-brand-black focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-black transition-colors"
            >
              {showConfirmPassword ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
              )}
            </button>
          </div>
        </div>

        {/* Checkbox Điều khoản & Dữ liệu */}
        <div className="flex flex-col gap-3.5 mt-2 mb-2">
          <label className="flex items-start gap-3 cursor-pointer group">
            <input 
              type="checkbox" 
              name="terms_agreement" 
              required 
              className="mt-1 w-4 h-4 rounded border-brand-silver text-brand-blue focus:ring-brand-blue bg-white flex-shrink-0"
            />
            <span className="text-sm font-light text-brand-black/80 leading-relaxed group-hover:text-brand-black transition-colors">
              Tôi đã đọc, hiểu và đồng ý với <a href="#" className="text-brand-blue font-medium hover:underline">Điều khoản và Điều kiện</a> của trang thông tin điện tử này khi đăng ký tài khoản.
            </span>
          </label>

          <label className="flex items-start gap-3 cursor-pointer group">
            <input 
              type="checkbox" 
              name="newsletter_agreement" 
              className="mt-1 w-4 h-4 rounded border-brand-silver text-brand-blue focus:ring-brand-blue bg-white flex-shrink-0"
            />
            <span className="text-sm font-light text-brand-black/80 leading-relaxed group-hover:text-brand-black transition-colors">
              Đăng ký nhận thông tin chương trình khuyến mãi, dịch vụ từ Thinh Auto.
            </span>
          </label>

          <label className="flex items-start gap-3 cursor-pointer group">
            <input 
              type="checkbox" 
              name="privacy_agreement" 
              required 
              className="mt-1 w-4 h-4 rounded border-brand-silver text-brand-blue focus:ring-brand-blue bg-white flex-shrink-0"
            />
            <span className="text-sm font-light text-brand-black/80 leading-relaxed group-hover:text-brand-black transition-colors">
              Tôi đồng ý cho phép Thinh Auto xử lý dữ liệu cá nhân của tôi và các thông tin khác do tôi cung cấp cho mục đích và theo phương thức được mô tả chi tiết tại <a href="#" className="text-brand-blue font-medium hover:underline">Chính sách Bảo vệ Dữ liệu cá nhân</a>.
            </span>
          </label>
        </div>

        <button 
          type="submit"
          className="w-full bg-brand-blue text-white font-medium text-base px-4 py-3.5 mt-2 rounded-lg hover:bg-blue-900 transition-colors shadow-lg"
        >
          Đăng ký tài khoản
        </button>
      </form>

      <p className="text-center text-sm font-medium text-brand-muted mt-6">
        Đã có tài khoản?{' '}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); onNavigate('Đăng nhập'); }}
          className="text-brand-blue hover:text-blue-700 transition-colors"
        >
          Đăng nhập
        </a>
      </p>
    </AuthLayout>
  );
}

function ForgotPasswordPage({ onNavigate, onBack }: { onNavigate: (p: string) => void, onBack: () => void }) {
  return (
    <AuthLayout 
      imageSrc="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80&auto=format&fit=crop"
      onBack={onBack}
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold tracking-tight text-brand-black mb-3">Khôi phục mật khẩu</h2>
        <p className="text-sm font-light text-brand-muted leading-relaxed">
          Vui lòng nhập email đã đăng ký. Chúng tôi sẽ gửi mã xác nhận để bạn đặt lại mật khẩu.
        </p>
      </div>

      <form 
        onSubmit={(e) => { e.preventDefault(); onNavigate('Đổi mật khẩu'); }}
        className="flex flex-col gap-5"
      >
        <input type="hidden" name="_token" defaultValue="csrf-token-placeholder" />
        
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-text">Email</label>
          <input 
            type="email" 
            name="email"
            placeholder="Nhập email của bạn"
            required
            className="w-full bg-brand-gray border border-brand-silver rounded-lg px-4 py-3.5 text-brand-black focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
          />
        </div>

        <button 
          type="submit"
          className="w-full bg-brand-blue text-white font-medium text-base px-4 py-3.5 rounded-lg hover:bg-blue-900 transition-colors shadow-lg"
        >
          Tiếp tục
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm font-medium text-brand-muted">
          Bạn đã nhớ ra mật khẩu?{' '}
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); onNavigate('Đăng nhập'); }}
            className="text-brand-blue hover:text-blue-700 transition-colors"
          >
            Đăng nhập
          </a>
        </p>
      </div>
    </AuthLayout>
  );
}

function ResetPasswordPage({ onNavigate, onBack }: { onNavigate: (p: string) => void, onBack: () => void }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <AuthLayout 
      imageSrc="https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=1200&q=80&auto=format&fit=crop"
      onBack={onBack}
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold tracking-tight text-brand-black mb-3">Đặt lại mật khẩu mới</h2>
        <p className="text-sm font-light text-brand-muted leading-relaxed">
          Mã OTP 6 số đã được gửi đến email của bạn. Vui lòng kiểm tra và nhập mã để tiếp tục.
        </p>
      </div>

      <form 
        onSubmit={(e) => { e.preventDefault(); onNavigate('Đăng nhập'); }}
        className="flex flex-col gap-5"
      >
        <input type="hidden" name="_token" defaultValue="csrf-token-placeholder" />
        
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-text">Mã xác nhận (OTP)</label>
          <input 
            type="text" 
            name="verification_code"
            placeholder="Nhập mã 6 chữ số"
            required
            maxLength={6}
            className="w-full bg-brand-gray border border-brand-blue/30 rounded-lg px-4 py-3.5 text-center text-xl font-bold tracking-[0.5em] text-brand-black focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-text">Mật khẩu mới</label>
          <div className="relative">
            <input 
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Nhập mật khẩu mới"
              required
              className="w-full bg-brand-gray border border-brand-silver rounded-lg px-4 py-3.5 pr-10 text-brand-black focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-black transition-colors"
            >
              {showPassword ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-text">Xác nhận mật khẩu mới</label>
          <div className="relative">
            <input 
              type={showConfirmPassword ? "text" : "password"}
              name="password_confirmation"
              placeholder="Nhập lại mật khẩu mới"
              required
              className="w-full bg-brand-gray border border-brand-silver rounded-lg px-4 py-3.5 pr-10 text-brand-black focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-black transition-colors"
            >
              {showConfirmPassword ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
              )}
            </button>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-brand-blue text-white font-medium text-base px-4 py-3.5 mt-2 rounded-lg hover:bg-blue-900 transition-colors shadow-lg"
        >
          Xác nhận
        </button>
      </form>
    </AuthLayout>
  );
}

function TestDrivePage({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <div className="relative w-full min-h-[calc(100vh-80px)] mt-20 flex items-center py-20 px-4 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img 
          src="https://images.unsplash.com/photo-1469285994282-454ceb49e63c?w=2000&q=80&auto=format&fit=crop" 
          alt="Sports car coastal drive POV" 
          className="w-full h-full object-cover grayscale-[20%]"
        />
        <div className="absolute inset-0 bg-brand-black/70 backdrop-blur-[2px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Cột trái: Cảm xúc & Cảm hứng */}
        <div className="flex flex-col text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.15] tracking-tight">
            Khơi Dậy Đam Mê.<br/>Trải Nghiệm Sự Khác Biệt.
          </h1>
          <p className="text-brand-silver text-lg font-light leading-relaxed mb-10 max-w-lg">
            Cảm nhận sức mạnh động cơ và nội thất đẳng cấp của các dòng xe Thinh Auto. Vui lòng để lại thông tin, chuyên viên của chúng tôi sẽ chuẩn bị sẵn sàng chiếc xe dành riêng cho bạn.
          </p>

          <ul className="flex flex-col gap-5">
            {[
              'Tư vấn chuyên sâu 1-kèm-1.',
              'Lái thử tận nhà hoặc tại Showroom.',
              'Phục vụ đồ uống VIP miễn phí.'
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-4 text-brand-silver">
                <div className="w-6 h-6 rounded-full bg-brand-blue/20 flex items-center justify-center flex-shrink-0 text-brand-blue">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <span className="text-base font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cột phải: Form Đăng ký lái thử */}
        <div className="bg-[#1a1a1c]/80 backdrop-blur-xl border border-brand-silver/20 rounded-2xl p-8 md:p-10 shadow-2xl">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-8">
            Thông tin đăng ký
          </h2>

          <form 
            onSubmit={(e) => { e.preventDefault(); onNavigate('Trang chủ'); alert('Đăng ký thành công!'); }}
            className="flex flex-col gap-5"
          >
            <input type="hidden" name="_token" defaultValue="csrf-token-placeholder" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-brand-silver">Họ và tên</label>
                <input 
                  type="text" 
                  name="full_name"
                  placeholder="Nhập họ và tên"
                  required
                  className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3.5 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-brand-silver">Số điện thoại</label>
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Nhập số điện thoại"
                  required
                  className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3.5 text-white placeholder:text-brand-silver/30 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-brand-silver">Dòng xe muốn lái thử</label>
                <div className="relative">
                  <select 
                    name="car_model" 
                    required 
                    className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all appearance-none [&>option]:text-brand-black"
                  >
                    <option value="">-- Chọn dòng xe --</option>
                    <option value="Mercedes S-Class">Mercedes S-Class</option>
                    <option value="Mercedes C-Class">Mercedes C-Class</option>
                    <option value="BMW X5">BMW X5</option>
                    <option value="Ford Ranger Raptor">Ford Ranger Raptor</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-silver">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-brand-silver">Ngày lái thử</label>
                <input 
                  type="date" 
                  name="test_date"
                  required
                  className="w-full bg-white/5 border border-brand-silver/30 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all [color-scheme:dark]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 mt-2">
              <label className="text-sm font-medium text-brand-silver">Hình thức lái thử</label>
              <div className="flex flex-col sm:flex-row gap-6">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="location_type" 
                    value="Tại Showroom" 
                    defaultChecked 
                    className="w-4 h-4 border-brand-silver text-brand-blue focus:ring-brand-blue bg-transparent accent-brand-blue"
                  />
                  <span className="text-sm text-brand-silver group-hover:text-white transition-colors">Tại Showroom</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="location_type" 
                    value="Lái thử tận nhà" 
                    className="w-4 h-4 border-brand-silver text-brand-blue focus:ring-brand-blue bg-transparent accent-brand-blue"
                  />
                  <span className="text-sm text-brand-silver group-hover:text-white transition-colors">Lái thử tận nhà</span>
                </label>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-brand-blue text-white font-medium text-base px-4 py-4 mt-4 rounded-lg hover:bg-blue-900 transition-colors shadow-lg shadow-brand-blue/20"
            >
              Xác Nhận Đăng Ký
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function NewsPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const ALL_NEWS = [
    {
      id: 1,
      title: "Đánh giá chi tiết Mercedes-Benz S-Class 2026: Đỉnh cao công nghệ và sự sang trọng",
      desc: "Khám phá những công nghệ đột phá trên mẫu sedan hạng sang cỡ lớn của Mercedes-Benz. Sự kết hợp hoàn hảo giữa hiệu suất, tiện nghi và trí tuệ nhân tạo.",
      date: "20 Tháng 10, 2026",
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&q=80",
      category: "Đánh giá xe",
      isFeatured: true
    },
    {
      id: 2,
      title: "Chương trình ưu đãi bảo dưỡng mùa mưa lên đến 50%",
      desc: "Chăm sóc xế yêu của bạn trong mùa mưa với các gói bảo dưỡng toàn diện, giảm 50% chi phí thay dầu và kiểm tra hệ thống phanh.",
      date: "02 Tháng 10, 2026",
      image: "https://images.unsplash.com/photo-1632823462943-26f0bcf67ef1?w=800&q=80",
      category: "Khuyến mãi",
      isFeatured: false
    },
    {
      id: 3,
      title: "Hành trình trải nghiệm các dòng xe SUV đẳng cấp tại Đà Lạt",
      desc: "Tham gia cùng Thinh Auto trong chuyến đi dã ngoại cuối tuần, chinh phục các cung đường đèo dốc với các dòng SUV mạnh mẽ.",
      date: "28 Tháng 9, 2026",
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80",
      category: "Sự kiện",
      isFeatured: false
    },
    {
      id: 4,
      title: "5 lưu ý quan trọng khi chọn mua xe hơi hạng sang lần đầu",
      desc: "Những kinh nghiệm xương máu giúp bạn lựa chọn chiếc xe phù hợp nhất với phong cách sống và nhu cầu tài chính.",
      date: "15 Tháng 9, 2026",
      image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
      category: "Thị trường",
      isFeatured: false
    },
    {
      id: 5,
      title: "Sự kiện ra mắt Ford Ranger Raptor phiên bản đặc biệt",
      desc: "Sự kiện ra mắt siêu bán tải được mong chờ nhất năm với thiết kế đậm chất off-road và khối động cơ cải tiến mạnh mẽ.",
      date: "10 Tháng 9, 2026",
      image: "https://images.unsplash.com/photo-1559404281-22920235316e?w=800&q=80",
      category: "Sự kiện",
      isFeatured: false
    },
    {
      id: 6,
      title: "Cách chăm sóc nội thất da cao cấp để luôn như mới",
      desc: "Bí quyết giữ gìn khoang nội thất luôn sang trọng, thơm mới bằng các dung dịch vệ sinh chuyên dụng do kỹ thuật viên Thinh Auto chia sẻ.",
      date: "05 Tháng 9, 2026",
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
      category: "Kiến thức",
      isFeatured: false
    },
    {
      id: 7,
      title: "Bảng giá lăn bánh chi tiết các dòng xe BMW tháng 9/2026",
      desc: "Cập nhật mới nhất giá niêm yết và chi phí lăn bánh tạm tính cho các mẫu xe Sedan và SUV của thương hiệu BMW.",
      date: "01 Tháng 9, 2026",
      image: "https://images.unsplash.com/photo-1556800531-15b9c1d1d8df?w=800&q=80",
      category: "Khuyến mãi",
      isFeatured: false
    }
  ];

  const [activeTab, setActiveTab] = useState('Tất cả');
  const categories = ['Tất cả', 'Khuyến mãi', 'Sự kiện', 'Đánh giá xe', 'Kiến thức'];

  const filteredNews = activeTab === 'Tất cả' 
    ? ALL_NEWS.filter(n => !n.isFeatured) 
    : ALL_NEWS.filter(n => n.category === activeTab);

  const featuredPost = ALL_NEWS.find(n => n.isFeatured);

  return (
    <div className="w-full">
      {/* Hero Banner Tin tức */}
      <section className="news-hero relative w-full h-[35vh] min-h-[350px] flex flex-col justify-center items-center bg-brand-black overflow-hidden mt-20">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=2000&q=80&auto=format&fit=crop"
            alt="News background"
            className="w-full h-full object-cover opacity-40 grayscale-[30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent" />
        </div>
        <div className="relative z-10 text-center px-6 mt-10">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4">
            Tin Tức & Sự Kiện
          </h1>
          <p className="text-sm md:text-lg text-brand-silver/80 font-light mb-6">
            Cập nhật những thông tin mới nhất về thị trường ô tô và ưu đãi độc quyền.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-brand-silver/70 font-light">
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('Trang chủ'); }} className="hover:text-white transition-colors">Trang chủ</a>
            <span>/</span>
            <span className="text-white font-medium">Tin tức</span>
          </div>
        </div>
      </section>

      {/* Featured News (Tin nổi bật) */}
      {featuredPost && activeTab === 'Tất cả' && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row bg-brand-gray rounded-2xl overflow-hidden shadow-lg border border-brand-silver/50 hover:shadow-2xl transition-shadow duration-500 group cursor-pointer">
              <div className="w-full lg:w-3/5 aspect-video lg:aspect-auto relative overflow-hidden">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-6 left-6 bg-brand-blue text-white px-4 py-1.5 rounded-full text-xs font-semibold shadow-md">
                  Tin nổi bật
                </div>
              </div>
              <div className="w-full lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center bg-white">
                <div className="flex items-center gap-2 text-sm text-brand-muted mb-4">
                  <span className="text-brand-blue font-medium">{featuredPost.category}</span>
                  <span className="w-1 h-1 rounded-full bg-brand-silver"></span>
                  <span>{featuredPost.date}</span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-brand-black mb-4 group-hover:text-brand-blue transition-colors leading-snug">
                  {featuredPost.title}
                </h2>
                <p className="text-brand-muted font-light leading-relaxed mb-8">
                  {featuredPost.desc}
                </p>
                <div className="mt-auto">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-black group-hover:text-brand-blue transition-colors">
                    Đọc toàn bộ bài viết
                    <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Grid Tin Tức */}
      <section className={`bg-white ${activeTab !== 'Tất cả' ? 'py-16' : 'pb-24 pt-8'}`}>
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Bộ lọc danh mục */}
          <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-brand-silver/50 pb-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  activeTab === category 
                    ? 'bg-brand-black text-white shadow-md' 
                    : 'bg-brand-gray text-brand-text hover:bg-brand-silver/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((item, idx) => (
              <div key={idx} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-silver/50 flex flex-col cursor-pointer">
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-brand-black">
                    {item.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-sm text-brand-muted mb-3 flex items-center gap-1.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    {item.date}
                  </span>
                  <h3 className="text-lg font-bold text-brand-black mb-4 group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-muted font-light mb-6 line-clamp-3">
                    {item.desc}
                  </p>
                  <div className="mt-auto">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-brand-black group-hover:text-brand-blue transition-colors">
                      Đọc tiếp
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Trạng thái trống (nếu không có bài viết) */}
          {filteredNews.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand-silver">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <p className="text-brand-muted font-light">Không có bài viết nào trong danh mục <span className="font-medium text-brand-black">"{activeTab}"</span>.</p>
              <button
                onClick={() => setActiveTab('Tất cả')}
                className="mt-2 px-5 py-2.5 rounded-full bg-brand-blue text-white text-sm font-medium hover:bg-blue-900 transition-colors"
              >
                Xem tất cả tin tức
              </button>
            </div>
          )}

          {/* Phân trang */}
          {filteredNews.length > 0 && (
            <div className="flex items-center justify-center gap-2 mt-16">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-brand-silver text-brand-text hover:bg-brand-gray transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-brand-black text-white font-medium shadow-md">1</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-brand-silver text-brand-text hover:bg-brand-gray transition-colors">2</button>
              <span className="w-10 h-10 flex items-center justify-center text-brand-muted">...</span>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-brand-silver text-brand-text hover:bg-brand-gray transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}


// Comparison Modal
function ComparisonModal({ compareList, onClose, onRemove }: { compareList: typeof VEHICLES, onClose: () => void, onRemove: (c: typeof VEHICLES[0]) => void }) {
  if (compareList.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-brand-black/90 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-[1000px] bg-white rounded-3xl shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[90vh] md:max-h-[85vh]">
        
        {/* Header */}
        <div className="p-6 md:p-8 border-b border-brand-silver/50 flex items-center justify-between bg-brand-gray/50">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-brand-black">So sánh dòng xe</h2>
            <p className="text-sm text-brand-muted mt-1">Đã chọn {compareList.length}/3 xe để so sánh</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center text-brand-muted hover:text-white hover:bg-brand-black transition-colors rounded-full shadow-sm bg-white border border-brand-silver">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar flex-1 bg-white">
          <div className="flex gap-4 md:gap-8 overflow-x-auto pb-6 items-start">
            
            {/* Cột Tiêu đề thuộc tính */}
            <div className="w-28 md:w-32 flex-shrink-0 flex flex-col font-medium text-brand-muted text-sm pt-[220px] gap-2">
              <div className="h-14 flex items-center border-b border-brand-silver/30">Giá niêm yết</div>
              <div className="h-14 flex items-center border-b border-brand-silver/30">Kiểu dáng</div>
              <div className="h-14 flex items-center border-b border-brand-silver/30">Động cơ</div>
              <div className="h-14 flex items-center border-b border-brand-silver/30">Hộp số</div>
              <div className="h-14 flex items-center border-b border-brand-silver/30">Số chỗ ngồi</div>
            </div>

            {/* Các cột Xe */}
            {compareList.map(car => (
              <div key={car.id} className="w-56 md:w-64 flex-shrink-0 flex flex-col gap-2 relative group">
                {/* Nút Xoá Xe */}
                <button 
                  onClick={() => onRemove(car)}
                  className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur text-red-500 flex items-center justify-center shadow hover:bg-red-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                  title="Xoá khỏi danh sách"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
                
                <div className="h-[220px] flex flex-col items-center text-center">
                  <div className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-3 bg-brand-gray border border-brand-silver/50 relative shadow-sm group-hover:shadow-md transition-shadow">
                    <img src={car.image} alt={car.name} className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <h3 className="font-bold text-brand-black text-xl leading-tight line-clamp-2 px-2">{car.name}</h3>
                </div>
                
                <div className="h-14 flex items-center justify-center text-center font-bold text-brand-blue text-lg border-b border-brand-silver/30 bg-brand-gray/20 rounded-lg">{car.price}</div>
                <div className="h-14 flex items-center justify-center text-center text-brand-black font-medium border-b border-brand-silver/30">{car.category}</div>
                <div className="h-14 flex items-center justify-center text-center text-brand-black font-medium border-b border-brand-silver/30">2.0L Turbo</div>
                <div className="h-14 flex items-center justify-center text-center text-brand-black font-medium border-b border-brand-silver/30">Tự động 9 cấp</div>
                <div className="h-14 flex items-center justify-center text-center text-brand-black font-medium border-b border-brand-silver/30">5 chỗ</div>
                
                <button className="mt-4 w-full py-3 bg-brand-black text-white text-sm font-medium rounded-xl hover:bg-brand-blue transition-colors shadow-lg">
                  Nhận báo giá
                </button>
              </div>
            ))}
            
            {/* Cột trống (nếu chưa đủ 3 xe) */}
            {Array.from({ length: 3 - compareList.length }).map((_, i) => (
              <div key={`empty-${i}`} className="w-56 md:w-64 flex-shrink-0 flex flex-col gap-2">
                <div className="h-[220px] flex flex-col items-center justify-center border-2 border-dashed border-brand-silver rounded-xl bg-brand-gray/30 hover:bg-brand-gray/50 hover:border-brand-blue transition-colors cursor-pointer" onClick={onClose}>
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-brand-blue shadow-sm mb-3">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                  </div>
                  <span className="text-brand-blue text-sm font-semibold">Thêm xe để so sánh</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
function CarDetailPage({ car, onNavigate, onBack }: { car: typeof VEHICLES[0], onNavigate: (p: string) => void, onBack: () => void }) {
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [months, setMonths] = useState(36);
  
  const parsePrice = (priceStr: string) => {
    const numericStr = priceStr.replace(/\D/g, '');
    return parseInt(numericStr, 10) || 0;
  };
  
  const carPrice = parsePrice(car.price);
  const loanAmount = carPrice * (1 - downPaymentPct / 100);
  const monthlyInterestRate = 0.08 / 12; // Giả sử 8%/năm
  const emi = loanAmount > 0 ? (loanAmount * monthlyInterestRate) / (1 - Math.pow(1 + monthlyInterestRate, -months)) : 0;

  return (
    <div className="w-full bg-white animate-fade-in pb-24 md:pb-0">
      {/* 1. Hero Gallery + 360 View */}
      <section className="relative w-full h-[60vh] min-h-[500px] mt-20 bg-brand-black group">
        {/* Nút Quay Lại Cố Định Ở Màn Hình Chi Tiết */}
        <button 
          onClick={(e) => { e.preventDefault(); onBack(); }}
          className="absolute top-8 left-6 md:left-10 z-30 flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors bg-black/20 hover:bg-black/40 px-4 py-2 rounded-full backdrop-blur-md border border-white/10"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Quay lại
        </button>

        <div className="absolute inset-0 parallax-bg" style={{ backgroundImage: `url(${car.image})` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent"></div>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 z-20">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-block px-3 py-1 bg-brand-blue text-white text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
                {car.category}
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-none mb-2">{car.name}</h1>
              <p className="text-2xl text-brand-silver font-medium">{car.price}</p>
            </div>
            {/* Desktop CTA */}
            <div className="hidden md:flex gap-4">
              <button onClick={() => onNavigate('Đăng ký lái thử')} className="bg-white text-brand-black px-8 py-3.5 rounded-full font-semibold hover:bg-brand-gray transition-colors">Đăng ký lái thử</button>
              <button className="bg-brand-blue text-white px-8 py-3.5 rounded-full font-semibold hover:bg-blue-900 transition-colors">Nhận báo giá</button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Specs Highlight */}
      <section className="py-16 bg-brand-gray/30 border-b border-brand-silver/50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-2 border-l-2 border-brand-blue pl-4">
            <span className="text-sm text-brand-muted uppercase tracking-wider">Động cơ</span>
            <span className="text-xl font-bold text-brand-black">2.0L Turbo</span>
          </div>
          <div className="flex flex-col gap-2 border-l-2 border-brand-blue pl-4">
            <span className="text-sm text-brand-muted uppercase tracking-wider">Công suất</span>
            <span className="text-xl font-bold text-brand-black">258 Mã lực</span>
          </div>
          <div className="flex flex-col gap-2 border-l-2 border-brand-blue pl-4">
            <span className="text-sm text-brand-muted uppercase tracking-wider">Tăng tốc 0-100</span>
            <span className="text-xl font-bold text-brand-black">5.9s</span>
          </div>
          <div className="flex flex-col gap-2 border-l-2 border-brand-blue pl-4">
            <span className="text-sm text-brand-muted uppercase tracking-wider">Tiêu hao</span>
            <span className="text-xl font-bold text-brand-black">6.5 L/100km</span>
          </div>
        </div>
      </section>

      {/* 2.5 Detailed Specs with Tabs */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-black mb-4">Thông số kỹ thuật chi tiết</h2>
            <p className="text-brand-muted">Khám phá sức mạnh và công nghệ được trang bị trên {car.name}</p>
          </div>
          
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            <button className="px-6 py-2.5 rounded-full bg-brand-black text-white text-sm font-medium shadow-md">Tổng quan</button>
            <button className="px-6 py-2.5 rounded-full bg-brand-gray text-brand-text hover:bg-brand-silver/50 text-sm font-medium transition-colors">Ngoại thất</button>
            <button className="px-6 py-2.5 rounded-full bg-brand-gray text-brand-text hover:bg-brand-silver/50 text-sm font-medium transition-colors">Nội thất</button>
            <button className="px-6 py-2.5 rounded-full bg-brand-gray text-brand-text hover:bg-brand-silver/50 text-sm font-medium transition-colors">An toàn</button>
          </div>

          <div className="rounded-2xl border border-brand-silver/50 overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <tbody>
                <tr className="bg-brand-gray/30 border-b border-brand-silver/50">
                  <td className="py-4 px-6 font-medium text-brand-black w-1/2 md:w-1/3">Kích thước D x R x C (mm)</td>
                  <td className="py-4 px-6 text-brand-muted">5,289 x 1,921 x 1,502</td>
                </tr>
                <tr className="bg-white border-b border-brand-silver/50">
                  <td className="py-4 px-6 font-medium text-brand-black">Chiều dài cơ sở (mm)</td>
                  <td className="py-4 px-6 text-brand-muted">3,216</td>
                </tr>
                <tr className="bg-brand-gray/30 border-b border-brand-silver/50">
                  <td className="py-4 px-6 font-medium text-brand-black">Loại động cơ</td>
                  <td className="py-4 px-6 text-brand-muted">I6, 3.0L Turbo kết hợp Mild-Hybrid</td>
                </tr>
                <tr className="bg-white border-b border-brand-silver/50">
                  <td className="py-4 px-6 font-medium text-brand-black">Mô-men xoắn cực đại (Nm)</td>
                  <td className="py-4 px-6 text-brand-muted">500 Nm @ 1600 - 4500 rpm</td>
                </tr>
                <tr className="bg-brand-gray/30 border-b border-brand-silver/50">
                  <td className="py-4 px-6 font-medium text-brand-black">Dẫn động</td>
                  <td className="py-4 px-6 text-brand-muted">Cầu sau (RWD)</td>
                </tr>
                <tr className="bg-white">
                  <td className="py-4 px-6 font-medium text-brand-black">Dung tích bình nhiên liệu (L)</td>
                  <td className="py-4 px-6 text-brand-muted">76</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. EMI Calculator */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2">
            <span className="text-brand-blue font-semibold tracking-widest text-sm uppercase mb-3 block">Hỗ trợ tài chính</span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-black mb-6 tracking-tight">Tính toán trả góp (EMI)</h2>
            <p className="text-brand-muted leading-relaxed font-light mb-8">
              Thinh Auto hợp tác với các ngân hàng hàng đầu để mang đến giải pháp tài chính linh hoạt. Lãi suất ưu đãi từ 8%/năm. Hãy tùy chỉnh thông số để dự trù khoản trả hàng tháng.
            </p>
            
            <div className="flex flex-col gap-8 bg-brand-gray p-8 rounded-2xl border border-brand-silver/50">
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <label className="font-medium text-brand-black">Trả trước ({downPaymentPct}%)</label>
                  <span className="text-brand-blue font-bold">{(carPrice * downPaymentPct / 100).toLocaleString('vi-VN')} đ</span>
                </div>
                <input type="range" min="10" max="80" step="10" value={downPaymentPct} onChange={(e) => setDownPaymentPct(Number(e.target.value))} className="w-full accent-brand-blue" />
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <label className="font-medium text-brand-black">Kỳ hạn vay</label>
                  <span className="text-brand-blue font-bold">{months} Tháng</span>
                </div>
                <input type="range" min="12" max="84" step="12" value={months} onChange={(e) => setMonths(Number(e.target.value))} className="w-full accent-brand-blue" />
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="bg-[#1a1a1c] rounded-3xl p-10 shadow-2xl text-center flex flex-col justify-center border border-white/10">
              <h3 className="text-brand-silver text-lg font-light mb-4">Trả góp dự tính mỗi tháng</h3>
              <div className="text-5xl md:text-6xl font-bold text-brand-blue mb-4 tracking-tighter">
                {Math.round(emi).toLocaleString('vi-VN')} <span className="text-2xl text-brand-silver/60">đ</span>
              </div>
              <div className="h-px w-full bg-white/10 my-6"></div>
              <div className="flex justify-between text-brand-silver/80 text-sm mb-2">
                <span>Giá xe:</span>
                <span className="font-medium text-white">{carPrice.toLocaleString('vi-VN')} đ</span>
              </div>
              <div className="flex justify-between text-brand-silver/80 text-sm mb-2">
                <span>Số tiền vay:</span>
                <span className="font-medium text-white">{loanAmount.toLocaleString('vi-VN')} đ</span>
              </div>
              <div className="flex justify-between text-brand-silver/80 text-sm">
                <span>Lãi suất tham khảo:</span>
                <span className="font-medium text-white">8% / năm</span>
              </div>
              <button className="w-full mt-8 bg-brand-blue text-white py-4 rounded-xl font-medium hover:bg-blue-900 transition-colors shadow-lg shadow-brand-blue/20">
                Nhận tư vấn vay mua xe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-brand-silver/50 p-4 px-6 z-40 flex items-center gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] animate-slide-up">
        <button className="flex-1 py-3.5 border-2 border-brand-black text-brand-black rounded-xl font-bold text-sm">Báo giá</button>
        <button onClick={() => onNavigate('Đăng ký lái thử')} className="flex-1 py-3.5 bg-brand-blue text-white rounded-xl font-bold text-sm shadow-md">Lái thử</button>
      </div>
    </div>
  );
}
export default function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [historyStack, setHistoryStack] = useState<string[]>(['Trang chủ']);
  const [compareList, setCompareList] = useState<typeof VEHICLES>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [activeCarId, setActiveCarId] = useState<number | null>(null);

  const currentPage = historyStack[historyStack.length - 1];

  const handleNavigate = (page: string, carId?: number) => {
    if (carId) setActiveCarId(carId);
    setHistoryStack(prev => [...prev, page]);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setHistoryStack(prev => prev.length > 1 ? prev.slice(0, -1) : prev);
    window.scrollTo(0, 0);
  };

  const handleToggleCompare = (car: typeof VEHICLES[0]) => {
    setCompareList(prev => {
      const exists = prev.find(c => c.id === car.id);
      if (exists) return prev.filter(c => c.id !== car.id);
      if (prev.length < 3) return [...prev, car];
      alert('Chỉ có thể so sánh tối đa 3 xe!');
      return prev;
    });
  };

  const activeCar = VEHICLES.find(c => c.id === activeCarId) || VEHICLES[0];

  return (
    <div className="w-full min-h-screen relative flex flex-col">
      <Header 
        isAuth={isAuth} 
        onLogout={() => setIsAuth(false)} 
        onOpenLoginModal={() => handleNavigate('Đăng nhập')}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />
      
      <main className="flex-1 animate-fade-in">
        {currentPage === 'Trang chủ' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'Giới thiệu' && <AboutPage />}
        {currentPage === 'Dòng xe' && <CarsIndexPage onNavigate={handleNavigate} compareList={compareList} onToggleCompare={handleToggleCompare} />}
        {currentPage === 'Chi tiết xe' && <CarDetailPage car={activeCar} onNavigate={handleNavigate} onBack={handleBack} />}
                {currentPage === 'Dịch vụ' && <ServicesPage />}
        {currentPage === 'Liên hệ' && <ContactPage />}
        {currentPage === 'Đăng ký lái thử' && <TestDrivePage onNavigate={handleNavigate} />}
        {currentPage === 'Tin tức' && <NewsPage onNavigate={handleNavigate} />}
        
        {currentPage === 'Đăng nhập' && <LoginPage onNavigate={handleNavigate} onBack={() => handleNavigate('Trang chủ')} onLoginSuccess={() => { setIsAuth(true); handleNavigate('Trang chủ'); }} />}
        {currentPage === 'Đăng ký' && <RegisterPage onNavigate={handleNavigate} onBack={handleBack} />}
        {currentPage === 'Quên mật khẩu' && <ForgotPasswordPage onNavigate={handleNavigate} onBack={handleBack} />}
        {currentPage === 'Đổi mật khẩu' && <ResetPasswordPage onNavigate={handleNavigate} onBack={handleBack} />}
      </main>
      
      <Footer onNavigate={handleNavigate} />
      <BackToTop />
      {showCompareModal && <ComparisonModal compareList={compareList} onClose={() => setShowCompareModal(false)} onRemove={handleToggleCompare} />}
      
      {/* Floating Compare Button */}
      {compareList.length > 0 && currentPage === 'Dòng xe' && !showCompareModal && (
        <button onClick={() => setShowCompareModal(true)} className="fixed bottom-24 right-8 z-40 bg-brand-black text-white px-6 py-3.5 rounded-full font-bold shadow-2xl hover:bg-gray-800 transition-transform hover:-translate-y-1 animate-slide-up flex items-center gap-2">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
          So sánh ({compareList.length})
        </button>
      )}
    </div>
  );
}
