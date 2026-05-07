import {
  FaStore, FaShoppingCart, FaUserCircle,
  FaChevronLeft, FaChevronRight, FaRobot, FaTimes, FaPaperPlane
} from "react-icons/fa";
import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const styles = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

  :root {
    --bg:          #080d18;
    --surface:     #0f1729;
    --elevated:    #162038;
    --hover:       #1a2845;
    --border:      #1c2e4a;
    --border-lt:   #243654;

    --blue:        #2563eb;
    --blue-bright: #3b82f6;
    --blue-glow:   rgba(37,99,235,0.22);
    --blue-dim:    rgba(37,99,235,0.09);

    --green:       #22c55e;
    --green-dim:   rgba(34,197,94,0.10);
    --amber:       #f59e0b;
    --red:         #ef4444;

    --t1: #eef2ff;
    --t2: #94a8c8;
    --t3: #5a7090;

    --sans: 'IBM Plex Sans', sans-serif;
    --mono: 'IBM Plex Mono', monospace;

    --fs-xs:  12px;
    --fs-sm:  14px;
    --fs-md:  16px;
    --fs-lg:  20px;
    --fs-xl:  26px;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body { background: var(--bg); }

  .pb-root {
    font-family: var(--sans);
    background: var(--bg);
    color: var(--t1);
    min-height: 100vh;
  }

  /* ══════════════ NAVBAR ══════════════ */
  .pb-nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 40px;
    height: 60px;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .pb-nav-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: var(--fs-md);
    font-weight: 700;
    color: var(--t1);
    cursor: default;
  }

  .pb-nav-logo-icon {
    width: 32px; height: 32px;
    background: var(--blue);
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 15px;
    color: #fff;
    box-shadow: 0 3px 12px var(--blue-glow);
  }

  .pb-nav-logo span { color: var(--blue-bright); }

  .pb-nav-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .pb-cart-icon {
    position: relative;
    width: 38px; height: 38px;
    background: var(--elevated);
    border: 1px solid var(--border-lt);
    border-radius: 9px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    color: var(--t2);
    font-size: 16px;
    transition: background 0.15s, border-color 0.15s, color 0.15s;
  }
  .pb-cart-icon:hover { background: var(--hover); border-color: var(--blue); color: var(--blue-bright); }

  .pb-cart-badge {
    position: absolute;
    top: -5px; right: -5px;
    width: 18px; height: 18px;
    background: var(--blue);
    color: #fff;
    border-radius: 50%;
    font-size: 10px;
    font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    font-family: var(--mono);
    border: 2px solid var(--surface);
  }

  .pb-user-wrap { position: relative; }

  .pb-user-icon {
    width: 38px; height: 38px;
    background: var(--elevated);
    border: 1px solid var(--border-lt);
    border-radius: 9px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    color: var(--t2);
    font-size: 18px;
    transition: background 0.15s, border-color 0.15s;
  }
  .pb-user-icon:hover { background: var(--hover); border-color: var(--blue-bright); }

  .pb-user-menu {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    background: var(--surface);
    border: 1px solid var(--border-lt);
    border-radius: 12px;
    overflow: hidden;
    min-width: 160px;
    box-shadow: 0 12px 40px rgba(0,0,0,0.5);
    animation: menuDrop 0.2s ease;
    z-index: 200;
  }

  @keyframes menuDrop {
    from { opacity: 0; transform: translateY(-8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .pb-user-menu-item {
    padding: 12px 18px;
    font-size: var(--fs-sm);
    font-weight: 500;
    color: var(--t2);
    cursor: pointer;
    border-bottom: 1px solid var(--border);
    transition: background 0.13s, color 0.13s;
  }
  .pb-user-menu-item:last-child { border-bottom: none; }
  .pb-user-menu-item:hover { background: var(--elevated); color: var(--t1); }
  .pb-user-menu-item.danger { color: var(--red); }
  .pb-user-menu-item.danger:hover { background: rgba(239,68,68,0.08); }

  /* ══════════════ HERO ══════════════ */
  .pb-hero {
    position: relative;
    height: 240px;
    background: linear-gradient(135deg, #060b14 0%, #0d1f3c 45%, #0f2354 100%);
    overflow: hidden;
    display: flex;
    align-items: center;
    padding: 0 60px;
    border-bottom: 1px solid var(--border);
  }

  .pb-hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(var(--border) 1px, transparent 1px),
      linear-gradient(90deg, var(--border) 1px, transparent 1px);
    background-size: 40px 40px;
    opacity: 0.2;
  }

  .pb-hero-glow {
    position: absolute;
    width: 500px; height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 65%);
    right: -100px; top: -200px;
    pointer-events: none;
  }

  .pb-hero-content { position: relative; }

  .pb-hero-eyebrow {
    font-family: var(--mono);
    font-size: var(--fs-xs);
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--blue-bright);
    margin-bottom: 10px;
  }

  .pb-hero-title {
    font-size: 42px;
    font-weight: 700;
    color: var(--t1);
    letter-spacing: -1px;
    line-height: 1.1;
    margin-bottom: 10px;
  }
  .pb-hero-title span { color: var(--blue-bright); }

  .pb-hero-sub {
    font-size: var(--fs-md);
    color: var(--t3);
    margin-bottom: 22px;
  }

  .pb-hero-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 24px;
    background: var(--blue);
    border: none;
    border-radius: 9px;
    font-family: var(--sans);
    font-size: var(--fs-sm);
    font-weight: 700;
    color: #fff;
    cursor: pointer;
    box-shadow: 0 4px 18px var(--blue-glow);
    transition: background 0.15s, box-shadow 0.15s;
  }
  .pb-hero-btn:hover { background: var(--blue-bright); box-shadow: 0 6px 24px var(--blue-glow); }

  /* ══════════════ SEARCH + FILTER ══════════════ */
  .pb-search-bar {
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 20px 40px;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 60px;
    z-index: 90;
  }

  .pb-search-input {
    flex: 1;
    max-width: 480px;
    padding: 10px 16px;
    background: var(--elevated);
    border: 1.5px solid var(--border);
    border-radius: 9px;
    font-family: var(--sans);
    font-size: var(--fs-sm);
    color: var(--t1);
    outline: none;
    transition: border-color 0.2s;
  }
  .pb-search-input::placeholder { color: var(--t3); }
  .pb-search-input:focus { border-color: var(--blue); }

  .pb-cat-select {
    padding: 10px 14px;
    background: var(--elevated);
    border: 1.5px solid var(--border);
    border-radius: 9px;
    font-family: var(--sans);
    font-size: var(--fs-sm);
    color: var(--t2);
    outline: none;
    cursor: pointer;
    transition: border-color 0.2s;
  }
  .pb-cat-select:focus { border-color: var(--blue); }
  .pb-cat-select option { background: var(--elevated); }

  /* ══════════════ CHIPS ══════════════ */
  .pb-chips {
    display: flex;
    gap: 8px;
    padding: 14px 40px;
    overflow-x: auto;
    border-bottom: 1px solid var(--border);
    scrollbar-width: none;
  }
  .pb-chips::-webkit-scrollbar { display: none; }

  .pb-chip {
    padding: 7px 16px;
    border-radius: 20px;
    font-size: var(--fs-sm);
    font-weight: 600;
    color: var(--t3);
    background: var(--surface);
    border: 1px solid var(--border);
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.15s;
    font-family: var(--sans);
    flex-shrink: 0;
  }
  .pb-chip:hover { border-color: var(--border-lt); color: var(--t2); }
  .pb-chip.active {
    background: var(--blue-dim);
    border-color: rgba(37,99,235,0.35);
    color: #93c5fd;
  }

  /* ══════════════ PRODUCT GRID ══════════════ */
  .pb-product-section { padding: 28px 40px 40px; }

  .pb-section-label {
    font-family: var(--mono);
    font-size: var(--fs-xs);
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--t3);
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .pb-section-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  .pb-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 16px;
  }

  .pb-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
    animation: fadeUp 0.35s ease both;
    cursor: default;
  }
  .pb-card:hover {
    border-color: var(--border-lt);
    transform: translateY(-3px);
    box-shadow: 0 8px 28px rgba(0,0,0,0.3);
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .pb-card-img-wrap {
    background: var(--elevated);
    border-bottom: 1px solid var(--border);
    padding: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 170px;
  }

  .pb-card-img {
    width: 100%;
    height: 130px;
    object-fit: contain;
    transition: transform 0.25s;
  }
  .pb-card:hover .pb-card-img { transform: scale(1.04); }

  .pb-card-body { padding: 14px 16px 16px; flex: 1; display: flex; flex-direction: column; gap: 8px; }

  .pb-card-name {
    font-size: var(--fs-sm);
    font-weight: 600;
    color: var(--t1);
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .pb-card-rating {
    font-size: var(--fs-xs);
    color: var(--amber);
    letter-spacing: 1px;
  }

  .pb-card-price {
    font-family: var(--mono);
    font-size: var(--fs-lg);
    font-weight: 500;
    color: var(--blue-bright);
    letter-spacing: -0.3px;
  }

  .pb-add-btn {
    width: 100%;
    padding: 10px;
    background: var(--blue);
    border: none;
    border-radius: 8px;
    font-family: var(--sans);
    font-size: var(--fs-sm);
    font-weight: 700;
    color: #fff;
    cursor: pointer;
    transition: background 0.15s;
    margin-top: auto;
  }
  .pb-add-btn:hover { background: var(--blue-bright); }

  .pb-qty-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: auto;
  }

  .pb-qty-btn {
    width: 32px; height: 32px;
    background: var(--elevated);
    border: 1px solid var(--border-lt);
    border-radius: 7px;
    color: var(--t1);
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.13s, border-color 0.13s;
  }
  .pb-qty-btn:hover { background: var(--hover); border-color: var(--blue); }

  .pb-qty-num {
    font-family: var(--mono);
    font-size: var(--fs-md);
    font-weight: 700;
    color: var(--t1);
    min-width: 28px;
    text-align: center;
  }

  /* ══════════════ CART DRAWER ══════════════ */
  .pb-cart-drawer {
    position: fixed;
    top: 0; right: -420px;
    width: 420px;
    height: 100vh;
    background: var(--surface);
    border-left: 1px solid var(--border);
    z-index: 300;
    display: flex;
    flex-direction: column;
    transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: -8px 0 40px rgba(0,0,0,0.4);
  }
  .pb-cart-drawer.open { right: 0; }

  .pb-cart-header {
    padding: 20px 24px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }

  .pb-cart-title {
    font-size: var(--fs-lg);
    font-weight: 700;
    color: var(--t1);
  }

  .pb-cart-close {
    width: 34px; height: 34px;
    background: var(--elevated);
    border: 1px solid var(--border-lt);
    border-radius: 8px;
    color: var(--t2);
    cursor: pointer;
    font-size: 14px;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.13s, color 0.13s;
  }
  .pb-cart-close:hover { background: rgba(239,68,68,0.12); color: var(--red); border-color: rgba(239,68,68,0.3); }

  .pb-cart-items {
    flex: 1;
    overflow-y: auto;
    padding: 16px 24px;
  }
  .pb-cart-items::-webkit-scrollbar { width: 3px; }
  .pb-cart-items::-webkit-scrollbar-thumb { background: var(--border-lt); border-radius: 2px; }

  .pb-cart-item {
    display: flex;
    gap: 14px;
    align-items: center;
    padding: 14px 0;
    border-bottom: 1px solid var(--border);
  }
  .pb-cart-item:last-child { border-bottom: none; }

  .pb-cart-item-img {
    width: 60px; height: 60px;
    object-fit: contain;
    border-radius: 8px;
    border: 1px solid var(--border-lt);
    background: var(--elevated);
    padding: 6px;
    flex-shrink: 0;
  }

  .pb-cart-item-info { flex: 1; min-width: 0; }
  .pb-cart-item-name {
    font-size: var(--fs-sm);
    font-weight: 600;
    color: var(--t1);
    margin-bottom: 3px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .pb-cart-item-price {
    font-family: var(--mono);
    font-size: var(--fs-sm);
    color: var(--blue-bright);
  }

  .pb-cart-item-qty {
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex-shrink: 0;
  }

  .pb-cart-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 200px;
    color: var(--t3);
    gap: 12px;
  }
  .pb-cart-empty-icon { font-size: 36px; }
  .pb-cart-empty-text { font-size: var(--fs-sm); }

  .pb-cart-footer {
    padding: 20px 24px;
    border-top: 1px solid var(--border);
    flex-shrink: 0;
  }

  .pb-cart-summary-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 6px 0;
    font-size: var(--fs-sm);
  }
  .pb-cart-summary-key { color: var(--t3); }
  .pb-cart-summary-val { font-family: var(--mono); color: var(--t1); font-weight: 600; }
  .pb-cart-summary-val.total { color: var(--blue-bright); font-size: var(--fs-lg); }

  .pb-cart-divider { height: 1px; background: var(--border); margin: 10px 0; }

  .pb-cart-form-label {
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--t3);
    margin: 14px 0 6px;
    display: block;
  }

  .pb-cart-input {
    width: 100%;
    padding: 10px 13px;
    background: var(--elevated);
    border: 1.5px solid var(--border);
    border-radius: 8px;
    font-family: var(--sans);
    font-size: var(--fs-sm);
    color: var(--t1);
    outline: none;
    margin-bottom: 8px;
    transition: border-color 0.2s;
  }
  .pb-cart-input::placeholder { color: var(--t3); }
  .pb-cart-input:focus { border-color: var(--blue); }

  /* ✅ select styled same as input */
  .pb-cart-select {
    width: 100%;
    padding: 10px 13px;
    background: var(--elevated);
    border: 1.5px solid var(--border);
    border-radius: 8px;
    font-family: var(--sans);
    font-size: var(--fs-sm);
    color: var(--t1);
    outline: none;
    margin-bottom: 8px;
    transition: border-color 0.2s;
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%235a7090' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    padding-right: 32px;
  }
  .pb-cart-select:focus { border-color: var(--blue); }
  .pb-cart-select option { background: var(--elevated); color: var(--t1); }

  .pb-place-order-btn {
    width: 100%;
    padding: 14px;
    background: var(--blue);
    border: none;
    border-radius: 10px;
    font-family: var(--sans);
    font-size: var(--fs-md);
    font-weight: 700;
    color: #fff;
    cursor: pointer;
    margin-top: 14px;
    transition: background 0.15s, box-shadow 0.15s;
    box-shadow: 0 4px 18px var(--blue-glow);
  }
  .pb-place-order-btn:hover { background: var(--blue-bright); box-shadow: 0 6px 24px var(--blue-glow); }
  .pb-place-order-btn:disabled { opacity: 0.6; cursor: not-allowed; }

  /* ── Arrow toggle ── */
  .pb-arrow-btn {
    position: fixed;
    top: 50%;
    right: 0;
    transform: translateY(-50%);
    z-index: 301;
    width: 30px; height: 52px;
    background: var(--blue);
    border: none;
    border-radius: 8px 0 0 8px;
    color: #fff;
    font-size: 14px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.15s;
    box-shadow: -3px 0 12px var(--blue-glow);
  }
  .pb-arrow-btn:hover { background: var(--blue-bright); }

  /* ══════════════ FOOTER ══════════════ */
  .pb-footer {
    background: var(--surface);
    border-top: 1px solid var(--border);
    padding: 32px 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 16px;
  }

  .pb-footer-logo { font-size: var(--fs-md); font-weight: 700; color: var(--t2); }
  .pb-footer-logo span { color: var(--blue-bright); }

  .pb-footer-links { display: flex; gap: 24px; }
  .pb-footer-link {
    font-size: var(--fs-sm);
    color: var(--t3);
    cursor: pointer;
    transition: color 0.15s;
  }
  .pb-footer-link:hover { color: var(--t2); }

  .pb-footer-copy {
    font-family: var(--mono);
    font-size: var(--fs-xs);
    color: var(--t3);
  }

  /* ══════════════ CHATBOT ══════════════ */
  .pb-chat-btn {
    position: fixed;
    bottom: 28px; right: 28px;
    width: 52px; height: 52px;
    background: var(--blue);
    border: none;
    border-radius: 50%;
    color: #fff;
    font-size: 20px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 6px 24px var(--blue-glow);
    transition: background 0.15s, transform 0.15s;
    z-index: 400;
  }
  .pb-chat-btn:hover { background: var(--blue-bright); transform: scale(1.08); }

  .pb-chat-window {
    position: fixed;
    bottom: 92px; right: 28px;
    width: 340px;
    max-height: 480px;
    background: var(--surface);
    border: 1px solid var(--border-lt);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0,0,0,0.5);
    display: flex;
    flex-direction: column;
    z-index: 400;
    animation: chatPop 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }

  @keyframes chatPop {
    from { opacity: 0; transform: translateY(20px) scale(0.96); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  .pb-chat-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 14px 18px;
    background: var(--elevated);
    border-bottom: 1px solid var(--border);
    flex-shrink: 0;
  }

  .pb-chat-header-title {
    font-size: var(--fs-sm);
    font-weight: 700;
    color: var(--t1);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .pb-chat-dot {
    width: 7px; height: 7px;
    border-radius: 50%;
    background: var(--green);
    animation: blink 1.6s ease-in-out infinite;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  .pb-chat-close-btn {
    background: none;
    border: none;
    color: var(--t3);
    cursor: pointer;
    font-size: 14px;
    padding: 4px;
    transition: color 0.13s;
    display: flex; align-items: center;
  }
  .pb-chat-close-btn:hover { color: var(--red); }

  .pb-chat-body {
    flex: 1;
    overflow-y: auto;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .pb-chat-body::-webkit-scrollbar { width: 3px; }
  .pb-chat-body::-webkit-scrollbar-thumb { background: var(--border-lt); border-radius: 2px; }

  .pb-chat-msg {
    max-width: 80%;
    padding: 10px 14px;
    border-radius: 12px;
    font-size: var(--fs-sm);
    line-height: 1.5;
  }
  .pb-chat-msg.bot {
    background: var(--elevated);
    border: 1px solid var(--border-lt);
    color: var(--t1);
    align-self: flex-start;
    border-radius: 4px 12px 12px 12px;
  }
  .pb-chat-msg.user {
    background: var(--blue-dim);
    border: 1px solid rgba(37,99,235,0.3);
    color: var(--t1);
    align-self: flex-end;
    border-radius: 12px 4px 12px 12px;
  }

  .pb-chat-suggestions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 8px 16px;
    border-top: 1px solid var(--border);
  }

  .pb-suggestion-btn {
    padding: 5px 12px;
    background: var(--elevated);
    border: 1px solid var(--border-lt);
    border-radius: 20px;
    font-family: var(--sans);
    font-size: 11px;
    font-weight: 600;
    color: var(--t2);
    cursor: pointer;
    transition: background 0.13s, border-color 0.13s, color 0.13s;
  }
  .pb-suggestion-btn:hover { background: var(--blue-dim); border-color: rgba(37,99,235,0.35); color: #93c5fd; }

  .pb-chat-input-row {
    display: flex;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--border);
    flex-shrink: 0;
  }

  .pb-chat-input {
    flex: 1;
    padding: 9px 13px;
    background: var(--elevated);
    border: 1.5px solid var(--border);
    border-radius: 8px;
    font-family: var(--sans);
    font-size: var(--fs-sm);
    color: var(--t1);
    outline: none;
    transition: border-color 0.2s;
  }
  .pb-chat-input::placeholder { color: var(--t3); }
  .pb-chat-input:focus { border-color: var(--blue); }

  .pb-chat-send-btn {
    width: 36px; height: 36px;
    background: var(--blue);
    border: none;
    border-radius: 8px;
    color: #fff;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px;
    transition: background 0.13s;
    flex-shrink: 0;
  }
  .pb-chat-send-btn:hover { background: var(--blue-bright); }

  /* ══════════════ COD BADGE ══════════════ */
  .pb-cod-badge {
    margin-top: 14px;
    padding: 10px 14px;
    background: rgba(34,197,94,0.08);
    border: 1px solid rgba(34,197,94,0.25);
    border-radius: 9px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #86efac;
  }
`;

export default function ProductBrowsing() {
  const navigate    = useNavigate();
  const userMenuRef = useRef();

  const [products,         setProducts]         = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [cart,             setCart]             = useState([]);
  const [showCart,         setShowCart]         = useState(false);
  const [showUserMenu,     setShowUserMenu]     = useState(false);
  const [searchTerm,       setSearchTerm]       = useState("");
  const [categoryFilter,   setCategoryFilter]   = useState("All");
  const [showChat,         setShowChat]         = useState(false);
  const [placingOrder,     setPlacingOrder]     = useState(false);
  const [messages,         setMessages]         = useState([
    { sender: "bot", text: "Hi 👋 Welcome to ResolveIt OneAI! How can I help you?" }
  ]);
  const [input, setInput] = useState("");

  // ✅ address_type starts empty so user must choose from dropdown
  const [formData, setFormData] = useState({
    full_name:    "",
    mobile:       "",
    pincode:      "",
    house_no:     "",
    area_street:  "",
    landmark:     "",
    city:         "",
    state:        "",
    address_type: ""
  });

  const user  = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchProducts();
    const handler = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target))
        setShowUserMenu(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    let temp = [...products];
    if (categoryFilter !== "All") temp = temp.filter(p => p.category === categoryFilter);
    if (searchTerm) temp = temp.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredProducts(temp);
  }, [searchTerm, categoryFilter, products]);

  const fetchProducts = async () => {
    const { data } = await axios.get("http://localhost:5000/api/products");
    setProducts(data);
    setFilteredProducts(data);
  };

  const addToCart = (product) => {
    const existing = cart.find(i => i.id === product.id);
    if (existing) setCart(cart.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
    else          setCart([...cart, { ...product, quantity: 1 }]);
    setShowCart(true);
  };

  const increment = (id) => setCart(cart.map(i => i.id === id ? { ...i, quantity: i.quantity + 1 } : i));
  const decrement = (id) => setCart(cart.map(i => i.id === id ? { ...i, quantity: i.quantity - 1 } : i).filter(i => i.quantity > 0));

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const tax      = +(subtotal * 0.05).toFixed(2);
  const total    = +(subtotal + tax).toFixed(2);

  const resetForm = () => setFormData({
    full_name: "", mobile: "", pincode: "", house_no: "",
    area_street: "", landmark: "", city: "", state: "", address_type: ""
  });

  // ✅ FIXED handleProceedToPay
  const handleProceedToPay = async () => {
    if (!user)             return alert("Please login first");
    if (cart.length === 0) return alert("Cart is empty");

    // Validate required fields
    const required = ["full_name", "mobile", "pincode", "house_no", "area_street", "city", "state", "address_type"];
    for (const field of required) {
      if (!formData[field] || !formData[field].trim()) {
        return alert(`Please fill in: ${field.replace(/_/g, " ")}`);
      }
    }

    // Build the payload — address_type forced uppercase, payment_method = COD
    const payload = {
      full_name:      formData.full_name.trim(),
      mobile:         formData.mobile.trim(),
      pincode:        formData.pincode.trim(),
      house_no:       formData.house_no.trim(),
      area_street:    formData.area_street.trim(),
      landmark:       formData.landmark.trim(),
      city:           formData.city.trim(),
      state:          formData.state.trim(),
      address_type:   formData.address_type.toUpperCase().trim(), // ✅ always valid ENUM
      payment_method: "COD",                                       // ✅ hardcoded COD
      cartItems:      cart,
      subtotal,
      tax,
      total
    };

    // Debug log — remove after confirming it works
    console.log("📦 Order payload:", JSON.stringify(payload, null, 2));

    try {
      setPlacingOrder(true);
      const res = await axios.post(
        "http://localhost:5000/api/orders",
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("✅ Order response:", res.data);
      alert("Order placed successfully 🎉");
      setCart([]);
      setShowCart(false);
      resetForm();
    } catch (err) {
      console.error("❌ Order error:", err.response?.data || err.message);
      alert(`Order failed: ${err.response?.data?.message || "Please try again."}`);
    } finally {
      setPlacingOrder(false);
    }
  };

  const sendMessage = async (msgText) => {
    const text = msgText || input;
    if (!text.trim()) return;
    setMessages(prev => [...prev, { sender: "user", text }]);
    setInput("");
    try {
      const res = await axios.post("http://localhost:5000/api/chat", { message: text });
      setMessages(prev => [...prev, { sender: "bot", text: res.data.reply }]);
      if (res.data.action === "SHOW_CART") setShowCart(true);
      if (res.data.action === "ADD_TO_CART") {
        const p = products.find(p => p.id === res.data.productId);
        if (p) addToCart(p);
      }
    } catch {
      setMessages(prev => [...prev, { sender: "bot", text: "⚠️ Server error. Try again." }]);
    }
  };

  const categories     = ["All", ...new Set(products.map(p => p.category))];
  const totalCartItems = cart.reduce((s, i) => s + i.quantity, 0);

  // Text input fields — address_type handled separately as a <select>
  const TEXT_FIELDS = [
    { key: "full_name",   placeholder: "Full Name"       },
    { key: "mobile",      placeholder: "Mobile Number"   },
    { key: "house_no",    placeholder: "House / Flat No" },
    { key: "area_street", placeholder: "Area / Street"   },
    { key: "landmark",    placeholder: "Landmark (optional)" },
    { key: "city",        placeholder: "City"            },
    { key: "state",       placeholder: "State"           },
    { key: "pincode",     placeholder: "Pincode"         },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="pb-root">

        {/* ── Navbar ── */}
        <nav className="pb-nav">
          <div className="pb-nav-logo">
            <div className="pb-nav-logo-icon"><FaStore size={14} /></div>
            Resolve<span>It</span> OneAI
          </div>
          <div className="pb-nav-right">
            <div className="pb-cart-icon" onClick={() => setShowCart(true)}>
              <FaShoppingCart />
              {totalCartItems > 0 && <span className="pb-cart-badge">{totalCartItems}</span>}
            </div>
            <div className="pb-user-wrap" ref={userMenuRef}>
              <div className="pb-user-icon" onClick={() => setShowUserMenu(!showUserMenu)}>
                <FaUserCircle />
              </div>
              {showUserMenu && (
                <div className="pb-user-menu">
                  <div className="pb-user-menu-item" onClick={() => navigate("/account")}>Account</div>
                  <div className="pb-user-menu-item" onClick={() => navigate("/my-orders")}>My Orders</div>
                  <div className="pb-user-menu-item danger" onClick={() => { localStorage.clear(); navigate("/login"); }}>Logout</div>
                </div>
              )}
            </div>
          </div>
        </nav>

        {/* ── Hero ── */}
        <div className="pb-hero">
          <div className="pb-hero-grid" />
          <div className="pb-hero-glow" />
          <div className="pb-hero-content">
            <div className="pb-hero-eyebrow">Limited Time Offer</div>
            <div className="pb-hero-title">Big Electronics <span>Sale</span></div>
            <div className="pb-hero-sub">Up to 40% OFF on laptops, phones and accessories</div>
            <button className="pb-hero-btn">Shop Now →</button>
          </div>
        </div>

        {/* ── Search Bar ── */}
        <div className="pb-search-bar">
          <input
            className="pb-search-input"
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <select
            className="pb-cat-select"
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* ── Chips ── */}
        <div className="pb-chips">
          {categories.map(c => (
            <button
              key={c}
              className={`pb-chip ${categoryFilter === c ? "active" : ""}`}
              onClick={() => setCategoryFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* ── Products ── */}
        <div className="pb-product-section">
          <div className="pb-section-label">{filteredProducts.length} Products</div>
          <div className="pb-grid">
            {filteredProducts.map((p, i) => {
              const cartItem = cart.find(item => item.id === p.id);
              return (
                <div key={p.id} className="pb-card" style={{ animationDelay: `${i * 0.04}s` }}>
                  <div className="pb-card-img-wrap">
                    <img className="pb-card-img" src={`http://localhost:5000/uploads/${p.image}`} alt={p.name} />
                  </div>
                  <div className="pb-card-body">
                    <div className="pb-card-name">{p.name}</div>
                    <div className="pb-card-rating">⭐⭐⭐⭐☆</div>
                    <div className="pb-card-price">₹{Number(p.price).toLocaleString("en-IN")}</div>
                    {cartItem ? (
                      <div className="pb-qty-row">
                        <button className="pb-qty-btn" onClick={() => decrement(p.id)}>−</button>
                        <span className="pb-qty-num">{cartItem.quantity}</span>
                        <button className="pb-qty-btn" onClick={() => increment(p.id)}>+</button>
                      </div>
                    ) : (
                      <button className="pb-add-btn" onClick={() => addToCart(p)}>Add to Cart</button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Cart Drawer ── */}
        <div className={`pb-cart-drawer ${showCart ? "open" : ""}`}>
          <div className="pb-cart-header">
            <div className="pb-cart-title">Checkout</div>
            <button className="pb-cart-close" onClick={() => setShowCart(false)}>✕</button>
          </div>

          <div className="pb-cart-items">
            {cart.length === 0 ? (
              <div className="pb-cart-empty">
                <div className="pb-cart-empty-icon">🛒</div>
                <div className="pb-cart-empty-text">Your cart is empty</div>
              </div>
            ) : (
              <>
                {/* Cart items */}
                {cart.map(item => (
                  <div key={item.id} className="pb-cart-item">
                    <img className="pb-cart-item-img" src={`http://localhost:5000/uploads/${item.image}`} alt={item.name} />
                    <div className="pb-cart-item-info">
                      <div className="pb-cart-item-name">{item.name}</div>
                      <div className="pb-cart-item-price">₹{(item.price * item.quantity).toLocaleString("en-IN")}</div>
                    </div>
                    <div className="pb-cart-item-qty">
                      <button className="pb-qty-btn" onClick={() => increment(item.id)}>+</button>
                      <span style={{ textAlign: "center", fontFamily: "var(--mono)", fontSize: "14px", color: "var(--t1)" }}>{item.quantity}</span>
                      <button className="pb-qty-btn" onClick={() => decrement(item.id)}>−</button>
                    </div>
                  </div>
                ))}

                {/* Price summary */}
                <div style={{ marginTop: 16 }}>
                  <div className="pb-cart-summary-row">
                    <span className="pb-cart-summary-key">Subtotal</span>
                    <span className="pb-cart-summary-val">₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="pb-cart-summary-row">
                    <span className="pb-cart-summary-key">Tax (5%)</span>
                    <span className="pb-cart-summary-val">₹{tax.toFixed(2)}</span>
                  </div>
                  <div className="pb-cart-divider" />
                  <div className="pb-cart-summary-row">
                    <span className="pb-cart-summary-key">Total</span>
                    <span className="pb-cart-summary-val total">₹{total.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                {/* COD badge */}
                <div className="pb-cod-badge">
                  💵 <span>Payment: <strong>Cash on Delivery (COD)</strong></span>
                </div>

                {/* Delivery form */}
                <div style={{ marginTop: 16 }}>
                  <div className="pb-cart-form-label">Delivery Details</div>

                  {/* Text inputs */}
                  {TEXT_FIELDS.map(({ key, placeholder }) => (
                    <input
                      key={key}
                      className="pb-cart-input"
                      placeholder={placeholder}
                      value={formData[key]}
                      onChange={e => setFormData({ ...formData, [key]: e.target.value })}
                    />
                  ))}

                  {/* ✅ address_type as dropdown — prevents invalid ENUM values */}
                  <select
                    className="pb-cart-select"
                    value={formData.address_type}
                    onChange={e => setFormData({ ...formData, address_type: e.target.value })}
                  >
                    <option value="">Select Address Type</option>
                    <option value="HOME">HOME</option>
                    <option value="WORK">WORK</option>
                    <option value="OTHER">OTHER</option>
                  </select>
                </div>
              </>
            )}
          </div>

          {cart.length > 0 && (
            <div className="pb-cart-footer">
              <button
                className="pb-place-order-btn"
                onClick={handleProceedToPay}
                disabled={placingOrder}
              >
                {placingOrder ? "Placing Order…" : `Proceed to Pay ₹${total.toLocaleString("en-IN")}`}
              </button>
            </div>
          )}
        </div>

        {/* Arrow toggle */}
        <button className="pb-arrow-btn" onClick={() => setShowCart(!showCart)}>
          {showCart ? <FaChevronRight /> : <FaChevronLeft />}
        </button>

        {/* ── Footer ── */}
        <footer className="pb-footer">
          <div className="pb-footer-logo">Resolve<span>It</span> OneAI</div>
          <div className="pb-footer-links">
            {["About", "Contact", "Privacy", "Terms"].map(l => (
              <span key={l} className="pb-footer-link">{l}</span>
            ))}
          </div>
          <div className="pb-footer-copy">© 2026 ResolveIt. All rights reserved.</div>
        </footer>

        {/* ── Chatbot ── */}
        <button className="pb-chat-btn" onClick={() => setShowChat(!showChat)}>
          {showChat ? <FaTimes /> : <FaRobot />}
        </button>

        {showChat && (
          <div className="pb-chat-window">
            <div className="pb-chat-header">
              <div className="pb-chat-header-title">
                <div className="pb-chat-dot" /> AI Assistant
              </div>
              <button className="pb-chat-close-btn" onClick={() => setShowChat(false)}>
                <FaTimes />
              </button>
            </div>

            <div className="pb-chat-body">
              {messages.map((msg, i) => (
                <div key={i} className={`pb-chat-msg ${msg.sender}`}>{msg.text}</div>
              ))}
            </div>

            <div className="pb-chat-suggestions">
              {["Where is my order?", "Latest products?", "How to return?", "iPhone 13 available?"].map((s, i) => (
                <button key={i} className="pb-suggestion-btn" onClick={() => sendMessage(s)}>{s}</button>
              ))}
            </div>

            <div className="pb-chat-input-row">
              <input
                className="pb-chat-input"
                placeholder="Ask about orders, products..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMessage()}
              />
              <button className="pb-chat-send-btn" onClick={() => sendMessage()}>
                <FaPaperPlane />
              </button>
            </div>
          </div>
        )}

      </div>
    </>
  );
}
