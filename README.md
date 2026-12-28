# AI Restaurant Voice Agent

| Name | Enrollment |
|---|---|
| Ibtesam Haider Cheema | 02-136232-020 |

BS Artificial Intelligence, Bahria University Karachi Campus · **[Project report (PDF)](<AI Restaurant Voice Agent - Ibtesam Haider Cheema - 02-136232-020.pdf>)**

A prototype AI phone assistant for a restaurant. It answers calls in Urdu and
English, takes orders and table bookings, and saves each confirmed one to a Google
Sheet. Built with ElevenLabs Agents and Google Apps Script.

**Watch the demo:** [Foods-Inn-AI-Voice-Agent-Demo.mp4](Foods-Inn-AI-Voice-Agent-Demo.mp4)
(2.5 minutes, prototype made for Foods Inn, Karachi; the customer details are made up)

## What it does

- Takes delivery and pickup orders, and adds up the bill
- Books tables: date, time and number of guests
- Answers questions about the menu and prices
- Reads the order back and saves it only after a clear "yes"
- Passes complaints and large catering requests to a person

## How it works

```
Customer speaks -> ElevenLabs agent -> save_lead tool -> Apps Script web app -> Google Sheet
```

## Set it up

1. Create a Google Sheet, open **Extensions > Apps Script** and paste in
   [`apps-script-leads.gs`](apps-script-leads.gs).
2. Change `SECRET` to a long random string. Never commit the real one.
3. Deploy it as a web app and copy the `/exec` address.
4. In ElevenLabs, create an agent with the prompt in [`agent-prompt.md`](agent-prompt.md).
5. Add a webhook tool named `save_lead` that sends a POST request to that address with
   `secret`, `lead_type`, `customer_name`, `phone`, `items`, `order_type`, `address`,
   `reservation_date`, `reservation_time`, `party_size` and `special_instructions`.
6. Add your menu and prices to the agent's knowledge base.

## Status

Prototype. It works in the browser and is not connected to a live phone line.

## Author

[Ibtesam Haider Cheema](https://github.com/ibtesam-haider-06)
