const User = require("../models/User");

/**
 * USER CONTROLLER
 * Handles user profile operations
 */
const getProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching profile",
      error: error.message,
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const {
      income,
      monthlyExpenses,
      rent,
      assets,
      liabilities,
      riskProfile,
      goals,
    } = req.body;

    // Update user profile
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        income: income || undefined,
        monthlyExpenses: monthlyExpenses || undefined,
        rent: rent || undefined,
        assets: assets || undefined,
        liabilities: liabilities || undefined,
        riskProfile: riskProfile || undefined,
        goals: goals || undefined,
      },
      { new: true, runValidators: true }
    ).select("-password");

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({
      success: false,
      message: "Error updating profile",
      error: error.message,
    });
  }
};

const linkPartner = async (req, res) => {
  try {
    const { partnerId, partnerName } = req.body;
    const userId = req.userId;

    if (!partnerId) {
      return res.status(400).json({
        success: false,
        message: "Partner ID is required",
      });
    }

    // Find both users
    const user = await User.findById(userId);
    const partner = await User.findById(partnerId);

    if (!user || !partner) {
      return res.status(404).json({
        success: false,
        message: "User or partner not found",
      });
    }

    // Link users
    user.partnerId = partnerId;
    user.partnerName = partnerName || partner.name;
    user.role = "couple";
    await user.save();

    partner.partnerId = userId;
    partner.partnerName = user.name;
    partner.role = "couple";
    await partner.save();

    res.status(200).json({
      success: true,
      message: "Partners linked successfully",
      data: {
        userId: user._id,
        partnerId: partner._id,
        partnerName: partner.name,
      },
    });
  } catch (error) {
    console.error("Link partner error:", error);
    res.status(500).json({
      success: false,
      message: "Error linking partner",
      error: error.message,
    });
  }
};

module.exports = { getProfile, updateProfile, linkPartner };
