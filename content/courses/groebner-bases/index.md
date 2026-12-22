---
title: 그뢰브너 기저와 다항식 연립방정식
title_en: Gröbner Bases and Systems of Polynomial Equations
summary: 여러 변수의 다항식으로 이루어진 연립방정식을 대수로 다루는 강의입니다. 여러 변수의 다항식환과 단항식의 순서에서 시작해, 나눗셈과 그뢰브너 기저, 그것을 구하는 부흐베르거 알고리즘, 변수를 없애는 소거법을 세우고, 다항식의 공통 영점과 아이디얼의 관계를 복소수 위의 영점정리까지 다룹니다.
level: undergrad
order: 33
track: 대수
requires: [language-of-math, number-theory-intro, analysis-intro, abstract-algebra, polynomials-fields-and-galois, field-theory-2, ring-theory-2, combinatorics-and-graphs, representation-theory-of-finite-groups, set-theory-size-order-choice]
status: in-progress
planned_units:
  - 나눗셈과 그뢰브너 기저
  - 부흐베르거 판정과 알고리즘
  - 소거
  - 대수적 집합과 영점정리
  - 해가 유한 개인 연립방정식
  - 응용
---

일차 연립방정식은 한 식의 몇 배를 다른 식에 더해 가며 변수를 없애면 풀립니다. 한 변수의 다항식 여러 개가 함께 $0$이 되는 값은 유클리드 호제법으로 최대공약원을 구해 찾습니다. $X^2 + Y^2 = 1$, $XY = 1$처럼 변수가 여럿이고 차수도 높은 연립방정식에는 이 둘을 한꺼번에 넓힌 방법이 필요합니다. 그뢰브너 기저가 그 방법입니다.

연립방정식 $f_1 = 0, \dots, f_s = 0$의 해에서는 $f_1, \dots, f_s$로 생성한 아이디얼의 모든 다항식이 $0$입니다. 그래서 식을 바꾸어 쓰는 일은 같은 아이디얼의 다른 생성원을 찾는 일이 됩니다. 한 변수에서는 생성원 하나가 모든 것을 말해 주었지만, 여러 변수에서는 생성원이 여럿 필요할 수 있고 어떤 생성원을 고르느냐에 따라 나눗셈의 나머지가 달라집니다. 강의는 먼저 여러 변수의 다항식환을 만들고, 단항식을 한 줄로 세우는 순서를 정한 다음, 나머지가 하나로 정해지는 생성원을 찾습니다.

다항식환과 체 강의의 한 변수 다항식환과 나눗셈, 환론 2 강의의 유한생성 아이디얼과 뇌터 환, 유일 인수분해 정역을 배웠다고 가정합니다. 그 밖에 빌리는 것은 항목마다 선행 항목으로 적습니다.

내용은 Darij Grinberg 의 *An Introduction to the Algebra of Rings and Fields*(출처 항목 `grinberg-algebra-of-rings-and-fields`)의 여러 변수의 다항식과 그뢰브너 기저에 관한 장을 바탕으로 하고, 다른 공개 문헌을 함께 씁니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 부정원의 개수 $n$은 $0$이어도 됩니다. 부정원이 하나인 다항식환 $R[X_1]$과 앞 강의의 $R[X]$는 같은 집합으로 보지 않고 동형사상으로 옮깁니다. 여러 책이 $f_1, \dots, f_s$로 생성한 아이디얼을 $(f_1, \dots, f_s)$나 $\langle f_1, \dots, f_s \rangle$로 쓰지만, 여기서는 환론 2 강의대로 $f_1P + \cdots + f_sP$로 씁니다.
