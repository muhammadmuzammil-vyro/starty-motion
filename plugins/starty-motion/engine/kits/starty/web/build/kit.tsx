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
import { UnreadBadge as NtfUnreadBadge } from '@/modules/core/components/notifications-bell/components/unread-badge';
import { ActivityRow } from '@/modules/core/components/notifications-bell/components/activity-panel/components/activity-row';
import { ActivityStatTiles } from '@/modules/core/components/notifications-bell/components/activity-panel/components/activity-stat-tiles';
import { ActivityFeedSkeleton } from '@/modules/core/components/notifications-bell/components/activity-panel/components/activity-feed-skeleton';
import { ACTIVITY_TABS, ACTIVITY_EMPTY_COPY } from '@/modules/core/components/notifications-bell/components/activity-panel/constants/activity-tabs';
import { NotificationItem } from '@/modules/settings/layouts/settings-layout/components/app-nav/components/notifications-popover/components/notification-item';
import { NotificationsEmpty } from '@/modules/settings/layouts/settings-layout/components/app-nav/components/notifications-popover/components/notifications-empty';
import { NOTIFICATIONS_COPY } from '@/modules/settings/layouts/settings-layout/components/app-nav/components/notifications-popover/constants';
import { Switch } from '@repo/ui/components/base/switch';
import { ArrowRight, Bell } from 'lucide-react';
import ntfBellSrc from '@/modules/core/components/notifications-bell/index.tsx?raw';
import ntfPanelSrc from '@/modules/core/components/notifications-bell/components/activity-panel/index.tsx?raw';
import ntfFeedSrc from '@/modules/core/components/notifications-bell/components/activity-panel/components/activity-feed/index.tsx?raw';
import ntfFootSrc from '@/modules/core/components/notifications-bell/components/activity-panel/components/activity-footer/index.tsx?raw';
import ntfInboxSrc from '@/modules/settings/layouts/settings-layout/components/app-nav/components/notifications-popover/index.tsx?raw';
import ntfPopoverSrc from '../../../../packages/ui/src/components/base/popover/index.tsx?raw';
import { buttonVariants } from '@repo/ui/components/base/button';
import { BusinessState } from '@/modules/home/components/operator-home/components/your-businesses/components/business-state';
import { SpotlightSiteLine } from '@/modules/home/components/operator-home/components/your-businesses/components/business-spotlight/components/spotlight-site-line';
import { SpotlightLaunchSteps } from '@/modules/home/components/operator-home/components/your-businesses/components/business-spotlight/components/spotlight-launch-steps';
import { SpotlightSignalList } from '@/modules/home/components/operator-home/components/your-businesses/components/business-spotlight/components/spotlight-signal-list';
import { SpotlightFooter } from '@/modules/home/components/operator-home/components/your-businesses/components/business-spotlight/components/spotlight-footer';
import { LIVE_STATE_SENTENCES } from '@/modules/home/components/operator-home/components/your-businesses/constants/live-state-sentences';
import { formatRelativeTime } from '@/modules/core/utils/format-relative-time';
import bizMenuSrc from '@/modules/home/components/operator-home/components/your-businesses/components/business-actions-menu/index.tsx?raw';
import { OutOfCreditsPlans } from '@/modules/core/components/out-of-credits-plans';
import { OutOfCreditsPlanRow } from '@/modules/core/components/out-of-credits-plans/components/out-of-credits-plan-row';
import { OUT_OF_CREDITS_COPY } from '@/modules/core/constants/payment/out-of-credits-copy';
import { PURCHASE_BUTTON_TOUCH_CLASSES } from '@/modules/core/constants/payment/purchase-button-touch-classes';
import { CreditsIcon } from '@/modules/core/icons/credits-icon';
import { IconTile } from '@/modules/workspace/components/icon-tile';
import { HELD_MESSAGE_SENT_TOAST } from '@/modules/workspace/layouts/workspace-layout/components/held-starty-message-sender/hooks/use-send-held-starty-message/constants';
import { ActivatingBody } from '@/modules/checkout-success/components/activating-body';
import { ActiveBody } from '@/modules/checkout-success/components/active-body';
import { CircleCheckIcon } from 'lucide-react';
import bilCardSrc from '@/modules/workspace/modules/starty/components/out-of-credits-card/index.tsx?raw';
import bilToastSrc from '../../../../packages/ui/src/components/base/toast/index.tsx?raw';
import { RadioGroup as SetRadioGroup, RadioGroupItem as SetRadioItem } from '@repo/ui/components/base/radio-group';
import { Field as SetField, FieldDescription as SetFieldDesc, FieldGroup as SetFieldGroup, FieldLabel as SetFieldLabel } from '@repo/ui/components/base/field';
import { StartyLogo as SetStartyLogo } from '@/modules/core/components/starty-logo';
import { UserAvatar as SetUserAvatar } from '@/modules/core/components/user-avatar';
import { THEME_OPTIONS as SET_THEME_OPTIONS } from '@/modules/core/constants/theme';
import { SettingsPageHeader as SetPageHeader } from '@/modules/settings/components/settings-page-header';
import { SettingsSection as SetSection } from '@/modules/settings/components/settings-section';
import { SETTINGS_COPY as SET_COPY, TOUCH_FIELD_CLASS as SET_TOUCH_FIELD, TOUCH_SUBMIT_CLASS as SET_TOUCH_SUBMIT, TOUCH_BUTTON_CLASS as SET_TOUCH_BUTTON } from '@/modules/settings/constants';
import { SETTINGS_NAV_ITEMS as SET_NAV_ITEMS, SETTINGS_NAV_LABEL as SET_NAV_LABEL } from '@/modules/settings/layouts/settings-layout/components/settings-nav/constants';
import { APP_CONTAINER_CLASS as SET_APP_CONTAINER } from '@/modules/settings/layouts/settings-layout/components/app-nav/constants';
import { APPEARANCE_PAGE_COPY as SET_APPEARANCE_COPY } from '@/modules/settings/usecases/appearance-page/constants';
import { ThemePreview as SetThemePreview } from '@/modules/settings/usecases/appearance-page/components/theme-options/components/theme-preview';
import { ACCOUNT_PAGE_COPY as SET_ACCOUNT_COPY } from '@/modules/settings/usecases/account-page/constants';
import { PROFILE_COPY as SET_PROFILE_COPY } from '@/modules/settings/usecases/account-page/components/profile-section/constants';
import { ArrowLeftIcon as SetArrowLeft, BellIcon as SetBell, CircleCheckIcon as SetCircleCheck, XIcon as SetX } from 'lucide-react';
import setLayoutSrc from '@/modules/settings/layouts/settings-layout/index.tsx?raw';
import setNavSrc from '@/modules/settings/layouts/settings-layout/components/settings-nav/index.tsx?raw';
import setBackSrc from '@/modules/settings/layouts/settings-layout/components/settings-back-link/index.tsx?raw';
import setAppNavSrc from '@/modules/settings/layouts/settings-layout/components/app-nav/index.tsx?raw';
import setBellSrc from '@/modules/settings/layouts/settings-layout/components/app-nav/components/notifications-popover/index.tsx?raw';
import setUserMenuSrc from '@/modules/core/components/user-menu/index.tsx?raw';
import setOptionsSrc from '@/modules/settings/usecases/appearance-page/components/theme-options/index.tsx?raw';
import setProfileSrc from '@/modules/settings/usecases/account-page/components/profile-section/index.tsx?raw';
import setPhotoSrc from '@/modules/settings/usecases/account-page/components/profile-section/components/profile-photo/index.tsx?raw';
import setToastSrc from '../../../../packages/ui/src/components/base/toast/index.tsx?raw';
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

