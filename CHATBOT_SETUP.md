# SheCanScan Q&A chatbot

The site includes a keyword-matching chatbot that runs in the visitor's browser. It does not call an AI service, send chat messages to a server, or retain conversation history. Answers are bundled with the static site.

## Update answers in Excel

1. Open `src/data/chatbot-knowledge.xlsx` and edit the **Answers** worksheet.
2. Add one question and answer per row. Put alternative English, Hindi, or Hinglish terms in **Keywords**, separated by commas.
3. Set **Active** to `Yes` to publish an answer or `No` to keep it out of the chatbot. Set **Suggested** to `Yes` to show it as a quick question when the chatbot opens.
4. Keep an active row with **Category** set to `Fallback`; it is shown when no keywords match.
5. Save the workbook and run:

   ```bash
   npm.cmd run sync-chatbot
   ```

6. Run `npm run dev` to preview the change or `npm run build` to create the static export. Commit the workbook and the regenerated `src/data/chatbot-knowledge.json` together.

The command above is for Windows PowerShell. In Command Prompt, macOS, or Linux, use `npm run sync-chatbot`. The sync command uses Python 3's standard library; it does not require an additional npm package. Links can be site paths such as `/contact/` or full `https://` URLs. Leave both link cells empty when an answer needs no link.

## Answer matching and safety

The chatbot scores normalized keywords and returns the highest matching active answer. It is a fixed Q&A tool, not a medical assistant and not generative AI. If no keyword scores strongly enough, it shows the workbook's fallback answer.

Only add owner-approved public information. Do not put personal or patient data in the workbook. Do not use chatbot answers to diagnose symptoms, recommend tests or treatment, or interpret results. Review medical and business answers before publishing.
