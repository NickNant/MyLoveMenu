'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ScanQrCode,
  QrCode,
  UtensilsCrossed,
  CookingPot,
  CheckCircle2,
  Search,
  X,
  ChevronRight,
} from 'lucide-react';
import {
  INITIAL_CART,
  MENU_ITEMS,
  formatBaht,
  type KitchenOrder,
  type MenuCategory,
  type MenuItem,
} from '@/lib/menu-data';
import CategoryChips from './CategoryChips';
import MenuCard from './MenuCard';
import DishDetailSheet from './DishDetailSheet';
import CartOrderSheet from './CartOrderSheet';
import PromptPayModal from './PromptPayModal';
import TablePickerModal from './TablePickerModal';

const STORAGE_KEY = 'porjai_cafe_qr_state_v1';

interface SavedState {
  table: string;
  cart: Record<number, number>;
  options: Record<number, string>;
  notes: Record<number, string>;
  orders: KitchenOrder[];
  nextOrderSeq: number;
}

export default function OrderingApp() {
  const [table, setTable] = useState('04');
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('ทั้งหมด');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<Record<number, number>>(INITIAL_CART);
  const [options, setOptions] = useState<Record<number, string>>({});
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [orders, setOrders] = useState<KitchenOrder[]>([]);
  const [nextOrderSeq, setNextOrderSeq] = useState(1045);
  const [hydrated, setHydrated] = useState(false);

  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [cartSheetOpen, setCartSheetOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [tablePickerOpen, setTablePickerOpen] = useState(false);
  const [latestOrderNumber, setLatestOrderNumber] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const orderBannerRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load persisted state on mount without synchronous setState in effect
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<SavedState>;
          if (parsed.table) setTable(parsed.table);
          if (parsed.cart && typeof parsed.cart === 'object') setCart(parsed.cart);
          if (parsed.options && typeof parsed.options === 'object') setOptions(parsed.options);
          if (parsed.notes && typeof parsed.notes === 'object') setNotes(parsed.notes);
          if (Array.isArray(parsed.orders)) {
            setOrders(parsed.orders);
            const newest = parsed.orders[0];
            if (newest && !newest.paid) {
              setLatestOrderNumber(newest.orderNumber);
            }
          }
          if (typeof parsed.nextOrderSeq === 'number') setNextOrderSeq(parsed.nextOrderSeq);
        }
      } catch {
        // Ignore invalid localStorage payload
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Save state whenever it changes after hydration
  useEffect(() => {
    if (!hydrated) return;
    const payload: SavedState = { table, cart, options, notes, orders, nextOrderSeq };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [hydrated, table, cart, options, notes, orders, nextOrderSeq]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(null), 2400);
  };

  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const catMatch = activeCategory === 'ทั้งหมด' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const cartEntries = useMemo(() => {
    return MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
      item,
      qty: cart[item.id] ?? 0,
      option: options[item.id],
      note: notes[item.id],
    }));
  }, [cart, options, notes]);

  const cartCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [cartEntries]
  );

  const cartTotal = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.qty * entry.item.price, 0),
    [cartEntries]
  );

  const unpaidOrders = useMemo(() => orders.filter((o) => !o.paid), [orders]);

  const unpaidOrdersTotal = useMemo(
    () => unpaidOrders.reduce((sum, o) => sum + o.total, 0),
    [unpaidOrders]
  );

  const unpaidOrdersCount = useMemo(
    () =>
      unpaidOrders.reduce(
        (sum, o) => sum + o.items.reduce((itemSum, line) => itemSum + line.qty, 0),
        0
      ),
    [unpaidOrders]
  );

  const payableAmount = cartTotal + unpaidOrdersTotal;
  const payableCount = cartCount + unpaidOrdersCount;

  const handleChangeQty = (id: number, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      const updated = { ...prev };
      if (next === 0) {
        delete updated[id];
      } else {
        updated[id] = next;
      }
      return updated;
    });
  };

  const handleSaveDishDetail = (itemId: number, qty: number, option?: string, note?: string) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (qty === 0) {
        delete updated[itemId];
      } else {
        updated[itemId] = qty;
      }
      return updated;
    });
    setOptions((prev) => {
      const updated = { ...prev };
      if (option && qty > 0) updated[itemId] = option;
      else delete updated[itemId];
      return updated;
    });
    setNotes((prev) => {
      const updated = { ...prev };
      if (note && qty > 0) updated[itemId] = note;
      else delete updated[itemId];
      return updated;
    });
  };

  const handleClearCart = () => {
    setCart({});
    setOptions({});
    setNotes({});
    showToast('ล้างตะกร้าเรียบร้อยแล้ว');
  };

  const handleSendToKitchen = () => {
    if (cartEntries.length === 0) {
      if (latestOrderNumber) {
        orderBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      showToast('กรุณาเลือกเมนูอาหารอย่างน้อย 1 รายการ');
      return;
    }

    const orderNumber = `#ORD-${nextOrderSeq}`;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    const newOrder: KitchenOrder = {
      orderNumber,
      table,
      timestamp: `${hh}:${mm} น.`,
      items: cartEntries.map(({ item, qty, option, note }) => ({
        itemId: item.id,
        name: item.name,
        price: item.price,
        qty,
        option,
        note,
      })),
      total: cartTotal,
      status: 'preparing',
      paid: false,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setNextOrderSeq((prev) => prev + 1);
    setLatestOrderNumber(orderNumber);
    setCart({});
    setOptions({});
    setNotes({});
    setPaymentConfirmed(false);

    requestAnimationFrame(() => {
      orderBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleOpenPayment = () => {
    setPaymentConfirmed(false);
    setPaymentModalOpen(true);
  };

  const handleConfirmPaid = () => {
    setPaymentConfirmed(true);
    // Mark unpaid orders as paid, and if user paid directly with items still in cart, record a paid order too
    setOrders((prev) => {
      const updatedPrev = prev.map((o) => (o.paid ? o : { ...o, paid: true }));
      if (cartEntries.length > 0) {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const directOrder: KitchenOrder = {
          orderNumber: `#ORD-${nextOrderSeq}`,
          table,
          timestamp: `${hh}:${mm} น.`,
          items: cartEntries.map(({ item, qty, option, note }) => ({
            itemId: item.id,
            name: item.name,
            price: item.price,
            qty,
            option,
            note,
          })),
          total: cartTotal,
          status: 'preparing',
          paid: true,
        };
        setNextOrderSeq((s) => s + 1);
        setLatestOrderNumber(directOrder.orderNumber);
        return [directOrder, ...updatedPrev];
      }
      return updatedPrev;
    });
    setCart({});
    setOptions({});
    setNotes({});
  };

  const handleStartNewOrder = () => {
    setPaymentModalOpen(false);
    setPaymentConfirmed(false);
    setLatestOrderNumber(null);
    setOrders([]);
    setCart({});
    setOptions({});
    setNotes({});
    showToast('พร้อมรับออเดอร์ใหม่แล้วครับ');
  };

  const sectionTitle = searchQuery.trim()
    ? `ผลการค้นหา "${searchQuery.trim()}"`
    : activeCategory === 'ทั้งหมด'
      ? 'เมนูแนะนำทั้งหมด'
      : `หมวด${activeCategory}`;

  return (
    <div className="min-h-screen max-w-md md:max-w-3xl lg:max-w-4xl mx-auto bg-light-surface flex flex-col relative pb-28 shadow-[0_0_40px_rgba(20,36,80,0.04)]">
      {/* Header */}
      <header className="sticky top-0 z-20 h-[60px] bg-light-surface-container-lowest border-b border-light-outline-variant px-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <ScanQrCode className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-[18px] leading-[24px] font-bold text-light-on-surface truncate">
              พอใจ คาเฟ่
            </h1>
            <button
              type="button"
              onClick={() => setTablePickerOpen(true)}
              aria-label="เปลี่ยนหมายเลขโต๊ะ"
              className="font-mono text-[12px] leading-[16px] font-semibold text-light-primary tabular-nums hover:underline flex items-center gap-1 whitespace-nowrap"
            >
              <span>โต๊ะ {table} • สแกน QR สั่งอาหาร</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenPayment}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low transition-colors duration-120 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <QrCode className="w-4 h-4" aria-hidden="true" />
          <span className="text-[12px] font-semibold">ชำระเงิน</span>
        </button>
      </header>

      {/* Table Welcome Banner */}
      <section className="px-4 pt-4 pb-2">
        <div className="rounded-md bg-light-primary text-light-on-primary p-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-[12px] leading-[16px] font-semibold text-light-on-primary-container">
              ยินดีต้อนรับสู่โต๊ะ {table}
            </p>
            <h2 className="font-display text-[28px] leading-[36px] tracking-[-0.25px] font-bold text-light-on-primary text-balance mt-0.5">
              เลือกเมนูจานโปรด
            </h2>
            <p className="text-[14px] leading-[20px] text-light-on-primary-container mt-1">
              ปรุงสดใหม่ทุกจาน • ส่งตรงเข้าครัวทันที
            </p>
          </div>
          <UtensilsCrossed
            className="w-9 h-9 text-light-on-primary-container shrink-0"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </div>
      </section>

      {/* Sticky Category Filter Chips */}
      <CategoryChips activeCategory={activeCategory} onSelect={setActiveCategory} />

      {/* Menu List */}
      <main className="px-4 pt-4 flex-1">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="text-[18px] leading-[26px] font-semibold text-light-on-surface truncate">
            {sectionTitle}
          </h2>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-[12px] font-semibold text-light-on-surface-variant tabular-nums whitespace-nowrap">
              {filteredMenu.length} รายการ
            </span>
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                if (searchOpen) setSearchQuery('');
              }}
              aria-label={searchOpen ? 'ปิดช่องค้นหา' : 'ค้นหาเมนูอาหาร'}
              className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container transition-colors"
            >
              {searchOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Search className="w-4 h-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.16 }}
              className="overflow-hidden mb-3"
            >
              <div className="relative">
                <Search className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหาชื่อเมนู หรือวัตถุดิบ..."
                  autoFocus
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest pl-9 pr-9 py-2 text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="ล้างคำค้นหา"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-light-outline hover:text-light-on-surface"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {filteredMenu.length === 0 ? (
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-8 text-center">
            <p className="text-[15px] font-semibold text-light-on-surface">
              ไม่พบเมนูที่ค้นหา
            </p>
            <p className="text-[13px] text-light-on-surface-variant mt-1">
              ลองเปลี่ยนคำค้นหาหรือเลือกดูหมวดหมู่อื่น
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('ทั้งหมด');
              }}
              className="mt-4 px-4 py-2 rounded bg-light-primary text-light-on-primary text-[13px] font-semibold hover:bg-light-primary-container transition-colors"
            >
              แสดงเมนูทั้งหมด
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
            {filteredMenu.map((item) => {
              const summaryParts = [options[item.id], notes[item.id]].filter(Boolean);
              return (
                <MenuCard
                  key={item.id}
                  item={item}
                  qty={cart[item.id] ?? 0}
                  noteSummary={summaryParts.length > 0 ? summaryParts.join(' · ') : undefined}
                  onChangeQty={handleChangeQty}
                  onOpenDetail={setSelectedDish}
                />
              );
            })}
          </div>
        )}

        {/* Order Sent Status Banner */}
        <AnimatePresence>
          {latestOrderNumber && (
            <motion.section
              ref={orderBannerRef}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
              className="mt-4 rounded-md bg-success-container text-on-success-container p-4 border border-light-outline-variant flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <p className="text-[16px] leading-[24px] font-semibold">
                  ส่งออเดอร์เข้าครัวเรียบร้อยแล้ว
                </p>
                <p className="text-[14px] leading-[20px] mt-0.5">
                  เลขออเดอร์ {latestOrderNumber} • ห้องครัวกำลังจัดเตรียมอาหารให้โต๊ะ {table}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartSheetOpen(true)}
                className="text-[13px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-0.5 hover:underline mt-0.5"
              >
                <span>ดูบิล</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Lightweight transient toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            role="status"
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-30 bg-light-inverse-surface text-light-inverse-on-surface px-4 py-2 rounded-full text-[13px] font-medium shadow-md whitespace-nowrap"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Bottom Cart & Payment Bar */}
      <footer className="fixed bottom-0 left-0 right-0 z-20 max-w-md md:max-w-3xl lg:max-w-4xl mx-auto bg-light-surface-container-lowest border-t border-light-outline-variant px-4 py-2.5 shadow-[0_-4px_16px_rgba(20,36,80,0.08)]">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setCartSheetOpen(true)}
            aria-label="ดูรายการในตะกร้าและออเดอร์ที่สั่งแล้ว"
            className="text-left min-w-0 pr-2 hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
          >
            <p className="text-[12px] leading-[16px] font-semibold text-light-on-surface-variant whitespace-nowrap">
              รวม{' '}
              <span className="font-mono tabular-nums">{payableCount}</span>{' '}
              รายการ
              {unpaidOrders.length > 0 && (
                <span className="text-light-primary"> · {unpaidOrders.length} ออเดอร์</span>
              )}
            </p>
            <p className="font-mono text-[18px] leading-[26px] font-semibold text-light-on-surface tabular-nums">
              {formatBaht(payableAmount)}
            </p>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSendToKitchen}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.98] transition-all duration-120 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <CookingPot className="w-4 h-4" aria-hidden="true" />
              <span className="text-[14px] font-semibold">ส่งเข้าครัว</span>
            </button>
            <button
              type="button"
              onClick={handleOpenPayment}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded bg-light-secondary text-light-on-secondary hover:opacity-90 active:scale-[0.98] transition-all duration-120 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span className="text-[14px] font-semibold">จ่าย QR</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Sheets */}
      <DishDetailSheet
        item={selectedDish}
        currentQty={selectedDish ? cart[selectedDish.id] ?? 0 : 0}
        currentOption={selectedDish ? options[selectedDish.id] : undefined}
        currentNote={selectedDish ? notes[selectedDish.id] : undefined}
        onClose={() => setSelectedDish(null)}
        onSave={handleSaveDishDetail}
      />

      <CartOrderSheet
        open={cartSheetOpen}
        table={table}
        cartItems={cartEntries}
        orders={orders}
        cartTotal={cartTotal}
        grandTotal={payableAmount}
        onClose={() => setCartSheetOpen(false)}
        onChangeQty={handleChangeQty}
        onClearCart={handleClearCart}
        onSendToKitchen={handleSendToKitchen}
        onOpenPayment={handleOpenPayment}
      />

      <PromptPayModal
        open={paymentModalOpen}
        table={table}
        amount={payableAmount}
        unpaidItemsCount={payableCount}
        orders={orders}
        paid={paymentConfirmed}
        onClose={() => setPaymentModalOpen(false)}
        onConfirmPaid={handleConfirmPaid}
        onStartNewOrder={handleStartNewOrder}
      />

      <TablePickerModal
        open={tablePickerOpen}
        currentTable={table}
        onClose={() => setTablePickerOpen(false)}
        onSelect={(newTable) => {
          setTable(newTable);
          showToast(`เปลี่ยนเป็นโต๊ะ ${newTable} แล้ว`);
        }}
      />
    </div>
  );
}
