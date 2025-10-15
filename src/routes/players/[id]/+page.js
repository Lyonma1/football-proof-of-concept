// SvelteKit load function to fetch player data based on the id parameter
export async function load({ fetch, params }) {
    const res = await fetch(`https://my.api.mockaroo.com/players/${params.id}.json?key=1c2be0a0`);
    const player = await res.json();
    return { player };
}