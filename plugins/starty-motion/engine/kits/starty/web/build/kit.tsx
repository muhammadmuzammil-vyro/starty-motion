// Starty screen kit: renders real starty-web components to static HTML parts with {{slots}}.
// Run by bin/kit-refresh inside a starty-web checkout (needs its node_modules). Output: parts.json.
// Every part is the repo's own component or primitive with its own classes; nothing here is restyled.
import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Bubble, BubbleContent } from '@repo/ui/components/base/bubble';
import { InputGroup, InputGroupAddon, InputGroupTextarea } from '@repo/ui/components/base/input-group';
import { MessageHeader } from '@repo/ui/components/base/message';
import { Trace } from '@repo/ui/components/base/trace';
import { TraceList } from '@/modules/workspace/modules/starty/components/trace-list';
import { SEGMENTED_ITEM_CLASSES as ITEM } from '@/modules/workspace/components/segmented-control/constants/segmented-item-classes';
import { CircleDollarSign, Hammer, ListChecks, Mail, Users, Headset, ChartLine } from 'lucide-react';
import { cn } from 'cn';
import { PromptIdleControls } from '@/modules/home/components/operator-home/components/home-hero/components/home-prompt/components/prompt-idle-controls';
import { RequestBubble } from '@/modules/workspace/modules/starty/components/request-bubble';
import { TraceStepLine } from '@/modules/workspace/modules/starty/components/trace-step-line';
import { PlanStepMark } from '@/modules/workspace/components/plan-step-mark';
import { TurnStartLabel } from '@/modules/workspace/modules/starty/components/starty-turn-header/components/turn-start-label';
import { CapabilitiesButton } from '@/modules/workspace/modules/starty/components/starty-composer/components/capabilities-button';
import { ComposerActions } from '@/modules/workspace/modules/starty/components/starty-composer/components/composer-actions';
import { SectionTabContent } from '@/modules/workspace/layouts/workspace-layout/components/workspace-top-bar/components/section-nav/components/section-tab-content';
import { SECTION_TAB_CLASSES } from '@/modules/workspace/layouts/workspace-layout/components/workspace-top-bar/components/section-nav/constants/section-tab-classes';
import { LaunchStepsBar } from '@/modules/workspace/modules/setup/usecases/setup-page/components/setup-head/components/launch-steps-bar';
import { SetupRow } from '@/modules/workspace/modules/setup/usecases/setup-page/components/setup-row';
import { StartyMarkIcon } from '@/modules/core/icons/starty-mark-icon';
import { BuildUpMark } from '@/modules/core/components/build-up-mark';
import { TURN_START_STAGE_LABELS } from '@/modules/workspace/modules/starty/utils/get-turn-start-label/constants/turn-start-stage-labels';
import { BUILD_UP_STAGE_LAYER_COUNTS } from '@/modules/workspace/modules/starty/components/starty-turn-mark/hooks/use-build-up-progress/utils/get-build-up-target-count/constants/build-up-stage-layer-counts';
import { BUILD_UP_LAND_MS, BUILD_UP_STEP_MS, BUILD_UP_IDLE_CYCLE_MS } from '@/modules/core/constants/build-up-timing';
import { STARTY_HEADER_MARK_SIZE_PX } from '@/modules/workspace/modules/starty/constants/starty-header-mark-size';
import { GridTable, GridTableCell, GridTableRow } from '@/modules/workspace/components/grid-table';
import { MutedBadge } from '@/modules/workspace/components/muted-badge';
import { PersonAvatar } from '@/modules/workspace/components/person-avatar';
import { PersonStage } from '@/modules/workspace/modules/users/components/people-list/components/people-list-row/components/person-stage';
import segSrc from '@/modules/workspace/components/segmented-control/index.tsx?raw';
import { Textarea } from '@repo/ui/components/base/textarea';
import { Activity, Zap } from 'lucide-react';
import { PageHeader } from '@/modules/workspace/components/page-header';
import { StatusPill } from '@/modules/core/components/status-pill';
import { ListRow as EmailListRow } from '@/modules/workspace/modules/emails/components/list-row';
import { DraftCardHeader } from '@/modules/workspace/modules/support/components/draft-card-frame/components/draft-card-header';
import { DraftCardActions } from '@/modules/workspace/modules/support/components/draft-card-frame/components/draft-card-actions';
import { PublishProgressBar } from '@/modules/workspace/modules/build/modules/publish/components/deployment-view/components/progress-view/components/publish-progress-bar';
import { PublishStepList } from '@/modules/workspace/modules/build/modules/publish/components/deployment-view/components/progress-view/components/publish-steps/components/publish-step-list';
import { EventRow } from '@/modules/workspace/modules/analytics/components/event-row';
import { APP_ARRIVAL_DURATION_MS } from '@/modules/workspace/constants/app-arrival';
import draftSrc from '@/modules/workspace/modules/support/components/draft-card-frame/index.tsx?raw';
import arrivalSrc from '@/modules/workspace/constants/app-arrival/index.ts?raw';
import segmentSrc from '@/modules/workspace/modules/setup/usecases/setup-page/components/setup-head/components/launch-steps-bar/components/launch-step-segment/index.tsx?raw';
import tabsSrc from '@/modules/workspace/layouts/workspace-layout/components/workspace-top-bar/components/section-nav/components/section-tabs/index.tsx?raw';
import tabLabelCss from '@/modules/workspace/layouts/workspace-layout/components/workspace-top-bar/components/section-nav/components/section-tab-content/index.module.css?raw';
import freshCss from '@/modules/workspace/modules/analytics/components/event-row/index.module.css?raw';

