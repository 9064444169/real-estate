import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Contact = () => {
     const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", import.meta.env.VITE_FORM_API);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Thanks for contacting us. We will get back to you soon.");
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message || "Something went wrong!")
      setResult("");
    }
  };
  return (
    <div className='text-center p-6 py-10 lg:px-32 w-full overflow-hidden' id="Contact">
       <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Contact <span className=' text-blue-600 underline underline-offset-4 decoration-1 under font-light'>With Us</span></h1>
        <p className='text-gray-500 text-center mb-8 max-w-80 mx-auto'>Have questions or want to get in touch? We'd love to hear from you!</p>

        <form onSubmit={onSubmit} className='max-w-2xl mx-auto text-gray-600 pt-8'>
            <div className='flex flex-wrap'>
                <div className='w-full md:w-1/2 text-left'>
                    Your Name
                <input type="text" placeholder='Enter your Name' name="Name" className='w-full rounded py-3 px-4 mt-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black-500 focus:border-black-500' required />
                </div>
                <div className='w-full md:w-1/2 text-left md:pl-4'>
                    Your Email
                <input type="email" placeholder='Enter your Email' name="Email" className='w-full rounded py-3 px-4 mt-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black-500 focus:border-black-500' required />
                </div>
            </div>
            <div className='my-6 text-left'>
                    Your Mobile Number
                <input type="tel"  maxlength="10"   pattern="[6-9]{1}[0-9]{9}" placeholder='Enter your Mobile Number' name="Mobile" className='w-full rounded py-3 px-4 mt-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black-500 focus:border-black-500' required />
            </div>

            <div className='my-6 text-left'>
                Message
                <textarea className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none' name="Message" placeholder='Message for Enquiry' required></textarea>
            </div>
            <button type="submit" className='bg-blue-600 text-white py-3 px-6 rounded hover:bg-white hover:text-black border border-gray-300'>{result ? result : "Send Message"}</button>
        </form>
    </div>
  )
}

export default Contact
