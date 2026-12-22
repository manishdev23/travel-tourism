
import twilio from 'twilio';

const sendSMS = async ({ phone, otp, purpose }) => {
  const {
    TWILIO_ACCOUNT_SID,
    TWILIO_AUTH_TOKEN,
    TWILIO_PHONE_NUMBER
  } = process.env;

  if (
    !TWILIO_ACCOUNT_SID ||
    !TWILIO_AUTH_TOKEN ||
    !TWILIO_PHONE_NUMBER
  ) {
    throw new Error('Twilio SMS configuration is missing in .env');
  }

  if (!phone || !otp) {
    throw new Error('Mobile number or OTP is missing.');
  }

  const client = twilio(
    TWILIO_ACCOUNT_SID,
    TWILIO_AUTH_TOKEN
  );

  const message = await client.messages.create({
    body: `Your Travel & Tourism ${purpose} OTP is ${otp}. It expires in 5 minutes. Do not share this OTP.`,
    from: TWILIO_PHONE_NUMBER,
    to: phone
  });

  console.log('SMS sent successfully. Message SID:', message.sid);

  return message;
};

export default sendSMS;
