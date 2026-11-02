# Svobodaverse · connected editions · 0.24.0

This update adds the saved 3D study book and the laptop connection adapter. Keep your usual HeartStone and First Breath servers.

1. Extract the entire ZIP, then run `APPLY_LINKED_UPDATE.cmd`. It finds the documented HeartStone classroom folder and FirstBreathMVP source folder, checks the expected body files and runs the Atlas health check. A backup location is printed. Your original ledger, secrets, artwork and anatomy files are preserved.
2. Open your private website: https://svobodaverse-heartstone.bodalove7.chatgpt.site . Select **Connections → Laptop connection & devices → Download private laptop connection**. Sign in as the same account that owns this website.
3. Run `SETUP_CONNECTION.cmd` in the extracted update. It locates that specific downloaded connection file, saves it privately under `Svobodaverse_Shared/linked-connector`, and removes its copy from Downloads. Do not share that file.
4. Run `START_CONNECTOR.cmd` and leave its window open. Refresh both local apps with Ctrl+Shift+R. The local apps retain ports 4173 and 5173; the new connector listens only at 127.0.0.1:4181. It makes outbound connections to your private website. No laptop service is made public.

In Connections, **Synchronize now** refreshes the cloud and device status. Cloud saves and laptop writes are separate. If the laptop is off, the website keeps its cloud records and waits. The connector handles entries, canonical context, transcript archives, completion records and saved body studies through the original ledger's exported functions. Existing journal fields and deterministic blessings retain their content. A small state-ID projection lets a standalone entry display in HeartStone's existing library without rewriting its cloud original.

When two devices change the same record, both are retained for review. Browser conflicts appear in Connections. Laptop conflicts can be reviewed from the local app's Connections panel. Choose the cloud or laptop version explicitly. Earlier cloud revisions and ledger backups remain available. Synchronization never propagates deletions.

The online Guide uses a separate server-side OpenAI key. Its endpoint is prepared, but the key still needs its required secure save confirmation. Local Guide configuration is preserved. Synchronizing an entry does not request an AI response or incur an API call.

For Image Resonance, write and review a prompt in Connections, then send one job. Your local studio must be running at 127.0.0.1:1234 and support the documented stable-diffusion.cpp `/v1/models` and `/v1/images/generations` interface. The connector checks that interface before claiming a job. It uses one 512×512 PNG generation at a time. Completed results upload to private image cards. Interrupted uploads retry the saved result; they do not render again. Interrupted generations remain marked for review. The actual studio was offline during this build, so its installed API still needs a real end-to-end check.

The connector requires Node.js 22 or newer. It currently runs while its window is open. There is no new Windows background task or startup service.

If your application folders differ, run the installer from a terminal with:

```text
node install.cjs --heartstone "C:\actual\HeartStone folder" --first-breath "C:\actual\FirstBreathMVP"
```

The First Breath folder must contain its source `index.html`, `package.json`, and built `dist/index.html`. The installer updates both HTML entry points and adds the adapter under public and dist. Future First Breath rebuilds therefore retain the adapter.

To restore application files, close the connector and run `RESTORE_PREVIOUS_FILES.cmd`, supplying the printed backup folder. Restore refuses to overwrite application files edited since this update. New files are retained with a disabled suffix. Your private connection file, ledgers and body-study records are outside this restore.

Future 3D work can build named study constellations, source-gap comparisons and one-renderer comparisons on this saved-study foundation. This update does not move points, alter anatomical models or reopen movement/rigging work.
