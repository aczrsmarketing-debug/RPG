// ============================================================
// RPG HÁBITOS - Google Apps Script
// Copia este código en un nuevo Google Apps Script y despliégalo
// como Web App con acceso "Cualquier persona"
// ============================================================

const SHEET_NAME = 'RPG_Datos';
const SECRET_KEY = 'TU_CLAVE_SECRETA_AQUI'; // Cambia esto

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    
    // Verificar clave de seguridad
    if (body.key !== SECRET_KEY) {
      return ContentService.createTextOutput(JSON.stringify({error:'Unauthorized'}))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    if (body.action === 'sync') {
      return syncData(body.data);
    }
    
    if (body.action === 'getParty') {
      return getPartyData(body.partyId);
    }
    
    return ContentService.createTextOutput(JSON.stringify({error:'Unknown action'}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch(err) {
    return ContentService.createTextOutput(JSON.stringify({error: err.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  const userId = e.parameter.userId;
  const key = e.parameter.key;
  
  if (key !== SECRET_KEY) {
    return ContentService.createTextOutput(JSON.stringify({error:'Unauthorized'}))
      .setMimeType(ContentService.MimeType.JSON);
  }
  
  return getUserData(userId);
}

function syncData(userData) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['ID', 'Nombre', 'Nivel', 'Rango', 'XP', 'HP', 'Racha', 
                     'Fuerza', 'Mente', 'Agilidad', 'Disciplina', 'Vitalidad', 'Carisma',
                     'Sagas Activas', 'Última Actualización']);
  }
  
  const timestamp = new Date().toISOString();
  const rowData = [
    userData.id,
    userData.name,
    userData.level,
    userData.rank || getRank(userData.level),
    userData.xp,
    userData.hp || 100,
    userData.streak || 0,
    userData.stats?.fuerza || 0,
    userData.stats?.mente || 0,
    userData.stats?.agilidad || 0,
    userData.stats?.disciplina || 0,
    userData.stats?.vitalidad || 0,
    userData.stats?.carisma || 0,
    JSON.stringify(userData.sagas?.map(s => ({id:s.id,name:s.habitName,category:s.category})) || []),
    timestamp
  ];
  
  // Check if user exists
  const data = sheet.getDataRange().getValues();
  let found = false;
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === userData.id) {
      sheet.getRange(i+1, 1, 1, rowData.length).setValues([rowData]);
      found = true;
      break;
    }
  }
  if (!found) sheet.appendRow(rowData);
  
  return ContentService.createTextOutput(JSON.stringify({success:true, timestamp}))
    .setMimeType(ContentService.MimeType.JSON);
}

function getUserData(userId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) return ContentService.createTextOutput(JSON.stringify({error:'No data'}))
    .setMimeType(ContentService.MimeType.JSON);
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === userId) {
      const row = {};
      headers.forEach((h,j) => row[h] = data[i][j]);
      return ContentService.createTextOutput(JSON.stringify({success:true, data:row}))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }
  return ContentService.createTextOutput(JSON.stringify({error:'User not found'}))
    .setMimeType(ContentService.MimeType.JSON);
}

function getRank(level) {
  if (level >= 76) return 'S';
  if (level >= 61) return 'A';
  if (level >= 46) return 'B';
  if (level >= 31) return 'C';
  if (level >= 16) return 'D';
  return 'E';
}
