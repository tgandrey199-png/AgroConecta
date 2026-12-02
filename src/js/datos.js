import { esquemas } from './esquemas.js';

const hoy = new Date().toISOString().slice(0,10);
export const datos = {
  Usuario: [
    {IDUsuario:1,Nombre_usuario:'Administrador AgroVerde',Correo:'admin@agroverde.com',Contraseña:'demo1234',Telefono:'2221234567',Fecha_registro:hoy,Ultimo_acceso:hoy,Estado_cuenta:'Activo'},
    {IDUsuario:2,Nombre_usuario:'María López',Correo:'maria@agroverde.com',Contraseña:'demo1234',Telefono:'2227654321',Fecha_registro:hoy,Ultimo_acceso:hoy,Estado_cuenta:'Activo'}
  ],
  Agricultores:[{IDAgricultor:1,Nombre:'Juan',Ap:'Pérez',Am:'López',Telefono:'2221112233',Correo:'juan@example.com',Calle:'Reforma',Num_calle:'12',Colonia:'Centro',Fecha_registro:hoy,IDUsuario:2,IDLocalidad:1}],
  Localidades:[{IDLocalidad:1,Nombre_comunidad:'San Andrés',Municipio:'Puebla',Codigo_postal:'72810',Latitud:'19.05',Longitud:'-98.30',Estado_comunidad:'Activo'}],
  Terrenos:[{IDTerreno:1,Nombre_terreno:'El Encino',Superficie_hectareas:5,Tipo_suelo:'Franco',Sistema_riego:'Goteo',Latitud:'19.05',Longitud:'-98.30',Estado_terreno:'Activo',IDAgricultor:1,IDLocalidad:1}],
  Cultivos:[{IDCultivo:1,Fecha_siembra:hoy,Fecha_estimada_cosecha:'2027-03-01',Superficie_sembrada:2,Cantidad_semillas:120,Estado_cultivo:'En crecimiento',IDTerreno:1,IDTipo_cultivo:1}],
  Tipo_Cultivo:[{IDTipo_cultivo:1,Nombre_cultivo:'Maíz',Descripcion:'Cultivo de maíz',Temporada_siembra:'Primavera',Duracion_ciclo:'120 días',Estado_registro:'Activo'}],
  Productos:[{IDProducto:1,Nombre_producto:'Maíz',Descripcion:'Maíz de temporada',Unidad_medida:'kg',Temporada_produccion:'Primavera',Estado:'Activo',IDCategoria:1}],
  Categoria_Producto:[{IDCategoria:1,Nombre_categoria:'Granos',Descripcion:'Granos y semillas',Estado:'Activo'}],
  Inventario:[{IDInventario:1,Cantidad_disponible:500,Cantidad_reservada:50,Fecha_actualizacion:hoy,Estado_inventario:'Disponible',IDProducto:1}],
  Roles:[{IDRol:1,Nombre_rol:'Administrador',Descripcion:'Acceso general',Estado:'Activo'}],
  Roles_usuario:[{ID_Rol_Usuario:1,IDUsuario:1,IDRol:1}],
  administrador:[{IDAdministrador:1,IDUsuario:1}],
  supervisor:[{IDSupervisor:1,IDUsuario:2}],
  Clientes:[{IDClientes:1,Nombre_comprador:'Comercializadora del Centro',Telefono:'2225556677',Correo:'compras@example.com',Calle:'Juárez',Num_calle:'20',Colonia:'Centro',CP:'72000',Fecha_registro:hoy,IDTipo_comprador:1,IDUsuario:1}],
  Tipo_Comprador:[{IDTipo_comprador:1,Nombre_tipo:'Mayorista',Descripcion:'Compra por volumen',Estado:'Activo'}],
  Recomendaciones:[{IDRecomendacion:1,Tipo_recomendacion:'Riego',Descripcion:'Revisar humedad del terreno',Fecha_generacion:hoy,Nivel_prioridad:'Media',Justificacion:'Seguimiento del cultivo',Estado:'Pendiente',IDAgricultor:1}],
  Evaluaciones:[{IDEvaluacion:1,Calificacion:5,Comentarios:'Buena atención',Fecha_evaluacion:hoy,Estado_registro:'Registrada',IDPedido:1}],
  Pedidos:[{IDPedido:1,Fecha_pedido:hoy,Fecha_entrega_solicitada:hoy,Calle_entrega:'Juárez',Num_calle_entrega:'20',Colonia_entrega:'Centro',CP_entrega:'72000',Importe_total:2500,Estado_pedido:'Pendiente',Observaciones:'Entrega por la mañana',Precio_unitario:25,IDClientes:1}],
  Entregas:[{IDEntrega:1,Fecha_programada:hoy,Fecha_real:'',Responsable:'Equipo de reparto',Tipo_transporte:'Camioneta',Costo_transporte:200,Estado_entrega:'Programada',IDPedido:1}],
  Pagos:[{IDPago:1,Fecha_pago:hoy,Monto:2500,Metodo_pago:'Transferencia',Referencia_operacion:'TRX-001',Estado_pago:'Pagado',IDPedido:1}],
  Condiciones_Climaticas:[{IDCondicion:1,Fecha:hoy,Hora:'09:00',Temperatura:22,Humedad:60,Cantidad_precipitacion:0,Velocidad_viento:8,Observaciones:'Día despejado',IDTerreno:1}],
  Consumo_Agua:[{IDRiego:1,Fecha_riego:hoy,Hora_inicio:'07:00',Duracion_minutos:30,Litros_utilizados:500,Tipo_riego:'Goteo',Observaciones:'Riego programado',IDTerreno:1}],
  Publicaciones:[{IDPublicacion:1,Cantidad_disponible:300,Precio_unitario:25,Fecha_publicacion:hoy,Fecha_vencimiento:'2027-01-01',Descripcion:'Maíz de temporada',Estado_publicacion:'Activa',IDAgricultor:1,IDProducto:1}],
  Historial_Precios:[{IDPrecio:1,Fecha_registro:hoy,Precio_minimo:20,Precio_maximo:28,Precio_promedio:24,Unidad_medida:'kg',IDProducto:1}],
  Incidencias:[{IDIncidencia:1,Fecha_reporte:hoy,Tipo_incidencia:'Plaga',Descripcion_problema:'Revisión preventiva',Nivel_gravedad:'Baja',Estado_atencion:'Abierta',Observaciones:'Dar seguimiento',IDCultivo:1}],
  Cosechas:[{IDCosecha:1,Fecha_cosecha:hoy,Cantidad_obtenida:100,Unidad_medida:'kg',Calidad_producto:'Primera',Cantidad_perdida:5,Observaciones:'Cosecha de prueba',IDCultivo:1}],
  Insumos:[{IDInsumo:1,Nombre_insumo:'Fertilizante orgánico',Tipo_insumo:'Fertilizante',Unidad_medida:'kg',Descripcion:'Abono orgánico',Costo_unitario:120,Estado:'Activo'}],
  Insumo_Cultivo:[{IDAplicacion:1,Fecha_aplicacion:hoy,Cantidad_utilizada:10,Costo_total:1200,Observaciones:'Aplicación inicial',IDCultivo:1,IDInsumo:1}]
};
for (const tabla of Object.keys(esquemas)) if (!datos[tabla]) datos[tabla] = [];

