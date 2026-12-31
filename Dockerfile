FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
WORKDIR /srv/portfolio
COPY index.html 404.html style.css common.js data.js home.js projects.js avatar.jpg favicon.svg og.png ./
COPY CV_Muhamad_Deraya_Kautsar_ATS_ID.pdf CV_Muhamad_Deraya_Kautsar_ATS_EN.pdf ./
COPY logos/ ./logos/
