"use client";

import { useState } from "react";
import { faqItems } from "@/data/faq";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const activeIndex = openIndex ?? 0;
  const activeItem = faqItems[activeIndex];

  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      {/* =========================================================
          AMBIENT BACKGROUND
      ========================================================== */}

      

      

      {/* Technical grid */}
      

      {/* =========================================================
          CONTENT
      ========================================================== */}

      <div
        className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16"
      >
        {/* =======================================================
            HEADER
        ======================================================== */}

        <div className="grid gap-8 lg:grid-cols-[0.45fr_1.55fr] lg:gap-14">
          {/* Meta */}
          <div className="flex items-start gap-3">
            <span className="mt-[6px] h-px w-8 bg-line" />

            <div>
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span className="absolute h-2 w-2 animate-ping rounded-full bg-muted" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-muted" />
                </span>

                <p className="text-caption font-medium text-muted">
                  {tx("home/FAQSection#faq-information", "FAQ / Information")}
                </p>
              </div>

              <p className="mt-3 max-w-[220px] text-caption leading-5 text-muted">
                {tx("home/FAQSection#clear-answers-to-the-questions-that-usua", "Clear answers to the questions that usually come before a project begins.")}
              </p>
            </div>
          </div>

          {/* Heading */}
          <div>
            <div className="flex items-end justify-between gap-6">
              <h2
                className="type-title max-w-5xl"
              >
                {tx("home/FAQSection#questions", "Questions,")}
                <span className="block text-muted">
                  {tx("home/FAQSection#answered-clearly", "answered clearly.")}
                </span>
              </h2>

              <span className="hidden shrink-0 pb-1 text-caption text-muted lg:block">
                {tx("home/FAQSection#imx-faq-001", "IMX / FAQ / 001")}
              </span>
            </div>

            <div className="mt-6 flex items-center justify-between gap-5">
              <p className="max-w-xl text-sm leading-6 text-muted sm:text-sm">
                {tx("home/FAQSection#a-few-things-you-may-want-to-know-before", "A few things you may want to know before starting a project with IMX.")}
              </p>

              <div className="hidden items-center gap-2 sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                <span className="text-caption text-muted">
                  {String(faqItems.length).padStart(2, "0")}{tx("home/FAQSection#answers", " answers")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* =======================================================
            FAQ SYSTEM
        ======================================================== */}

        <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          {/* =================================================
              ACCORDION
          ================================================== */}

          <div className="border-t border-line">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={item.number}
                  className="relative border-b border-line"
                >
                  {/* Olive active rail */}
                  <span
                    className={` absolute bottom-0 left-0 top-0 w-[2px] bg-line transition-all duration-500 ${
                        isOpen
                          ? "opacity-100"
                          : "opacity-0"
                      }
                    `}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="group flex w-full items-center gap-4 px-2 py-6 text-left transition-all duration-300 hover:bg-surface sm:gap-5 sm:py-7 sm:pl-4"
                  >
                    {/* Number */}
                    <span
                      className={` w-8 shrink-0 text-caption transition-colors duration-300 ${
                          isOpen
                            ? "text-brand"
                            : "text-muted"
                        }
                      `}
                    >
                      {item.number}
                    </span>

                    {/* Question */}
                    <span
                      className={` flex-1 text-sm font-medium leading-6 transition-colors duration-300 sm:text-xl sm:leading-7 lg:text-xl ${
                          isOpen
                            ? "text-brand"
                            : "text-ink"
                        }
                      `}
                    >
                      {item.question}
                    </span>

                    {/* Icon */}
                    <span
                      aria-hidden="true"
                      className={` flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "border-on-brand/30 bg-brand text-on-brand"
                            : "border-line bg-surface text-muted group-hover:border-muted group-hover:text-brand"
                        }
                      `}
                    >
                      {isOpen ? (
                        <Minus size={14} />
                      ) : (
                        <Plus size={14} />
                      )}
                    </span>
                  </button>

                  {/* Answer */}
                  <div
                    className={` grid transition-[grid-template-rows,opacity] duration-400 ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }
                    `}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-[32px_1fr] gap-4 pb-7 pl-2 sm:grid-cols-[36px_1fr] sm:gap-5 sm:pl-4">
                        <span />

                        <p className="max-w-3xl pr-8 text-sm leading-7 text-muted sm:text-sm">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* =================================================
              3D KNOWLEDGE OBJECT
          ================================================== */}

          <div className="relative hidden min-h-[480px] items-center justify-center lg:flex">
            {/* Giant background number */}
            

            {/* Orbit */}
            <div
              aria-hidden="true"
              className="absolute h-[340px] w-[340px] rounded-full border border-line [transform:rotateX(67deg)rotateZ(-20deg)]"
            />

            <div
              aria-hidden="true"
              className="absolute h-[290px] w-[290px] rounded-full border border-line [transform:rotateY(65deg)rotateZ(18deg)]"
            />

            {/* Orbit points */}
            <span
              aria-hidden="true"
              className="absolute left-[calc(50%+155px)] top-[calc(50%-35px)] h-2 w-2 rounded-full bg-muted"
            />

            <span
              aria-hidden="true"
              className="absolute left-[calc(50%-165px)] top-[calc(50%+60px)] h-1.5 w-1.5 rounded-full bg-muted"
            />

            {/* 3D stage */}
            <div
              className="relative h-[245px] w-[245px] [perspective:1000px]"
            >
              {/* Back layer */}
              <div
                aria-hidden="true"
                className="absolute inset-[18px] rounded-card border border-line bg-surface [transform:translateZ(-65px)rotateX(7deg)rotateY(-8deg)]"
              />

              {/* Middle layer */}
              <div
                aria-hidden="true"
                className="absolute inset-[9px] rounded-card border border-line bg-surface shadow-soft [transform:translateZ(-30px)rotateX(7deg)rotateY(-8deg)]"
              />

              {/* Main object */}
              <div
                className="absolute inset-0 rounded-card border border-line bg-surface shadow-soft [transform-style:preserve-3d] [transform:rotateX(7deg)rotateY(-10deg)]"
              >
                {/* Top plane */}
                <div
                  aria-hidden="true"
                  className="absolute left-5 right-5 top-[-17px] h-5 rounded-t-field border border-line bg-surface [transform-origin:bottom] [transform:rotateX(90deg)]"
                />

                {/* Right plane */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-5 right-[-17px] top-5 w-5 rounded-r-field border border-line bg-surface [transform-origin:left] [transform:rotateY(90deg)]"
                />

                {/* Inner frame */}
                <div
                  aria-hidden="true"
                  className="absolute inset-5 rounded-card border border-line"
                />

                {/* Technical grid inside */}
                

                {/* Center ring */}
                <div
                  className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface [transform:translateZ(35px)]"
                >
                  <div
                    className="absolute h-16 w-16 rounded-full border border-line"
                  />

                  <div
                    className="h-3 w-3 rounded-full bg-bg shadow-soft"
                  />
                </div>

                {/* Labels */}
                <span className="absolute left-8 top-10 text-caption text-muted">
                  {tx("home/FAQSection#knowledge", "Knowledge")}
                </span>

                <span className="absolute bottom-10 right-8 text-caption text-muted">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(faqItems.length).padStart(2, "0")}
                </span>

                {/* Crosshair */}
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-5 h-8 w-px -translate-x-1/2 bg-line"
                />

                <span
                  aria-hidden="true"
                  className="absolute bottom-5 left-1/2 h-8 w-px -translate-x-1/2 bg-line"
                />
              </div>
            </div>

            {/* Floating active question */}
            <div
              className="absolute bottom-[8%] left-[2%] max-w-[220px] rounded-card border border-line bg-surface p-4 shadow-soft backdrop-blur-xl"
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-muted" />

                <span className="text-caption text-muted">
                  {tx("home/FAQSection#active-question", "Active question")}
                </span>
              </div>

              <p className="mt-2 line-clamp-2 text-caption font-medium leading-4 text-ink">
                {activeItem?.question}
              </p>
            </div>

            {/* Floating system label */}
            <div
              className="absolute right-[1%] top-[9%] flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-muted" />

              <span className="text-caption text-muted">
                {tx("home/FAQSection#information-clear", "Information / Clear")}
              </span>
            </div>
          </div>
        </div>

        {/* =======================================================
            MOBILE ACTIVE INFO
        ======================================================== */}

        <div className="mt-8 rounded-card border border-line bg-surface p-4 lg:hidden">
          <div className="flex items-center justify-between">
            <span className="text-caption text-muted">
              {tx("home/FAQSection#active", "Active / ")}{String(activeIndex + 1).padStart(2, "0")}
            </span>

            <ArrowUpRight size={14} className="text-ink" />
          </div>

          <p className="mt-3 text-caption leading-5 text-muted">
            {activeItem?.question}
          </p>
        </div>

        {/* =======================================================
            BOTTOM
        ======================================================== */}

        <div className="mt-10 flex items-center justify-between border-t border-line pt-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />

            <p className="text-caption text-muted">
              {tx("home/FAQSection#information-made-simple", "Information made simple")}
            </p>
          </div>

          <span className="text-caption text-muted">
            {tx("home/FAQSection#faq", "FAQ / ")}{String(faqItems.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
