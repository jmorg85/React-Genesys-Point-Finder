export async function getYugiohCardsByName(name: string, searchCategory: string){
    try
    {
        if(searchCategory == "card")
        {
            console.log("card was selected");
            const response = await fetch("https://db.ygoprodeck.com/api/v7/cardinfo.php?name=" + name + "&format=genesys&misc=yes")
            .then((result) => result.json())

            return response.data;
        }

        else if(searchCategory == "archetype")
        {
            console.log("archetype was selected");
            const response = await fetch("https://db.ygoprodeck.com/api/v7/cardinfo.php?archetype=" + name + "&format=genesys&misc=yes")
            .then((result) => result.json())

            return response.data;
        }
        
    }

    catch(error)
    {
        console.log("Results not found", error);
    }
}