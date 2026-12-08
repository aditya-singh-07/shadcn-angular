import { Component, computed, input } from '@angular/core';
import { cn } from '@lib/utils';

@Component({
  selector: 'ui-table',
  standalone: true,
  template: `
    <div data-slot="table-container" class="relative w-full overflow-x-auto">
      <table data-slot="table" [class]="computedClass()">
        <ng-content />
      </table>
    </div>
  `,
})
export class UiTable {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('w-full caption-bottom text-sm', this.class()),
  );
}

@Component({
  selector: 'thead[uiTableHeader]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"table-header"',
    '[class]': 'computedClass()',
  },
})
export class UiTableHeader {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('[&_tr]:border-b', this.class()));
}

@Component({
  selector: 'tbody[uiTableBody]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"table-body"',
    '[class]': 'computedClass()',
  },
})
export class UiTableBody {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('[&_tr:last-child]:border-0', this.class()));
}

@Component({
  selector: 'tfoot[uiTableFooter]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"table-footer"',
    '[class]': 'computedClass()',
  },
})
export class UiTableFooter {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('border-t bg-muted/50 font-medium [&>tr]:last:border-b-0', this.class()),
  );
}

@Component({
  selector: 'tr[uiTableRow]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"table-row"',
    '[class]': 'computedClass()',
  },
})
export class UiTableRow {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted', this.class()),
  );
}

@Component({
  selector: 'th[uiTableHead]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"table-head"',
    '[class]': 'computedClass()',
  },
})
export class UiTableHead {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0',
      this.class(),
    ),
  );
}

@Component({
  selector: 'td[uiTableCell]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"table-cell"',
    '[class]': 'computedClass()',
  },
})
export class UiTableCell {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0', this.class()),
  );
}

@Component({
  selector: 'caption[uiTableCaption]',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[attr.data-slot]': '"table-caption"',
    '[class]': 'computedClass()',
  },
})
export class UiTableCaption {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('mt-4 text-sm text-muted-foreground', this.class()),
  );
}
