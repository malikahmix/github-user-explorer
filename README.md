 Task : GitHub User Explorer
Objective

Create a web application that fetches GitHub user data.

Features
Search GitHub User
Show profile details
Show repositories
Filter repositories by language
Sort repositories by stars
Show loading state
Show error handling
Debounced search input
 
 -----------------------------------------------
 im converting this task into 4 diff modules

 Module Number 1)--------->
            Module 1:
     ->Website ka (HTML Layout).
     ->two main functions Debounce and Custom Error

 Module 2)--------->Data Fetching and State Management
Integration of the native fetch API along with async/await syntax to communicate with GitHub endpoints.
Retrieving the targeted user's profile information and raw repository dataset dynamically.
Storing the fetched repository data into a global state variable (globalRepos) 
to prevent redundant network requests.

Module 3)---------> Unique Data Extraction and UI Rendering
Parsing the repository dataset using the native JavaScript Set class to isolate a unique 
list of programming languages.
Running .forEach loop over the extracted languages to programmatically build new HTML <option> elements.
Utilizing the appendChild method to insert options into the dropdown box and executing classList.remove('hidden') to display controls upon success.

Module 4)--------->Live Data Processing (Filter and Sort)
Creating an independent shallow copy of the dataset (processedRepos) using the array spread operator
 [...] to preserve the original raw data.
Intercepting active dropdown values to check for target conditions (such as checking 
if selectedSort === 'stars-desc').
Reading the default GitHub property key stargazers_count to reorder the repositories
 array instantly and render the final filtered view.
            

