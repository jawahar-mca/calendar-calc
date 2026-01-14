"use client";

/**
 * TECHNICAL LEARNING FOR USER:
 *
 * 1. Logic Reuse:
 *    - We reuse the same `calculateExperience` utility function here!
 *    - This is a key engineering principle: Write logic once, use it everywhere (DRY - Don't Repeat Yourself).
 *
 * 2. Real-time Calculation:
 *    - Because we use `useEffect` listening to `birthday`, the age updates instantly as soon as the user picks a date.
 *    - No need for a "Calculate" button. This provides a better User Experience (UX).
 */

import { useState, useEffect } from "react";
import Card from "@/components/Card";
import { calculateExperience, DateDiff } from "@/utils/dateCalc";

export default function AgeCalc() {
  const [birthday, setBirthday] = useState("");
  const [age, setAge] = useState<DateDiff | null>(null);

  useEffect(() => {
    if (birthday) {
      const todayStr = new Date().toISOString().split("T")[0];
      // Check if birthday is in future
      if (new Date(birthday) > new Date()) {
        setAge(null);
      } else {
        // Age calculation: Birth Date to Today.
        // Exclusive of today? Usually one says "I am X years old" meaning completed years.
        // calculateExperience returns diff.
        setAge(calculateExperience(birthday, todayStr, false));
      }
    } else {
      setAge(null);
    }
  }, [birthday]);

  return (
    <div className='max-w-xl mx-auto text-center space-y-8'>
      <div className='space-y-2'>
        <h1 className='text-4xl font-bold text-white'>
          <span className='text-primary'>Age</span> Calculator
        </h1>
        <p className='text-muted'>Find out exactly how old you are.</p>
      </div>

      <Card className='p-8 space-y-8 bg-gradient-to-b from-card to-secondary/50'>
        <div className='space-y-4'>
          <label className='block text-lg font-medium text-white'>
            Select your Date of Birth
          </label>
          <input
            type='date'
            max={new Date().toISOString().split("T")[0]}
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
            className='w-full bg-secondary border border-border rounded-lg px-6 py-4 text-xl text-center text-white focus:ring-2 focus:ring-primary outline-none shadow-inner'
          />
        </div>

        <div className='pt-8 border-t border-border'>
          <p className='text-muted mb-4 uppercase tracking-widest text-xs font-bold'>
            Your Age
          </p>
          {age ? (
            <div className='space-y-6'>
              <div className='text-6xl font-extrabold text-primary animate-in fade-in zoom-in duration-500'>
                {age.years}{" "}
                <span className='text-2xl font-medium text-muted'>Years</span>
              </div>
              <div className='grid grid-cols-2 gap-4'>
                <div className='bg-secondary/50 border border-white/5 p-4 rounded-xl'>
                  <div className='text-3xl font-bold text-white'>
                    {age.months}
                  </div>
                  <div className='text-xs text-muted uppercase tracking-wider mt-1'>
                    Months
                  </div>
                </div>
                <div className='bg-secondary/50 border border-white/5 p-4 rounded-xl'>
                  <div className='text-3xl font-bold text-white'>
                    {age.days}
                  </div>
                  <div className='text-xs text-muted uppercase tracking-wider mt-1'>
                    Days
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className='py-8 text-xl text-muted italic opacity-50'>
              {birthday ? "Future date selected" : "Waiting for input..."}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
