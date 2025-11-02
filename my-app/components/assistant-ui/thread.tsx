import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  PencilIcon,
  RefreshCwIcon,
  Square,
  SparklesIcon,
} from "lucide-react";

import {
  ActionBarPrimitive,
  BranchPickerPrimitive,
  ComposerPrimitive,
  ErrorPrimitive,
  MessagePrimitive,
  ThreadPrimitive,
} from "@assistant-ui/react";

import type { FC } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import * as m from "motion/react-m";

import { Button } from "@/components/ui/button";
import { MarkdownText } from "@/components/assistant-ui/markdown-text";
import { ToolFallback } from "@/components/assistant-ui/tool-fallback";
import { TooltipIconButton } from "@/components/assistant-ui/tooltip-icon-button";
import {
  ComposerAddAttachment,
  ComposerAttachments,
  UserMessageAttachments,
} from "@/components/assistant-ui/attachment";

import { cn } from "@/lib/utils";

export const Thread: FC = () => {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <ThreadPrimitive.Root
          className="aui-root aui-thread-root @container flex h-full flex-col bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 dark:from-slate-950 dark:via-blue-950/20 dark:to-purple-950/10"
          style={{
            ["--thread-max-width" as string]: "52rem",
          }}
        >
          <ThreadPrimitive.Viewport className="aui-thread-viewport relative flex flex-1 flex-col overflow-x-auto overflow-y-scroll px-4 md:px-6">
            <ThreadPrimitive.If empty>
              <ThreadWelcome />
            </ThreadPrimitive.If>

            <ThreadPrimitive.Messages
              components={{
                UserMessage,
                EditComposer,
                AssistantMessage,
              }}
            />

            <ThreadPrimitive.If empty={false}>
              <div className="aui-thread-viewport-spacer min-h-12 grow" />
            </ThreadPrimitive.If>

            <Composer />
          </ThreadPrimitive.Viewport>
        </ThreadPrimitive.Root>
      </MotionConfig>
    </LazyMotion>
  );
};

const ThreadScrollToBottom: FC = () => {
  return (
    <ThreadPrimitive.ScrollToBottom asChild>
      <TooltipIconButton
        tooltip="Scroll to bottom"
        variant="outline"
        className="aui-thread-scroll-to-bottom absolute -top-14 z-10 self-center rounded-full p-4 shadow-lg backdrop-blur-sm disabled:invisible bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-900 transition-all duration-200"
      >
        <ArrowDownIcon className="size-4" />
      </TooltipIconButton>
    </ThreadPrimitive.ScrollToBottom>
  );
};

const ThreadWelcome: FC = () => {
  return (
    <div className="aui-thread-welcome-root mx-auto my-auto flex w-full max-w-[var(--thread-max-width)] flex-grow flex-col items-center justify-center text-center px-4">
      {/* Animated gradient orb */}
      <m.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
        className="relative mb-8"
      >
        <div className="size-24 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 shadow-2xl shadow-blue-500/25">
          <div className="size-20 flex items-center justify-center rounded-full bg-white dark:bg-slate-900 backdrop-blur-sm">
            <SparklesIcon className="size-8 text-blue-500" />
          </div>
        </div>
        {/* Pulsing animation */}
        <m.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl"
        />
      </m.div>

      {/* Main heading */}
      <m.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-4"
      >
        <h1 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-slate-800 via-purple-600 to-blue-600 dark:from-slate-100 dark:via-purple-300 dark:to-blue-400 bg-clip-text text-transparent">
          What is on your mind?
        </h1>
      </m.div>

      {/* Subtitle */}
      <m.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-8"
      >
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 font-medium">
          Powered by{" "}
          <span className="font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            RATN-AI
          </span>{" "}
          
        </p>
      </m.div>

      {/* Feature badges */}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="flex flex-wrap justify-center gap-3 mb-8"
      >
        {["Smart Context", "Multi-Modal", "Real-Time", "Secure"].map((feature, index) => (
          <m.span
            key={feature}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + index * 0.1 }}
            className="px-4 py-2 rounded-full bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm"
          >
            {feature}
          </m.span>
        ))}
      </m.div>

      {/* Animated gradient line */}
      <m.div
        initial={{ width: 0 }}
        animate={{ width: "min(100%, 400px)" }}
        transition={{ delay: 1, duration: 1, ease: "easeOut" }}
        className="h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full opacity-60 mb-8"
      />
    </div>
  );
};

