// Utility functions
export const createPageUrl = (pageName, params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  return `/${pageName}${queryString ? `?${queryString}` : ''}`;
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};