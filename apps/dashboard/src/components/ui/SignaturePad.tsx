'use client'
import React, { useRef } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { useState } from 'react';
import Delete from '@/assets/icons/Delete';

import image from '@/assets/images/contract_picture.png'
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const SignaturePad: React.FC = () => {
  const [trimmedDataURL, setTrimmedDataURL] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [signatureDate, setSignatureDate] = useState<string | null>(null);
  const sigCanvas = useRef<SignatureCanvas>(null);

  const route = useRouter()

  const clearSignature = () => {
    sigCanvas.current?.clear();
    setTrimmedDataURL(null);
    setSignatureDate(null);
  };

  const saveSignature = () => {
    if (sigCanvas.current?.isEmpty()) {
      alert("Please provide a signature first.");
      return;
    }
    const signatureData = sigCanvas.current?.getTrimmedCanvas().toDataURL('image/png');
    setStep(1)
    if (signatureData) {
      setTrimmedDataURL(signatureData);
      setSignatureDate(new Date().toLocaleString());
    } else {
      alert("Failed to generate signature data.");
    }
  };

  return (
    <div className="flex flex-col items-center w-full  ">
      {step === 0 ? (
        <SignatureCanvas
          ref={sigCanvas}
          penColor="black"
          canvasProps={{
            width: 800,
            height: 300,
            className: 'bg-grey-scale-50 ',
          }}
        />
      ) : step === 1 ? (
        <div className="bg-grey-scale-50 flex items-center justify-center rounded-2xl p-4 w-full ">
          <div className='flex flex-col items-center rounded bg-white relative'>
            <Image alt='' src={image} />
            <div className='absolute bottom-16 right-16'>

              <div className='flex items-center gap-4 relative border-4 border-primary-500 rounded-lg p-2'>
                <img
                  src={trimmedDataURL ? trimmedDataURL : ''}
                  alt="signature"
                  style={{ width: '100px', height: '50px' }}
                />
                <div className="flex gap-4 cursor-pointer absolute -top-3 -left-3 mouse-over">
                  <Delete className='w-6 h-6 bg-red p-1 rounded-full ' onClick={clearSignature} />
                </div>
              </div>

            </div>
          </div>
        </div>
      ) : ''}
      <div className="mt-4">
        <div className='flex items-center gap-4'>
          {step === 1 && <button onClick={() => setStep(0)} className="bg-grey-scale-200 w-[250px] mouse-over py-3 px-7 text-grey-500 text-base font-urbanist font-semibold rounded-2xl">
            Précèdent
          </button>}
          <button onClick={() => {
            if (step === 0) {
              saveSignature()
            } else {
              route.push('/')
            }
          }} className="bg-grey-scale-900 w-[250px] mouse-over py-3 px-7 text-white text-base font-urbanist font-semibold rounded-2xl">
            Continuer
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignaturePad;
