'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Minus, Plus, CookingPot, QrCode, CheckCircle2, Trash2, Clock } from 'lucide-react';
import type { KitchenOrder, MenuItem } from '@/lib/menu-data';
import { formatBaht } from '@/lib/menu-data';

interface CartOrderSheetProps {
  open: boolean;
  table: string;
  cartItems: Array<{
    item: MenuItem;
    qty: number;
    option?: string;
    note?: string;
  }>;
  orders: KitchenOrder[];
  cartTotal: number;
  grandTotal: number;
  onClose: () => void;
  onChangeQty: (id: number, delta: number) => void;
  onClearCart: () => void;
  onSendToKitchen: () => void;
  onOpenPayment: () => void;
}

export default function CartOrderSheet({
  open,
  table,
  cartItems,
  orders,
  cartTotal,
  grandTotal,
  onClose,
  onChangeQty,
  onClearCart,
  onSendToKitchen,
  onOpenPayment,
}: CartOrderSheetProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const unpaidOrders = orders.filter((o) => !o.paid);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-light-inverse-surface/60 flex items-end sm:items-center justify-center sm:p-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-sheet-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-light-surface-container-lowest rounded-t-2xl sm:rounded-lg border border-light-outline-variant shadow-xl max-h-[88vh] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <header className="px-5 py-4 border-b border-light-outline-variant flex items-center justify-between shrink-0">
              <div>
                <h2 id="cart-sheet-title" className="text-[18px] font-semibold text-light-on-surface">
                  รายการที่เลือก · โต๊ะ {table}
                </h2>
                <p className="text-[13px] text-light-on-surface-variant">
                  ตรวจสอบรายการก่อนส่งเข้าครัวหรือชำระเงิน
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิดตะกร้า"
                className="p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>

            {/* Body */}
            <div className="p-5 space-y-6 overflow-y-auto flex-1">
              {/* Current Draft Cart */}
              <section>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-[15px] font-semibold text-light-on-surface">
                    รายการใหม่ในตะกร้า
                  </h3>
                  {cartItems.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="inline-flex items-center gap-1 text-[13px] text-light-secondary hover:underline"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>ล้างตะกร้า</span>
                    </button>
                  )}
                </div>

                {cartItems.length === 0 ? (
                  <div className="rounded bg-light-surface-container-low p-4 text-center text-[14px] text-light-on-surface-variant">
                    ยังไม่มีรายการใหม่ในตะกร้า
                  </div>
                ) : (
                  <ul className="divide-y divide-light-outline-variant/60 border border-light-outline-variant rounded-md overflow-hidden">
                    {cartItems.map(({ item, qty, option, note }) => (
                      <li key={item.id} className="p-3 bg-light-surface-container-lowest flex items-center justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="text-[15px] font-semibold text-light-on-surface truncate">
                            {item.name}
                          </p>
                          {(option || note) && (
                            <p className="text-[12px] text-light-on-surface-variant truncate mt-0.5">
                              {[option, note].filter(Boolean).join(' · ')}
                            </p>
                          )}
                          <p className="font-mono text-[13px] font-semibold text-light-secondary tabular-nums mt-0.5">
                            {formatBaht(item.price * qty)}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onChangeQty(item.id, -1)}
                            aria-label={`ลดจำนวน ${item.name}`}
                            className="w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface flex items-center justify-center hover:bg-light-surface-container"
                          >
                            <Minus className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <span className="font-mono text-[14px] font-semibold w-6 text-center tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onChangeQty(item.id, 1)}
                            aria-label={`เพิ่ม ${item.name}`}
                            className="w-8 h-8 rounded-full border border-light-primary bg-light-primary text-light-on-primary flex items-center justify-center hover:bg-light-primary-container"
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {/* Previously Sent Kitchen Orders */}
              {orders.length > 0 && (
                <section>
                  <h3 className="text-[15px] font-semibold text-light-on-surface mb-3">
                    ออเดอร์ที่ส่งเข้าครัวแล้ว ({orders.length})
                  </h3>
                  <div className="space-y-3">
                    {orders.map((order) => (
                      <div
                        key={order.orderNumber}
                        className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-3"
                      >
                        <div className="flex items-center justify-between gap-2 pb-2 border-b border-light-outline-variant/60">
                          <div className="flex items-center gap-2 text-[13px]">
                            <span className="font-mono font-semibold text-light-on-surface">
                              {order.orderNumber}
                            </span>
                            <span aria-hidden="true" className="text-light-outline">·</span>
                            <span className="text-light-on-surface-variant flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                              {order.timestamp}
                            </span>
                          </div>
                          <span
                            className={`text-[12px] font-semibold inline-flex items-center gap-1 ${
                              order.paid ? 'text-success' : 'text-light-primary'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            {order.paid ? 'ชำระแล้ว' : 'กำลังจัดเตรียม'}
                          </span>
                        </div>
                        <ul className="mt-2 space-y-1">
                          {order.items.map((line, idx) => (
                            <li key={`${order.orderNumber}-${line.itemId}-${idx}`} className="flex items-baseline justify-between text-[13px]">
                              <span className="text-light-on-surface truncate pr-2">
                                {line.qty}× {line.name}
                                {line.option ? ` (${line.option})` : ''}
                              </span>
                              <span className="font-mono text-light-on-surface-variant tabular-nums shrink-0">
                                {formatBaht(line.price * line.qty)}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-2 pt-1.5 border-t border-light-outline-variant/60 flex justify-between text-[13px] font-semibold">
                          <span>ยอดบิลนี้</span>
                          <span className="font-mono text-light-secondary tabular-nums">
                            {formatBaht(order.total)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Footer */}
            <footer className="p-4 border-t border-light-outline-variant bg-light-surface-container-lowest space-y-3 shrink-0">
              <div className="flex items-center justify-between text-[14px]">
                <span className="text-light-on-surface-variant">
                  {unpaidOrders.length > 0
                    ? `ยอดค้างชำระรวม (ตะกร้า + ${unpaidOrders.length} ออเดอร์)`
                    : 'ยอดรวมตะกร้าปัจจุบัน'}
                </span>
                <span className="font-mono text-[18px] font-semibold text-light-on-surface tabular-nums">
                  {formatBaht(unpaidOrders.length > 0 ? grandTotal : cartTotal)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={cartItems.length === 0}
                  onClick={() => {
                    onSendToKitchen();
                    onClose();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-light-primary text-light-on-primary text-[14px] font-semibold hover:bg-light-primary-container disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <CookingPot className="w-4 h-4" aria-hidden="true" />
                  <span>ส่งเข้าครัว</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPayment();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-light-secondary text-light-on-secondary text-[14px] font-semibold hover:opacity-90 transition-opacity"
                >
                  <QrCode className="w-4 h-4" aria-hidden="true" />
                  <span>จ่าย QR</span>
                </button>
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
