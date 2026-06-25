export async function getYugiohCards(name: string){
    try
    {
        const response = await fetch("https://db.ygoprodeck.com/api/v7/cardinfo.php?name=" + name + "&format=genesys&misc=yes")
        .then((result) => result.json())

        console.log(response.data);
        return response.data;
    }

    catch(error)
    {
        console.log("Results not found", error);
    }
}