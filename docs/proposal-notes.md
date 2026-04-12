# Proposal Notes

## Project Title

AI Email Reply Assistant

## Problem Statement

Writing clear email replies takes time, especially when users need to sound professional, friendly, or concise depending on the situation. Students, employees, and small business users often spend extra effort rewriting messages to match the right tone.

## Proposed AI Solution

The system lets a user paste an email or message, choose a reply tone, and generate an AI-written response. AI is useful because the response must understand context, preserve meaning, and adjust tone naturally.

## Technology Stack

- Frontend: React
- Backend: Node.js and Express
- AI: Azure OpenAI Service
- Optional Database: MongoDB for saved request history
- Testing: Node test runner and functional API testing

## High-Level Architecture

The frontend collects the email and tone, then sends them to the backend API. The backend validates the request, calls Azure OpenAI, and returns the generated reply. Optional MongoDB storage can save previous requests and generated replies.

## Implementation Plan

- Person 1 builds the React user interface and demo flow.
- Person 2 builds the Express API, validation, and request handling.
- Person 3 connects Azure OpenAI and improves prompts for tone control.
- Person 4 adds optional MongoDB history, tests edge cases, and supports documentation.

## Expected Outcomes

- User can enter an email or message.
- User can select formal, casual, or concise tone.
- System returns a useful AI-generated reply.
- Backend protects the AI key by keeping cloud calls server-side.
- Demo clearly shows input, tone selection, and generated output.
