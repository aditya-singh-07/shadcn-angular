import { Component, computed, input } from '@angular/core';
import { cn } from '@/lib/utils';
import { buttonVariants, type ButtonVariants } from './button';

export type SocialProvider =
  | 'google'
  | 'apple'
  | 'github'
  | 'microsoft'
  | 'x'
  | 'facebook'
  | 'discord'
  | 'linkedin'
  | 'gitlab'
  | 'slack'
  | 'figma'
  | 'spotify';

const PROVIDER_NAMES: Record<SocialProvider, string> = {
  google: 'Google',
  apple: 'Apple',
  github: 'GitHub',
  microsoft: 'Microsoft',
  x: 'X',
  facebook: 'Facebook',
  discord: 'Discord',
  linkedin: 'LinkedIn',
  gitlab: 'GitLab',
  slack: 'Slack',
  figma: 'Figma',
  spotify: 'Spotify',
};

const PROVIDER_BRAND: Partial<Record<SocialProvider, string>> = {
  google:
    'border border-[#747775] bg-white text-[#1f1f1f] hover:bg-[#f2f2f2] dark:border-[#8e918f] dark:bg-[#131314] dark:text-[#e3e3e3] dark:hover:bg-[#1f1f20]',
  apple: 'bg-black text-white hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90',
  github: 'bg-[#24292f] text-white hover:bg-[#24292f]/90 dark:bg-white dark:text-[#24292f] dark:hover:bg-white/90',
  microsoft: 'bg-[#2f2f2f] text-white hover:bg-[#2f2f2f]/90 dark:bg-white dark:text-[#2f2f2f] dark:hover:bg-white/90',
  x: 'bg-black text-white hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90',
  facebook: 'bg-[#1877F2] text-white hover:bg-[#1877F2]/90',
  discord: 'bg-[#5865F2] text-white hover:bg-[#5865F2]/90',
  linkedin: 'bg-[#0A66C2] text-white hover:bg-[#0A66C2]/90',
  gitlab: 'bg-[#FC6D26] text-white hover:bg-[#FC6D26]/90',
  slack: 'bg-[#4A154B] text-white hover:bg-[#4A154B]/90',
  figma: 'bg-black text-white hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90',
  spotify: 'bg-[#1DB954] text-black hover:bg-[#1DB954]/90',
};

export const socialProviders: Record<SocialProvider, string> = PROVIDER_NAMES;

