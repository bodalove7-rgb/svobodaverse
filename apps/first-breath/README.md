# First Breath source

The canonical hosted First Breath client is retained at `../heartstone/public/first-breath/`, with its shared field/client scripts alongside it in HeartStone public. Its hosted API lives in HeartStone’s Worker and app API source. Keeping these together preserves the deployed relative URLs.

The local 0.33 bundle is at `../local-suite/web/first-breath/` and uses the Suite server. These are distinct hosted/local editions; their client storage and pairing behavior must remain explicit. Journals and private runtime databases are not included.
