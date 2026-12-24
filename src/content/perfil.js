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
        'Trabalho com desenvolvimento de software há mais de dez anos, principalmente com C#, .NET, React e TypeScript. Gosto de acompanhar o caminho todo: entender o problema, construir a solução e ver as pessoas usando.',
        'Além de programar, também lidero pessoas e participo das decisões técnicas.',
        'Nas horas vagas, crio meus próprios projetos. Alguns nasceram para resolver um problema meu, outros para ajudar alguém da família. Estão todos aqui embaixo.',
        'Fora do computador, gosto de pedalar e de jogar futsal.',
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
