export type Sector = 'Administrativo' | 'Contábil' | 'Jurídico' | 'Técnico' | 'Pessoal';

export interface Document {
  id: number;
  name: string;
  type: Sector;
  desc: string;
}

export const SECTORS: { id: Sector; code: string; icon: string; desc: string }[] = [
  { id: 'Administrativo', code: 'ADM', icon: 'corporate_fare', desc: 'Documentos do dia a dia (atas, memorandos, escalas).' },
  { id: 'Contábil', code: 'CONT', icon: 'calculate', desc: 'Tudo que envolve dinheiro e impostos (notas fiscais, balancetes).' },
  { id: 'Jurídico', code: 'JUR', icon: 'gavel', desc: 'Leis, contratos e processos judiciais.' },
  { id: 'Técnico', code: 'TEC', icon: 'precision_manufacturing', desc: 'Manuais de máquinas, projetos aeroespaciais (o core da AeroVale).' },
  { id: 'Pessoal', code: 'PES', icon: 'badge', desc: 'Dados dos funcionários (RG, CPF, atestados).' },
];

export const DOCUMENTS: Document[] = [
  { id: 1, name: "Ata de Reunião", type: "Administrativo", desc: "Documentos do dia a dia (atas, memorandos, escalas)." },
  { id: 2, name: "Nota Fiscal de Equipamento", type: "Contábil", desc: "Tudo que envolve dinheiro e impostos (notas fiscais, balancetes)." },
  { id: 3, name: "Contrato de Fornecedor", type: "Jurídico", desc: "Leis, contratos e processos judiciais." },
  { id: 4, name: "Manual da Turbina X-90", type: "Técnico", desc: "Manuais de máquinas, projetos aeroespaciais (o core da AeroVale)." },
  { id: 5, name: "Atestado Médico - João", type: "Pessoal", desc: "Dados dos funcionários (RG, CPF, atestados)." },
  { id: 6, name: "Escala de Plantão", type: "Administrativo", desc: "Documentos do dia a dia (atas, memorandos, escalas)." },
  { id: 7, name: "Balancete Mensal", type: "Contábil", desc: "Tudo que envolve dinheiro e impostos (notas fiscais, balancetes)." },
  { id: 8, name: "Processo Trabalhista", type: "Jurídico", desc: "Leis, contratos e processos judiciais." },
  { id: 9, name: "Projeto Aeroespacial Alpha", type: "Técnico", desc: "Manuais de máquinas, projetos aeroespaciais (o core da AeroVale)." },
  { id: 10, name: "Cópia de RG - Maria", type: "Pessoal", desc: "Dados dos funcionários (RG, CPF, atestados)." },
];
