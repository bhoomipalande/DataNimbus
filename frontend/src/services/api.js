const BASE_URL = "http://localhost:5001";

export const uploadFile = async (formData) => {
  const response = await fetch(`${BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  return response.json();
};