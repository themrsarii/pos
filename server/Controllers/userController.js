import { userModel } from "../models/userModel.js";
import bcrypt from "bcrypt";
export const registerUser = async (req, res) => {
  const { businessName, businessType, email, password, phone } = req.body;

  if (!businessName || !businessType || !email || !password || !phone) {
    res.status(400);
    throw new Error("Please fill all the fields");
  }

  const checkUser = await userModel.findOne({
    $or: [{ email }, { phone }],
  });

  if (checkUser) {
    res.status(401);

    throw new Error("Account Already Exists!");
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const createdUser = await userModel.create({
    businessName,
    businessType,
    email,
    password: hashPassword,
    phone,
  });

  res.send(createdUser);
};
export const loginUser = async (req, res) => {

  const { m_mail, password } = req.body;
  

  const checkAccount = await userModel.findOne({
    $or: [{ email: m_mail }, { phone: m_mail }],
  });

  if (!checkAccount) {
    res.status(404);
    throw new Error("User not found");
  }

  if (await bcrypt.compare(password,checkAccount.password)) {
    res.send(checkAccount);
  } else {
    res.status(401);
    throw new Error("invalid passwod");
  }
};
