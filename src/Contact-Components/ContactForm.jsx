import {ToastContext} from '../ToastContext'
import { useContext } from 'react'

export default function ContactForm({contactForm,setContactForm}) {
  const {showToast} = useContext(ToastContext)

  const isContactFormValid = () => {
    if(!contactForm.fullName.trim() && !contactForm.email.trim() && !contactForm.message.trim()) {
       return showToast("Please fill the form for Contact Us","warning")
    }
    if(!contactForm.fullName.trim()) {
      return showToast("Please enter your full name","error")
    } else if (!contactForm.email.trim()) {
      return showToast("Please enter your email","error")
    } else if (!contactForm.message.trim()) {
      return showToast("Please enter your message","error")
    }
    setContactForm({fullName:"",email:"",company:"",phone:"",message:""})
    showToast("Your message has been sent successfully","success")
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center md:p-8 mb-15">
      <div className="max-w-7xl w-full space-y-6 animate-[fadeIn_0.5s_ease] p-4">

        {/* Header card */}
        <div className="rounded-xl shadow-sm bg-white border border-gray-300">
          <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* heading text */}
            <div className="lg:col-span-2 space-y-3">
              <h1 className="text-3xl md:text-4xl font-bold">
                We’d love to hear from you
              </h1>
              <p className="text-slate-700 max-w-xl">
                Fill out the form below and our team will get in touch. You can also reach us directly using the contact info.
              </p>
            </div>

            {/* contact info */}
            <div className="grid gap-3">

              <div className="flex items-start gap-3 p-3 rounded-md border border-gray-400 bg-[#003D29] text-white">
                <span className="text-xl">📧</span>
                <span className="text-md">support@ministore-demo.com</span>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-md border border-gray-400 bg-[#003D29] text-white">
                <span className="text-xl">📞</span>
                <span className="text-md">+1 (415) 555-2843</span>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-md border border-gray-400 bg-[#003D29] text-white">
                <span className="text-xl">📍</span>
                <span className="text-md">742 Evergreen Terrace, Springfield, USA</span>
              </div>

            </div>
          </div>
        </div>


        {/* form card */}
        <div className="rounded-xl shadow-sm bg-white border border-gray-300">
          <div className="p-6 md:p-10">

            <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* full name */}
              <div className="space-y-1">
                <label className="text-md font-medium">Full name</label>
                <input
                  value={contactForm.fullName}
                  onChange={(e) => setContactForm({...contactForm, fullName:e.target.value})}
                  placeholder="Emma Thompson"
                  className="w-full mt-1 border-gray-500 border rounded-md h-13 px-4 py-5 bg-transparent outline-none"
                />
              </div>

              {/* email */}
              <div className="space-y-1">
                <label className="text-md font-medium">Email address</label>
                <input
                  value={contactForm.email}
                  onChange={(e) => setContactForm({...contactForm, email:e.target.value})}
                  type="email"
                  placeholder="emma.thompson@example.com"
                  className="w-full mt-1 border-gray-500 border rounded-md h-13 px-4 py-5 bg-transparent outline-none"
                />
              </div>

              {/* company */}
              <div className="space-y-1">
                <label className="text-md font-medium">Company (optional)</label>
                <input
                  value={contactForm.company}
                  onChange={(e) => setContactForm({...contactForm, company:e.target.value})}
                  placeholder="Company name"
                  className="w-full mt-1 border-gray-500 border rounded-md h-13 px-4 py-5 bg-transparent outline-none"
                />
              </div>

              {/* phone */}
              <div className="space-y-1">
                <label className="text-md font-medium">Phone (optional)</label>
                <input
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({...contactForm, phone:e.target.value})}
                  type="tel"
                  placeholder="+1 (415) 555-2843"
                  className="w-full mt-1 border-gray-500 border rounded-md h-13 px-4 py-5 bg-transparent outline-none"
                />
              </div>

              {/* message */}
              <div className="space-y-1 md:col-span-2">
                <label className="text-md font-medium">Message</label>
                <textarea
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message:e.target.value})}
                  rows={6}
                  placeholder="Tell us how we can help"
                  className="w-full mt-1 border-gray-500 border rounded-md p-4 bg-transparent outline-none resize-none"
                />
              </div>

              {/* checkbox + button */}
              <div className="md:col-span-2 flex flex-col sm:flex-row gap-4 sm:items-center justify-between">

                <label className="flex items-start gap-2 text-sm text-gray-900">
                  <input type="checkbox" className="mt-1 h-4 w-4 rounded border" />
                  Email me about product updates and announcements
                </label>

                <button
                  type="submit"
                  onClick={isContactFormValid}
                  className="rounded-md h-11 px-10 font-semibold bg-[#003D29] text-white cursor-pointer"
                >
                  
                  Submit
                </button>

              </div>
            </form>

          </div>
        </div>

      </div>
    </div>
  );
}
