---
title: "How to reduce COD returns (RTO) with WhatsApp order confirmation"
description: "Cash on delivery orders that come back cost you twice. Use these WhatsApp messages to confirm orders, fix addresses and move customers to prepaid."
date: 2026-12-30
author: bigbrosai-team
category: Playbooks
tags: [ecommerce, cod, rto, shopify]
cover: /images/blog/reduce-cod-returns-whatsapp/cover.jpg
coverAlt: "A parcel beside a WhatsApp message asking the customer to confirm a COD order"
takeaways:
  - "Every returned COD order costs you shipping both ways, packing and time."
  - "Ask customers to confirm on WhatsApp before you pack, with Confirm, Change address and Cancel buttons."
  - "Order confirmations are normally utility messages, which cost much less than marketing messages."
faqs:
  - q: "What does RTO mean in e-commerce?"
    a: "RTO stands for return to origin. It’s when an order can’t be delivered and the courier sends it back to you."
  - q: "Is a COD confirmation a marketing or a utility message?"
    a: "A plain confirmation of an order the customer placed is normally utility. If you add an offer, Meta may treat it as marketing."
  - q: "Should I cancel orders that aren’t confirmed?"
    a: "Not immediately. Send one reminder, then call high-value orders. Decide on a rule that fits your margins."
  - q: "Does this work with Shopify and WooCommerce?"
    a: "Yes. BigBrosAI connects to both, so a new COD order can trigger the message automatically."
cta:
  title: "Confirm COD orders automatically"
  body: "Connect Shopify or WooCommerce and send a WhatsApp confirmation with every COD order."
  button: "Start for free"
  href: signup
---
A COD order that comes back costs you more than a lost sale. You paid to ship it, paid again to get it back, and the stock sat in a van while someone else wanted it. A short WhatsApp message before you pack can stop many of these returns.

## Why do COD orders come back?

Usually for ordinary reasons:

- The customer ordered on impulse and changed their mind
- The address was incomplete or the phone was off
- Nobody was home, or nobody had cash ready
- The order was a mistake, a duplicate or a prank

You can catch nearly all of these before dispatch, if you ask.

## What does a returned order cost?

Add up everything you spend on an order that earns nothing:

| Cost | Example |
|---|---|
| Shipping to the customer | ₹70 |
| Return shipping | ₹60 |
| Packing and handling | ₹25 |
| **Lost on each return** | **₹155** |

These numbers are only an example. Put in your own with the free [COD return cost calculator](/tools/cod-rto-calculator) and see what a small improvement is worth.

## Message 1: Confirm the order

Send this within minutes, while the customer still remembers ordering.

> Hi {{name}}, thanks for your order {{order_id}} from Hearth & Loom.\
> Total: {{amount}}, cash on delivery.\
> Deliver to: {{address}}\
> [Confirm] [Change address] [Cancel]

Showing the address matters. People notice a missing flat number when they see it written down.

:::tip
Make Cancel easy to find. A cancelled order costs you almost nothing. A returned one costs you shipping twice.
:::

## Message 2: Remind people who didn’t reply

Wait a few hours, then send one reminder. If they still don’t answer, call the high-value orders and follow your own rule for the rest.

## Message 3: Offer an easy way to pay now

Prepaid orders are far less likely to be refused, because the customer has already committed. After they confirm, offer a payment link:

> Want to skip the cash? Pay now by UPI and we’ll take care of the rest. [Pay {{amount}}]

If you offer a discount for paying early, send it as a marketing template, not as part of the order confirmation.

## Message 4: Prepare them for delivery

On the morning of delivery:

> Your Hearth & Loom order arrives today. Please keep {{amount}} ready. Not at home? [Choose another day]

:::cta{button="Start free" href="signup"}
## Let your store send these for you
Connect Shopify or WooCommerce, and confirmations go out with every COD order. Replies land in your team’s inbox.
:::

## How do I set this up?

1. Connect your store. We have guides for [Shopify](/integrations/shopify) and [WooCommerce](/integrations/woocommerce).
2. Create the four templates as **utility** messages, apart from any with a discount. Check them with the [template builder](/tools/whatsapp-template-builder).
3. Build a flow: new COD order, send message 1, wait, then branch on the reply.
4. Send “Change address” replies to a person.

## What should you track?

Look at three numbers each week: the share of COD orders confirmed, the share returned and the share that switched to prepaid. Compare returns for confirmed and unconfirmed orders. That one comparison tells you whether the messages are paying for themselves.
