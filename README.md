# Mob Labs

The launch page is hosted at [moblabs.vercel.app](https://moblabs.vercel.app/). Its Open Mob buttons go to the [workspace on GitHub Pages](https://mckindobsidian-oss.github.io/Mob/).

The site is static. To preview it from the Mob source root, run:

```sh
python -m http.server 4180 --bind 127.0.0.1 --directory branding-site
```

Downloads point to [Mob-Platform GitHub Releases](https://github.com/mckindobsidian-oss/Mob-Platform/releases). Upload the new assets before updating the version labels and links in `index.html`. Windows is unsigned, Android is debug-signed, Chrome and Edge use an unpacked extension, and Firefox uses a temporary add-on.
