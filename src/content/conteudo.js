import * as pt from './perfil';
import * as en from './perfil.en';

// Conteúdo estático por idioma. Links vêm sempre de perfil.js;
// perfil.en.js só traz os textos em inglês.
export const conteudo = {
    pt: {
        apresentacao: pt.apresentacao,
    },
    en: {
        apresentacao: { ...pt.apresentacao, ...en.apresentacao },
    },
};