// ── notifications (parts written from starty-web source, see LEARNINGS) ──
// ── notifications (parts written from starty-web source, see LEARNINGS) ──
// ── Notifications: the workspace top bar's bell (NotificationsBell, workspace variant) and its Activity popover.
// The bell/popover/footer are base-ui + query bound, so they are rebuilt from the class strings in their sources; UnreadBadge,
// UnderlineTabs, ActivityRow, ActivityStatTiles, the skeleton, Switch and the settings inbox's item/empty are the real components. ──
const N = (src: string, re: RegExp) => { const v = q1(src, re); if (!v) errors['ntf-classes'] = `${errors['ntf-classes'] ?? ''} ${re}`; return v; };
const NTF_BTN = cn(N(ntfBellSrc, /cn\(\s*'(relative flex flex-none[^']+)'/), N(ntfBellSrc, /'(size-8 phone:size-10)': variant === 'workspace'/));
// badge = the real UnreadBadge (key={count} remounts it: zoom-in-60 + fade-in, 200ms ease-out). open = data-popup-open (bg-muted) + ring-muted
for (const [sfx, badge, open] of [['', true, false], ['-open', true, true], ['-clear', false, false], ['-clear-open', false, true]] as const)
  part(`ntf-bell${sfx}`, () => (
    <button type="button" aria-label={badge ? 'Notifications, {{n}} unread' : 'Notifications'} data-popup-open={open ? '' : undefined} className={NTF_BTN}>
      <Bell aria-hidden className="size-5" strokeWidth={1.75} />
      {badge && <NtfUnreadBadge count={'{{n}}' as never} variant="workspace" isOpen={open} />}
    </button>
  ));

// Popover: PopoverContent's own surface + the bell's className; positioning and the data-open/closed animation classes are
// stripped (the film places it and plays the open motion: duration-100, fade-in-0 + zoom-in-95 + slide-in-from-top-2, from the top-right)
const NTF_POP = cn(N(ntfPopoverSrc, /data-slot="popover-content"[\s\S]*?cn\(\s*'([^']+)'/), N(ntfBellSrc, /showCloseButton\s*className="([^"]+)"/))
  .split(/\s+/).filter(c => !/^(z-50|data-(open|closed):.*|data-\[side=(?!bottom).*|duration-100)$/.test(c)).join(' ');
const NTF_TITLE = cn(N(ntfPopoverSrc, /data-slot="popover-title"[\s\S]*?cn\('([^']+)'/), N(ntfPanelSrc, /<ResponsivePopoverTitle className="([^"]+)"/));
const NTF_TABS_CLS = N(ntfPanelSrc, /items=\{ACTIVITY_TABS\}\s*className="([^"]+)"/);
const NTF_FEED = N(ntfFeedSrc, /cn\(\s*'(flex flex-col gap-3\.5[^']+)'/);
const NTF_UL = N(ntfFeedSrc, /cn\(\s*'(-mt-1 flex flex-col[^']+)'/);
const NTF_EMPTY = N(ntfFeedSrc, /<p className="([^"]+)">/);
// {{children}} = ntf-stats (optional) + ntf-feed / ntf-empty-* / ntf-skeleton, then ntf-footer. One part per selected tab.
for (const { value: sel } of ACTIVITY_TABS)
  part(`ntf-panel-${sel}`, () => (
    <div role="dialog" data-slot="popover-content" data-side="bottom" data-align="end" className={NTF_POP}>
      <h2 data-slot="popover-title" className={NTF_TITLE}>Activity</h2>
      <UnderlineTabs aria-label="Show" size="sm" value={sel} onValueChange={noop} items={ACTIVITY_TABS} className={NTF_TABS_CLS} />
      {'{{children}}'}
    </div>
  ));
// feed body: {{children}} = ntf-row-* items. stale = opacity-60 while a newly picked tab's results load (useDeferredValue)
for (const stale of [false, true])
  part(`ntf-feed${stale ? '-stale' : ''}`, () => <div className={cn(NTF_FEED, stale && 'opacity-60')}><ul aria-label="Latest activity" className={NTF_UL}>{'{{children}}'}</ul></div>);
for (const { value } of ACTIVITY_TABS)
  part(`ntf-empty-${value}`, () => <div className={NTF_FEED}><p className={NTF_EMPTY}>{ACTIVITY_EMPTY_COPY[value]}</p></div>);
part('ntf-skeleton', () => <ActivityFeedSkeleton />);
// stat tiles above the feed (sales today / sign-ups today / using it now); numbers as sentinels swapped for slots
tplSub('ntf-stats', () => <ActivityStatTiles summary={{ salesToday: 987651, signupsToday: 987652, usingNow: 987653 }} />,
  [['987,651', '{{sales}}'], ['987,652', '{{signups}}'], ['987,653', '{{using}}']]);

// Rows: the real ActivityRow (Link shimmed to <a>); sale = brand tile + amount column, the rest muted tile + time only.
// time renders via formatRelativeTime compact (now / 4m / 2h / 3d); a fixed old date's "Jan 1" is swapped for {{time}}
const ntfEvent = (type: 'sale' | 'signup' | 'signups' | 'lead') => ({ id: 'e', type, businessId: 'b', projectId: 'p', businessName: '', personId: 'x', count: null,
  title: '{{title}}', subtitle: '{{subtitle}}', amount: type === 'sale' ? { value: 987654, currency: 'USD' } : null, occurredAt: '2001-01-01T12:00:00' }) as never;
for (const type of ['sale', 'signup', 'signups', 'lead'] as const)
  tplSub(`ntf-row-${type}`, () => withRouter(<ActivityRow event={ntfEvent(type)} onNavigate={noop} />), [['$987,654', '{{amount}}'], ['>Jan 1<', '>{{time}}<']]);
for (const type of ['sale', 'signup', 'signups', 'lead'] as const) {
  // hover = the link's own hover:bg-muted applied (the cursor resting on a row)
  out[`ntf-row-${type}-hover`] = (out[`ntf-row-${type}`] ?? '').replace('hover:bg-muted', 'hover:bg-muted bg-muted');
}

// Footer: "See all activity →" (shown while more pages exist) + "Sale sound · {name}" switch (real Switch)
const NTF_FOOT = N(ntfFootSrc, /<div className="(flex flex-wrap items-center justify-between[^"]+)"/);
const NTF_MORE = N(ntfFootSrc, /className="(flex items-center gap-1\.5 rounded-sm[^"]+)"/);
const NTF_SOUND = N(ntfFootSrc, /<div className="(ml-auto flex items-center gap-2\.5)"/);
const NTF_SOUND_LBL = N(ntfFootSrc, /className="(text-\[13px\]\/normal text-foreground\/70)"/);
const NTF_SWITCH = N(ntfFootSrc, /onCheckedChange=\{handleSaleSoundChange\}\s*className="([^"]+)"/);
for (const [sfx, more] of [['', true], ['-end', false]] as const)
  part(`ntf-footer${sfx}`, () => (
    <div className={NTF_FOOT}>
      {more && <button type="button" className={NTF_MORE}>See all activity<ArrowRight aria-hidden className="size-3.5" strokeWidth={1.75} /></button>}
      <div className={NTF_SOUND}><span className={NTF_SOUND_LBL}>Sale sound · {'{{sound}}'}</span>
        <Switch aria-label="Sale sound" checked onCheckedChange={noop} className={NTF_SWITCH} /></div>
    </div>
  ));

