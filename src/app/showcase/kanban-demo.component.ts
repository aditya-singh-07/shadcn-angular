import { Component, computed, signal } from '@angular/core';
import {
  CdkDragDrop,
  DragDropModule,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';
import {
  AvatarDirective,
  AvatarFallbackDirective,
  AvatarImageDirective,
  BadgeDirective,
  BreadcrumbDirective,
  BreadcrumbItemDirective,
  BreadcrumbLinkDirective,
  BreadcrumbListDirective,
  BreadcrumbPageDirective,
  BreadcrumbSeparatorComponent,
  ButtonDirective,
  DialogComponent,
  DialogDescriptionDirective,
  DialogFooterDirective,
  DialogHeaderDirective,
  DialogTitleDirective,
  DropdownMenuComponent,
  DropdownMenuItemDirective,
  DropdownMenuLabelDirective,
  DropdownMenuSeparatorDirective,
  DropdownMenuTriggerDirective,
  InputDirective,
  KanbanBoardDirective,
  KanbanCardDirective,
  KanbanCardsDirective,
  KanbanHeaderDirective,
  SelectComponent,
  TableBodyDirective,
  TableCellDirective,
  TableComponent,
  TableHeadDirective,
  TableHeaderDirective,
  TableRowDirective,
  TextareaDirective,
  ToggleGroupDirective,
  ToggleGroupItemComponent,
} from '@/components/ui';

type Channel = 'email' | 'call' | 'document' | 'payment';

interface Stage {
  id: string;
  name: string;
  dot: string;
}

interface Owner {
  id: string;
  name: string;
  avatar: string;
}

interface Lead {
  id: string;
  name: string;
  description: string;
  column: string;
  value: number;
  channel: Channel;
  owner: string;
  due: Date;
}

const STAGES: Stage[] = [
  { id: 'contacted', name: 'Contacted', dot: 'bg-chart-1' },
  { id: 'drafting', name: 'Drafting', dot: 'bg-chart-2' },
  { id: 'proposal', name: 'Proposal', dot: 'bg-chart-4' },
  { id: 'closed', name: 'Closed', dot: 'bg-primary' },
];

const OWNERS: Owner[] = [
  { id: 'o1', name: 'Grace Miller', avatar: 'https://i.pravatar.cc/80?img=49' },
  { id: 'o2', name: 'Owen Carter', avatar: 'https://i.pravatar.cc/80?img=13' },
  { id: 'o3', name: 'Lina Haddad', avatar: 'https://i.pravatar.cc/80?img=20' },
  { id: 'o4', name: 'Tomás Ruiz', avatar: 'https://i.pravatar.cc/80?img=67' },
  { id: 'o5', name: 'Ivy Nguyen', avatar: 'https://i.pravatar.cc/80?img=31' },
];

const CURRENT_USER = 'o1';

const CHANNEL_LABELS: Record<Channel, string> = {
  email: 'Email',
  call: 'Call',
  document: 'Document',
  payment: 'Payment',
};

const CHANNELS: Channel[] = ['email', 'call', 'document', 'payment'];

function addDays(base: Date, days: number): Date {
  const d = new Date(base);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d;
}

const SEEDS: (Omit<Lead, 'due'> & { dueIn: number })[] = [
  { id: 'l1', name: 'Northwind Logistics', column: 'contacted', description: 'Fleet tracking dashboard for 400 vehicles', value: 420000, channel: 'email', owner: 'o1', dueIn: -2 },
  { id: 'l2', name: 'Brightside Clinics', column: 'contacted', description: 'Patient booking portal across twelve locations', value: 365000, channel: 'call', owner: 'o2', dueIn: 5 },
  { id: 'l3', name: 'Harbor & Co', column: 'contacted', description: 'Internal knowledge base and search', value: 208000, channel: 'email', owner: 'o3', dueIn: 12 },
  { id: 'l4', name: 'Pinecrest Schools', column: 'drafting', description: 'Parent app with grades and messaging', value: 54000, channel: 'document', owner: 'o4', dueIn: 3 },
  { id: 'l5', name: 'Lumen Energy', column: 'drafting', description: 'Usage analytics for residential customers', value: 38000, channel: 'email', owner: 'o1', dueIn: 9 },
  { id: 'l6', name: 'Atlas Fitness', column: 'drafting', description: 'Membership checkout and class schedule', value: 29000, channel: 'call', owner: 'o5', dueIn: -1 },
  { id: 'l7', name: 'Meridian Travel', column: 'proposal', description: 'Streamlined booking flow with saved trips', value: 512000, channel: 'payment', owner: 'o3', dueIn: -4 },
  { id: 'l8', name: 'Fieldnote Studio', column: 'proposal', description: 'Client portal for creative approvals', value: 146000, channel: 'document', owner: 'o2', dueIn: 7 },
  { id: 'l9', name: 'Copperleaf Bank', column: 'proposal', description: 'Onboarding redesign for business accounts', value: 280000, channel: 'call', owner: 'o1', dueIn: 14 },
  { id: 'l10', name: 'Kestrel Media', column: 'closed', description: 'Newsroom CMS migration and training', value: 96000, channel: 'document', owner: 'o4', dueIn: -10 },
  { id: 'l11', name: 'Oakline Realty', column: 'closed', description: 'Listings app with saved searches', value: 74000, channel: 'email', owner: 'o5', dueIn: -6 },
  { id: 'l12', name: 'Sable Coffee', column: 'closed', description: 'Loyalty program and mobile ordering', value: 41000, channel: 'payment', owner: 'o2', dueIn: -14 },
  { id: 'l13', name: 'Vantage Health', column: 'closed', description: 'Care team scheduling tool', value: 58000, channel: 'call', owner: 'o3', dueIn: -3 },
  { id: 'l14', name: 'Quillon Legal', column: 'closed', description: 'Document review workspace', value: 33000, channel: 'document', owner: 'o1', dueIn: -20 },
  { id: 'l15', name: 'Riverbend Foods', column: 'closed', description: 'Wholesale ordering portal', value: 27000, channel: 'email', owner: 'o4', dueIn: -8 },
  { id: 'l16', name: 'Tidewater Labs', column: 'closed', description: 'Lab results viewer for researchers', value: 31000, channel: 'payment', owner: 'o5', dueIn: -2 },
  { id: 'l17', name: 'Juniper Events', column: 'closed', description: 'Ticketing and check in system', value: 22000, channel: 'call', owner: 'o2', dueIn: -12 },
];

function createInitialLeads(): Lead[] {
  const now = new Date();
  return SEEDS.map(({ dueIn, ...lead }) => ({
    ...lead,
    due: addDays(now, dueIn),
  }));
}

@Component({
  selector: 'app-kanban-demo',
  standalone: true,
  imports: [
    DragDropModule,
    AvatarDirective,
    AvatarFallbackDirective,
    AvatarImageDirective,
    BadgeDirective,
    BreadcrumbDirective,
    BreadcrumbItemDirective,
    BreadcrumbLinkDirective,
    BreadcrumbListDirective,
    BreadcrumbPageDirective,
    BreadcrumbSeparatorComponent,
    ButtonDirective,
    DialogComponent,
    DialogDescriptionDirective,
    DialogFooterDirective,
    DialogHeaderDirective,
    DialogTitleDirective,
    DropdownMenuComponent,
    DropdownMenuItemDirective,
    DropdownMenuLabelDirective,
    DropdownMenuSeparatorDirective,
    DropdownMenuTriggerDirective,
    InputDirective,
    KanbanBoardDirective,
    KanbanCardDirective,
    KanbanCardsDirective,
    KanbanHeaderDirective,
    SelectComponent,
    TableBodyDirective,
    TableCellDirective,
    TableComponent,
    TableHeadDirective,
    TableHeaderDirective,
    TableRowDirective,
    TextareaDirective,
    ToggleGroupDirective,
    ToggleGroupItemComponent,
  ],
  template: `
    <div class="bg-background flex w-full flex-col overflow-hidden rounded-xl border">
      <header class="flex shrink-0 flex-wrap items-center gap-3 border-b px-4 py-3 sm:px-6">
        <div class="min-w-0 flex-1 basis-full lg:basis-auto">
          <nav uiBreadcrumb>
            <ol uiBreadcrumbList class="text-sm">
              <li uiBreadcrumbItem><a uiBreadcrumbLink href="#" (click)="$event.preventDefault()">Leads</a></li>
              <li uiBreadcrumbSeparator></li>
              <li uiBreadcrumbItem><span uiBreadcrumbPage class="text-muted-foreground">Pipeline</span></li>
            </ol>
          </nav>
          <div class="flex flex-wrap items-baseline gap-x-3">
            <h1 class="text-lg font-semibold">Pipeline</h1>
            <p class="text-sm text-muted-foreground tabular-nums">
              {{ visibleLeads().length }} lead{{ visibleLeads().length === 1 ? '' : 's' }} · {{ closedCount() }} closed
            </p>
          </div>
        </div>

        <div class="flex w-full flex-wrap items-center gap-2 lg:w-auto">
          <ui-toggle-group [(value)]="view" variant="outline" size="sm" aria-label="View">
            <button uiToggleGroupItem value="board" aria-label="Board view" class="px-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 7v7"/><path d="M12 7v4"/><path d="M16 7v9"/></svg>
            </button>
            <button uiToggleGroupItem value="list" aria-label="List view" class="px-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/></svg>
            </button>
          </ui-toggle-group>

          <ui-select
            size="sm"
            class="w-32"
            [options]="scopeOptions"
            [(value)]="scope"
          />

          <ui-dropdown-menu>
            <button uiDropdownMenuTrigger uiButton size="sm" variant="outline" aria-label="Filter">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><path d="M3 6h18"/><path d="M7 12h10"/><path d="M10 18h4"/></svg>
              <span class="hidden sm:inline">Filter</span>
              @if (filterCount() > 0) {
                <span uiBadge variant="secondary" class="h-4 min-w-4 px-1 tabular-nums">{{ filterCount() }}</span>
              }
            </button>
            <ui-dropdown-menu-label>Channel</ui-dropdown-menu-label>
            @for (ch of channels; track ch) {
              <button uiDropdownMenuItem (click)="toggleChannel(ch)">
                <span class="inline-flex w-4 justify-center">{{ channelFilter().includes(ch) ? '✓' : '' }}</span>
                {{ channelLabel(ch) }}
              </button>
            }
            <ui-dropdown-menu-separator />
            <button uiDropdownMenuItem (click)="overdueOnly.set(!overdueOnly())">
              <span class="inline-flex w-4 justify-center">{{ overdueOnly() ? '✓' : '' }}</span>
              Overdue only
            </button>
            <ui-dropdown-menu-separator />
            <button uiDropdownMenuItem [disabled]="filterCount() === 0" (click)="clearFilters()">
              Clear filters
            </button>
          </ui-dropdown-menu>

          <button uiButton size="sm" class="ml-auto" (click)="openNew()" aria-label="Add lead">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
            <span class="hidden sm:inline">Add lead</span>
          </button>
        </div>
      </header>

      @if (view() === 'board') {
        <div class="min-h-0 flex-1 overflow-x-auto p-4 sm:p-6" cdkDropListGroup>
          <div class="grid min-w-max auto-cols-[18rem] grid-flow-col gap-3">
            @for (stage of stages; track stage.id) {
              @let stageLeads = leadsIn(stage.id);
              <div
                uiKanbanBoard
                [class]="'bg-muted/50 divide-y-0 rounded-xl border-0 text-sm shadow-none ring-1 ' + (activeColumn() === stage.id ? 'ring-primary/20' : 'ring-transparent')"
              >
                <div uiKanbanHeader class="px-3 pt-3 pb-1 text-sm font-medium">
                  <div class="flex items-center gap-2">
                    <span aria-hidden="true" [class]="'size-2 shrink-0 rounded-full ' + stage.dot"></span>
                    <span>{{ stage.name }}</span>
                    <span class="text-muted-foreground tabular-nums">{{ stageLeads.length }}</span>
                    <span class="ml-auto text-xs font-normal text-muted-foreground tabular-nums">
                      {{ formatCurrency(stageTotal(stage.id)) }}
                    </span>
                    <ui-dropdown-menu>
                      <button
                        uiDropdownMenuTrigger
                        uiButton
                        variant="ghost"
                        size="icon-xs"
                        class="text-muted-foreground"
                        [attr.aria-label]="stage.name + ' options'"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
                      </button>
                      <button uiDropdownMenuItem (click)="openNew(stage.id)">Add lead</button>
                      <ui-dropdown-menu-separator />
                      <button uiDropdownMenuItem (click)="sortStage(stage.id, 'value')">Sort by value</button>
                      <button uiDropdownMenuItem (click)="sortStage(stage.id, 'due')">Sort by due date</button>
                    </ui-dropdown-menu>
                  </div>
                </div>

                <div
                  uiKanbanCards
                  cdkDropList
                  [cdkDropListData]="stage.id"
                  (cdkDropListEntered)="activeColumn.set(stage.id)"
                  (cdkDropListDropped)="onDrop($event)"
                  class="min-h-36 flex-1 gap-2 p-2"
                >
                  @for (lead of stageLeads; track lead.id) {
                    <div
                      uiKanbanCard
                      cdkDrag
                      [cdkDragData]="lead"
                      (cdkDragStarted)="activeColumn.set(stage.id)"
                      (cdkDragEnded)="activeColumn.set(null)"
                      class="gap-3 rounded-xl shadow-none"
                    >
                      <div class="space-y-1">
                        <div class="flex items-start justify-between gap-2">
                          <p class="m-0 line-clamp-1 text-sm font-medium">{{ lead.name }}</p>
                          <ui-dropdown-menu>
                            <button
                              uiDropdownMenuTrigger
                              uiButton
                              variant="ghost"
                              size="icon-xs"
                              class="-my-1 -mr-1 text-muted-foreground"
                              (mousedown)="$event.stopPropagation()"
                              (touchstart)="$event.stopPropagation()"
                              [attr.aria-label]="'Actions for ' + lead.name"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
                            </button>
                            <button uiDropdownMenuItem (click)="openEdit(lead)">Edit</button>
                            <button uiDropdownMenuItem (click)="duplicateLead(lead.id)">Duplicate</button>
                            <ui-dropdown-menu-separator />
                            <button uiDropdownMenuItem variant="destructive" (click)="deleteLead(lead.id)">Delete</button>
                          </ui-dropdown-menu>
                        </div>
                        <p class="m-0 line-clamp-1 text-xs text-muted-foreground">{{ lead.description }}</p>
                      </div>

                      <p class="m-0 text-sm font-medium tabular-nums">{{ formatCurrency(lead.value) }}</p>

                      <div class="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                        <span class="flex min-w-0 items-center gap-1.5">
                          <ui-avatar size="sm">
                            <img uiAvatarImage [src]="ownerAvatar(lead.owner)" alt="" />
                            <span uiAvatarFallback>{{ ownerInitials(lead.owner) }}</span>
                          </ui-avatar>
                          <span class="line-clamp-1">{{ ownerName(lead.owner) }}</span>
                        </span>
                        <div class="flex shrink-0 items-center gap-3">
                          <span class="flex shrink-0 items-center text-muted-foreground" [title]="channelLabel(lead.channel)">
                            @switch (lead.channel) {
                              @case ('email') {
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                              }
                              @case ('call') {
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                              }
                              @case ('document') {
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
                              }
                              @case ('payment') {
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>
                              }
                            }
                            <span class="sr-only">{{ channelLabel(lead.channel) }}</span>
                          </span>
                          <span [class]="'flex shrink-0 items-center gap-1 text-xs ' + (isOverdue(lead) ? 'text-destructive' : 'text-muted-foreground')">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>
                            {{ formatDue(lead.due) }}
                          </span>
                        </div>
                      </div>
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        </div>
      } @else {
        <div class="min-h-0 flex-1 overflow-auto p-4 sm:p-6">
          <div class="rounded-xl border">
            <ui-table>
              <thead uiTableHeader>
                <tr uiTableRow>
                  <th uiTableHead class="pl-4">Lead</th>
                  <th uiTableHead>Stage</th>
                  <th uiTableHead class="text-right">Value</th>
                  <th uiTableHead>Owner</th>
                  <th uiTableHead>Due</th>
                </tr>
              </thead>
              <tbody uiTableBody>
                @if (visibleLeads().length === 0) {
                  <tr uiTableRow>
                    <td uiTableCell colspan="5" class="h-24 text-center text-muted-foreground">
                      No leads match your filters.
                    </td>
                  </tr>
                }
                @for (lead of visibleLeads(); track lead.id) {
                  <tr uiTableRow>
                    <td uiTableCell class="pl-4">
                      <div class="font-medium">{{ lead.name }}</div>
                      <div class="max-w-64 truncate text-xs text-muted-foreground">{{ lead.description }}</div>
                    </td>
                    <td uiTableCell>
                      <span class="flex items-center gap-1.5 text-muted-foreground">
                        <span aria-hidden="true" [class]="'size-2 rounded-full ' + stageDot(lead.column)"></span>
                        <span>{{ stageName(lead.column) }}</span>
                      </span>
                    </td>
                    <td uiTableCell class="text-right tabular-nums">{{ formatCurrency(lead.value) }}</td>
                    <td uiTableCell>
                      <span class="flex min-w-0 items-center gap-1.5">
                        <ui-avatar size="sm">
                          <img uiAvatarImage [src]="ownerAvatar(lead.owner)" alt="" />
                          <span uiAvatarFallback>{{ ownerInitials(lead.owner) }}</span>
                        </ui-avatar>
                        <span class="line-clamp-1">{{ ownerName(lead.owner) }}</span>
                      </span>
                    </td>
                    <td uiTableCell [class]="isOverdue(lead) ? 'text-destructive' : 'text-muted-foreground'">
                      {{ formatDue(lead.due) }}
                    </td>
                  </tr>
                }
              </tbody>
            </ui-table>
          </div>
        </div>
      }

      <ui-dialog [(open)]="dialogOpen">
        <ui-dialog-header>
          <ui-dialog-title>{{ editingId() ? 'Edit lead' : 'Add lead' }}</ui-dialog-title>
          <ui-dialog-description>
            {{ editingId() ? 'Update the deal details and stage.' : 'Add a new lead to the pipeline.' }}
          </ui-dialog-description>
        </ui-dialog-header>
        <div class="space-y-3">
          <input uiInput [value]="draftName()" (input)="draftName.set($any($event.target).value)" placeholder="Company or project" />
          <textarea uiTextarea [value]="draftDesc()" (input)="draftDesc.set($any($event.target).value)" placeholder="What are they looking for?"></textarea>
          <input uiInput type="number" [value]="draftValue()" (input)="draftValue.set($any($event.target).value)" placeholder="Value ($)" />
        </div>
        <ui-dialog-footer>
          <button uiButton variant="outline" (click)="dialogOpen.set(false)">Cancel</button>
          <button uiButton (click)="saveDraft()">Save</button>
        </ui-dialog-footer>
      </ui-dialog>
    </div>
  `,
})
export class KanbanDemoComponent {
  readonly stages = STAGES;
  readonly channels = CHANNELS;
  readonly leads = signal<Lead[]>(createInitialLeads());
  readonly view = signal<'board' | 'list'>('board');
  readonly scope = signal<string | null>('all');
  readonly channelFilter = signal<Channel[]>([]);
  readonly overdueOnly = signal(false);
  readonly activeColumn = signal<string | null>(null);

  readonly dialogOpen = signal(false);
  readonly editingId = signal<string | null>(null);
  readonly draftName = signal('');
  readonly draftDesc = signal('');
  readonly draftValue = signal('50000');
  readonly draftCol = signal('contacted');

  readonly scopeOptions = [
    { value: 'all', label: 'All leads' },
    { value: 'mine', label: 'My leads' },
    { value: 'large', label: 'Over $100k' },
  ];

  readonly filterCount = computed(
    () => this.channelFilter().length + (this.overdueOnly() ? 1 : 0)
  );

  readonly visibleLeads = computed(() =>
    this.leads().filter((l) => {
      if (this.scope() === 'mine' && l.owner !== CURRENT_USER) return false;
      if (this.scope() === 'large' && l.value < 100000) return false;
      const chFilter = this.channelFilter();
      if (chFilter.length > 0 && !chFilter.includes(l.channel)) return false;
      if (this.overdueOnly() && !this.isOverdue(l)) return false;
      return true;
    })
  );

  readonly closedCount = computed(
    () => this.visibleLeads().filter((l) => l.column === 'closed').length
  );

  leadsIn(stageId: string): Lead[] {
    return this.visibleLeads().filter((l) => l.column === stageId);
  }

  stageTotal(stageId: string): number {
    return this.leadsIn(stageId).reduce((s, l) => s + l.value, 0);
  }

  toggleChannel(ch: Channel): void {
    this.channelFilter.update((cur) =>
      cur.includes(ch) ? cur.filter((item) => item !== ch) : [...cur, ch]
    );
  }

  clearFilters(): void {
    this.channelFilter.set([]);
    this.overdueOnly.set(false);
  }

  channelLabel(ch: Channel): string {
    return CHANNEL_LABELS[ch];
  }

  onDrop(event: CdkDragDrop<string>): void {
    this.activeColumn.set(null);
    const targetCol = event.container.data;
    const prevCol = event.previousContainer.data;
    const dragged = event.item.data as Lead;
    const visible = [...this.visibleLeads()];
    if (prevCol === targetCol) {
      const colLeads = this.leadsIn(targetCol);
      moveItemInArray(colLeads, event.previousIndex, event.currentIndex);
      const reordered = [
        ...visible.filter((l) => l.column !== targetCol),
        ...colLeads,
      ];
      this.leads.set(this.mergeVisible(this.leads(), reordered));
    } else {
      const prev = this.leadsIn(prevCol);
      const next = this.leadsIn(targetCol);
      transferArrayItem(prev, next, event.previousIndex, event.currentIndex);
      const updated = next.map((l) =>
        l.id === dragged.id ? { ...l, column: targetCol } : l
      );
      const reordered = [
        ...visible.filter((l) => l.column !== prevCol && l.column !== targetCol),
        ...prev,
        ...updated,
      ];
      this.leads.set(this.mergeVisible(this.leads(), reordered));
    }
  }

  private mergeVisible(all: Lead[], visible: Lead[]): Lead[] {
    const visibleIds = new Set(visible.map((l) => l.id));
    const queue = [...visible];
    return all.map((l) => (visibleIds.has(l.id) ? queue.shift()! : l));
  }

  sortStage(stageId: string, by: 'value' | 'due'): void {
    this.leads.update((all) => {
      const inStage = all
        .filter((l) => l.column === stageId)
        .sort((a, b) =>
          by === 'value' ? b.value - a.value : a.due.getTime() - b.due.getTime()
        );
      return [...all.filter((l) => l.column !== stageId), ...inStage];
    });
  }

  openNew(col = STAGES[0].id): void {
    this.editingId.set(null);
    this.draftName.set('');
    this.draftDesc.set('');
    this.draftValue.set('50000');
    this.draftCol.set(col);
    this.dialogOpen.set(true);
  }

  openEdit(lead: Lead): void {
    this.editingId.set(lead.id);
    this.draftName.set(lead.name);
    this.draftDesc.set(lead.description);
    this.draftValue.set(String(lead.value));
    this.draftCol.set(lead.column);
    this.dialogOpen.set(true);
  }

  saveDraft(): void {
    const name = this.draftName().trim();
    if (!name) return;
    const val = Math.max(0, Number(this.draftValue()) || 0);
    const id = this.editingId();
    if (id) {
      this.leads.update((all) =>
        all.map((l) =>
          l.id === id ? { ...l, name, description: this.draftDesc().trim(), value: val } : l
        )
      );
    } else {
      this.leads.update((all) => [
        ...all,
        {
          id: 'l' + Date.now(),
          name,
          description: this.draftDesc().trim() || 'New opportunity',
          column: this.draftCol(),
          value: val,
          channel: 'email',
          owner: CURRENT_USER,
          due: addDays(new Date(), 7),
        },
      ]);
    }
    this.dialogOpen.set(false);
  }

  duplicateLead(id: string): void {
    this.leads.update((all) => {
      const idx = all.findIndex((l) => l.id === id);
      if (idx === -1) return all;
      const copy: Lead = { ...all[idx], id: 'l' + Date.now(), name: `${all[idx].name} (copy)` };
      return [...all.slice(0, idx + 1), copy, ...all.slice(idx + 1)];
    });
  }

  deleteLead(id: string): void {
    this.leads.update((all) => all.filter((l) => l.id !== id));
  }

  isOverdue(lead: Lead): boolean {
    return lead.column !== 'closed' && lead.due.getTime() < new Date().setHours(0, 0, 0, 0);
  }

  formatCurrency(val: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  }

  formatDue(d: Date): string {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  ownerName(id: string): string {
    return OWNERS.find((o) => o.id === id)?.name ?? OWNERS[0].name;
  }

  ownerAvatar(id: string): string {
    return OWNERS.find((o) => o.id === id)?.avatar ?? OWNERS[0].avatar;
  }

  ownerInitials(id: string): string {
    const name = this.ownerName(id);
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2);
  }

  stageName(id: string): string {
    return STAGES.find((s) => s.id === id)?.name ?? id;
  }

  stageDot(id: string): string {
    return STAGES.find((s) => s.id === id)?.dot ?? 'bg-muted-foreground';
  }
}
