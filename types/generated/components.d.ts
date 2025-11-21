import type { Schema, Struct } from '@strapi/strapi';

export interface ComponentOfertaPrincipalProductos
  extends Struct.ComponentSchema {
  collectionName: 'components_component_oferta_principal_productos';
  info: {
    displayName: 'Oferta Principal Productos';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ComponentOfertasEspecialesPortada
  extends Struct.ComponentSchema {
  collectionName: 'components_component_ofertas_especiales_portadas';
  info: {
    displayName: 'Oferta Especial Portada';
    icon: 'crown';
  };
  attributes: {
    badge: Schema.Attribute.String;
    badge_color: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    price_from: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComponentOfertasEspecialesProductos
  extends Struct.ComponentSchema {
  collectionName: 'components_component_ofertas_especiales_productos';
  info: {
    displayName: 'Oferta Especial Productos';
    icon: 'crown';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    price_or_gift: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'component.oferta-principal-productos': ComponentOfertaPrincipalProductos;
      'component.ofertas-especiales-portada': ComponentOfertasEspecialesPortada;
      'component.ofertas-especiales-productos': ComponentOfertasEspecialesProductos;
    }
  }
}