// Settings app-nav inbox (NotificationsPopover): the only place with "Mark all as read". Its feed is stubbed empty in the product.
const NTF_INBOX_POP = cn(N(ntfPopoverSrc, /data-slot="popover-content"[\s\S]*?cn\(\s*'([^']+)'/), N(ntfInboxSrc, /showCloseButton\s*className="([^"]+)"/))
  .split(/\s+/).filter(c => !/^(z-50|data-(open|closed):.*|data-\[side=(?!bottom).*|duration-100)$/.test(c)).join(' ');
const NTF_INBOX_HEAD = N(ntfInboxSrc, /<div className="(flex items-center justify-between gap-3 px-2[^"]+)"/);
const NTF_INBOX_TITLE = cn(N(ntfPopoverSrc, /data-slot="popover-title"[\s\S]*?cn\('([^']+)'/), N(ntfInboxSrc, /<ResponsivePopoverTitle className="([^"]+)"/));
const NTF_INBOX_MARK = N(ntfInboxSrc, /size="sm"\s*className="(-mr-1[^"]+)"/);
const NTF_INBOX_UL = N(ntfInboxSrc, /<ul className="([^"]+)"/);
for (const [sfx, unread] of [['', true], ['-read', false]] as const)
  part(`ntf-inbox${sfx}`, () => (
    <div role="dialog" data-slot="popover-content" data-side="bottom" data-align="end" className={NTF_INBOX_POP}>
      <div className={NTF_INBOX_HEAD}><h2 data-slot="popover-title" className={NTF_INBOX_TITLE}>{NOTIFICATIONS_COPY.title}</h2>
        {unread && <Button variant="ghost" size="sm" className={NTF_INBOX_MARK}>{NOTIFICATIONS_COPY.markAllRead}</Button>}</div>
      {'{{children}}'}
    </div>
  ));
