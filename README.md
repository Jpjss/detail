# JF Moto Detail

## Conteúdo e preços

Edite `config/site.ts` para atualizar telefone, mensagens de WhatsApp, imagens, localização, preços e listas dos Stages. Quando um preço mudar, atualize também a mensagem de agendamento correspondente e a descrição de SEO em `app/layout.tsx`. Instagram, endereço e horários estão vazios até serem informados. A seção de depoimentos não é exibida enquanto não houver conteúdo real.

## Imagens

Substitua os arquivos em `public/images` por imagens próprias e atualize os caminhos em `config/site.ts`. As imagens de motos e serviços atuais são geradas por IA e identificadas como ilustrativas. As imagens de comparação são diferentes e não representam uma transformação real; substitua ambas por fotos correspondentes, autorizadas e consistentes antes de apresentá-las como trabalho realizado. Os arquivos do mascote foram fornecidos pela empresa.

## SEO

O sitemap usa `VERCEL_PROJECT_PRODUCTION_URL` quando disponível; sem um domínio de produção configurado, ele fica vazio para evitar URLs inventadas.
