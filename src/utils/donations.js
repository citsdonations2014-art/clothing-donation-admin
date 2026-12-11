export const formatDonationAmount = (donation) => {
  const collected =
    donation.collectedQuantity != null || donation.collectedWeightKg != null;
  const quantity = collected
    ? donation.collectedQuantity
    : donation.estimatedQuantity;
  const weight = collected
    ? donation.collectedWeightKg
    : donation.estimatedWeightKg;

  return [
    quantity != null ? `${quantity} ${quantity === 1 ? "item" : "items"}` : null,
    weight != null ? `${weight} kg` : null,
  ]
    .filter(Boolean)
    .join(" / ");
};
