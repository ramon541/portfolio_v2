import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Stack } from "@/components/layout/stack";

/**
 * Temporary scaffold smoke for TASK-013 (Container / SectionHeading / Stack).
 * Validate gutters/max-width across 320–1440 via CDP or resize.
 */
export function LayoutSmoke() {
  return (
    <div data-smoke="task-013" className="w-full border-t border-border pt-8">
      <Section spacing="y" aria-labelledby="layout-smoke-title">
        <Container>
          <Stack gap={6}>
            <SectionHeading
              label="00 / LAYOUT"
              titleId="layout-smoke-title"
              title={"Container e heading\nsem redesign."}
              description="Smoke dos primitives de layout — max 1200, gutters tokens, section-heading 1→2 cols."
            />
            <Stack gap={3} horizontal className="flex-wrap font-mono text-xs text-muted-foreground">
              <span>max-w-container</span>
              <span>·</span>
              <span>px-layout-gutter</span>
              <span>·</span>
              <span>section-heading</span>
            </Stack>
          </Stack>
        </Container>
      </Section>
    </div>
  );
}
