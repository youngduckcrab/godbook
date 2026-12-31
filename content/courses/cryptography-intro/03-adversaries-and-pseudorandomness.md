---
title: 공격자와 의사난수
summary: 계산에 한계가 있는 공격자를 회로의 크기와 질문의 횟수로 정의하고, 그런 공격자가 구별하지 못하는 두 분포를 다룬다. 짧은 씨앗을 긴 단어로 늘이는 의사난수 생성기를 정의하고, 그것으로 원문보다 짧은 열쇠를 한 번 쓰는 암호를 만든다.
concepts:
  - adversary-with-queries
  - computational-indistinguishability
  - negligible-function
  - pseudorandom-generator
  - existence-of-pseudorandom-generators
  - indistinguishable-encryption
  - length-extension-of-pseudorandom-generators
---

[[perfect-secrecy|완전 비밀성]]은 상대의 계산에 아무 제한도 두지 않습니다. 그 대가로 [[shannon-theorem-on-perfect-secrecy|열쇠가 원문만큼 많아야]] 했습니다. 이 단원에서는 상대의 계산에 한계를 두고 열쇠를 줄입니다. 그러려면 상대가 무엇을 할 수 있는지부터 정해야 합니다. [[adversary-with-queries|공격자와 응답자]]가 그 정의입니다. 공격자는 불 회로이고, 힘은 게이트의 개수와 질문의 횟수로 잽니다. 이 항목의 게이트 표와 "이어 붙이기"는 뒤의 거의 모든 증명에 나오므로, 처음 읽을 때는 정의와 (1)–(4)를 익히고 나머지는 쓰일 때 돌아와 보아도 좋습니다.

공격자가 정해지면 "같아 보인다"는 말을 정확히 할 수 있습니다. [[computational-indistinguishability|계산으로 구별되지 않음]]은 [[statistical-distance|통계적 거리]]를 회로의 크기에 한계를 두고 다시 정의한 것입니다. 여기서 배우는 혼성 논법, 곧 한 번에 한 조각씩 바꾸어 가는 증명이 이 강의의 가장 중요한 도구입니다. [[negligible-function|무시할 수 있는 함수]]는 수를 하나씩 적는 대신 "열쇠가 길어지면 끝내 안전하다"고 말하는 방법입니다. 이 강의의 정리는 대부분 수로 적지만, 그 항목의 (4)가 수로 적은 정리를 점근적인 말로 옮겨 줍니다.

[[pseudorandom-generator|의사난수 생성기]]는 짧은 씨앗에서 긴 단어를 만들어, 작은 회로에게는 균등한 단어처럼 보이게 하는 함수입니다. 그런 함수가 정말 있을까요? 계산하는 방법을 묻지 않으면 [[existence-of-pseudorandom-generators|무작위로 고른 함수]]가 거의 언제나 그렇습니다. 쉽게 계산되는 것이 있는지는 증명되어 있지 않고, 이 강의도 있다고 말하지 않습니다. 있다고 가정했을 때 무엇을 할 수 있는지를 증명합니다.

첫 응용은 [[indistinguishable-encryption|원문보다 짧은 열쇠를 한 번 쓰는 암호]]입니다. [[one-time-pad|일회용 암호표]]의 열쇠 자리에 생성기의 출력을 넣습니다. [[short-keys-and-distinguishable-messages|짧은 열쇠의 한계]]가 사라지는 것이 아니라, 정해진 크기의 공격자에게는 드러나지 않게 됩니다. 마지막으로 [[length-extension-of-pseudorandom-generators|출력 늘리기]]는 한 글자만 늘이는 생성기로도 얼마든지 긴 출력을 얻을 수 있음을 보입니다. 씨앗 하나로 긴 글 하나를 암호화하는 데에는 이것으로 넉넉합니다.
