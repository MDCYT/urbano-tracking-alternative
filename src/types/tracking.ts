export interface TrackingResponse {
  success: boolean;
  message: string;
  code_error: number;
  data: PackageData[];
  query: string[];
}

export interface PackageData {
  sql_error: string;
  msg_error: string;
  error_sql?: number;
  guia_barra?: string;
  guia_texto: string;
  fecha_ss: string;
  rastreo: string;
  origen: string;
  destino: string;
  localidad: string;
  telefonos: string;
  e_mail: string;
  remite: string;
  cliente: string;
  piezas: Piece[];
  peso: string;
  estado: string;
  sub_estado: string;
  fecha_pu: string;
  fecha_dd: string;
  fecha_ad: string;
  fecha_er: string;
  fecha_dl: string;
  id_proceso: number;
  dir_px: string;
  dir_py: string;
  gps_px: string;
  gps_py: string;
  direccion: string;
  chk: string;
  guia: string;
  servicio: string;
  view_detalle: string;
  novedades: string;
  seller: string;
  contrato: string;
  desc_shi_estado?: string;
  id_piezas?: string;
  guia_contenido?: string;
  puntoUrbano?: UrbanPoint[];
  recibe_pedido: string;
  recibe_documento: string;
  recibe_direccion: string;
  fecha_entrega_pedido: string;
  fec_estado: string;
  flag_obs: number;
  nombre_cliente: string;
  progress_class: string;
  movimientos: Movement[];
  fotos: Photo[];
  nro_piezas: number;
}

export interface UrbanPoint {
  prov_codigo: string;
  x: string;
  y: string;
  prov_descri: string;
  dir_calle: string;
  ciudad: string;
  departamento: string;
  provincia: string;
  distrito: string;
}

export interface Piece {
  sql_error: string;
  msg_error: string;
  tipo: string;
  numerador: string;
  pza_numero: string;
  pieza: string;
  pza_barra: string;
  fecha_estado_pieza: string;
  estado_pieza: string;
  sku_descri: string;
  pza_peso: string;
  pza_pes_blz: string;
  pza_alto: string;
  pza_largo: string;
  pza_ancho: string;
  medidas: string;
}

export interface Movement {
  sql_error: string;
  msg_error: string;
  hora: string;
  detalle: string;
  agencia: string;
  anotaciones: string;
  chk: string;
  auditoria: string;
  gps_px: string;
  gps_py: string;
  comentario: string;
  sub_estado: string;
  fotos_mov?: Photo[];
}

export interface Photo {
  sql_error: string;
  msg_error: string;
  img_path: string;
  img_fecha_hora: string;
  img_tipo: string;
  img_px: string;
  img_py: string;
  img_id: string;
}