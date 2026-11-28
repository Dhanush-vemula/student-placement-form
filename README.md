# Final Year Student Placement Registration Form

A two-page Google Form built with Google Apps Script to collect final year students' details for job opportunities.

## Features
- Page 1: personal and education details
- Page 2: skills, job preference, PDF resume upload and declaration
- Validation for email, phone number, marks
- Responses saved to a Google Sheet
- Automatic confirmation email

## Setup
1. Open https://script.google.com and create a new project.
2. Paste the contents of `Code.gs` and save.
3. Select `createJobForm`, click Run and allow the permissions.
4. Open the links shown in the execution log.

Run it only once. Each run creates a new form and sheet.

## Add the resume question manually
1. On page 2, add a question above **Declaration** titled **Resume (PDF)**.
2. Choose **File upload**.
3. Allow only **PDF**, 1 file, maximum 10 MB.
4. Turn on **Required**.
