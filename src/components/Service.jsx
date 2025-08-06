import { Headphones, LucideFastForward, VerifiedIcon } from 'lucide-react'
import React from 'react'

const Service = () => {
  return (
    <div>
        <div className="bg-buttons px-4 py-8">
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-0 items-center justify-around">
                {/* 7 day return div */}
                <div className="flex flex-col justify-center items-center gap-1 sm:gap-2">
                        <div className="flex justify-center items-center">
                            <LucideFastForward color='white' size={50}/>
                        </div>
                        <div className="text-xl font-bold text-white">
                            Easy Exchange Policy
                        </div>
                        <div className="text-lg font-semibold text-gray-200">
                            We offer hassle free exchange policy
                        </div>
                        
                </div>

                {/* 7 day return policy */}

                <div className="flex flex-col justify-center items-center text-center gap-2">
                        <div className="flex justify-center items-center">
                            <VerifiedIcon color='white' size={50}/>
                        </div>
                        <div className="text-xl font-bold text-white">
                            7 day return policy
                        </div>
                        <div className="text-lg font-semibold text-gray-200">
                            We provide 7 days free return policy
                        </div>
                        
                </div>

                {/* customr support */}

                <div className="flex flex-col justify-center items-center text-center gap-2">
                        <div className="flex justify-center items-center">
                            <Headphones color='white' size={50}/>
                        </div>
                        <div className="text-xl font-bold text-white">
                            Best customer Support
                        </div>
                        <div className="text-lg font-semibold text-gray-200">
                            we provide 24/7 customer support
                        </div>
                        
                </div>
            </div>
        </div>
    </div>
  )
}

export default Service;