part('ntf-inbox-list', () => <ul className={NTF_INBOX_UL}>{'{{children}}'}</ul>);
for (const unread of [true, false])
  tplSub(`ntf-inbox-item${unread ? '' : '-read'}`, () => <NotificationItem notification={{ id: 'n', title: '{{title}}', body: '{{body}}', createdAt: '2001-01-01T12:00:00' }} isUnread={unread} onSelect={noop} />, [['>Jan 1<', '>{{time}}<']]);
part('ntf-inbox-empty', () => <NotificationsEmpty />);

// ── businesses (parts written from starty-web source, see LEARNINGS) ──
// ── businesses (parts written from starty-web source, see LEARNINGS) ──
// ── Home "Your businesses": section (title + count, {{children}} = biz-spotlight-* then biz-grid), tiles in every row state
// (real BusinessThumbnail + BusinessState), the spotlight (real SpotlightPreview / BusinessFavicon / SpotlightSiteLine /
// SpotlightLaunchSteps / SpotlightSignalList / SpotlightFooter). Section, tile shell, spotlight shell and the ⋯ menu trigger
// are hook/base-ui bound, so they are rebuilt from the class strings in their source files (tplBizSrc/tplTileSrc/tplSpotSrc).
const BIZ_REL_AT = new Date(Date.now() - 3 * 60_000).toISOString(); // sentinel time; its rendered phrase becomes a slot
const BIZ_REL = formatRelativeTime(BIZ_REL_AT, { capitalize: false });
const bizOf = (status: 'draft' | 'live' | 'suspended') => ({ id: 'b', slug: 'b', name: '{{name}}', icon: { kind: 'letter', letter: '{{letter}}' },
  status, domain: '{{host}}', updatedAt: BIZ_REL_AT }) as never;
