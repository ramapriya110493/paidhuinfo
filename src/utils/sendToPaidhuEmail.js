const PAIDHU_EMAIL = 'info@paidhu.com';
const FORMSUBMIT_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${PAIDHU_EMAIL}`;
const FORMSUBMIT_FILE_ENDPOINT = `https://formsubmit.co/${PAIDHU_EMAIL}`;

export async function sendToPaidhuEmail(subject, payload, attachmentFile = null) {
  if (attachmentFile) {
    const formData = new FormData();
    formData.append('_subject', subject);
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');
    Object.entries(payload).forEach(([key, value]) => {
      formData.append(key, value ?? '');
    });
    formData.append('attachment', attachmentFile);

    const response = await fetch(FORMSUBMIT_FILE_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Submission failed (${response.status})`);
    }
    return response;
  }

  const response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      ...payload,
    }),
  });

  if (!response.ok) {
    throw new Error(`Submission failed (${response.status})`);
  }

  return response.json();
}
