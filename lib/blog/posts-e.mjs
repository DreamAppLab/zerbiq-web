// Blog posts, part E: twice-weekly guides (Tuesday and Thursday). Same format as posts-d.mjs.

export const POSTS_E = [
  {
    slug: 'payment-plans-for-large-service-invoices',
    title: 'Payment Plans for Large Service Invoices: How to Offer Them',
    metaTitle: 'Payment Plans for Large Invoices: How to Offer Them',
    description:
      'How to split a big service invoice into installments: set the total, the number of payments, and due dates so customers say yes and you still get paid.',
    category: 'Invoicing',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    answer: `To offer a payment plan on a large invoice, agree on the total, the number of payments, and each due date before work starts. Put the plan in writing, send every installment with a reminder, and track the running balance. Keep the plan short so you are not financing the job for long.`,
    takeaways: [
      'Agree on the total, the number of payments, and the due dates before the work starts.',
      'Put the plan in writing so there are no surprises on either side.',
      'Keep plans short and tied to the size of the job.',
      'Send reminders automatically so you never have to chase an installment.',
      'Track the running balance on every invoice so you always know what is left.',
    ],
    sections: [
      {
        h: 'Why offer a payment plan at all?',
        body: [
          `Some jobs are big. A full-yard cleanup, a season of service up front, or a commercial contract can land as one large invoice. Plenty of good customers want the work done but cannot pay it all in one go.`,
          `If the only choices are "pay it all today" or "no thanks," some of those customers walk away. A simple plan lets them say yes. You still do the work, and you still get paid, just on a schedule you set.`,
        ],
      },
      {
        h: 'What is the difference between a deposit, a partial payment, and a payment plan?',
        body: [
          `These terms get mixed up, so it helps to keep them straight.`,
          {
            ul: [
              `**Deposit:** money paid before work starts to hold the job or cover materials.`,
              `**Partial payment:** any payment that is less than the full balance. The rest stays due.`,
              `**Payment plan:** a set of scheduled installments with agreed amounts and due dates that add up to the full invoice.`,
            ],
          },
          `You can combine them. A deposit up front, then installments until the balance is zero, is a common shape for a larger job.`,
        ],
      },
      {
        h: 'Which jobs should get a plan?',
        body: [
          `Not every invoice needs one. Small, routine visits are easier to bill and collect the normal way. Plans make sense when the amount is large enough that a customer might hesitate.`,
          `Good fits include big one-time projects, prepaid seasonal service, and monthly payments on a longer commercial contract. For a repeat customer with a clean payment history, a plan is a low-risk way to win a bigger job. For a brand-new customer, you may want a larger deposit first.`,
          `Decide your own rules ahead of time. When you know the answer before the customer asks, you can say it calmly and the same way every time.`,
        ],
      },
      {
        h: 'How do you set up a plan that works?',
        body: [
          `Keep it simple. A plan with too many moving parts is hard to track and hard to explain. Walk through these steps with the customer before the work begins.`,
          {
            ol: [
              `Confirm the total price, including any tax that applies. Check your state's rules with an accountant. This is not tax or legal advice.`,
              `Pick the number of payments. Fewer is better. Match the plan to how long the job takes.`,
              `Set a due date for each installment, ideally on days that match when the customer gets paid.`,
              `Decide how each payment will be collected, such as card or bank payment through your payment processor.`,
              `Write the plan into the estimate or invoice and get a clear yes before you start.`,
              `Decide what happens if a payment is late, and say so up front.`,
            ],
          },
          `Writing it down protects both sides. If you are still building your quoting process, our guide to [estimates and quotes that close](/blog/estimates-and-quotes-that-close) can help.`,
        ],
      },
      {
        h: 'How do you collect each installment without chasing people?',
        body: [
          `The hard part of a plan is not the setup. It is the follow-through. If you have to call or text every time a payment is due, a plan creates more work than it saves.`,
          `Aim for two things: make paying easy, and send the reminder for you. A customer who gets a clear notice with a payment link is far more likely to pay on the day than one who has to hunt for your number.`,
          `Our guide to [invoicing from the field and getting paid faster](/blog/invoice-from-the-field-get-paid-faster) covers the basics of making payment a one-step action.`,
        ],
      },
      {
        h: 'How does Zerbiq handle payment plans?',
        body: [
          `Zerbiq's partial payments and payment plans feature lets you split an invoice into scheduled installments. You set the total, the number of payments, and the due dates. Zerbiq bills each installment, sends payment reminders, and tracks the running balance. That is how it is described on the [features page](/features).`,
          `Customers can pay online by card or bank through the customer portal once you connect your own payment processor account. Zerbiq supports Stripe, Square, and Authorize.net. Check the [pricing page](/pricing) to see which plan includes payment plans, and note that new accounts start with a 14-day free trial.`,
          `If a job needs a refund or a goodwill credit later, Zerbiq also supports credits that apply to the next invoice, so you do not have to do the math by hand.`,
        ],
      },
      {
        h: 'Mistakes to avoid',
        body: [
          `A few errors cause most payment plan headaches.`,
          {
            ul: [
              `Stretching the plan too long, so you are effectively lending money.`,
              `Starting work with nothing in writing.`,
              `Skipping a deposit on a large job for a new customer.`,
              `Tracking installments in a notebook or a text thread.`,
              `Letting one late payment slide without a conversation.`,
            ],
          },
          `If you would like to see how a plan looks from setup to final payment, you can [book a demo](https://calendar.app.google/8DW7JgfEr378cHc69) or look over the plans on the [pricing page](/pricing).`,
        ],
      },
    ],
    faq: [
      {
        q: 'Should I take a deposit before starting a big job?',
        a: `Many owners do, especially with new customers or jobs that need materials bought up front. A deposit shows the customer is committed and covers your early costs.`,
      },
      {
        q: 'How many payments should a payment plan have?',
        a: `Keep it as short as the job allows. A few installments is easier to track and explain than a long schedule, and it limits how long you wait to be paid in full.`,
      },
      {
        q: 'Can customers pay installments online?',
        a: `Yes, with Zerbiq customers can pay invoices by card or bank through the customer portal once you connect your own Stripe, Square, or Authorize.net account.`,
      },
      {
        q: 'What if a customer misses an installment?',
        a: `Decide your rule before the work starts and put it in writing. Then follow your reminder process, reach out early, and talk it through before the balance grows.`,
      },
    ],
    related: [
      'invoice-from-the-field-get-paid-faster',
      'estimates-and-quotes-that-close',
      'sales-tax-basics-for-service-invoices',
    ],
  },
];
