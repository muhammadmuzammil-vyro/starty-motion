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

// ── Marks ────────────────────────────────────────────────────────────────────────────
part('starty-mark', () => <StartyMarkIcon />);

export const result = { parts: out, errors, meta: { track: !!TRACK, item: !!ITEM, ...meta } };
