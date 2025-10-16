// Google Apps Script API サービス

const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycby8dHHURZJmKpkMaJdPkwQXRpZ12J9ReCApn2NlSRV0Kiv62g_AqWNjY-tpbzECHn_Ohg/exec';

/**
 * 活動報告データを取得する
 */
export const getActivities = async () => {
  try {
    const response = await fetch(`${GAS_WEB_APP_URL}?path=activities`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // エラーレスポンスのチェック
    if (data.error) {
      throw new Error(data.error);
    }
    
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('活動報告の取得に失敗しました:', error);
    // フォールバック用のサンプルデータを返す
    return [
      {
        ID: 1,
        タイトル: '文化祭実行委員会の募集について',
        日付: '2025-10-05',
        カテゴリー: '行事',
        内容: '今年度の文化祭「青春祭」の実行委員を募集しています。企画・運営・装飾・広報など様々な分野で活躍できます。文化祭を通じて学校全体を盛り上げ、素晴らしい思い出を作りましょう。多くの皆さんの積極的な参加をお待ちしています。',
        画像URL: '/src/assets/festival.jpg'
      },
      {
        ID: 2,
        タイトル: '生徒会役員選挙の実施について',
        日付: '2025-10-03',
        カテゴリー: '選挙',
        内容: '来年度の生徒会役員選挙を11月15日（金）に実施します。立候補の受付を10月20日から開始し、演説会は11月10日に予定しています。学校をより良くしたいという熱意のある皆さんの立候補をお待ちしています。',
        画像URL: '/src/assets/school-event.jpg'
      },
      {
        ID: 3,
        タイトル: '地域清掃ボランティア活動報告',
        日付: '2025-10-01',
        カテゴリー: 'ボランティア',
        内容: '9月28日に実施した地域清掃活動に、生徒会メンバーを中心に50名の生徒が参加しました。学校周辺の公園や歩道を清掃し、地域の方々からも感謝の言葉をいただきました。次回は11月に実施予定です。',
        画像URL: '/src/assets/school-building.jpg'
      },
      {
        ID: 4,
        タイトル: '生徒会定例会議開催報告',
        日付: '2025-09-28',
        カテゴリー: '会議',
        内容: '9月の定例会議では、文化祭の準備状況、新入生歓迎会の反省、今後のイベント企画について話し合いました。各委員会からの報告も行い、学校生活の向上に向けた具体的な取り組みを決定しました。',
        画像URL: '/src/assets/student-council-meeting.jpg'
      },
      {
        ID: 5,
        タイトル: '図書委員会との合同企画実施',
        日付: '2025-09-25',
        カテゴリー: '委員会',
        内容: '図書委員会と合同で「読書週間イベント」を企画しました。おすすめ本の紹介展示、読書感想文コンテスト、作家講演会などを予定しています。読書を通じて豊かな学校生活を送りましょう。',
        画像URL: '/src/assets/student-activities.jpg'
      },
      {
        ID: 6,
        タイトル: '新入生歓迎会大成功！',
        日付: '2025-04-15',
        カテゴリー: '行事',
        内容: '4月12日に開催された新入生歓迎会は大盛況でした。部活動紹介、校歌斉唱、レクリエーションゲームなど盛りだくさんの内容で、新入生の皆さんに千葉英和高校の魅力を伝えることができました。',
        画像URL: '/src/assets/student-group.jpg'
      }
    ];
  }
};

/**
 * お知らせデータを取得する
 */
export const getAnnouncements = async () => {
  try {
    const response = await fetch(`${GAS_WEB_APP_URL}?path=announcements`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // エラーレスポンスのチェック
    if (data.error) {
      throw new Error(data.error);
    }
    
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('お知らせの取得に失敗しました:', error);
    // フォールバック用のサンプルデータを返す
    return [
      {
        ID: 1,
        タイトル: '体育祭の日程変更について【重要】',
        日付: '2025-10-06',
        カテゴリー: '緊急',
        重要: true,
        内容: '天候不良のため、10月12日に予定していた体育祭を10月19日（土）に延期いたします。雨天の場合は10月26日に再延期となります。詳細な時程表は後日配布いたします。'
      },
      {
        ID: 2,
        タイトル: '文化祭「青春祭」準備期間のお知らせ',
        日付: '2025-10-05',
        カテゴリー: '行事',
        重要: true,
        内容: '11月2日・3日開催の文化祭に向けて、10月28日〜31日を準備期間とします。この期間は通常授業を短縮し、午後は文化祭準備に充てます。各クラス・部活動は計画的に準備を進めてください。'
      },
      {
        ID: 3,
        タイトル: '図書委員会からのお知らせ',
        日付: '2025-10-04',
        カテゴリー: '委員会',
        重要: false,
        内容: '読書週間（10月27日〜11月9日）に合わせて、新刊図書の展示を行います。また、読書感想文コンテストの作品募集も開始します。多くの皆さんの参加をお待ちしています。'
      },
      {
        ID: 4,
        タイトル: '制服着用についての注意事項',
        日付: '2025-10-02',
        カテゴリー: '生活指導',
        重要: false,
        内容: '季節の変わり目に伴い、制服の正しい着用について改めてお知らせします。ブレザーの着用、ネクタイ・リボンの正しい結び方、靴下の色など、身だしなみを整えましょう。'
      },
      {
        ID: 5,
        タイトル: '進路説明会開催のお知らせ',
        日付: '2025-09-30',
        カテゴリー: '進路',
        重要: false,
        内容: '3年生対象の進路説明会を10月15日（火）6限目に体育館で開催します。大学入試や就職活動に関する重要な情報をお伝えしますので、必ず出席してください。'
      },
      {
        ID: 6,
        タイトル: '生徒会役員選挙立候補者説明会',
        日付: '2025-09-28',
        カテゴリー: '選挙',
        重要: false,
        内容: '来年度生徒会役員選挙の立候補者説明会を10月18日（金）放課後に生徒会室で行います。立候補を検討している生徒は必ず出席してください。'
      }
    ];
  }
};

/**
 * 提出物をアップロードする
 */
export const submitFile = async (fileData, name, gradeClass) => {
  try {
    const formData = new FormData();
    formData.append('path', 'submit');
    formData.append('name', name);
    formData.append('gradeClass', gradeClass);
    
    // ファイルをBase64エンコードして送信
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
      reader.onload = async () => {
        const base64Data = reader.result.split(',')[1];
        formData.append('file', base64Data);
        formData.append('filename', fileData.name);
        formData.append('mimeType', fileData.type);

        try {
          const response = await fetch(GAS_WEB_APP_URL, {
            method: 'POST',
            body: formData
          });
          
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          
          const result = await response.json();
          
          if (result.error) {
            throw new Error(result.error);
          }
          
          resolve(result);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = () => reject(new Error('ファイルの読み込みに失敗しました'));
      reader.readAsDataURL(fileData);
    });
  } catch (error) {
    console.error('ファイルの提出に失敗しました:', error);
    throw error;
  }
};

/**
 * データを日付順にソートする
 */
export const sortByDate = (data, dateField = '日付', ascending = false) => {
  return [...data].sort((a, b) => {
    const dateA = new Date(a[dateField]);
    const dateB = new Date(b[dateField]);
    return ascending ? dateA - dateB : dateB - dateA;
  });
};

/**
 * カテゴリーでフィルタリングする
 */
export const filterByCategory = (data, category, categoryField = 'カテゴリー') => {
  if (!category || category === 'すべて') {
    return data;
  }
  return data.filter(item => item[categoryField] === category);
};

/**
 * 重要なお知らせを上部に固定する
 */
export const sortAnnouncementsByImportance = (announcements) => {
  return [...announcements].sort((a, b) => {
    // 重要なお知らせを上部に表示
    if (a.重要 && !b.重要) return -1;
    if (!a.重要 && b.重要) return 1;
    
    // 同じ重要度の場合は日付順（新しい順）
    const dateA = new Date(a.日付);
    const dateB = new Date(b.日付);
    return dateB - dateA;
  });
};
