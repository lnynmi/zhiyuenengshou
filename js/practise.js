function checkAnswer(selectedButton) {
    var correctAnswer = "brendan"; // 设置正确答案
    var answerValue = selectedButton.value; // 获取用户选择的答案
  
    if (answerValue === correctAnswer) {
      alert("正确！Brendan Eich是JavaScript的创建者。");
    } else {
      alert("错误！正确答案是Brendan Eich。");
    }
  }