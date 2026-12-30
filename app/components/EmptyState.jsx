import { SButton } from "./polaris";

export function EmptyState({ heading, description, actionLabel, actionHref }) {
  return (
    <s-box
      padding="large"
      borderWidth="base"
      borderRadius="base"
      background="subdued"
    >
      <s-stack direction="block" gap="large">
        <s-stack direction="block" gap="base">
          <s-heading>{heading}</s-heading>
          <s-text tone="neutral">{description}</s-text>
        </s-stack>
        {actionLabel && actionHref && (
          <SButton href={actionHref}>{actionLabel}</SButton>
        )}
      </s-stack>
    </s-box>
  );
}
