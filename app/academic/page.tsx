"use client";

/**
 * TECHNICAL LEARNING FOR USER:
 *
 * 1. Client-Side Persistence (`localStorage`):
 *    - For this simple app, we use logic `localStorage` to save data in your browser.
 *    - In a production app, you would typically use a database (SQL/NoSQL) connected via an API.
 *
 * 2. Hydration & `useEffect`:
 *    - Next.js pre-renders HTML on the server. `localStorage` is not available on the server.
 *    - To avoid "Hydration Mismatch" errors (where server HTML != client HTML), we use the `mounted` state.
 *    - We only render the list AFTER the component mounts (when we know we are in the browser).
 */

import { useState, useEffect } from "react";
import Card from "@/components/Card";
import Link from "next/link";

interface AcademicInfo {
  id: string;
  type: string;
  name: string;
  startDate: string;
  endDate: string;
  details: string;
}

export default function AcademicList() {
  const [items, setItems] = useState<AcademicInfo[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const data = localStorage.getItem("academic_data");
    if (data) {
      try {
        setItems(JSON.parse(data));
      } catch (e) {
        console.error("Failed to parse data", e);
      }
    }
  }, []);

  const deleteItem = (id: string) => {
    const newData = items.filter((i) => i.id !== id);
    setItems(newData);
    localStorage.setItem("academic_data", JSON.stringify(newData));
  };

  if (!mounted) return null; // Prevent hydration mismatch

  return (
    <div className='max-w-4xl mx-auto space-y-8'>
      <div className='flex flex-col sm:flex-row justify-between items-center gap-4'>
        <div>
          <h1 className='text-3xl font-bold text-white'>
            <span className='text-primary'>Academic</span> & Work History
          </h1>
          <p className='text-muted text-sm mt-1'>
            Store your important timeline details here.
          </p>
        </div>
        <Link
          href='/academic/add'
          className='bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-primary/20'>
          + Add Entry
        </Link>
      </div>

      <div className='grid gap-6'>
        {items.length === 0 ? (
          <Card className='text-center py-16 border-dashed border-2 border-border bg-transparent'>
            <p className='text-muted text-lg'>No history details added yet.</p>
            <Link
              href='/academic/add'
              className='text-primary hover:underline mt-2 inline-block'>
              Add your first entry
            </Link>
          </Card>
        ) : (
          items.map((item) => (
            <Card
              key={item.id}
              className='border-l-4 border-l-primary hover:bg-card/80 transition-colors'>
              <div className='flex justify-between items-start'>
                <div className='space-y-1'>
                  <div className='flex items-center space-x-2'>
                    <span className='text-xs font-bold text-black bg-primary px-2 py-0.5 rounded uppercase tracking-wider'>
                      {item.type}
                    </span>
                  </div>
                  <h3 className='text-xl font-bold text-white pt-1'>
                    {item.name}
                  </h3>
                  <p className='text-sm text-muted font-mono'>
                    {item.startDate} <span className='text-primary'>→</span>{" "}
                    {item.endDate || "Present"}
                  </p>
                  {item.details && (
                    <p className='text-gray-300 mt-3 text-sm border-t border-border pt-2'>
                      {item.details}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => deleteItem(item.id)}
                  className='text-muted hover:text-red-500 p-2 transition-colors'
                  title='Delete Entry'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    fill='none'
                    viewBox='0 0 24 24'
                    strokeWidth={1.5}
                    stroke='currentColor'
                    className='w-5 h-5'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0'
                    />
                  </svg>
                </button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
