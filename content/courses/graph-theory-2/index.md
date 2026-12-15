---
title: 그래프 이론 2
title_en: Graph Theory II
summary: 라플라스 행렬로 생성나무를 세는 행렬-나무 정리와 케일리 공식에서 시작해 해밀턴 사이클, 매칭과 쾨니그 정리, 연결도와 멩거 정리, 켐페 사슬과 브룩스 정리, 변 색칠, 회전계로 정의한 평면성과 오일러 공식, 평면 회전계를 갖는 그래프의 색칠을 다루는 강의입니다.
level: undergrad
order: 14
track: 대수
requires: [language-of-math, number-theory-intro, abstract-algebra, group-actions-and-sylow, analysis-intro, linear-algebra, linear-algebra-2, combinatorics-and-graphs]
status: in-progress
planned_units:
  - 해밀턴 사이클
  - 매칭과 쾨니그
  - 연결도와 멩거
  - 켐페 사슬과 브룩스
  - 변 색칠
  - 평면 회전계를 갖는 그래프의 색칠
---

조합론과 그래프 이론 강의의 6–8단원에서 그래프, 걸음과 경로, 연결 성분, 나무와 생성나무, 매칭과 홀 정리, 꼭짓점 색칠을 정의했습니다. 이 강의는 그 위에서 그래프 이론의 고전적인 정리들을 이어 갑니다. 첫 단원은 그래프의 생성나무의 개수가 라플라스 행렬에서 한 행과 한 열을 지운 행렬의 행렬식과 같다는 행렬-나무 정리와, 그 따름인 케일리 공식($n \ge 2$이면 완전그래프 $K_n$의 생성나무가 $n^{n-2}$개)입니다.

행렬식은 선형대수 2 의 실수 행렬의 행렬식을 그대로 씁니다. 행렬-나무 정리의 흔한 증명은 코시–비네 공식이나 겹친 변이 있는 그래프를 쓰지만, 이 강의는 둘 다 두지 않고 꼭짓점마다 이웃 하나를 고르는 "부모 함수"로 행렬식을 나누어 셉니다.

평면성은 그림 대신 꼭짓점마다 이웃을 도는 차례(회전계)로 정의하고, 이름도 "평면 그래프"가 아니라 "평면 회전계를 갖는 그래프"라 합니다. 이 정의가 평면에 변이 서로 만나지 않게 그린 그림과 같은 것을 가리킨다는 것은 이 사이트에서 증명하지 않습니다. 그 흔한 증명은 이 사이트에 없는 조르당 곡선 정리를 씁니다.

내용은 Darij Grinberg 의 *An Introduction to Graph Theory*(출처 항목 `grinberg-introduction-to-graph-theory`), David Guichard 의 *Combinatorics and Graph Theory*(출처 항목 `guichard-combinatorics-and-graph-theory`), Oscar Levin 의 *Discrete Mathematics: An Open Introduction*(출처 항목 `levin-discrete-mathematics`)을 바탕으로 하고, 브룩스 정리에는 Cranston 과 Rabern 의 해설(출처 항목 `cranston-rabern-brooks-theorem`)을 씁니다. 출처가 다중그래프나 방향 그래프로 진술하거나 증명을 넘긴 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 그래프는 조합론과 그래프 이론의 것, 곧 꼭짓점이 공집합이 아닌 유한집합이고 변이 원소 2개인 부분집합인 그래프뿐이며, 고리와 겹친 변, 방향 그래프, 무한 그래프는 다루지 않습니다.
