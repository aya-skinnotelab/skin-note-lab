// ==============================================
// Skin Note Lab - Google Apps Script
// フォーム送信を受け取り、スプレッドシートへ自動保存
// ==============================================

// ★ スプレッドシートのIDを設定してください
var SPREADSHEET_ID = 'ここにスプレッドシートのIDを貼り付ける';

var SHEET_NAMES = {
  CUSTOMER_LIST:    '顧客一覧',
  COUNSELING_CARTE: '初回カルテ',
  HISTORY:          'カウンセリング履歴',
  SALES:            '売上管理',
  TASKS:            'タスク管理',
};

var STATUS_COLORS = {
  '申込':      '#FFF3CD',
  '支払待ち':  '#FFE0B2',
  'サポート中': '#C8E6C9',
  '終了':      '#E0E0E0',
  '初回のみ':  '#E3F2FD',
};

var PHOTO_COLORS = {
  '未提出': '#FFCDD2',
  '受領済': '#BBDEFB',
};

// POST受信（フォームからのデータが届く）
function doPost(e) {
  var output = ContentService.createTextOutput();
  output.setMimeType(ContentService.MimeType.JSON);
  try {
    var data = JSON.parse(e.postData.contents);
    var customerId = addToCustomerList(data);
    output.setContent(JSON.stringify({ success: true, customerId: customerId }));
  } catch (error) {
    Logger.log('エラー: ' + error.toString());
    output.setContent(JSON.stringify({ success: false, message: error.toString() }));
  }
  return output;
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ status: 'running' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function addToCustomerList(data) {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheetByName(SHEET_NAMES.CUSTOMER_LIST);
  if (!sheet) throw new Error('顧客一覧シートが見つかりません');

  var lastRow = sheet.getLastRow();
  var customerId = generateCustomerId(sheet, lastRow);
  var now = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy/MM/dd HH:mm');
  var today = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy/MM/dd');

  var rowData = [
    customerId, data.name, data.age, data.lineName, data.phone,
    data.email || '', '', '', '', '申込', '未提出', '', '',
    data.skinConcern, today, data.startTiming, data.question || '', now,
  ];

  sheet.appendRow(rowData);
  var newRow = sheet.getLastRow();
  applyStatusColor(sheet, newRow, '申込');
  applyPhotoColor(sheet, newRow, '未提出');
  sheet.setRowHeight(newRow, 28);

  return customerId;
}

function generateCustomerId(sheet, lastRow) {
  if (lastRow <= 1) return 'SNL-0001';
  var lastId = sheet.getRange(lastRow, 1).getValue();
  if (typeof lastId === 'string' && lastId.startsWith('SNL-')) {
    var num = parseInt(lastId.replace('SNL-', ''), 10);
    return 'SNL-' + String(num + 1).padStart(4, '0');
  }
  return 'SNL-' + String(lastRow).padStart(4, '0');
}

function applyStatusColor(sheet, row, status) {
  var color = STATUS_COLORS[status];
  if (color) sheet.getRange(row, 10, 1, 1).setBackground(color);
}

function applyPhotoColor(sheet, row, photoStatus) {
  var color = PHOTO_COLORS[photoStatus];
  if (color) sheet.getRange(row, 11, 1, 1).setBackground(color);
}

// ★ 初回のみ手動で実行：全シートを自動作成
function setupSpreadsheet() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var existingSheets = ss.getSheets().map(function(s) { return s.getName(); });

  setupCustomerListSheet(ss, existingSheets);
  setupCounselingCarteSheet(ss, existingSheets);
  setupHistorySheet(ss, existingSheets);
  setupSalesSheet(ss, existingSheets);
  setupTasksSheet(ss, existingSheets);

  SpreadsheetApp.getUi().alert('✅ セットアップ完了！全シートが作成されました。');
}

function setupCustomerListSheet(ss, existingSheets) {
  var sheet = existingSheets.indexOf(SHEET_NAMES.CUSTOMER_LIST) === -1
    ? ss.insertSheet(SHEET_NAMES.CUSTOMER_LIST)
    : ss.getSheetByName(SHEET_NAMES.CUSTOMER_LIST);

  var headers = ['顧客ID','名前','年齢','LINE名','電話番号','メールアドレス',
    '初回カウンセリング日','継続開始日','終了予定日','ステータス','写真受領',
    '次回予約日','最終カウンセリング日','備考','申込日','開始希望時期','ご質問','登録日時'];

  var headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setValues([headers]);
  headerRange.setBackground('#6A9173').setFontColor('#FFFFFF').setFontWeight('bold').setFontSize(11);

  [90,100,50,100,120,180,130,110,110,90,80,110,130,200,90,110,200,140].forEach(function(w,i){
    sheet.setColumnWidth(i+1, w);
  });
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(2);
}