import { CapabilityRow } from '@/modules/workspace/modules/capabilities/components/catalogue-item-row/components/capability-row';
import { CircleAddButton } from '@/modules/workspace/modules/capabilities/components/circle-add-button';
import { SectionHeader, SectionLinkButton } from '@/modules/workspace/modules/capabilities/components/section-header';
import { SearchField } from '@/modules/core/components/search-field';
import { Button } from '@repo/ui/components/base/button';
import { CAPABILITY_CATEGORIES } from '@/modules/workspace/modules/capabilities/constants/capability-categories';
import { getCapabilitiesViewCopy } from '@/modules/workspace/modules/capabilities/utils/get-capabilities-view-copy';
import { AppWindow, KeyRound, Layers, X } from 'lucide-react';
import capPopupSrc from '@/modules/workspace/modules/capabilities/components/capabilities-dialog/components/capabilities-dialog-popup/index.tsx?raw';
import capListSrc from '@/modules/workspace/modules/capabilities/components/capabilities-dialog/components/capabilities-list-view/index.tsx?raw';
import capNavSrc from '@/modules/workspace/modules/capabilities/components/capabilities-dialog/components/capabilities-list-view/components/capabilities-nav/index.tsx?raw';
import capBrowseSrc from '@/modules/workspace/modules/capabilities/components/capabilities-dialog/components/capabilities-list-view/components/list-view-content/components/browse-content/index.tsx?raw';
import dialogSrc from '../../../../packages/ui/src/components/base/dialog/index.tsx?raw';
import { SideSheetHeader } from '@/modules/workspace/components/side-sheet/components/side-sheet-header';
import { SideSheetBody } from '@/modules/workspace/components/side-sheet/components/side-sheet-body';
import { PublishSection } from '@/modules/workspace/components/publish-section';
import { VersionRow } from '@/modules/workspace/modules/build/modules/publish/components/versions-sheet/components/versions-content/components/versions-section/components/version-row';
import { IconCircleButton } from '@/modules/workspace/components/icon-circle-button';
import { RestoringCallout } from '@/modules/workspace/modules/build/modules/publish/components/versions-sheet/components/versions-content/components/restore-status-callout/components/restoring-callout';
import { RestoreResultCallout } from '@/modules/workspace/modules/build/modules/publish/components/versions-sheet/components/versions-content/components/restore-status-callout/components/restore-result-callout';
import { TimeDivider } from '@/modules/workspace/modules/starty/components/starty-thread/components/thread-scroller/components/thread-entries/components/thread-entry-item/components/time-divider';
import { VERSIONS_SHEET_COPY } from '@/modules/workspace/modules/build/modules/publish/components/versions-sheet/hooks/use-versions-sheet/constants/versions-sheet-copy';
import { RESTORE_STATUS_COPY } from '@/modules/workspace/modules/build/modules/publish/components/versions-sheet/components/versions-content/components/restore-status-callout/hooks/use-restore-status-callout/constants/restore-status-copy';
import { RESPONSIVE_ACTIONS_CLASSES } from '@repo/ui/constants/responsive-actions-classes';
import { Ellipsis, Eye, MessageCircle } from 'lucide-react';
import { ButtonSpinner } from '@/modules/workspace/components/button-spinner';
import verRestoringSrc from '@/modules/workspace/modules/build/modules/publish/components/versions-sheet/components/versions-content/components/versions-section/components/version-row/components/restoring-row-status/index.tsx?raw';
import verSheetSrc from '@/modules/workspace/components/side-sheet/index.tsx?raw';
import verVersionsSheetSrc from '@/modules/workspace/modules/build/modules/publish/components/versions-sheet/index.tsx?raw';
import verSectionSrc from '@/modules/workspace/modules/build/modules/publish/components/versions-sheet/components/versions-content/components/versions-section/index.tsx?raw';
import verMenuSrc from '@/modules/workspace/modules/build/modules/publish/components/versions-sheet/components/versions-content/components/versions-section/components/version-row/components/version-row-menu/index.tsx?raw';
import verMenuItemSrc from '@/modules/workspace/modules/build/modules/publish/components/versions-sheet/components/versions-content/components/versions-section/components/version-row/components/version-row-menu/components/version-menu-item/index.tsx?raw';
import verDialogSrc from '@/modules/workspace/components/restore-version-dialog/index.tsx?raw';
import verUiSheetSrc from '../../../../packages/ui/src/components/base/sheet/index.tsx?raw';
import verUiAlertSrc from '../../../../packages/ui/src/components/base/alert-dialog/index.tsx?raw';
import verUiMenuSrc from '../../../../packages/ui/src/components/base/dropdown-menu/index.tsx?raw';
import { TemplateCard } from '@/modules/home/components/operator-home/components/template-gallery/components/template-card';
import { TemplateCategoryChip } from '@/modules/home/components/operator-home/components/template-gallery/components/template-category-chip';
import { TemplateShowcase } from '@/modules/home/components/operator-home/components/template-gallery/components/template-dialog/components/template-showcase';
import { TemplateSummary } from '@/modules/home/components/operator-home/components/template-gallery/components/template-dialog/components/template-summary';
import { TemplateFacts } from '@/modules/home/components/operator-home/components/template-gallery/components/template-dialog/components/template-facts';
import { TemplateForkAction } from '@/modules/home/components/operator-home/components/template-gallery/components/template-dialog/components/template-fork-action';
import { TEMPLATE_CATEGORY_LABELS, TEMPLATE_CATEGORY_SLUGS } from '@/modules/home/constants/template-categories';
import { ForkState } from '@/modules/home/components/operator-home/components/your-businesses/components/fork-state';
import { BusinessThumbnail } from '@/modules/home/components/operator-home/components/your-businesses/components/business-thumbnail';
import { BusinessFavicon } from '@/modules/home/components/operator-home/components/your-businesses/components/business-favicon';
import { SpotlightPreview } from '@/modules/home/components/operator-home/components/your-businesses/components/business-spotlight/components/spotlight-preview';
import { XIcon } from 'lucide-react';
import tplGallerySrc from '@/modules/home/components/operator-home/components/template-gallery/index.tsx?raw';
import tplGridSrc from '@/modules/home/components/operator-home/components/template-gallery/components/template-grid/index.tsx?raw';
import tplTabsSrc from '@/modules/home/components/operator-home/components/template-gallery/components/template-category-tabs/index.tsx?raw';
import tplModalSrc from '@/modules/home/components/operator-home/components/template-gallery/components/template-dialog/components/template-modal/index.tsx?raw';
import tplHomeSrc from '@/modules/home/components/operator-home/hooks/use-operator-home/index.ts?raw';
import tplBizSrc from '@/modules/home/components/operator-home/components/your-businesses/index.tsx?raw';
import tplTileSrc from '@/modules/home/components/operator-home/components/your-businesses/components/business-tile/index.tsx?raw';
import tplSpotSrc from '@/modules/home/components/operator-home/components/your-businesses/components/business-spotlight/index.tsx?raw';
import tplForkActSrc from '@/modules/home/components/operator-home/components/your-businesses/components/fork-actions/index.tsx?raw';
import { Building2 } from 'lucide-react';
import { SoftTabs } from '@/modules/workspace/components/soft-tabs';
import { ConnectorLogo } from '@/modules/workspace/components/connector-logo';
import { AccountsTabIntro } from '@/modules/workspace/modules/capabilities/components/capabilities-dialog/components/capabilities-list-view/components/list-view-content/components/accounts-content/components/accounts-tab-intro';
import { OrgAccountRow } from '@/modules/workspace/modules/capabilities/components/capabilities-dialog/components/capabilities-list-view/components/list-view-content/components/accounts-content/components/org-accounts-section/components/org-account-row';
import { ConnectedAccountsFilters } from '@/modules/workspace/modules/capabilities/components/capabilities-dialog/components/capabilities-list-view/components/list-view-content/components/accounts-content/components/connected-accounts-section/components/connected-accounts-filters';
import { CONNECTED_ACCOUNT_STATUS_LABELS } from '@/modules/workspace/modules/capabilities/components/capabilities-dialog/components/capabilities-list-view/components/list-view-content/components/accounts-content/components/connected-accounts-section/constants/connected-account-status-labels';
import accContentSrc from '@/modules/workspace/modules/capabilities/components/capabilities-dialog/components/capabilities-list-view/components/list-view-content/components/accounts-content/index.tsx?raw';
import accOrgSrc from '@/modules/workspace/modules/capabilities/components/capabilities-dialog/components/capabilities-list-view/components/list-view-content/components/accounts-content/components/org-accounts-section/index.tsx?raw';
import accUsersSrc from '@/modules/workspace/modules/capabilities/components/capabilities-dialog/components/capabilities-list-view/components/list-view-content/components/accounts-content/components/connected-accounts-section/index.tsx?raw';
import accTableSrc from '@/modules/workspace/modules/capabilities/components/capabilities-dialog/components/capabilities-list-view/components/list-view-content/components/accounts-content/components/connected-accounts-section/components/connected-accounts-table/index.tsx?raw';
import { ArrowLeft, Bot, Brain, Check, Plug, Plus } from 'lucide-react';
import { Checkbox } from '@repo/ui/components/base/checkbox';
import { Input } from '@repo/ui/components/base/input';
import { Spinner } from '@repo/ui/components/base/spinner';
import { UnderlineTabs } from '@/modules/core/components/underline-tabs';
import { CapabilityOverview } from '@/modules/workspace/components/capability-overview';
import { AGENT_TABS } from '@/modules/workspace/constants/agent-tabs';
import { AgentSectionHeader } from '@/modules/workspace/modules/agents/components/agent-section-header';
import { AgentSwitch } from '@/modules/workspace/modules/agents/components/agent-switch';
import { AgentTabLayout } from '@/modules/workspace/modules/agents/components/agent-tab-layout';
import { AGENT_TAB_LABELS } from '@/modules/workspace/modules/agents/components/agent-view/constants/agent-tab-labels';
import { MemoryTab } from '@/modules/workspace/modules/agents/components/agent-view/components/memory-tab';
import { MAX_AGENT_CONNECTOR_TOOLS } from '@/modules/workspace/modules/agents/components/agent-view/components/connectors-tab/constants/max-agent-connector-tools';
import { getCapabilityKindLabel } from '@/modules/workspace/utils/get-capability-contract';
import agtHeaderSrc from '@/modules/workspace/modules/agents/components/agent-view/components/agent-header/index.tsx?raw';
import agtIdentitySrc from '@/modules/workspace/modules/agents/components/agent-view/components/agent-identity/index.tsx?raw';
import agtActionsSrc from '@/modules/workspace/modules/agents/components/agent-view/components/agent-header/components/agent-header-actions/index.tsx?raw';
import agtStateSrc from '@/modules/workspace/components/capability-state-action/index.tsx?raw';
import agtTabListSrc from '@/modules/workspace/modules/agents/components/agent-view/components/agent-tab-list/index.tsx?raw';
import agtSaveSrc from '@/modules/workspace/modules/agents/components/agent-view/components/agent-save-status/index.tsx?raw';
import agtListSrc from '@/modules/workspace/modules/agents/components/agent-view/components/connectors-tab/components/connector-list/index.tsx?raw';
import agtRowSrc from '@/modules/workspace/modules/agents/components/agent-view/components/connectors-tab/components/connector-list/components/connector-row/index.tsx?raw';
import agtPickerSrc from '@/modules/workspace/modules/agents/components/agent-view/components/connectors-tab/components/connector-picker/index.tsx?raw';
import agtKitSrc from '@/modules/workspace/modules/agents/components/agent-view/components/connectors-tab/components/connector-picker/components/toolkit-step/index.tsx?raw';
import agtToolSrc from '@/modules/workspace/modules/agents/components/agent-view/components/connectors-tab/components/connector-picker/components/tool-step/index.tsx?raw';
import agtSettingsSrc from '@/modules/workspace/modules/agents/components/agent-view/components/customize-tab/components/settings-section/index.tsx?raw';
import { ClarifyOption } from '@/modules/workspace/modules/starty/components/clarify-card/components/clarify-option';
import { OwnAnswerField } from '@/modules/workspace/modules/starty/components/clarify-card/components/own-answer-field';
import { CLARIFY_ACTION_TOUCH_CLASSES } from '@/modules/workspace/modules/starty/components/clarify-card/constants/clarify-action-touch-classes';
import { STICKY_CARD_FOOTER_TOUCH_CLASSES } from '@/modules/workspace/modules/starty/constants/sticky-card-footer-touch-classes';
import { ClarifyAskingLine } from '@/modules/workspace/modules/starty/components/clarify-asking-line';
import { ClarifyAnswerLine } from '@/modules/workspace/modules/starty/components/clarify-answer-line';
import clrCardSrc from '@/modules/workspace/modules/starty/components/clarify-card/index.tsx?raw';
const konst = (src: string, name: string) => (src.match(new RegExp(`const ${name}\\s*=\\s*'([^']*)'`)) || [])[1] ?? '';
const TRACK = konst(segSrc, 'TRACK_CLASSES');
const noop = () => {};
const r = (n: ReactNode) => renderToStaticMarkup(<>{n}</>);
const out: Record<string, string> = {};
const errors: Record<string, string> = {};
const part = (name: string, fn: () => ReactNode) => { try { out[name] = r(fn()); } catch (e) { errors[name] = String((e as Error).message).slice(0, 300); } };

// ── Home ────────────────────────────────────────────────────────────────────────────
part('home-greeting', () => <h1 className="text-center text-[28px]/tight font-semibold tracking-tight md:text-4xl/tight">{'{{text}}'}</h1>);
part('home-prompt', () => (
  <form className="relative flex min-h-32 w-full flex-col justify-between gap-3.5 rounded-[20px] border border-input bg-background pt-4 pr-2.5 pb-2.5 pl-4">
    <div data-slot="text" className="h-12 w-full overflow-hidden text-base text-foreground">{'{{text}}'}</div>
    <PromptIdleControls canSend isDisabled={false} isSubmitting={false} isMicSupported isAttachingShown uploadWaitId="w" uploadWaitReason={null} isSendDimmed={false} onAddFiles={noop} onTranscribe={noop} />
  </form>
));
part('home-prompt-idle', () => (
  <PromptIdleControls canSend={false} isDisabled={false} isSubmitting={false} isMicSupported isAttachingShown uploadWaitId="w" uploadWaitReason={null} isSendDimmed onAddFiles={noop} onTranscribe={noop} />
));

// ── Starty chat column ───────────────────────────────────────────────────────────────
part('request-bubble', () => <RequestBubble text="{{text}}" />);
// Turn start (the "thinking" states, product order): the header label steps Sending → Message received
// (→ Project created on a project's first turn) → Getting to work while the Starty mark builds layer by layer.
// Then the header is replaced by the reply; for a plan turn that is only the plan trace (title "Plan").
for (const stage of ['sending', 'received', 'project-created', 'starting'] as const) part(`turn-label-${stage}`, () => <TurnStartLabel start={{ stage }} />);
part('turn-header', () => (
  <MessageHeader className="gap-2 px-0 text-foreground"><span className="flex min-w-0 items-center gap-2 text-sm/5">{'{{children}}'}</span></MessageHeader>
));
// turn-mark-<n>: n layers landed, the next one waiting (dashed, pulsing); turn-mark-idle: all landed, middle dips, top hovers
for (const n of [1, 2, 3]) part(`turn-mark-${n}`, () => <BuildUpMark progress={{ builtCount: n, isIdling: false }} surface="background" size={STARTY_HEADER_MARK_SIZE_PX} />);
part('turn-mark-idle', () => <BuildUpMark progress={{ builtCount: 3, isIdling: true }} surface="background" size={STARTY_HEADER_MARK_SIZE_PX} />);
part('turn-mark-settled', () => <StartyMarkIcon size={STARTY_HEADER_MARK_SIZE_PX} />);
const num = (src: string, re: RegExp) => +((src.match(re) || [])[1] ?? NaN);
const bez = (src: string) => (src.match(/cubic-bezier\(([\d.,\s]+)\)/) || [])[1]?.split(',').map(Number);
const motion = {
  appArrival: { ms: APP_ARRIVAL_DURATION_MS, ease: bez(arrivalSrc) },
  launchSegment: { ms: num(segmentSrc, /duration-(\d+)/) },
  tabPill: { ms: num(tabsSrc, /data-\[motion=select\]:duration-(\d+)/), ease: bez(tabsSrc) },
  tabLabel: { ms: num(tabLabelCss, /label-enter (\d+)ms/), delayMs: num(tabLabelCss, /label-enter \d+ms [^;]*?(\d+)ms both/), ease: bez(tabLabelCss) },
  freshRow: { ms: num(freshCss, /fresh-row-highlight ([\d.]+)s/) * 1000 },
  planSpin: { ms: 1000 }, // Tailwind animate-spin on the running step's LoaderCircle (runs live via Kit.sync)
};
const meta = { motion, turnStart: { labels: TURN_START_STAGE_LABELS, layers: BUILD_UP_STAGE_LAYER_COUNTS, landMs: BUILD_UP_LAND_MS, stepMs: BUILD_UP_STEP_MS, idleMs: BUILD_UP_IDLE_CYCLE_MS } };
part('plan-head-running', () => <TraceStepLine icon={<ListChecks strokeWidth={1.75} />} title="{{title}}" status="running" description="{{progress}}" />);
part('plan-head-done', () => <TraceStepLine icon={<ListChecks strokeWidth={1.75} />} title="{{title}}" description="{{progress}}" />);
for (const mark of ['done', 'running', 'pending'] as const)
  part(`plan-step-${mark}`, () => <TraceStepLine icon={<PlanStepMark mark={mark} />} title="{{title}}" status={mark === 'running' ? 'running' : undefined} isMultiline />);
