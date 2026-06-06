
export function createGitHubError(message, status) {
  const error = new Error(message) 
  error.name = "GitHubError"         
  error.status = status            
  return error                      
}

export function debounce(callbackFunc, delayTime) {
  let timerId                       // Timer ki ID ko yaad rakhne ke liye variable
  
  return function(...args) {        // Ek naya function return ho raha hai jo input field par chalega
    clearTimeout(timerId)           // Agar koi purana timer chal raha ho, toh use foran (cancel) 
    
    timerId = setTimeout( () => {    // Ek bilkul naya fresh timer shuru kiya
      callbackFunc(...args)   //wohi bina naam wala function jo as an argument pass ho kr aya hai jb Debounce ka fun call kiya tha
                              //or isky args jo hain wo spread opr k through 
    }, delayTime )
  }
}