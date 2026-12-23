---
title: 매듭 이론 입문
title_en: Introduction to Knot Theory
summary: 매듭과 연환을 그림 대신 걸으면서 적은 기호의 자료로 정의하고, 세 움직임으로 오갈 수 있는 자료를 같은 것으로 본다. 꼬임수와 연결수, 색칠과 퀀들, 매듭군, 카우프만 괄호와 존스 다항식, 평면 다이어그램의 교차수, 알렉산더 다항식, 땋임과 토러스 매듭을 다룬다.
level: undergrad
order: 55
track: 대수
requires: [language-of-math, number-theory-intro, linear-algebra, analysis-intro, abstract-algebra, group-actions-and-sylow, group-theory-2, polynomials-fields-and-galois, ring-theory-2, complex-linear-algebra, modules-over-euclidean-domains, combinatorics-and-graphs, graph-theory-2, free-groups-and-covering-spaces, representation-theory-of-finite-groups]
status: in-progress
planned_units:
  - 색칠과 행렬식, 퀀들
  - 매듭군
  - 평면 다이어그램과 교차수
  - 알렉산더 다항식
  - 땋임과 토러스 매듭
---

끈을 한 번 묶고 두 끝을 이어 붙이면 매듭이 하나 생깁니다. 끈을 끊지 않고 이리저리 옮겨서 그 매듭을 풀 수 있을까요? 풀리지 않는다면 그것을 어떻게 증명할까요? 여러 가지로 옮겨 보았는데 풀리지 않았다는 것은 증명이 아닙니다. 매듭 이론은 이런 물음에 답하는 방법을 다룹니다.

이 강의는 매듭을 그림이 아니라 기호로 적은 자료로 다룹니다. 끈을 따라 한 바퀴 걸으면서 교차점을 만날 때마다 그 이름, 위로 지나는지 아래로 지나는지, 그리고 교차점마다 정해진 부호를 적습니다. 이렇게 적은 자료가 다이어그램이고, 자료를 고치는 세 가지 움직임으로 오갈 수 있는 두 다이어그램을 동치라고 합니다. 그림에 기대지 않으므로 모든 정의와 증명을 유한집합과 치환의 말로 쓸 수 있습니다.

두 다이어그램이 동치임을 보이려면 움직임을 차례로 적으면 됩니다. 동치가 아님을 보이려면 다른 도구가 필요합니다. 세 움직임에서 바뀌지 않는 값, 곧 불변량을 찾아 두 다이어그램에서 그 값이 다르다는 것을 계산합니다. 이 강의의 단원들은 저마다 불변량을 하나씩 만듭니다. 정수로 된 연결수, 색칠의 개수와 행렬식, 군, 그리고 다항식입니다.

이 정의에는 두 가지 단서가 붙습니다. 첫째, 공간에 놓인 매듭은 정의하지 않습니다. 공간에서 끈을 옮기는 일과 다이어그램의 세 움직임을 잇는 라이데마이스터 정리는 이 사이트에서 증명하지 않습니다. 둘째, 이 강의의 자료 가운데에는 평면에 그릴 수 없는 것도 있습니다. 출처들은 그런 자료까지 넣은 이론을 가상 매듭 이론이라 부릅니다. 두 단서가 무엇을 뜻하는지는 첫 단원의 글에 적습니다. 평면에 그린 다이어그램에만 맞는 정리에는 늘 평면이라는 말을 가정에 적습니다.

내용은 Goussarov, Polyak, Viro 의 *Finite Type Invariants of Classical and Virtual Knots*(출처 항목 `goussarov-polyak-viro-virtual-knots`), Louis H. Kauffman 의 *Knot Diagrammatics*(출처 항목 `kauffman-knot-diagrammatics`), Józef H. Przytycki 의 여러 해설(출처 항목 `przytycki-graphs-and-links`, `przytycki-3-coloring`, `przytycki-trieste-look`)과 그 밖의 공개된 글을 함께 봅니다. 출처의 그림 논법을 자료에 관한 증명으로 바꾸어 쓴 곳이 많고, 출처와 다른 곳은 각 항목의 출처 메모에 적습니다.

증명 없이 새로 받아들이는 사실은 없고, 선택 공리를 쓰지 않습니다. 이 강의는 공간의 매듭과 그 여공간, 라이데마이스터 정리와 알렉산더 정리와 마르코프 정리의 증명, 사이페르트 곡면과 종수, 호몰로지로 정의하는 불변량을 다루지 않습니다.
