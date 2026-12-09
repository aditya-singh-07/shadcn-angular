import { Component, Directive, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';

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
  host: {
    class: 'block w-full',
  },
})
export class TableComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('w-full caption-bottom text-sm', this.class())
  );
}

@Directive({
  selector: 'thead[uiTableHeader], [uiTableHeader]',
  standalone: true,
  host: {
    'data-slot': 'table-header',
    '[class]': 'computedClass()',
  },
})
export class TableHeaderDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('[&_tr]:border-b', this.class())
  );
}

@Directive({
  selector: 'tbody[uiTableBody], [uiTableBody]',
  standalone: true,
  host: {
    'data-slot': 'table-body',
    '[class]': 'computedClass()',
  },
})
export class TableBodyDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('[&_tr:last-child]:border-0', this.class())
  );
}

@Directive({
  selector: 'tfoot[uiTableFooter], [uiTableFooter]',
  standalone: true,
  host: {
    'data-slot': 'table-footer',
    '[class]': 'computedClass()',
  },
})
export class TableFooterDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('border-t bg-muted/50 font-medium [&>tr]:last:border-b-0', this.class())
  );
}

@Directive({
  selector: 'tr[uiTableRow], [uiTableRow]',
  standalone: true,
  host: {
    'data-slot': 'table-row',
    '[class]': 'computedClass()',
  },
})
export class TableRowDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted',
      this.class()
    )
  );
}

@Directive({
  selector: 'th[uiTableHead], [uiTableHead]',
  standalone: true,
  host: {
    'data-slot': 'table-head',
    '[class]': 'computedClass()',
  },
})
export class TableHeadDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0',
      this.class()
    )
  );
}

@Directive({
  selector: 'td[uiTableCell], [uiTableCell]',
  standalone: true,
  host: {
    'data-slot': 'table-cell',
    '[class]': 'computedClass()',
  },
})
export class TableCellDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn(
      'p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0',
      this.class()
    )
  );
}

@Directive({
  selector: 'caption[uiTableCaption], [uiTableCaption]',
  standalone: true,
  host: {
    'data-slot': 'table-caption',
    '[class]': 'computedClass()',
  },
})
export class TableCaptionDirective {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() =>
    cn('mt-4 text-sm text-muted-foreground', this.class())
  );
}
