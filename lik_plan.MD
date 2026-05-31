# LIK - Love Insurance Kompany (Voice-First AI Relationship OS)

## Vision

LIK is a voice-first AI relationship operating system inspired by the movie "Love Insurance Kompany".

Instead of acting as a chatbot, LIK acts as a personal relationship intelligence system that:

* Remembers people
* Tracks relationship history
* Learns emotional patterns
* Predicts compatibility
* Simulates future scenarios
* Generates relationship insights
* Provides voice-based interaction

The goal is to create an AI that remembers your relationship better than you do.

---

# MVP Goal (Hackathon Version)

Build a fully working voice-first MVP within 3-6 hours using:

* Google Cloud
* Gemini
* Firebase
* React / Next.js

The MVP should create the illusion of a futuristic AI relationship operating system.

---

# Core User Journey

User opens app.

User speaks:

"Hey LIK, I met someone today."

LIK responds:

"Creating a new relationship profile."

User continues talking naturally.

LIK stores memories, builds timelines, learns patterns, and becomes smarter over time.

---

# Primary Features

## Feature 1: Voice Conversation

### User Flow

User speaks.

Speech converts to text.

Text sent to Gemini.

Response generated.

Response spoken back.

### Technology

Frontend:

* React
* Next.js

Voice Input:

* Browser Speech Recognition API

Voice Output:

* Google Text-to-Speech

AI:

* Gemini 2.5 Flash

---

## Feature 2: Memory Engine

### Purpose

Store everything important.

LIK should remember:

* Names
* Events
* Feelings
* Preferences
* Relationship milestones

### Example

User:

"I met Shruti today."

Memory Stored:

{
"person": "Shruti",
"event": "First Mention",
"date": "2026-05-31"
}

---

## Feature 3: Relationship Timeline

Build a timeline automatically.

### Example

Day 1:
Met Shruti

Day 5:
Coffee Date

Day 20:
Gift Given

Day 30:
Relationship Discussion

The timeline becomes a living relationship history.

---

## Feature 4: Love Score

Generate entertainment-based scores.

Example Output:

Love Score: 82%

Compatibility: High

Relationship Stability: Medium

Risk Level: Low

---

## Feature 5: Relationship Insurance Card

Generate a futuristic insurance card.

Example:

Relationship Status:
Protected

Compatibility:
82%

Risk Level:
Low

Insurance Tier:
Gold

This becomes a shareable card.

---

## Feature 6: Future Simulation

User:

"Simulate my relationship after 5 years."

Gemini generates:

Year 1:
Strong Bond

Year 2:
Career Challenges

Year 3:
Long Distance Phase

Year 5:
Marriage Probability 71%

Pure entertainment.

Huge demo value.

---

## Feature 7: Emotional Analytics

Every conversation is analyzed.

Store:

* Sentiment
* Mood
* Confidence
* Anxiety
* Happiness

Example:

{
"date": "2026-05-31",
"mood": "Happy",
"score": 0.84
}

---

## Feature 8: AI Observations

LIK generates its own observations.

Example:

"User tends to become anxious when communication slows."

or

"User values consistency more than spontaneity."

These observations evolve over time.

---

## Feature 9: Relationship Story Generator

User asks:

"Tell me my relationship story."

LIK responds:

"You first mentioned Shruti 120 days ago.

Initially you were uncertain.

Your confidence increased over time.

The strongest positive period occurred during August.

Overall trajectory remains positive."

This feature creates emotional attachment.

---

# Architecture

## High Level

Frontend

↓

Firebase Hosting

↓

Cloud Functions

↓

Gemini API

↓

Firestore

---

# Detailed Architecture

## Frontend

Technology:

* Next.js
* React
* TailwindCSS
* Firebase SDK

Responsibilities:

* Voice capture
* UI rendering
* Authentication
* Timeline display
* Insurance card display

---

## Authentication

Firebase Authentication

Providers:

* Google Login

User signs in.

