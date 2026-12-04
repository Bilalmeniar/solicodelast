function calculerSomme(tableau){
    let somme = 0;
    for(let i = 0; i < tableau.length; i++){
        somme += tableau[i];
    }
    return somme;
}

function calculerMoyen(tableau){
    let somme = calculerSomme(tableau);
    return somme / tableau.length;
}

function trouverMax(tableau){
    let max = tableau[0];
    for(let i = 1; i < tableau.length; i++){
        if(tableau[i] > max){
            max = tableau[i]
        }
    }
    return max
}

 let notes = [15, 12, 18, 11];

 let moyenne = calculerMoyen(notes);
 let noteMax = trouverMax(notes);
 
 console.log("=== BILAN DE CLASSE ===");
 console.log("Moyenne : " + moyenne + " / 20");
 console.log("Meilleure note : " + noteMax + " / 20");

 function calculerTotal(prixUnitaire, quantité){
    return prixUnitaire*quantité;
 }

 let Prix = calculerTotal(25, 4);
 console.log("Total calculé : " + Prix + " dh");

