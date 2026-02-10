import { fibonacci, isPrime, gcd, lcm } from "../utils/math.utils.js";
import { askAI } from "../services/ai.service.js";


const EMAIL = process.env.OFFICIAL_EMAIL || "kishna0800.be23@chitkara.edu.in";


export const healthCheck = (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
};


export const handleBFHL = async (req, res) => {
  try {
    
    const keys = Object.keys(req.body);
    if (keys.length !== 1) {
      throw new Error("Exactly one key is required");
    }

    const key = keys[0];
    const value = req.body[key];
    let data;

    switch (key) {
      case "fibonacci":
        if (!Number.isInteger(value)) {
          throw new Error("Invalid fibonacci input");
        }
        data = fibonacci(value);
        break;

      case "prime":
        if (!Array.isArray(value)) {
          throw new Error("Invalid prime input");
        }
        data = value.filter(isPrime);
        break;

      case "lcm":
        if (!Array.isArray(value)) {
          throw new Error("Invalid lcm input");
        }
        data = value.reduce((a, b) => lcm(a, b));
        break;

      case "hcf":
        if (!Array.isArray(value)) {
          throw new Error("Invalid hcf input");
        }
        data = value.reduce((a, b) => gcd(a, b));
        break;

      case "AI":
        if (typeof value !== "string") {
          throw new Error("Invalid AI input");
        }
        data = await askAI(value);
        break;

      default:
        throw new Error("Invalid key");
    }

    // ✅ SUCCESS RESPONSE (PDF MANDATORY STRUCTURE)
    res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data
    });

  } catch (err) {
    // ✅ ERROR RESPONSE (NO CRASH)
    res.status(400).json({
      is_success: false,
      official_email: EMAIL,
      error: err.message
    });
  }
};