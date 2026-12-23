---
title: 스펙트럼 그래프 이론
title_en: Spectral Graph Theory
summary: 그래프에서 만든 대칭행렬의 고윳값으로 그래프를 읽는 강의이다. 고윳값을 크기순으로 늘어놓고 쿠란트–피셔 정리와 끼임 정리를 세운 뒤 색칠과 안정집합의 한계, 강한 정칙 그래프, 우정 정리, 치거 부등식, 식으로 주어진 확장 그래프, 오각형의 섀넌 용량을 다룬다.
level: undergrad
order: 61
track: 대수
requires: [language-of-math, number-theory-intro, abstract-algebra, group-actions-and-sylow, analysis-intro, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, riemann-integral, series-and-power-series, complex-numbers, number-theory-2, number-theory-3, combinatorics-and-graphs, graph-theory-2, polynomials-fields-and-galois, representation-theory-of-finite-groups, dirichlet-theorem, markov-chains, information-theory-intro, ramsey-and-probabilistic-method, random-walks-and-electric-networks, group-theory-2, complex-linear-algebra, differential-geometry-of-surfaces]
status: in-progress
planned_units:
  - 가장 큰 고윳값과 라플라스 고윳값
  - 안정집합, 색칠, 분해
  - 강한 정칙 그래프
  - 치거 부등식
  - 확장 그래프
  - 섀넌 용량
---

모임에 온 사람들 가운데 어느 두 사람을 골라도 둘을 모두 아는 사람이 꼭 한 명씩 있다고 합시다. 아는 사이는 서로 아는 사이입니다. 그러면 모두를 아는 사람이 반드시 있을까요? 그래프로 옮긴 이 물음에는 수도 행렬도 나오지 않지만, 이 강의에서 읽을 증명은 고윳값을 지납니다. 꼭짓점마다 행과 열을 하나씩 두고 이어진 두 점의 자리에 $1$을 적은 대칭행렬을 만들면, 그 고윳값이 그래프의 여러 성질을 말해 주기 때문입니다.

이 강의의 바탕은 선형대수 3 의 스펙트럼 정리입니다. 대칭행렬의 고윳값은 모두 실수이므로 겹친 것을 겹친 만큼 세어 큰 것부터 늘어놓을 수 있습니다. 그렇게 늘어놓은 $k$번째 고윳값을 고유벡터를 몰라도 위아래로 어림하는 방법이 쿠란트–피셔 정리이고, 이 강의의 증명은 대부분 그 어림에 알맞은 함수를 하나 넣는 것입니다.

여덟 단원으로 이루어집니다. 처음 세 단원은 도구를 세우고, 완전그래프와 사이클 같은 작은 그래프의 고윳값을 모두 구하고, 가장 큰 고윳값과 라플라스 고윳값이 차수와 연결 성분을 어떻게 알려 주는지 봅니다. 넷째 단원은 고윳값으로 안정집합의 크기와 채색수를 어림하고, 다섯째 단원은 두 점의 공통 이웃의 수가 일정한 그래프를 다루며 위의 물음에 답합니다. 여섯째와 일곱째 단원은 둘째 고윳값이 그래프를 두 쪽으로 나누기 어려운 정도를 잰다는 것과, 꼭짓점이 늘어도 그 어려움이 줄지 않는 그래프를 식으로 만드는 방법을 다룹니다. 마지막 단원은 헷갈릴 수 있는 글자가 있을 때 오류 없이 보낼 수 있는 양을 다룹니다.

그래프는 조합론과 그래프 이론 강의의 뜻, 곧 꼭짓점이 유한하고 고리와 겹친 변이 없는 그래프입니다. 고리나 겹친 변이 필요한 곳에서는 랜덤워크와 전기회로망 강의의 회로망을 씁니다. 둘을 한꺼번에 다루려고 꼭짓점의 두 자리마다 실수를 하나씩 준 대칭 무게에서 이야기를 시작합니다.

내용은 Bogdan Nica 의 *A Brief Introduction to Spectral Graph Theory*(출처 항목 `nica-spectral-graph-theory`)를 바탕으로 하고, 주제마다 공개된 논문과 형식 증명을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 대칭이 아닌 행렬의 페론–프로베니우스 정리, 무한 그래프의 스펙트럼, 라마누잔 그래프의 구성은 다루지 않습니다.
