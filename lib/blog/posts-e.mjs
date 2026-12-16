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
  {
    slug: 'follow-up-on-unanswered-quotes',
    title: 'How to Follow Up on Unanswered Quotes Without Being Pushy',
    metaTitle: 'How to Follow Up on a Quote Without Being Pushy',
    description:
      'Sent a quote and heard nothing? Learn when to follow up, what to say, and how to keep every open estimate from slipping through the cracks.',
    category: 'Growth',
    publishedAt: '2026-12-22',
    updatedAt: '2026-12-22',
    answer: `Follow up on an unanswered quote within a day or two, then again a few days later, and once more before it expires. Keep each message short, friendly, and easy to answer. Offer to answer questions, not to push for a yes. Track every open quote so none is forgotten.`,
    takeaways: [
      'Most quotes go quiet because people get busy, not because they said no.',
      'Follow up in a day or two, again a few days later, and once more before the quote expires.',
      'Keep every message short and make it easy to reply with one word.',
      'Change what you say each time instead of repeating "just checking in."',
      'Track every open quote in one place, or the follow-up will not happen.',
    ],
    sections: [
      {
        h: 'Why do customers go quiet after a quote?',
        body: [
          `You send a good quote. Then nothing. It is easy to take that as a no, but silence usually means something simpler.`,
          `The customer may be comparing a few companies. They may be waiting on a spouse, a landlord, or a budget. They may have read it, meant to reply, and then life got in the way. Very few people write back to say "no thanks."`,
          `That is why a quick, friendly follow-up works. You are not pushing. You are helping a busy person finish something they already started.`,
        ],
      },
      {
        h: 'When should you follow up on a quote?',
        body: [
          `Timing matters more than clever wording. A simple rhythm is easy to remember and easy to keep.`,
          {
            ol: [
              `Within a day or two: confirm they got it and offer to answer questions.`,
              `A few days later: add something useful, like an open date on your schedule.`,
              `Before the quote expires: let them know the price or the date is about to change.`,
              `After that: one last short note, then move them to a "later" list.`,
            ],
          },
          `Waiting weeks to follow up is the most common mistake. By then the customer has moved on or hired someone else. If you are still working out the quote itself, read our guide to [writing estimates and quotes that close](/blog/estimates-and-quotes-that-close).`,
        ],
      },
      {
        h: 'What should you say in a follow-up message?',
        body: [
          `Keep it short enough to read on a phone in a few seconds. Use the customer's name, mention the job, and ask one easy question.`,
          `Here are a few lines that work for different stages.`,
          {
            ul: [
              `First follow-up: "Hi Sam, I wanted to make sure the quote for your fence repair came through. Happy to answer any questions."`,
              `Second follow-up: "We have an opening next Tuesday if you would like to get on the schedule."`,
              `Before it expires: "Quick note that this quote is good through Friday. Let me know if you would like me to hold a spot."`,
              `Last note: "I will close this out for now. If anything changes, just reply and we will pick it back up."`,
            ],
          },
          `Notice that none of these ask "Did you decide yet?" That question puts pressure on the customer. Offering help or a date gives them a reason to answer.`,
        ],
      },
      {
        h: 'How do you follow up without sounding pushy?',
        body: [
          `Pushy usually means repeating yourself, calling too often, or sounding annoyed. You can avoid all three.`,
          `Give each message a different purpose. One answers a possible question. One offers a date. One says the quote is about to expire. If a customer says they need more time, believe them, write down a date, and reach out then.`,
          `Use the channel the customer already used. If they texted you first, text back. If they prefer email, email. Zerbiq's customer CRM stores a preferred contact method on each customer file, so you are not guessing. See the [features page](/features) for details.`,
          `If someone clearly says no, thank them and stop. A polite goodbye often brings referrals later.`,
        ],
      },
      {
        h: 'How do you keep track of every open quote?',
        body: [
          `Follow-up fails when quotes live in texts, emails, and scraps of paper. You cannot follow up on a quote you forgot about.`,
          `Make one list of open quotes. For each one, write down the customer, the job, the date sent, and the next follow-up date. Check it once a day, ideally at the same time. Even a simple sheet works if you stick with it.`,
          `A system helps once you have more than a handful. It keeps the next step in front of you, so a busy week does not turn into lost jobs. Our guide on [what a customer CRM should track](/blog/what-a-customer-crm-should-track-for-a-service-business) lists the details worth keeping.`,
        ],
      },
      {
        h: 'How does Zerbiq help with quote follow-up?',
        body: [
          `Zerbiq's estimates and quotes feature lets you send a quote from the job site or your desk. Customers can approve online, and once they do, the job is created automatically, so there is no double entry.`,
          `Lead management tracks each potential customer through your pipeline, shows when you last reached out, and shows where each lead stands. Automated follow-up sequences can follow up with prospects who did not respond to a quote. You set the sequence once and it keeps running.`,
          `Which plan includes each feature is shown on the [pricing page](/pricing), and new accounts start with a 14-day free trial. You can also [book a demo](https://calendar.app.google/8DW7JgfEr378cHc69) and ask to see quote follow-up from start to finish.`,
          `You can use the schedule above with or without software. Start with a short list and a daily check. If the list outgrows you, that is a good time to look at a tool.`,
        ],
      },
    ],
    faq: [
      {
        q: 'How soon should I follow up after sending a quote?',
        a: `A day or two is a good rule. It is soon enough that the job is still on the customer's mind, and it is not so soon that it feels like pressure.`,
      },
      {
        q: 'How many times should I follow up on a quote?',
        a: `Three or four short messages over a couple of weeks is plenty for most jobs. Vary each message, and stop once the customer says no or the quote has expired.`,
      },
      {
        q: 'Should I text, call, or email about an unanswered quote?',
        a: `Use the way the customer already contacted you. A short text or email is easy to answer on a phone. Save calls for bigger jobs or customers who prefer to talk.`,
      },
      {
        q: 'Can follow-ups on quotes be automated?',
        a: `Yes. With Zerbiq you can set up automated follow-up sequences for prospects who did not respond to a quote. Check the features page for the details.`,
      },
    ],
    related: [
      'estimates-and-quotes-that-close',
      'what-a-customer-crm-should-track-for-a-service-business',
      'customer-retention-and-review-requests-for-service-companies',
    ],
  },
];