part('trace', () => <Trace><TraceList label="{{label}}">{'{{children}}'}</TraceList></Trace>);
part('tool-line', () => <TraceStepLine prefix="{{prefix}}" title="{{title}}" />);
part('workspace-composer', () => (
  <form className="@container">
    <InputGroup className="rounded-[24px] bg-background dark:bg-background">
      <InputGroupTextarea rows={2} readOnly defaultValue="{{text}}" className="max-h-48 min-h-11 px-3.5 pt-3 pb-1 text-base/normal text-pretty md:text-base/normal md:pointer-fine:text-[15px]/normal" />
      <InputGroupAddon align="block-end" className="gap-1.5 px-2 pb-2">
        <div className="flex min-w-0 items-center gap-1.5"><CapabilitiesButton onOpen={noop} /></div>
        <ComposerActions isWorking={false} isTranscriptionSupported hasDraftContent canSend isStopDisabled={false} isStopping={false} stopLabel="Stop" onTranscribe={noop} onStop={noop} />
      </InputGroupAddon>
    </InputGroup>
  </form>
));

// ── Workspace top bar: section tabs ──────────────────────────────────────────────────
const SECTIONS = [['build', 'Build', Hammer], ['setup', 'Setup', ListChecks], ['users', 'Users', Users], ['revenue', 'Revenue', CircleDollarSign], ['emails', 'Emails', Mail], ['support', 'Support', Headset], ['analytics', 'Analytics', ChartLine]] as const;
part('section-tabs', () => (
  <nav data-size="sm" className={TRACK}>
    <span data-slot="pill" aria-hidden className="pointer-events-none absolute inset-y-0.75 rounded-full bg-background shadow-[0_1px_2px_rgba(15,15,15,0.08)] ring-1 ring-foreground/4" />
    {SECTIONS.map(([key, label, Icon]) => (
      <a key={key} data-tab={key} className={cn(ITEM, 'aria-[current=page]:text-foreground', SECTION_TAB_CLASSES)}>
        <SectionTabContent icon={Icon} label={label} labelState="shown" />
      </a>
    ))}
  </nav>
));

// ── Setup ────────────────────────────────────────────────────────────────────────────
part('launch-steps-bar', () => <LaunchStepsBar label="{{label}}" doneCount={1} totalCount={3} segments={[{ key: 'a', isDone: true }, { key: 'b', isDone: false }, { key: 'c', isDone: false }]} />);
for (const tile of ['todo', 'done', 'starty'] as const)
  part(`setup-row-${tile}`, () => <SetupRow icon={CircleDollarSign} tile={tile} name="{{name}}" line="{{line}}" />);

part('setup-list', () => <ul className="flex flex-col">{'{{children}}'}</ul>);

// ── Revenue / Users rows (the real rows' primitives and classes; the row link is a plain span) ─────────────
part('grid-table', () => <GridTable columns="minmax(0,1fr) auto auto auto">{'{{children}}'}</GridTable>);
part('payment-row', () => (
  <GridTableRow>
    <GridTableCell className="flex items-center gap-3">
      <PersonAvatar personId="{{name}}" initials="{{initials}}" />
      <span className="flex min-w-0 flex-col leading-[1.35]">
        <span className="min-w-0 truncate text-sm/[1.35] font-medium text-foreground">{'{{name}}'}</span>
        <span className="min-w-0 truncate text-[13px]/[1.35] text-muted-foreground">{'{{email}}'}</span>
      </span>
    </GridTableCell>
    <GridTableCell><MutedBadge className="max-w-full truncate">{'{{plan}}'}</MutedBadge></GridTableCell>
    <GridTableCell align="end"><span className="text-sm/normal font-semibold text-foreground tabular-nums">{'{{amount}}'}</span></GridTableCell>
    <GridTableCell className="text-[13px]/normal text-muted-foreground">{'{{day}}'}</GridTableCell>
  </GridTableRow>
));
part('person-row', () => (
  <GridTableRow>
    <GridTableCell className="flex items-center gap-3">
      <PersonAvatar personId="{{name}}" initials="{{initials}}" />
      <span className="flex min-w-0 flex-col gap-px">
        <span className="min-w-0 truncate text-sm/[1.35] font-medium text-foreground">{'{{name}}'}</span>
        <span className="min-w-0 truncate text-[13px]/[1.35] text-muted-foreground">{'{{email}}'}</span>
      </span>
    </GridTableCell>
    <GridTableCell><PersonStage label="{{stage}}" dotClassName="bg-success" /></GridTableCell>
    <GridTableCell><MutedBadge className="max-w-full truncate">{'{{plan}}'}</MutedBadge></GridTableCell>
    <GridTableCell className="text-[13px]/normal text-muted-foreground">{'{{day}}'}</GridTableCell>
  </GridTableRow>
));

// ── Page frame: the workspace page around a section (real PageHeader) ─────────────────────
part('page-header', () => <PageHeader title="{{title}}" description="{{description}}" />);

// Rows built on <Link>/route params: run.mjs swaps the router for a static shim (Link = plain <a>, fixed params)
const withRouter = (n: ReactNode) => n;

// ── Emails: an automatic journey row (status pill tones: success warning danger brand info neutral muted draft) ──
for (const tone of ['success', 'draft', 'warning'] as const)
  part(`email-row-${tone}`, () => withRouter(
    <ul><EmailListRow icon={Zap} name="{{name}}" namePill={<StatusPill tone={tone}>{'{{pill}}'}</StatusPill>} to="/app/$projectId/emails/automatic/$journeyId"
      params={{ projectId: 'p', journeyId: 'j' }} line="{{line}}" status={<span className="text-sm/normal font-semibold tabular-nums text-foreground">{'{{figure}}'}</span>} /></ul>));

// ── Support: Starty's drafted reply waiting for approval (DraftCardFrame's own shell classes, header, editor, actions) ──
const DRAFT_SHELL = (draftSrc.match(/<section[\s\S]*?className="([^"]+)"/) || [])[1] ?? '';
part('support-draft', () => (
  <section className={DRAFT_SHELL}>
    <DraftCardHeader titleId="d" email="{{email}}" />
    <div className="flex flex-col gap-2.5 px-4.5 pt-3 pb-3.5"><Textarea readOnly defaultValue="{{text}}" className="max-h-96 min-h-24 resize-none rounded-xl px-3.5 py-3 text-base/relaxed text-pretty md:text-sm/relaxed" /></div>
    <DraftCardActions improveButtonRef={{ current: null }} sendLabel="Send" isSending={false} isSendDisabled={false} isDiscarding={false} areOtherActionsDisabled={false} isImproveOpen={false} isEdited={false} onSend={noop} onImprove={noop} onDiscard={noop} />
  </section>
));

// ── Analytics: a live event row; fresh rows flash brand and fade (the product's own fresh-row-highlight) ──
for (const fresh of [true, false])
  part(`event-row${fresh ? '-fresh' : ''}`, () => withRouter(
    <ul><EventRow isFresh={fresh} isPersonShown now={Date.parse('2026-01-01T12:00:30Z')} onOpen={noop}
      event={{ uuid: 'e', event: '{{event}}', timestamp: '2026-01-01T12:00:00Z', distinct_id: 'd', person_id: 'p', pathname: '{{path}}', properties: {}, person_properties: { email: '{{who}}' } } as never} /></ul>));

// ── Publish: the deployment view's progress bar and step list (stages tick with the plan's own marks) ──
part('publish-bar', () => <PublishProgressBar progress={{ currentLabel: '{{label}}', stepText: '{{step}}', stepCount: 7, stepNumber: 1, ariaValueText: '', widthStyle: { width: '0%' }, currentNote: null } as never} />);
for (const mark of ['done', 'running', 'pending'] as const)
  part(`publish-step-${mark}`, () => <PublishStepList steps={[{ stage: 's', label: '{{label}}', mark, isCurrent: mark === 'running', isStalled: false, srMarkLabel: '', note: null }] as never} />);

