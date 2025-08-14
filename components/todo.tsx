"use client";

import { useState } from "react";
import { Card } from "./ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";

export default function TodoList() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const TODO_TEXT_SAMPLES: string[] = [
    "Review weekly KPI dashboard and flag anomalies",
    "Prepare Q3 revenue forecast for leadership",
    "Follow up with enterprise lead on contract terms",
    "Update sprint board and assign owners",
    "Analyze churn by customer cohort",
    "Approve pending marketing budget requests",
    "Sync with data team on funnel attribution",
    "Refine OKRs and set next milestones",
    "Check NPS survey responses and trends",
    "Audit GA4 tracking for key events",
    "Reconcile MRR vs. Stripe payouts",
    "QA the analytics dashboard on mobile",
    "Draft stakeholder update for the week",
    "Prioritize backlog based on impact/effort",
    "Investigate drop in activation rate",
  ];
  const pickLabelForIndex = (index: number): string => {
    const seed = 1337;
    const n = (index * 9301 + 49297 + seed) % 233280;
    return TODO_TEXT_SAMPLES[n % TODO_TEXT_SAMPLES.length];
  };
  const TODO_ITEMS: boolean[] = [
    true,
    true,
    false,
    false,
    false,
    false,
    false,
    false,
    true,
    true,
    true,
    true,
    true,
  ];
  return (
    <div className="">
      <h1 className="mb-6 text-lg font-medium">Todo List</h1>
      <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
        <PopoverTrigger asChild>
          <Button className="w-full">
            <CalendarIcon />
            {selectedDate ? (
              format(selectedDate, "PPP")
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(newDate) => {
              setSelectedDate(newDate);
              setIsPopoverOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      <ScrollArea className="mt-4 max-h-[400px] overflow-y-auto">
        <div className="flex flex-col gap-4">
          {TODO_ITEMS.map((isChecked, index) => {
            const checkboxId = `todo-item-${index + 1}`;
            return (
              <Card key={checkboxId} className="p-4">
                <div className="flex items-center gap-4">
                  <Checkbox id={checkboxId} checked={isChecked} />
                  <label
                    htmlFor={checkboxId}
                    className="text-muted-foreground text-sm"
                  >
                    {pickLabelForIndex(index)}
                  </label>
                </div>
              </Card>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
