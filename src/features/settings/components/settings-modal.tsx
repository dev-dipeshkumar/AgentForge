"use client"

import * as React from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { X, Key, Settings, Monitor, Sparkles } from "lucide-react"
import { useSettingsStore } from "../stores/settings-store"
import { cn } from "@/shared/utils/cn"

export function SettingsModal() {
  const {
    isModalOpen,
    setModalOpen,
    openaiKey,
    setOpenaiKey,
    anthropicKey,
    setAnthropicKey,
    geminiKey,
    setGeminiKey,
    theme,
    setTheme,
    defaultProvider,
    setDefaultProvider,
  } = useSettingsStore()

  const [activeTab, setActiveTab] = React.useState<"general" | "providers">("providers")

  return (
    <Dialog.Root open={isModalOpen} onOpenChange={setModalOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-[50%] top-[50%] z-50 w-full max-w-2xl translate-x-[-50%] translate-y-[-50%] rounded-2xl border border-border-default bg-bg-surface shadow-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 flex flex-col h-[600px] overflow-hidden">
          
          {/* Header */}
          <div className="flex flex-shrink-0 items-center justify-between border-b border-border-default p-6 bg-bg-base">
            <div>
              <Dialog.Title className="text-h3 font-semibold text-text-primary">
                Global Settings
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-caption text-text-secondary">
                Manage your preferences and AI provider API keys.
              </Dialog.Description>
            </div>
            <Dialog.Close className="rounded-md p-1.5 text-text-secondary transition-colors hover:bg-bg-elevated hover:text-text-primary">
              <X className="h-5 w-5" />
            </Dialog.Close>
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Sidebar Tabs */}
            <div className="w-48 flex-shrink-0 border-r border-border-default bg-bg-base/50 p-4 space-y-1">
              <button
                onClick={() => setActiveTab("general")}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-small font-medium transition-colors",
                  activeTab === "general"
                    ? "bg-bg-elevated text-brand-primary shadow-sm"
                    : "text-text-secondary hover:bg-bg-surface hover:text-text-primary"
                )}
              >
                <Settings className="h-4 w-4" /> General
              </button>
              <button
                onClick={() => setActiveTab("providers")}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-small font-medium transition-colors",
                  activeTab === "providers"
                    ? "bg-bg-elevated text-brand-primary shadow-sm"
                    : "text-text-secondary hover:bg-bg-surface hover:text-text-primary"
                )}
              >
                <Key className="h-4 w-4" /> AI Providers
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 bg-bg-surface">
              {activeTab === "general" && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-body font-semibold text-text-primary flex items-center gap-2">
                      <Monitor className="h-4 w-4 text-brand-primary" />
                      Theme Preference
                    </h4>
                    <p className="mt-1 text-caption text-text-secondary mb-3">Select your preferred color scheme.</p>
                    <div className="flex gap-3">
                      {(["light", "dark", "system"] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => setTheme(t)}
                          className={cn(
                            "px-4 py-2 rounded-lg border text-caption font-medium capitalize transition-all",
                            theme === t
                              ? "border-brand-primary bg-brand-primary/10 text-brand-primary"
                              : "border-border-default bg-bg-base text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "providers" && (
                <div className="space-y-8">
                  {/* Default Provider */}
                  <div className="rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-4">
                    <h4 className="text-body font-semibold text-brand-primary flex items-center gap-2">
                      <Sparkles className="h-4 w-4" />
                      Default AI Provider
                    </h4>
                    <p className="mt-1 text-caption text-text-secondary mb-3">
                      Select which provider the orchestrator should use by default.
                    </p>
                    <select
                      value={defaultProvider}
                      onChange={(e) => setDefaultProvider(e.target.value as any)}
                      className="w-full rounded-lg border border-border-default bg-bg-base px-3 py-2 text-small text-text-primary focus:border-brand-primary focus:outline-none"
                    >
                      <option value="puter">Puter.js (Free / Default)</option>
                      <option value="openai">OpenAI</option>
                      <option value="anthropic">Anthropic</option>
                      <option value="gemini">Google Gemini</option>
                    </select>
                  </div>

                  {/* API Keys */}
                  <div>
                    <h4 className="text-h4 font-semibold text-text-primary mb-4">API Keys</h4>
                    <p className="text-caption text-text-secondary mb-6">
                      Keys are stored locally in your browser and are never sent to our servers.
                    </p>

                    <div className="space-y-4">
                      {/* OpenAI */}
                      <div className="space-y-1.5">
                        <label className="text-small font-medium text-text-primary">OpenAI API Key</label>
                        <input
                          type="password"
                          value={openaiKey}
                          onChange={(e) => setOpenaiKey(e.target.value)}
                          placeholder="sk-..."
                          className="w-full rounded-lg border border-border-default bg-bg-base px-3 py-2 text-small text-text-primary placeholder:text-text-tertiary focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary"
                        />
                      </div>

                      {/* Anthropic */}
                      <div className="space-y-1.5">
                        <label className="text-small font-medium text-text-primary">Anthropic API Key</label>
                        <input
                          type="password"
                          value={anthropicKey}
                          onChange={(e) => setAnthropicKey(e.target.value)}
                          placeholder="sk-ant-..."
                          className="w-full rounded-lg border border-border-default bg-bg-base px-3 py-2 text-small text-text-primary placeholder:text-text-tertiary focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary"
                        />
                      </div>

                      {/* Gemini */}
                      <div className="space-y-1.5">
                        <label className="text-small font-medium text-text-primary">Google Gemini API Key</label>
                        <input
                          type="password"
                          value={geminiKey}
                          onChange={(e) => setGeminiKey(e.target.value)}
                          placeholder="AIzaSy..."
                          className="w-full rounded-lg border border-border-default bg-bg-base px-3 py-2 text-small text-text-primary placeholder:text-text-tertiary focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