// ── Capabilities: the composer's Capabilities dialog, desktop popup (CapabilitiesDialogPopup's own size/radius/shadow on the
// dialog surface), list header (title, description, SearchField, close), sidebar nav (NavLink classes read from the source),
// browse sections (SectionHeader + CapabilityRow) and the row's add states (CircleAddButton idle/pending, StatusPill Added).
// The popup and nav are base-ui/router-bound, so their markup is rebuilt from the classes in their source files. ──
const q1 = (src: string, re: RegExp) => (src.match(re) || [])[1] ?? '';
const CAP_POPUP = q1(capPopupSrc, /surface === 'desktop'[\s\S]*?className="([^"]+)"/);
const DLG_SURFACE = 'rounded-xl bg-popover text-sm text-popover-foreground ring-1 ring-foreground/10 outline-none'; // DialogContent's surface classes (minus fixed centring and open/close animation)
const CAP_HEADER = q1(capListSrc, /<header className="([^"]+)"/);
const CAP_TITLE = cn(q1(dialogSrc, /data-slot="dialog-title"[\s\S]*?cn\(\s*'([^']+)'/), q1(capListSrc, /<DialogTitle className="([^"]+)"/));
const CAP_DESC = cn(q1(dialogSrc, /data-slot="dialog-description"[\s\S]*?cn\(\s*'([^']+)'/), q1(capListSrc, /<DialogDescription className="([^"]+)"/));
const NAV_BASE = q1(capNavSrc, /className=\{cn\(\s*'(flex shrink-0 items-center font-medium[^']+)'/);
const NAV_SIDE = q1(capNavSrc, /'(h-7\.5 gap-2 rounded-\[8px\][^']+)':\s*layout === 'sidebar'/);
const NAV_SHELL = q1(capNavSrc, /aria-label="Capability categories"\s*className="([^"]+)"/);
const GROUP = konst(capNavSrc, 'GROUP_LABEL_CLASSES');
const NAV_COUNT = q1(capNavSrc, /<span className="(text-xs\/normal font-medium text-muted-foreground tabular-nums)">/);
const CAP_CATS = ['agents', 'image', 'video', 'audio', 'vision', 'text', 'documents', 'web'] as const;
const navLink = (Icon: typeof Layers, label: string, count: string, on: boolean) => (
  <a aria-current={on ? 'page' : undefined} className={cn(NAV_BASE, NAV_SIDE)}><Icon aria-hidden strokeWidth={1.75} className="size-3.5 shrink-0" /><span className="min-w-0 flex-1 truncate">{label}</span><span className={NAV_COUNT}>{count}</span></a>
);
const capNav = (active: 'all' | 'in-product') => (
  <nav aria-label="Capability categories" className={NAV_SHELL}>
    {navLink(AppWindow, getCapabilitiesViewCopy('in-product').navLabel, '{{n_in}}', active === 'in-product')}
    <span className={GROUP}>Browse</span>
    {navLink(Layers, getCapabilitiesViewCopy('all').navLabel, '{{n_all}}', active === 'all')}
    {CAP_CATS.map(k => <span key={k}>{navLink(CAPABILITY_CATEGORIES[k].icon, CAPABILITY_CATEGORIES[k].label, `{{n_${k}}}`, false)}</span>)}
    <span className={GROUP}>Accounts</span>
    <a className={cn(NAV_BASE, NAV_SIDE)}><KeyRound aria-hidden strokeWidth={1.75} className="size-3.5 shrink-0" /><span className="min-w-0 flex-1 truncate">{getCapabilitiesViewCopy('accounts').navLabel}</span></a>
  </nav>
);
for (const view of ['all', 'in-product'] as const)
  part(`cap-dialog-${view}`, () => (
    <div data-slot="dialog-content" className={cn(DLG_SURFACE, CAP_POPUP)}>
      <header className={CAP_HEADER}>
        <div className="flex min-w-0 flex-1 flex-col gap-1"><div className="flex flex-wrap items-center gap-x-2.5 gap-y-2"><h2 className={CAP_TITLE}>{getCapabilitiesViewCopy(view).title}</h2></div><p className={CAP_DESC}>{getCapabilitiesViewCopy(view).description}</p></div>
        <div className="flex shrink-0 items-center gap-2"><SearchField value="" onValueChange={noop} debounceMs={0} placeholder="Search capabilities" className="in-data-[slot=fullscreen-sheet]:h-10" />
          <Button variant="ghost" size="icon" aria-label="Close" className="shrink-0 text-foreground"><X aria-hidden strokeWidth={1.75} className="size-4" /></Button></div>
      </header>
      <div className="flex min-h-0 flex-1">{capNav(view)}<div className="flex min-w-0 flex-1 flex-col overflow-y-auto">{'{{children}}'}</div></div>
    </div>
  ));
const BROWSE_WRAP = q1(capBrowseSrc, /<div className="(flex flex-col gap-5 px-6[^"]+)"/);
const BROWSE_SECTION = q1(capBrowseSrc, /aria-label=\{category\.label\}\s*className="([^"]+)"/);
const BROWSE_GRID = q1(capBrowseSrc, /<ul className="([^"]+)"/);
part('cap-browse', () => <div className={BROWSE_WRAP}>{'{{children}}'}</div>);
part('cap-section', () => (
  <section className={BROWSE_SECTION}>
    <SectionHeader title="{{title}}" count="{{count}}" action={<SectionLinkButton onClick={noop}>{'See all {{count}}'}</SectionLinkButton>} />
    <ul className={BROWSE_GRID}>{'{{children}}'}</ul>
  </section>
));
const IconSlot = (() => <>{'{{icon}}'}</>) as unknown as typeof Layers; // the row's category icon is filled from a cap-icon-* part
for (const state of ['idle', 'pending', 'added'] as const)
  part(`cap-row-${state}`, () => <CapabilityRow icon={IconSlot} name="{{name}}" description="{{description}}"
    action={<CircleAddButton name="{{name}}" state={state} disabledReason={null} onAdd={noop} />} />);
for (const k of CAP_CATS) part(`cap-icon-${k}`, () => { const I = CAPABILITY_CATEGORIES[k].icon; return <I strokeWidth={1.75} className="size-4" />; });

// ── versions (parts written from starty-web source, see LEARNINGS) ──
// ── Versions: Build → "Versions and site" opens the left SideSheet titled "Versions". SheetContent / SheetTitle /
// SheetDescription / AlertDialog / DropdownMenu are base-ui popups (no SSR without an open root), so their markup is
// rebuilt from the class strings in their source files; header, body, section, rows and callouts are the real components. ──
const vq = (src: string, re: RegExp) => (src.match(re) || [])[1] ?? '';
const vdrop = (cls: string, re: RegExp) => cls.split(/\s+/).filter(t => !re.test(t)).join(' '); // only positioning (the film places the part)
const VER_SHEET = vdrop(cn(vq(verUiSheetSrc, /data-slot="sheet-content"[\s\S]*?cn\(\s*'([^']+)'/), vq(verSheetSrc, /<SheetContent[\s\S]*?className="([^"]+)"/)),
  /^(fixed|z-50|data-\[side=left\]:(inset-y-0|left-0))$/);
const VER_TITLE = cn(vq(verUiSheetSrc, /data-slot="sheet-title"[\s\S]*?cn\(\s*'([^']+)'/), vq(verSheetSrc, /<SheetTitle className="([^"]+)"/));
const VER_DESC = cn(vq(verUiSheetSrc, /data-slot="sheet-description"[\s\S]*?cn\(\s*'([^']+)'/), vq(verSheetSrc, /<SheetDescription className="([^"]+)"/));
const VER_TITLE_SPAN = vq(verVersionsSheetSrc, /<span title=\{title\} className="([^"]+)"/);
const VER_BODY = vq(verVersionsSheetSrc, /bodyClassName="([^"]+)"/);
const VER_UL = vq(verSectionSrc, /<ul className="([^"]+)"/);
const VER_SECTION_CLS = vq(verSectionSrc, /<PublishSection[^>]*className="([^"]+)"/);
const verSheet = (nested: boolean) => (
  <div data-slot="sheet-content" data-side="left" data-size="default" data-nested-dialog-open={nested ? '' : undefined} className={VER_SHEET}>
    <SideSheetHeader onClose={noop}
      title={<h2 className={VER_TITLE}><span className={VER_TITLE_SPAN}>{VERSIONS_SHEET_COPY.TITLE}</span></h2>}
      subtitle={<p className={VER_DESC}>{'{{subtitle}}'}</p>} />
    <SideSheetBody className={VER_BODY}>{'{{children}}'}</SideSheetBody>
  </div>
);
part('ver-sheet', () => verSheet(false));
part('ver-sheet-dimmed', () => verSheet(true)); // the sheet's own after: scrim while the restore dialog is open on top
part('ver-section', () => <PublishSection title="Versions" className={VER_SECTION_CLS}><ul className={VER_UL}>{'{{children}}'}</ul></PublishSection>);

// Version rows: the real VersionRow. Its menu trigger is a base-ui DropdownMenuTrigger, so the row is rendered menu-less
// and the trigger (IconCircleButton with the source's own props) is appended in the same slot.
const VER_TRIGGER = vq(verMenuSrc, /data-version-menu=\{row\.number\}\s*className="([^"]+)"/);
const VER_TRIGGER_ICON = vq(verMenuSrc, /iconClassName="([^"]+)"/);
const verTrigger = <IconCircleButton label="More for {{title}}" icon={Ellipsis} variant="ghost" className={VER_TRIGGER} iconClassName={VER_TRIGGER_ICON} />;
const VER_RESTORING = vq(verRestoringSrc, /<span className="([^"]+)"/);
const VER_RESTORING_SPIN = vq(verRestoringSrc, /<ButtonSpinner[^>]*className="([^"]+)"/);
type VerRowState = 'plain' | 'current' | 'live' | 'current-live' | 'undone' | 'restoring';
const verRow = (s: VerRowState) => {
  const live = s === 'live' || s === 'current-live';
  const current = s === 'current' || s === 'current-live';
  const row = { number: 1, menuLabel: '', title: '{{title}}', time: '{{time}}',
    liveLine: live ? { text: '{{live_line}}', isLive: true } : null, isCurrent: current, isLive: live, isUndone: s === 'undone',
    isRestoringTarget: false, restore: null, makeLive: null, openInChat: null, hasMenu: false };
  const html = r(<VersionRow row={row} projectId="p" />);
  const tail = (s === 'restoring'
    ? r(<span className={VER_RESTORING}><ButtonSpinner position={null} className={VER_RESTORING_SPIN} />{'Restoring… {{clock}}'}</span>) : '')
    + (current ? '' : r(verTrigger));
  return html.replace(/<\/li>$/, `${tail}</li>`);
};
for (const s of ['plain', 'current', 'live', 'current-live', 'undone', 'restoring'] as const)
  try { out[`ver-row-${s}`] = verRow(s); } catch (e) { errors[`ver-row-${s}`] = String((e as Error).message).slice(0, 300); }

