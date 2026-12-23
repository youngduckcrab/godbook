---
title: 모형론 입문
title_en: Introduction to Model Theory
summary: 1차 문장의 집합과 그것을 참으로 만드는 구조 사이의 관계를 다룬다. 초등 동치와 초등 부분구조, 왔다 갔다 하기와 에렌포이히트–프라이세 게임, 라도 그래프와 0–1 법칙을 세운 뒤, 양화사 제거로 대수적으로 닫힌 체와 실폐체의 이론을 분석하고 타입과 생략 정리로 마친다.
level: undergrad
order: 59
track: 기초
requires: [language-of-math, number-theory-intro, abstract-algebra, analysis-intro, linear-algebra-2, set-theory-size-order-choice, mathematical-logic-intro, computability-and-incompleteness, topology-intro, lebesgue-integration, combinatorics-and-graphs, discrete-probability, ramsey-and-probabilistic-method, polynomials-fields-and-galois, ring-theory-2, linear-algebra-4, groebner-bases, transcendental-numbers, complex-numbers]
status: in-progress
planned_units:
  - 왔다 갔다 하기와 조밀 순서
  - 에렌포이히트–프라이세 게임
  - 라도 그래프와 0–1 법칙
  - 양화사 제거와 정의가능 집합
  - 대수적으로 닫힌 체
  - 실폐체와 타르스키의 정리
  - 타입과 생략 정리
---

유리수의 순서와 실수의 순서는 다릅니다. 실수에서는 공집합이 아니고 위로 유계인 집합마다 상한이 있고 유리수에서는 그렇지 않습니다. 그런데 순서 기호와 "모든", "어떤"만으로 적은 문장 하나로 이 차이를 말할 수 있을까요? 말할 수 없습니다. 두 순서에서는 그런 문장이 모두 똑같이 참이거나 똑같이 거짓입니다. 모형론은 이런 일을 다룹니다. 정해진 언어의 문장이 구조를 얼마나 구별하는지, 어떤 문장들을 참으로 만드는 구조에는 무엇이 있는지를 묻습니다.

수리논리 입문 강의에서 구조와 만족, 완전성 정리와 콤팩트성 정리를 배웠습니다. 이 강의는 그것을 도구로 씁니다. 처음 두 단원은 같은 문장이 참인 두 구조, 곧 초등 동치인 구조와 큰 구조 안에 놓인 작은 구조를 다룹니다. 셋째 단원은 가산인 두 구조 사이의 동형사상을 원소 하나씩 번갈아 넓혀서 만들고, 넷째 단원은 그 일을 정해진 횟수만큼만 할 수 있을 때 무엇이 같은지를 봅니다. 다섯째 단원은 이 방법을 그래프에 써서, 무작위로 그린 그래프에서 1차 문장이 참일 확률이 0 이나 1 로 간다는 것을 증명합니다.

여섯째 단원부터는 양화사를 없애는 방법을 배웁니다. "그런 원소가 있다"는 말을 주어진 원소들 사이의 관계로 바꿀 수 있으면, 이론이 모든 문장의 참과 거짓을 정한다는 것과 정의할 수 있는 집합의 모양이 함께 나옵니다. 일곱째 단원은 이것을 대수적으로 닫힌 체에, 여덟째 단원은 실수체와 같은 문장이 참인 순서체에 씁니다. 마지막 단원은 원소가 만족시키는 논리식 전체인 타입을 다룹니다.

이 강의의 언어는 수리논리 입문의 약속대로 모두 가산입니다. 이론은 문장의 집합이고, 논리적 귀결에 닫혀 있을 것을 요구하지 않습니다. 정의역의 원소를 논리식에 넣는 일은 언어를 새로 만들지 않고 할당이나 매개 상수로 합니다.

내용은 Open Logic Project 의 *The Open Logic Text*(출처 항목 `open-logic-project-text`)의 모형론 부분과 Domenico Zambella 의 *A crèche course in model theory*(출처 항목 `zambella-creche-model-theory`), 형식 증명 저장소 mathlib4 의 모형론 파일(출처 항목 `mathlib4-model-theory`)을 바탕으로 하고, 주제마다 공개된 글을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 원소를 차례로 고르는 증명은 정의역의 번호나 정렬 순서가 주어졌을 때의 진술로 바꾸어 씁니다. 가산이 아닌 언어, 초곱, 프라이세 극한, 포화된 모형, 비가산 범주성은 다루지 않습니다.
