import { Component, computed, signal } from '@angular/core';
import {
  CdkDragDrop,
  DragDropModule,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';
import {
  BadgeDirective,
  BreadcrumbDirective,
  BreadcrumbItemDirective,
  BreadcrumbLinkDirective,
  BreadcrumbListDirective,
  BreadcrumbPageDirective,
  BreadcrumbSeparatorComponent,
  ButtonDirective,
  DialogComponent,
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
  { id: 'prospecting', name: 'Prospecting', dot: 'bg-slate-400' },
  { id: 'qualified', name: 'Qualified', dot: 'bg-blue-500' },
  { id: 'proposal', name: 'Proposal', dot: 'bg-amber-500' },
  { id: 'closed', name: 'Closed Won', dot: 'bg-emerald-500' },
];

const OWNERS = [
  { id: 'aditya', name: 'Aditya D.', initials: 'AD' },
  { id: 'maya', name: 'Maya K.', initials: 'MK' },
  { id: 'noah', name: 'Noah R.', initials: 'NR' },
];

const INITIAL_LEADS: Lead[] = [
  {
    id: 'l1',
    name: 'Acme Enterprise',
    description: 'Annual design system license',
    column: 'prospecting',
    value: 85000,
    channel: 'email',
    owner: 'aditya',
    due: new Date(Date.now() + 3 * 86400000),
  },
  {
    id: 'l2',
    name: 'Globex Corp',
    description: 'Multi-team Angular migration',
    column: 'qualified',
    value: 140000,
    channel: 'call',
    owner: 'maya',
    due: new Date(Date.now() - 2 * 86400000),
  },
  {
    id: 'l3',
    name: 'Initech Cloud',
    description: 'Custom component library',
    column: 'proposal',
    value: 62000,
    channel: 'document',
    owner: 'aditya',
    due: new Date(Date.now() + 5 * 86400000),
  },
  {
    id: 'l4',
    name: 'Stark Industries',
    description: 'Global UI platform rollout',
    column: 'closed',
    value: 210000,
    channel: 'payment',
    owner: 'noah',
    due: new Date(Date.now() + 1 * 86400000),
  },
];

@Component({
  selector: 'app-kanban-demo',
  standalone: true,
  imports: [
    DragDropModule,
    BadgeDirective,
    BreadcrumbDirective,
    BreadcrumbItemDirective,
    BreadcrumbLinkDirective,
    BreadcrumbListDirective,
    BreadcrumbPageDirective,
    BreadcrumbSeparatorComponent,
    ButtonDirective,
    DialogComponent,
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
      <header class="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <div class="min-w-0 flex-1">
          <nav uiBreadcrumb>
            <ol uiBreadcrumbList class="text-xs">
              <li uiBreadcrumbItem><a uiBreadcrumbLink href="#" (click)="$event.preventDefault()">Leads</a></li>
              <li uiBreadcrumbSeparator></li>
              <li uiBreadcrumbItem><span uiBreadcrumbPage>Pipeline</span></li>
            </ol>
          </nav>
          <div class="mt-0.5 flex flex-wrap items-baseline gap-x-3">
            <h3 class="text-base font-semibold">Pipeline</h3>
            <p class="text-xs text-muted-foreground tabular-nums">
              {{ visibleLeads().length }} lead{{ visibleLeads().length === 1 ? '' : 's' }} · {{ closedCount() }} closed
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <ui-toggle-group [(value)]="view" variant="outline" size="sm">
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
            <button uiDropdownMenuTrigger uiButton size="sm" variant="outline">
              Filter
              @if (overdueOnly()) {
                <span uiBadge variant="secondary" class="h-4 min-w-4 px-1">1</span>
              }
            </button>
            <ui-dropdown-menu-label>Filters</ui-dropdown-menu-label>
            <button uiDropdownMenuItem (click)="overdueOnly.set(!overdueOnly())">
              {{ overdueOnly() ? '✓ ' : '' }}Overdue only
            </button>
            <ui-dropdown-menu-separator />
            <button uiDropdownMenuItem (click)="overdueOnly.set(false); scope.set('all')">
              Clear filters
            </button>
          </ui-dropdown-menu>

          <button uiButton size="sm" (click)="openNew()">+ Add lead</button>
        </div>
      </header>

      @if (view() === 'board') {
        <div class="overflow-x-auto p-3" cdkDropListGroup>
          <div class="grid min-w-max auto-cols-[16.5rem] grid-flow-col gap-3">
            @for (stage of stages; track stage.id) {
              @let stageLeads = leadsIn(stage.id);
              <div uiKanbanBoard class="bg-muted/50 rounded-xl border-0 shadow-none">
                <div uiKanbanHeader class="px-3 pt-3 pb-1 text-sm font-medium">
                  <div class="flex items-center gap-2">
                    <span [class]="'size-2 shrink-0 rounded-full ' + stage.dot"></span>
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
                      >⋯</button>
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
                  (cdkDropListDropped)="onDrop($event)"
                  class="min-h-36 gap-2 p-2"
                >
                  @for (lead of stageLeads; track lead.id) {
                    <div
                      uiKanbanCard
                      cdkDrag
                      [cdkDragData]="lead"
                      class="rounded-xl shadow-none space-y-2"
                    >
                      <div class="flex items-start justify-between gap-2">
                        <div class="min-w-0">
                          <p class="truncate text-sm font-medium leading-tight">{{ lead.name }}</p>
                          <p class="mt-0.5 truncate text-xs text-muted-foreground">{{ lead.description }}</p>
                        </div>
                        <ui-dropdown-menu>
                          <button
                            uiDropdownMenuTrigger
                            uiButton
                            variant="ghost"
                            size="icon-xs"
                            class="-my-1 -mr-1 text-muted-foreground"
                            (mousedown)="$event.stopPropagation()"
                            [attr.aria-label]="'Actions for ' + lead.name"
                          >⋯</button>
                          <button uiDropdownMenuItem (click)="openEdit(lead)">Edit</button>
                          <button uiDropdownMenuItem (click)="duplicateLead(lead.id)">Duplicate</button>
                          <ui-dropdown-menu-separator />
                          <button uiDropdownMenuItem variant="destructive" (click)="deleteLead(lead.id)">Delete</button>
                        </ui-dropdown-menu>
                      </div>

                      <div class="text-sm font-medium tabular-nums">{{ formatCurrency(lead.value) }}</div>

                      <div class="flex items-center justify-between gap-2 text-xs">
                        <span class="flex items-center gap-1.5 text-muted-foreground">
                          <span class="inline-flex size-5 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-foreground">
                            {{ ownerInitials(lead.owner) }}
                          </span>
                          <span class="truncate">{{ ownerName(lead.owner) }}</span>
                        </span>
                        <span [class]="'inline-flex items-center gap-1 ' + (isOverdue(lead) ? 'text-destructive font-medium' : 'text-muted-foreground')">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>
                          {{ formatDue(lead.due) }}
                        </span>
                      </div>
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        </div>
      } @else {
        <ui-table>
          <thead uiTableHeader>
            <tr uiTableRow>
              <th uiTableHead>Lead</th>
              <th uiTableHead>Stage</th>
              <th uiTableHead>Value</th>
              <th uiTableHead>Owner</th>
              <th uiTableHead>Due</th>
            </tr>
          </thead>
          <tbody uiTableBody>
            @for (lead of visibleLeads(); track lead.id) {
              <tr uiTableRow>
                <td uiTableCell class="font-medium">{{ lead.name }}</td>
                <td uiTableCell>
                  <span class="inline-flex items-center gap-1.5">
                    <span [class]="'size-2 rounded-full ' + stageDot(lead.column)"></span>
                    <span>{{ stageName(lead.column) }}</span>
                  </span>
                </td>
                <td uiTableCell class="tabular-nums">{{ formatCurrency(lead.value) }}</td>
                <td uiTableCell>{{ ownerName(lead.owner) }}</td>
                <td uiTableCell [class]="isOverdue(lead) ? 'text-destructive' : 'text-muted-foreground'">
                  {{ formatDue(lead.due) }}
                </td>
              </tr>
            }
          </tbody>
        </ui-table>
      }

      <ui-dialog [(open)]="dialogOpen">
        <ui-dialog-header>
          <ui-dialog-title>{{ editingId() ? 'Edit Lead' : 'New Lead' }}</ui-dialog-title>
        </ui-dialog-header>
        <div class="space-y-3">
          <input uiInput [value]="draftName()" (input)="draftName.set($any($event.target).value)" placeholder="Company / lead name" />
          <textarea uiTextarea [value]="draftDesc()" (input)="draftDesc.set($any($event.target).value)" placeholder="Deal description"></textarea>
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
  readonly leads = signal<Lead[]>(INITIAL_LEADS);
  readonly view = signal<'board' | 'list'>('board');
  readonly scope = signal<string | null>('all');
  readonly overdueOnly = signal(false);

  readonly dialogOpen = signal(false);
  readonly editingId = signal<string | null>(null);
  readonly draftName = signal('');
  readonly draftDesc = signal('');
  readonly draftValue = signal('50000');
  readonly draftCol = signal('prospecting');

  readonly scopeOptions = [
    { value: 'all', label: 'All leads' },
    { value: 'mine', label: 'My leads' },
    { value: 'large', label: 'Over $100k' },
  ];

  readonly visibleLeads = computed(() =>
    this.leads().filter((l) => {
      if (this.scope() === 'mine' && l.owner !== 'aditya') return false;
      if (this.scope() === 'large' && l.value < 100000) return false;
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

  onDrop(event: CdkDragDrop<string>): void {
    const targetCol = event.container.data;
    const prevCol = event.previousContainer.data;
    const dragged = event.item.data as Lead;
    if (prevCol === targetCol) {
      const colLeads = this.leadsIn(targetCol);
      moveItemInArray(colLeads, event.previousIndex, event.currentIndex);
      const others = this.leads().filter((l) => l.column !== targetCol);
      this.leads.set([...others, ...colLeads]);
    } else {
      const prev = this.leadsIn(prevCol);
      const next = this.leadsIn(targetCol);
      transferArrayItem(prev, next, event.previousIndex, event.currentIndex);
      const updated = next.map((l) =>
        l.id === dragged.id ? { ...l, column: targetCol } : l
      );
      const others = this.leads().filter(
        (l) => l.column !== prevCol && l.column !== targetCol
      );
      this.leads.set([...others, ...prev, ...updated]);
    }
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

  openNew(col = 'prospecting'): void {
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
          owner: 'aditya',
          due: new Date(Date.now() + 7 * 86400000),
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

  ownerInitials(id: string): string {
    return OWNERS.find((o) => o.id === id)?.initials ?? OWNERS[0].initials;
  }

  stageName(id: string): string {
    return STAGES.find((s) => s.id === id)?.name ?? id;
  }

  stageDot(id: string): string {
    return STAGES.find((s) => s.id === id)?.dot ?? 'bg-muted-foreground';
  }
}
