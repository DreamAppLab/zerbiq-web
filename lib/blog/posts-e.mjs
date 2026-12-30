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

  {
    slug: 'holiday-schedules-for-recurring-service-routes',
    title: 'How to Handle Holidays on Recurring Service Routes',
    metaTitle: 'Holiday Schedules for Recurring Service Routes',
    description:
      'Skip, move, or make up the visit? How to set a holiday policy for recurring routes, tell customers early, and keep your week from piling up.',
    category: 'Operations',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    answer: `For recurring service routes, decide your holiday policy once and share it before the holiday arrives. Choose to skip the visit, move it to the next working day, or schedule a makeup visit, based on the service and the customer. Tell customers early in plain words, and note each change on the schedule so nothing is missed.`,
    takeaways: [
      'Decide your default holiday rule once, before the holiday week begins.',
      'Skipping, moving, and making up a visit each fit different services and customers.',
      'List the days you are closed at the start of the year, not the week of the holiday.',
      'Tell customers early, keep the message short, and say when you will be back.',
      'Explain up front whether a skipped visit earns a credit, so nobody is surprised.',
    ],
    sections: [
      {
        h: 'Why do holidays cause trouble on recurring routes?',
        body: [
          `A recurring route is a promise to show up on the same day every week or every other week. A holiday breaks that rhythm. If you do nothing, the crew may arrive to find a customer away, or nobody shows up and the customer wonders what happened.`,
          `The trouble is rarely the holiday itself. It is the ripple. One closed day can push a full day of visits into the rest of the week, and every change means a new route, a note to the customer, and a check on the invoice. Planning ahead turns a messy week into a routine one.`,
        ],
      },
      {
        h: 'Should you skip, move, or make up the visit?',
        body: [
          `You have three basic choices. None is right for every business, so pick one default and allow exceptions.`,
          {
            ul: [
              `**Skip it.** The visit does not happen that week. This is the simplest option and keeps the rest of the week light. It works when the service can wait.`,
              `**Move it.** The visit shifts to the next working day. Customers still get service that week, but your other days get heavier.`,
              `**Make it up.** You add an extra visit later, such as the weekend or the following week. This suits services that cannot slip, but it costs you time and needs a clear note on the schedule.`,
            ],
          },
          `Think about what the customer is paying for. Someone on a weekly plan may be fine with one skipped week. A commercial account may expect the visit to move. Ask your biggest customers what they prefer and write it in their file.`,
        ],
      },
      {
        h: 'Which holidays should you observe?',
        body: [
          `Decide once at the start of the year, not in the week of the holiday. List the days your crew will not work. Many owners close on the big ones, such as New Year's Day, Memorial Day, Independence Day, Labor Day, Thanksgiving, and Christmas. Your list may be shorter or longer.`,
          `If a customer asks for service on a day you are closed, you can say no or offer another day. Whatever you choose, keep it the same for everyone so it feels fair. If you ever plan to work a holiday, decide ahead of time how you will handle your crew's time. Our guide to [tracking technician time and pay](/blog/track-technician-time-pay-and-job-costing) covers the basics.`,
        ],
      },
      {
        h: 'How should you tell customers about holiday changes?',
        body: [
          `Tell people early and keep it short. A note a couple of weeks ahead gives customers time to plan, and a reminder closer to the date catches the ones who missed it. Say which visit is affected, what will happen instead, and when to expect you next.`,
          `A simple message works well: "Hi Dana, our crew is off for the holiday on Thursday. Your visit will move to Friday. Reply if that does not work and we will find another day."`,
          `Put your holiday policy in the welcome message for new customers too. When people know the rules from day one, there are fewer surprises. For more on keeping customers informed, see our guide to [on-the-way notifications](/blog/technician-on-the-way-notifications).`,
        ],
      },
      {
        h: 'Do customers get a credit when you skip a visit?',
        body: [
          `It depends on how you charge. If you bill per visit, a skipped visit means no charge for that visit, and the question answers itself. If you charge a flat monthly amount that is spread across the whole year, a skipped holiday week is already built into the price, and a credit may not be needed.`,
          `What matters is that customers know which rule applies before the holiday arrives. If you choose to give a credit as a goodwill gesture, record it on the account instead of changing an invoice you already sent. Our guide on [credits and refunds](/blog/credits-vs-refunds-for-service-customers) explains the difference. When you set prices, remember to account for the weeks you do not work. See [how to price recurring services](/blog/how-to-price-recurring-services).`,
        ],
      },
      {
        h: 'How does Zerbiq help with holiday schedules?',
        body: [
          `Zerbiq has a Holiday Management feature that is included on every plan. You set your closed days once. For each one, Zerbiq can skip the service, move it to the next day, or schedule a makeup visit. The features page says customers are notified automatically.`,
          `Because closed days are set once, you do not have to edit each visit by hand. Routes, the schedule, and billing cycles live in the same place. You can see the full list on the [features page](/features) and compare plans on the [pricing page](/pricing). New accounts start with a 14-day free trial, and you can [book a demo](https://calendar.app.google/8DW7JgfEr378cHc69) to see holiday handling on a sample route.`,
          `Even without software, the steps are the same: choose a default, list your closed days, tell customers early, and write down every change.`,
        ],
      },
    ],
    faq: [
      {
        q: 'Should I skip or reschedule recurring visits on a holiday?',
        a: `It depends on the service. Skipping is simplest and keeps your week light. Moving the visit suits customers who need service that week. Choose a default and make exceptions only when a customer asks.`,
      },
      {
        q: 'How far ahead should I tell customers about a holiday change?',
        a: `A couple of weeks ahead is a good habit, with a short reminder closer to the date. Early notice gives customers time to plan and cuts down on calls about missed visits.`,
      },
      {
        q: 'Do I need to give a credit for a skipped holiday visit?',
        a: `Not always. If you bill per visit, you simply do not charge for it. If you charge a flat amount spread across the year, the skipped week is already built into the price. Explain which one applies up front.`,
      },
      {
        q: 'Can software handle holiday closures on recurring routes?',
        a: `Yes. Zerbiq lets you set closed days once and then skip the service, move it, or schedule a makeup visit. Check the features page for how this works on your plan.`,
      },
    ],
    related: [
      'schedule-recurring-service-jobs-without-spreadsheets',
      'how-to-build-efficient-service-routes',
      'technician-on-the-way-notifications',
    ],
  },

  {
    slug: 'credits-vs-refunds-for-service-customers',
    title: 'Credits vs Refunds for Service Customers: When to Use Each',
    metaTitle: 'Credit vs Refund for Service Customers: When to Use',
    description:
      'A credit lowers what a customer owes; a refund sends money back. Learn when to use each, how to record it, and how to keep your invoices clean.',
    category: 'Invoicing',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    answer: `Use a credit when you want to reduce what a customer owes, now or on their next invoice. Use a refund when you need to send money back to them. Credits suit ongoing customers and small fixes, while refunds suit one-time jobs or customers who ask for their money back. Record either one instead of editing a sent invoice.`,
    takeaways: [
      'A credit lowers what a customer owes. A refund sends money back.',
      'Credits suit recurring customers, because the amount comes off the next invoice.',
      'Refunds suit one-time jobs and customers who ask for their money back.',
      'Record every credit or refund instead of editing an invoice you already sent.',
      'Tell the customer exactly what you did and when they will see it.',
    ],
    sections: [
      {
        h: 'What is the difference between a credit and a refund?',
        body: [
          `A credit is a reduction. It lowers what the customer owes, either on the open invoice or on a future one. No money moves right away. A refund is the opposite: money goes back to the customer, usually through the card or bank account they used to pay.`,
          `Think of it this way. A credit says, "We will take this off your bill." A refund says, "Here is your money back." Both fix a problem, but they leave the customer in different places, so it helps to choose on purpose.`,
        ],
      },
      {
        h: 'When should you give a credit?',
        body: [
          `A credit is usually the better fit when the customer is staying with you. It is simple on both sides because there is no payment to reverse. Common reasons include:`,
          {
            ul: [
              `You charged too much and want to correct the amount.`,
              `A visit was missed or not done well, and you want to make it right.`,
              `The price changed after you billed, such as a smaller scope of work.`,
              `You want to offer a goodwill gesture to a loyal customer.`,
            ],
          },
          `For a recurring customer, the credit simply comes off the next invoice. They do not have to wait for money to show up in their account, and you keep the cash in your business.`,
        ],
      },
      {
        h: 'When should you give a refund?',
        body: [
          `A refund fits when a credit would not help the customer. That is often true for one-time jobs, where there may be no next invoice to apply it to.`,
          {
            ul: [
              `The customer paid for a job that never happened.`,
              `The customer was charged twice.`,
              `A one-time customer is unhappy and you agree to return their money.`,
              `A customer asks for their money back and you decide to grant it.`,
            ],
          },
          `Send a refund back the same way the customer paid when you can. Tell them it can take a little while to show up, depending on their bank or card company, so they do not think it was forgotten.`,
        ],
      },
      {
        h: 'What should you do if a customer overpays?',
        body: [
          `Overpayments happen. A customer pays an invoice and then pays it again, or sends more than they owe. Do not wait for them to notice.`,
          `Let them know as soon as you see it, then ask which they prefer: a refund of the extra amount, or a credit toward their next invoice. Most recurring customers pick the credit. Whichever they choose, write it down so the account tells the full story later.`,
          `If you accept payments online, our guide on [getting paid faster from the field](/blog/invoice-from-the-field-get-paid-faster) covers how to make payment easy and clear, which also helps prevent double payments.`,
        ],
      },
      {
        h: 'Why should you not edit an invoice you already sent?',
        body: [
          `It is tempting to open the invoice and change the number. The problem is that the customer already saw the old amount, and your records no longer match what they received or paid.`,
          `A better habit is to leave the sent invoice alone and record a separate credit or adjustment with a short reason, such as "missed visit on the 12th." The customer sees what changed, and so do you months later. If an invoice was created by mistake and should not exist at all, voiding it may be cleaner than a credit.`,
          `If you use accounting software, ask your bookkeeper how adjustments should be recorded there. This is general information, not tax or legal advice. If you split large bills into installments, see our guide to [payment plans for large service invoices](/blog/payment-plans-for-large-service-invoices) so credits and installments do not get tangled.`,
        ],
      },
      {
        h: 'How does Zerbiq help with credits and refunds?',
        body: [
          `Zerbiq's Credits and Refunds feature is included on every plan. You can issue a credit in seconds and have it applied to the customer's next invoice automatically. The features page also describes a full audit trail, so you can see what was credited and why.`,
          `Payments run through your own Stripe, Square, or Authorize.net account. The features page lists credits and refunds together but does not spell out how refunds work, so ask about your payment setup during a demo. See everything included on the [features page](/features) and compare plans on the [pricing page](/pricing). New accounts start with a 14-day free trial, and you can [book a demo](https://calendar.app.google/8DW7JgfEr378cHc69) to see a credit applied from start to finish.`,
          `Whatever you use, the rule is the same: fix the problem, record it, and tell the customer.`,
        ],
      },
    ],
    faq: [
      {
        q: 'What is the difference between a credit and a refund?',
        a: `A credit lowers what a customer owes, now or on a future invoice. A refund sends money back to the customer. A credit changes the balance on the account, while a refund moves money.`,
      },
      {
        q: 'Should I give a credit or a refund to a recurring customer?',
        a: `A credit is usually easier for customers who stay with you, since it comes off the next invoice. Offer a refund if they ask for their money back and you agree.`,
      },
      {
        q: 'Can I just edit an invoice I already sent?',
        a: `It is better not to. Record a credit or adjustment so the customer and your records both show what changed. If an invoice was created by mistake, voiding it may be cleaner. Ask your bookkeeper about your setup.`,
      },
      {
        q: 'What should I do if a customer pays me twice?',
        a: `Tell them as soon as you notice, then ask whether they want the extra amount refunded or credited to their next invoice. Record whichever they choose.`,
      },
    ],
    related: [
      'invoice-from-the-field-get-paid-faster',
      'payment-plans-for-large-service-invoices',
      'how-to-price-recurring-services',
    ],
  },

  {
    slug: 'track-mileage-for-reimbursement-service-business',
    title: 'How to Track Mileage for Reimbursement in a Service Business',
    metaTitle: 'How to Track Mileage for Reimbursement | Zerbiq',
    description:
      'A simple way to track mileage for reimbursement when techs drive their own vehicles: what to record, how to calculate it, and how to keep clean records.',
    category: 'Team Management',
    publishedAt: '2027-01-05',
    updatedAt: '2027-01-05',
    answer: `To track mileage for reimbursement, have each person record the odometer reading when they start work and again when they finish, every day. Subtract the two, keep the date and purpose of the trip, multiply by your reimbursement rate, and total it each month. Consistent daily records beat reconstructing trips from memory.`,
    takeaways: [
      'Record an odometer reading at the start and end of every workday.',
      'Decide your reimbursement rate and which trips count before the year starts.',
      'Keep the date, miles, and purpose of each trip so the record holds up.',
      'Total the miles once a month so reimbursements are small and predictable.',
      'Ask your accountant how your state and the IRS treat your situation.',
    ],
    sections: [
      {
        h: 'Why mileage gets messy in a service business',
        body: [
          `If your techs drive their own vehicles between jobs, those miles cost them real money. Gas, tires, and repairs add up fast. Most owners want to pay that back fairly.`,
          `The trouble is the paperwork. A tech remembers "about forty miles" on Friday, then tries to recall a whole week on the following Monday. The numbers drift, and nobody can say what is right.`,
          `A simple daily habit fixes most of it. Capture the miles when they happen, not later.`,
        ],
      },
      {
        h: 'What should you record for every trip?',
        body: [
          `Keep the record short so people actually do it. For each workday, you want:`,
          {
            ul: [
              `The date.`,
              `The odometer reading at the start of work.`,
              `The odometer reading at the end of work.`,
              `The total miles, which is the end reading minus the start reading.`,
              `A short note on the purpose, such as "route stops" or "supply run".`,
            ],
          },
          `The date, the miles, and the business purpose are the three things most reimbursement records need. A photo of the odometer is a nice extra if you want proof, but it is not required to get started.`,
        ],
      },
      {
        h: 'How do you set a reimbursement rate?',
        body: [
          `Many businesses reimburse at the standard mileage rate that the IRS publishes. Because the rate can change, look up the current figure each year and write it down in your team policy instead of relying on memory.`,
          `Some owners pay a different flat amount per mile or a set monthly allowance. Whatever you choose, put it in writing so everyone is treated the same way.`,
          `Rules about what you must reimburse differ by state, and tax treatment depends on how you set it up. This is general information, not tax or legal advice, so check with an accountant or your state labor office.`,
        ],
      },
      {
        h: 'Which miles count and which do not?',
        body: [
          `Decide this before the year starts, and decide it once. The usual question is the drive from home to the first stop and back from the last stop. Some businesses count it, some do not, and tax rules can treat it differently from your pay policy.`,
          `Write down what your policy covers, for example drives between customer stops, trips to a supplier, and trips to the dump. Then ask your accountant whether your policy matches the rules that apply to you.`,
          `When everyone follows the same rule, there are no arguments at the end of the month.`,
        ],
      },
      {
        h: 'A simple monthly routine',
        body: [
          `Once the daily records exist, the monthly work is small.`,
          {
            ol: [
              `Collect the daily mileage for each person.`,
              `Check for gaps, such as a missing end reading.`,
              `Add up the month's miles for each person.`,
              `Multiply by your reimbursement rate.`,
              `Pay it with the regular payroll or as a separate reimbursement, as your accountant advises.`,
              `File the report so you can find it later.`,
            ],
          },
          `Do this on the same day each month. A routine takes the dread out of it.`,
        ],
      },
      {
        h: 'Paper logs, spreadsheets, or software?',
        body: [
          `A paper log in the truck works for one or two people who are very consistent. Spreadsheets are fine too, but they depend on someone typing every number in and fixing every typo.`,
          `As the team grows, the weak point is always the same: the person who forgets, and the person who has to chase them. That is where a tool that captures the reading at clock-in and clock-out helps. It also pairs well with good [time tracking and job costing](/blog/track-technician-time-pay-and-job-costing), since drive miles are part of what each job really costs.`,
          `If route length is the real issue, shorter routes mean fewer miles to reimburse. Our guide to [building efficient service routes](/blog/how-to-build-efficient-service-routes) covers that side.`,
        ],
      },
      {
        h: 'How Zerbiq handles mileage',
        body: [
          `Zerbiq has a Mileage Tracking feature. Your team logs odometer readings when they clock in and clock out. Zerbiq calculates the reimbursable mileage at the IRS rate and gives you a clean monthly report. There is no separate app to install and no log to keep by hand.`,
          `It sits alongside the other team tools, so mileage, time, and per-job pay can live in the same place. You can see everything it includes on the [features page](/features), and the [pricing page](/pricing) shows which plan fits your team. Plans start with a 14-day free trial.`,
          `Zerbiq records the miles and totals them for you. It does not run payroll, so you still pay reimbursements through your own process. If you would like to see it working, [book a demo](https://calendar.app.google/8DW7JgfEr378cHc69).`,
        ],
      },
    ],
    faq: [
      {
        q: 'How do I track mileage for employees who use their own vehicles?',
        a: `Have each person record the odometer at the start and end of every workday, along with the date and purpose. Total the miles each month and multiply by your reimbursement rate.`,
      },
      {
        q: 'What rate should I use for mileage reimbursement?',
        a: `Many businesses use the standard mileage rate the IRS publishes. It can change, so check the current rate each year and put your chosen rate in writing.`,
      },
      {
        q: 'Do I have to reimburse employees for mileage?',
        a: `It depends on your state and how the employee is classified. Some states require reimbursing business expenses. Ask an accountant or your state labor office, since this is not legal advice.`,
      },
      {
        q: 'What records do I need to keep for mileage?',
        a: `Keep the date, the miles driven, and the business purpose of each trip. Odometer readings at the start and end of the day make the totals easy to check.`,
      },
    ],
    related: [
      'track-technician-time-pay-and-job-costing',
      'how-to-build-efficient-service-routes',
      'what-a-customer-crm-should-track-for-a-service-business',
    ],
  },
];
