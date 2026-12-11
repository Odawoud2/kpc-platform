KPC PLATFORM - FILES AND SET-UP
================================

Files in this folder
--------------------
index.html          The page. Upload the whole folder to the web host.
app.js              The platform.
styles.css          Layout and colours.
i18n.js             Arabic and French text.
config.js           Shared database settings (empty = training mode only).
supabase-setup.sql  Database set-up script for Supabase (run once).

1. Put the site online (training mode)
--------------------------------------
Upload the folder (or the zip) to Netlify or Cloudflare Pages, then connect
your domain in the host's domain settings. With config.js left empty, the site
runs in training mode: Member State X is loaded and entries stay in each
visitor's browser.

2. Switch on sign-in and the shared database
--------------------------------------------
a) Create a free project at supabase.com.
b) In Supabase, open SQL Editor > New query. Open supabase-setup.sql, replace
   ADMIN_EMAIL_HERE (two places at the end) with the first ICESCO
   administrator's email address, paste the script and press Run.
c) In Supabase, open Authentication > URL Configuration:
   - Site URL: your domain, for example https://kpc-framework.org
   - Redirect URLs: add the same address.
d) In Supabase, open Project Settings > API and copy the Project URL and the
   anon public key into config.js:
     supabaseUrl:'https://xxxx.supabase.co',
     supabaseAnonKey:'eyJ...'
   Never put the service_role key in config.js.
e) Upload the folder again.

3. First use
------------
- The administrator opens the site, chooses Sign in, enters the email address
  from step 2b and clicks the link in the email. They are administrator
  automatically.
- Under Account and assessments, the administrator adds the countries.
- Each other person signs in once; they then appear in the user list, where
  the administrator gives them a role and, for national roles, a country.

Roles
-----
ICESCO administrator  Everything, including users, countries and reopening.
ICESCO reviewer       Reads every assessment, comments, moves submitted
                      assessments to review, returns them or marks them
                      reviewed. Cannot change scores or data.
National focal point  Starts and edits their country's assessment, submits it
                      to ICESCO, and decides whether reviewed results are
                      shared with other countries for benchmarking.
Data provider         Edits their country's assessment while it is a draft.
Viewer                Reads their country's assessments.

These rules are enforced by the database itself, not only by the page.
Once an assessment is submitted, the country team cannot edit it until
ICESCO returns it.

Sign-in emails
--------------
Supabase's built-in email sender only sends to members of your Supabase
organisation team, and only 2 emails an hour. It is enough for you to test.
Before anyone else signs in, connect an email service (for example Brevo,
Resend, Postmark or Amazon SES) under Supabase > Authentication > Emails >
SMTP settings. That removes the restriction on who can receive the link.
