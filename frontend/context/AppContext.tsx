'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  ViewType,
  UserProfile,
  CartItem,
  ActiveOrder,
  ToastState
} from '../types';
import {
  USER_DATA,
  INITIAL_CART_DATA,
  ACTIVE_ORDER_DATA,
  SUGGESTED_ITEM_DATA
} from '../data/mockData';

interface AppContextType {
  currentView: ViewType;
  activeRestaurantId: string;
  cart: CartItem[];
  user: UserProfile;
  activeOrder: ActiveOrder;
  driverTip: number;
  selectedPayment: string;
  appliedVouchers: { freeship: number; food: number; coins: number };
  useCoins: boolean;
  searchKeyword: string;
  activeOrderTab: number;
  ratingStars: number;
  isOptionsModalOpen: boolean;
  isReviewModalOpen: boolean;
  isFigmaDrawerOpen: boolean;
  selectedDishForOptions: string | null;
  toast: ToastState;
  flashSaleTimer: string;
  navigate: (view: ViewType, params?: { restaurantId?: string; keyword?: string; tabIndex?: number }) => void;
  showToast: (message: string, icon?: string) => void;
  hideToast: () => void;
  quickAddToCart: (name: string, price: number, image: string, note?: string) => void;
  updateCartQty: (index: number, delta: number) => void;
  removeCartItem: (index: number) => void;
  addUpsellItem: () => void;
  openOptionsModal: (dishId?: string) => void;
  closeOptionsModal: () => void;
  confirmAddWithOptions: (dishName: string, price: number, image: string, note: string) => void;
  openReviewModal: () => void;
  closeReviewModal: () => void;
  submitReview: (stars: number, comment?: string) => void;
  setDriverTip: (amount: number) => void;
  setPayment: (method: string) => void;
  toggleCoins: (checked: boolean) => void;
  handlePlaceOrder: () => void;
  saveUserProfile: (name: string, email: string, phone?: string) => void;
  handleCategoryClick: (catId: string) => void;
  toggleFigmaDrawer: () => void;
  setActiveOrderTab: (tab: number) => void;
  setRatingStars: (stars: number) => void;
  setSearchKeyword: (kw: string) => void;
  formatVND: (num: number) => string;
  triggerConfetti: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [activeRestaurantId, setActiveRestaurantId] = useState<string>('rest_1');
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART_DATA);
  const [user, setUser] = useState<UserProfile>(USER_DATA);
  const [activeOrder] = useState<ActiveOrder>(ACTIVE_ORDER_DATA);
  const [driverTip, setDriverTipState] = useState<number>(5000);
  const [selectedPayment, setSelectedPaymentState] = useState<string>('momo');
  const [appliedVouchers, setAppliedVouchers] = useState({
    freeship: 15000,
    food: 20000,
    coins: 2000
  });
  const [useCoins, setUseCoinsState] = useState<boolean>(true);
  const [searchKeyword, setSearchKeyword] = useState<string>('Cơm tấm');
  const [activeOrderTab, setActiveOrderTab] = useState<number>(0);
  const [ratingStars, setRatingStars] = useState<number>(5);

  const [isOptionsModalOpen, setIsOptionsModalOpen] = useState<boolean>(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState<boolean>(false);
  const [isFigmaDrawerOpen, setIsFigmaDrawerOpen] = useState<boolean>(false);
  const [selectedDishForOptions, setSelectedDishForOptions] = useState<string | null>(null);

  const [toast, setToast] = useState<ToastState>({
    message: '',
    icon: '✓',
    visible: false
  });

  const [flashSaleTimer, setFlashSaleTimer] = useState<string>('01 : 15 : 42');

  // Flash Sale countdown timer
  useEffect(() => {
    let secondsLeft = 1 * 3600 + 15 * 60 + 42;
    const interval = setInterval(() => {
      secondsLeft--;
      if (secondsLeft < 0) secondsLeft = 7200;
      const h = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
      const m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
      const s = String(secondsLeft % 60).padStart(2, '0');
      setFlashSaleTimer(`⏱️ ${h} : ${m} : ${s}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatVND = (num: number): string => {
    return new Intl.NumberFormat('vi-VN').format(num) + 'đ';
  };

  const showToast = (message: string, icon = '✓') => {
    setToast({ message, icon, visible: true });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3200);
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, visible: false }));
  };

  const navigate = (
    view: ViewType,
    params?: { restaurantId?: string; keyword?: string; tabIndex?: number }
  ) => {
    if (params?.restaurantId) {
      setActiveRestaurantId(params.restaurantId);
    }
    if (params?.keyword) {
      setSearchKeyword(params.keyword);
    }
    if (params?.tabIndex !== undefined) {
      setActiveOrderTab(params.tabIndex);
    }
    setCurrentView(view);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const quickAddToCart = (name: string, price: number, image: string, note = 'Đầy đủ gia vị, thơm ngon') => {
    setCart(prev => {
      const idx = prev.findIndex(item => item.name === name);
      if (idx !== -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      } else {
        return [
          ...prev,
          {
            id: `item_${Date.now()}`,
            name,
            note,
            price,
            quantity: 1,
            image
          }
        ];
      }
    });
    showToast(`Đã thêm "${name}" vào giỏ hàng!`);
  };

  const updateCartQty = (index: number, delta: number) => {
    setCart(prev => {
      const next = [...prev];
      if (!next[index]) return prev;
      next[index] = { ...next[index], quantity: next[index].quantity + delta };
      if (next[index].quantity <= 0) {
        next.splice(index, 1);
        showToast('Đã xóa món khỏi giỏ hàng');
      }
      return next;
    });
  };

  const removeCartItem = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
    showToast('Đã xóa món khỏi giỏ hàng');
  };

  const addUpsellItem = () => {
    setCart(prev => [
      ...prev,
      {
        id: 'm4',
        name: SUGGESTED_ITEM_DATA.name,
        note: 'Đậm vị tắc, mật ong ngọt thanh',
        price: SUGGESTED_ITEM_DATA.price,
        quantity: 1,
        image: SUGGESTED_ITEM_DATA.image
      }
    ]);
    showToast('Đã thêm Trà Tắc Mật Ong vào giỏ!');
  };

  const openOptionsModal = (dishId = 'm3') => {
    setSelectedDishForOptions(dishId);
    setIsOptionsModalOpen(true);
  };

  const closeOptionsModal = () => {
    setIsOptionsModalOpen(false);
  };

  const confirmAddWithOptions = (
    dishName: string,
    price: number,
    image: string,
    note: string
  ) => {
    setCart(prev => [
      ...prev,
      {
        id: `opt_${Date.now()}`,
        name: dishName,
        note,
        price,
        quantity: 1,
        image
      }
    ]);
    setIsOptionsModalOpen(false);
    showToast(`Đã thêm ${dishName} vào giỏ!`);
  };

  const openReviewModal = () => {
    setIsReviewModalOpen(true);
  };

  const closeReviewModal = () => {
    setIsReviewModalOpen(false);
  };

  const submitReview = (stars: number) => {
    setRatingStars(stars);
    setUser(prev => ({
      ...prev,
      rewardPoints: prev.rewardPoints + 200
    }));
    setIsReviewModalOpen(false);
    showToast('Đánh giá thành công! 🎉 Bạn được cộng +200 Xu vào Ví FoodPay!');
    triggerConfetti();
    navigate('orders', { tabIndex: 3 });
  };

  const setDriverTip = (amount: number) => {
    setDriverTipState(amount);
    showToast(`Đã chọn tiền Tip: +${formatVND(amount)}`);
  };

  const setPayment = (method: string) => {
    setSelectedPaymentState(method);
    const label =
      method === 'momo'
        ? 'Ví MoMo'
        : method === 'cash'
        ? 'Tiền mặt'
        : method === 'viettel'
        ? 'Viettel Money'
        : 'Thẻ Visa';
    showToast(`Phương thức: ${label}`);
  };

  const toggleCoins = (checked: boolean) => {
    setUseCoinsState(checked);
    setAppliedVouchers(prev => ({
      ...prev,
      coins: checked ? 2000 : 0
    }));
  };

  const handlePlaceOrder = () => {
    showToast('Đặt đơn thành công! Đang chuyển đến bản đồ GPS theo dõi shipper...', '🎉');
    triggerConfetti();
    setTimeout(() => {
      navigate('tracking');
    }, 1000);
  };

  const saveUserProfile = (name: string, email: string, phone?: string) => {
    setUser(prev => ({
      ...prev,
      name: name || prev.name,
      email: email || prev.email,
      phone: phone || prev.phone
    }));
    showToast('Đã lưu thông tin hồ sơ thành công!');
  };

  const handleCategoryClick = (catId: string) => {
    if (catId === 'freeship' || catId === 'voucher') {
      navigate('vouchers');
    } else if (catId === 'com_tam' || catId === 'quan_gan') {
      navigate('merchant');
    } else {
      navigate('search', { keyword: catId });
    }
  };

  const toggleFigmaDrawer = () => {
    setIsFigmaDrawerOpen(prev => !prev);
  };

  const triggerConfetti = () => {
    if (typeof document === 'undefined') return;
    const colors = ['#EE4D2D', '#10B981', '#F59E0B', '#3B82F6', '#EC4899'];
    for (let i = 0; i < 45; i++) {
      const p = document.createElement('div');
      p.style.position = 'fixed';
      p.style.left = `${50 + (Math.random() - 0.5) * 60}%`;
      p.style.top = `${30 + (Math.random() - 0.5) * 30}%`;
      p.style.width = `${Math.random() * 8 + 6}px`;
      p.style.height = `${Math.random() * 8 + 6}px`;
      p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      p.style.zIndex = '9999';
      p.style.pointerEvents = 'none';
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      p.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
      document.body.appendChild(p);

      setTimeout(() => {
        p.style.transform = `translate(${(Math.random() - 0.5) * 400}px, ${Math.random() * 400 + 100}px) rotate(${Math.random() * 720}deg)`;
        p.style.opacity = '0';
      }, 20);

      setTimeout(() => p.remove(), 1100);
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        activeRestaurantId,
        cart,
        user,
        activeOrder,
        driverTip,
        selectedPayment,
        appliedVouchers,
        useCoins,
        searchKeyword,
        activeOrderTab,
        ratingStars,
        isOptionsModalOpen,
        isReviewModalOpen,
        isFigmaDrawerOpen,
        selectedDishForOptions,
        toast,
        flashSaleTimer,
        navigate,
        showToast,
        hideToast,
        quickAddToCart,
        updateCartQty,
        removeCartItem,
        addUpsellItem,
        openOptionsModal,
        closeOptionsModal,
        confirmAddWithOptions,
        openReviewModal,
        closeReviewModal,
        submitReview,
        setDriverTip,
        setPayment,
        toggleCoins,
        handlePlaceOrder,
        saveUserProfile,
        handleCategoryClick,
        toggleFigmaDrawer,
        setActiveOrderTab,
        setRatingStars,
        setSearchKeyword,
        formatVND,
        triggerConfetti
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

