// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface ICitizenshipLevelProvider {
    function getCitizenLevel(address user) external view returns (uint8);
}

interface IProposalRuleHook {
    function resolveVotingPeriod(
        address proposer,
        uint8 proposerLevel,
        uint8 targetLevel,
        bool isSettlementLiberation,
        uint256 settlementRadiusMeters,
        uint256 requestedVotingPeriod
    ) external view returns (uint256);

    function onProposalCreated(
        uint256 proposalId,
        address proposer,
        uint8 proposerLevel,
        uint8 targetLevel,
        bool isSettlementLiberation,
        uint256 settlementRadiusMeters,
        uint256 multiplierBps
    ) external;

    function onVoteCast(
        uint256 proposalId,
        address voter,
        uint8 voterLevel,
        bool support,
        uint256 amountConsumedScaled,
        uint256 effectiveImpactScaled
    ) external;

    function onProposalExecuted(
        uint256 proposalId,
        address executor,
        bool isSettlementLiberation,
        uint256 settlementRadiusMeters
    ) external;
}

interface IQuorumCalculator {
    function calculateQuorum(
        uint8 proposerLevel,
        uint8 targetLevel,
        bool isSettlementLiberation,
        uint256 baseQuorumScaled
    ) external view returns (uint256);
}

interface IHadETasarMarket {
    function onLeaseSettled(
        address lessor,
        address lessee,
        uint256 amountScaled,
        uint256 expiresAt
    ) external;
}

interface IJudicialModule {
    function onAppealResolved(address citizen, bool unfrozen, uint256 newPenaltyBps) external;
}
