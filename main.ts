// main.ts (TypeScript Client)

// 1. Definisikan Interface untuk Data yang diterima dari Go API
interface Task {
    id: number;
    description: string;
    completed: boolean;
}

// 2. Ambil elemen DOM
const taskList = document.getElementById('taskList') as HTMLUListElement;
const loadingMsg = document.getElementById('loadingMsg') as HTMLParagraphElement;
const errorMsg = document.getElementById('errorMsg') as HTMLParagraphElement;

// Alamat API Go (Ganti dengan alamat server Anda jika sudah di-deploy!)
const API_URL: string = 'http://localhost:8080/api/tasks'; 

// --- FUNGSI UNTUK MERENDER DAFTAR TUGAS ---
function renderTasks(tasks: Task[]): void {
    taskList.innerHTML = ''; // Kosongkan daftar
    loadingMsg.style.display = 'none';

    tasks.forEach((task: Task) => {
        const listItem: HTMLLIElement = document.createElement('li');
        listItem.classList.add('task-item');
        
        const statusClass: string = task.completed ? 'status-completed' : 'status-pending';
        const statusText: string = task.completed ? 'Selesai' : 'Aktif';

        listItem.innerHTML = `
            <span>${task.description}</span>
            <span class="${statusClass}">(${statusText})</span>
        `;
        taskList.appendChild(listItem);
    });
}

// --- FUNGSI UTAMA: MENGAMBIL DATA DARI GO API ---
async function fetchTasks(): Promise<void> {
    try {
        errorMsg.style.display = 'none';
        
        // Panggil Go API
        const response: Response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        // Parsing response JSON ke tipe data Task[]
        const data: Task[] = await response.json();
        
        // Tampilkan data
        renderTasks(data);

    } catch (error) {
        console.error("Fetch failed:", error);
        loadingMsg.style.display = 'none';
        errorMsg.style.display = 'block';
    }
}

// --- INITIATE ---
document.addEventListener('DOMContentLoaded', fetchTasks);
