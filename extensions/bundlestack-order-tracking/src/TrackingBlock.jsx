import '@shopify/ui-extensions/preact';
import {render} from 'preact';
import {useEffect, useState} from 'preact/hooks';

const TRACKING_QUERY = `
  query OrderTracking($orderId: ID!) {
    order(id: $orderId) {
      name
      fulfillments(first: 10) {
        nodes {
          status
          latestShipmentStatus
          trackingInformation {
            company
            number
            url
          }
        }
      }
    }
  }
`;

export default async () => {
  render(<TrackingBlock />, document.body);
};

function TrackingBlock() {
  const [shipments, setShipments] = useState(null);
  const order = shopify.order.value;

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!order?.id) return;

      try {
        const result = await fetch(
          'shopify://customer-account/api/2026-07/graphql.json',
          {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
              query: TRACKING_QUERY,
              variables: {orderId: order.id},
            }),
          },
        );
        const json = await result.json();
        if (cancelled) return;

        const fulfillments = json?.data?.order?.fulfillments?.nodes ?? [];
        const withTracking = fulfillments.flatMap((f) =>
          (f.trackingInformation ?? [])
            .filter((t) => t?.number)
            .map((t) => ({
              ...t,
              status: f.latestShipmentStatus || f.status,
            })),
        );
        setShipments(withTracking);
      } catch (error) {
        console.error('Order tracking load failed', error);
        if (!cancelled) setShipments([]);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [order?.id]);

  if (!order) return null;
  if (shipments === null) {
    return (
      <s-section heading="Shipment tracking">
        <s-spinner accessibilityLabel="Loading tracking" />
      </s-section>
    );
  }

  if (shipments.length === 0) {
    return (
      <s-section heading="Shipment tracking">
        <s-text color="subdued">
          Tracking will appear here once your order ships.
        </s-text>
      </s-section>
    );
  }

  return (
    <s-section heading="Shipment tracking">
      <s-stack direction="block" gap="base">
        {shipments.map((shipment) => (
          <s-box
            key={shipment.number}
            padding="base"
            border="base"
            borderRadius="base"
          >
            <s-stack direction="block" gap="small-200">
              <s-stack direction="inline" gap="small-200">
                <s-text type="strong">
                  {shipment.company || 'Carrier'}
                </s-text>
                {shipment.status ? <s-badge>{shipment.status}</s-badge> : null}
              </s-stack>
              <s-text>
                Tracking number: <s-text type="strong">{shipment.number}</s-text>
              </s-text>
              {shipment.url ? (
                <s-link href={shipment.url} target="_blank">
                  Track package
                </s-link>
              ) : null}
            </s-stack>
          </s-box>
        ))}
      </s-stack>
    </s-section>
  );
}
