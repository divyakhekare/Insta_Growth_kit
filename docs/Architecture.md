Insta Growth Kit – System Architecture

1. Project Overview

Insta Growth Kit is an AI-powered Instagram automation system designed to help small businesses convert Instagram Reel comments into customer enquiries.

The system creates product advertisements, publishes Instagram Reels, detects interested customers, sends permitted private replies, answers follow-up questions, and records leads in Google Sheets.

2. System Architecture

The project follows this workflow:

        PRODUCT PHOTOS
              |
              v
     AI PRODUCT AD CREATION
              |
              v
       THREE AD IMAGES
              |
              v
        AI VOICEOVER
              |
              v
       INSTAGRAM REEL
              |
              v
       CUSTOMER COMMENTS
              |
              v
      INSTAGRAM GRAPH API
              |
              v
       COMMENT FETCHER
              |
              v
     AI COMMENT CLASSIFIER
              |
       +------+------+
       |             |
       v             v
   ELIGIBLE       INELIGIBLE
       |             |
       v             v
   REPLY GUARD    IGNORE
       |
       v
   PRIVATE REPLY
       |
       v
 CUSTOMER FOLLOW-UP
       |
       v
 FOLLOW-UP HANDLER
       |
    +--+------+
    |         |
    v         v
KNOWN      UNKNOWN
ANSWER     QUESTION
    |         |
    v         v
 AI REPLY   OWNER HANDOFF
    |
    v
 GOOGLE SHEETS
    |
    v
 LEAD CAPTURE

3. Technology Stack

Layer| Technology
Code Editor| VS Code
Programming Language| JavaScript
AI Assistance| AI coding assistant
AI Image Creation| Gemini
Design| Canva
Voice Generation| Google AI Studio
Video Editing| Instagram Edits
Instagram Integration| Meta Developer App and Instagram API
Backend| Cloudflare Workers
AI Classification| Gemini API
Lead Storage| Google Sheets
Automation| Cloudflare Cron Triggers
Version Control| Git and GitHub

4. Main System Modules

4.1 Product Advertisement Module

Responsibilities:

- Accept original product photographs.
- Generate three styled advertisement images.
- Preserve original product details.
- Add approved pricing and offers.
- Generate AI voiceover.

Tools: Gemini, Canva, Google AI Studio.

4.2 Instagram Reel Module

Responsibilities:

- Prepare a 15-second advertisement.
- Add a hook and call to action.
- Publish the Reel through an eligible professional account.
- Review Instagram Insights.

Tool: Instagram Edits and Instagram professional account.

4.3 Comment Fetcher

Responsibilities:

- Receive or retrieve eligible Reel comments through permitted Meta API mechanisms.
- Identify new comments.
- Pass comment information to the classifier.
- Track processed comments.

4.4 Comment Classifier

Responsibilities:

- Understand English, Hindi, and Hinglish.
- Recognize price requests.
- Recognize link requests.
- Identify product questions.
- Detect praise.
- Identify spam and abusive content.

Example:

Customer Comment| Classification
PRICE| Price Request
Link pls| Link Request
Kitne ka hai?| Price Request
Nice product| Praise
Delivery kab hogi?| Question

4.5 Reply Guard

Responsibilities:

- Check whether a comment is eligible for a private reply.
- Prevent duplicate replies.
- Apply blocklists and safety checks.
- Follow current Meta API messaging requirements.

4.6 Instagram Client

Responsibilities:

- Handle authorized Instagram API requests.
- Retrieve permitted comment information.
- Send permitted private replies.
- Handle API errors.

4.7 Follow-up Handler

Responsibilities:

- Understand customer follow-up questions.
- Use shop-approved product information.
- Answer known questions.
- Transfer unknown questions to the shop owner.

4.8 Lead Logger

Responsibilities:

- Save customer enquiries in Google Sheets.
- Record available customer identifiers.
- Store enquiry details and timestamps.
- Avoid unnecessary personal information.

5. Data Flow

The complete data flow is:

1. Shop owner provides product photographs and approved details.
2. Advertisement images and voiceover are created.
3. A 15-second Reel is published.
4. Customers comment on the Reel.
5. The authorized Instagram integration receives eligible comments.
6. Comment Classifier identifies customer intent.
7. Reply Guard checks eligibility and duplicates.
8. Instagram Client sends an allowed private reply.
9. Customer sends a follow-up message.
10. Follow-up Handler checks approved product information.
11. Unknown questions are transferred to the shop owner.
12. Lead Logger records the enquiry in Google Sheets.

6. Database and Lead Structure

Google Sheets will be used to maintain customer enquiries.

Suggested columns:

Column| Description
Lead ID| Unique lead identifier
Customer Name| Available customer name
Customer ID| Permitted Instagram identifier
Comment| Original enquiry
Intent| Price, Link, Question, etc.
Product| Product name
Date| Enquiry date
Status| New, Pending, Resolved

7. Backend Architecture

Cloudflare Workers will host the backend automation.

The backend will contain the following modules:

backend/
    src/
        index.js
        commentFetcher.js
        commentClassifier.js
        replyGuard.js
        instagramClient.js
        followUpHandler.js
        leadLogger.js
        factCard.js

    tests/
        classifier.test.js
        replyGuard.test.js
        followUpHandler.test.js

Each module will have a separate responsibility.

8. Security and Privacy

- Store API keys in environment variables or Cloudflare secrets.
- Never expose access tokens in GitHub.
- Use authorized Meta API permissions.
- Avoid unnecessary customer data collection.
- Prevent duplicate automated replies.
- Obtain business-owner permission.
- Follow current Instagram messaging policies.
- Hand uncertain questions to a human.

9. Deployment Architecture

The deployment process:

1. Develop and test code locally in VS Code.
2. Use mock comments to test classification.
3. Configure the Meta Developer App.
4. Connect an eligible Instagram professional account.
5. Configure Cloudflare Workers.
6. Deploy the backend.
7. Configure permitted scheduled processing or webhook handling.
8. Connect Google Sheets.
9. Perform end-to-end testing.
10. Record the final demonstration.

10. Expected Output

The final project will provide:

- Three product advertisement images.
- One 15-second Instagram Reel.
- AI-powered comment classification.
- Permitted automatic private replies.
- Follow-up question handling.
- Human handoff for uncertain questions.
- Google Sheets lead management.
- A deployed and tested backend.
- A shop-owner handover guide.

11. Conclusion

Insta Growth Kit combines AI content creation, natural language understanding, Instagram API integration, backend automation, and lead management.

The objective is to develop a practical and affordable system that helps small businesses convert Instagram engagement into customer enquiries.