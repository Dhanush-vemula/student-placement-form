/**
 * Final Year Student Placement Registration Form
 * Run createJobForm() once. It builds the form, links a response sheet
 * and turns on confirmation emails.
 */
function createJobForm() {
  var form = FormApp.create('Final Year Student Placement Registration Form');
  form.setDescription('For final year students seeking job opportunities. Questions marked * are compulsory.')
      .setProgressBar(true)
      .setConfirmationMessage('Thank you! Your details have been submitted. Please check your email.');

  // Page 1: Personal and education details
  addText(form, 'Full Name', true);
  addText(form, 'Email', true, FormApp.createTextValidation()
      .requireTextIsEmail().setHelpText('Enter a valid email address.').build());
  addText(form, 'Phone Number', true, FormApp.createTextValidation()
      .requireTextMatchesPattern('^[0-9]{10}$').setHelpText('Enter exactly 10 digits.').build());
  addText(form, 'College Name', true);
  addText(form, 'Degree and Branch', true);
  form.addListItem().setTitle('Year of Passing')
      .setChoiceValues(['2022', '2023', '2024', '2025', '2026', '2027', '2028', '2029', '2030'])
      .setRequired(true);
  addText(form, 'CGPA or Percentage', true, FormApp.createTextValidation()
      .requireNumberBetween(0, 100).setHelpText('Enter a number, for example 8.2 or 75.').build());
  form.addMultipleChoiceItem().setTitle('Active Backlogs')
      .setChoiceValues(['None'])
      .showOtherOption(true)
      .setRequired(true);

  // Page 2: Skills and job preference
  form.addPageBreakItem().setTitle('Skills and Job Preference');
  form.addCheckboxItem().setTitle('Skills')
      .setChoiceValues(['Java', 'Python', 'JavaScript', 'SQL', 'MS Excel',
                        'Digital Marketing', 'Communication'])
      .showOtherOption(true)
      .setRequired(true);
  form.addListItem().setTitle('Preferred Job Role')
      .setChoiceValues(['Software Developer', 'Data Analyst', 'Marketing Executive',
                        'Business Associate', 'Any Suitable Role'])
      .setRequired(true);
  addText(form, 'Preferred Job Location', true);
  // Resume (PDF): add this "File upload" question manually before Declaration.
  // Apps Script cannot create file upload questions. See README.md.
  form.addCheckboxItem().setTitle('Declaration')
      .setChoiceValues(['I confirm that the details given above are true.'])
      .setRequired(true);

  // Save responses in a Google Sheet
  var sheet = SpreadsheetApp.create('Placement Registration Responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  // Send an email after every submission
  ScriptApp.newTrigger('sendConfirmationEmail').forForm(form).onFormSubmit().create();

  if (form.supportsAdvancedResponderPermissions()) {
    form.setPublished(true);
  }

  Logger.log('Edit form: ' + form.getEditUrl());
  Logger.log('Share this link: ' + form.getPublishedUrl());
  Logger.log('Response sheet: ' + sheet.getUrl());
}

function sendConfirmationEmail(e) {
  var answers = {};
  e.response.getItemResponses().forEach(function (r) {
    answers[r.getItem().getTitle()] = r.getResponse();
  });

  MailApp.sendEmail(
    answers['Email'],
    'Placement registration received',
    'Dear ' + answers['Full Name'] + ',\n\n' +
    'We have received your registration for the role: ' +
    answers['Preferred Job Role'] + '.\n\nThank you.'
  );
}

function addText(form, title, required, validation) {
  var item = form.addTextItem().setTitle(title).setRequired(required);
  if (validation) item.setValidation(validation);
  return item;
}

function addChoice(form, title, choices) {
  return form.addMultipleChoiceItem().setTitle(title)
      .setChoiceValues(choices).setRequired(true);
}
