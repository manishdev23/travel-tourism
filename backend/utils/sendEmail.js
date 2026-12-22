const sendEmail = async ({ email, purpose, ip }) => {
  const secretKey = process.env.SIGNOPS_SECRET_KEY;

  if (!secretKey) {
    throw new Error('SIGNOPS_SECRET_KEY is missing in backend .env');
  }

  if (!email) {
    throw new Error('Email address is required.');
  }

  const response = await fetch(
    'https://api.signops.dev/v1/otp/send',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email,
        app_name: 'Travel & Tourism',
        ip
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error('SignOps send error:', data);

    throw new Error(
      data?.error?.message || 'Unable to send Gmail OTP.'
    );
  }

  if (!data.otp_id) {
    console.error('SignOps response:', data);
    throw new Error('SignOps did not return an OTP ID.');
  }

  return data.otp_id;
};

export default sendEmail;