
import { generateOTP } from "../services/otpService.js";
import { sendOTPSchema } from "../validators/surveySchema.js";
import { sendSMS } from "../services/smsService.js";

export async function sendOTP(req, res) {

    const parsed = sendOTPSchema.safeParse(req.body);

    if (!parsed.success) {
        return res.status(400).json({
            success: false,
            message: "Invalid phone number"
        });
    }

    const { phoneNumber } = parsed.data;

    const otp = generateOTP(phoneNumber);

    try {

        await sendSMS(phoneNumber, otp);

        return res.status(200).json({
            success: true,
            message: "OTP sent successfully"
        });

    } catch (error) {

        console.error("SMS delivery failed:", error.message);

        return res.status(502).json({
            success: false,
            message: "Unable to send OTP"
        });
    }
}
