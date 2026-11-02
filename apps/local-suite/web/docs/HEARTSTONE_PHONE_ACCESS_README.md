# HeartStone Phone Access README

Use this only when the phone and laptop are on the same local Wi-Fi network.

This is local-network access. It is not GitHub, not public hosting, not internet deployment, and not a remote tunnel.

## Start Phone Access

1. On the laptop, open:
   `C:\Users\Boda's Book\Documents\Svobodaverse_Git\HeartStoneAtlas`

2. Double-click:
   `START_ATLAS_PHONE_ACCESS.cmd`

3. Leave the command window open.

4. The window will print a phone URL like:
   `http://192.168.1.25:4174/`

5. On the phone, join the same Wi-Fi network as the laptop.

6. Type the printed phone URL into the phone browser.

## If It Does Not Open

- Make sure the laptop and phone are on the same Wi-Fi.
- If Windows asks about Node.js firewall access, allow Private networks.
- If the phone uses cellular data, turn Wi-Fi on.
- If the phone uses VPN, try turning VPN off.
- If the laptop is on a public or guest Wi-Fi, local device access may be blocked.

## Stop Phone Access

When you are done, double-click:

`STOP_ATLAS_PHONE_ACCESS.cmd`

## Trusted Source Boundary

The phone access launcher serves the trusted HeartStone Git root:

`C:\Users\Boda's Book\Documents\Svobodaverse_Git\HeartStoneAtlas`

The regular laptop-only launcher still uses:

`http://127.0.0.1:4173/`

The phone launcher uses:

`http://YOUR-LAPTOP-IP:4174/`

Harmony is Never Broken.
