import {
  Component,
  Directive,
  InjectionToken,
  computed,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { cn } from '@/lib/utils';

interface PromptCtx {
  value: () => string;
  setValue: (v: string) => void;
  submit: () => void;
}

export const PROMPT_CTX = new InjectionToken<PromptCtx>('PROMPT_CTX');

/**
 * AI prompt composer. `[(value)]` + `(submitText)` output. Compose inner parts
 * (`ui-prompt-input-textarea`, header/footer/tools/button/submit) as needed.
 */
@Component({
  selector: 'ui-prompt-input-root',
  standalone: true,
  template: `<form data-slot="prompt-input" [class]="computedClass()" (submit)="onSubmit($event)"><ng-content /></form>`,
  providers: [
    {
      provide: PROMPT_CTX,
      useFactory: (self: PromptInputRootComponent): PromptCtx => ({
        value: () => self.value(),
        setValue: (v: string) => self.value.set(v),
        submit: () => self.emitSubmit(),
      }),
      deps: [PromptInputRootComponent],
    },
  ],
  host: { class: 'block w-full' },
})
export class PromptInputRootComponent {
  readonly value = model<string>('');
  readonly class = input<string>('');
  readonly submitText = output<string>();

  protected readonly computedClass = computed(() =>
    cn(
      'flex w-full flex-col overflow-hidden rounded-xl border border-input bg-card text-card-foreground shadow-xs focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50',
      this.class(),
    ),
  );

  protected onSubmit(e: Event): void {
    e.preventDefault();
    this.emitSubmit();
  }

  emitSubmit(): void {
    const text = this.value().trim();
    if (!text) return;
    this.submitText.emit(text);
    this.value.set('');
  }
}

/** Backward-compatible simple usage: `<ui-prompt-input [(value)] (submit)>`. */
@Component({
  selector: 'ui-prompt-input',
  standalone: true,
  template: `
    <div data-slot="prompt-input" [class]="computedClass()">
      <textarea rows="2" [value]="value()" [placeholder]="placeholder()"
        (input)="value.set($any($event.target).value)" (keydown.enter)="onEnter($event)"
        class="w-full resize-none bg-transparent px-3 pt-3 pb-1.5 text-sm outline-none placeholder:text-muted-foreground"></textarea>
      <div class="flex items-center justify-between px-3 pb-2.5 pt-1">
        <div class="flex items-center gap-1.5 text-xs text-muted-foreground">
          <ng-content select="[slot=hint]" />
        </div>
        <button type="button" (click)="emit()" [disabled]="!value().trim()" aria-label="Send message"
          class="inline-flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:bg-primary/90 disabled:opacity-40 cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
        </button>
      </div>
    </div>
  `,
  host: { class: 'block w-full' },
})
export class PromptInputComponent {
  readonly value = model<string>('');
  readonly placeholder = input<string>('Ask anything...');
  readonly class = input<string>('');
  readonly submit = output<string>();
  protected readonly computedClass = computed(() =>
    cn('flex w-full flex-col overflow-hidden rounded-xl border border-input bg-card text-card-foreground shadow-xs focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50', this.class()),
  );
  onEnter(e: Event): void {
    const ke = e as KeyboardEvent;
    if (!ke.shiftKey) {
      ke.preventDefault();
      this.emit();
    }
  }
  emit(): void {
    const t = this.value().trim();
    if (!t) return;
    this.submit.emit(t);
    this.value.set('');
  }
}

@Directive({ selector: 'ui-prompt-input-body, [uiPromptInputBody]', standalone: true, host: { 'data-slot': 'prompt-input-body', class: 'flex flex-col' } })
export class PromptInputBodyDirective {}

@Component({
  selector: 'ui-prompt-input-textarea, textarea[uiPromptInputTextarea]',
  standalone: true,
  template: `<textarea
    data-slot="prompt-input-textarea"
    [value]="ctx?.value() ?? ''"
    [placeholder]="placeholder()"
    (input)="onInput($event)"
    (keydown)="onKeydown($event)"
    class="w-full resize-none bg-transparent px-3 pt-3 pb-2 text-sm outline-none placeholder:text-muted-foreground"
    [attr.rows]="rows()"
  ></textarea>`,
  host: { class: 'contents' },
})
export class PromptInputTextareaComponent {
  protected readonly ctx = inject(PROMPT_CTX, { optional: true });
  readonly placeholder = input<string>('Ask anything...');
  readonly rows = input<number>(2);

  protected onInput(e: Event): void {
    this.ctx?.setValue((e.target as HTMLTextAreaElement).value);
  }
  protected onKeydown(e: KeyboardEvent): void {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this.ctx?.submit();
    }
  }
}

@Component({ selector: 'ui-prompt-input-header, [uiPromptInputHeader]', standalone: true, template: `<div data-slot="prompt-input-header" [class]="computedClass()"><ng-content /></div>`, host: { class: 'contents' } })
export class PromptInputHeaderComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('flex items-center gap-2 px-3 pt-2', this.class()));
}

@Component({ selector: 'ui-prompt-input-footer, [uiPromptInputFooter]', standalone: true, template: `<div data-slot="prompt-input-footer" [class]="computedClass()"><ng-content /></div>`, host: { class: 'contents' } })
export class PromptInputFooterComponent {
  readonly class = input<string>('');
  protected readonly computedClass = computed(() => cn('flex items-center justify-between border-t px-3 py-2', this.class()));
}

@Directive({ selector: 'ui-prompt-input-tools, [uiPromptInputTools]', standalone: true, host: { 'data-slot': 'prompt-input-tools', class: 'flex items-center gap-1.5' } })
export class PromptInputToolsDirective {}

@Component({
  selector: 'button[uiPromptInputSubmit], ui-prompt-input-submit',
  standalone: true,
  template: `<ng-content><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-3.5"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg></ng-content>`,
  host: {
    'data-slot': 'prompt-input-submit',
    type: 'submit',
    'aria-label': 'Send message',
    class: 'inline-flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-opacity hover:bg-primary/90 disabled:opacity-40 cursor-pointer',
  },
})
export class PromptInputSubmitComponent {}

@Directive({ selector: 'button[uiPromptInputButton], [uiPromptInputButton]', standalone: true, host: { 'data-slot': 'prompt-input-button', type: 'button', class: 'inline-flex h-7 items-center justify-center gap-1.5 rounded-md px-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer' } })
export class PromptInputButtonDirective {}
