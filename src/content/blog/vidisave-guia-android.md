---
title: 'VidiSave no Android: baixe, organize e assista offline'
description: 'Conheça o VidiSave, entenda como usar, onde obter o APK com segurança e quais limites do Android afetam downloads em segundo plano.'
pubDate: '2026-12-05'
heroImage: '/images/vidisave-guia-capa.svg'
author: 'Jeiel Miranda'
---

O **VidiSave** é um aplicativo Android para salvar vídeos de links compatíveis do Facebook e Instagram. A ideia é direta: copiar um link, abrir o aplicativo, iniciar o download e encontrar o arquivo na galeria ou na biblioteca do próprio app.

Sem complicação: **copie, cole, acompanhe e assista**.

![Ilustração do VidiSave em um celular, com campo para colar link e progresso de download](/images/vidisave-guia-capa.svg)

> **Em poucas palavras:** o VidiSave ajuda a guardar no aparelho vídeos que você tem direito de baixar, para consultar depois, inclusive sem conexão com a internet.

## O que você consegue fazer

- **Baixar vídeos compatíveis** do Facebook e Instagram, quando o conteúdo e a plataforma permitem.
- **Escolher qualidade**, conforme as opções disponíveis para aquele link.
- **Acompanhar o progresso** enquanto o download acontece.
- **Salvar na galeria** do Android.
- **Consultar o histórico** de arquivos baixados.
- **Compartilhar vídeos** usando os recursos do próprio Android.
- **Assistir offline** pelo player integrado.
- **Exportar um arquivo** para outro local usando o seletor de documentos do sistema.

A disponibilidade de cada vídeo depende do link, da plataforma, da conexão e das restrições de acesso. Nenhum aplicativo consegue garantir que todo conteúdo estará disponível para download.

## Como usar: quatro passos

![Passo a passo ilustrado: copiar o link, colar no VidiSave, acompanhar o progresso e assistir offline](/images/vidisave-fluxo.svg)

1. **Copie o link:** no Facebook ou Instagram, use a opção de compartilhar e copie o endereço do conteúdo.
2. **Abra o VidiSave:** cole o link no campo indicado.
3. **Inicie o download:** escolha a qualidade disponível e acompanhe o andamento.
4. **Encontre seu vídeo:** consulte a biblioteca do aplicativo ou a galeria do celular.

Se o link não funcionar, confirme se o conteúdo está acessível, se o endereço foi copiado por completo e se a plataforma ainda permite aquele tipo de acesso. Alguns links privados, temporários ou protegidos não são compatíveis.

## Onde baixar com segurança

O código-fonte do projeto está disponível publicamente no GitHub:

