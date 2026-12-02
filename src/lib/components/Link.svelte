<script lang="ts">
  import { resolve } from '$app/paths';
  import type { Path } from '$app/types';
  import type { Snippet } from 'svelte';

  const {
    href,
    title,
    class: className = '',
    border = true,
    smallPadding = false,
    disablePadding = false,
    children
  }: {
    href: Path;
    title: string;
    class?: string;
    border?: boolean;
    smallPadding?: boolean;
    disablePadding?: boolean;
    children: Snippet<[]>;
  } = $props();
</script>

<!-- prettier-ignore -->
<a
  class="flex w-fit cursor-pointer justify-center items-center gap-2 rounded-lg {border ? 'border-2 border-zinc-300 dark:border-zinc-700' : 'border-0'} bg-zinc-200 dark:bg-zinc-800 {disablePadding ? '' : smallPadding ? 'p-1 px-4' : 'p-2 px-4'} transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-600 disabled:cursor-not-allowed disabled:opacity-50 {className}"
  href={resolve(href)}
  {title}
>
  {@render children?.()}
</a>
