import { type Config, Explorer } from "src/configs/base";
import { baseConfig, chooseUrl } from "src/configs/base";

const apiBase =
    import.meta.env.VITE_BOLTZ_API_URL ||
    "https://api.swap.staging.blinkbtc.com";

const config = {
    ...baseConfig,
    network: "signet",
    loglevel: "debug",
    apiUrl: {
        normal: apiBase,
    },
    assets: {
        BTC: {
            blockExplorerUrl: {
                id: Explorer.Esplora,
                normal: "https://blockstream.info/signet",
                tor: "http://explorerzydxu5ecjrkwceayqybizmpjjznk5izmitf2modhcusuqlid.onion/signet",
            },
            blockExplorerApis: [
                {
                    id: Explorer.Esplora,
                    normal: "https://blockstream.info/signet/api",
                    tor: "http://explorerzydxu5ecjrkwceayqybizmpjjznk5izmitf2modhcusuqlid.onion/signet/api",
                },
                {
                    id: Explorer.Mempool,
                    normal: "https://mempool.space/signet/api/v1",
                    tor: "http://mempoolhqx4isw62xs7abwphsq7ldayuidyx2v2oethdhhj6mlo2r6ad.onion/signet/api/v1",
                },
            ],
        },
    },
} as Config;

export { config, chooseUrl };
