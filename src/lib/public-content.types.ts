export interface Speaker {id:string;name:string;title:string;organisation:string;photo:string;photoWebp:string;altText:string;biography:string;edition:string[];visibility:string;sort_order:number}
export interface Organisation {id:string;name:string;edition:string;group:string;visibility:string;logo:string;logoWebp:string;altText:string;sort_order:number}
export interface AgendaDay {id:string;day:string;date:string;theme:string;invitation:string;sessions:{time:string;title:string}[];sort_order:number}
export interface PublicContent {speakers:Speaker[];organisations:Organisation[];days:AgendaDay[]}
