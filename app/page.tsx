"use client";

/**
 * TECHNICAL LEARNING FOR USER:
 *
 * 1. State Management (`useState`):
 *    - `rows`: We store dynamic data (list of companies) in an array. State updates trigger a re-render.
 *    - `totalExp`: Derived state that updates whenever `rows` changes (via `useEffect`).
 *
 * 2. `useEffect` Hook:
 *    - This hook typically handles side effects. Here, we use it to recalculate the Total Experience
 *      automatically whenever the `rows` state changes. This ensures the total is always in sync.
 *
 * 3. Rendering Lists:
 *    - `{rows.map(...)}`: In React, we render lists by mapping over an array and returning JSX for each item.
 *    - `key`: React needs a unique `key` prop for each item in a list to optimize rendering and tracking. We use `row.id`.
 */

import { useState, useEffect } from "react";
import Card from "@/components/Card";
import {
  calculateExperience,
  addExperiences,
  formatDateDiffProfessional,
  DateDiff,
} from "@/utils/dateCalc";

interface ExpRow {
  id: number;
  company: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
}

export default function Home() {
  const [rows, setRows] = useState<ExpRow[]>([
    { id: 1, company: "", startDate: "", endDate: "", isCurrent: false },
  ]);
  const [totalExp, setTotalExp] = useState<DateDiff>({
    years: 0,
    months: 0,
    days: 0,
  });

  useEffect(() => {
    // Only access Date calculation on client if needed, but standard Date works anywhere.
    // However, new Date() is local time.
    const diffs = rows.map((row) => {
      const end = row.isCurrent
        ? new Date().toISOString().split("T")[0]
        : row.endDate;
      if (!row.startDate || (!end && !row.isCurrent))
        return { years: 0, months: 0, days: 0 };
      // Note: calculateExperience expects YYYY-MM-DD
      return calculateExperience(row.startDate, end, true);
    });
    setTotalExp(addExperiences(diffs));
  }, [rows]);

  const addRow = () => {
    setRows([
      ...rows,
      {
        id: Date.now(),
        company: "",
        startDate: "",
        endDate: "",
        isCurrent: false,
      },
    ]);
  };

  const updateRow = (id: number, field: keyof ExpRow, value: any) => {
    setRows(rows.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const removeRow = (id: number) => {
    setRows(rows.filter((r) => r.id !== id));
  };

  const getRowExp = (row: ExpRow) => {
    const end = row.isCurrent
      ? new Date().toISOString().split("T")[0]
      : row.endDate;
    if (!row.startDate || !end) return null;
    return formatDateDiffProfessional(
      calculateExperience(row.startDate, end, true)
    );
  };

  return (
    <div className='space-y-8 max-w-4xl mx-auto'>
      {/* Header / Total */}
      <div className='text-center space-y-4 mb-10'>
        <h1 className='text-4xl font-extrabold tracking-tight text-white sm:text-5xl'>
          <span className='text-primary'>Experience</span> Calculator
        </h1>
        <p className='text-muted max-w-lg mx-auto'>
          Enter your career timeline below to calculate your exact professional
          experience.
        </p>

        <div className='mt-8 flex justify-center'>
          <Card className='min-w-[300px] border-primary/20 bg-gradient-to-br from-card to-secondary'>
            <h2 className='text-sm font-medium text-muted uppercase tracking-wider'>
              Overall Experience
            </h2>
            <div className='text-3xl font-bold text-primary mt-2'>
              {formatDateDiffProfessional(totalExp)}
            </div>
          </Card>
        </div>
      </div>

      {/* Rows */}
      <div className='space-y-6'>
        {rows.map((row, index) => (
          <Card
            key={row.id}
            className='relative group transition-all duration-200 hover:border-primary/50'>
            <div className='grid grid-cols-1 md:grid-cols-12 gap-6 items-end'>
              {/* Company */}
              <div className='md:col-span-4 space-y-2'>
                <label className='block text-sm font-medium text-muted'>
                  Company Name
                </label>
                <input
                  type='text'
                  value={row.company}
                  onChange={(e) => updateRow(row.id, "company", e.target.value)}
                  className='w-full bg-secondary border border-border rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder-gray-600'
                  placeholder='e.g. Google'
                />
              </div>

              {/* Start Date */}
              <div className='md:col-span-3 space-y-2'>
                <label className='block text-sm font-medium text-muted'>
                  Start Date
                </label>
                <input
                  type='date'
                  value={row.startDate}
                  onChange={(e) =>
                    updateRow(row.id, "startDate", e.target.value)
                  }
                  className='w-full bg-secondary border border-border rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-primary outline-none'
                />
              </div>

              {/* End Date */}
              <div className='md:col-span-3 space-y-2'>
                <div className='flex justify-between items-center mb-1'>
                  <label className='block text-sm font-medium text-muted'>
                    End Date
                  </label>
                  <div className='flex items-center space-x-2'>
                    <input
                      type='checkbox'
                      id={`current-${row.id}`}
                      checked={row.isCurrent}
                      onChange={(e) =>
                        updateRow(row.id, "isCurrent", e.target.checked)
                      }
                      className='accent-primary w-4 h-4 rounded cursor-pointer'
                    />
                    <label
                      htmlFor={`current-${row.id}`}
                      className='text-xs text-primary font-semibold cursor-pointer select-none'>
                      Current
                    </label>
                  </div>
                </div>
                <input
                  type='date'
                  disabled={row.isCurrent}
                  value={row.endDate}
                  onChange={(e) => updateRow(row.id, "endDate", e.target.value)}
                  className={`w-full bg-secondary border border-border rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-primary outline-none ${
                    row.isCurrent ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                />
              </div>

              {/* Row Actions */}
              <div className='md:col-span-2 flex justify-end pb-1.5'>
                {rows.length > 1 && (
                  <button
                    onClick={() => removeRow(row.id)}
                    className='text-muted hover:text-red-500 transition-colors p-2'
                    title='Remove Row'>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      fill='none'
                      viewBox='0 0 24 24'
                      strokeWidth={1.5}
                      stroke='currentColor'
                      className='w-6 h-6'>
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        d='m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0'
                      />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Individual Exp Result */}
            <div className='mt-4 pt-4 border-t border-dashed border-border flex justify-between items-center text-sm'>
              <span className='text-muted italic'>
                Experience at {row.company || "Company"}
              </span>
              <span className='font-mono text-primary font-bold'>
                {getRowExp(row) || "0 Days"}
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* Add Button */}
      <div className='flex justify-center pt-8 pb-12'>
        <button
          onClick={addRow}
          className='group flex items-center space-x-2 bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-full shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95 font-semibold'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 0 24 24'
            strokeWidth={2}
            stroke='currentColor'
            className='w-5 h-5 group-hover:rotate-90 transition-transform'>
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M12 4.5v15m7.5-7.5h-15'
            />
          </svg>
          <span>Add Another Company</span>
        </button>
      </div>
    </div>
  );
}
