/**
 * Reservas ESAD Sevilla — backend inicial.
 * IMPORTANTE: este archivo es un esqueleto de desarrollo, no desplegar aún
 * con datos reales. Antes de producción hay que implementar autenticación,
 * autorización por rol, validación de solapamientos y registro de auditoría.
 */

const SHEETS = {
  ROOMS: 'AULAS',
  USERS: 'USUARIOS',
  BOOKINGS: 'RESERVAS',
  BLOCKS: 'BLOQUEOS',
  LOG: 'HISTORIAL',
  CONFIG: 'CONFIGURACION'
};

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      app: 'Reservas ESAD Sevilla',
      status: 'backend-initial',
      message: 'Backend inicial. No acepta reservas reales.'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Ejecutar manualmente una sola vez desde el editor de Apps Script. */
function inicializarBaseDeDatos() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const schemas = {
    AULAS: ['id','nombre','tipo','responsables','activa','observaciones'],
    USUARIOS: ['email','nombre','perfil','especialidad','curso','activo'],
    RESERVAS: ['id','email_solicitante','espacio_id','fecha','hora_inicio','hora_fin','motivo','observaciones','estado','visto_bueno_por','visto_bueno_fecha','autorizado_por','autorizado_fecha','creado_fecha','cancelado_por','cancelado_fecha'],
    BLOQUEOS: ['id','espacio_id','fecha','hora_inicio','hora_fin','motivo','creado_por','creado_fecha'],
    HISTORIAL: ['fecha_hora','usuario','accion','entidad','entidad_id','detalle'],
    CONFIGURACION: ['clave','valor']
  };
  Object.entries(schemas).forEach(([name, headers]) => {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.getRange(1,1,1,headers.length).setValues([headers]);
      sh.setFrozenRows(1);
      sh.getRange(1,1,1,headers.length).setFontWeight('bold');
    }
  });
  const roomSheet = ss.getSheetByName('AULAS');
  if (roomSheet.getLastRow() === 1) {
    const rooms = [
      ['a01','Angélica Liddell','ordinario','','TRUE',''],
      ['a02','Victorina Durán','ordinario','','TRUE',''],
      ['a03','Tía Norica','especial','','TRUE',''],
      ['a04','Fabiá','especial','','TRUE',''],
      ['a05','Molière','ordinario','','TRUE',''],
      ['a06','Beckett','ordinario','','TRUE',''],
      ['a07','Brecht','ordinario','','TRUE',''],
      ['a08','Meyerhold','ordinario','','TRUE',''],
      ['a09','Lorca','especial','','TRUE',''],
      ['a10','Lope de Vega','ordinario','','TRUE',''],
      ['a11','Lope de Rueda','especial','','TRUE',''],
      ['a12','Valle Inclán','ordinario','','TRUE',''],
      ['a13','Gades','ordinario','','TRUE',''],
      ['a14','Chéjov','ordinario','','TRUE',''],
      ['a15','Shakespeare','ordinario','','TRUE',''],
      ['a16','Grotowski','ordinario','','TRUE',''],
      ['a17','Biblioteca Justo Ruiz','especial','','TRUE',''],
      ['a18','Falla','ordinario','','TRUE',''],
      ['a19','Távora','ordinario','','TRUE',''],
      ['a20','Nieva','ordinario','','TRUE',''],
      ['a21','Calderón','ordinario','','TRUE',''],
      ['a22','Stanislavski','especial','','TRUE',''],
      ['a23','Victoria de los Ángeles','ordinario','','TRUE',''],
      ['a24','Svoboda','ordinario','','TRUE',''],
      ['a25','Fernando de Rojas','especial','','TRUE',''],
      ['a26','Anexo I de Vestuario','especial','','TRUE','']
    ];
    roomSheet.getRange(2,1,rooms.length,6).setValues(rooms);
  }
  const config = ss.getSheetByName('CONFIGURACION');
  if (config.getLastRow() === 1) {
    config.getRange(2,1,6,2).setValues([
      ['dias_reserva','Lunes-Viernes'],
      ['manana','09:00-15:00'],
      ['descanso','15:00-15:30'],
      ['tarde','15:30-21:30'],
      ['dramaturgia_desde','15:00 del día hábil anterior'],
      ['resto_alumnado_desde','08:00 del mismo día']
    ]);
  }
}
