// Conteúdo estático do portfólio (apresentação e links).
// Fonte: currículo. Projetos e publicações continuam vindo da API.

export const links = {
    linkedin: 'https://www.linkedin.com/in/rodrigoborgesmachado/',
    github: 'https://github.com/rodrigoborgesmachado',
    email: 'rodrigoborgesmachado@gmail.com',
    curriculos: [
        { idioma: 'EN', href: '/curriculo/rodrigo-machado-cv-en.pdf' },
    ],
};

export const apresentacao = {
    saudacao: 'Olá, seja bem-vindo ao meu habitat natural.',
    nome: 'Rodrigo Machado',
    linha: 'Desenvolvedor Full-Stack Sênior · .NET, React e TypeScript · Uberlândia, MG',
    paragrafos: [
        'Trabalho com software há mais de 10 anos, principalmente com C# e .NET e, de uns anos para cá, também com React e TypeScript. Hoje atuo no produto da Property Control, uma plataforma de gestão de condomínios, e uso inglês no dia a dia.',
        'Também lidero gente e decisões técnicas. Com uma equipe de três desenvolvedores, conduzi a modernização de um e-commerce: APIs de .NET Framework para .NET 8, banco de SQL Server para PostgreSQL e infraestrutura do Azure para a AWS. Também coordenei as entregas de quatro desenvolvedores em um produto financeiro.',
        'Nas horas vagas eu construo e mantenho meus próprios produtos: um sistema de RH que atende várias marcas, uma plataforma de questões com mais de 1.000 usuários e preparatórios para Enem, UFU, IFTM e OAB. Estão todos aqui embaixo.',
        'Fora do computador, pedalo e jogo de goleiro no futsal.',
    ],
};

// Projetos fixos no topo da lista, nesta ordem (títulos exatos da API). Os demais seguem a ordem da API.
export const projetosFixos = ['Portal RH', 'Questões Aqui', 'Aprova', 'Sunsale Pedidos'];

// Publicações mostradas na home (títulos exatos da API). A lista completa fica em /postagens.
export const publicacoesSelecionadas = [
    'Ciclo de Vida de uma API .NET',
    'Clean Architecture com .NET',
    'SOLID Principles',
];
