"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

/**
 * Temporary scaffold smoke for TASK-010 (editorial Button + Sheet a11y).
 * Removed/replaced when chrome (TASK-016) mounts real menu.
 */
export function EditorialPrimitivesSmoke() {
  return (
    <div className="flex flex-wrap items-center gap-3" data-smoke="task-010">
      <Button type="button" variant="editorial" size="lg">
        Primary
      </Button>
      <Button type="button" variant="editorialOutline" size="lg">
        Outline
      </Button>
      <Button type="button" variant="editorialGhost">
        Ghost
      </Button>
      <Button type="button" variant="editorialLink">
        Link
      </Button>
      <Sheet>
        <SheetTrigger asChild>
          <Button type="button" variant="editorialGhost" size="icon" aria-label="Open menu">
            ≡
          </Button>
        </SheetTrigger>
        <SheetContent side="right" closeLabel="Close menu">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
            <SheetDescription>
              Smoke sheet with Title and Description for a11y.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
