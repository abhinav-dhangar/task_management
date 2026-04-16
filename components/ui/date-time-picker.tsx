"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CalendarIcon, X } from "lucide-react"
import { format, isToday } from "date-fns"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"

interface DateTimePickerProps {
  value: string       // "YYYY-MM-DD" or ""
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

// 15-min slots 06:00 → 23:45
const TIME_SLOTS = Array.from({ length: 72 }, (_, i) => {
  const h = Math.floor((i * 15) / 60) + 6
  const m = (i * 15) % 60
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`
})

export function DateTimePicker({ value, onChange, placeholder = "Due date & time", className }: DateTimePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(
    value ? new Date(value + "T00:00:00") : undefined
  )
  const [selectedTime, setSelectedTime] = React.useState("09:00")
  const timeListRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    setSelectedDate(value ? new Date(value + "T00:00:00") : undefined)
  }, [value])

  // Scroll selected time into view whenever panel opens
  React.useEffect(() => {
    if (!open || !timeListRef.current) return
    const idx = TIME_SLOTS.indexOf(selectedTime)
    if (idx === -1) return
    const el = timeListRef.current.children[idx] as HTMLElement | undefined
    el?.scrollIntoView({ block: "center" })
  }, [open, selectedTime])

  function handleDateSelect(date: Date | undefined) {
    setSelectedDate(date)
    onChange(date ? format(date, "yyyy-MM-dd") : "")
  }

  function handleClear(e: React.MouseEvent) {
    e.stopPropagation()
    setSelectedDate(undefined)
    setSelectedTime("09:00")
    onChange("")
    setOpen(false)
  }

  const displayLabel = selectedDate
    ? `${isToday(selectedDate) ? "Today" : format(selectedDate, "MMM d, yyyy")} · ${selectedTime}`
    : placeholder

  return (
    <div className={cn("w-full", className)}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-2 w-full px-3.5 py-2.5 rounded-xl text-sm transition-all duration-150",
          "bg-black/3 hover:bg-black/5",
          selectedDate ? "text-black/80" : "text-black/30",
          open && "ring-2 ring-[#0071e3]/30 bg-[#0071e3]/5"
        )}
      >
        <CalendarIcon className="w-4 h-4 flex-shrink-0 text-black/35" />
        <span className="flex-1 text-left truncate">{displayLabel}</span>
        {selectedDate && !open && (
          <span
            onClick={handleClear}
            className="p-0.5 rounded-full hover:bg-black/10 text-black/30 hover:text-black/60 cursor-pointer"
          >
            <X className="w-3 h-3" />
          </span>
        )}
      </button>

      {/* Inline expanding panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className="mt-2 rounded-2xl border border-black/8 overflow-hidden bg-white"
              style={{ boxShadow: "rgba(0,0,0,0.08) 0 4px 24px" }}
            >
              {/* Calendar + Time — side by side */}
              <div className="flex">

                {/* Calendar */}
                <div className="flex-shrink-0 px-3 py-3 border-r border-black/6">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={handleDateSelect}
                    defaultMonth={selectedDate ?? new Date()}
                    showOutsideDays={false}
                    className="bg-transparent p-0"
                  />
                </div>

                {/* Time — same height as calendar, scrolls inside */}
                <div
                  ref={timeListRef}
                  className="flex-1 overflow-y-auto py-2 px-2"
                  style={{
                    height: 284,          // matches calendar rendered height
                    scrollbarWidth: "none",
                  }}
                >
                  {TIME_SLOTS.map((time) => {
                    const selected = selectedTime === time
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={cn(
                          "w-full text-sm font-semibold py-2.5 px-4 rounded-xl mb-1 text-center transition-all duration-100",
                          selected
                            ? "bg-[#0071e3] text-white shadow-sm"
                            : "text-black/55 hover:bg-black/6 hover:text-black/80"
                        )}
                      >
                        {time}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-4 py-2.5 border-t border-black/6 bg-black/[0.012]">
                <p className="text-xs text-black/40">
                  {selectedDate ? (
                    <>
                      <span className="font-medium text-black/65">
                        {isToday(selectedDate) ? "Today" : format(selectedDate, "EEE, MMM d")}
                      </span>{" "}
                      at <span className="font-medium text-black/65">{selectedTime}</span>
                    </>
                  ) : (
                    "Pick a date & time"
                  )}
                </p>
                <div className="flex items-center gap-1.5">
                  {selectedDate && (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="text-xs text-black/30 hover:text-red-500 transition-colors px-2 py-1 rounded-lg hover:bg-red-50"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="text-xs font-semibold text-[#0071e3] px-3 py-1 rounded-lg hover:bg-[#0071e3]/8 transition-all"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
