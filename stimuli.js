// 训练只使用 A；正式实验依次使用 A、B、C、D，每类运动采用 4 个词。
window.EXPERIMENT_STIMULI = {
  targets: [
    { id: 'A', label: '慢传统', words: ['太极', '八段锦', '五禽戏', '气功'] },
    { id: 'B', label: '快传统', words: ['武术', '舞龙舞狮', '散打', '长拳'] },
    { id: 'C', label: '慢现代', words: ['普拉提', '拉伸放松', '正念运动', '呼吸训练'] },
    { id: 'D', label: '快现代', words: ['HIIT', '跑步', '搏击', '力量训练'] }
  ],
  positiveWords: ['愉快', '喜欢', '美好', '快乐', '享受', '喜爱'],
  negativeWords: ['痛苦', '讨厌', '糟糕', '难受', '烦恼', '厌恶']
};
