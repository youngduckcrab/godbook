---
title: 직기약 표현과 크룰–슈미트 정리
summary: 더 나눌 수 없는 표현을 직기약 표현이라 하고, 유한차원 표현을 직기약 표현으로 나누는 방법이 동형과 순서를 빼면 하나뿐임을 증명한다. 고리 하나와 사이클이 있는 퀴버에서 직기약 표현이 끝없이 많음을 본다.
concepts:
  - indecomposable-module
  - fitting-lemma-for-modules
  - local-endomorphism-ring
  - krull-schmidt-theorem
  - cancellation-for-direct-sums
  - indecomposable-modules-over-a-polynomial-ring
  - quivers-containing-a-cycle-have-infinitely-many-indecomposables
---

앞 단원에서 표현과 가군 사이의 사전을 만들고, 표현을 단순표현까지 쌓아 올리는 조성열을 보았습니다. 조성열은 재료의 목록은 주지만 재료가 어떻게 붙어 있는지는 말해 주지 않습니다. 이 단원에서는 표현을 직합으로 나눕니다. 직합의 조각을 알면 처음의 표현을 동형까지 되살릴 수 있습니다. 더 나눌 수 없는 조각이 [[indecomposable-module|직기약 표현]]입니다. 직기약인지는 멱등인 자기준동형이 $0$과 항등사상뿐인지로 알아봅니다.

유한차원 표현은 직기약 표현 몇 개로 나뉩니다. 문제는 나누는 방법에 따라 다른 조각이 나올 수 있는가입니다. [[fitting-lemma-for-modules|피팅 보조정리]]는 자기준동형을 거듭 합성하면 표현이 살아남는 부분과 사라지는 부분으로 갈라진다고 말합니다. 직기약이면 둘 가운데 하나뿐이므로 자기준동형은 동형사상이거나 멱영입니다. 이것을 환의 말로 적은 것이 [[local-endomorphism-ring|국소 자기준동형환]]이고, 여러 자기준동형의 합이 동형사상이면 그 가운데 하나가 이미 동형사상이라는 성질을 줍니다.

이 성질로 두 분해의 조각을 하나씩 바꾸어 맞추면 [[krull-schmidt-theorem|크룰–슈미트 정리]]를 얻습니다. 직기약 표현마다 분해에 나타나는 횟수가 정해지고, [[cancellation-for-direct-sums|직합의 소거]]에서는 이 횟수를 자연수처럼 더하고 빼며 씁니다. 증명은 모두 유한 길이인 왼쪽 가군으로 적고, 표현의 경우를 진술에 따로 적었습니다. 유한 길이라는 가정이 없으면 무엇이 무너지는지도 항목마다 예로 보입니다.

이제 표현의 분류는 직기약 표현의 목록을 만드는 일이 됩니다. 목록이 얼마나 긴지는 퀴버의 모양에 달려 있습니다. [[indecomposable-modules-over-a-polynomial-ring|고리 퀴버의 직기약 표현]]은 모닉 기약 다항식과 자연수의 쌍마다 하나씩이고, 조르당 블록이 그 특별한 경우입니다. [[quivers-containing-a-cycle-have-infinitely-many-indecomposables|사이클이 있는 퀴버]]에서는 화살표의 방향을 어떻게 정해도 조르당 블록의 크기마다 직기약 표현이 하나씩 나옵니다. 그래서 직기약 표현의 목록이 유한한 연결 퀴버는 이음 그래프가 나무인 것 가운데에만 있습니다.
