---
title: 범주론 입문
title_en: Basic Category Theory
summary: 대상과 사상, 합성으로 이루어진 범주를 정의하고, 집합·군·위상공간의 범주와 모노이드·준순서가 정하는 범주를 예로 삼아, 동형사상, 함자, 자연 변환과 범주의 동치, 시작·끝 대상과 곱, 표현가능 함자와 요네다 보조정리, 극한과 쌍대극한, 수반 함자와 그 예를 다루는 강의입니다.
level: undergrad
order: 29
track: 대수
requires: [language-of-math, set-theory-size-order-choice, number-theory-intro, analysis-intro, abstract-algebra, topology-intro, modules-over-euclidean-domains, combinatorics-and-graphs, group-actions-and-sylow, group-theory-2, homotopy-and-fundamental-group, complex-linear-algebra, number-theory-3, mathematical-logic-intro, computability-and-incompleteness, simplicial-homology, representation-theory-of-finite-groups, polynomials-fields-and-galois]
status: complete
planned_units: []
---

집합과 함수, 군과 준동형, 위상공간과 연속함수, 가군과 준동형은 서로 다른 강의에서 따로 배웠지만 닮은 점이 많습니다. 어느 경우에나 "대상"이 있고 그 사이의 "사상"이 있으며, 사상은 합성할 수 있고 합성은 결합법칙을 만족하며, 대상마다 항등사상이 있습니다. 동형사상, 곱, 몫, 자유 대상 같은 생각도 분야마다 되풀이해 나옵니다. 범주론은 이 공통의 틀을 하나의 정의로 세우고, 대상의 안을 들여다보지 않고 사상만으로 말할 수 있는 것을 찾습니다.

1단원은 범주와 동형사상을 정의하고, 모노이드와 준순서를 새로 정의해 그것들이 정하는 작은 범주를 만든 뒤, 집합·모노이드·군·환·체·가군·위상공간의 범주를 만들며, 반대 범주와 곱 범주, 모노사상과 에피사상을 정의합니다. 2단원은 범주 사이의 사상인 함자를, 3단원은 함자 사이의 사상인 자연 변환과 범주의 동치를 다룹니다. 4단원은 시작 대상, 끝 대상, 곱과 쌍대곱처럼 "모든 대상에 대해 사상이 하나뿐"이라는 보편 성질로 정해지는 대상을, 5단원은 사상 집합 함자와 요네다 보조정리를, 6단원은 그것들을 한데 모은 극한과 쌍대극한을 다룹니다. 7·8단원은 수반 함자를 정의하고 자유 모노이드, 자유 가군, 아벨화, 이산위상과 밀착위상 같은 예에서 그것을 확인합니다.

이 강의에는 다른 범주론 교재와 다른 약속이 있습니다. 교재는 "모든 집합의 범주", "모든 군의 범주"를 말하지만, 이 사이트는 모든 집합의 모임을 집합으로 다루지 않고 치환 공리도 받아들이지 않습니다(집합론 기초 강의가 서수를 싣지 않은 것과 같은 까닭입니다). 그래서 범주의 대상과 사상은 늘 집합을 이루는 것으로 정의하고, 집합·군·위상공간의 범주는 집합 $\mathfrak{U}$를 하나 정해 바탕 집합이 $\mathfrak{U}$의 부분집합인 것만 모은 $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Top}_{\mathfrak{U}}$ 등으로 바꿉니다. 1단원 글이 이 선택을 자세히 설명합니다. 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리를 쓰지 않습니다. 교재가 무언가를 고르는 곳은 "고른 것이 주어지면" 꼴로 진술합니다.

수학의 언어, 집합론 기초(부분순서와 순서를 지키는 함수), 추상대수(군, 환, 체와 준동형), 위상수학 입문(위상공간과 연속함수), 가군과 유클리드 정역 위의 구조 정리(가군과 준동형), 해석학 입문의 재귀 정리, 정수론 입문의 정렬 원리와 나누어떨어짐, 조합론과 그래프 이론의 함수의 개수, 군의 작용과 실로우 정리의 군의 작용과 치환의 부호, 군론 2 의 대칭군의 중심과 최소공배수, 교환자 부분군, 다항식환과 체의 환의 표수와 확대체, 호모토피와 기본군의 기본군과 유도 준동형, 수리논리 입문의 기호열, 계산 가능성과 불완전성 정리의 유한열의 부호, 단체 호몰로지 입문의 유한집합 위의 자유 가군, 유한군의 표현론의 아벨군 값의 유한집합 위의 합을 그대로 인용합니다.

내용은 Tom Leinster 의 *Basic Category Theory*(출처 항목 `leinster-basic-category-theory`)를 바탕으로 합니다. 출처와 다르게 한 곳은 각 항목의 출처 메모에 적습니다.
