import { useState } from "react"
import LoginPage from "../User-Account Components/LoginPage"
import SignUpPage from "../User-Account Components/SignUpPage"
import LeftDesignPanel from '../User-Account Components/LeftDesignPanel'
import FooterSection from '../Product Components/FooterSection'

const UserAccount = () => {
  const [showPage,setShowPage] = useState(true)
  return (
  <>
    <div className="flex items-center justify-center py-8 px-4">
      <div  className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 rounded-xl border border-gray-200 shadow-xl overflow-hidden">
           <LeftDesignPanel />
           {showPage ? <LoginPage showPage={showPage} setShowPage={setShowPage} /> : <SignUpPage showPage={showPage} setShowPage={setShowPage} />}
      </div>
    </div>
    <FooterSection />
  </>  
  )
}

export default UserAccount