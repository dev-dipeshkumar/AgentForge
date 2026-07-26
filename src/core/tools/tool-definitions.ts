import type { AITool } from '@/features/agents/types/ai'

/**
 * Tool definitions in JSON Schema format.
 * These are passed to the LLM so it knows what functions it can call.
 * All tools are namespaced: file_*, terminal_*, web_*, project_*
 */

// ── File System Tools ─────────────────────────────────────────────────────────

export const tool_file_read: AITool = {
  name: 'file_read',
  description: 'Read the full contents of a file in the current project. Use this to inspect existing code before modifying it.',
  parameters: {
    type: 'object',
    properties: {
      path: {
        type: 'string',
        description: 'The file path relative to the project root (e.g. "src/app/page.tsx")',
      },
    },
    required: ['path'],
  },
}

export const tool_file_write: AITool = {
  name: 'file_write',
  description: 'Create or overwrite a file with the given content. Use this to generate or update source files.',
  parameters: {
    type: 'object',
    properties: {
      path: {
        type: 'string',
        description: 'The file path relative to the project root (e.g. "src/components/button.tsx")',
      },
      content: {
        type: 'string',
        description: 'The complete file content to write. Do NOT truncate.',
      },
    },
    required: ['path', 'content'],
  },
}

export const tool_file_delete: AITool = {
  name: 'file_delete',
  description: 'Delete a file or directory from the project.',
  parameters: {
    type: 'object',
    properties: {
      path: {
        type: 'string',
        description: 'The file or directory path to delete.',
      },
    },
    required: ['path'],
  },
}

export const tool_file_list: AITool = {
  name: 'file_list',
  description: 'List all files and directories in the project, optionally filtered by a directory prefix.',
  parameters: {
    type: 'object',
    properties: {
      directory: {
        type: 'string',
        description: 'Optional: directory prefix to filter (e.g. "src/components"). Defaults to root.',
      },
    },
    required: [],
  },
}

// ── Terminal Tools ────────────────────────────────────────────────────────────

export const tool_terminal_run: AITool = {
  name: 'terminal_run',
  description: 'Run a shell command inside the WebContainer. Use this to install packages, run builds, or execute scripts. Commands run in a real Node.js environment.',
  parameters: {
    type: 'object',
    properties: {
      command: {
        type: 'string',
        description: 'The shell command to execute (e.g. "npm install", "npm run build")',
      },
    },
    required: ['command'],
  },
}

// ── Web Search Tools ──────────────────────────────────────────────────────────

export const tool_web_search: AITool = {
  name: 'web_search',
  description: 'Search the web for documentation, package APIs, error solutions, or up-to-date information. Returns a summary of the top results.',
  parameters: {
    type: 'object',
    properties: {
      query: {
        type: 'string',
        description: 'The search query (e.g. "Next.js 15 App Router data fetching")',
      },
    },
    required: ['query'],
  },
}

export const tool_image_generate: AITool = {
  name: 'image_generate',
  description: 'Generate an image (e.g., UI asset, hero background, placeholder, avatar) from a text prompt. The image will be saved to the virtual file system, and you will receive the file path to use in your code.',
  parameters: {
    type: 'object',
    properties: {
      prompt: {
        type: 'string',
        description: 'Detailed description of the image to generate.',
      },
      filename: {
        type: 'string',
        description: 'The name of the file to save the image as (e.g. "hero-bg.png" or "avatar.jpg"). It will automatically be saved in the public directory.',
      },
    },
    required: ['prompt', 'filename'],
  },
}

// ── Project Tools ─────────────────────────────────────────────────────────────

export const tool_project_summary: AITool = {
  name: 'project_summary',
  description: 'Get a high-level summary of the current project — its file count, tech stack detected from package.json, and open tasks.',
  parameters: {
    type: 'object',
    properties: {},
    required: [],
  },
}

// ── Tool sets by agent role ────────────────────────────────────────────────────

/** Tools available to the Coder agent */
export const CODER_TOOLS: AITool[] = [
  tool_file_read,
  tool_file_write,
  tool_file_list,
  tool_terminal_run,
  tool_web_search,
  tool_image_generate,
]

/** Tools available to the Reviewer agent */
export const REVIEWER_TOOLS: AITool[] = [
  tool_file_read,
  tool_file_list,
  tool_web_search,
]

/** Tools available to the Planner agent */
export const PLANNER_TOOLS: AITool[] = [
  tool_web_search,
  tool_project_summary,
]

/** All available tools */
export const ALL_TOOLS: AITool[] = [
  tool_file_read,
  tool_file_write,
  tool_file_delete,
  tool_file_list,
  tool_terminal_run,
  tool_web_search,
  tool_project_summary,
  tool_image_generate,
]
