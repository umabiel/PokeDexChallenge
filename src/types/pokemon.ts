export interface PokemonListItem  {
    name: string;
    url: string;
}

export interface PokemonListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: PokemonListItem[];
}

export interface PokemonType {
    slot: number;
    type: {
        name: string;
        url: string;
    };
}

export interface PokemonSprites {
    front_default: string;
    front_shiny?: string;
    front_female?: string;
    front_shiny_female?: string;
    back_default?: string;
    back_shiny?: string;
    back_female?: string;
    back_shiny_female?: string;
    other?:any;
}

export interface PokemonStat {
    base_stat: number;
    effort: number;
    stat: {
        name: string;
        url: string;
    };
}
export interface PokemonMoveVersionDetail {
    level_learned_at: number;
    move_learn_method: {
        name: string;
        url: string;
    };
    version_group: {
        name: string;
        url: string;
    };
}

export interface PokemonMove {
    move: {
        name: string;
        url: string;
    };
    version_group_details: PokemonMoveVersionDetail[];
}

export interface PokemonAbility {
    ability: {
        name: string;
        url: string;
    };
    is_hidden: boolean;
    slot: number;
}

export interface PokemonDetail {
    id: number;
    name: string;
    height: number;
    weight: number;
    types: PokemonType[];
    sprites: PokemonSprites;
    stats: PokemonStat[];
    moves: PokemonMove[];
    abilities?: PokemonAbility[];
}

export interface EvolutionDetail {
    min_level: number | null;
    trigger: {
        name: string;
        url: string;
    };
    item: {
        name: string;
        url: string;
    } | null;
}

export interface EvolutionChainLink {
    species: {
        name: string;
        url: string;
    };
    evolution_details: EvolutionDetail[];
    evolves_to: EvolutionChainLink[];
}

export interface EvolutionChainResponse {
    id: number;
    chain: EvolutionChainLink;
}

export interface PokemonSpeciesResponse {
    evolution_chain: {
        url: string;
    };
    genera: Array<{
        genus: string;
        language: {
            name: string;
        };
    }>;
    gender_rate: number;
    egg_groups: Array<{
        name: string;
    }>;
    hatch_counter: number;
}

export interface EvolutionStage {
    id: number;
    name: string;
    spriteUrl: string;
    minLevel: number | null;
    trigger: string | null;
    itemName: string | null;
}