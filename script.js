// Apps Data (ဒီမှာ ကြိုက်သလောက်ထပ်ထည့်လို့ရပါတယ်)
const appsData = [
    {
        id: 1,
        name: "DocKeeper",
        description: "အရေးကြီးတဲ့ စာရွက်စာတမ်းတွေကို လုံခြုံစိတ်ချစွာ သိမ်းဆည်းနိုင်တဲ့ Cloud Storage စနစ်။",
        icon: "fa-folder-open",
        color: "linear-gradient(135deg, #4f46e5, #818cf8)", // Icon Background Color
        link: "https://doc-kper.web.app",
        isNew: false // အဟောင်းမို့ false
    },
    {
        id: 2,
        name: "MoneyManager",
        description: "ဝင်ငွေ၊ ထွက်ငွေစာရင်းများကို နေ့စဉ်မှတ်သားပြီး ငွေကြေးစီမံခန့်ခွဲနိုင်မည့် အကောင်းဆုံး App။",
        icon: "fa-wallet",
        color: "linear-gradient(135deg, #10b981, #34d399)",
        link: "#",
        isNew: true // *** အသစ်ဖြစ်လို့ true ပေးထားတာ ***
    },
    {
        id: 3,
        name: "HealthTrack",
        description: "ကျန်းမာရေးအတွက် လိုအပ်တဲ့ လေ့ကျင့်ခန်းများနှင့် စားသောက်နေထိုင်မှုပုံစံများကို လမ်းညွှန်ပေးသည်။",
        icon: "fa-heartbeat",
        color: "linear-gradient(135deg, #ef4444, #f87171)",
        link: "#",
        isNew: true // *** အသစ် ***
    },
    {
        id: 4,
        name: "TaskMaster",
        description: "လုပ်စရာရှိတာတွေကို မမေ့အောင် မှတ်သားထားပြီး အချိန်နဲ့တပြေးညီ ပြီးစီးအောင် ကူညီပေးမယ်။",
        icon: "fa-tasks",
        color: "linear-gradient(135deg, #f59e0b, #fbbf24)",
        link: "#",
        isNew: false
    }
];

const grid = document.getElementById('appGrid');
const searchInput = document.getElementById('searchInput');

// Function to render apps
function renderApps(filterText = '') {
    grid.innerHTML = '';

    const filteredApps = appsData.filter(app => 
        app.name.toLowerCase().includes(filterText.toLowerCase()) || 
        app.description.toLowerCase().includes(filterText.toLowerCase())
    );

    if (filteredApps.length === 0) {
        grid.innerHTML = '<p style="grid-column:1/-1; text-align:center; color:#888;">No apps found.</p>';
        return;
    }

    filteredApps.forEach(app => {
        // "New" Badge Logic
        const badgeHTML = app.isNew ? `<div class="badge-new">NEW</div>` : '';

        const card = document.createElement('div');
        card.className = 'app-card';
        
        card.innerHTML = `
            ${badgeHTML}
            <div class="app-icon" style="background: ${app.color}">
                <i class="fas ${app.icon}"></i>
            </div>
            <div class="app-title">${app.name}</div>
            <div class="app-desc">${app.description}</div>
            <a href="${app.link}" class="btn-open" target="_blank">Open App</a>
        `;
        
        grid.appendChild(card);
    });
}

// Initial Render
renderApps();

// Search Functionality
searchInput.addEventListener('input', (e) => {
    renderApps(e.target.value);
});