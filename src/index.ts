/**
 * @amlplugins/vercel-ai-google
 *
 * Thin namespaced re-export of the native @ai-sdk/google SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Vercel AI SDK Google provider — Gemini models with tool use, structured output, video/audio inputs.
 */

import * as _sdk from "@ai-sdk/google";
export * from "@ai-sdk/google";
export { _sdk as sdk };
export default _sdk;

import * as _secondary from "ai";
export * as secondary from "ai";
export { _secondary };
