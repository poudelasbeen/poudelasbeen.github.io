// ===== EDIT YOUR BLOG POSTS HERE =====
// To publish a new article: copy one block, change the fields, and add it to the TOP of the list.
// "content" is plain HTML (use <p>, <h2>, <ul>, <blockquote>, <pre><code>, <img>).
// The three posts below are starter drafts. Edit them with your own experience, or delete them.
export const posts = [
  {
    slug: "information-security-in-banking-where-to-start",
    title: "Information Security in Banking: Where to Start",
    date: "2026-12-10",
    category: "Information Security",
    excerpt: "The core ideas behind protecting a financial institution's data, from policies to monitoring.",
    readTime: "5 min",
    content: `
      <p>Banks and microfinance institutions hold some of the most sensitive data there is. Good information security is not one tool; it is a set of habits, controls and checks that work together.</p>
      <h2>1. Know what you are protecting</h2>
      <p>Start with an inventory: servers, databases, workstations, network devices and the data they hold. You cannot protect what you have not listed.</p>
      <h2>2. Write clear policies</h2>
      <p>Policies for access control, passwords, backups, incident response and acceptable use give everyone the same rules, and give auditors something to check against.</p>
      <h2>3. Apply least privilege</h2>
      <p>Staff should have only the access their role needs. Review accounts and permissions regularly, especially after role changes or departures.</p>
      <h2>4. Monitor and respond</h2>
      <ul>
        <li>Review logs from servers, firewalls and key applications</li>
        <li>Define what counts as an incident and who to notify</li>
        <li>Practise the response so it works under pressure</li>
      </ul>
      <h2>5. Keep people in the loop</h2>
      <p>Most incidents start with a person, not a machine. Short, regular awareness sessions on phishing and safe practices pay off more than most tools.</p>
      <blockquote>Security is a process, not a product.</blockquote>
    `
  },
  {
    slug: "backup-vs-disaster-recovery",
    title: "Backup vs Disaster Recovery: They Are Not the Same",
    date: "2026-12-05",
    category: "Infrastructure",
    excerpt: "A backup stores your data. Disaster recovery gets your services running again. Here is the difference and why both matter.",
    readTime: "4 min",
    content: `
      <p>These two terms are often mixed up. Understanding the difference helps you plan properly for the day something goes wrong.</p>
      <h2>Backup</h2>
      <p>A backup is a copy of your data that you can restore from. It answers the question: <em>can we get our data back?</em></p>
      <h2>Disaster recovery (DR)</h2>
      <p>DR is the plan, people and infrastructure that bring your services back after a major failure. It answers: <em>how fast can we be working again?</em></p>
      <h2>Two numbers to define</h2>
      <ul>
        <li><b>RPO</b> (Recovery Point Objective): how much data loss is acceptable, measured in time.</li>
        <li><b>RTO</b> (Recovery Time Objective): how long the service can be down.</li>
      </ul>
      <h2>Practical tips</h2>
      <ul>
        <li>Follow the 3-2-1 idea: three copies, two media types, one off-site.</li>
        <li>Test restores. An untested backup is only a hope.</li>
        <li>Run DR drills and write down what you learn.</li>
      </ul>
    `
  },
  {
    slug: "windows-server-and-active-directory-hardening-checklist",
    title: "Windows Server & Active Directory: A Practical Hardening Checklist",
    date: "2026-11-28",
    category: "Infrastructure",
    excerpt: "A short checklist of sensible security basics for Windows Server and Active Directory environments.",
    readTime: "5 min",
    content: `
      <p>Active Directory sits at the center of most Windows environments, which makes it a prime target. These basics improve your position without needing special tools.</p>
      <h2>Accounts and access</h2>
      <ul>
        <li>Keep the number of administrator accounts small and review them often.</li>
        <li>Use separate admin accounts for administration; do not browse the web or read email with them.</li>
        <li>Disable or remove unused and stale accounts.</li>
        <li>Enforce strong password and account-lockout policies.</li>
      </ul>
      <h2>Servers</h2>
      <ul>
        <li>Apply security updates on a regular schedule and test first where possible.</li>
        <li>Remove roles, services and software you do not need.</li>
        <li>Keep the host firewall on and allow only required ports.</li>
        <li>Turn on auditing for logons, privilege use and policy changes.</li>
      </ul>
      <h2>Resilience</h2>
      <ul>
        <li>Back up domain controllers and test restores.</li>
        <li>Keep a documented recovery procedure.</li>
      </ul>
      <p>Treat this as a starting point and adapt it to your organization's policies and regulator requirements.</p>
    `
  }
];

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date))
