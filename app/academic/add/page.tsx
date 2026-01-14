"use client";

/**
 * TECHNICAL LEARNING FOR USER:
 *
 * 1. Forms in React:
 *    - We use a single state object `formData` to track all inputs.
 *    - `onChange` handlers update this specific matching field in the state object.
 *    - `onSubmit` prevents the default browser reload (`e.preventDefault()`) and handles logic via JS.
 *
 * 2. Navigation (`useRouter`):
 *    - The `useRouter` hook allows us to programmatically navigate users.
 *    - `router.push('/path')`: Navigates to a new page.
 *    - `router.back()`: Goes back to the previous page in history is user cancels.
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@/components/Card";

export default function AddAcademic() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    type: "Job",
    name: "",
    startDate: "",
    endDate: "",
    details: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem = {
      id: Date.now().toString(),
      ...formData,
    };

    // Get existing
    try {
      const existing = JSON.parse(
        localStorage.getItem("academic_data") || "[]"
      );
      localStorage.setItem(
        "academic_data",
        JSON.stringify([newItem, ...existing])
      );
      router.push("/academic");
    } catch (err) {
      console.error("Failed to save", err);
      alert("Failed to save data locally.");
    }
  };

  return (
    <div className='max-w-2xl mx-auto'>
      <h1 className='text-3xl font-bold text-white mb-6'>Add New Entry</h1>
      <Card>
        <form onSubmit={handleSubmit} className='space-y-6'>
          <div>
            <label className='block text-sm font-medium text-muted mb-2'>
              Type
            </label>
            <select
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
              className='w-full bg-secondary border border-border rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-primary'>
              <option value='Job'>Job</option>
              <option value='School'>School</option>
              <option value='College'>College</option>
              <option value='Course'>Course</option>
              <option value='Other'>Other</option>
            </select>
          </div>

          <div>
            <label className='block text-sm font-medium text-muted mb-2'>
              Name (Company / Institution)
            </label>
            <input
              required
              type='text'
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className='w-full bg-secondary border border-border rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-primary placeholder-gray-600'
              placeholder='e.g. University of Design'
            />
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-muted mb-2'>
                Start Date
              </label>
              <input
                type='date'
                required
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
                className='w-full bg-secondary border border-border rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-primary'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-muted mb-2'>
                End Date (Optional)
              </label>
              <input
                type='date'
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
                className='w-full bg-secondary border border-border rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-primary'
              />
            </div>
          </div>

          <div>
            <label className='block text-sm font-medium text-muted mb-2'>
              Details / Notes
            </label>
            <textarea
              rows={4}
              value={formData.details}
              onChange={(e) =>
                setFormData({ ...formData, details: e.target.value })
              }
              className='w-full bg-secondary border border-border rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-primary placeholder-gray-600'
              placeholder='Key achievements, grades, or role description...'
            />
          </div>

          <div className='flex justify-end space-x-4 pt-4'>
            <button
              type='button'
              onClick={() => router.back()}
              className='px-6 py-2 text-muted hover:text-white transition-colors'>
              Cancel
            </button>
            <button
              type='submit'
              className='bg-primary hover:bg-primary-hover text-white px-8 py-2 rounded-lg font-bold shadow-lg shadow-primary/20 transition-all hover:scale-105'>
              Save Entry
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
