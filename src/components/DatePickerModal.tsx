"use client";

import { useMemo, useState } from "react";
import Modal from "@/components/Modal";
import Button from "@/components/Button";

export default function DatePickerModal({ isOpen, onClose, onSelect }: { isOpen: boolean; onClose: () => void; onSelect: (date: string) => void }) {
  const [monthOffset, setMonthOffset] = useState(0);

  const { monthName, year, days } = useMemo(() => {
    const base = new Date();
    const current = new Date(base.getFullYear(), base.getMonth() + monthOffset, 1);
    const lastDay = new Date(current.getFullYear(), current.getMonth() + 1, 0).getDate();

    const daysList = Array.from({ length: lastDay }, (_, i) => i + 1);

    return {
      monthName: current.toLocaleString("en", { month: "long" }),
      year: current.getFullYear(),
      days: daysList
    };
  }, [monthOffset]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Select your visit date">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setMonthOffset((v) => v - 1)}>Previous</Button>
          <p className="font-semibold">{monthName} {year}</p>
          <Button variant="ghost" onClick={() => setMonthOffset((v) => v + 1)}>Next</Button>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {days.map((day) => {
            const date = new Date(new Date().getFullYear(), new Date().getMonth() + monthOffset, day);
            const formatted = date.toISOString().split("T")[0];
            return (
              <button
                key={formatted}
                type="button"
                onClick={() => {
                  onSelect(formatted);
                  onClose();
                }}
                className="rounded-lg border border-slate-200 py-2 text-sm hover:border-brand hover:text-brand"
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
