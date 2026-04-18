const User = require('../models/User');

exports.completeOnboarding = async (req, res, next) => {
    try {
        const { baseCurrency, incomeType, monthlyIncome } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            req.user._id,
            {
                baseCurrency,
                incomeType,
                monthlyIncome,
                onboardingCompleted: true
            },
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            status: 'success',
            data: {
                user: updatedUser
            }
        });
    } catch (err) {
        res.status(400).json({
            status: 'fail',
            message: err.message
        });
    }
};

exports.getMe = (req, res, next) => {
    res.status(200).json({
        status: 'success',
        data: {
            user: req.user
        }
    });
};
