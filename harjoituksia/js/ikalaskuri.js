function laskeika(syntymaaika, tanaan = new Date()) {
    const aikaasetukset = {
        timeZone: "Europe/Helsinki"
    };
    const ajat = syntymaaika.split('-').map(Number);
    const syntymapaiva = new Date(`${ajat[0]}-${ajat[1]}-${ajat[2]}`);
    const paikallinenaika = new Date(syntymapaiva.toLocaleDateString('fi-FI', aikaasetukset));
    if (syntymapaiva > tanaan) {
        throw console.error(null);
    }
    const vuosiero = (((tanaan - paikallinenaika) / 86_400_000) / 365);
    let kuukausiero = tanaan.getMonth() - paikallinenaika.getMonth();
    if (kuukausiero < 0) {
        kuukausiero += 12;
    }
    let paivaero = tanaan.getDate() - paikallinenaika.getDate();

    console.log(`Olet ${Math.floor(vuosiero)} vuotta, ${kuukausiero} kuukautta, ${paivaero} päivää.`);
}

laskeika("1990-09-09")
