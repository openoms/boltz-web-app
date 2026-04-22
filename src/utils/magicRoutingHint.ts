import type { RoutingInfo } from "bolt11";
import log from "loglevel";

import { decodeBolt11Invoice } from "./invoice";

const magicRoutingHintConstant = "0846c900051c0000";

export const findMagicRoutingHint = (invoice: string) => {
    try {
        const decodedInvoice = decodeBolt11Invoice(invoice);
        const routingInfo = decodedInvoice.tags.find(
            (tag) => tag.tagName === "routing_info",
        );

        if (!routingInfo) {
            return undefined;
        }

        const magicRoutingHint = (
            routingInfo.data as unknown as RoutingInfo
        ).find((hint) => hint.short_channel_id === magicRoutingHintConstant);

        return magicRoutingHint;
    } catch (e) {
        log.error("Failed to decode invoice", e);
        return undefined;
    }
};
