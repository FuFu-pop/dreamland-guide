
import type { ToolId } from "../types";

import GachaCalculator from "../tools/GachaCalculator";
import PoolSearch from "../tools/PoolSearch";
import ChallengeTicketConverter from "../tools/ChallengeTicketConverter";
import FunctionSearch from "../tools/FunctionSearch";

interface ToolContentProps {
    toolId: ToolId;
}

export default function ToolContent({
    toolId,
}: ToolContentProps) {
    switch (toolId) {
        case "gacha-calculator":
            return <GachaCalculator />;

        case "pool-search":
            return <PoolSearch />;

        case "seventy-converter":
            return <ChallengeTicketConverter />;

        case "function-search":
            return <FunctionSearch />;

        default:
            return (
                <div className="activity-empty">
                    找不到這項工具。
                </div>
            );
    }
}
