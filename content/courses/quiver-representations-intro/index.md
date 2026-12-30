---
title: 퀴버의 표현론 입문
title_en: "Introduction to Representations of Quivers"
summary: 점과 화살표로 된 그림의 점마다 벡터공간을, 화살표마다 선형사상을 놓은 것이 퀴버의 표현이다. 표현을 더 나뉘지 않는 조각으로 나누는 방법이 하나뿐임을 보이고, 그 조각이 유한 개인 연결 퀴버가 딘킨 도형에 방향을 정한 것과 같다는 가브리엘 정리를 반사 함자로 증명한다. 끝으로 선형사상의 쌍과 지속 호몰로지의 바코드를 다룬다.
level: undergrad
order: 90
track: 대수
requires: [language-of-math, number-theory-intro, abstract-algebra, linear-algebra, linear-algebra-3, polynomials-fields-and-galois, ring-theory-2, complex-linear-algebra, modules-over-euclidean-domains, combinatorics-and-graphs, representation-theory-of-finite-groups, representation-theory-2, modules-2, noncommutative-algebra-intro, lie-algebras-and-root-systems]
status: in-progress
planned_units:
  - "직기약 표현과 크룰–슈미트 정리"
  - "사영·단사 표현과 Ext"
  - "반사 함자"
  - "가브리엘 정리"
  - "크로네커 퀴버와 바코드"
---

선형사상 하나는 기저를 잘 잡으면 $1$과 $0$만으로 된 행렬로 적을 수 있습니다. 선형사상이 둘이면 어떨까요? 한 공간에서 다른 공간으로 가는 사상 둘을 한꺼번에 간단하게 만들 수 있을까요? 한 공간 안에 부분공간이 셋이나 넷 놓여 있으면, 그 놓인 모양은 몇 가지일까요? 이런 물음은 모두 점과 화살표의 그림으로 적힙니다. 점의 자리에 벡터공간을, 화살표의 자리에 선형사상을 놓습니다. 그림을 **퀴버**, 그 위에 놓은 것을 퀴버의 **표현**이라 합니다.

어떤 그림에서는 답이 유한 개의 조각으로 끝나고, 어떤 그림에서는 끝나지 않습니다. 둘을 가르는 것이 가브리엘 정리입니다. 더 나눌 수 없는 유한차원 표현이 동형을 빼고 유한 개뿐인 연결 퀴버는, 화살표의 방향을 잊었을 때 딘킨 도형이라 불리는 몇 갈래의 그래프가 되는 것과 정확히 같습니다. 그때 그 표현들은 꼭짓점마다의 차원만으로 정해지고, 나올 수 있는 차원은 정수 계수 이차형식 하나로 가려집니다. 화살표의 방향도, 체도 답을 바꾸지 않습니다.

이 강의의 퀴버는 꼭짓점과 화살표가 유한 개이고, 꼭짓점은 적어도 하나 있습니다. 고리와 겹화살표는 허락합니다. 체는 유한체를 포함해 아무 체나 됩니다. 경로는 함수의 합성처럼 오른쪽에서 왼쪽으로 읽어, 먼저 지나는 화살표를 오른쪽에 적습니다. 표현 전체를 모아 범주라는 대상을 만들지 않고, 표현과 사상에 관한 진술만 합니다. 함자라는 낱말은 표현마다 표현을, 사상마다 사상을 정하는 규칙을 부르는 이름으로만 씁니다.

내용은 Henning Krause 의 *Representations of quivers via reflection functors*(출처 항목 `krause-quivers-reflection-functors`)를 중심으로, Pavel Etingof 등의 *Introduction to Representation Theory*(출처 항목 `etingof-introduction-to-representation-theory`)와 Claus Michael Ringel, Gunnar Carlsson 과 Vin de Silva, Hugh Thomas 의 글(출처 항목 `ringel-quivers-of-type-a`, `carlsson-de-silva-zigzag-persistence`, `thomas-coxeter-groups-and-quivers`)을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 관계식이 있는 퀴버, 아우슬란더–라이텐 이론, 유클리드 퀴버의 표현의 일반 분류, 야생형, 카츠의 정리, 표현 공간의 대수기하, 헤케 대수와 홀 대수, 무한차원 표현의 분류, 바코드의 안정성은 다루지 않습니다.
