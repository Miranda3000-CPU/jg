---
title: 'FortiClient VPN em containers: IKEv2/IPsec com WireGuard e proxy local'
description: 'A evolução do FortiClient VPN Manager: autenticação FortiGate IKEv2/IPsec em um container, com acesso pelo computador inteiro via WireGuard ou por um perfil isolado do navegador.'
pubDate: '2026-12-11'
heroImage: '/images/forticlient-vpn-containers.jpg'
author: 'Jeiel Miranda'
---

No artigo anterior, apresentei o [FortiClient VPN Manager para Linux](/blog/forticlient-vpn/): uma interface desktop que configurava o strongSwan para conectar a gateways FortiGate usando **IKEv2/IPsec, PSK e EAP**. A proposta continua a mesma: oferecer uma alternativa independente, de código aberto e baseada em componentes conhecidos, sem depender do cliente proprietário para estabelecer esse tipo de túnel.

O projeto evoluiu. Em vez de instalar a interface gráfica, o motor VPN e seus auxiliares diretamente no computador, a arquitetura atual concentra a conexão com o FortiGate em **containers Docker**. O usuário acessa um painel local e escolhe como deseja consumir a conexão: encaminhando o tráfego IPv4 do computador por um perfil WireGuard ou usando um perfil separado do navegador por meio de um proxy.

