# MBG Sentiment Analyzer

A web app that shows how people feel about five aspects of Indonesia's free
nutritious meal program (MBG), based on a single comment.

**Live demo:** https://mbg-absa-web.vercel.app/

![Screenshot of the app](./demo.png)

## About

This is the frontend for our group's undergraduate thesis on aspect-based
sentiment analysis. I designed and built this web app.

One comment can praise one thing and criticise another, so the app gives each
of the five aspects its own label: positive, negative, neutral or not
mentioned. The aspects are food quality, budget, governance and
implementation, health impact, and logistics and distribution.

## Status

The interface is finished and can already talk to an API. Our model is still
in development, so the labels currently come from simple keyword rules.

## Features

- Analyze a comment and see a label for each of the five aspects
- Summary bars that count each label
- A history of past comments that you can open again or clear
- Loading and error messages while waiting for the analysis
- Works on phones and in dark mode

## Built with

React, TypeScript, Vite, Zustand and plain CSS

## Run it locally

You need Node.js installed.

```bash
git clone https://github.com/NewbieCoding00/mbg-absa-web.git
cd mbg-absa-web
npm install
npm run dev
```

Then open http://localhost:5173.