const bizMore = (
  <Button variant="ghost" size="icon" aria-label="More for {{name}}" className={q1(bizMenuSrc, /className="(relative flex-none[^"]+)"/)}>
    <Ellipsis />
  </Button>
);
const BIZ_SECTION = tplCls(tplBizSrc);
part('biz-section', () => (
  <section id="your-businesses" aria-labelledby="home-businesses" className={BIZ_SECTION[0]}>
    <div className={BIZ_SECTION[1]}><h2 id="home-businesses" className={BIZ_SECTION[2]}>Your businesses</h2><span className={BIZ_SECTION[3]}>{'{{count}}'}</span></div>
    {'{{children}}'}
  </section>
));
part('biz-grid', () => <ul aria-label="More businesses" className={BIZ_SECTION[4]}>{'{{children}}'}</ul>);
part('biz-show-all', () => <Button variant="outline" aria-expanded={false} className={q1(tplBizSrc, /className="(self-center[^"]+)"/)}>{'Show all {{count}} businesses'}</Button>);

// Tile: <li> + thumbnail (letter tile) + name link + BusinessState sentence + ⋯ trigger. Slots: name, letter, plus per state below.
type BizTileStatus = Parameters<typeof BusinessState>[0]['state']['status'];
const BIZ_TILES: [string, BizTileStatus, number, number][] = [
  ['draft', { kind: 'draft', editedAt: BIZ_REL_AT, forkedFrom: null }, 0, 0], // "Not published yet · edited {{edited}}"
  ['forked', { kind: 'draft', editedAt: BIZ_REL_AT, forkedFrom: '{{source}}' }, 0, 0],
  ['building', { kind: 'working', isLive: false }, 0, 0], // "Starty is building it" (Starty mark instead of the dot)
  ['working', { kind: 'working', isLive: true }, 0, 0], // "Starty is working on it"
  ...Object.keys(LIVE_STATE_SENTENCES).map(id => [`live-${id}`, { kind: 'live', sentenceId: id }, 0, 0] as [string, BizTileStatus, number, number]),
  ['needs-you', { kind: 'needs-you' }, 9797, 9898], // "{{tickets}} support tickets and {{people}} people need you"
  ['suspended', { kind: 'suspended', isStartyWorking: false }, 0, 0],
  ['suspended-working', { kind: 'suspended', isStartyWorking: true }, 0, 0],
];
const TILE = tplCls(tplTileSrc);
for (const [id, status, tickets, people] of BIZ_TILES)
  tplSub(`biz-tile-${id}`, () => (
    <li className={cn(q1(tplTileSrc, /'(relative flex min-w-0 flex-col[^']+)'/), q1(tplTileSrc, /'(has-\[a:hover\][^']+)'/))}>
      <div className={TILE[0]}>
        <BusinessThumbnail business={bizOf('draft')} thumbnailUrl={null} />
        <span className={TILE[1]}>
          <a className={TILE.find(c => c.includes('after:absolute'))}>{'{{name}}'}</a>
          <BusinessState projectId="b" state={{ status, tickets, people }} />
        </span>
        {bizMore}
      </div>
    </li>
  ), [[BIZ_REL, '{{edited}}'], ['9797', '{{tickets}}'], ['9898', '{{people}}']]);

// Spotlight shell per site status: preview (letter screen, address bar = {{host}}), favicon + name + Open + ⋯, site line
// (draft: "Not published · {{host}}" + Preview badge; live: "Live · {{host}} ↗"; suspended), then {{children}} =
// biz-launch-steps (only while not launched) + biz-signals + biz-footer-*.
const SPOT = tplCls(tplSpotSrc);
for (const status of ['draft', 'live', 'suspended'] as const)
  part(`biz-spotlight-${status}`, () => {
    const biz = bizOf(status);
    const siteLink = status === 'draft' ? { kind: 'preview', href: 'https://{{host}}', hostname: '{{host}}' } as const : { kind: 'live', href: 'https://{{host}}', hostname: '{{host}}' } as const;
    return withRouter(
      <article className={SPOT[0]}>
        <SpotlightPreview business={biz} thumbnailUrl={null} faviconUrl={null} siteLink={siteLink} forkState={null} />
        <div className={SPOT[1]}>
          <div className={SPOT[2]}>
            <div className={SPOT[3]}>
              <div className={SPOT[4]}><BusinessFavicon business={biz} faviconUrl={null} size="md" /><h3 className={SPOT[5]}>{'{{name}}'}</h3></div>
              <div className={SPOT[6]}>
                <a aria-label="Open {{name}}" className={buttonVariants({ className: q1(tplSpotSrc, /className:\s*'([^']+)'/) })}>Open</a>
                {bizMore}
              </div>
            </div>
            <SpotlightSiteLine status={status} siteLink={siteLink} isLoading={false} />
          </div>
          {'{{children}}'}
        </div>
      </article>
    );
  });

// Launch steps: "Launch steps · {{done}} of {{total}} ›" + {{children}} = biz-step-done / biz-step-todo chips (label slot).
// Product steps in order: Payments, Emails, Live site. The block disappears once all are done and the site is live.
const bizSteps = (steps: { id: string; label: string; status: string }[]) =>
  r(<SpotlightLaunchSteps projectId="b" steps={steps as never} doneCount={'{{done}}' as never} totalCount={'{{total}}' as never} isAnswered />);
const BIZ_CHIPS = '<span class="flex flex-wrap gap-2">';
try {
  out['biz-launch-steps'] = bizSteps([]).replace(`${BIZ_CHIPS}</span>`, `${BIZ_CHIPS}{{children}}</span>`);
  for (const s of ['done', 'todo']) out[`biz-step-${s}`] = bizSteps([{ id: 'site', label: '{{label}}', status: s }]).split(BIZ_CHIPS)[1].replace(/<\/span><\/a>$/, '');
} catch (e) { errors['biz-launch-steps'] = String((e as Error).message).slice(0, 300); }

// Signal list ("what's next" rows under the spotlight header): shell + one row per signal kind, product copy baked in.
// Product order: suspended, working, tickets, people, revenue | live sentence, publish, fork; max 4, last = "Ask Starty for the next change".
const BIZ_SIGNALS: [string, string, boolean, string | null, string, string, string][] = [
  ['suspended', 'suspended', true, null, 'Site suspended. Open it to see why.', 'Build', 'build'],
  ['working', 'starty', false, null, '{{text}}', 'Build', 'build'], // Starty is building it | Starty is working on it
  ['tickets', 'support', true, '{{lead}}', '{{text}}', 'Support', 'support'], // lead "2 support tickets", text "need you"
  ['people', 'users', true, '{{lead}}', '{{text}}', 'Users', 'users'], // lead "3 people", text "need a follow-up"
  ['revenue', 'revenue', false, '{{lead}}', 'in the last 30 days', 'Revenue', 'revenue'], // lead "$2,394"
  ['live', 'live', false, null, '{{text}}', 'Revenue', 'revenue'], // a LIVE_STATE_SENTENCES value
  ['publish', 'publish', false, null, 'Publish it so people can sign up', 'Publish', 'publish'],
  ['fork', 'fork', false, null, 'Forked from {{source}}', 'Build', 'build'],
  ['next', 'starty', false, null, 'Ask Starty for the next change', 'Build', 'build'],
];
try {
  out['biz-signals'] = r(<SpotlightSignalList projectId="b" signals={[]} />).replace(/><\/ul>$/, '>{{children}}</ul>');
  for (const [id, icon, isWarning, lead, text, destination, target] of BIZ_SIGNALS)
    out[`biz-signal-${id}`] = r(<SpotlightSignalList projectId="b" signals={[{ id, icon, isWarning, lead, text, destination, target } as never]} />).replace(/^<ul[^>]*>|<\/ul>$/g, '');
} catch (e) { errors['biz-signals'] = String((e as Error).message).slice(0, 300); }

// Footer: "Last change · {{change}} · {{when}}" (history icon) or, with no version yet, "Edited {{when}}"
tplSub('biz-footer-change', () => <SpotlightFooter projectId="b" lastChange={{ title: '{{change}}', isFork: false, createdAt: BIZ_REL_AT }} editedAt={BIZ_REL_AT} />, [[BIZ_REL, '{{when}}']]);
tplSub('biz-footer-edited', () => <SpotlightFooter projectId="b" lastChange={null} editedAt={BIZ_REL_AT} />, [[BIZ_REL, '{{when}}']]);

// ── billing (parts written from starty-web source, see LEARNINGS) ──
// ── billing (parts written from starty-web source, see LEARNINGS) ──
// ── Billing: Starty's "You're out of credits" card in the chat (OutOfCreditsCard is hook/store-bound, so its shell is rebuilt
// from the classes in its source; the plan picker (OutOfCreditsPlans: credits Select + plan radio rows), IconTile, CreditsIcon
// and the buttons are the real components). PlanPurchaseButton is query/router-bound: rebuilt as its own Button + Spinner.
// Then the held message sends with the success toast (base-ui Toast, rebuilt from the toast source's classes), and the
// checkout-success page bodies (real ActivatingBody / ActiveBody). ──
const BIL_SHELL = q1(bilCardSrc, /data-starty-out-of-credits-card[\s\S]*?className="([^"]+)"/);
const BIL_HEAD = q1(bilCardSrc, /<div className="(flex items-center gap-2\.5)">/);
const BIL_TITLE = q1(bilCardSrc, /<h2 id=\{card\.titleId\} className="([^"]+)"/);
const BIL_DESC = q1(bilCardSrc, /<p className="([^"]+)">\{card\.description\}/);
const BIL_ACTS = q1(bilCardSrc, /<div className="(flex flex-wrap items-center justify-end gap-2)">/);
// plan picker: the real OutOfCreditsPlans with an empty row list; the rows go in {{children}} (bil-plan-row-*)
const bilPlans = () => r(<OutOfCreditsPlans offer={{ isLoading: false, creditsLabelId: 'bil-credits', radioName: 'bil-plan', creditsValue: 'c',
  creditsItems: [{ value: 'c', label: '{{credits}}' }], rows: [], selectCredits: noop } as never} />).replace('</fieldset>', '{{children}}</fieldset>');
