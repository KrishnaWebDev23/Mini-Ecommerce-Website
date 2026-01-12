import React, { useState } from 'react'
import ContactForm from '../Contact-Components/ContactForm'
import FooterSection from '../Product Components/FooterSection'

const Contact = () => {
  const [contactForm,setContactForm] = useState({fullName:"",email:"",company:"",phone:"",message:""})
  return (
    <div>
          <ContactForm contactForm={contactForm} setContactForm={setContactForm}/>
          <FooterSection />
    </div>
  )
}

export default Contact
