"use client";

import { ArrowDown, ArrowUp, GripVertical, Search } from "lucide-react";
import Link from "next/link";
import { Reorder, useDragControls } from "framer-motion";
import { useEffect, useRef, useState, useTransition } from "react";

import EmptyState from "@/components/admin/EmptyState";
import SmartImage from "@/components/images/SmartImage";
import { Badge } from "@/components/ui/Badge";
import { Input, Select } from "@/components/ui/Input";
import { reorderProjects, setProjectStatus } from "@/lib/admin/actions";
import { cn } from "@/lib/utils";

type Row = { id: number; slug: string; title: string; label: string; images: string[]; status: "draft" | "published"; service: string; type: string };

export default function ProjectList({ rows, services, initialStatus }: { rows: Row[]; services: string[]; initialStatus: string }) {
  const [items, setItems] = useState(rows);
  const [query, setQuery] = useState("");
  const [service, setService] = useState("");
  const [status, setStatus] = useState(initialStatus);
  const [message, setMessage] = useState("");
  const [, start] = useTransition();
  const savedOrder = useRef(rows.map((row) => row.id).join());

  useEffect(() => {
    setItems(rows);
    savedOrder.current = rows.map((row) => row.id).join();
  }, [rows]);

  const filtering = Boolean(query || service || status);
  const visible = items.filter(
    (row) =>
      (!service || row.service === service) &&
      (!status || row.status === status) &&
      `${row.title} ${row.label}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const save = (next: Row[]) => {
    const order = next.map((row) => row.id);
    if (order.join() === savedOrder.current) return;
    start(async () => {
      try {
        await reorderProjects(order);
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

  const toggle = (row: Row) => {
    const published = row.status !== "published";
    const apply = (value: Row["status"]) => setItems((list) => list.map((item) => (item.id === row.id ? { ...item, status: value } : item)));
    apply(published ? "published" : "draft");
    start(async () => {
      try {
        await setProjectStatus(row.id, published);
        setMessage(published ? `${row.title} is live` : `${row.title} is hidden from the site`);
      } catch {
        apply(row.status);
        setMessage("That didn't save. Try again.");
      }
    });
  };

  return (
    <>
      <div className="mb-3 grid grid-cols-2 gap-2 lg:grid-cols-[1fr_200px_170px]">
        <div className="relative col-span-2 lg:col-span-1">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search projects" placeholder="Search projects" className="pl-11" />
        </div>
        <Select value={service} onChange={(event) => setService(event.target.value)} aria-label="Filter by service">
          <option value="">All services</option>
          {services.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </Select>
        <Select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status">
          <option value="">Any status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </Select>
      </div>
      <p role="status" className="mb-2 min-h-5 px-1 text-xs text-muted">
        {message || (filtering ? `${visible.length} of ${items.length}. Clear the filters to change the order.` : "Drag to change the order on the site.")}
      </p>

      {visible.length === 0 ? (
        <EmptyState slot="adminEmptyProjects" title={items.length ? "No matches" : "No projects yet"} text={items.length ? "Try another search or clear the filters." : "Add your first project to show it on the site."} />
      ) : (
        <Reorder.Group axis="y" values={visible} onReorder={(next) => !filtering && setItems(next)} className="space-y-2">
          {visible.map((row, index) => (
            <ProjectRow
              key={row.id}
              row={row}
              sortable={!filtering}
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

function ProjectRow({
  row,
  sortable,
  first,
  last,
  onDrop,
  onMove,
  onToggle,
}: {
  row: Row;
  sortable: boolean;
  first: boolean;
  last: boolean;
  onDrop: () => void;
  onMove: (step: number) => void;
  onToggle: () => void;
}) {
  const controls = useDragControls();
  const live = row.status === "published";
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
      <Link href={`/admin/projects/${row.id}`} className="flex min-w-0 flex-1 items-center gap-3">
        <SmartImage src={row.images[0]} alt="" ratio="4/3" reveal={false} sizes="80px" className="w-16 shrink-0 rounded-field sm:w-20" />
        <span className="min-w-0">
          <span className="line-clamp-2 text-sm font-semibold sm:line-clamp-1">{row.title}</span>
          <span className="mt-0.5 block truncate text-xs text-muted">{row.service}</span>
        </span>
      </Link>
      <Badge className="hidden md:inline-flex">{row.type}</Badge>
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
        aria-checked={live}
        aria-label={`Published: ${row.title}`}
        onClick={onToggle}
        className="flex h-11 w-[52px] shrink-0 cursor-pointer items-center justify-center rounded-full"
      >
        <span className={cn("relative h-[30px] w-[50px] rounded-full transition-colors", live ? "bg-brand" : "bg-line")}>
          <span className={cn("absolute left-0.5 top-0.5 h-[26px] w-[26px] rounded-full bg-white shadow-soft transition-transform", live && "translate-x-5")} />
        </span>
      </button>
    </Reorder.Item>
  );
}
