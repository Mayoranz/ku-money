import SubscriptionPackage from "../models/SubsriptionPackage.model.js";

export const findPackageById = async (packageId) => {
  return await  SubscriptionPackage.findById(packageId);
};

export const findPackageByName = async (packageName) => {
  return await SubscriptionPackage.findOne({ package: packageName });
};

export const findAllPackages = async () => {
  return await SubscriptionPackage.find();
};

