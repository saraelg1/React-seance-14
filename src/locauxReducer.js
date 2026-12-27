const initial = {items : [], status : "idle", error:""};

export function locauxReducer(state=initial,action){
    switch(action.type){
    case "locaux/debut" :
        return {...state, status: "loading", error:""};

    case "locaux/charger":
        return {items : action.payload, status:"Succeeded", error:""};

    case "locaux/erreur":
        return {...state, status:"failed", error: action.payload};

    case "locaux/retirer":
        return {...state, items : state.items.filter(l=>String(l.id)!==String(action.payload))};

    default:
        return state;
    }
}