import '@shopify/ui-extensions/preact';
import {render} from 'preact';

const HAS_TRACKING_QUERY = `
  query OrderHasTracking($orderId: ID!) {
    order(id: $orderId) {
      fulfillments(first: 10) {
        nodes {
          trackingInformation {
            number
          }
        }
      }
    }
  }
`;

export default async () => {
  let showAction = false;

  try {
    const result = await fetch(
      'shopify://customer-account/api/2026-07/graphql.json',
      {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          query: HAS_TRACKING_QUERY,
          variables: {orderId: shopify.orderId},
        }),
      },
    );
    const {data} = await result.json();
    const fulfillments = data?.order?.fulfillments?.nodes ?? [];
    showAction = fulfillments.some((f) =>
      (f.trackingInformation ?? []).some((t) => Boolean(t?.number)),
    );
  } catch (error) {
    console.error('Track menu check failed', error);
    showAction = false;
  }

  render(<TrackMenuAction showAction={showAction} />, document.body);
};

function TrackMenuAction({showAction}) {
  if (!showAction) return null;
  return <s-button>Track shipment</s-button>;
}
