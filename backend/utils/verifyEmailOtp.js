const verifyEmailOtp = async ({ otpId, code }) => {
  const secretKey = process.env.SIGNOPS_SECRET_KEY;

  if (!secretKey) {
    throw new Error('SIGNOPS_SECRET_KEY is missing in backend .env');
  }

  if (!otpId || !code) {
    throw new Error('OTP ID and OTP code are required.');
  }

  const response = await fetch(
    'https://api.signops.dev/v1/otp/verify',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        otp_id: otpId,
        code: String(code)
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error('SignOps verification error:', data);

    throw new Error(
      data?.error?.message || 'SignOps OTP verification failed.'
    );
  }

  return data.valid === true;
};

export default verifyEmailOtp;