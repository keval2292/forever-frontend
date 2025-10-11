import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Trash2, Plus, Minus } from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
}

/**
 * IntersectionObserver hook to efficiently detect when an element enters the viewport.
 * We use this for scroll-triggered reveals on long lists.
 */
function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) setInView(true);
      },
      { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.1, ...(options || {}) }
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, [options]);

  return { ref, inView } as const;
}

/** Quantity selector with custom "+/-" controls */
function QuantityControl({
  value,
  onChange,
  min = 1,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
}) {
  const canDecrement = value > min;
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex items-center gap-2 select-none" aria-label="Quantity selector">
      <motion.button
        type="button"
        aria-label="Decrease quantity"
        disabled={!canDecrement}
        onClick={() => canDecrement && onChange(value - 1)}
        whileHover={canDecrement && !prefersReducedMotion ? { scale: 1.05 } : undefined}
        whileTap={canDecrement && !prefersReducedMotion ? { scale: 0.95 } : undefined}
        className={
          "size-9 rounded-full border border-gray-300 inline-grid place-items-center transition " +
          (canDecrement
            ? "bg-white hover:bg-gray-50"
            : "bg-gray-100 opacity-50 pointer-events-none")
        }
      >
        <Minus className="h-4 w-4" />
      </motion.button>

      {/* Animated number pop on change */}
      <div className="w-6 text-center tabular-nums" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 6, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -6, opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
            className="inline-block"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>

      <motion.button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        whileHover={!prefersReducedMotion ? { scale: 1.05 } : undefined}
        whileTap={!prefersReducedMotion ? { scale: 0.95 } : undefined}
        className="size-9 rounded-full border border-gray-300 inline-grid place-items-center bg-white hover:bg-gray-50 transition"
      >
        <Plus className="h-4 w-4" />
      </motion.button>
    </div>
  );
}

/** Trash button with clear destructive affordance */
function DeleteButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Remove item"
      className="size-9 rounded-full inline-grid place-items-center bg-transparent border border-transparent hover:border-red-200 hover:bg-red-50 transition"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Trash2 className="h-4 w-4 text-gray-500 group-hover:text-red-600" />
    </motion.button>
  );
}

/** Single cart row */
function CartRow({
  item,
  onChangeQty,
  onDelete,
  index,
}: {
  item: CartItem;
  onChangeQty: (id: number, qty: number) => void;
  onDelete: (id: number) => void;
  index: number;
}) {
  // Scroll reveal for long lists (fade + slide from left)
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{
        opacity: inView ? 1 : 0,
        y: inView ? 0 : 16,
        x: inView ? 0 : -12,
      }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
      className="group flex flex-col md:flex-row items-center justify-between border-b pb-4 gap-4"
      style={{ willChange: "transform, opacity" }}
    >
      <div className="flex items-center gap-4 w-full md:w-auto">
        <motion.img
          src={item.image}
          alt={item.name}
          className="w-20 h-24 object-cover rounded-md"
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.05 * (index + 1) }}
          loading="lazy"
          decoding="async"
        />
        <div className="min-w-0">
          <h3 className="text-sm font-medium truncate max-w-[14rem] sm:max-w-xs">{item.name}</h3>
          <p className="text-sm text-gray-600">${item.price}</p>
          <div className="mt-2">
            <span className="inline-flex items-center justify-center rounded-full border px-2 py-1 text-xs font-medium bg-white">
              {item.size}
            </span>
          </div>
        </div>
      </div>

      <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-3">
        <QuantityControl value={item.quantity} onChange={(v) => onChangeQty(item.id, v)} />
        <DeleteButton onClick={() => onDelete(item.id)} />
      </div>
    </motion.div>
  );
}

const initialData: CartItem[] = [
  {
    id: 1,
    name: "Men Round Neck Pure Cotton T-shirt",
    price: 149,
    size: "L",
    quantity: 1,
    image: "https://picsum.photos/seed/1/200/300",
  },
  {
    id: 2,
    name: "Men Round Neck Pure Cotton T-shirt",
    price: 149,
    size: "L",
    quantity: 1,
    image: "https://picsum.photos/seed/2/200/300",
  },
];

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialData);

  // derived totals
  const subtotal = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cartItems]
  );
  const shipping = 10;
  const total = subtotal + shipping;

  // handlers
  const handleQuantityChange = (id: number, quantity: number) => {
    setCartItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, quantity: Math.max(1, quantity) } : it))
    );
  };

  const handleDeleteItem = (id: number) => {
    setCartItems((prev) => prev.filter((it) => it.id !== id));
  };

  const handleAddItem = () => {
    const nextId = (cartItems.at(-1)?.id || 0) + 1;
    const newItem: CartItem = {
      id: nextId,
      name: "New Cotton Tee",
      price: 129,
      size: "M",
      quantity: 1,
      image: `https://picsum.photos/seed/${nextId}/200/300`,
    };
    setCartItems((prev) => [
      // insert at top so you can see the add animation immediately
      newItem,
      ...prev,
    ]);
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <header className="mb-6">
        <h3 className="flex items-center text-2xl font-semibold">
          <span className="text-gray-400 font-normal">Your&nbsp;</span>
          <span className="text-black font-bold">CART</span>
          <span className="flex-1 ml-2 border-t border-black"></span>
        </h3>
        <div className="mt-4 flex gap-2">
          <Link to="/collections" className="ml-auto">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="rounded-full border px-4 py-2 text-sm bg-white hover:bg-gray-50">
              Continue shopping
            </motion.button>
          </Link>
        </div>
      </header>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-600">Your cart is empty.</p>
      ) : (
        <>
          {/* List with entrance stagger and item-level animations */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.05 } },
            }}
            className="space-y-4"
          >
            <AnimatePresence initial={false} mode="popLayout">
              {cartItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0, x: -40 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <CartRow
                    item={item}
                    index={i}
                    onChangeQty={handleQuantityChange}
                    onDelete={handleDeleteItem}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Totals */}
          <div className="mt-8 md:flex justify-end">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full md:w-1/3 space-y-2 pt-4 text-sm"
            >
              <h3 className="flex items-center text-lg font-semibold">
                <span className="text-gray-400 font-normal">CART&nbsp;</span>
                <span className="text-black font-bold">TOTALS</span>
                <span className="flex-1 ml-2 border-t  border-black"></span>
              </h3>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <Link to="/checkout">
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="mt-4 w-full bg-black text-white py-2 text-sm rounded-md hover:bg-gray-800 transition"
                >
                  Proceed to Checkout
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </>
      )}

      {/* Responsive layout notes:
          - On small screens, item content is stacked via md:flex-row switch above.
          - Controls remain consistent (buttons, animations) across breakpoints.
      */}
    </div>
  );
}
