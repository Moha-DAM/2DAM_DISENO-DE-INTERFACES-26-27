// Interfaz Restaurante: generada con quicktype a partir de
// http://localhost:3000/locations (la respuesta con id) y corregida a mano:
// - phone y address son opcionales (?): 13 restaurantes no tienen phone
//   y 7 no tienen address.
// - quicktype creó tipos cerrados para algunos campos, por ejemplo
//   Territory = "Gipuzkoa" | "Bizkaia" | ... | "BIZKAIA" | "".
//   Los cambiamos todos por string: los datos pueden cambiar y
//   no queremos depender de cómo está escrito cada valor.
export interface Restaurante {
  id: string; // lo genera json-server: cambia cada vez que se reinicia
  documentName: string;
  documentDescription: string;
  templateType: string;
  locality: string;
  qualityQ: string;
  qualityIconDescription: string;
  accesibility: string;
  accesibilityIconDescription: string;
  phone?: string;
  address?: string;
  marks: string;
  physical: string;
  visual: string;
  auditive: string;
  intellectual: string;
  organic: string;
  qualityAssurance: string;
  tourismEmail: string;
  web: string;
  importance: string;
  room: string;
  productClub: string;
  visit: string;
  capacity: string;
  store: string;
  gastronomical: string;
  surfing: string;
  postalCode: string;
  restorationType: string;
  recomended: string;
  recomendedURLIcon: string;
  recomendedIconDescription: string;
  restaurant: string;
  bodega: string;
  michelinStar: string;
  repsolSun: string;
  latitudelongitude: string;
  latwgs84: string;
  lonwgs84: string;
  placename: string;
  municipality: string;
  municipalitycode: string;
  postalcode: string;
  territory: string;
  territorycode: string;
  country: string;
  countrycode: string;
  email: string;
  webpage: string;
  friendlyUrl: string;
  physicalUrl: string;
  dataXML: string;
  metadataXML: string;
}