// Row menu (DropdownMenuContent + VersionMenuItem classes). "highlight" = the item's own focus: classes applied.
const VER_MENU = cn(vq(verUiMenuSrc, /function DropdownMenuContent[\s\S]*?cn\(\s*'([^']+)'/), vq(verMenuSrc, /<DropdownMenuContent align="end" className="([^"]+)"/));
const VER_ITEM_BASE = vq(verUiMenuSrc, /function DropdownMenuItem[\s\S]*?cn\(\s*"([^"]+)"/);
const VER_ITEM = cn(VER_ITEM_BASE, vq(verMenuItemSrc, /onClick=\{action\.run\}\s*className="([^"]+)"/));
const VER_ITEM_FOCUS = VER_ITEM_BASE.split(/\s+/).filter(t => /^focus:[a-z]/.test(t) && !t.includes('**')).map(t => t.slice(6)).join(' ');
const verItem = (Icon: typeof Eye, label: string, desc: string | null, hi: boolean) => (
  <div role="menuitem" data-slot="dropdown-menu-item" data-variant="default" data-highlighted={hi ? '' : undefined} className={cn(VER_ITEM, hi && VER_ITEM_FOCUS)}>
    <Icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 flex-none" />
    <span className="flex min-w-0 flex-col gap-0.5"><span className="text-[13px]/normal font-medium text-foreground">{label}</span>
      {desc && <span className="text-xs/[1.45] text-pretty text-muted-foreground">{desc}</span>}</span>
  </div>
);
part('ver-menu', () => <div role="menu" data-slot="dropdown-menu-content" data-side="bottom" className={VER_MENU}>{'{{children}}'}</div>);
for (const hi of [false, true]) part(`ver-menu-restore${hi ? '-highlight' : ''}`, () => verItem(Eye, 'Restore', '{{description}}', hi));
part('ver-menu-chat', () => verItem(MessageCircle, 'Open in chat', null, false));

// Restore confirm: AlertDialogContent (minus fixed centring + open/close animation) with RestoreVersionDialog's classes.
const VER_DLG = vdrop(cn(vq(verUiAlertSrc, /function AlertDialogContent[\s\S]*?cn\(\s*'([^']+)'/), vq(verDialogSrc, /<ResponsiveAlertDialogContent[\s\S]*?className="([^"]+)"/)),
  /^(fixed|top-1\/2|left-1\/2|z-50|-translate-1\/2|data-(open|closed):.*)$/);
const VER_DLG_TITLE = cn(vq(verUiAlertSrc, /function AlertDialogTitle[\s\S]*?cn\(\s*'([^']+)'/), vq(verDialogSrc, /<ResponsiveAlertDialogTitle className="([^"]+)"/));
const VER_DLG_DESC = cn(vq(verUiAlertSrc, /function AlertDialogDescription[\s\S]*?cn\(\s*'([^']+)'/), vq(verDialogSrc, /<ResponsiveAlertDialogDescription className="([^"]+)"/));
const VER_BACKDROP = vdrop(vq(verUiAlertSrc, /function AlertDialogOverlay[\s\S]*?cn\(\s*'([^']+)'/), /^(fixed|data-(open|closed):.*)$/);
part('ver-backdrop', () => <div data-slot="alert-dialog-overlay" className={VER_BACKDROP} />);
part('ver-restore-dialog', () => (
  <div role="alertdialog" data-slot="alert-dialog-content" data-size="default" className={VER_DLG}>
    <div className="flex flex-col gap-1.5"><h2 className={VER_DLG_TITLE}>{'{{title}}'}</h2><p className={VER_DLG_DESC}>{'{{description}}'}</p></div>
    <div data-slot="responsive-alert-dialog-actions" className={RESPONSIVE_ACTIONS_CLASSES}>
      <Button variant="outline" className="text-[13px]">Cancel</Button>
      <Button type="button" className="text-[13px]">Restore</Button>
    </div>
  </div>
));

// Restore progress + outcome inside the sheet (top of the body), and the chat thread's divider afterwards.
part('ver-callout-restoring', () => <RestoringCallout title="Restoring… {{clock}}" note={RESTORE_STATUS_COPY.RESTORING_NOTE} />);
part('ver-callout-restored', () => <RestoreResultCallout result={{ number: 1, outcome: 'reverted', version: null, database: 'rewound', capabilities: null, finishedAt: 0 }} />);
part('ver-chat-divider', () => <TimeDivider label="{{label}}" />);

// ── templates (parts written from starty-web source, see LEARNINGS) ──
// ── Templates: home gallery "Templates to fork" (section head + SearchField, category tabs, card grid), the template dialog
// (desktop TemplateModal on the DialogContent surface), and the fork-in-progress business (spotlight + tile, "Copying X · step n of m").
// Cards, showcase, summary, facts, fork button, ForkState and SpotlightPreview are the real components; the gallery section,
// tabs, modal shell, tile and Stop button are hook/base-ui bound, so they are rebuilt from the class strings in their source.
// Real components compute letters/initials/counts from their data, so they render with sentinels that are swapped for slots.
const tplCls = (src: string) => [...src.matchAll(/className="([^"]+)"/g)].map(m => m[1]);
const tplSub = (name: string, fn: () => ReactNode, pairs: [string, string][]) => {
  part(name, fn);
  if (out[name]) for (const [a, b] of pairs) out[name] = out[name].replaceAll(a, b);
};
const TPL_SENT: [string, string][] = [['Qqtitle', '{{title}}'], ['>Q<', '>{{letter}}<'], ['Zq Zq', '{{author}}'], ['>ZZ<', '>{{author_initials}}<'], ['987,654', '{{forks}}'], ['zqcategory', '{{category}}'], ['Zqcategory', '{{category}}']];
const tplTemplate = (img: boolean) => ({ id: 't', title: 'Qqtitle', description: '{{description}}', category: 'zqcategory', author: { name: 'Zq Zq', avatar_url: null },
  pictures: { thumbnail_url: img ? '{{img}}' : null, og_image_url: null, favicon_url: null, phone_thumbnail_url: null },
  fork_count: 987654, published_at: null, needs_setup: ['database_data', 'payments', 'publish'] }) as never;

// Gallery section: title/description from useOperatorHome (returning founder), SearchField, then {{children}} = tpl-tabs-* + tpl-grid
const TPL_TITLE = q1(tplHomeSrc, /isReturning \? '([^']+)'/);
const TPL_DESC = q1(tplHomeSrc, /templatesDescription: isReturning\s*\?\s*'([^']+)'/);
const TG = tplCls(tplGallerySrc); // section, head row, title col, h2, p, panel-inner wrap, grid wrap
part('tpl-gallery', () => (
  <section className={TG.find(c => c.startsWith('flex flex-col gap-4'))}>
    <div className={TG.find(c => c.startsWith('flex flex-wrap items-end'))}>
      <div className={TG.find(c => c.startsWith('flex min-w-0 flex-col gap-0.5'))}>
        <h2 className={TG.find(c => c.startsWith('text-[17px]'))}>{'{{title}}'}</h2>
        <p className={TG.find(c => c.startsWith('text-sm/normal text-muted-foreground'))}>{'{{description}}'}</p>
      </div>
      <SearchField value="" onValueChange={noop} debounceMs={0} placeholder={q1(tplGallerySrc, /placeholder="([^"]+)"/)} className={q1(tplGallerySrc, /placeholder="[^"]+"\s*className="([^"]+)"/)} />
    </div>
    {'{{children}}'}
  </section>
));
// Tabs: All + the 9 categories; one part per selected tab (aria-selected drives bg-muted / text-foreground, transition-colors duration-120)
const TPL_TAB = konst(tplTabsSrc, 'TAB_CLASS_NAME');
const TPL_TABS = [['all', 'All'], ...TEMPLATE_CATEGORY_SLUGS.map(s => [s, TEMPLATE_CATEGORY_LABELS[s]])] as const;
for (const [sel] of TPL_TABS)
  part(`tpl-tabs-${sel}`, () => (
    <div className={q1(tplTabsSrc, /cn\(\s*'([^']+)'/)}>
      <div role="tablist" aria-label="Template categories" className={q1(tplTabsSrc, /aria-label="Template categories"\s*className="([^"]+)"/)}>
        {TPL_TABS.map(([id, label]) => <button key={id} type="button" role="tab" data-tab={id} aria-selected={id === sel} className={TPL_TAB}>{label}</button>)}
      </div>
    </div>
  ));
// Panel + grid ({{children}} = <li> wrapping tpl-card*); panel dims to opacity-60 (duration-150) while a tab's results load
part('tpl-grid', () => (
  <div role="tabpanel" className={q1(tplGallerySrc, /cn\(\s*'(transition-opacity[^']+)'/)}>
    <div className={TG.find(c => c.startsWith('flex flex-col items-center gap-6'))}><div className="w-full">
      <ul className={q1(tplGridSrc, /<ul className="([^"]+)"/)}>{'{{children}}'}</ul>
    </div></div>
  </div>
));
part('tpl-grid-item', () => <li>{'{{children}}'}</li>);
// Card: real TemplateCard. tpl-card = picture from {{img}}; tpl-card-blank = the real no-picture fallback (letter tile)
for (const img of [true, false]) tplSub(`tpl-card${img ? '' : '-blank'}`, () => <TemplateCard template={tplTemplate(img)} onOpen={noop} />, TPL_SENT);

// Dialog: TemplateModal on DialogContent's own surface (fixed centring + open animation stripped), showcase | details column
const TPL_DLG_BASE = q1(dialogSrc, /'(fixed top-1\/2 left-1\/2 z-50 grid[^']+)'/).split(' ')
  .filter(c => !/^(fixed|top-1\/2|left-1\/2|z-50|-translate-1\/2)$|^data-/.test(c)).join(' ');
const TM = tplCls(tplModalSrc); // DialogContent, showcase, column, scroll col, title row, title stack, DialogTitle, close, sr-only, description, facts, footer
const TPL_DLG_TITLE = cn(q1(dialogSrc, /data-slot="dialog-title"[\s\S]*?cn\(\s*'([^']+)'/), TM[6]);
for (const img of [true, false]) for (const pending of [false, true])
  tplSub(`tpl-dialog${img ? '' : '-blank'}${pending ? '-pending' : ''}`, () => {
    const t = tplTemplate(img);
    return (
      <div role="dialog" data-slot="dialog-content" className={cn(TPL_DLG_BASE, TM[0])}>
        <TemplateShowcase template={t} size="lg" className={TM[1]} />
        <div className={TM[2]}>
          <div className={TM[3]}>
            <div className={TM[4]}>
              <div className={TM[5]}><TemplateCategoryChip label="zqcategory" size="md" /><h2 data-slot="dialog-title" className={TPL_DLG_TITLE}>Qqtitle</h2></div>
              <Button variant="ghost" size="icon" className={TM[7]} disabled={pending}><XIcon /><span className="sr-only">Close</span></Button>
            </div>
            <div data-slot="dialog-description" className={cn(q1(dialogSrc, /data-slot="dialog-description"[\s\S]*?cn\(\s*'([^']+)'/), TM[9])}><TemplateSummary template={t} /></div>
            <TemplateFacts template={t} className={TM[10]} />
          </div>
          <div className={TM[11]}><TemplateForkAction size="md" isPending={pending} errorMessage={null} onFork={noop} /></div>
        </div>
      </div>
    );
  }, TPL_SENT);

// Your businesses: section head + {{children}}; a new fork lands first, as the spotlight; older ones are tiles in the grid
const TB = tplCls(tplBizSrc);
part('tpl-businesses', () => (
  <section className={TB[0]}>
    <div className={TB[1]}><h2 className={TB[2]}>Your businesses</h2><span className={TB[3]}>{'{{count}}'}</span></div>
    {'{{children}}'}
  </section>
));
part('tpl-business-grid', () => <ul className={TB[4]}>{'{{children}}'}</ul>);
// Stop button (ForkActions while copying; its delete dialog and mutations are not rendered)
const TPL_STOP = cn(q1(tplForkActSrc, /'(text-\[13px\] text-destructive[^']+)'/), konst(tplForkActSrc, 'TOUCH_BUTTON_CLASS_NAME'), konst(tplForkActSrc, 'PHONE_OUTLINE_CLASS_NAME'));
const tplStop = (className?: string) => (
  <span className={cn(q1(tplForkActSrc, /cn\('(flex flex-none items-center gap-1\.5)'/), className)}>
    <Button variant="ghost" size="sm" className={TPL_STOP}>Stop<span className="sr-only"> copying {'{{name}}'}</span></Button>
  </span>
);
const tplBiz = { id: 'b', slug: 'b', name: '{{name}}', icon: { kind: 'letter', letter: '{{letter}}' }, status: 'draft' } as never;
// step/stepCount go in as slot strings: ForkState prints them; SpotlightPreview's bar width becomes {{pct}} (product: (step-1)/steps*100)
const tplFork = (step: boolean, waiting = false) => ({ kind: 'copying', sourceLabel: '{{source}}', step: step ? '{{step}}' : null, stepCount: '{{steps}}', isWaiting: waiting, isRetrying: false }) as never;
const TPL_FORK_STATES = [['', true, false], ['-starting', false, false], ['-waiting', false, true]] as const;
const TS = tplCls(tplSpotSrc);
for (const [sfx, step, waiting] of TPL_FORK_STATES)
  tplSub(`tpl-fork-spotlight${sfx}`, () => withRouter(
    <article className={TS[0]}>
      <SpotlightPreview business={tplBiz} thumbnailUrl={null} faviconUrl={null} siteLink={null} forkState={tplFork(step, waiting)} />
      <div className={TS[1]}>
        <div className={TS[2]}><div className={TS[3]}><div className={TS[4]}>
          <BusinessFavicon business={tplBiz} faviconUrl={null} size="md" />
          <h3 className={TS[5]}>{'{{name}}'}</h3>
        </div></div></div>
        <div className={TS.find(c => c.includes('border-t border-border pt-4'))}><ForkState state={tplFork(step, waiting)} />{tplStop()}</div>
      </div>
    </article>
  ), [['width:NaN%', 'width:{{pct}}%']]);
const TT = tplCls(tplTileSrc);
for (const [sfx, step, waiting] of TPL_FORK_STATES)
  part(`tpl-fork-tile${sfx}`, () => (
    <li className={q1(tplTileSrc, /'(relative flex min-w-0 flex-col[^']+)'/)}>
      <div className={TT[0]}>
        <BusinessThumbnail business={tplBiz} thumbnailUrl={null} />
        <span className={TT[1]}><span className={TT[2]}>{'{{name}}'}</span><ForkState state={tplFork(step, waiting)} /></span>
        {tplStop(TT.find(c => c.startsWith('max-md:basis-full')))}
      </div>
    </li>
  ));

// ── accounts (parts written from starty-web source, see LEARNINGS) ──
// ── Capabilities › Connected accounts: the dialog shell with the Accounts link active (warning count badge while an org account
// is needed), the AccountsContent wrapper + SoftTabs, the tab intros (real copy), OrgAccountRow in each status (real), the
// users' filters (real) / totals chips / table (rebuilt from the table's own HEADER_CELL_CLASSES and CELL_CLASSES) ──
const ACC_BADGE = q1(capNavSrc, /className="(flex size-4\.5 items-center[^"]+)"/);
const accNav = (needed: boolean) => (
  <nav aria-label="Capability categories" className={NAV_SHELL}>
    {navLink(AppWindow, getCapabilitiesViewCopy('in-product').navLabel, '{{n_in}}', false)}
    <span className={GROUP}>Browse</span>
    {navLink(Layers, getCapabilitiesViewCopy('all').navLabel, '{{n_all}}', false)}
    {CAP_CATS.map(k => <span key={k}>{navLink(CAPABILITY_CATEGORIES[k].icon, CAPABILITY_CATEGORIES[k].label, `{{n_${k}}}`, false)}</span>)}
    <span className={GROUP}>Accounts</span>
    <a aria-current="page" className={cn(NAV_BASE, NAV_SIDE)}><KeyRound aria-hidden strokeWidth={1.75} className="size-3.5 shrink-0" /><span className="min-w-0 flex-1 truncate">{getCapabilitiesViewCopy('accounts').navLabel}</span>
      {needed && <span className={ACC_BADGE}>{'{{n_needed}}'}</span>}</a>
  </nav>
);
for (const needed of [true, false])
  part(`cap-dialog-accounts${needed ? '' : '-clear'}`, () => (
    <div data-slot="dialog-content" className={cn(DLG_SURFACE, CAP_POPUP)}>
      <header className={CAP_HEADER}>
        <div className="flex min-w-0 flex-1 flex-col gap-1"><div className="flex flex-wrap items-center gap-x-2.5 gap-y-2"><h2 className={CAP_TITLE}>{getCapabilitiesViewCopy('accounts').title}</h2></div><p className={CAP_DESC}>{getCapabilitiesViewCopy('accounts').description}</p></div>
        <div className="flex shrink-0 items-center gap-2"><SearchField value="" onValueChange={noop} debounceMs={0} placeholder="Search capabilities" className="in-data-[slot=fullscreen-sheet]:h-10" />
          <Button variant="ghost" size="icon" aria-label="Close" className="shrink-0 text-foreground"><X aria-hidden strokeWidth={1.75} className="size-4" /></Button></div>
      </header>
      <div className="flex min-h-0 flex-1">{accNav(needed)}<div className="flex min-w-0 flex-1 flex-col overflow-y-auto">{'{{children}}'}</div></div>
    </div>
  ));
const ACC_WRAP = q1(accContentSrc, /<div className="(flex flex-col gap-5 px-6[^"]+)"/);
const ACC_TABS = q1(accContentSrc, /aria-label="Whose accounts"\s*className="([^"]+)"/);
const ACC_DOT = q1(accContentSrc, /className="(size-1\.5 rounded-full bg-warning)"/);
part('acc-content', () => <div className={ACC_WRAP}>{'{{children}}'}</div>);
for (const [name, tab, needed] of [['org-needed', 'organization', true], ['org', 'organization', false], ['users', 'users', false]] as const)
  part(`acc-tabs-${name}`, () => <SoftTabs aria-label="Whose accounts" className={ACC_TABS} value={tab} onValueChange={noop}
    items={[{ value: 'organization', label: <>Your organization{needed && <span className="flex items-center"><span aria-hidden className={ACC_DOT} /></span>}</> }, { value: 'users', label: 'Your users' }]} />);
part('acc-tab-body', () => <div className="flex flex-col gap-4">{'{{children}}'}</div>);
part('acc-intro-org', () => <AccountsTabIntro icon={Building2} title="Accounts your business connects">Like the Gmail your app sends email from. You connect each one once here, and every app in your organization uses it. Only owners and admins can connect or disconnect them.</AccountsTabIntro>);
part('acc-intro-users', () => <AccountsTabIntro icon={Users} title="Accounts the people using your app connect">Each person connects their own, such as their Gmail, inside {'{{business}}'}, so its AI features can act for them. They only ever see their own; here you see who connected what. Starty never sees their passwords.</AccountsTabIntro>);
const ACC_ORG_LIST = q1(accOrgSrc, /<ul className="([^"]+)"/);
part('acc-org-list', () => <section aria-label="Your organization’s accounts"><ul className={ACC_ORG_LIST}>{'{{children}}'}</ul></section>);
for (const [state, status, connecting] of [['not-connected', 'not_connected', false], ['connecting', 'not_connected', true], ['connected', 'connected', false], ['expired', 'expired', false]] as const)
  part(`acc-org-row-${state}`, () => <OrgAccountRow connector={{ toolkit: 't', name: '{{name}}', logo_url: '{{logo}}', status, used_by: [] } as never}
    usedByNames={['{{used_by}}']} lastUsedAt={null} canManage isConnecting={connecting} onConnect={noop} onDisconnect={noop} />);
const ACC_USERS = q1(accUsersSrc, /aria-label="Your users’ connected accounts"\s*className="([^"]+)"/);
const ACC_TOTALS = q1(accUsersSrc, /aria-label="Totals by connector" className="([^"]+)"/);
const ACC_TOTAL = q1(accUsersSrc, /<li\s+key=\{slug\}\s+className="([^"]+)"/);
part('acc-users-section', () => <section aria-label="Your users’ connected accounts" className={ACC_USERS}>{'{{children}}'}</section>);
part('acc-users-filters', () => <ConnectedAccountsFilters status="all" toolkit="all" toolkits={['a', 'b']} getToolkit={() => ({ name: '', logoUrl: null })} onStatusChange={noop} onToolkitChange={noop} />);
part('acc-users-totals', () => <ul aria-label="Totals by connector" className={ACC_TOTALS}>{'{{children}}'}</ul>);
part('acc-users-total', () => <li className={ACC_TOTAL}><span className="font-medium">{'{{name}}'}</span><span className="text-muted-foreground tabular-nums">{'{{counts}}'}</span></li>);
const ACC_TH = konst(accTableSrc, 'HEADER_CELL_CLASSES');
const ACC_TD = konst(accTableSrc, 'CELL_CLASSES');
const ACC_TABLE = q1(accTableSrc, /<table className="([^"]+)"/);
const ACC_SCROLL = q1(accTableSrc, /<div className="(-mx-2\.5[^"]+)"/);
part('acc-users-table', () => (
  <div className={ACC_SCROLL}><table className={ACC_TABLE}>
    <thead><tr className="border-b border-border">{['Person', 'Connector', 'Status', 'Connected', 'Last used'].map(h => <th key={h} scope="col" className={ACC_TH}>{h}</th>)}</tr></thead>
    <tbody className="divide-y divide-border">{'{{children}}'}</tbody>
  </table></div>
));
for (const status of ['active', 'expired', 'initiated'] as const)
  part(`acc-user-row-${status}`, () => (
    <tr>
      <td className={ACC_TD}><span className="font-mono text-xs">{'{{person}}'}</span></td>
      <td className={ACC_TD}><span className="flex items-center gap-2"><ConnectorLogo name="{{name}}" logoUrl="{{logo}}" className="size-5.5 rounded-[7px] text-[10px]" />{'{{name}}'}</span></td>
      <td className={ACC_TD}><StatusPill tone={CONNECTED_ACCOUNT_STATUS_LABELS[status].tone} dot>{CONNECTED_ACCOUNT_STATUS_LABELS[status].label}</StatusPill></td>
      <td className={cn(ACC_TD, 'text-muted-foreground')}>{'{{connected}}'}</td>
      <td className={cn(ACC_TD, 'text-muted-foreground')}>{'{{last_used}}'}</td>
    </tr>
  ));