export async function obtenerTablas(){return Object.keys(esquemas);}
export async function obtenerRegistros(tabla){return [...(datos[tabla] || [])];}
export async function obtenerRegistro(tabla,id){const pk=esquemas[tabla]?.[0];return (datos[tabla]||[]).find(x=>String(x[pk])===String(id))||null;}
export async function obtenerUsuarios(){return obtenerRegistros('Usuario');}
export async function obtenerUsuario(id){return obtenerRegistro('Usuario',id);}
export async function guardarRegistro(tabla,registro,id=null){
  if(!esquemas[tabla]) throw new Error('Módulo no encontrado');
  const pk=esquemas[tabla][0], lista=datos[tabla];
  if(id!==null){const index=lista.findIndex(x=>String(x[pk])===String(id));if(index<0)throw new Error('Registro no encontrado');lista[index]={...lista[index],...registro,[pk]:lista[index][pk]};return lista[index];}
  const nuevoId=Math.max(0,...lista.map(x=>Number(x[pk])||0))+1;
  const nuevo={...registro,[pk]:registro[pk]??nuevoId};lista.push(nuevo);return nuevo;
}
export async function eliminarRegistro(tabla,id){const pk=esquemas
  [tabla]?.[0];if(!pk)return false;const i=datos
  [tabla].findIndex(x=>String(x[pk])===String(id));if(i<0)return false;datos[tabla].splice(i,1);return true;}
