# Persona AI

## Choose Who Talks Back

---

# Problem Statement

Current AI assistants provide information but rarely provide emotional support in the way different users need.

Some users need encouragement.

Some need accountability.

Some need comfort.

Some simply need someone to listen.

Persona AI allows users to choose a personality and have a natural voice conversation with that personality.

---

# Elevator Pitch

Persona AI is a voice-first companion platform powered by Gemini.

Users choose a personality:

* Caring Mother
* Best Friend
* Wise Grandparent
* Performance Coach

The same user problem receives a completely different response based on the selected personality.

Instead of changing what the user says, we change how the world responds.

---

# MVP Goal

Create a voice-first AI experience that:

1. Accepts voice input
2. Converts speech to text
3. Sends the text to Gemini
4. Applies a personality prompt
5. Generates a response
6. Converts response to speech
7. Speaks back to the user

---

# Google Technology Stack

## Frontend

React + Vite

Hosted using Firebase Hosting

Purpose:

* Personality Selection
* Voice Recording
* Display AI Response
* Audio Playback

---

## Backend

FastAPI

Hosted on Cloud Run

Purpose:

* Receive user message
* Apply personality prompt
* Call Gemini
* Generate response
* Return response

---

## AI Layer

Gemini 2.5 Flash

Purpose:

* Personality simulation
* Conversational responses
* Emotional interaction

---

## Voice Input

Browser Speech Recognition API

Purpose:

* Convert user speech into text

Reason:

* Faster implementation
* No additional infrastructure
* Suitable for MVP

---

## Voice Output

Google Cloud Text-to-Speech

Purpose:

* Convert Gemini response into spoken audio

---

# Architecture

User

↓

React Frontend

↓

Browser Speech Recognition

↓

Cloud Run API

↓

Gemini 2.5 Flash

↓

Google Text-to-Speech

↓

Frontend Audio Playback

↓

User

---

# Personalities

## Mother

Characteristics

* Caring
* Warm
* Protective
* Gentle

Example

User:
"I failed my interview."

Response:
"It's okay. One interview doesn't define your future. Let's learn from it and keep going."

---

## Best Friend

Characteristics

* Casual
* Honest
* Supportive

Example

User:
"I failed my interview."

Response:
"That sucks, but one company doesn't decide your future. Let's prepare for the next one."

---

## Grandparent

Characteristics

* Wise
* Patient
* Reassuring

Example

User:
"I failed my interview."

Response:
"In a long life, setbacks are normal. This moment will pass and you will grow from it."

---

## Coach

Characteristics

* Motivational
* Goal-oriented
* Practical

Example

User:
"I failed my interview."

Response:
"What can we learn from this experience? Let's identify one improvement for the next interview."

---

# Personality Configuration

Store personality definitions in JSON.

Example

mother.json

{
"name": "Mother",
"tone": "Warm",
"prompt": "You are a caring mother..."
}

coach.json

{
"name": "Coach",
"tone": "Motivational",
"prompt": "You are a performance coach..."
}

---

# Gemini Prompt Structure

System Prompt:

You are a selected personality.

Characteristics:
{{personality_traits}}

Rules:

* Stay in character
* Be conversational
* Be supportive
* Keep responses under 100 words
* Never mention being an AI

User Message:

{{user_message}}

---

# API Design

POST /chat

Request

{
"personality": "grandparent",
"message": "I am feeling lonely today"
}

Response

{
"response": "I am sorry you are feeling lonely. Tell me about your day."
}

---

# Frontend Screens

## Screen 1

Personality Selection

Cards

* Mother
* Friend
* Grandparent
* Coach

Select one.

Press Continue.

---

## Screen 2

Conversation Screen

Components

* Selected Personality
* Microphone Button
* User Transcript
* AI Response
* Audio Playback

---

# Demo Flow

## Demo 1

Personality

Mother

User Speaks

"I am stressed about my career."

Response

Comforting response.

---

## Demo 2

Switch Personality

Coach

Same Input

Response

Action-oriented guidance.

---

## Demo 3

Switch Personality

Grandparent

Same Input

Wisdom-based response.

---

# Cloud Deployment

## Frontend

Firebase Hosting

Deploy React Application

Command

firebase deploy

---

## Backend

Cloud Run

Deploy FastAPI Service

Command

gcloud run deploy persona-api

---

# Folder Structure

persona-ai/

frontend/

src/

components/

pages/

services/

backend/

app.py

gemini_service.py

personality_engine.py

tts_service.py

requirements.txt

personalities/

mother.json

friend.json

coach.json

grandparent.json

---

# 3 Hour Execution Plan

Hour 1

* Setup React Application
* Setup FastAPI
* Create Personality JSON Files
* Connect Gemini

---

Hour 2

* Build Personality Selection Screen
* Build Voice Input
* Connect Frontend To Backend

---

Hour 3

* Integrate Text-To-Speech
* Polish UI
* Test All Personalities
* Deploy To Firebase Hosting
* Deploy Backend To Cloud Run

---

# Future Features

Phase 2

* Emotion Detection
* Multiple Voice Styles
* Family Mode
* Elderly Care Mode
* Long-Term Memory

Phase 3

* Personalized AI Companions
* Relationship Personas
* Daily Check-ins
* WhatsApp Integration
* Multilingual Support

---

# Success Criteria

User selects a personality.

User speaks naturally.

Gemini responds according to the selected personality.

The response is spoken back to the user.

The entire interaction happens through voice.

The user feels like they are talking to a specific person, not a generic AI assistant.
