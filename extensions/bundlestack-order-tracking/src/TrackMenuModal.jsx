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
  render(<TrackMenuModal />, document.body);
};

function TrackMenuModal() {
  const [shipments, setShipments] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const result = await fetch(
          'shopify://customer-account/api/2026-07/graphql.json',
          {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
              query: TRACKING_QUERY,
              variables: {orderId: shopify.orderId},
            }),
          },
        );
        const json = await result.json();
        if (cancelled) return;

        const fulfillments = json?.data?.order?.fulfillments?.nodes ?? [];
        setShipments(
          fulfillments.flatMap((f) =>
            (f.trackingInformation ?? [])
              .filter((t) => t?.number)
              .map((t) => ({
                ...t,
                status: f.latestShipmentStatus || f.status,
              })),
          ),
        );
      } catch (error) {
        console.error('Track modal load failed', error);
        if (!cancelled) setShipments([]);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <s-customer-account-action heading="Track shipment">
      {shipments === null ? (
        <s-spinner accessibilityLabel="Loading tracking" />
      ) : shipments.length === 0 ? (
        <s-text color="subdued">
          Tracking will appear here once your order ships.
        </s-text>
      ) : (
        <s-stack direction="block" gap="base">
          {shipments.map((shipment) => (
            <s-stack key={shipment.number} direction="block" gap="small-200">
              <s-text type="strong">{shipment.company || 'Carrier'}</s-text>
              {shipment.status ? <s-badge>{shipment.status}</s-badge> : null}
              <s-text>Tracking number: {shipment.number}</s-text>
              {shipment.url ? (
                <s-link href={shipment.url} target="_blank">
                  Track package
                </s-link>
              ) : null}
            </s-stack>
          ))}
        </s-stack>
      )}
      <s-button slot="primary-action" onClick={() => shopify.close()}>
        Close
      </s-button>
    </s-customer-account-action>
  );
}
