---
title: 단일연결 영역의 코시 정리
summary: "국소 원시함수가 만드는 피복 공간으로 경로 적분의 호모토피 불변성과 단일연결 영역의 코시 정리를 증명하고, 정칙 로그와 정칙 n제곱근, 조화켤레를 얻는다. 어떤 열린집합이 단일연결인지 가리는 방법도 모은다."
concepts:
  - covering-of-local-primitives
  - homotopy-invariance-of-path-integrals
  - cauchy-theorem-for-simply-connected-regions
  - holomorphic-logarithm-and-roots
  - harmonic-functions-and-holomorphic-functions
  - harmonic-conjugate
  - simply-connected-regions-examples
---

별 모양 열린집합 위의 정칙함수는 원시함수를 갖습니다. 중심에서 각 점으로 선분을 긋고 그 위에서 적분하면 되기 때문입니다. 이 단원은 선분을 그을 수 없는 영역에서 같은 결론을 얻습니다. 필요한 것은 영역에 구멍이 없다는 것, 곧 [[simply-connected-space|단일연결 공간]]이라는 것뿐입니다. 이 단원의 도구는 강의 '호모토피와 기본군'과 '자유군과 피복 공간'에서 만든 피복 공간과 들어올림이므로 그 두 강의를 먼저 읽습니다.

출발점은 [[covering-of-local-primitives|국소 원시함수가 만드는 피복 공간]]입니다. 원판 위의 원시함수를 하나씩 고르는 대신 전부 모아 공간 하나를 만듭니다. 이 공간은 피복 공간이고, 경로를 들어올린 높이의 변화가 경로 적분입니다. 여기에 호모토피 들어올림을 쓰면 [[homotopy-invariance-of-path-integrals|경로 적분의 호모토피 불변성]]이 바로 나옵니다.

항등함수를 이 피복 공간으로 들어올리면 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]가 됩니다. 영역 위의 정칙함수 하나가 원시함수를 갖는지는 닫힌 경로열 위의 적분으로 판정합니다.

원시함수를 $f'/f$에 쓰면 $f$의 로그가 나옵니다. [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]은 $0$이 되지 않는 정칙함수의 로그와 제곱근이 언제 있는지, 있으면 몇 개인지를 답합니다.

이어지는 두 항목은 실숫값 함수로 눈을 돌립니다. [[harmonic-functions-and-holomorphic-functions|조화함수와 정칙함수]]는 벡터 미적분 강의에서 $\mathbb{R}^2$ 위에 정한 조화함수를 $\mathbb{C}$로 옮기고, 조화함수가 원판 위에서는 언제나 정칙함수의 실수부임을 보입니다. 원판이 아닌 영역 전체에서 그런 정칙함수를 찾는 일은 조화함수의 짝인 [[harmonic-conjugate|조화켤레]]를 찾는 일이고, 이것도 원시함수의 문제입니다. 그래서 단일연결 영역에서는 늘 풀리고, 원점을 뺀 평면의 $\ln |z|$에서는 풀리지 않습니다.

이 단원의 정리는 정의역이 단일연결인지를 알아야 쓸 수 있습니다. 마지막 항목 [[simply-connected-regions-examples|단일연결 영역의 예]]는 단일연결 영역을 만드는 방법과, 원 하나와 그 안쪽에 빠진 점 하나로 단일연결이 아님을 알아내는 방법을 모읍니다.