// Upgrade: idle = brand, enabled; pending = checkout redirecting (Spinner inline-start, disabled)
const bilUpgrade = (pending: boolean) => (
  <Button variant="brand" size="lg" disabled={pending} className={PURCHASE_BUTTON_TOUCH_CLASSES}>{pending && <Spinner data-icon="inline-start" />}{OUT_OF_CREDITS_COPY.upgrade}</Button>
);
// free user: Not now + Upgrade (Buy credits only shows for paid plans)
for (const state of ['idle', 'pending'] as const)
  part(`bil-card-${state}`, () => (
    <section tabIndex={-1} data-starty-out-of-credits-card className={BIL_SHELL}>
      <div className={BIL_HEAD}><IconTile icon={CreditsIcon} tone="warning" /><h2 className={BIL_TITLE}>{OUT_OF_CREDITS_COPY.title}</h2></div>
      <p className={BIL_DESC}>{'{{description}}'}</p>
      {'@@BIL_PLANS@@'}
      <div className={BIL_ACTS}>
        <Button type="button" variant="ghost" size="lg" className={PURCHASE_BUTTON_TOUCH_CLASSES}>{OUT_OF_CREDITS_COPY.notNow}</Button>
        {bilUpgrade(state === 'pending')}
      </div>
    </section>
  ));
for (const state of ['idle', 'pending'] as const) if (out[`bil-card-${state}`]) out[`bil-card-${state}`] = out[`bil-card-${state}`].replace('@@BIL_PLANS@@', bilPlans());
for (const state of ['idle', 'pending'] as const) part(`bil-upgrade-${state}`, () => bilUpgrade(state === 'pending'));
// plan rows: idle (selectable, not picked), selected (brand border + fill, radio on), current (disabled, " · Current plan")
const bilRow = (isSelected: boolean, isSelectable = true, current = false) => (
  <OutOfCreditsPlanRow radioName="bil-plan" row={{ tier: 'pro', name: '{{name}}', description: '{{description}}', price: '{{price}}', option: null,
    currentPlanSuffix: current ? OUT_OF_CREDITS_COPY.currentPlanSuffix : null, isSelectable, isSelected, isHoverable: isSelectable && !isSelected, select: noop } as never} />
);
part('bil-plan-row-idle', () => bilRow(false));
part('bil-plan-row-selected', () => bilRow(true));
part('bil-plan-row-current', () => bilRow(false, false, true));
out['bil-plan-row-hover'] = (out['bil-plan-row-idle'] ?? '').replace(/class="([^"]*)"/, (_m, c: string) =>
  `class="${[c.replace(' border-border', ''), ...c.split(' ').filter(x => x.startsWith('hover:')).map(x => x.slice(6))].join(' ')}"`);

// "Credits added. Sending your message." success toast (ToastList's markup with the Toast root's surface classes,
// minus its absolute stacking/position vars; the viewport puts it top-16, centred, max-w-sm)
const BIL_TOAST = q1(bilToastSrc, /'(group\/toast[^']+)'/).split(' ').filter(c => !/^(absolute|top-0|right-0|z-\[|will-change)/.test(c)).join(' ');
const BIL_TOAST_CONTENT = q1(bilToastSrc, /data-slot="toast-content"[\s\S]*?'([^']+)'/);
const BIL_TOAST_TITLE = q1(bilToastSrc, /data-slot="toast-title"[\s\S]*?cn\('([^']+)'/);
const BIL_TOAST_ICON = q1(bilToastSrc, /data-slot="toast-icon"\s*className="([^"]+)"/);
const BIL_TOAST_ROW = q1(bilToastSrc, /<div className="(flex min-w-0 flex-1 flex-wrap[^"]+)"/);
const BIL_TOAST_COL = q1(bilToastSrc, /<div className="(flex min-w-0 flex-auto flex-col[^"]+)"/);
const BIL_TOAST_CLOSE = q1(bilToastSrc, /data-slot="toast-close"[\s\S]*?"(relative shrink-0[^"]+)"/);
part('bil-toast-sent', () => (
  <div data-slot="toast" className={BIL_TOAST}>
    <div data-slot="toast-content" className={BIL_TOAST_CONTENT}>
      <span data-slot="toast-icon" className={BIL_TOAST_ICON}><CircleCheckIcon aria-hidden="true" /></span>
      <div className={BIL_TOAST_ROW}><div className={BIL_TOAST_COL}><div data-slot="toast-title" className={BIL_TOAST_TITLE}>{HELD_MESSAGE_SENT_TOAST}</div></div></div>
      <Button variant="ghost" size="icon-sm" aria-label="Close toast" className={BIL_TOAST_CLOSE}><XIcon aria-hidden="true" /></Button>
    </div>
  </div>
));

