interface DropdownMenuOption {
  label: string;
  value: string;
}
export const data = [
  {
    id: "1",
    name: "Alice Dupont",
    phone: "+33 6 12 34 56 78",
    matricule: "2023-01-15T00:00:00.000Z",
    company: "Entreprise A",
    emplois: "Développeur",
  },
  {
    id: "2",
    name: "Bob Martin",
    phone: "+33 7 98 76 54 32",
    matricule: "2023-02-10T00:00:00.000Z",
    company: "Entreprise B",
    emplois: "Designer",
  },
  {
    id: "3",
    name: "Claire Moreau",
    phone: "+33 1 23 45 67 89",
    matricule: "2023-03-05T00:00:00.000Z",
    company: "Entreprise C",
    emplois: "Chef de projet",
  },
  {
    id: "4",
    name: "David Lefevre",
    phone: "+33 9 87 65 43 21",
    matricule: "2023-04-01T00:00:00.000Z",
    company: "Entreprise D",
    emplois: "Analyste",
  },
  {
    id: "5",
    name: "Emma Laurent",
    phone: "+33 5 67 89 12 34",
    matricule: "2023-05-20T00:00:00.000Z",
    company: "Entreprise E",
    emplois: "Consultant",
  },
];

export const progress_data = [
  {
    id: "1",
    name: "Alice Doe",
    company_name: "Tech Solutions",
    employe: "2023-04-12",
    progression: 75,
  },
  {
    id: "2",
    name: "Bob Smith",
    company_name: "InnovateX",
    employe: "2022-11-05",
    progression: 50,
  },
  {
    id: "3",
    name: "Charlie Johnson",
    company_name: "FutureTech",
    employe: "2021-08-19",
    progression: 90,
  },
  {
    id: "4",
    name: "Diana Ross",
    company_name: "NextGen Inc.",
    employe: "2020-06-22",
    progression: 30,
  },
  {
    id: "5",
    name: "Ethan Brown",
    company_name: "Alpha Corp",
    employe: "2019-02-14",
    progression: 100,
  },
];

export const statusOption: DropdownMenuOption[] = [
  {
    label: "status 1",
    value: "status_1",
  },
  {
    label: "status 2",
    value: "status_2",
  },
  {
    label: "status 3",
    value: "status_3",
  },
];
export const companyOption: DropdownMenuOption[] = [
  {
    label: "company 1",
    value: "company",
  },
  {
    label: "company 2",
    value: "company_2",
  },
  {
    label: "company 3",
    value: "company_3",
  },
];
export const jobOption: DropdownMenuOption[] = [
  {
    label: "job 1",
    value: "job_1",
  },
  {
    label: "job 2",
    value: "job_2",
  },
  {
    label: "job 3",
    value: "job_3",
  },
];
export const Document_Data = [
  {
    id: 1,
    name: "00001",
    type: "Contrat de travail",
    signed: true,
    date: "2024-02-10T09:15:00Z",
    Responsable: "Jean Dupont",
  },
  {
    id: 2,
    name: "00002",
    type: "Contrat de travail",
    signed: true,
    date: "2024-01-18T08:00:00Z",
    Responsable: "Marie Curie",
  },
  {
    id: 3,
    name: "00003",
    type: "Contrat de travail",
    signed: null, // Not signed yet
    date: "2024-02-05T11:20:00Z",
    Responsable: "Albert Einstein",
  },
  {
    id: 4,
    name: "00004",
    type: "Contrat de travail",
    signed: null,
    date: "2024-01-30T07:50:00Z",
    Responsable: "Isaac Newton",
  },
  {
    id: 5,
    name: "00005",
    type: "Contrat de travail",
    signed: true, // Not signed yet
    date: "2024-02-12T14:00:00Z",
    Responsable: "Nikola Tesla",
  },
];
