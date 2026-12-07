import { Brand } from "@/components/shared/brand";

/**
 * Temporary scaffold smoke for TASK-011 (Brand combinada / symbolOnly + kit compare).
 * Removed/replaced when Header/Footer (TASK-016/018) mount real chrome.
 */
export function BrandSmoke() {
  return (
    <div
      className="flex flex-col gap-6 border-t border-border pt-8"
      data-smoke="task-011"
    >
      <p className="font-mono text-xs text-muted-foreground">
        Brand smoke — combinada / symbolOnly vs kit assets
      </p>
      <div className="flex flex-wrap items-end gap-10">
        <div className="space-y-2">
          <p className="font-mono text-[10px] text-muted-foreground uppercase">
            combinada (inline)
          </p>
          <Brand />
        </div>
        <div className="space-y-2">
          <p className="font-mono text-[10px] text-muted-foreground uppercase">
            symbolOnly (inline)
          </p>
          <Brand symbolOnly />
        </div>
        <div className="space-y-2">
          <p className="font-mono text-[10px] text-muted-foreground uppercase">
            kit combinada SVG
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element -- smoke compare vs static kit asset */}
          <img
            src="/brand/ramon-combinada-light.svg"
            alt=""
            width={160}
            height={28}
            className="block w-[160px] dark:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element -- smoke compare vs static kit asset */}
          <img
            src="/brand/ramon-combinada-dark.svg"
            alt=""
            width={160}
            height={28}
            className="hidden w-[160px] dark:block"
          />
        </div>
        <div className="space-y-2">
          <p className="font-mono text-[10px] text-muted-foreground uppercase">
            kit símbolo SVG
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element -- smoke compare vs static kit asset */}
          <img
            src="/brand/ramon-simbolo-light.svg"
            alt=""
            width={48}
            height={35}
            className="block w-12 dark:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element -- smoke compare vs static kit asset */}
          <img
            src="/brand/ramon-simbolo-dark.svg"
            alt=""
            width={48}
            height={35}
            className="hidden w-12 dark:block"
          />
        </div>
      </div>
    </div>
  );
}