// Checkout success page bodies: activating (mark builds layer by layer, loops) and active ("You're on Business", credits
// count-up, Emails/Support/Analytics chips light up, return button). Credits number is a slot (product counts up from 0).
part('bil-activating', () => <ActivatingBody />);
for (const n of [1, 2, 3]) part(`bil-activating-mark-${n}`, () => <BuildUpMark progress={{ builtCount: n, isIdling: false }} surface="background" size={44} />);
part('bil-activating-mark-idle', () => <BuildUpMark progress={{ builtCount: 3, isIdling: true }} surface="background" size={44} />);
try { out['bil-active'] = r(<ActiveBody returnLabel="{{back}}" onReturn={noop} view={{ title: '{{title}}', summary: '{{summary}}', credits: 987654,
  openedSections: [{ key: 'emails', label: 'Emails' }, { key: 'support', label: 'Support' }, { key: 'analytics', label: 'Analytics' }], isOpenedShown: true } as never} />)
  .replace(/(<span aria-hidden="true" class="[^"]*tabular-nums[^"]*">)[^<]*</, '$1{{credits}}<').replace('987654', '{{credits}}'); } catch (e) { errors['bil-active'] = String((e as Error).message).slice(0, 300); }

// ── settings (parts written from starty-web source, see LEARNINGS) ──
// ── settings (parts written from starty-web source, see LEARNINGS) ──
// ── Settings: SettingsLayout (AppNav header, Back link, SettingsNav with the active item, <main> for the page), the Appearance
// page (real SettingsPageHeader/SettingsSection/ThemePreview + base-ui RadioGroup, one variant per checked theme), the Account
// page's Profile section (real Field/Input/Button/Spinner/UserAvatar) in its three save states, and the "Profile saved" toast.
// Router/hook-bound pieces (layout, nav links, back link, header triggers, toast root) are rebuilt from their source classes.
// Dark mode: the product puts class "dark" (and style color-scheme:dark) on <html>; starty.css defines the tokens on
// `.dark` and the dark: variant as `.dark *`, so wrapping a part in an element with class="dark" flips it. ──
const setStrs = (s: string) => [...s.matchAll(/'([^']*)'|"([^"]*)"/g)].map(m => m[1] ?? m[2]);
const SET_ROOT = q1(setLayoutSrc, /<div className="(min-h-svh[^"]+)"/);
const SET_BODY = q1(setLayoutSrc, /<div className="(mx-auto flex w-full max-w-5xl[^"]+)"/);
const SET_ASIDE = q1(setLayoutSrc, /<div className="(flex shrink-0 flex-col gap-3[^"]+)"/);
const SET_MAIN = q1(setLayoutSrc, /<main className="([^"]+)"/);
const SET_HEADER = q1(setAppNavSrc, /<header className="([^"]+)"/);
const SET_HEADER_ROW = q1(setAppNavSrc, /APP_CONTAINER_CLASS,\s*'([^']+)'/);
const SET_HEADER_ACTIONS = q1(setAppNavSrc, /<div className="(flex items-center gap-2[^"]+)"/);
const SET_BELL = q1(setBellSrc, /<Button\s+variant="ghost"\s+size="icon"\s+className="([^"]+)"/);
const SET_AVATAR_BTN = q1(setUserMenuSrc, /<Button\s+variant="ghost"\s+size="icon"\s+className="([^"]+)"/);
const SET_BACK = q1(setBackSrc, /className="([^"]+)"/);
const SET_NAV = q1(setNavSrc, /className=\{cn\(\s*'([^']+)'/);
const SET_NAV_TITLE = q1(setNavSrc, /<p className="([^"]+)"/);
const SET_NAV_LINK = q1(setNavSrc, /<Link[\s\S]*?className="([^"]+)"/);
const SET_SECTIONS = ['account', 'billing', 'credits', 'appearance'] as const;
const setLayout = (active: (typeof SET_SECTIONS)[number]) => (
  <div className={SET_ROOT}>
    <header className={SET_HEADER}><div className={cn(SET_APP_CONTAINER, SET_HEADER_ROW)}>
      <a aria-label="Starty home"><SetStartyLogo /></a>
      <div className={SET_HEADER_ACTIONS}>
        <Button variant="ghost" size="icon" className={SET_BELL} aria-label="Notifications"><SetBell className="size-5" /></Button>
        <Button variant="ghost" size="icon" className={SET_AVATAR_BTN} aria-label="Account menu"><SetUserAvatar src={null} initials="{{initials}}" /></Button>
      </div>
    </div></header>
    <div className={SET_BODY}>
      <div className={SET_ASIDE}>
        <a aria-label={SET_COPY.backLabel} className={SET_BACK}><SetArrowLeft className="size-4" />{SET_COPY.back}</a>
        <nav aria-label={SET_NAV_LABEL} className={SET_NAV}>
          <p className={SET_NAV_TITLE}>{SET_COPY.title}</p>
          {SET_NAV_ITEMS.map(({ to, label, icon: Icon }) => {
            const on = label.toLowerCase() === active;
            return <a key={to} className={SET_NAV_LINK} data-status={on ? 'active' : undefined} aria-current={on ? 'page' : undefined}><Icon className="size-4" />{label}</a>;
          })}
        </nav>
      </div>
      <main className={SET_MAIN}>{'{{children}}'}</main>
    </div>
  </div>
);
for (const s of SET_SECTIONS) part(`set-layout-${s}`, () => setLayout(s));

// Appearance page: the checked option's preview gets ring-2 ring-foreground (group-has-data-checked), its radio fills primary
const SET_OPTIONS = q1(setOptionsSrc, /className="(grid grid-cols-3[^"]+)"/);
const SET_OPTION = q1(setOptionsSrc, /<label key=\{value\} className="([^"]+)"/);
const SET_OPTION_LABEL = q1(setOptionsSrc, /<span className="([^"]+)"/);
const SET_OPTION_ICON = q1(setOptionsSrc, /<Icon className="([^"]+)"/);
for (const t of ['light', 'dark', 'system'] as const)
  part(`set-appearance-${t}`, () => (
    <>
      <SetPageHeader title={SET_APPEARANCE_COPY.title} description={SET_APPEARANCE_COPY.description} />
      <SetSection title={SET_APPEARANCE_COPY.themeTitle} description={SET_APPEARANCE_COPY.themeDescription}>
        <SetRadioGroup value={t} onValueChange={noop} className={SET_OPTIONS}>
          {SET_THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
            <label key={value} className={SET_OPTION}>
              <SetThemePreview theme={value} />
              <span className={SET_OPTION_LABEL}><SetRadioItem value={value} aria-label={label} /><Icon className={SET_OPTION_ICON} />{label}</span>
            </label>
          ))}
        </SetRadioGroup>
      </SetSection>
    </>
  ));

