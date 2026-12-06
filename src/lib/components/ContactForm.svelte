<script lang="ts">
  import { CheckCircle2, Send } from "@lucide/svelte";
  import { createMutation } from "@tanstack/svelte-query";
  import { toast } from "svelte-sonner";
  import { dev } from "$app/environment";

  const BACKEND_URL = dev ? "http://localhost:8787" : "https://rifky-backend.rifqempul.workers.dev";

  interface Props {
    onSuccess?: () => void;
    class?: string;
  }

  let { onSuccess, class: className = "" }: Props = $props();

  let formElement: HTMLFormElement | null = $state(null);
  let success = $state(false);

  interface ContactData {
    name: string;
    email: string;
    message: string;
  }

  const contactMutation = createMutation(() => ({
    mutationFn: async (data: ContactData) => {
      const response = await fetch(`${BACKEND_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }
      return result;
    },
    onSuccess: () => {
      success = true;
      formElement?.reset();
      toast.success("Message sent", { description: "Thanks, I'll reply by email." });
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast.error("Message not sent", { description: error.message || "Please try again, or email me directly." });
    },
  }));

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    formElement = form;
    const formData = new FormData(form);
    contactMutation.mutate({
      name: formData.get("name")?.toString().trim() || "",
      email: formData.get("email")?.toString().trim() || "",
      message: formData.get("message")?.toString().trim() || "",
    });
  }
</script>

<div class="{className} w-full">
  {#if success}
    <div class="card p-8 text-center" role="status">
      <CheckCircle2 class="mx-auto h-10 w-10 text-accent" />
      <h3 class="mt-4 text-xl font-semibold">Message sent</h3>
      <p class="mt-2 text-muted">Thanks for reaching out. I'll reply by email.</p>
      <button type="button" class="btn btn-secondary mt-6" onclick={() => (success = false)}>Send another</button>
    </div>
  {:else}
    <form onsubmit={handleSubmit} class="space-y-5" bind:this={formElement}>
      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label for="name" class="mb-1.5 block text-sm font-medium text-fg">Name</label>
          <input type="text" id="name" name="name" required autocomplete="name" class="field" />
        </div>
        <div>
          <label for="email" class="mb-1.5 block text-sm font-medium text-fg">Email</label>
          <input type="email" id="email" name="email" required autocomplete="email" inputmode="email" class="field" />
        </div>
      </div>
      <div>
        <label for="message" class="mb-1.5 block text-sm font-medium text-fg">Message</label>
        <textarea id="message" name="message" rows="5" required class="field resize-y"></textarea>
      </div>

      {#if contactMutation.isError}
        <p class="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300" role="alert">
          {contactMutation.error?.message || "An error occurred"}
        </p>
      {/if}

      <button type="submit" class="btn btn-primary w-full sm:w-auto" disabled={contactMutation.isPending}>
        <Send class="h-4 w-4" />
        {contactMutation.isPending ? "Sending…" : "Send message"}
      </button>
    </form>
  {/if}
</div>
