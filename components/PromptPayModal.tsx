'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, BadgeCheck, CookingPot, ReceiptText, Copy, Check } from 'lucide-react';
import type { KitchenOrder } from '@/lib/menu-data';
import { formatBaht } from '@/lib/menu-data';

interface PromptPayModalProps {
  open: boolean;
  table: string;
  amount: number;
  unpaidItemsCount: number;
  orders: KitchenOrder[];
  paid: boolean;
  onClose: () => void;
  onConfirmPaid: () => void;
  onStartNewOrder: () => void;
}

export default function PromptPayModal({
  open,
  table,
  amount,
  unpaidItemsCount,
  orders,
  paid,
  onClose,
  onConfirmPaid,
  onStartNewOrder,
}: PromptPayModalProps) {
  const [copied, setCopied] = useState(false);
  const promptPayId = '081-234-5678';

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCopied(false);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleClose = () => {
    setCopied(false);
    onClose();
  };

  const handleCopyPromptPay = async () => {
    try {
      await navigator.clipboard.writeText(promptPayId.replaceAll('-', ''));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-light-inverse-surface/60 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-modal-title"
            aria-describedby="qr-modal-desc"
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-6 max-w-sm w-full shadow-xl max-h-[92vh] overflow-y-auto"
          >
            <header className="flex items-start justify-between gap-2 mb-4">
              <div>
                <h2 id="qr-modal-title" className="text-[18px] leading-[26px] font-semibold text-light-on-surface">
                  สแกน QR ชำระเงิน
                </h2>
                <p id="qr-modal-desc" className="text-[14px] leading-[20px] text-light-on-surface-variant">
                  พร้อมเพย์ (PromptPay) · โต๊ะ {table}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="ปิดหน้าต่าง"
                className="p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>

            <div className="flex flex-col items-center gap-4 mb-5">
              {/* PromptPay Header Badge */}
              <div className="w-full rounded bg-light-primary text-light-on-primary py-2 px-4 text-center">
                <span className="text-[14px] font-semibold">Thai QR Payment · พอใจ คาเฟ่</span>
              </div>

              {/* Crisp SVG QR Code faithfully matching Stitch design */}
              <div className="p-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
                <svg
                  width="168"
                  height="168"
                  viewBox="0 0 168 168"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="QR Code ชำระเงินพร้อมเพย์"
                >
                  <rect width="168" height="168" fill="#FFFFFF" />
                  <rect x="12" y="12" width="42" height="42" stroke="#142450" strokeWidth="6" />
                  <rect x="24" y="24" width="18" height="18" fill="#142450" />
                  <rect x="114" y="12" width="42" height="42" stroke="#142450" strokeWidth="6" />
                  <rect x="126" y="24" width="18" height="18" fill="#142450" />
                  <rect x="12" y="114" width="42" height="42" stroke="#142450" strokeWidth="6" />
                  <rect x="24" y="126" width="18" height="18" fill="#142450" />
                  <rect x="66" y="14" width="10" height="10" fill="#142450" />
                  <rect x="82" y="14" width="10" height="10" fill="#142450" />
                  <rect x="66" y="30" width="10" height="10" fill="#142450" />
                  <rect x="92" y="30" width="10" height="10" fill="#142450" />
                  <rect x="14" y="66" width="10" height="10" fill="#142450" />
                  <rect x="30" y="66" width="10" height="10" fill="#142450" />
                  <rect x="46" y="66" width="10" height="10" fill="#142450" />
                  <rect x="66" y="66" width="36" height="36" rx="4" fill="#AE2F26" />
                  <rect x="76" y="76" width="16" height="16" fill="#FFFFFF" />
                  <rect x="114" y="66" width="10" height="10" fill="#142450" />
                  <rect x="130" y="66" width="10" height="10" fill="#142450" />
                  <rect x="146" y="66" width="10" height="10" fill="#142450" />
                  <rect x="14" y="82" width="10" height="10" fill="#142450" />
                  <rect x="46" y="82" width="10" height="10" fill="#142450" />
                  <rect x="114" y="82" width="10" height="10" fill="#142450" />
                  <rect x="146" y="82" width="10" height="10" fill="#142450" />
                  <rect x="66" y="114" width="10" height="10" fill="#142450" />
                  <rect x="82" y="114" width="10" height="10" fill="#142450" />
                  <rect x="98" y="114" width="10" height="10" fill="#142450" />
                  <rect x="114" y="114" width="10" height="10" fill="#142450" />
                  <rect x="130" y="114" width="26" height="10" fill="#142450" />
                  <rect x="66" y="130" width="10" height="26" fill="#142450" />
                  <rect x="82" y="130" width="26" height="10" fill="#142450" />
                  <rect x="114" y="130" width="10" height="26" fill="#142450" />
                  <rect x="138" y="130" width="18" height="26" fill="#142450" />
                  <rect x="82" y="146" width="26" height="10" fill="#142450" />
                </svg>
              </div>

              {/* PromptPay number copy helper */}
              <div className="flex items-center gap-2 text-[13px] text-light-on-surface-variant">
                <span className="font-mono tabular-nums">PromptPay {promptPayId}</span>
                <button
                  type="button"
                  onClick={handleCopyPromptPay}
                  aria-label="คัดลอกหมายเลขพร้อมเพย์"
                  className="inline-flex items-center gap-1 text-light-primary hover:underline font-medium"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                      <span className="text-success">คัดลอกแล้ว</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>คัดลอก</span>
                    </>
                  )}
                </button>
              </div>

              {/* Amount breakdown box */}
              <div className="w-full rounded bg-light-surface-container-low p-3 space-y-1.5">
                <div className="flex items-center justify-between text-[13px] text-light-on-surface-variant">
                  <span>จำนวนทั้งหมด</span>
                  <span className="font-mono tabular-nums">{unpaidItemsCount} รายการ</span>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-light-outline-variant/60">
                  <span className="text-[14px] text-light-on-surface-variant">ยอดที่ต้องชำระ</span>
                  <span className="font-mono text-[22px] leading-[30px] font-semibold text-light-secondary tabular-nums">
                    {formatBaht(amount)}
                  </span>
                </div>
              </div>

              {orders.length > 0 && (
                <div className="w-full rounded border border-light-outline-variant/70 px-3 py-2 text-[12px] text-light-on-surface-variant flex items-center gap-2">
                  <ReceiptText className="w-4 h-4 shrink-0 text-light-primary" aria-hidden="true" />
                  <span className="truncate">
                    รวมบิล {orders.filter((o) => !o.paid).length > 0 ? orders.filter((o) => !o.paid).map((o) => o.orderNumber).join(', ') : orders.map((o) => o.orderNumber).join(', ')}
                  </span>
                </div>
              )}

              {paid && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full rounded bg-success-container text-on-success-container p-2.5 flex items-center justify-center gap-2"
                >
                  <BadgeCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-[14px] font-semibold">ชำระเงินสำเร็จ ขอบคุณที่ใช้บริการครับ</span>
                </motion.div>
              )}

              {!paid && amount === 0 && (
                <div className="w-full rounded bg-warning-container text-on-warning-container p-2.5 flex items-center justify-center gap-2 text-[13px]">
                  <CookingPot className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>กรุณาเลือกเมนูอาหารก่อนชำระเงิน</span>
                </div>
              )}
            </div>

            <footer className="flex items-center justify-end gap-2">
              {paid ? (
                <>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-4 py-2 rounded border border-light-outline-variant text-light-on-surface text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors"
                  >
                    ปิด
                  </button>
                  <button
                    type="button"
                    onClick={onStartNewOrder}
                    className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-[14px] font-semibold hover:bg-light-primary-container transition-colors"
                  >
                    เริ่มสั่งโต๊ะใหม่
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-4 py-2 rounded border border-light-outline-variant text-light-on-surface text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors"
                  >
                    ปิด
                  </button>
                  <button
                    type="button"
                    disabled={amount === 0}
                    onClick={onConfirmPaid}
                    className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-[14px] font-semibold hover:bg-light-primary-container disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    แจ้งโอนเงินแล้ว
                  </button>
                </>
              )}
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