- **Código-fonte:** [Miranda3000-CPU/VidiSave](https://github.com/Miranda3000-CPU/VidiSave)
- **Versões e APKs publicados:** [GitHub Releases](https://github.com/Miranda3000-CPU/VidiSave/releases)
- **Execuções de compilação:** [GitHub Actions](https://github.com/Miranda3000-CPU/VidiSave/actions)

**Importante:** na data desta publicação, não foi localizada uma versão publicada na página Releases. Se ela estiver vazia, significa que ainda não há um APK oficial de release disponível por esse canal. Não baixe instaladores de sites desconhecidos nem versões reempacotadas por terceiros. Quando houver uma versão oficial, confira a versão e as informações da publicação antes de instalar.

O repositório disponibiliza o código para consulta e compilação. A presença de código público, por si só, não substitui uma licença de software: a licença aplicável deve estar indicada no próprio repositório para definir formalmente as permissões de uso, modificação e redistribuição.

## Instalação do APK: o que o Android pode perguntar

Quando um APK é instalado fora da Play Store, o Android pode mostrar uma tela de segurança. Isso é uma proteção do sistema, não necessariamente um sinal de que o aplicativo seja malicioso.

![Infográfico sobre notificações, armazenamento e limites de execução em segundo plano do Android](/images/vidisave-android-regras.svg)

### 1. Permitir instalação pelo navegador ou gerenciador de arquivos

Em aparelhos que permitem instalação por APK, o Android pode pedir autorização para a origem usada no download, como o navegador ou o gerenciador de arquivos.

- Abra as configurações somente quando o próprio Android apresentar essa orientação.
- Autorize a instalação para a origem que você escolheu, se confiar no arquivo e tiver confirmado que veio do projeto oficial.
- Depois da instalação, você pode voltar às configurações e desativar novamente essa autorização.

Os nomes dos menus variam entre fabricantes e versões do Android. Não é necessário desativar a proteção geral do aparelho nem instalar aplicativos auxiliares para isso.

### 2. Notificações no Android 13 ou superior

O Android 13 introduziu uma permissão em tempo de execução para notificações. O VidiSave declara `POST_NOTIFICATIONS` para exibir avisos, como o andamento ou a conclusão do download.

Se você negar essa permissão, poderá deixar de ver algumas notificações. Isso não significa que o download tenha sido automaticamente cancelado. O Android também mantém controles próprios para acompanhar serviços em execução.

### 3. Salvamento sem acesso amplo à sua galeria

O manifesto do projeto não declara as permissões amplas `READ_MEDIA_IMAGES`, `READ_MEDIA_VIDEO` nem `READ_EXTERNAL_STORAGE`. O armazenamento usa recursos do Android:

- **MediaStore:** publica o vídeo na coleção de mídia do aparelho para que ele apareça na galeria.
- **Storage Access Framework (SAF):** abre o seletor do sistema quando você escolhe exportar um arquivo.
- **FileProvider:** permite compartilhar arquivos com outros aplicativos sem expor diretamente o caminho interno.

A permissão antiga `WRITE_EXTERNAL_STORAGE` está limitada a dispositivos até o Android 9 (API 28), conforme o manifesto atual do projeto.

### 4. Downloads em segundo plano

Para manter um download ativo, o aplicativo declara um serviço em primeiro plano do tipo `dataSync`. O Android exige que esse tipo de serviço seja declarado corretamente e impõe limites de execução.

Em aparelhos com Android 15 ou superior, aplicativos que usam `dataSync` e têm como alvo o Android 15 ou superior ficam sujeitos a um limite agregado de **seis horas em cada período de 24 horas enquanto estão em segundo plano**. Esse limite é administrado pelo sistema; não é uma configuração do VidiSave.

Na prática, downloads comuns tendem a terminar muito antes disso. Em transferências excepcionalmente longas, o sistema pode exigir que o serviço encerre ou que o usuário volte a interagir com o aplicativo.

## Privacidade e segurança: o que observar

- Instale somente uma versão obtida nos canais oficiais do projeto.
- Não informe sua senha do Facebook ou Instagram ao VidiSave.
- Não compartilhe links privados nem conteúdo de outras pessoas sem autorização.
- Mantenha o Android e o aplicativo atualizados.
- Se o Android exibir um alerta, leia a mensagem antes de prosseguir. Não ignore avisos de segurança para forçar uma instalação.

O aplicativo precisa de internet para localizar e baixar o conteúdo. Depois que o arquivo está salvo no dispositivo, o player local pode reproduzi-lo sem conexão.

## Para quem desenvolve: arquitetura do aplicativo

O VidiSave é desenvolvido para Android com **Kotlin, Jetpack Compose e Material 3**. A estrutura do repositório separa interface, extração, armazenamento, notificações e reprodução.

![Diagrama da arquitetura do VidiSave com Compose, serviço de download, MediaStore, Room, DataStore e ExoPlayer](/images/vidisave-arquitetura.svg)

| Componente | Responsabilidade |
| --- | --- |
| Jetpack Compose | Interface e navegação |
| OkHttp / SocialVideoExtractor | Requisições e extração de informações de mídia |
| VideoDownloadService | Download com serviço em primeiro plano e progresso |
| MediaStore | Publicação dos vídeos na galeria |
| Storage Access Framework | Exportação escolhida pelo usuário |
| Room | Histórico local de mídias |
| DataStore | Preferências, como qualidade padrão |
| Media3 ExoPlayer | Reprodução offline |
| FileProvider | Compartilhamento controlado de arquivos |

O manifesto atual declara `minSdk 24` e `targetSdk 36`. Isso indica compatibilidade mínima declarada com Android 7.0 (API 24), enquanto o aplicativo é preparado para as regras de destino do Android 16 (API 36). A compatibilidade real também depende do aparelho, da arquitetura e da versão do APK instalado.

### Pontos de atenção para contribuições

- Trate URLs externas como entrada não confiável e valide esquemas e hosts antes de processá-las.
- Não registre tokens, cookies, URLs privadas ou dados pessoais em logs.
- Mantenha serviços e provedores não exportados quando não precisarem ser acessados por outros apps.
- Use armazenamento mediado pelo Android em vez de solicitar acesso amplo a arquivos sem necessidade.
- Trate erros de rede, links indisponíveis, cancelamento e limites do sistema sem travar a interface.
- Teste o ciclo de vida do serviço em Android 13, 14, 15 e 16, incluindo permissão de notificação negada e limites de execução em segundo plano.

## Use com responsabilidade

O VidiSave é uma ferramenta. O direito de baixar, guardar ou compartilhar um vídeo depende de quem criou o conteúdo, das permissões recebidas e das regras da plataforma. Dê preferência a vídeos próprios, conteúdos com autorização ou materiais licenciados para esse uso.

**Quer conhecer o projeto?** Acesse o [repositório VidiSave](https://github.com/Miranda3000-CPU/VidiSave) e acompanhe as [publicações oficiais](https://github.com/Miranda3000-CPU/VidiSave/releases).

## Documentação oficial do Android

- [Permissão de notificações no Android 13](https://developer.android.com/develop/ui/views/notifications/notification-permission)
- [Limites de serviços em primeiro plano](https://developer.android.com/develop/background-work/services/fgs/timeout)
- [Tipos de serviços em primeiro plano](https://developer.android.com/develop/background-work/services/fgs/service-types)
- [Armazenamento compartilhado e MediaStore](https://developer.android.com/training/data-storage/shared/media)

