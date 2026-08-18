/**
 * Navigation Setup
 * 
 * Responsável pela configuração das rotas e navegação do aplicativo.
 * Inclui stack navigation, tab navigation, drawer navigation, etc.
 */

export const navigationConfig = {
  linking: {
    prefixes: ['treinamentos://', 'https://treinamentos.app'],
    config: {
      screens: {
        Login: 'login',
        Dashboard: 'dashboard',
        TrainingList: 'trainings',
        TrainingDetails: 'trainings/:id',
        CertificateList: 'certificates',
        Profile: 'profile',
      },
    },
  },
};

export default navigationConfig;
