function getPublicIp() {
    return fetch('https://api64.ipify.org')
        .then(response => response.text())
        .catch(() => 'UNKNOWN');
}

function obterLocalizacao(ip) {
    if (ip === 'UNKNOWN') {
        return Promise.resolve(['Desconhecido', 'Desconhecido', 'Desconhecido']);
    }

    const url = `http://ipinfo.io/${ip}/json`;
    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao obter localização');
            }
            return response.json();
        })
        .then(geoData => [
            geoData.country || 'Desconhecido',
            geoData.region || 'Desconhecido',
            geoData.city || 'Desconhecido'
        ])
        .catch(() => ['Erro', 'Erro', 'Erro']);
}

export { getPublicIp, obterLocalizacao };