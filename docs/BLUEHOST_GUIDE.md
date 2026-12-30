# Putting Three Days Off on Bluehost

This replaces the earlier deployment, image and subdomain guides. It was tested on Apache, the web server Bluehost uses,
but not yet on Bluehost itself. Bluehost's menus change, so a name may differ slightly from what you see.

## 1. Add your films and images

They go in the `public` folder, with exactly these names. Capital letters count.

```
public/
├── videos/
│   ├── THREE_DAYS_OFF__A_Festival_of_Stillness.mp4
│   └── The_Conscious_Pause__Beyond_Burnout.mp4
└── images/
    ├── festival-stillness-poster.jpg
    └── conscious-pause-poster.jpg
```

Until they are there, the site shows "This film is on its way." GitHub refuses files over 100 MB, so large films may need
compressing, or hosting on YouTube.

## 2. Build and pack

Stop the local site first (Ctrl + C). Then, in the 3DO folder:

```bash
npm run bluehost
```

This makes one file, **threedaysoff-upload.tar.gz**, and lists anything missing. It reads your key from `.env.local`, and
stops if it finds a secret key.

**Your key:** Supabase says it is retiring its older `anon` keys in early 2027. Before launch, create a **publishable** key
(it starts with `sb_publishable_`) in the Supabase dashboard under **Settings → API Keys**. Put it in `.env.local` in place
of the old one, build again, and check that the Lantern still connects. Never use a key that starts with `sb_secret_`.

## 3. Find the right folder on Bluehost

Log in, open **cPanel**, then **Domains**. Find **threedaysoff.com** and note its **Document Root**.

- If it is the main domain on the account, that is usually `public_html`.
- If it was added later, it is usually a folder inside, such as `public_html/threedaysoff`.

**Upload only to that folder.** Another folder may belong to a different site.

## 4. Look before you upload

In **File Manager**, turn on **Settings → Show Hidden Files**, then open the folder.

- **Empty:** go to step 5.
- **An old site is there:** select its files, choose **Compress**, and download the copy. If you see `wp-admin`, that is
  WordPress, so make sure you no longer need it.
- **Folders for other sites**, such as `wayof`: leave them alone. The same goes for `cgi-bin` and `.well-known`.
- **An `.htaccess` file:** download a copy. Ours will replace it. If it contains a block about PHP, paste that block at the
  end of ours afterwards.

## 5. Upload

1. In that folder, choose **Upload** and pick `threedaysoff-upload.tar.gz`.
2. Back in File Manager, select it and choose **Extract**, into the same folder.
3. Check that `index.html` is directly inside, not in another folder.
4. If there was an old `index.php`, rename it to `index-old.php`.
5. Delete `threedaysoff-upload.tar.gz` from the server.

## 6. Turn on HTTPS

In cPanel, open **SSL/TLS Status**. If threedaysoff.com has no certificate, choose **Run AutoSSL**. The site sends everyone
to the secure address, so visitors see a warning until the certificate is ready.

If the domain was registered somewhere other than Bluehost, it must also point to Bluehost. That can take a day or two.

## 7. Check it

- https://threedaysoff.com shows the homepage, and so do the `http://` and `www` versions.
- https://threedaysoff.com/press/ and https://threedaysoff.com/lantern/ open.
- https://threedaysoff.com/nothing-here shows "404".
- The Lantern says "No one is breathing here right now." On a phone, take three breaths, and watch it answer on your computer.

If every page shows **500 Internal Server Error**, rename `.htaccess` to `htaccess-off.txt` and tell whoever is helping you
what cPanel's **Errors** page says.

## Updating later

Repeat steps 2 and 5. New files replace old ones. **Never empty `public_html`**, since other sites may live inside it.

## wayof.threedaysoff.com

Create it in cPanel's **Domains**, with a document root **outside** this site's folder if Bluehost allows it, such as
`wayof.threedaysoff.com`. Otherwise it takes on some of this site's settings.

## 3do.thealienschool.com

Use cPanel's **Redirects** to send it to https://threedaysoff.com. A second full copy would need every update twice, and
search engines may not know which one to show.
