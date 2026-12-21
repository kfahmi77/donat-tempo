"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { MagnifyingGlass, Minus, Plus, X } from "@phosphor-icons/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductDetailDialog } from "@/components/product-detail-dialog";
import { useCart } from "@/context/cart-context";
import {
  formatIDR,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from "@/data/menu";
import { cn } from "cn";

export function MenuSection() {
  const { addSingle, getSingleQty, updateSingleQty } = useCart();
  const reduceMotion = useReducedMotion();

  const [category, setCategory] = useState<"semua" | MenuCategory>("semua");
  const [search, setSearch] = useState("");
  const [onlyNutFree, setOnlyNutFree] = useState(false);
  const [onlyLowSugar, setOnlyLowSugar] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (category !== "semua" && item.category !== category) return false;
      if (onlyNutFree && !item.nutFree) return false;
      if (onlyLowSugar && !item.lowSugar) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.shortDesc.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, search, onlyNutFree, onlyLowSugar]);

  const resetFilters = () => {
    setCategory("semua");
    setSearch("");
    setOnlyNutFree(false);
    setOnlyLowSugar(false);
  };

  return (
    <section id="menu" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Menu Hari Ini
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Tiga keluarga adonan utama dan minuman pendamping, dibuat segar
              setiap pagi di dapur Cipete.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              size="sm"
              variant={onlyNutFree ? "soft" : "outline"}
              onClick={() => setOnlyNutFree((prev) => !prev)}
              aria-pressed={onlyNutFree}
            >
              Tanpa Kacang
            </Button>
            <Button
              type="button"
              size="sm"
              variant={onlyLowSugar ? "soft" : "outline"}
              onClick={() => setOnlyLowSugar((prev) => !prev)}
              aria-pressed={onlyLowSugar}
            >
              Rendah Manis
            </Button>

            <div className="relative w-full sm:w-52">
              <label htmlFor="menu-search" className="sr-only">
                Cari varian donat atau minuman
              </label>
              <MagnifyingGlass
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="menu-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari rasa..."
                className="h-9 rounded-full border-border bg-card pl-9 pr-8"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Hapus pencarian"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
                >
                  <X size={13} weight="bold" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Underline editorial category navigation */}
        <div className="relative mt-8">
          <div className="overflow-x-auto pr-8 sm:pr-0">
            <Tabs
              value={category}
              onValueChange={(val) => {
                if (typeof val === "string") {
                  setCategory(val as "semua" | MenuCategory);
                }
              }}
            >
              <TabsList className="w-max min-w-full justify-start gap-5 sm:gap-6">
                {MENU_CATEGORIES.map((cat) => (
                  <TabsTrigger key={cat.value} value={cat.value}>
                    {cat.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-background to-transparent sm:hidden"
          />
        </div>

        {filteredItems.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center border-y border-dashed border-border py-20 text-center">
            <p className="font-display text-xl font-semibold text-foreground">
              Tidak ada varian yang cocok
            </p>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Coba hapus kata kunci pencarian atau tampilkan semua kategori
              menu harian kami.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-6"
              onClick={resetFilters}
            >
              Reset Filter
            </Button>
          </div>
        ) : (
          /* Frameless Editorial Lookbook Grid */
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => {
              const qtyInCart = getSingleQty(item.id);
              return (
                <motion.article
                  key={item.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface text-left focus-visible:outline-none"
                    aria-label={`Lihat detail ${item.name}`}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">
                        {item.categoryLabel}
                        {item.isFavorite ? " / Favorit" : ""}
                      </span>
                      <span className="font-mono text-sm font-semibold text-foreground tabular-nums">
                        {formatIDR(item.price)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="mt-1.5 text-left"
                    >
                      <h3 className="font-display text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-primary-text">
                        {item.name}
                      </h3>
                    </button>

                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {item.shortDesc}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/80 pt-4 mt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="cursor-pointer text-xs font-semibold text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                      >
                        Lihat Detail
                      </button>

                      {qtyInCart === 0 ? (
                        <Button
                          type="button"
                          size="sm"
                          variant="default"
                          onClick={() => {
                            addSingle(item.id, 1);
                            toast.success(`${item.name} masuk keranjang`);
                          }}
                        >
                          <Plus size={14} weight="bold" aria-hidden="true" />
                          <span>Tambah</span>
                        </Button>
                      ) : (
                        <div className="inline-flex h-8.5 items-center rounded-full border border-primary/35 bg-accent-soft px-1">
                          <button
                            type="button"
                            onClick={() =>
                              updateSingleQty(item.id, qtyInCart - 1)
                            }
                            aria-label={`Kurangi ${item.name}`}
                            className={cn(
                              "inline-flex size-6.5 cursor-pointer items-center justify-center rounded-full text-primary-text transition-colors hover:bg-primary/15"
                            )}
                          >
                            <Minus size={13} weight="bold" aria-hidden="true" />
                          </button>
                          <span className="w-6 text-center font-mono text-xs font-semibold text-primary-text tabular-nums">
                            {qtyInCart}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateSingleQty(item.id, qtyInCart + 1)
                            }
                            aria-label={`Tambah ${item.name}`}
                            className="inline-flex size-6.5 cursor-pointer items-center justify-center rounded-full text-primary-text transition-colors hover:bg-primary/15"
                          >
                            <Plus size={13} weight="bold" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      <ProductDetailDialog
        item={selectedItem}
        open={selectedItem !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null);
        }}
      />
    </section>
  );
}