// Account page (header + Profile section). Save: disabled until the name changes → ready → pending (spinner) → toast
const SET_PHOTO_ROW = q1(setPhotoSrc, /<div className="(flex items-center gap-4)"/);
const SET_PHOTO_COL = q1(setPhotoSrc, /<div className="(flex min-w-0 flex-col[^"]+)"/);
const SET_PHOTO_HINT = q1(setPhotoSrc, /<p className="([^"]+)"/);
const SET_FORM = q1(setProfileSrc, /<form className="([^"]+)"/);
const SET_FIELDS = q1(setProfileSrc, /<FieldGroup className="([^"]+)"/);
const SET_SUBMIT_ROW = q1(setProfileSrc, /<div className="(flex justify-end)"/);
for (const state of ['disabled', 'ready', 'pending'] as const)
  part(`set-account-${state}`, () => (
    <>
      <SetPageHeader title={SET_ACCOUNT_COPY.title} description={SET_ACCOUNT_COPY.description} />
      <SetSection title={SET_PROFILE_COPY.title} description={SET_PROFILE_COPY.description}>
        <div className={SET_PHOTO_ROW}>
          <SetUserAvatar src={null} initials="{{initials}}" className="size-16" fallbackClassName="text-lg" />
          <div className={SET_PHOTO_COL}>
            <Button variant="outline" size="sm" className={SET_TOUCH_BUTTON}>{SET_PROFILE_COPY.changePhoto}</Button>
            <p className={SET_PHOTO_HINT}>{SET_PROFILE_COPY.photoHint}</p>
          </div>
        </div>
        <form className={SET_FORM}>
          <SetFieldGroup className={SET_FIELDS}>
            <SetField><SetFieldLabel htmlFor="profile-name">{SET_PROFILE_COPY.name}</SetFieldLabel><Input id="profile-name" value="{{name}}" readOnly autoComplete="name" className={SET_TOUCH_FIELD} /></SetField>
            <SetField><SetFieldLabel htmlFor="profile-username">{SET_PROFILE_COPY.username}</SetFieldLabel><Input id="profile-username" value="{{username}}" readOnly className={SET_TOUCH_FIELD} /></SetField>
            <SetField><SetFieldLabel htmlFor="profile-email">{SET_PROFILE_COPY.email}</SetFieldLabel><Input id="profile-email" value="{{email}}" disabled readOnly className={SET_TOUCH_FIELD} /><SetFieldDesc>{SET_PROFILE_COPY.emailHint}</SetFieldDesc></SetField>
          </SetFieldGroup>
          <div className={SET_SUBMIT_ROW}>
            <Button type="submit" disabled={state !== 'ready'} className={SET_TOUCH_SUBMIT}>{state === 'pending' && <Spinner data-icon="inline-start" />}{SET_PROFILE_COPY.save}</Button>
          </div>
        </form>
      </SetSection>
    </>
  ));

// "Profile saved": the success toast (Toaster's viewport + toast + content, classes read from packages/ui toast). It enters
// from data-starting-style translateY(-150%) over the root's own transition (transform 200ms cubic-bezier(0.22,1,0.36,1)).
const setCnOf = (fn: string) => cn(...setStrs(q1(setToastSrc, new RegExp(`function ${fn}\\([\\s\\S]*?cn\\(([\\s\\S]*?)className\\s*\\)`))));
const SET_TOAST_VIEWPORT = setCnOf('ToastViewport');
const SET_TOAST = setCnOf('Toast');
const SET_TOAST_CONTENT = setCnOf('ToastContent');
const SET_TOAST_TITLE = setCnOf('ToastTitle');
const SET_TOAST_CLOSE = setCnOf('ToastClose');
const SET_TOAST_ICON = q1(setToastSrc, /data-slot="toast-icon"\s*className="([^"]+)"/);
const SET_TOAST_TEXT = q1(setToastSrc, /<div className="(flex min-w-0 flex-1 flex-wrap[^"]+)"/);
const SET_TOAST_TEXT_COL = q1(setToastSrc, /<div className="(flex min-w-0 flex-auto flex-col[^"]+)"/);
part('set-toast', () => (
  <div data-slot="toast-viewport" className={SET_TOAST_VIEWPORT}>
    <div data-slot="toast" data-type="success" className={SET_TOAST}>
      <div data-slot="toast-content" className={SET_TOAST_CONTENT}>
        <span data-slot="toast-icon" className={SET_TOAST_ICON}><SetCircleCheck aria-hidden="true" /></span>
        <div className={SET_TOAST_TEXT}><div className={SET_TOAST_TEXT_COL}><div data-slot="toast-title" className={SET_TOAST_TITLE}>{SET_PROFILE_COPY.saved}</div></div></div>
        <Button variant="ghost" size="icon-sm" data-slot="toast-close" aria-label="Close toast" className={SET_TOAST_CLOSE}><SetX aria-hidden="true" /></Button>
      </div>
    </div>
  </div>
));

// ── Marks ────────────────────────────────────────────────────────────────────────────
part('starty-mark', () => <StartyMarkIcon />);

export const result = { parts: out, errors, meta: { track: !!TRACK, item: !!ITEM, ...meta } };
