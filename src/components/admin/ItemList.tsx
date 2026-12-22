"use client";

import { ArrowDown, ArrowUp, GripVertical, Search } from "lucide-react";
import Link from "next/link";
import { Reorder, useDragControls } from "framer-motion";
import { useEffect, useRef, useState, useTransition } from "react";

import EmptyState from "@/components/admin/EmptyState";
import SmartImage from "@/components/images/SmartImage";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import type { ImageKey } from "@/lib/images";
import { cn } from "@/lib/utils";

type Id = string | number;

export type ItemRow<T extends Id = Id> = {
  id: T;
  title: string;
  subtitle: string;
  badge?: string;
  picture?: { src: string } | { slot: ImageKey };
  /** Round picture (people) or a 4:3 thumbnail (articles) */
  round?: boolean;
  live: boolean;
};

/**
 * A list of things to edit: search, a published switch on each row, and
 * drag to reorder when the order matters on the site.
 */
export default function ItemList<T extends Id>({
  rows,
  editBase,
  noun,
  reorder,
  setLive,
  empty,
}: {
  rows: ItemRow<T>[];
  editBase: string;
  noun: string;
  reorder?: (ids: T[]) => Promise<void>;
  setLive: (id: T, live: boolean) => Promise<void>;
  empty: { title: string; text: string };
}) {
  const [items, setItems] = useState(rows);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [, start] = useTransition();
  const savedOrder = useRef(rows.map((row) => row.id).join());

  useEffect(() => {
    setItems(rows);
    savedOrder.current = rows.map((row) => row.id).join();
  }, [rows]);

  const filtering = Boolean(query.trim());
  const sortable = Boolean(reorder) && !filtering;
  const visible = items.filter((row) => `${row.title} ${row.subtitle}`.toLowerCase().includes(query.trim().toLowerCase()));

  const save = (next: ItemRow<T>[]) => {
    if (!reorder) return;
    const order = next.map((row) => row.id);
    if (order.join() === savedOrder.current) return;
    start(async () => {
      try {
        await reorder(order);
        savedOrder.current = order.join();
        setMessage("Order saved");
      } catch {
        setItems(rows);
        setMessage("The new order didn't save. Try again.");
      }
    });
  };

  const move = (index: number, step: number) => {
    const next = [...items];
    const [row] = next.splice(index, 1);
    next.splice(index + step, 0, row);
    setItems(next);
    save(next);
  };

  const toggle = (row: ItemRow<T>) => {
    const live = !row.live;
    const apply = (value: boolean) => setItems((list) => list.map((item) => (item.id === row.id ? { ...item, live: value } : item)));
    apply(live);
    start(async () => {
      try {
        await setLive(row.id, live);
        setMessage(live ? `${row.title} is on the site` : `${row.title} is hidden from the site`);
      } catch {
        apply(row.live);
        setMessage("That didn't save. Try again.");
      }
    });
  };

  return (
    <>
      {items.length > 5 && (
        <div className="relative mb-3">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-label={`Search ${noun}`} placeholder={`Search ${noun}`} className="pl-11" />
        </div>
      )}
      <p role="status" className="mb-2 min-h-5 px-1 text-xs text-muted">
        {message || (filtering ? `${visible.length} of ${items.length}` : reorder ? "Drag to change the order on the site. The switch shows or hides one." : "The switch shows or hides one on the site.")}
      </p>

      {visible.length === 0 ? (
        <EmptyState slot="adminEmptyProjects" title={items.length ? "No matches" : empty.title} text={items.length ? "Try another search." : empty.text} />
      ) : (
        <Reorder.Group axis="y" values={visible} onReorder={(next) => sortable && setItems(next)} className="space-y-2">
          {visible.map((row, index) => (
            <Row
              key={row.id}
              row={row}
              editBase={editBase}
              sortable={sortable}
              first={index === 0}
              last={index === visible.length - 1}
              onDrop={() => save(items)}
              onMove={(step) => move(index, step)}
              onToggle={() => toggle(row)}
            />
          ))}
        </Reorder.Group>
      )}
    </>
  );
}

function Row<T extends Id>({
  row,
  editBase,
  sortable,
  first,
  last,
  onDrop,
  onMove,
  onToggle,
}: {
  row: ItemRow<T>;
  editBase: string;
  sortable: boolean;
  first: boolean;
  last: boolean;
  onDrop: () => void;
  onMove: (step: number) => void;
  onToggle: () => void;
}) {
  const controls = useDragControls();
  const arrow = "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-surface hover:text-ink disabled:opacity-25";

  return (
    <Reorder.Item
      value={row}
      dragListener={false}
      dragControls={controls}
      onDragEnd={onDrop}
      className="relative flex items-center gap-3 rounded-card border border-line bg-bg p-2.5 pr-3"
    >
      {sortable && (
        <span onPointerDown={(event) => controls.start(event)} aria-hidden="true" className="chrome flex h-11 w-6 shrink-0 cursor-grab touch-none items-center justify-center text-muted active:cursor-grabbing">
          <GripVertical size={18} />
        </span>
      )}
      <Link href={`${editBase}/${row.id}`} className="flex min-w-0 flex-1 items-center gap-3">
        {row.picture ? (
          <SmartImage
            {...row.picture}
            alt=""
            ratio={row.round ? "1/1" : "4/3"}
            reveal={false}
            sizes="80px"
            className={cn("shrink-0", row.round ? "w-12 rounded-full sm:w-14" : "w-16 rounded-field sm:w-20")}
          />
        ) : (
          <span aria-hidden="true" className={cn("flex shrink-0 items-center justify-center bg-surface text-sm font-semibold text-muted", row.round ? "h-12 w-12 rounded-full sm:h-14 sm:w-14" : "h-12 w-16 rounded-field sm:h-15 sm:w-20")}>
            {row.title.trim().charAt(0).toUpperCase()}
          </span>
        )}
        <span className="min-w-0">
          <span className={cn("line-clamp-2 text-sm font-semibold sm:line-clamp-1", !row.live && "text-muted")}>{row.title}</span>
          <span className="mt-0.5 block truncate text-xs text-muted">{row.subtitle}</span>
        </span>
      </Link>
      {row.badge && <Badge className="hidden md:inline-flex">{row.badge}</Badge>}
      {sortable && (
        <span className="hidden sm:flex">
          <button type="button" disabled={first} onClick={() => onMove(-1)} aria-label={`Move ${row.title} up`} className={arrow}>
            <ArrowUp size={16} aria-hidden="true" />
          </button>
          <button type="button" disabled={last} onClick={() => onMove(1)} aria-label={`Move ${row.title} down`} className={arrow}>
            <ArrowDown size={16} aria-hidden="true" />
          </button>
        </span>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={row.live}
        aria-label={`On the site: ${row.title}`}
        onClick={onToggle}
        className="flex h-11 w-[52px] shrink-0 cursor-pointer items-center justify-center rounded-full"
      >
        <span className={cn("relative h-[30px] w-[50px] rounded-full transition-colors", row.live ? "bg-brand" : "bg-line")}>
          <span className={cn("absolute left-0.5 top-0.5 h-[26px] w-[26px] rounded-full bg-white shadow-soft transition-transform", row.live && "translate-x-5")} />
        </span>
      </button>
    </Reorder.Item>
  );
}