const Composer: FC = () => {
  return (
    <div className="aui-composer-wrapper sticky bottom-0 mx-auto flex w-full max-w-[var(--thread-max-width)] flex-col gap-4 overflow-visible bg-transparent pb-6 px-4 md:px-0">
      <ThreadScrollToBottom />
      
      {/* Centered Composer Container */}
      <div className="flex justify-center">
        <div className="w-full max-w-2xl">
          <ComposerPrimitive.Root className="aui-composer-root relative flex w-full flex-col rounded-2xl md:rounded-3xl border border-slate-200/80 dark:border-slate-700/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl shadow-2xl shadow-blue-500/10 px-3 pt-3 transition-all duration-200 hover:shadow-2xl hover:shadow-blue-500/20">
            <ComposerAttachments />
            
            {/* Enhanced Input Area */}
            <div className="flex items-end gap-3">
              <ComposerPrimitive.Input
                placeholder="Ask me anything... "
                className="aui-composer-input mb-1 min-h-16 w-full resize-none bg-transparent px-3 py-4 text-base md:text-lg outline-none placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none border-0"
                rows={1}
                autoFocus
                aria-label="Message input"
              />
              
              {/* Send Button */}
              <ThreadPrimitive.If running={false}>
                <ComposerPrimitive.Send asChild>
                  <TooltipIconButton
                    tooltip="Send message"
                    side="top"
                    type="submit"
                    variant="default"
                    size="icon"
                    className="aui-composer-send size-12 mb-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                    aria-label="Send message"
                  >
                    <ArrowUpIcon className="size-5" />
                  </TooltipIconButton>
                </ComposerPrimitive.Send>
              </ThreadPrimitive.If>

              <ThreadPrimitive.If running>
                <ComposerPrimitive.Cancel asChild>
                  <Button
                    type="button"
                    variant="default"
                    size="icon"
                    className="aui-composer-cancel size-12 mb-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                    aria-label="Stop generating"
                  >
                    <Square className="size-4 fill-white" />
                  </Button>
                </ComposerPrimitive.Cancel>
              </ThreadPrimitive.If>
            </div>

            {/* Enhanced Action Bar */}
            <div className="aui-composer-action-wrapper mx-1 mt-1 mb-3 flex items-center justify-between">
              <ComposerAddAttachment />
              
              {/* Quick Prompts */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
                  Try: Explain Poem
                </span>
              </div>
            </div>
          </ComposerPrimitive.Root>
        </div>
      </div>
    </div>
  );
};

const MessageError: FC = () => {
  return (
    <MessagePrimitive.Error>
      <ErrorPrimitive.Root className="aui-message-error-root mt-3 rounded-xl border border-red-200 dark:border-red-800 bg-red-50/80 dark:bg-red-950/50 backdrop-blur-sm p-4 text-sm text-red-800 dark:text-red-200 shadow-sm">
        <ErrorPrimitive.Message className="aui-message-error-message line-clamp-3" />
      </ErrorPrimitive.Root>
    </MessagePrimitive.Error>
  );
};

const AssistantMessage: FC = () => {
  return (
    <MessagePrimitive.Root asChild>
      <m.div
        className="aui-assistant-message-root relative mx-auto w-full max-w-[var(--thread-max-width)] animate-in py-6 duration-300 ease-out fade-in slide-in-from-bottom-2 last:mb-24"
        data-role="assistant"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex gap-4">
          {/* AI Avatar */}
          <div className="flex-shrink-0">
            <div className="size-8 flex items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg">
              <SparklesIcon className="size-4 text-white" />
            </div>
          </div>
          
          {/* Message Content */}
          <div className="aui-assistant-message-content flex-1 min-w-0">
            <div className="leading-7 break-words text-slate-800 dark:text-slate-200 text-base md:text-lg">
              <MessagePrimitive.Parts
                components={{
                  Text: MarkdownText,
                  tools: { Fallback: ToolFallback },
                }}
              />
            </div>
            <MessageError />
            
            {/* Action Bar */}
            <div className="aui-assistant-message-footer mt-4 flex items-center gap-2">
              <BranchPicker />
              <AssistantActionBar />
            </div>
          </div>
        </div>
      </m.div>
    </MessagePrimitive.Root>
  );
};

const AssistantActionBar: FC = () => {
  return (
    <ActionBarPrimitive.Root
      hideWhenRunning
      autohide="not-last"
      autohideFloat="single-branch"
      className="aui-assistant-action-bar-root flex gap-1 text-slate-600 dark:text-slate-400 data-floating:absolute data-floating:rounded-xl data-floating:border data-floating:border-slate-200 dark:data-floating:border-slate-700 data-floating:bg-white/80 dark:data-floating:bg-slate-800/80 data-floating:backdrop-blur-sm data-floating:p-2 data-floating:shadow-lg"
    >
      <ActionBarPrimitive.Copy asChild>
        <TooltipIconButton 
          tooltip="Copy" 
          className="hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-150"
        >
          <MessagePrimitive.If copied>
            <CheckIcon className="size-4 text-green-500" />
          </MessagePrimitive.If>
          <MessagePrimitive.If copied={false}>
            <CopyIcon className="size-4" />
          </MessagePrimitive.If>
        </TooltipIconButton>
      </ActionBarPrimitive.Copy>
      <ActionBarPrimitive.Reload asChild>
        <TooltipIconButton 
          tooltip="Refresh"
          className="hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-150"
        >
          <RefreshCwIcon className="size-4" />
        </TooltipIconButton>
      </ActionBarPrimitive.Reload>
    </ActionBarPrimitive.Root>
  );
};

const UserMessage: FC = () => {
  return (
    <MessagePrimitive.Root asChild>
      <m.div
        className="aui-user-message-root mx-auto w-full max-w-[var(--thread-max-width)] animate-in py-6 duration-300 ease-out fade-in slide-in-from-bottom-2"
        data-role="user"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex gap-4 justify-end">
          {/* Message Content */}
          <div className="aui-user-message-content-wrapper flex-1 min-w-0 max-w-[85%] md:max-w-[75%]">
            <UserMessageAttachments />
            
            <div className="relative">
              <div className="aui-user-message-content rounded-3xl bg-gradient-to-r from-blue-500 to-purple-500 px-5 py-3.5 break-words text-white shadow-lg">
                <MessagePrimitive.Parts />
              </div>
              
              {/* Action Bar */}
              <div className="aui-user-action-bar-wrapper absolute top-1/2 left-0 -translate-x-full -translate-y-1/2 pr-3">
                <UserActionBar />
              </div>
            </div>
          </div>
          
          {/* User Avatar */}
          <div className="flex-shrink-0">
            <div className="size-8 flex items-center justify-center rounded-full bg-gradient-to-r from-slate-600 to-slate-700 shadow-lg">
              <span className="text-xs font-bold text-white">You</span>
            </div>
          </div>
        </div>

        <BranchPicker className="aui-user-branch-picker mt-2 -mr-2 flex justify-end" />
      </m.div>
    </MessagePrimitive.Root>
  );
};

const UserActionBar: FC = () => {
  return (
    <ActionBarPrimitive.Root
      hideWhenRunning
      autohide="not-last"
      className="aui-user-action-bar-root flex flex-col items-end"
    >
      <ActionBarPrimitive.Edit asChild>
        <TooltipIconButton 
          tooltip="Edit" 
          className="aui-user-action-edit p-3 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-150 rounded-xl"
        >
          <PencilIcon className="size-4" />
        </TooltipIconButton>
      </ActionBarPrimitive.Edit>
    </ActionBarPrimitive.Root>
  );
};

const EditComposer: FC = () => {
  return (
    <div className="aui-edit-composer-wrapper mx-auto flex w-full max-w-[var(--thread-max-width)] flex-col gap-4 px-2 first:mt-6">
      <ComposerPrimitive.Root className="aui-edit-composer-root ml-auto flex w-full max-w-[85%] md:max-w-[75%] flex-col rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 shadow-lg">
        <ComposerPrimitive.Input
          className="aui-edit-composer-input flex min-h-[80px] w-full resize-none bg-transparent p-4 text-slate-800 dark:text-slate-200 outline-none rounded-2xl"
          autoFocus
        />

        <div className="aui-edit-composer-footer mx-4 mb-4 flex items-center justify-center gap-3 self-end">
          <ComposerPrimitive.Cancel asChild>
            <Button 
              variant="outline" 
              size="sm" 
              aria-label="Cancel edit"
              className="rounded-lg border-slate-300 dark:border-slate-600"
            >
              Cancel
            </Button>
          </ComposerPrimitive.Cancel>
          <ComposerPrimitive.Send asChild>
            <Button 
              size="sm" 
              aria-label="Update message"
              className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 shadow-lg"
            >
              Update
            </Button>
          </ComposerPrimitive.Send>
        </div>
      </ComposerPrimitive.Root>
    </div>
  );
};

const BranchPicker: FC<BranchPickerPrimitive.Root.Props> = ({
  className,
  ...rest
}) => {
  return (
    <BranchPickerPrimitive.Root
      hideWhenSingleBranch
      className={cn(
        "aui-branch-picker-root inline-flex items-center text-sm text-slate-600 dark:text-slate-400 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl px-2 py-1 border border-slate-200/50 dark:border-slate-700/50",
        className,
      )}
      {...rest}
    >
      <BranchPickerPrimitive.Previous asChild>
        <TooltipIconButton 
          tooltip="Previous" 
          className="hover:bg-slate-100 dark:hover:bg-slate-700 size-8"
        >
          <ChevronLeftIcon className="size-4" />
        </TooltipIconButton>
      </BranchPickerPrimitive.Previous>
      <span className="aui-branch-picker-state font-medium mx-2 text-xs">
        <BranchPickerPrimitive.Number /> / <BranchPickerPrimitive.Count />
      </span>
      <BranchPickerPrimitive.Next asChild>
        <TooltipIconButton 
          tooltip="Next"
          className="hover:bg-slate-100 dark:hover:bg-slate-700 size-8"
        >
          <ChevronRightIcon className="size-4" />
        </TooltipIconButton>
      </BranchPickerPrimitive.Next>
    </BranchPickerPrimitive.Root>
  );
};