import React, { useState,useEffect } from 'react'

const SizeDetectorCustomHook = () => {
    const [IsMobile,setIsMobile] = useState(window.innerWidth < 768);
    
    useEffect(() => {
      const handleResize = () => setIsMobile(window.innerWidth < 768)
      window.addEventListener('resize', handleResize)
      return () => window.addEventListener('resize', handleResize)
    }, [])
    
  return IsMobile
}

export default SizeDetectorCustomHook