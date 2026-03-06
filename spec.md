# Mood Music Finder

## Current State
No existing app. Starting fresh.

## Requested Changes (Diff)

### Add
- A mood selector with 7 moods: Happy, Sad, Angry, Relaxed, Motivated, Romantic, Chill
- For each mood, display 5 curated song suggestions with artist name and a YouTube link
- Smooth animations when transitioning between moods and revealing songs
- Dark purple themed UI

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
- Backend: Store mood-to-songs mapping in Motoko. Each mood has 5 songs with title, artist, and YouTube URL.
- Frontend: 
  - Landing screen showing 7 mood buttons
  - On mood selection, animate in a list of 5 song cards
  - Each card shows song title, artist, and a clickable YouTube link
  - Dark purple color scheme with smooth CSS transitions
