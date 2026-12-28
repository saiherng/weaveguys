# Accounts and billing setup

The website stays on GitHub Pages. Supabase handles Google sign-in and the records. Stripe takes the money. Do everything in Stripe's **test mode** first.

`SITE_URL` below means the exact address of the live site: `https://saiherng.tech/weaveguys/`

## 1. Supabase: database and functions

1. Create a project at supabase.com.
2. Install the Supabase CLI, then run these from this folder:

```sh
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
supabase functions deploy billing
supabase functions deploy stripe-webhook
```

3. In **Authentication > URL Configuration**, set the Site URL to `SITE_URL` and add `https://saiherng.tech/weaveguys/account/` to Redirect URLs. To test sign-in on your own computer, also add `http://localhost:3000/account/`.

## 2. Google sign-in

1. In Google Cloud Console, set up the OAuth consent screen (app name, support email, privacy policy link) and publish it, so people outside your test list can sign in.
2. Create an OAuth client ID of type **Web application**.
   - Authorized JavaScript origin: `https://saiherng.tech`
   - Authorized redirect URI: the callback address shown on Supabase's Google provider page
3. In Supabase, open **Authentication > Sign In / Providers > Google**, turn it on and paste the client ID and secret there. Turn the Email provider off if you want Google only.

## 3. Stripe

1. In **Developers > Webhooks**, add the endpoint `https://YOUR_PROJECT_REF.supabase.co/functions/v1/stripe-webhook` with these events:
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `charge.refunded`
2. In **Settings > Billing > Customer portal**, turn the portal on. Allow card updates and cancellation, and leave plan switching off.
3. In Supabase, open **Edge Functions > Secrets** and add:

| Name | Value |
| --- | --- |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Signing secret of the endpoint above |
| `SITE_URL` | `https://saiherng.tech/weaveguys/` |

Never put these values in this repository.

## 4. Open accounts on the site

In `lib/site.ts`, set `supabaseUrl` to the Supabase project URL and `supabaseKey` to the **publishable** key (`sb_publishable_…`). Those two are meant to be public. Commit and push.

## 5. Make yourself the studio

Sign in on the site once with Google. Then run this in Supabase's SQL Editor:

```sql
update public.profiles set is_admin = true where email = 'YOUR_EMAIL';
```

Refresh the account page and it becomes the studio view, where you add projects, one-off charges and monthly hosting. A client has to sign in once before you can add a project for them.

## 6. Test, then go live

With test keys, pay a one-off charge and start hosting using card `4242 4242 4242 4242`, then cancel hosting from **Manage billing**. Check that each status changes on the account page.

To go live, repeat step 3 in Stripe's live mode, replace the two Stripe secrets, and clear the test customers:

```sql
update public.profiles set stripe_customer_id = null;
update public.charges set status = 'removed' where status <> 'removed';
```

## Decide before charging anyone

- Whether you must collect sales tax. Tax is not added automatically.
- Your refund and hosting cancellation terms. The terms page is a draft that leaves these open.
- What happens to a client's site when hosting is canceled or a payment keeps failing. The account page shows the status, but it does not take a site down.
