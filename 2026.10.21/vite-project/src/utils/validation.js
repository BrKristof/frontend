const VALID_LICENCE = /^[A-Z]{3,4}-[0-9]{3}$/

export function validateForm(values){
    const errors = {}

    const trimmedLicence = values.rendszam.trim()
    if(!trimmedLicence ){
        errors.rendszam = "A rendzsám megadása kötelező"
    }
    if(!VALID_LICENCE.test(trimmedLicence)){
        errors.rendszam = "Kérjük adjon meg megfelelő rendszámot! (AAA-999 vagy AAAA-999)"
    }

    const year = values.evjarat*1
    if(year < 1960){
        errors.evjarat = "Kérjuk adjon meg 1960-nál nem régebbi évet"
    }
    if(year > new Date().getFullYear()){
        errors.evjarat = "Kerjük ne adjon meg jövőbeli évet!"
    }

    const fogyasztas = values.fogyasztas*1
    if(fogyasztas < 2.0){
        errors.fogyasztas = "Az autó fogyasztása nem lehet kevesebb 2.0-nál"
    }

    return errors
}