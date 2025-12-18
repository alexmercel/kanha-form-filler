let preloadedData = [];

// Add your license keys here for friends (SHA-256 hashed for security)
const validKeys = [
  'a2f7c3b8e9d4f1a6b5c8d7e0f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1', // 
  'dd81907667f92a64cce4d8a217347deb0ef36a7d370d42996e5ef9dbbb13429a', // 
  '52bb45ab21d97ac70eec6f111d07849389bf7eee81d6b4fa91a74058fad45576', // 
  '6b1f149c51236b1135e8c4c94168689c54c4f933765a48f1c2d8cbd122a73edd', // 
  'b2e4473a2f5f6f5f3b92b6201ab3140ebcba7ef68b86683a7877624d869a83bd', // 
  'afb479385139734819c49bd116500a1b2452773b5f7d4f4d124f154be69d2a4c', // 
  '079033cbe5b2e38d270512636cb8a1cd038c7e86a7befcdfd87793c56730a03c'  // 
]; // Replace with actual SHA-256 hashes of your keys

const MAX_USES = 10; // Maximum uses per license key

async function hashKey(key) {
  const encoder = new TextEncoder();
  const data = encoder.encode(key);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

chrome.storage.local.get(['touristData'], function(result) {
  preloadedData = result.touristData || [];
  if (preloadedData.length === 0) {
    // Fallback to data.json if storage is empty
    fetch(chrome.runtime.getURL('data.json'))
      .then(response => response.json())
      .then(data => preloadedData = data)
      .catch(err => console.error('Failed to load data.json:', err));
  }
});

document.getElementById('fillBtn').addEventListener('click', async () => {
  const key = document.getElementById('licenseKey').value;
  const hashedKey = await hashKey(key);
  if (!validKeys.includes(hashedKey)) {
    alert('Invalid license key. Please enter a valid key to use the extension.');
    return;
  }

  // Check and increment usage count
  chrome.storage.local.get(['usageCounts'], function(result) {
    let counts = result.usageCounts || {};
    const currentCount = counts[hashedKey] || 0;
    if (currentCount >= MAX_USES) {
      alert(`License key usage limit of ${MAX_USES} exceeded.`);
      return;
    }

    // Proceed with filling
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      chrome.tabs.sendMessage(tabs[0].id, {action: 'fillForm', data: preloadedData}, function(response) {
        if (chrome.runtime.lastError) {
          console.error('Message send failed:', chrome.runtime.lastError);
          alert('Failed to communicate with the page. Make sure you\'re on the correct booking page.');
          return;
        }
        if (response && response.success) {
          // Increment count only on successful fill
          counts[hashedKey] = currentCount + 1;
          chrome.storage.local.set({usageCounts: counts});
          alert(`Form filled successfully! ${response.filledCount || 'Fields'} filled in ${response.rowsFilled || 'rows'}.`);
        } else {
          alert('Form filling failed: ' + (response ? response.error : 'Unknown error'));
        }
      });
    });
  });
});

document.getElementById('licenseKey').addEventListener('input', () => {
  document.getElementById('actionButtons').style.display = 'none';
  document.getElementById('validationSection').style.display = 'block';
});

document.getElementById('validateBtn').addEventListener('click', async () => {
  const key = document.getElementById('licenseKey').value;
  if (!key) {
    alert('Please enter a license key.');
    return;
  }
  const hashedKey = await hashKey(key);
  if (!validKeys.includes(hashedKey)) {
    alert('Invalid license key.');
    return;
  }
    // Valid key, show buttons
    document.getElementById('actionButtons').style.display = 'flex';
    document.getElementById('validationSection').style.display = 'none';
});

document.getElementById('editBtn').addEventListener('click', () => {
  chrome.tabs.create({url: chrome.runtime.getURL('edit.html')});
});
