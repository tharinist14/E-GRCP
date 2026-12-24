export const loginUser = async ({ email, password }) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (
        email === "admin@incture.com" &&
        password === "admin123"
      ) {
        resolve({
          token: "demo-token",
          user: {
            id: 1,
            name: "Administrator",
            email,
            role: "Administrator",
          },
        });
      } else {
        reject(new Error("Invalid email or password"));
      }
    }, 1000);
  });
};