  import React from 'react';
  import { Loader2, Check } from 'lucide-react';




const SubmitButton = ({ isLoading, children }) => {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className={`w-full  mt-4 h-12 rounded-xl font-bold text-white transition-all 
        ${isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 active:scale-95'}
      `}
    >
      {isLoading ? 'Processing...' : children}
    </button>
  );
};

export default SubmitButton;
  // const SubmitButton = ({ isLoading, isSuccess, children }) => {
  //   return (
  //     <div className="flex justify-center w-full mt-6">
  //       <button
  //         type="submit"
  //         disabled={isLoading || isSuccess}
  //         className={`
  //           relative flex items-center justify-center font-bold text-white 
  //           transition-all duration-500 ease-in-out overflow-hidden
  //           ${isSuccess 
  //             ? 'bg-emerald-500 w-12 h-12 rounded-full' 
  //             : isLoading 
  //               ? 'bg-indigo-600 w-12 h-12 rounded-full' 
  //               : 'bg-indigo-600 w-full h-12 rounded-xl hover:bg-indigo-500  shadow-indigo-500/20'
  //           }
  //           ${isLoading || isSuccess ? 'cursor-default' : 'cursor-pointer'}
  //         `}
  //       >
  //         {isSuccess ? (
  //           <Check className="h-6 w-6 text-white animate-in zoom-in duration-300" />
  //         ) : 
  //         isLoading ? (
  //           <Loader2 className="h-6 w-6 text-white animate-spin" />
  //         ) : (
  //           <span className="whitespace-nowrap px-4">
  //             {children}
  //           </span>
  //         )}
  //       </button>
  //     </div>
  //   );
  // };

  // export default SubmitButton;