part('acc-logo', () => <ConnectorLogo name="{{name}}" logoUrl="{{logo}}" />);

// ── agents (parts written from starty-web source, see LEARNINGS) ──
// ── Agents: the agent view (opened from the Capabilities dialog: it replaces the list view inside the same desktop popup,
// so the shell is cap-dialog's surface with no list header/nav). AgentHeader/AgentIdentity/actions/save status/connector
// rows/picker are bound to dialog context, router or query hooks, so they are rebuilt from the classes in their sources;
// UnderlineTabs, AgentTabLayout, CapabilityOverview, MemoryTab, AgentSectionHeader, AgentSwitch, ConnectorLogo are real. ──
const A = (src: string, re: RegExp) => { const v = q1(src, re); if (!v) errors['agt-classes'] = `${errors['agt-classes'] ?? ''} ${re}`; return v; };
part('agt-dialog', () => <div data-slot="dialog-content" className={cn(DLG_SURFACE, CAP_POPUP)}>{'{{children}}'}</div>);

const AGT_HEAD = A(agtHeaderSrc, /<div className="(flex shrink-0 flex-col gap-3 border-b[^"]+)"/);
const AGT_HEAD_ROW = A(agtHeaderSrc, /<div className="(flex items-start justify-between gap-4)"/);
const AGT_HEAD_COL = A(agtHeaderSrc, /<div className="(flex min-w-0 flex-1 flex-col gap-3)"/);
const AGT_BACK = A(agtHeaderSrc, /className="(flex items-center gap-1\.5 self-start[^"]+)"/);
const AGT_ID_ROW = A(agtIdentitySrc, /<div className="(flex items-start gap-3\.5[^"]+)"/);
const AGT_ID_TILE = A(agtIdentitySrc, /aria-hidden\s*className="([^"]+)"/);
const AGT_ID_COL = A(agtIdentitySrc, /<div className="(flex min-w-0 flex-1 flex-col gap-1[^"]*)"/);
const AGT_ID_TROW = A(agtIdentitySrc, /<div className="(flex flex-wrap items-center gap-x-2\.5[^"]+)"/);
const AGT_ID_TITLE = cn(A(dialogSrc, /data-slot="dialog-title"[\s\S]*?cn\(\s*'([^']+)'/), A(agtIdentitySrc, /<DialogTitle[\s\S]*?className="([^"]+)"/));
const AGT_ID_DESC = A(agtIdentitySrc, /<p className="([^"]+)"/);
const AGT_ACTS = A(agtActionsSrc, /<div className="([^"]+)"/);
const AGT_STATE = A(agtStateSrc, /<div className="(flex items-center gap-1\.5)"/);
const AGT_STATE_BTN = cn('aria-disabled:opacity-50', A(agtStateSrc, /className="(gap-1\.5 px-3[^"]+)"/));
const AGT_TABS_WRAP = A(agtTabListSrc, /<div className="(self-start[^"]+)"/);
// {{children}} = the save status (an agt-save-* part, or empty); the tab marked active is in the part name
for (const tab of AGENT_TABS)
  part(`agt-header-${tab}`, () => (
    <div className={AGT_HEAD}>
      <div className={AGT_HEAD_ROW}>
        <div className={AGT_HEAD_COL}>
          <a className={AGT_BACK}><ArrowLeft aria-hidden strokeWidth={1.75} className="size-3.5" />{'{{back}}'}</a>
          <div className={AGT_ID_ROW}>
            <span aria-hidden className={AGT_ID_TILE}><Bot strokeWidth={1.75} className="size-4.5" /></span>
            <div className={AGT_ID_COL}>
              <div className={AGT_ID_TROW}><h2 className={AGT_ID_TITLE}>{'{{name}}'}</h2><MutedBadge>{getCapabilityKindLabel('agent')}</MutedBadge></div>
              <p className={AGT_ID_DESC}>{'{{description}}'}</p>
            </div>
          </div>
        </div>
        <div className={AGT_ACTS}>
          {'{{children}}'}
          <div className={AGT_STATE}><StatusPill tone="success" size="md">Added</StatusPill>
            <Button variant="ghost" className={AGT_STATE_BTN}>Remove from app</Button></div>
          <Button variant="ghost" size="icon" aria-label="Close"><X aria-hidden strokeWidth={1.75} className="size-4" /></Button>
        </div>
      </div>
      <div className={AGT_TABS_WRAP}>
        <UnderlineTabs value={tab} onValueChange={noop} aria-label="{{name}} settings" bordered={false}
          items={AGENT_TABS.map(value => ({ value, label: AGENT_TAB_LABELS[value],
            count: value === 'connectors' ? '{{n_connectors}}' : value === 'capabilities' ? '{{n_capabilities}}' : undefined }))} />
      </div>
    </div>
  ));