/** Single provider logo (importable on its own). */
@Component({
  selector: 'ui-social-icon',
  standalone: true,
  template: `
    <svg viewBox="0 0 24 24" fill="currentColor" [attr.data-provider]="provider()" data-slot="social-icon" aria-hidden="true" class="size-4 shrink-0">
      @switch (provider()) {
        @case ('google') {
          <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.57 5.57 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z" />
          <path fill="#FBBC05" d="M5.27 14.29a7.19 7.19 0 0 1 0-4.58V6.62H1.29a12.04 12.04 0 0 0 0 10.76l3.98-3.09Z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z" />
        }
        @case ('apple') { <path [attr.d]="applePath" /> }
        @case ('github') { <path [attr.d]="githubPath" /> }
        @case ('microsoft') {
          <path fill="#F25022" d="M2 2h9.5v9.5H2z" />
          <path fill="#7FBA00" d="M12.5 2H22v9.5h-9.5z" />
          <path fill="#00A4EF" d="M2 12.5h9.5V22H2z" />
          <path fill="#FFB900" d="M12.5 12.5H22V22h-9.5z" />
        }
        @case ('x') { <path [attr.d]="xPath" /> }
        @case ('facebook') { <path [attr.d]="facebookPath" /> }
        @case ('discord') { <path [attr.d]="discordPath" /> }
        @case ('linkedin') { <path [attr.d]="linkedinPath" /> }
        @case ('gitlab') { <path [attr.d]="gitlabPath" /> }
        @case ('slack') {
          <path fill="#E01E5A" d="M6.53 14.51a1.97 1.97 0 1 1-1.97-1.96h1.97v1.96Zm.99 0a1.97 1.97 0 0 1 3.94 0v4.93a1.97 1.97 0 0 1-3.94 0v-4.93Z" />
          <path fill="#36C5F0" d="M9.49 6.53a1.97 1.97 0 1 1 1.96-1.97v1.97H9.49Zm0 .99a1.97 1.97 0 0 1 0 3.94H4.56a1.97 1.97 0 0 1 0-3.94h4.93Z" />
          <path fill="#2EB67D" d="M17.47 9.49a1.97 1.97 0 1 1 1.97 1.96h-1.97V9.49Zm-.99 0a1.97 1.97 0 0 1-3.94 0V4.56a1.97 1.97 0 0 1 3.94 0v4.93Z" />
          <path fill="#ECB22E" d="M14.51 17.47a1.97 1.97 0 1 1-1.96 1.97v-1.97h1.96Zm0-.99a1.97 1.97 0 0 1 0-3.94h4.93a1.97 1.97 0 0 1 0 3.94h-4.93Z" />
        }
        @case ('figma') {
          <path fill="#F24E1E" d="M8.67 2H12v6.67H8.67a3.33 3.33 0 0 1 0-6.67Z" />
          <path fill="#FF7262" d="M12 2h3.33a3.33 3.33 0 0 1 0 6.67H12V2Z" />
          <path fill="#A259FF" d="M8.67 8.67H12v6.66H8.67a3.33 3.33 0 0 1 0-6.66Z" />
          <circle fill="#1ABCFE" cx="15.33" cy="12" r="3.33" />
          <path fill="#0ACF83" d="M8.67 15.33H12v3.34a3.33 3.33 0 1 1-3.33-3.34Z" />
        }
        @case ('spotify') { <path [attr.d]="spotifyPath" /> }
      }
    </svg>
  `,
  host: { class: 'contents' },
})
export class SocialIconComponent {
  readonly provider = input<SocialProvider>('google');
  protected readonly applePath = 'M11.6734 7.22198C10.7974 7.22198 9.44138 6.22598 8.01338 6.26198C6.12938 6.28598 4.40138 7.35397 3.42938 9.04597C1.47338 12.442 2.92538 17.458 4.83338 20.218C5.76938 21.562 6.87338 23.074 8.33738 23.026C9.74138 22.966 10.2694 22.114 11.9734 22.114C13.6654 22.114 14.1454 23.026 15.6334 22.99C17.1454 22.966 18.1054 21.622 19.0294 20.266C20.0974 18.706 20.5414 17.194 20.5654 17.11C20.5294 17.098 17.6254 15.982 17.5894 12.622C17.5654 9.81397 19.8814 8.46998 19.9894 8.40998C18.6694 6.47798 16.6414 6.26198 15.9334 6.21398C14.0854 6.06998 12.5374 7.22198 11.6734 7.22198ZM14.7934 4.38998C15.5734 3.45398 16.0894 2.14598 15.9454 0.849976C14.8294 0.897976 13.4854 1.59398 12.6814 2.52998C11.9614 3.35798 11.3374 4.68998 11.5054 5.96198C12.7414 6.05798 14.0134 5.32598 14.7934 4.38998Z';
  protected readonly githubPath = 'M12.001 2C6.47598 2 2.00098 6.475 2.00098 12C2.00098 16.425 4.86348 20.1625 8.83848 21.4875C9.33848 21.575 9.52598 21.275 9.52598 21.0125C9.52598 20.775 9.51348 19.9875 9.51348 19.15C7.00098 19.6125 6.35098 18.5375 6.15098 17.975C6.03848 17.6875 5.55098 16.8 5.12598 16.5625C4.77598 16.375 4.27598 15.9125 5.11348 15.9C5.90098 15.8875 6.46348 16.625 6.65098 16.925C7.55098 18.4375 8.98848 18.0125 9.56348 17.75C9.65098 17.1 9.91348 16.6625 10.201 16.4125C7.97598 16.1625 5.65098 15.3 5.65098 11.475C5.65098 10.3875 6.03848 9.4875 6.67598 8.7875C6.57598 8.5375 6.22598 7.5125 6.77598 6.1375C6.77598 6.1375 7.61348 5.875 9.52598 7.1625C10.326 6.9375 11.176 6.825 12.026 6.825C12.876 6.825 13.726 6.9375 14.526 7.1625C16.4385 5.8625 17.276 6.1375 17.276 6.1375C17.826 7.5125 17.476 8.5375 17.376 8.7875C18.0135 9.4875 18.401 10.375 18.401 11.475C18.401 15.3125 16.0635 16.1625 13.8385 16.4125C14.201 16.725 14.5135 17.325 14.5135 18.2625C14.5135 19.6 14.501 20.675 14.501 21.0125C14.501 21.275 14.6885 21.5875 15.1885 21.4875C19.259 20.1133 21.9999 16.2963 22.001 12C22.001 6.475 17.526 2 12.001 2Z';
  protected readonly xPath = 'M17.6874 3.0625L12.6907 8.77425L8.37045 3.0625H2.11328L9.58961 12.8387L2.50378 20.9375H5.53795L11.0068 14.6886L15.7863 20.9375H21.8885L14.095 10.6342L20.7198 3.0625H17.6874ZM16.6232 19.1225L5.65436 4.78217H7.45745L18.3034 19.1225H16.6232Z';
  protected readonly facebookPath = 'M12.001 2C6.47813 2 2.00098 6.47715 2.00098 12C2.00098 16.9913 5.65783 21.1283 10.4385 21.8785V14.8906H7.89941V12H10.4385V9.79688C10.4385 7.29063 11.9314 5.90625 14.2156 5.90625C15.3097 5.90625 16.4541 6.10156 16.4541 6.10156V8.5625H15.1931C13.9509 8.5625 13.5635 9.33334 13.5635 10.1242V12H16.3369L15.8936 14.8906H13.5635V21.8785C18.3441 21.1283 22.001 16.9913 22.001 12C22.001 6.47715 17.5238 2 12.001 2Z';
  protected readonly discordPath = 'M19.3034 5.33716C17.9344 4.71103 16.4805 4.2547 14.9629 4C14.7719 4.32899 14.5596 4.77471 14.411 5.12492C12.7969 4.89144 11.1944 4.89144 9.60255 5.12492C9.45397 4.77471 9.2311 4.32899 9.05068 4C7.52251 4.2547 6.06861 4.71103 4.70915 5.33716C1.96053 9.39111 1.21766 13.3495 1.5891 17.2549C3.41443 18.5815 5.17612 19.388 6.90701 19.9187C7.33151 19.3456 7.71356 18.73 8.04255 18.0827C7.41641 17.8492 6.82211 17.5627 6.24904 17.2231C6.39762 17.117 6.5462 17.0003 6.68416 16.8835C10.1438 18.4648 13.8911 18.4648 17.3082 16.8835C17.4568 17.0003 17.5948 17.117 17.7434 17.2231C17.1703 17.5627 16.576 17.8492 15.9499 18.0827C16.2789 18.73 16.6609 19.3456 17.0854 19.9187C18.8152 19.388 20.5875 18.5815 22.4033 17.2549C22.8596 12.7341 21.6806 8.80747 19.3034 5.33716ZM8.5201 14.8459C7.48007 14.8459 6.63107 13.9014 6.63107 12.7447C6.63107 11.5879 7.45884 10.6434 8.5201 10.6434C9.57071 10.6434 10.4303 11.5879 10.4091 12.7447C10.4091 13.9014 9.57071 14.8459 8.5201 14.8459ZM15.4936 14.8459C14.4535 14.8459 13.6034 13.9014 13.6034 12.7447C13.6034 11.5879 14.4323 10.6434 15.4936 10.6434C16.5442 10.6434 17.4038 11.5879 17.3825 12.7447C17.3825 13.9014 16.5548 14.8459 15.4936 14.8459Z';
  protected readonly linkedinPath = 'M18.3362 18.339H15.6707V14.1622C15.6707 13.1662 15.6505 11.8845 14.2817 11.8845C12.892 11.8845 12.6797 12.9683 12.6797 14.0887V18.339H10.0142V9.75H12.5747V10.9207H12.6092C12.967 10.2457 13.837 9.53325 15.1367 9.53325C17.8375 9.53325 18.337 11.3108 18.337 13.6245V18.339H18.3362ZM7.00373 8.57475C6.14573 8.57475 5.45648 7.88025 5.45648 7.026C5.45648 6.1725 6.14648 5.47875 7.00373 5.47875C7.85873 5.47875 8.55173 6.1725 8.55173 7.026C8.55173 7.88025 7.85798 8.57475 7.00373 8.57475ZM8.34023 18.339H5.66723V9.75H8.34023V18.339ZM19.6697 3H4.32923C3.59498 3 3.00098 3.5805 3.00098 4.29675V19.7033C3.00098 20.4202 3.59498 21 4.32923 21H19.6675C20.401 21 21.001 20.4202 21.001 19.7033V4.29675C21.001 3.5805 20.401 3 19.6675 3H19.6697Z';
  protected readonly gitlabPath = 'M21.6634 9.98681L21.6354 9.91518L18.9164 2.8208C18.8612 2.68166 18.7634 2.56353 18.6371 2.48326C18.5098 2.40292 18.3607 2.36406 18.2104 2.37206C18.0601 2.38006 17.9159 2.43452 17.7979 2.52792C17.6809 2.62169 17.5966 2.75 17.5569 2.89453L15.7187 8.52037H8.28157L6.44336 2.89453C6.40366 2.75 6.31934 2.62169 6.20241 2.52792C6.08487 2.43389 5.94083 2.37903 5.79052 2.37102C5.64021 2.36301 5.49116 2.40226 5.36429 2.48326C5.2374 2.5632 5.13921 2.6814 5.08388 2.8208L2.36183 9.9245L2.33379 9.99512C1.94304 11.0182 1.895 12.1406 2.19691 13.1933C2.49882 14.2461 3.13436 15.1724 4.00794 15.8329L4.01832 15.8401L4.04221 15.8588L8.18917 18.9631L10.2393 20.5157L11.4856 21.4597C11.6319 21.5704 11.8104 21.6302 11.9939 21.6302C12.1774 21.6302 12.3559 21.5704 12.5023 21.4597L13.7486 20.5157L15.7997 18.9631L19.9706 15.8401L19.9819 15.8318C20.8585 15.1719 21.4966 14.2449 21.7999 13.1904C22.1033 12.1361 22.0553 11.0116 21.6634 9.98681Z';
  protected readonly spotifyPath = 'M12.001 2C6.50098 2 2.00098 6.5 2.00098 12C2.00098 17.5 6.50098 22 12.001 22C17.501 22 22.001 17.5 22.001 12C22.001 6.5 17.551 2 12.001 2ZM15.751 16.65C13.401 15.2 10.451 14.8992 6.95014 15.6992C6.60181 15.8008 6.30098 15.55 6.20098 15.25C6.10098 14.8992 6.35098 14.6 6.65098 14.5C10.451 13.6492 13.751 14 16.351 15.6C16.701 15.75 16.7501 16.1492 16.6018 16.45C16.4018 16.7492 16.0518 16.85 15.751 16.65ZM16.7501 13.95C14.051 12.3 9.95098 11.8 6.80098 12.8C6.40181 12.9 5.95098 12.7 5.85098 12.3C5.75098 11.9 5.95098 11.4492 6.35098 11.3492C10.001 10.25 14.501 10.8008 17.601 12.7C17.9018 12.8508 18.051 13.35 17.8018 13.7C17.551 14.05 17.101 14.2 16.7501 13.95ZM6.30098 9.75083C5.80098 9.9 5.30098 9.6 5.15098 9.15C5.00098 8.64917 5.30098 8.15 5.75098 7.99917C9.30098 6.94917 15.151 7.14917 18.8518 9.35C19.301 9.6 19.451 10.2 19.201 10.65C18.9518 11.0008 18.351 11.1492 17.9018 10.9C14.701 9 9.35098 8.8 6.30098 9.75083Z';
}

