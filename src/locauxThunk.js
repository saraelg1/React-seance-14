export function chargerLocaux(){
    return function(dispatch){
        const echec = ()=>dispatch({type:"locaux/erreur", payload:"Lecture impossible"});
        dispatch({type:"locaux/debut"});
        return fetch("/locaux.json").then(r => {
            if(!r.ok) return echec();
            return r.json().then(data=>dispatch({type:"locaux/charger", payload:data}));
        }).then(undefined, echec);
    };
}

export function retirerDeuxLocaux(id1, id2){
    return function(dispatch){
        dispatch({type:"locaux/retirer", payload:id1});
        dispatch({type:"locaux/retirer", payload:id2});
    }
}