# SmartVote — Face Recognition Election System
## College Mini Project Demo

---

## 📌 Project Description
SmartVote is an educational demonstration of a Smart Election Voting System with simulated Face Recognition. Built using pure HTML, CSS, and JavaScript — no server required.

---

## 🚀 How to Run

### Method 1: Direct (Simplest)
1. Extract the ZIP file
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge)
3. Done! No installation needed.

### Method 2: Local Server (Recommended for camera features)
If your browser blocks camera on local files:

**Using Python:**
```bash
cd smart-voting-demo
python -m http.server 8000
```
Then open: http://localhost:8000

**Using Node.js:**
```bash
npx serve .
```
Then open the URL shown.

---

## 📄 Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | index.html | Landing page with project overview |
| Register | pages/register.html | Voter registration with face capture |
| Vote | pages/vote.html | Cast vote with face verification |
| Results | pages/results.html | Live results with charts |
| Admin | pages/admin.html | Admin panel (login: admin/admin123) |

---

## 🎯 Demo Flow

1. **Register** → pages/register.html
   - Fill your name, Voter ID, DOB, constituency
   - Click "Start Camera" to simulate face enrollment
   - Complete registration

2. **Vote** → pages/vote.html
   - Enter your Voter ID (demo IDs: VTR001, VTR002, VTR003)
   - Face verification simulation runs (~3 seconds)
   - Select your candidate
   - Confirm and submit

3. **Results** → pages/results.html
   - See live tally with bar charts and pie chart
   - Auto-refreshes every 5 seconds

4. **Admin** → pages/admin.html
   - Login: admin / admin123
   - View all voters, vote logs
   - Add demo votes, reset election

---

## 🛠 Technology Used

- HTML5, CSS3, JavaScript (Vanilla)
- Chart.js — for result visualizations
- WebRTC — for camera access (face simulation)
- localStorage — for demo data storage
- Google Fonts (Rajdhani + Inter)

---

## ⚠ Important Note

This is an **educational/demo project only**.
- Face recognition is SIMULATED (not real AI/ML)
- Data is stored in browser's localStorage (cleared on browser data clear)
- Not suitable for any real election use
- For real systems: Python + face_recognition library + database would be used

---

## 👨‍💻 Project Structure

```
smart-voting-demo/
├── index.html          ← Home page
├── css/
│   └── style.css       ← All styles
├── js/
│   └── db.js           ← Shared data layer
├── pages/
│   ├── register.html   ← Voter registration
│   ├── vote.html       ← Cast vote
│   ├── results.html    ← Live results
│   └── admin.html      ← Admin panel
└── README.md           ← This file
```

---

## 📊 Features

✅ Multi-step voter registration
✅ Simulated face recognition with camera
✅ Animated scan effect with match confidence %
✅ Secret ballot (vote separated from identity)
✅ Live result charts (bar + pie)
✅ Admin panel with voter management
✅ Audit log with reference numbers
✅ Demo vote seeding
✅ Responsive dark theme UI
✅ No backend / no internet needed (except Google Fonts)

---

*Built for educational purposes | College Mini Project 2026*