// Save status beside the header actions (AgentSaveStatus: "Saving…" while pending, "Saved" for 2000 ms, then empty)
const AGT_SAVE = A(agtSaveSrc, /'(flex items-center gap-1\.5 text-\[13px\][^']+)'/);
const AGT_RETRY = A(agtSaveSrc, /className="(rounded-sm font-medium text-foreground[^"]+)"/);
part('agt-save-saving', () => <p aria-live="polite" className={AGT_SAVE}>Saving…</p>);
part('agt-save-saved', () => <p aria-live="polite" className={AGT_SAVE}><Check aria-hidden strokeWidth={1.75} className="size-3.5" />Saved</p>);
part('agt-save-error', () => <p aria-live="polite" className={AGT_SAVE}><span className="text-destructive">Couldn’t save</span><button type="button" className={AGT_RETRY}>Retry</button></p>);

// Tab body: the real AgentTabLayout (desktop p-5 scroller); {{children}} = a tab's content
part('agt-body', () => <AgentTabLayout className="gap-5">{'{{children}}'}</AgentTabLayout>);

// Overview: the real CapabilityOverview with the agent's own facts (Memory / Connectors / Capabilities)
part('agt-overview', () => (
  <AgentTabLayout>
    <CapabilityOverview entry={{ pinnedRef: null, uses: [], manifest: { description: '{{summary}}', summary: '{{summary}}', inputs: { message: { type: 'string', required: true, description: '{{input}}' } } } } as never}
      extraFacts={[{ key: 'memory', icon: Brain, label: 'Memory', value: '{{memory}}' }, { key: 'connectors', icon: Plug, label: 'Connectors', value: '{{connectors}}' }, { key: 'capabilities', icon: Layers, label: 'Capabilities', value: '{{capabilities}}' }]} />
  </AgentTabLayout>
));

// Connectors list: section header, {{children}} = agt-connector-row-* items, "Add a connector"
const AGT_LIST = A(agtListSrc, /aria-label="Connectors" className="([^"]+)"/);
const AGT_ADD_WRAP = A(agtListSrc, /<div className="(flex flex-wrap items-center gap-2\.5 pt-1)"/);
const AGT_ADD_BTN = A(agtListSrc, /className="(flex-none gap-1\.5 text-\[13px\][^"]+)"/);
part('agt-connectors', () => (
  <AgentTabLayout className="gap-5">
    <section aria-label="Connectors" className={AGT_LIST}>
      <AgentSectionHeader title="Let your users connect their own accounts" description="Each person connects their own. {{agent}} only sees what they allow." />
      <ul>{'{{children}}'}</ul>
      <div className={AGT_ADD_WRAP}><Button variant="outline" size="sm" className={AGT_ADD_BTN}><Plus data-icon="inline-start" strokeWidth={1.75} />Add a connector</Button></div>
    </section>
  </AgentTabLayout>
));
const AGT_LI = A(agtRowSrc, /<li className="([^"]+)"/);
const AGT_ROW_L = A(agtRowSrc, /<div className="(flex min-w-0 flex-1 items-center[^"]+)"/);
const AGT_ROW_TEXT = A(agtRowSrc, /<span className="(flex min-w-0 flex-1 flex-col gap-px[^"]+)"/);
const AGT_ROW_NAME = A(agtRowSrc, /<span className="(font-semibold[^"]+)"/);
const AGT_ROW_LINE = A(agtRowSrc, /<span className="(truncate text-muted-foreground[^"]+)"/);
const AGT_ROW_REMOVE = A(agtRowSrc, /className="(flex-none text-\[13px\][^"]+)"/);
// on/off: a built-in connector with its "Offer {name} to users" switch; added: one the owner added (Remove button)
for (const state of ['on', 'off', 'added'] as const)
  part(`agt-connector-row-${state}`, () => (
    <li className={AGT_LI}>
      <div className={AGT_ROW_L}><ConnectorLogo name="{{name}}" logoUrl="{{logo}}" />
        <span className={AGT_ROW_TEXT}><span className={AGT_ROW_NAME}>{'{{name}}'}</span><span className={AGT_ROW_LINE}>{'{{line}}'}</span></span></div>
      {state === 'added'
        ? <Button variant="ghost" size="sm" aria-label="Remove {{name}}" className={AGT_ROW_REMOVE}>Remove</Button>
        : <AgentSwitch checked={state === 'on'} onCheckedChange={noop} aria-label="Offer {{name}} to users" />}
    </li>
  ));

// Add-connector picker, step 1 (pick an app): {{children}} = agt-picker-app items
const AGT_PICK = A(agtPickerSrc, /className="(flex flex-col gap-3 max-md:scroll-mt-14)"/);
const AGT_KIT = A(agtKitSrc, /<div className="(flex flex-col gap-2\.5)"/);
const AGT_KIT_BAR = A(agtKitSrc, /<div className="(flex items-center gap-2)"/);
const AGT_KIT_CANCEL = A(agtKitSrc, /className="(flex-none text-\[13px\][^"]+)"/);
const AGT_KIT_UL = A(agtKitSrc, /cn\('(flex flex-col transition-opacity)'/);
const AGT_KIT_BTN = A(agtKitSrc, /className="(-mx-2 flex[^"]+)"/);
const AGT_KIT_TEXT = A(agtKitSrc, /<span className="(flex min-w-0 flex-1 flex-col gap-px[^"]+)"/);
const AGT_KIT_NAME = A(agtKitSrc, /<span className="(font-semibold[^"]+)"/);
const AGT_KIT_DESC = A(agtKitSrc, /<span className="(line-clamp-1[^"]+)"/);
part('agt-picker', () => (
  <AgentTabLayout className="gap-5">
    <section aria-label="Add a connector" className={AGT_PICK}>
      <AgentSectionHeader title="Add a connector" description="Pick an app your users already use. Each person connects their own account, and {{agent}} only sees what they allow." />
      <div className={AGT_KIT}>
        <div className={AGT_KIT_BAR}><SearchField value="{{query}}" onValueChange={noop} debounceMs={0} placeholder="Search apps, like Gmail or Notion" aria-label="Search apps" className="min-w-0 flex-1" />
          <Button variant="ghost" size="sm" className={AGT_KIT_CANCEL}>Cancel</Button></div>
        <ul aria-label="Apps" className={AGT_KIT_UL}>{'{{children}}'}</ul>
      </div>
    </section>
  </AgentTabLayout>
));
part('agt-picker-app', () => (
  <li><button type="button" className={AGT_KIT_BTN}><ConnectorLogo name="{{name}}" logoUrl="{{logo}}" />
    <span className={AGT_KIT_TEXT}><span className={AGT_KIT_NAME}>{'{{name}}'}</span><span className={AGT_KIT_DESC}>{'{{description}}'}</span></span></button></li>
));

