'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import Header from './components/Header';
import SubNav from './components/SubNav';
import Footer from './components/Footer';
import Toast from './components/Toast';
import OptionsModal from './components/OptionsModal';
import ReviewModal from './components/ReviewModal';
import FigmaDrawer from './components/FigmaDrawer';

import HomeView from './components/views/HomeView';
import MerchantView from './components/views/MerchantView';
import CheckoutView from './components/views/CheckoutView';
import TrackingView from './components/views/TrackingView';
import OrdersView from './components/views/OrdersView';
import SearchView from './components/views/SearchView';
import ProfileView from './components/views/ProfileView';
import VouchersView from './components/views/VouchersView';

import MelyChat from './components/chatbot/MelyChat';

export default function FoodHubApp() {
  const { currentView } = useApp();

  const renderActiveView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />;
      case 'merchant':
        return <MerchantView />;
      case 'checkout':
        return <CheckoutView />;
      case 'tracking':
        return <TrackingView />;
      case 'orders':
        return <OrdersView />;
      case 'search':
        return <SearchView />;
      case 'profile':
        return <ProfileView />;
      case 'vouchers':
        return <VouchersView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* 1. Header (ShopeeFood Style) */}
      <Header />

      {/* 2. Subnav (Tab Navigation) */}
      <SubNav />

      {/* 3. Main Dynamic Content View */}
      <main className="web-container" id="main-content-view" style={{ flex: 1, paddingBottom: '40px' }}>
        {renderActiveView()}
      </main>

      {/* 4. Footer */}
      <Footer />

      {/* 5. Modals & Drawers */}
      <OptionsModal />
      <ReviewModal />
      <FigmaDrawer />

      {/* 6. Dynamic Notification Toast */}
      <Toast />

      {/* 7. Chatbot Mely */}
      <MelyChat />
    </div>
  );
}
