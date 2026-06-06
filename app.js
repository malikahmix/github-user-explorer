import { debounce } from './utils.js'
import { createGitHubError } from './utils.js'

const searchInput = document.getElementById('searchInput')
const loading = document.getElementById('loading')
const errorBox = document.getElementById('errorBox')
const profileCard = document.getElementById('profileCard')
const controls = document.getElementById('controls')
const langFilter = document.getElementById('langFilter')
const starSort = document.getElementById('starSort')

// Global variables taaki data har jagah use ho sake
let globalProfile = null
let globalRepos = []

// [Network Bridge]
async function fetchGitHubData(username) {
  errorBox.classList.add('hidden')
  profileCard.classList.add('hidden')
  controls.classList.add('hidden') // Hide controls on new search
  loading.hidden = false

  try {
    const profileResponse = await fetch(`https://api.github.com/users/${username}`)
    if (!profileResponse.ok) {
      throw createGitHubError("Not such user exist!", profileResponse.status)
    }
    const reposResponse = await fetch(`https://api.github.com/users/${username}/repos`)

    globalProfile = await profileResponse.json()
    globalRepos = await reposResponse.json()

    // Filter dropdown ko languages se bharo
    populateLanguages(globalRepos)
    
    // Reset dropdown values for new search
    langFilter.value = "all"
    starSort.value = "default"

    // Render UI
    renderUI()
    controls.classList.remove('hidden') // Show controls on success

  } catch (error) {
    errorBox.textContent = `${error.message} (Status: ${error.status || 'Network Error'})`
    errorBox.classList.remove('hidden')
  } finally {
    loading.hidden = true
  }
}

// [Languages Dropdown Generator]
function populateLanguages(repos) {
  // Purane options saaf karo, sirf "All Languages" rehne do
  langFilter.innerHTML = '<option value="all">All Languages</option>'
  
  // Har repo ki language nikal kar unique languages ka set banaya
  const languages = new Set()
  repos.forEach(repo => {
    if (repo.language) {
        languages.add(repo.language)}
  })

  // Dropdown mein options add karo
  languages.forEach(lang => {
    const option = document.createElement('option')
    option.value = lang
    option.textContent = lang
    langFilter.appendChild(option)//parentElement.appendChild(childElement) //parent tak gya child sy
  })
}

// [The Combined Painter Function]
function renderUI() {
  if (!globalProfile) return

  let processedRepos = [...globalRepos]  //creat a fresh new copy of repos by spread opr

  // 1..... Filtring the specific lang
  const selectedLang = langFilter.value
  if (selectedLang !== 'all') {
    processedRepos = processedRepos.filter(repo => repo.language === selectedLang)
  }

  // 2.,... Sorting
  const selectedSort = starSort.value
  if (selectedSort === 'stars-desc') {
    processedRepos.sort((a, b) => b.stargazers_count - a.stargazers_count)
  }

  // Top 4 repositories nikalna after filter/sort
  const topRepos = processedRepos.slice(0, 4)

  const reposHTML = topRepos.map(repo => `
    <a href="${repo.html_url}" target="_blank" 
       class="inline-block bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1.5 rounded transition-colors duration-200">
      ${repo.name} ${repo.stargazers_count > 0 ? `⭐${repo.stargazers_count}` : ''}
    </a>
  `).join('')

  profileCard.innerHTML = `
    <div class="flex items-center gap-4 mb-4">
      <img src="${globalProfile.avatar_url}" alt="${globalProfile.name}" class="w-16 h-16 rounded-full border-2 border-blue-500">
      <div>
        <h2 class="text-lg font-bold text-gray-800">${globalProfile.name || globalProfile.login}</h2>
        <p class="text-sm text-gray-600 leading-tight">${globalProfile.bio || 'No bio available'}</p>
      </div>
    </div>
    
    <div class="flex justify-between bg-white p-3 rounded border border-gray-100 text-xs text-gray-700 mb-4 font-semibold">
      <span>Followers: <span class="text-blue-600">${globalProfile.followers}</span></span>
      <span>Following: <span class="text-blue-600">${globalProfile.following}</span></span>
      <span>Repos: <span class="text-blue-600">${globalProfile.public_repos}</span></span>
    </div>
    
    <div>
      <h3 class="text-sm font-bold text-gray-700 mb-2">Top Projects (${processedRepos.length}):</h3>
      <div class="flex flex-wrap gap-2">
        ${reposHTML || '<p class="text-xs text-gray-500">No repositories found.</p>'}
      </div>
    </div>
  `

  profileCard.classList.remove('hidden')
}

// [Event Listeners for Filter and Sort]
langFilter.addEventListener('change', renderUI)
starSort.addEventListener('change', renderUI)

// [Cleanup Crew & Debounce Wrapper]
const debouncedSearch = debounce((event) => {
  const username = event.target.value.trim()
  
  if (!username) {
    loading.hidden = true 
    errorBox.classList.add('hidden')
    profileCard.classList.add('hidden')
    controls.classList.add('hidden') // Hide controls on empty input
    globalProfile = null
    globalRepos = []
    return
  }
  
  fetchGitHubData(username)
}, 3000)

searchInput.addEventListener('input', debouncedSearch)