/** OAuth sign-in button. Defaults to "Continue with {Provider}". */
@Component({
  selector: 'button[uiSocialButton], ui-social-button',
  standalone: true,
  imports: [SocialIconComponent],
  template: `
    @if (loading()) {
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4 shrink-0 animate-spin" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
    } @else {
      <ui-social-icon [provider]="provider()" />
    }
    @if (!iconOnly()) {
      <ng-content>{{ label() }}</ng-content>
    }
  `,
  host: {
    'data-slot': 'social-button',
    '[attr.data-provider]': 'provider()',
    type: 'button',
    '[disabled]': 'disabled() || loading()',
    '[attr.aria-busy]': 'loading() ? "true" : null',
    '[attr.aria-label]': 'ariaLabel() ?? (iconOnly() ? label() : null)',
    '[class]': 'computedClass()',
  },
})
export class SocialButtonComponent {
  readonly provider = input<SocialProvider>('google');
  readonly variant = input<ButtonVariants['variant'] | 'brand'>('outline');
  readonly size = input<ButtonVariants['size']>('default');
  readonly loading = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly class = input<string>('');

  readonly explicitLabel = input<string | undefined>(undefined, { alias: 'label' });

  protected readonly iconOnly = computed(() => {
    const s = this.size();
    return typeof s === 'string' && s.startsWith('icon');
  });

  protected readonly label = computed(() =>
    this.explicitLabel() ?? `Continue with ${PROVIDER_NAMES[this.provider()]}`,
  );

  protected readonly computedClass = computed(() => {
    const isBrand = this.variant() === 'brand';
    return cn(
      buttonVariants({ variant: isBrand ? 'default' : (this.variant() as ButtonVariants['variant']), size: this.size() }),
      isBrand && PROVIDER_BRAND[this.provider()],
      this.class(),
    );
  });
}
