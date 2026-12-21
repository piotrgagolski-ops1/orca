import { defineFixture } from '../../../component-fixtures/component-fixture'
import type { ProviderRateLimits } from '../../../../../shared/agent-usage/rate-limits/rate-limit-types'
import { ProviderIdentityCard } from '../accounts/ProviderIdentityCard'
import { useTranslate } from '@/i18n/use-translate'
import { UsageRow } from './UsageRosterPanel'
import { getUsageRosterRowState } from './usage-roster-row-state'

const limits: ProviderRateLimits = {
  provider: 'antigravity',
  session: null,
  weekly: null,
  updatedAt: 1_798_000_000_000,
  status: 'unavailable',
  error:
    'Gemini Models: Your Gemini usage draws from your quota, with optional pay-as-you-go overages managed by your administrator. Contact your administrator for usage details.\n\nThird-Party Models: Not included in base quota. Usage is billed pay-as-you-go. Contact your administrator for access.',
  usageMetadata: { source: 'cli', failureKind: 'usage-unavailable' }
}

function QuotaCard({ p }: { p: ProviderRateLimits }): React.JSX.Element {
  const t = useTranslate()
  return (
    <div className="space-y-3">
      <UsageRow
        p={p}
        display="used"
        state={getUsageRosterRowState(p, false, t)}
        showSignInAction={false}
        now={limits.updatedAt}
        mode="compact"
      />
      <ProviderIdentityCard p={p} accountLabel="Managed account" usagePercentageDisplay="used" />
    </div>
  )
}

export const managedWorkspace = defineFixture({
  width: 360,
  render: () => <QuotaCard p={limits} />
})

export const refreshFailure = defineFixture({
  width: 360,
  render: () => (
    <QuotaCard
      p={{
        ...limits,
        status: 'error',
        error: 'Antigravity usage is not available. The Antigravity CLI did not report a quota.',
        usageMetadata: { source: 'cli', failureKind: 'parse' }
      }}
    />
  )
})
