FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html 404.html robots.txt sitemap.xml /usr/share/nginx/html/
COPY catalogo/ /usr/share/nginx/html/catalogo/
COPY moitalab/ /usr/share/nginx/html/moitalab/
COPY projetos/ /usr/share/nginx/html/projetos/
COPY indicadores/ /usr/share/nginx/html/indicadores/
COPY blog/ /usr/share/nginx/html/blog/
COPY contato/ /usr/share/nginx/html/contato/
COPY privacidade/ /usr/share/nginx/html/privacidade/
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/
COPY assets/ /usr/share/nginx/html/assets/
EXPOSE 80
