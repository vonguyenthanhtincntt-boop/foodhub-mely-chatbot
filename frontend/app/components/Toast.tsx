'use client';

import React from 'react';
import { useApp } from '../../context/AppContext';

export default function Toast() {
  const { toast } = useApp();

  return (
    <div
      id="web-toast"
      className={`web-toast ${toast.visible ? 'show' : ''}`}
      style={{
        display: toast.visible ? 'flex' : 'none',
      }}
    >
      <span className="toast-icon">{toast.icon}</span>
      <span className="toast-msg">{toast.message}</span>
    </div>
  );
}

