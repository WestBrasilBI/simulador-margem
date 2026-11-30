/* Login Microsoft (Entra ID) do app Simulador de Margem.
 *
 * >>> AÇÃO DA TI (obrigatória para o login funcionar) <<<
 * Autorizar o(s) endereço(s) do app como "redirect URI" (plataforma SPA) num registro do Entra ID:
 *     https://westbrasilbi.github.io/simulador-margem/
 *     https://westbrasilbi.github.io/simulador-margem/SimuladorApp/   (o app também é servido nesse caminho)
 * Caminho mais simples: reaproveitar o MESMO registro do app Pesquisa de Preços
 * ("West Brasil - Pesquisa de Preços", CLIENT_ID abaixo) e só ADICIONAR esses redirects
 * (é o mesmo registro já usado pelo Consulta de Preços).
 * O Simulador NÃO acessa dados externos (tudo embutido em data/*.js); ele só autentica o
 * usuário e confere o domínio. Basta o login (User.Read já está consentido).
 * Enquanto a TI não autorizar o redirect, deixar LOGIN_ATIVO: false para o app não travar.
 */
window.CONFIG = {
  // Liga/desliga a exigência de login. false = app abre direto, sem login.
  // MANTER false até a TI autorizar o redirect do simulador-margem no Entra (ver topo deste arquivo).
  LOGIN_ATIVO: false,

  TENANT_ID: '1516fbda-e5c5-429f-8c31-bf8dc4dedc55',   // WEST
  CLIENT_ID: '7b109c34-9e32-47c8-970d-4f03ed0c0d08',   // West Brasil - Pesquisa de Preços (reaproveitado)

  // Só entra conta deste domínio (e do tenant acima). Convidados externos são recusados.
  DOMINIO_PERMITIDO: 'westbrasil.com.br',

  // Escopo só para entrar e identificar o usuário (sem acesso a dados).
  ESCOPO_LOGIN: ['User.Read'],
};
