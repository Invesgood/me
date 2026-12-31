// Konten portofolio
const DATA = {
  name: 'Muhamad Deraya Kautsar',
  background: 'jaringan',
  brand: 'root@raya:~#',
  initials: 'MDK',
  avatar: 'avatar.jpg',
  role: 'DevOps & IT Infrastructure',
  bio: 'Saya mahasiswa tingkat akhir Teknik Informatika di Universitas Pamulang. Di homelab, saya mengelola cluster K3s, mengotomatiskan deployment dengan GitHub Actions, dan memantau server lewat Grafana.',
  cv: [
    { label: 'CV Indonesia', file: 'CV_Muhamad_Deraya_Kautsar_ATS_ID.pdf' },
    { label: 'CV English', file: 'CV_Muhamad_Deraya_Kautsar_ATS_EN.pdf' },
  ],
  status: 'Sedang mencari magang',
  location: 'Tangerang Selatan',
  email: 'derayakautsar0211@gmail.com',
  timezone: 'Asia/Jakarta',
  education: {
    school: 'Universitas Pamulang',
    degree: 'S1 Teknik Informatika',
    period: 'Sep 2023 – sekarang',
    note: 'Minat saya meliputi administrasi Linux, komputasi awan, virtualisasi, dan DevOps.',
  },
  training: {
    title: 'CCNA: Switching, Routing, and Wireless Essentials (SRWE)',
    provider: 'Cisco Networking Academy · Universitas Pamulang',
    date: 'Selesai 23 September 2026',
  },
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/muhamad-deraya-kautsar-961a32348' },
    { label: 'Blog', url: 'https://pingmylab.web.id/' },
  ],
  projects: [
    {
      name: 'Homelab Infrastruktur & DevOps',
      category: 'Proyek pribadi',
      desc: 'Saya membangun lingkungan pengembangan dan pengujian di Proxmox VE, lalu menjalankan cluster K3s pada beberapa VM Ubuntu Server.',
      points: [
        'Menyiapkan VM Ubuntu Server di Proxmox VE dan membangun cluster K3s di beberapa VM.',
        'Mengelola aplikasi dengan Docker dan Docker Compose.',
        'Mengatur deployment aplikasi di Kubernetes dengan Deployment, Service, Ingress, ConfigMap, dan Secret.',
        'Membuat pipeline GitHub Actions untuk mengotomatiskan build dan deployment aplikasi.',
        'Memantau infrastruktur dengan Prometheus dan Grafana.',
      ],
      stack: 'Proxmox VE · Ubuntu Server · Docker · K3s · GitHub Actions · Prometheus · Grafana',
      status: 'running',
      year: 'Jan 2026 – sekarang',
    },
    {
      name: 'Cluster MySQL di Raspberry Pi',
      points: [
        'Perangkat keras: beberapa Raspberry Pi sebagai node cluster.',
        'Basis data: MySQL dengan InnoDB sebagai mesin penyimpanan.',
      ],
      category: 'Proyek pribadi',
      desc: 'Saya menggunakan beberapa Raspberry Pi untuk membangun cluster basis data MySQL dengan mesin penyimpanan InnoDB.',
      stack: 'Raspberry Pi · MySQL · InnoDB',
    },
  ],
  skills: [
    ['proxmox', 'Sistem & virtualisasi', 'Linux, Ubuntu Server, Proxmox VE, mesin virtual'],
    ['docker', 'Container & orkestrasi', 'Docker, Docker Compose, Kubernetes, K3s'],
    ['githubactions', 'CI/CD & GitOps', 'Git, GitHub Actions, Argo CD'],
    ['grafana', 'Monitoring', 'Prometheus, Grafana'],
    ['nginx', 'Server web', 'Familiar dengan Nginx'],
    ['network', 'Jaringan', 'Switching, routing, jaringan nirkabel (kursus CCNA SRWE)'],
    ['database', 'Basis data', 'MySQL, InnoDB, database clustering'],
  ],
};
DATA.socials.push({ label: 'Email', url: 'mailto:' + DATA.email });
