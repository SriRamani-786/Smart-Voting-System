// SmartVote - Shared JS
const DB = {
  getVoters() { return JSON.parse(localStorage.getItem('sv_voters') || '[]'); },
  saveVoters(v) { localStorage.setItem('sv_voters', JSON.stringify(v)); },
  getVotes() { return JSON.parse(localStorage.getItem('sv_votes') || '[]'); },
  saveVotes(v) { localStorage.setItem('sv_votes', JSON.stringify(v)); },
  getVoterById(id) { return this.getVoters().find(v => v.id === id); },
  hasVoted(id) { return this.getVotes().some(v => v.voterId === id); },
  addVoter(voter) {
    const voters = this.getVoters();
    voters.push(voter);
    this.saveVoters(voters);
  },
  castVote(voterId, candidateIdx) {
    const votes = this.getVotes();
    votes.push({ voterId, candidateIdx, ref: 'EVT-' + Math.random().toString(36).substring(2,10).toUpperCase(), time: new Date().toISOString() });
    this.saveVotes(votes);
    // mark voter as voted
    const voters = this.getVoters();
    const v = voters.find(x => x.id === voterId);
    if (v) { v.voted = true; this.saveVoters(voters); }
  },
  getTallies() {
    const votes = this.getVotes();
    const t = [0,0,0,0];
    votes.forEach(v => { if (v.candidateIdx >= 0 && v.candidateIdx < 4) t[v.candidateIdx]++; });
    return t;
  }
};

const CANDIDATES = [
  { name: 'Priya Sharma', party: 'Progressive Alliance', symbol: '🌅', color: '#0072ff', initials: 'PS' },
  { name: 'Ravi Nair',    party: 'National Front',       symbol: '⚡', color: '#00c6ff', initials: 'RN' },
  { name: 'Meena Das',    party: 'Citizens United',      symbol: '🌿', color: '#00e676', initials: 'MD' },
  { name: 'Kiran Joshi',  party: 'Independent',          symbol: '⭐', color: '#ffca28', initials: 'KJ' }
];

// seed demo data if empty
function seedDemoData() {
  if (DB.getVoters().length === 0) {
    const demo = [
      { id: 'VTR001', name: 'Arjun Reddy',   dob: '1990-05-14', constituency: 'Kakinada East',  faceRegistered: true, voted: false },
      { id: 'VTR002', name: 'Sita Devi',     dob: '1985-11-22', constituency: 'Kakinada West',  faceRegistered: true, voted: false },
      { id: 'VTR003', name: 'Mohammed Ali',  dob: '1978-03-09', constituency: 'Kakinada East',  faceRegistered: true, voted: false },
    ];
    DB.saveVoters(demo);
  }
  if (DB.getVotes().length === 0) {
    DB.saveVotes([
      { voterId: 'DEMO1', candidateIdx: 0, ref: 'EVT-SEED001', time: new Date().toISOString() },
      { voterId: 'DEMO2', candidateIdx: 0, ref: 'EVT-SEED002', time: new Date().toISOString() },
      { voterId: 'DEMO3', candidateIdx: 1, ref: 'EVT-SEED003', time: new Date().toISOString() },
      { voterId: 'DEMO4', candidateIdx: 2, ref: 'EVT-SEED004', time: new Date().toISOString() },
      { voterId: 'DEMO5', candidateIdx: 3, ref: 'EVT-SEED005', time: new Date().toISOString() },
    ]);
  }
}

seedDemoData();