// Add-connector picker, step 2 (pick tools): header + purpose + select-all, {{children}} = agt-tool-row-* items.
// Add button: "Add {app}" when none picked (disabled), "Add {app} · N tools", spinner while saving.
const AGT_TOOL = A(agtToolSrc, /className="(flex flex-col gap-4 max-md:scroll-mt-14)"/);
const AGT_TOOL_BACK = A(agtToolSrc, /className="(flex items-center gap-1\.5 self-start rounded-sm[^"]+)"/);
const AGT_TOOL_HEAD = cn(A(agtToolSrc, /cn\('(flex items-start gap-3)'/), A(agtToolSrc, /'(sticky -top-1[^']+)'/));
const AGT_TOOL_HCOL = A(agtToolSrc, /<div className="(flex min-w-0 flex-1 flex-col gap-1)"/);
const AGT_TOOL_H3 = A(agtToolSrc, /<h3 className="([^"]+)"/);
const AGT_TOOL_P = A(agtToolSrc, /<p className="(text-\[13px\]\/normal text-pretty[^"]+)"/);
const AGT_TOOL_ACTS = A(agtToolSrc, /<div className="(flex flex-none items-center gap-2)"/);
const AGT_TOOL_ADD = cn('border-0', A(agtToolSrc, /'(px-3\.5 text-\[13px\])': !isPhone/));
const AGT_PURPOSE = A(agtToolSrc, /<div className="(flex max-w-2xl flex-col gap-1\.5)"/);
const AGT_PURPOSE_LBL = A(agtToolSrc, /htmlFor=\{purposeId\} className="([^"]+)"/);
const AGT_PURPOSE_IN = A(agtToolSrc, /aria-describedby=\{purposeHelpId\}\s*className="([^"]+)"/);
const AGT_PURPOSE_HELP = A(agtToolSrc, /id=\{purposeHelpId\} className="([^"]+)"/);
const AGT_SEL = A(agtToolSrc, /<div className="(flex flex-col gap-2)"/);
const AGT_SEL_ROW = A(agtToolSrc, /<div className="(flex flex-wrap items-center gap-x-3 gap-y-2)"/);
const AGT_SEL_LBL = A(agtToolSrc, /htmlFor=\{selectAllId\}\s*className="([^"]+)"/);
const AGT_SEL_N = A(agtToolSrc, /aria-live="polite"\s*className="([^"]+)"/);
const AGT_SEL_SEARCH = A(agtToolSrc, /aria-label=\{`Search \$\{toolkit\.name\} tools`\}\s*className="([^"]+)"/);
const AGT_TOOL_UL = A(agtToolSrc, /cn\('(flex flex-col divide-y divide-border)'/);
const AGT_TOOL_LI = A(agtToolSrc, /key=\{tool\.slug\}\s*className="([^"]+)"/);
const AGT_TOOL_LBL = cn(A(agtToolSrc, /'(flex min-w-0 flex-1 flex-col gap-px text-\[13px\][^']+)'/), 'cursor-pointer');
const AGT_TOOL_DESC = A(agtToolSrc, /<span className="(line-clamp-2 text-muted-foreground)"/);
const AGT_ASK = A(agtToolSrc, /<span className="(flex flex-none items-center gap-2 text-\[13px\][^"]+)"/);
for (const state of ['none', 'picked', 'saving'] as const)
  part(`agt-tool-step-${state}`, () => (
    <AgentTabLayout className="gap-5">
      <section aria-label="Add {{app}}" className={AGT_TOOL}>
        <button type="button" className={AGT_TOOL_BACK}><ArrowLeft aria-hidden strokeWidth={1.75} className="size-3.5" />Choose another app</button>
        <div className={AGT_TOOL_HEAD}><ConnectorLogo name="{{app}}" logoUrl="{{logo}}" />
          <div className={AGT_TOOL_HCOL}><h3 className={AGT_TOOL_H3}>Add {'{{app}}'}</h3>
            <p className={AGT_TOOL_P}>Pick what {'{{agent}}'} may do with each person’s {'{{app}}'}. Tools set to Asks first wait for that person’s okay.</p></div>
          <div className={AGT_TOOL_ACTS}><Button variant="ghost" size="sm" className="text-[13px]">Cancel</Button>
            <Button size="sm" disabled={state !== 'picked'} className={AGT_TOOL_ADD}>{state === 'saving' && <Spinner aria-hidden role="presentation" className="size-3.5" />}{state === 'none' ? 'Add {{app}}' : 'Add {{app}} · {{picked}} tools'}</Button></div>
        </div>
        <div className={AGT_PURPOSE}>
          <label className={AGT_PURPOSE_LBL}>What it’s for<span className="font-normal text-muted-foreground"> · Optional</span></label>
          <Input defaultValue="{{purpose}}" readOnly placeholder="For example: read and answer customer emails" className={AGT_PURPOSE_IN} />
          <p className={AGT_PURPOSE_HELP}>{'{{agent}}'} reads this to know when to use {'{{app}}'}. People may see it before they connect their account.</p>
        </div>
        <div className={AGT_SEL}>
          <div className={AGT_SEL_ROW}>
            <div className="flex items-center gap-2"><Checkbox checked={false} onCheckedChange={noop} /><label className={AGT_SEL_LBL}>Select all</label></div>
            <span aria-live="polite" className={AGT_SEL_N}>{state === 'none' ? '0' : '{{picked}}'} of {MAX_AGENT_CONNECTOR_TOOLS} selected</span>
            <SearchField value="" onValueChange={noop} debounceMs={0} placeholder="Search {{app}} tools" aria-label="Search {{app}} tools" className={AGT_SEL_SEARCH} />
          </div>
          <p className="text-xs/normal text-muted-foreground">You can pick up to {MAX_AGENT_CONNECTOR_TOOLS} tools.</p>
        </div>
        <ul aria-label="{{app}} tools" className={AGT_TOOL_UL}>{'{{children}}'}</ul>
      </section>
    </AgentTabLayout>
  ));
// a tool: off (unchecked), on (checked, runs without asking), ask (checked, Asks first switch on)
for (const state of ['off', 'on', 'ask'] as const)
  part(`agt-tool-row-${state}`, () => (
    <li className={AGT_TOOL_LI}>
      <Checkbox checked={state !== 'off'} onCheckedChange={noop} className="mt-0.5" />
      <label className={AGT_TOOL_LBL}><span className="font-medium">{'{{name}}'}</span><span className={AGT_TOOL_DESC}>{'{{description}}'}</span></label>
      {state !== 'off' && <span className={AGT_ASK}>Asks first<AgentSwitch checked={state === 'ask'} onCheckedChange={noop} aria-label="{{name}} asks your user first" /></span>}
    </li>
  ));

// Memory: the real MemoryTab. on = manifest memory.per_user with three kept slots; off = starts fresh
part('agt-memory-on', () => <MemoryTab entry={{ name: '{{agent}}', manifest: { memory: { per_user: true, slots: ['{{slota}}', '{{slotb}}', '{{slotc}}'] } } } as never} />);
part('agt-memory-off', () => <MemoryTab entry={{ name: '{{agent}}', manifest: { memory: null } } as never} />);

// Customize tab's sticky footer: "Save changes" (disabled until dirty; spinner while pending)
const AGT_BAR = cn(A(agtSettingsSrc, /cn\('(flex items-center gap-x-4 gap-y-2)'/), A(agtSettingsSrc, /'(sticky bottom-0 mt-auto[^']+)'/));
const AGT_BAR_NOTE = A(agtSettingsSrc, /<p className="([^"]+)">\s*Changes here apply/);
const AGT_BAR_BTNS = A(agtSettingsSrc, /<div className="(flex items-center gap-2 max-md:flex-col-reverse[^"]*)"/);
const AGT_BAR_SAVE = A(agtSettingsSrc, /className="(border-0 px-3\.5 text-\[13px\][^"]+)"/);
for (const state of ['clean', 'dirty', 'saving'] as const)
  part(`agt-savebar-${state}`, () => (
    <div className={AGT_BAR}>
      <p className={AGT_BAR_NOTE}>Changes here apply only to this app.</p>
      <div className={AGT_BAR_BTNS}><Button size="sm" disabled={state !== 'dirty'} className={AGT_BAR_SAVE}>{state === 'saving' && <Spinner aria-hidden role="presentation" className="size-3.5" />}Save changes</Button></div>
    </div>
  ));

// ── clarify (parts written from starty-web source, see LEARNINGS) ──
// ── Clarify: Starty's question card mid-build (ClarifyCard is store/hook-bound, so its shell is rebuilt from the classes in
// its source; the options, own-answer field, Skip/Send buttons and the asking/answer lines are the real components) ──
const CLR_SHELL = q1(clrCardSrc, /data-starty-clarify\s*className="([^"]+)"/);
const CLR_HEAD = q1(clrCardSrc, /<div className="(flex items-start gap-2 px-2[^"]+)"/);
const CLR_Q = q1(clrCardSrc, /aria-describedby=\{card\.describedBy\}\s*className="([^"]+)"/);
const CLR_GROUP = q1(clrCardSrc, /role="group"[\s\S]*?className="([^"]+)"/);
const CLR_FOOT = cn(q1(clrCardSrc, /cn\(\s*'(flex items-center justify-between[^']+)'/), STICKY_CARD_FOOTER_TOUCH_CLASSES);
const CLR_HINT = q1(clrCardSrc, /<span className="(text-xs\/normal text-muted-foreground)">/);
const CLR_BTNS = q1(clrCardSrc, /<div className="(flex flex-none items-center gap-1)">/);
const clrSkip = <Button type="button" variant="ghost" size="xs" className={CLARIFY_ACTION_TOUCH_CLASSES}>Skip</Button>;
const clrSubmit = (on: boolean) => <Button type="button" size="xs" disabled={!on} className={CLARIFY_ACTION_TOUCH_CLASSES}>{'{{submit}}'}</Button>;
// footer: single choice = Skip only; multiple choice = Skip + Next/Send (disabled until one is picked)
for (const [v, submit] of [['single', null], ['multi-off', false], ['multi-on', true]] as const)
  part(`clr-card-${v}`, () => (
    <section tabIndex={-1} data-starty-clarify className={CLR_SHELL}>
      <div className={CLR_HEAD}><p className={CLR_Q}><StartyMarkIcon size={15} className="mt-0.5 flex-none" />{'{{question}}'}</p></div>
      <div role="group" className={CLR_GROUP}>{'{{children}}'}</div>
      <OwnAnswerField canSend={false} value="" onChange={noop} onSubmit={noop} />
      <div className={CLR_FOOT}><span className={CLR_HINT}>{'{{hint}}'}</span><div className={CLR_BTNS}>{clrSkip}{submit !== null && clrSubmit(submit)}</div></div>
    </section>
  ));
part('clr-own-answer-typed', () => <OwnAnswerField canSend value="{{text}}" onChange={noop} onSubmit={noop} />);
// options: single choice (number chip + hover arrow) and multiple choice (checkbox off/on)
part('clr-option', () => <ClarifyOption number={'{{n}}' as never} label="{{label}}" onSelect={noop} />);
part('clr-option-check-off', () => <ClarifyOption number={'{{n}}' as never} label="{{label}}" isChecked={false} onSelect={noop} />);
part('clr-option-check-on', () => <ClarifyOption number={'{{n}}' as never} label="{{label}}" isChecked onSelect={noop} />);
// hover = the option's own hover:/group-hover/option: classes applied unprefixed (accent row, inverted number chip, arrow shown)
const clrHover = (html = '') => html.replace(/class="([^"]*)"/g, (_m, c: string) =>
  `class="${[c, ...c.split(' ').filter(x => /^(hover:|group-hover\/option:)/.test(x)).map(x => x.replace(/^(hover:|group-hover\/option:)/, ''))].join(' ')}"`);
out['clr-option-hover'] = clrHover(out['clr-option']);
out['clr-option-check-off-hover'] = clrHover(out['clr-option-check-off']);
// trace lines: "Asking you a question" while the card is up; the answered question (collapsed) once sent
part('clr-asking-line', () => <ClarifyAskingLine />);
part('clr-answer-line', () => <ClarifyAnswerLine questions={[{ id: 'q', question: '{{question}}', options: ['a'], multiple: false }]} answers={{ '{{question}}': ['a'] }} />);

// ── Marks ────────────────────────────────────────────────────────────────────────────
part('starty-mark', () => <StartyMarkIcon />);

export const result = { parts: out, errors, meta: { track: !!TRACK, item: !!ITEM, ...meta } };
