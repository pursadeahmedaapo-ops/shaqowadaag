# ShaqoWadaag

## Furitaanka
1. Ku fur folder-kan VS Code.
2. Hubi `js/config.js` in URL iyo anon/publishable key sax yihiin.
3. Isticmaal VS Code Live Server ama local static server. Ha furin HTML-ga adigoo file:// isticmaalaya.
4. Supabase Auth URL Configuration: ku dar URL-ka local server-kaaga Redirect URLs.
5. Google login: Supabase Authentication > Providers > Google ku xidh Google OAuth credentials.

## Admin
Marka aad account-kaaga samaysato, ka hel UUID gudaha Supabase Authentication > Users.
SQL Editor ku orod:
`insert into public.user_roles(user_id, role) values ('USER-UUID-HERE','admin') on conflict (user_id) do update set role='admin';`

## Xusuusin
Kani waa starter implementation. Ka hor isticmaal dadweyne, adkee RLS iyo admin workflows, ku dar private Storage buckets/policies CV iyo sawirro, ku dar realtime/chat, kuna tijaabi aqbalidda offer-ka. Ha gelin service_role key browser-ka.
