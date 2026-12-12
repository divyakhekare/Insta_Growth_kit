Insta Growth Kit – Implementation Plan

1. Project Overview

The Insta Growth Kit is an AI-powered Instagram automation project designed to help small businesses convert Instagram Reel comments into customer enquiries.

The project will be developed in phases using VS Code.

Each phase will be implemented, tested, and verified before moving to the next phase.

2. Development Environment Setup

Tools:

- VS Code
- JavaScript
- Node.js
- Git
- GitHub
- Cloudflare Workers
- Gemini API
- Meta Developer App
- Google Sheets

Phase 0: Project Documentation and Setup

Tasks

1. Create the Insta-Growth-Kit project folder.
2. Create the docs folder.
3. Create problemStatement.md.
4. Create Architecture.md.
5. Create Implementation-plan.md.
6. Review project requirements.

Expected Output

- Complete project folder structure.
- Problem statement.
- System architecture.
- Implementation plan.

Testing

Verify that all three documentation files exist and are saved.

---

Phase 1: Development Environment Setup

Tasks

1. Install and verify Node.js.
2. Verify npm.
3. Configure VS Code.
4. Initialize a JavaScript project.
5. Initialize Git.
6. Create the backend folder.
7. Install required dependencies.

Expected Output

A working JavaScript development environment.

Testing

- Verify Node.js version.
- Verify npm version.
- Run a basic JavaScript program.
- Verify Git initialization.

---

Phase 2: Product Advertisement Creation

Tasks

1. Select one real product.
2. Collect 3–5 original product photographs.
3. Generate three advertisement images.
4. Add approved price and offer details.
5. Generate an AI voiceover.
6. Prepare advertisement content.

Tools

- Gemini
- Canva
- Google AI Studio

Expected Output

- Three product advertisements.
- Price sticker.
- AI voiceover.
- Product advertisement copy.

Testing

Check product accuracy, spelling, pricing, and branding.

---

Phase 3: Instagram Reel Creation

Tasks

1. Prepare a Reel script.
2. Create a strong opening hook.
3. Add product photographs or video.
4. Add price and offer.
5. Add a Comment PRICE call to action.
6. Edit a 15-second Reel.
7. Publish using an eligible Instagram professional account.
8. Collect Insights after at least 48 hours.

Expected Output

- Published Instagram Reel.
- Public Reel link.
- Insights screenshot.
- Three improvement ideas.

Testing

Check video duration, audio, product details, and CTA.

---

Phase 4: Comment Classification System

Tasks

1. Create commentClassifier.js.
2. Prepare sample comments.
3. Recognize price requests.
4. Recognize link requests.
5. Recognize product questions.
6. Recognize praise.
7. Identify spam and abusive comments.
8. Support English, Hindi, and Hinglish.
9. Test the classification system.

Example Test Data

Comment| Expected Intent
PRICE| Price Request
Rate kya hai?| Price Request
Link pls| Link Request
Kitne ka hai?| Price Request
Nice product| Praise
Delivery kab hogi?| Question

Expected Output

A working comment classification module.

Testing

Achieve at least 25 correct classifications out of 30 test comments.

---

Phase 5: Instagram API Integration

Tasks

1. Create a Meta Developer App.
2. Configure the required Instagram API permissions.
3. Connect an eligible Instagram professional account.
4. Implement authorized comment retrieval.
5. Handle API responses.
6. Implement permitted private replies.
7. Handle errors and API restrictions.

Expected Output

A working authorized Instagram integration.

Testing

Use a permitted test account and verify eligible comment handling.

---

Phase 6: Reply Guard and Automation

Tasks

1. Create replyGuard.js.
2. Check comment eligibility.
3. Prevent duplicate replies.
4. Handle blocked users and terms.
5. Ignore spam and abuse.
6. Apply current Meta messaging restrictions.
7. Connect the reply guard to the Instagram client.

Expected Output

A safe comment-to-private-reply workflow.

Testing

Verify eligible, duplicate, and ineligible comment handling.

---

Phase 7: AI Follow-up System

Tasks

1. Create factCard.js.
2. Store shop-approved product information.
3. Create followUpHandler.js.
4. Recognize customer follow-up questions.
5. Answer using approved facts.
6. Hand unknown questions to the shop owner.
7. Respect applicable messaging windows.

Expected Output

An AI-assisted follow-up system.

Testing

Verify that the system does not invent product information.

---

Phase 8: Google Sheets Integration

Tasks

1. Create a Google Sheet.
2. Create leadLogger.js.
3. Connect Google Sheets using an authorized integration.
4. Store available customer identifiers.
5. Record enquiry details.
6. Record enquiry timestamps.
7. Maintain lead status.

Expected Output

An automatically updated customer lead sheet.

Testing

Record test enquiries and verify the stored information.

---

Phase 9: Cloudflare Deployment

Tasks

1. Configure Cloudflare Workers.
2. Configure required environment variables and secrets.
3. Deploy the backend.
4. Configure authorized event processing or scheduling.
5. Verify API connectivity.
6. Monitor errors.
7. Test the deployed system.

Expected Output

A deployed and functioning backend.

Testing

Check deployment status, logs, and automation behaviour.

---

Phase 10: Final Testing and Demonstration

Tasks

1. Test the complete workflow.
2. Verify comment classification.
3. Verify private replies.
4. Verify follow-up answers.
5. Verify Google Sheets lead capture.
6. Test duplicate and failure scenarios.
7. Record a 60–90 second demonstration.
8. Prepare a one-page shop owner guide.

Expected Output

- Working Insta Growth Kit.
- At least 10 lead rows for final evidence.
- 60–90 second demo.
- One-page handover guide.
- Complete project documentation.

3. Final Project Workflow

Product Photos
→ Advertisement Images
→ AI Voiceover
→ Instagram Reel
→ Customer Comments
→ Comment Classification
→ Reply Guard
→ Private Reply
→ Follow-up Conversation
→ Google Sheets Lead Capture

4. Development Rules

1. Complete one phase at a time.
2. Understand the generated code.
3. Test each module independently.
4. Use mock data before live API integration.
5. Never expose API keys or access tokens.
6. Follow Instagram and Meta platform policies.
7. Use only approved product information.
8. Obtain permission before using a real business account.
9. Maintain code in GitHub.
10. Document important changes.

5. Final Goal

Build a practical AI-powered Instagram Growth Kit that helps small businesses turn Instagram engagement into customer enquiries through automated comment understanding, permitted private replies, follow-up assistance, and lead management.