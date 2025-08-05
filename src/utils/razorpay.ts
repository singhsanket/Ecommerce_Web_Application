//load the razor pay script without this the razorpay index cant open
export const LoadRazorpayScript = () => {
  return new Promise((resolve) => {
     // If already loaded, skip appending again
    if (document.getElementById("razorpay-script")) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};
