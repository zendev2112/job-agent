import nodemailer from 'nodemailer';

export const buildEmailNotifier = (config) => {
  const { host, port, user, pass, from, to } = config;
  if (!host || !user || !pass || !from || !to) return null;
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass }
  });

  return async (jobs) => {
    if (!jobs.length) return;
    const html = jobs
      .map(
        (j) =>
          `<p><b>${j.title}</b> @ ${j.company || ''}<br/>${j.source || ''}<br/><a href="${j.url}">${j.url}</a></p>`
      )
      .join('');
    await transporter.sendMail({
      from,
      to,
      subject: `New remote frontend roles (${jobs.length})`,
      html
    });
  };
};
