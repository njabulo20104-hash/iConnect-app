// Base44 API client
export const base44 = {
  // Mock base44 client - replace with actual base44 SDK
  query: (key, fn, options) => {
    return {
      data: null,
      isLoading: false,
      error: null,
      refetch: () => {}
    };
  },
  
  // Add other base44 methods as needed
  mutate: () => {},
  invalidateQueries: () => {}
};