function setupCounselingCarteSheet(ss, existingSheets) {
  var sheet = existingSheets.indexOf(SHEET_NAMES.COUNSELING_CARTE) === -1
    ? ss.insertSheet(SHEET_NAMES.COUNSELING_CARTE)
    : ss.getSheetByName(SHEET_NAMES.COUNSELING_CARTE);

  var items = [
    ['── 基本情報 ──',''],['顧客ID',''],['名前',''],['年齢',''],['カウンセリング日',''],['',''],
    ['── 理想の肌 ──',''],['理想の肌',''],['',''],
    ['── 現在の肌悩み ──',''],['肌悩み（詳細）',''],['肌タイプ',''],['敏感肌かどうか',''],['',''],
    ['── スキンケア習慣 ──',''],['朝洗顔',''],['クレンジング',''],['現在使用中スキンケア',''],['日焼け止め',''],['メイク',''],['',''],
    ['── 生活習慣 ──',''],['水分補給',''],['食事',''],['調味料',''],['サプリ',''],['睡眠',''],['運動',''],['便通',''],['',''],
    ['── 体の状態 ──',''],['生理周期',''],['ストレス',''],['アレルギー',''],['',''],
    ['── 分析・プラン ──',''],['改善ポイント',''],['原因（仮説）',''],['宿題',''],['次回確認事項',''],['次回予約日',''],
  ];

  sheet.getRange(1,1,items.length,2).setValues(items);
  sheet.setColumnWidth(1, 200);
  sheet.setColumnWidth(2, 400);

  [1,7,10,15,22,31,37].forEach(function(row) {
    sheet.getRange(row,1).setBackground('#E8F5E9').setFontWeight('bold').setFontColor('#2E7D32');
  });
}

function setupHistorySheet(ss, existingSheets) {
  var sheet = existingSheets.indexOf(SHEET_NAMES.HISTORY) === -1
    ? ss.insertSheet(SHEET_NAMES.HISTORY)
    : ss.getSheetByName(SHEET_NAMES.HISTORY);

  var headers = ['日付','顧客ID','お客様名','カウンセリング内容','宿題','肌の変化','写真確認','次回予約日','備考'];
  var hr = sheet.getRange(1,1,1,headers.length);
  hr.setValues([headers]);
  hr.setBackground('#6A9173').setFontColor('#FFFFFF').setFontWeight('bold');
  [100,80,100,300,200,200,80,110,200].forEach(function(w,i){ sheet.setColumnWidth(i+1,w); });
  sheet.setFrozenRows(1);
}

function setupSalesSheet(ss, existingSheets) {
  var sheet = existingSheets.indexOf(SHEET_NAMES.SALES) === -1
    ? ss.insertSheet(SHEET_NAMES.SALES)
    : ss.getSheetByName(SHEET_NAMES.SALES);

  var headers = ['日付','顧客ID','お客様名','サービス','金額','支払方法','支払状況','備考'];
  var hr = sheet.getRange(1,1,1,headers.length);
  hr.setValues([headers]);
  hr.setBackground('#6A9173').setFontColor('#FFFFFF').setFontWeight('bold');
  [100,80,100,150,90,100,80,200].forEach(function(w,i){ sheet.setColumnWidth(i+1,w); });
  sheet.getRange(1,10).setValue('月別売上集計').setBackground('#4CAF50').setFontColor('#FFFFFF').setFontWeight('bold');
  sheet.setFrozenRows(1);
}

function setupTasksSheet(ss, existingSheets) {
  var sheet = existingSheets.indexOf(SHEET_NAMES.TASKS) === -1
    ? ss.insertSheet(SHEET_NAMES.TASKS)
    : ss.getSheetByName(SHEET_NAMES.TASKS);

  sheet.getRange('A1').setValue('今日のタスク管理');
  sheet.getRange('A1').setBackground('#6A9173').setFontColor('#FFFFFF').setFontWeight('bold').setFontSize(13);
  sheet.getRange('A1:F1').merge();

  var taskHeaders = ['完了','タスク種別','内容','対象顧客','期限','備考'];
  sheet.getRange(2,1,1,taskHeaders.length).setValues([taskHeaders]);
  sheet.getRange(2,1,1,taskHeaders.length).setBackground('#B8D4BC').setFontWeight('bold');

  var tasks = [['☐','LINE返信','','','',''],['☐','写真確認','','','',''],
    ['☐','宿題送付','','','',''],['☐','予約確認','','','',''],['☐','フォロー連絡','','','','']];
  sheet.getRange(3,1,tasks.length,taskHeaders.length).setValues(tasks);
  [40,120,250,120,90,200].forEach(function(w,i){ sheet.setColumnWidth(i+1,w); });
}

// ステータス変更時に自動色付け（トリガー設定が必要）
function onEdit(e) {
  var sheet = e.source.getActiveSheet();
  var range = e.range;
  var row = range.getRow();
  var col = range.getColumn();
  if (sheet.getName() !== SHEET_NAMES.CUSTOMER_LIST) return;
  if (row <= 1) return;
  if (col === 10) applyStatusColor(sheet, row, range.getValue());
  if (col === 11) applyPhotoColor(sheet, row, range.getValue());
}
