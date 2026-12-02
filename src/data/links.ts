export interface LinkItem {
    label: string
    url: string
}

export interface LinkGroup {
    title: string
    links: LinkItem[]
}

export const materials: LinkGroup[] = [
    {
        title: 'Mathematics Olimpiad',
        links: [
            { label: 'Folder Matematika from Olimpiade Bersama (Sc: OBER)', url: 'https://drive.google.com/drive/folders/19E9EQWtIr6FC_uUBueupO625UFY0iYJU' },
            { label: 'Pelatihan OSN-P 2024 from Scuola Olimpiade', url: 'https://drive.google.com/drive/folders/1ZiFzDDkGPYmtVcCkOfgaM-ycWPZX4XKn' },
            { label: 'Pelatihan OSN-P by Mandiri OSN (Butuh Akses)', url: 'https://drive.google.com/drive/folders/1l9KkqIiTFUUDYUzuq08uCumVPR7yE1Jm' },
        ],
    },
    {
        title: 'Informatics Olyimpiad',
        links: [
            { label: 'Recorder Infor 1', url: 'https://drive.google.com/drive/folders/1niFTx8MXcKqIkZaSuDP655Wp21lHyYxX' },
            { label: 'PPT/Notes Infor 1', url: 'https://drive.google.com/drive/folders/1c9vwRPHcnwRV5w_X3gNwDl3GShmlnpjQ' },
            { label: 'Rekaman dan Materi 2', url: 'https://drive.google.com/drive/folders/1f0FndF1YVhNvREipNCCeeZF0FasrM107?usp=drive_link' },
            { label: 'Pelatihan Akbar OSNK (General)', url: 'https://drive.google.com/drive/folders/116ANc8ym-6ZAhaxey9OovLWed7SYEnBE' },
        ],
    },
    {
        title: 'UTBK SNBT',
        links: [
            { label: 'Pelatihan UTBK by MeduCourse (Butuh Akses)', url: 'https://drive.google.com/drive/folders/17ivugW-zjJOzNUQpdmKRG_FxwlVsAq9t?usp=drive_link' },
            { label: 'Latsol SNBT dan Kedinasan (Butuh Akses)', url: 'https://drive.google.com/drive/folders/1raxwxxQtqXkZD4PQvbGE54RCT_iugFRn' },
        ],
    },
    {
        title: 'BackEnd',
        links: [
            { label: 'ExpressJS - BNCC TPM Tracker', url: 'https://docs.google.com/spreadsheets/d/1IGvskMxz4cvv7Sa8C2BMLZkNSOz83uhboPD5_ux7g_s/edit' },
            { label: 'Laravel - BNCC LnT', url: 'https://www.youtube.com/playlist?list=PLDnB0_9ACrRokq0E-x2F55eQcyI3rfJmS' },
        ],
    },
    {
        title: 'Data Mining',
        links: [
            { label: 'Introduction to NumPy, Pandas, and Matplotlib', url: 'https://colab.research.google.com/drive/10kXH2uaiASguZX0rPTgfJ6GvxpYuoaPf?usp=sharing' },
            { label: 'Machine Learning for Mental Health', url: 'https://colab.research.google.com/drive/1srGQhbXR5CwSUa5_HBcZwxcLgZuaFGBV?usp=sharing' },
            { label: 'ET BNCC Data Mining Recorder', url: 'https://youtube.com/playlist?list=PLDnB0_9ACrRq2FRjTH1oFY_Hr2BhqcI3h&si=L8x8joJWNLertaoP' },
        ],
    },
    {
        title: 'Other',
        links: [
            { label: 'JavaScript Exercise', url: 'https://www.jschallenger.com/' },
            { label: 'MS Excel Practice Online', url: 'https://excel-practice-online.com/' },
        ],
    },
]

export const bankSoal: LinkGroup[] = [
    {
        title: 'Mathematics',
        links: [
            { label: 'Bank Soal OSN-K 2002 s/d 2023', url: 'https://drive.google.com/drive/folders/12SNhKfIZZE9dck5NO0DI1in8qAxhqm3V' },
            { label: 'Bank Soal Grinding OSN', url: 'https://drive.google.com/drive/folders/1ZiFzDDkGPYmtVcCkOfgaM-ycWPZX4XKn' },
            { label: 'Bank Soal PSN from IPB University', url: 'https://drive.google.com/drive/folders/1l9KkqIiTFUUDYUzuq08uCumVPR7yE1Jm' },
        ],
    },
]
