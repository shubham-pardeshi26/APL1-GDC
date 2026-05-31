# Echo - Personalized AI Personalities

## GDC Hackathon Project

### Tagline

"Choose how the world talks back to you."

---

# Problem Statement

Current AI assistants have a single personality.

People often need different kinds of support depending on the situation:

* Encouragement
* Motivation
* Comfort
* Accountability
* Friendship

The same answer does not work for everyone.

Echo allows users to select a personality and interact with AI through voice.

The AI responds according to the chosen personality.

---

# Vision

Instead of talking to a generic AI assistant, users can talk to:

* Caring Mother
* Best Friend
* Strict Mentor
* Wise Grandparent
* Motivational Coach
* Future Self

The same user problem receives different responses based on the selected personality.

---

# Example

User Input:

"I failed my interview."

---

Mother Mode:

"It's okay. One interview doesn't define your worth. Take some rest and try again."

---

Coach Mode:

"Let's analyze what happened. What questions caused difficulty?"

---

Best Friend Mode:

"That sucks, but one company doesn't decide your future. What's next?"

---

Grandparent Mode:

"I've seen many setbacks in life. This one will pass too."

---

# MVP Scope

## Must Have

### Personality Selection

Users can select one personality.

Options:

1. Mother
2. Best Friend
3. Grandparent
4. Coach

---

### Voice Input

User presses microphone.

Speaks naturally.

Speech converted into text.

---

### Gemini Personality Engine

Selected personality generates response.

---

### Voice Output

Response spoken back to user.

---

## Not Required

* Login
* Authentication
* User Profiles
* Database
* Long-term Memory
* Multi-user Support
* Analytics
* Payment

---

# User Flow

Application Opens

↓

Choose Personality

↓

Press Microphone

↓

Speak

↓

Speech To Text

↓

Gemini

↓

Personality Response

↓

Text To Speech

↓

Audio Playback

---

# Technology Stack

## Frontend

React + Vite

---

## Backend

FastAPI

---

## Google Services

### Gemini 2.5 Flash

Primary reasoning model

Purpose:
Generate responses according to selected personality.

---

### Google Speech To Text

Convert user speech into text.

---

### Google Text To Speech

Generate spoken response.

---

### Cloud Run

Deploy backend service.

---

# System Architecture

Frontend

↓

Speech Input

↓

Backend API

↓

Gemini

↓

Personality Response

↓

Text To Speech

↓

Frontend Playback

---

# Personality Design

## Mother

System Prompt:

You are a caring and loving mother.

Characteristics:

* Warm
* Supportive
* Protective
* Gentle

Keep responses short.

---

## Best Friend

System Prompt:

You are the user's closest friend.

Characteristics:

* Casual
* Funny
* Honest
* Supportive

Keep responses natural.

---

## Grandparent

System Prompt:

You are a wise grandparent.

Characteristics:

* Calm
* Patient
* Experienced
* Reassuring

Use simple language.

---

## Coach

System Prompt:

You are a performance coach.

Characteristics:

* Motivational
* Practical
* Action oriented

Always encourage next steps.

---

# Gemini Prompt Template

Selected Personality:

{{personality}}

User Message:

{{message}}

Instructions:

Respond as the selected personality.

Keep responses under 100 words.

Respond conversationally.

Avoid mentioning that you are an AI.

---

# API Design

## POST /chat

Request

{
"personality": "mother",
"message": "I am stressed."
}

Response

{
"response": "I'm sorry you're feeling stressed. Tell me what happened."
}

---

# Frontend Screens

## Screen 1

Personality Selection

Cards:

* Mother
* Friend
* Grandparent
* Coach

Select one.

---

## Screen 2

Conversation Screen

Elements:

* Selected Personality
* Microphone Button
* Transcript
* AI Response
* Play Audio Button

---

# Demo Script

## Demo 1

Personality:
Mother

Input:
"I failed my interview."

Response:
Supportive emotional response.

---

## Demo 2

Switch Personality

Coach

Input:
"I failed my interview."

Response:
Action-oriented guidance.

---

## Demo 3

Switch Personality

Grandparent

Input:
"I failed my interview."

Response:
Wisdom-based reassurance.

---

# Judge Pitch

People don't always need answers.

They need the right kind of response.

Echo uses Gemini, Speech-to-Text, and Text-to-Speech to create personalized conversational experiences through AI personalities.

Instead of one AI assistant for everyone, users choose the personality that best supports them.

---

# Future Roadmap

Phase 2

* Emotion Detection
* Family Companion Mode
* Elderly Care Mode
* Memory System
* WhatsApp Integration
* Multilingual Support
* Personalized Voices

Phase 3

* AI Relationship Companion
* Daily Check-ins
* Mental Wellness Tracking
* Family Alerts
* Long-Term Memory Graph

---

# 3 Hour Execution Plan

Hour 1

* Setup React
* Setup FastAPI
* Integrate Gemini

---

Hour 2

* Personality Selection UI
* Chat Endpoint
* Prompt Engineering

---

Hour 3

* Voice Input
* Text To Speech
* Demo Testing
* Deploy To Cloud Run

---

# Success Criteria

User selects a personality.

User speaks.

AI responds in the selected personality.

Response is spoken back to the user.

Demo completed successfully.
