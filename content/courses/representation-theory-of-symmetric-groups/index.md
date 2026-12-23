---
title: 대칭군의 표현론
title_en: Representation Theory of Symmetric Groups
summary: 대칭군의 복소 기약 표현을 수의 분할과 영 타블로로 모두 만들고 그 지표와 차원을 계산하는 강의입니다. 슈페히트 표현, 로빈슨–셴스테드 대응, 표준 기저와 영의 규칙, 분기 규칙, 훅 길이 공식, 슈어 다항식과 프로베니우스 공식, 무르나간–나카야마 규칙으로 갑니다.
level: undergrad
order: 52
track: 대수
requires: [language-of-math, set-theory-size-order-choice, number-theory-intro, abstract-algebra, analysis-intro, group-actions-and-sylow, group-theory-2, linear-algebra, linear-algebra-2, series-and-power-series, complex-numbers, complex-linear-algebra, polynomials-fields-and-galois, field-theory-2, combinatorics-and-graphs, modules-over-euclidean-domains, groebner-bases, representation-theory-of-finite-groups, representation-theory-2, ramsey-and-probabilistic-method]
status: in-progress
planned_units:
  - 슈페히트 표현
  - 로빈슨–셴스테드 대응
  - 표준 기저와 영의 규칙
  - 분기 규칙과 부호
  - 슈어 다항식과 프로베니우스 공식
  - 무르나간–나카야마 규칙과 지표표
---

유한군의 기약 표현은 켤레류와 개수가 같습니다. 그러나 둘을 하나씩 짝짓는 규칙은 보통 없습니다. 대칭군 $S_n$은 다릅니다. 켤레류도 기약 표현도 $n$을 자연수의 합으로 쓰는 방법, 곧 $n$의 분할로 이름을 붙일 수 있고, 분할 하나를 칸으로 그린 그림에서 표현 하나를 바로 만들 수 있습니다. 표현의 차원과 지표의 값도 그 그림의 칸을 세어 얻습니다. 이 강의는 그 만드는 법과 세는 법을 다룹니다.

여덟 단원으로 이루어집니다. 첫 단원은 표현을 쓰지 않고 수의 분할과 켤레류, 영 그림, 표준 타블로와 준표준 타블로를 준비합니다. 둘째 단원은 분할마다 슈페히트 표현을 만들고, 이것이 $S_n$의 기약 표현 전부라는 것을 증명합니다. 셋째 단원은 단어와 타블로의 쌍을 잇는 로빈슨–셴스테드 대응을 다룹니다. 표현을 쓰지 않는 조합론이지만, 여기서 얻은 셈이 넷째 단원에서 슈페히트 표현의 기저와 영의 규칙을 줍니다. 다섯째 단원은 $S_n$의 기약 표현을 $S_{n-1}$로 제한하면 어떻게 나뉘는지를, 여섯째 단원은 차원을 바로 주는 훅 길이 공식을 다룹니다. 일곱째 단원에서 지표를 다항식의 계수로 읽는 프로베니우스 공식을 증명하고, 마지막 단원에서 지표의 값을 손으로 계산하는 무르나간–나카야마 규칙을 얻어 $S_5$와 $S_6$의 지표표를 만듭니다.

표현은 모두 복소수 위의 유한차원 표현이고, 말과 기호는 유한군의 표현론 강의와 그 다음 강의의 것을 그대로 씁니다. 군환을 쓰지 않고, 군환의 원소로 적는 책이 많은 식을 이 강의는 표현공간 위의 연산자로 적습니다. 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리를 쓰지 않습니다.

바탕이 된 출처는 Darij Grinberg 의 *An introduction to the symmetric group algebra*(출처 항목 `grinberg-symmetric-group-algebra`)와 Amritanshu Prasad 의 *An Introduction to Schur Polynomials*(출처 항목 `prasad-introduction-to-schur-polynomials`)입니다. Darij Grinberg 와 Victor Reiner 의 *Hopf Algebras in Combinatorics*(출처 항목 `grinberg-reiner-hopf-algebras-in-combinatorics`)와 Etingof 등의 *Introduction to Representation Theory*(출처 항목 `etingof-introduction-to-representation-theory`)도 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

기운 영 그림에 붙는 표현, 유시스–머피 원소, 리틀우드–리처드슨 규칙, 부정원이 무한히 많은 대칭함수, 슈어–바일 쌍대, 표수가 $0$이 아닌 체 위의 표현은 다루지 않습니다.