O código está em [Miranda3000-CPU/forti-ikev2-linux](https://github.com/Miranda3000-CPU/forti-ikev2-linux).

## Da aplicação desktop para uma arquitetura em containers

A versão desktop reunia interface, configuração e controle do strongSwan no próprio sistema operacional. Essa abordagem funcionava, mas exigia lidar com dependências, privilégios administrativos, serviços IPsec e particularidades de cada plataforma.

A arquitetura atual separa responsabilidades:

- **Container VPN:** executa strongSwan, autentica no FortiGate e administra o túnel IPsec.
- **Container web:** disponibiliza o painel local e encaminha operações conhecidas ao controlador VPN por um socket Unix.
- **WireGuard:** cria um caminho local entre o computador e o container para o modo de computador inteiro.
- **Proxy HTTP:** permite que um perfil independente do navegador acesse serviços pela conexão corporativa.
- **Volume de estado:** guarda preferências e, quando autorizado, as credenciais da VPN.

Essa separação evita instalar strongSwan, Python, Tkinter ou ferramentas administrativas diretamente no host. O Docker passa a ser a camada de execução e isolamento da aplicação.

## Como a conexão funciona

A autenticação no FortiGate continua usando **IKEv2/IPsec com PSK e EAP**. O strongSwan é responsável pela negociação criptográfica, pelas associações de segurança e pela manutenção do túnel. O projeto não implementa um protocolo VPN próprio.

O fluxo simplificado é:

```text
                    ┌─────────────────────────┐
                    │        FortiGate        │
                    └────────────▲────────────┘
                                 │ IKEv2 / IPsec
                                 │
                    ┌────────────┴────────────┐
                    │      Container VPN      │
                    │ strongSwan + controlador│
                    │ DNS + proxy + WireGuard │
                    └──────▲──────────▲───────┘
                           │          │
                 WireGuard │          │ Proxy HTTP
                           │          │
              ┌────────────┘          └────────────┐
              │                                    │
     Computador inteiro                    Perfil do navegador
     Aplicativos do sistema                Navegação isolada
```

O painel conversa com o controlador por um socket Unix, não por uma API privilegiada publicada na rede. O container web roda com usuário não privilegiado, sem capabilities e com sistema de arquivos somente leitura. O serviço VPN recebe apenas as capacidades necessárias à administração da rede dentro de seu namespace.

O runtime Linux do Docker precisa oferecer suporte a XFRM/IPsec e ao dispositivo `/dev/net/tun`. O Compose configura `NET_ADMIN` e `NET_BIND_SERVICE` no container VPN, além de publicar os serviços locais em loopback.

## Dois modos de usar a VPN

### 1. Computador inteiro com WireGuard

Nesse modo, o container mantém a sessão IPsec com o FortiGate. O painel disponibiliza um perfil WireGuard chamado `fortivpn.conf`, que deve ser importado no cliente WireGuard instalado no computador.

O perfil cria uma conexão local entre o computador e o container. A partir daí, as rotas IPv4 previstas no perfil encaminham o tráfego dos aplicativos pelo container, que o direciona ao túnel IPsec usando o endereço virtual atribuído pelo FortiGate.

O procedimento tem duas etapas independentes:

1. Conectar ao FortiGate pelo painel local.
2. Baixar e importar o perfil WireGuard e ativá-lo no sistema operacional.

Baixar o arquivo não ativa a VPN. Da mesma forma, o painel pode mostrar a sessão FortiGate conectada enquanto o perfil WireGuard do computador ainda está desligado.

O perfil usa uma chave privada própria. **Não compartilhe o arquivo `fortivpn.conf`**: cada usuário deve utilizar o perfil gerado para sua própria instalação.

O modo foi estruturado para Linux, Windows e macOS, mas a validação de execução e acesso está confirmada em Linux. A homologação nativa em Windows e macOS permanece pendente. Nesses sistemas, o Docker deve estar configurado para executar containers Linux.

Há também limites de roteamento que precisam ser compreendidos:

- O túnel FortiGate negocia IPv4. O perfil direciona IPv6 ao container para descarte, não para saída pelo túnel.
- Rotas locais mais específicas, como uma LAN que se sobreponha à rede corporativa, podem prevalecer sobre as rotas do perfil.
- O DNS do sistema depende da integração do cliente WireGuard com o resolvedor de cada plataforma. Aplicativos com DNS próprio podem seguir configurações diferentes.
- Se a sessão IPsec cair, o container bloqueia o encaminhamento. Para voltar imediatamente à conexão comum, desative o perfil WireGuard no computador.

### 2. Navegador VPN por proxy

Nem sempre é necessário encaminhar o tráfego de todos os aplicativos. Para esse cenário, o projeto oferece um modo separado para o navegador.

O painel gera um ZIP com lançadores para Chrome/Chromium em Linux, Windows e macOS. Cada lançador abre um perfil de navegador dedicado e configura o proxy local. A navegação HTTP, HTTPS e WebSocket desse perfil passa pelo proxy e utiliza o DNS da VPN.

O fluxo é diferente do modo WireGuard:

- O navegador envia as requisições ao proxy local.
- Para HTTPS, o proxy estabelece um túnel CONNECT até o destino.
- A conexão com o serviço remoto segue pelo endereço virtual da sessão IPsec.
- O navegador mantém cookies, certificados, sessões e demais dados em seu próprio perfil.

A senha do proxy é gerada por instalação e pode ser consultada separadamente no painel. O ZIP dos lançadores contém scripts e instruções, não a senha.

**Atenção aos certificados:** o perfil dedicado aceita certificados HTTPS não confiáveis em todos os sites abertos nele. Isso reduz a proteção contra certificados inválidos nesse perfil. Use-o apenas quando compreender essa concessão e evite utilizá-lo para navegação pessoal ou serviços sensíveis.

Com esse modo, os demais aplicativos continuam usando a conexão normal do computador. O proxy atende HTTP, HTTPS e WebSocket; não é um túnel genérico para qualquer protocolo.

## Instalação

A implantação usa Docker Engine com Compose no Linux ou Docker Desktop configurado para containers Linux no Windows e macOS.

Clone o repositório:

```sh
git clone https://github.com/Miranda3000-CPU/forti-ikev2-linux.git
cd forti-ikev2-linux
```

Inicie os serviços:

```sh
docker compose up -d --build
```

Com a configuração padrão, o painel fica disponível em:

```text
http://localhost:8080
```

O comando utiliza as portas padrão. Para personalizá-las, copie `.env.example` para `.env` e ajuste as variáveis documentadas no projeto, como `WEB_PORT`, `PROXY_PORT` e `WG_HOST_PORT`.

As portas do painel, do proxy e do WireGuard são publicadas em loopback por padrão. **Não altere esse comportamento para expor o painel ou o proxy indiscriminadamente à rede.** O painel local abre sem senha; portanto, o acesso ao host e à interface local deve permanecer sob controle.

## Configurar e conectar

Na primeira abertura, informe os dados fornecidos pelo administrador do FortiGate:

- Gateway VPN;
- usuário;
- senha;
- chave pré-compartilhada (PSK).

Em seguida, use **Conectar FortiGate** e aguarde o estado de conexão. As credenciais podem ser mantidas no volume de estado quando a opção de salvamento estiver habilitada. Quando desabilitada, senha e PSK não são persistidas.

Para usar o computador inteiro, entre na seção correspondente do painel, baixe o perfil WireGuard e importe-o no cliente do sistema operacional. Para usar apenas o navegador, baixe os lançadores, extraia o ZIP e abra o script correspondente à plataforma.

O repositório contém um tutorial integrado ao painel e documentação adicional em [docs/SYSTEM.md](https://github.com/Miranda3000-CPU/forti-ikev2-linux/blob/main/docs/SYSTEM.md).

## Operação e diagnóstico

Os comandos abaixo ajudam a verificar o estado dos serviços e acompanhar os logs:

```sh
# Estado dos containers
docker compose ps

# Logs do serviço VPN e do painel
docker compose logs -f vpn web

# Verificar a disponibilidade do serviço VPN
docker compose exec vpn vpn-healthcheck

# Associações de segurança negociadas
docker compose exec vpn swanctl --list-sas --uri unix:///run/charon.vici

# Políticas IPsec do kernel
docker compose exec vpn ip xfrm policy

# Parar os serviços sem apagar a configuração
docker compose down
```

O comando `docker compose down` preserva o volume de configuração. Não use `docker compose down --volumes` sem intenção de apagar também o estado persistido, incluindo as credenciais salvas.

Alguns sintomas comuns:

| Sintoma | Verificação |
| --- | --- |
| O painel não abre | Confira `docker compose ps` e a porta definida em `WEB_PORT`. |
| O painel aguarda o computador | Verifique se a sessão FortiGate está conectada e se o perfil WireGuard foi ativado no host. |
| O endereço IP responde, mas o nome não | Verifique o DNS recebido do FortiGate e o resolvedor usado pelo sistema operacional. |
| A conexão comum não funciona após a queda da VPN | Desative o perfil WireGuard no computador e reconecte a sessão pelo painel. |
| O túnel não estabelece | Consulte os logs do container VPN e verifique gateway, credenciais, PSK, propostas criptográficas e disponibilidade de UDP 500/4500. |

O projeto também oferece download de diagnóstico com informações úteis e segredos conhecidos ocultados. Antes de compartilhar qualquer relatório, revise endereços, identificadores e dados operacionais que possam revelar informações da sua rede.

## Segurança e privacidade

A mudança para containers não elimina a necessidade de proteger credenciais e arquivos de configuração. O projeto adota algumas medidas específicas:

- O volume `state` é reservado ao container VPN e mantém permissões restritas.
- A configuração é gravada de forma atômica, em diretório protegido, com arquivo `0600`.
- Senha e PSK não aparecem nas respostas comuns de leitura da API.
- O salvamento de credenciais é controlado pelo usuário.
- O container web não recebe acesso ao volume de estado nem ao socket Docker.
- A comunicação privilegiada entre painel e controlador ocorre por socket Unix.
- Logs e diagnósticos ocultam segredos conhecidos.
- O painel e o proxy são publicados em loopback por padrão.

Essas medidas reduzem a superfície de exposição, mas não substituem o controle de acesso ao computador, a proteção do Docker ou as políticas de segurança da organização. Quem tem controle administrativo sobre o host pode acessar recursos dos containers e seus volumes.

## O que mudou em relação ao artigo anterior

O artigo [FortiClient VPN no Linux: cliente IKEv2 com PSK e EAP-MSCHAPv2](/blog/forticlient-vpn/) documenta a fase desktop do projeto. A arquitetura em containers representa uma evolução significativa, não apenas uma mudança de interface.

| Aspecto | Aplicação desktop anterior | Arquitetura atual |
| --- | --- | --- |
| Execução | Aplicação instalada no host | Serviços Docker Compose |
| Interface | Python e Tkinter | Painel web local |
| Motor IPsec | strongSwan | strongSwan no container VPN |
| Acesso à VPN | Cliente no próprio host | WireGuard para o computador ou proxy para o navegador |
| Persistência | Configuração local da aplicação | Volume Docker dedicado |
| Distribuição | Pacote `.deb` e desenvolvimento experimental para Windows | Código-fonte e implantação por Docker Compose |

A lógica de configuração, os perfis criptográficos, os métodos EAP, a sondagem e o diagnóstico foram consolidados no pacote `vpn_manager`. Os instaladores próprios e a antiga interface Tk não fazem mais parte do fluxo atual. Também não são produzidos instaladores ou executáveis nativos próprios para Windows, Linux ou macOS.

## Código aberto e independência

O projeto é distribuído sob **GNU GPLv3 ou superior**. Utiliza componentes independentes, como strongSwan, WireGuard, 3proxy e dnsmasq, além de bibliotecas Python. Os avisos de licença e a relação de componentes estão no arquivo [NOTICE](https://github.com/Miranda3000-CPU/forti-ikev2-linux/blob/main/NOTICE).

Este é um projeto independente. Não contém código do FortiClient e não é desenvolvido, patrocinado ou endossado pela Fortinet. Fortinet, FortiGate e FortiClient são marcas de seus respectivos titulares.

A proposta não é reproduzir todos os recursos do produto oficial. O foco é conectar a um gateway FortiGate compatível com a autenticação configurada no projeto e disponibilizar essa conexão por interfaces locais bem definidas. Recursos como SSL VPN, integração EMS/ZTNA e fluxos proprietários de autenticação não devem ser presumidos.

## Acesse o projeto

- **Código-fonte:** [github.com/Miranda3000-CPU/forti-ikev2-linux](https://github.com/Miranda3000-CPU/forti-ikev2-linux)
- **Wiki e guias:** [Documentação do projeto](https://github.com/Miranda3000-CPU/forti-ikev2-linux/wiki)
- **Arquitetura e operação:** [docs/SYSTEM.md](https://github.com/Miranda3000-CPU/forti-ikev2-linux/blob/main/docs/SYSTEM.md)
- **Artigo anterior:** [FortiClient VPN no Linux](/blog/forticlient-vpn/)

A evolução do projeto reforça uma ideia simples: a conexão corporativa pode continuar sendo estabelecida por um motor IPsec conhecido, enquanto a forma de disponibilizá-la ao usuário fica desacoplada do sistema operacional. O resultado é uma implantação mais organizada, com dois modos de acesso e responsabilidades mais claras entre os componentes.

#FortiGate #IKEv2 #IPsec #strongSwan #WireGuard #Docker #Linux #VPN #OpenSource #Ciberseguranca #Infraestrutura