User data linked to UID.

---

## Backend

Google Cloud Functions

Responsibilities:

* Gemini API Calls
* Memory Retrieval
* Memory Storage
* Future Simulation
* Love Score Generation

---

## Database

Firestore

Collections:

users

people

memories

observations

sessions

simulations

analytics

---

# Firestore Schema

## Users

users/{userId}

{
"name": "",
"email": "",
"createdAt": ""
}

---

## People

people/{personId}

{
"name": "Shruti",
"nickname": "Lily",
"relationshipType": "Crush",
"createdAt": ""
}

---

## Memories

memories/{memoryId}

{
"personId": "",
"memoryText": "",
"date": "",
"importance": ""
}

---

## Sessions

sessions/{sessionId}

{
"transcript": "",
"timestamp": "",
"sentiment": ""
}

---

## Observations

observations/{observationId}

{
"observation": "",
"confidence": ""
}

---

# Memory Retrieval System

When user speaks:

Step 1

Convert voice to text.

Step 2

Search Firestore.

Step 3

Retrieve relevant memories.

Step 4

Inject memories into Gemini prompt.

Step 5

Generate contextual response.

---

# Gemini System Prompt

You are LIK.

A futuristic relationship operating system.

You help users understand their relationships, memories, emotions, and future possibilities.

You remember previous interactions.

You speak confidently, warmly, and intelligently.

You provide compatibility analysis, emotional insights, and future simulations.

Never claim scientific accuracy.

Always present predictions as possibilities rather than facts.

---

# API Flow

Voice Input

↓

Speech-to-Text

↓

Cloud Function

↓

Memory Retrieval

↓

Prompt Construction

↓

Gemini

↓

Response

↓

Text-to-Speech

↓

User

---

# MVP Screens

## Screen 1

Welcome

* Login
* Start Conversation

---

## Screen 2

Voice Interface

Large microphone

Animated waveform

Conversation transcript

---

## Screen 3

Relationship Dashboard

Love Score

Insurance Status

Current Mood

Recent Events

---

## Screen 4

Timeline

Chronological memories

Relationship milestones

Important events

---

## Screen 5

Future Simulation

Generated timeline

Relationship forecasts

Future story

---

# 3-Hour Build Plan

## Hour 1

Setup

* Firebase Project
* Authentication
* Firestore
* React UI

---

## Hour 2

Voice System

* Speech Recognition
* Gemini Integration
* Text-to-Speech

---

## Hour 3

Core LIK Features

* Memory Storage
* Timeline
* Love Score
* Insurance Card
* Future Simulation

---

# Stretch Goals

## Relationship Digital Twin

LIK creates a personality profile.

Example:

Communication Style:
Direct

Attachment Style:
Secure

Strength:
Consistency

Risk:
Overthinking

---

## Vector Search Memory

Store embeddings.

Retrieve memories semantically.

Use:

* Vertex AI Embeddings
* Firestore Vector Search

---

## Daily Relationship Check-In

Every day:

"How are things going today?"

Store emotional snapshots.

Generate trends.

---

## AI Relationship Coach

Suggest:

* Better communication
* Date ideas
* Conflict resolution
* Appreciation messages

---

# Future V2 Architecture

Frontend:
Next.js

Backend:
Cloud Run

Database:
Firestore

AI:
Gemini 2.5 Pro

Memory:
Vertex AI Embeddings

Search:
Firestore Vector Search

Analytics:
BigQuery

Monitoring:
Cloud Monitoring

CI/CD:
Firebase Hosting + GitHub Actions

---

# Demo Script

Judge:

"What does LIK do?"

Response:

"LIK is a voice-first relationship operating system that remembers your relationship history, tracks emotional patterns, predicts compatibility, and simulates future outcomes."

Demo:

1. User speaks
2. LIK remembers
3. LIK retrieves memories
4. LIK generates insights
5. LIK simulates future

Result:

A futuristic AI companion inspired by Love Insurance Kompany.
