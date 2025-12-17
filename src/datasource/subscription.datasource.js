import Subscription from "../models/Subsription.model.js";

export const findActiveSubscriptionByUserId = async (userId) => {
  return await Subscription.findOne({
    'createdBy._id': userId,
  });
};

export const createSubscription = async (subscriptionData) => {
  return await Subscription.create(subscriptionData)
};

export const updateSubscription = async (subscriptionId, updateData) => {
  return await subscription.updateData(
    { _id: subscriptionId},
    { $set: updateData}
  );
};

export const updateSubscriptionByUserId = async (userId, updateData) => {
  return await Subscription.updateOne(
    {'createdBy._id': userId, isActive: true},
    updateData
  );
};

export const findSubscriptionsByUserId = async (userId) => {
  return await Subscription.find({ 'createdBy._id': userId });
};

  
export const findSubscriptionsExpiringSoon = async () => {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);

  tomorrow.setHours(0, 0, 0, 0);
  const tomorrowEnd = new Date(tomorrow);
  tomorrowEnd.setHours(23, 59, 59, 999);
  
  return await Subscription.find({
    isActive: true,
    expiredAt: {
      $gte: tomorrow,
      $lte: tomorrowEnd,
    }
  });
};


export const findJustExpiredSubscriptions = async () => {
  const now = new Date();
  
  return await Subscription.find({
    expiredAt: {
      $lt: now,
    },
    expiredEmailCount: {
      $lt: 7,
    }
  });
};