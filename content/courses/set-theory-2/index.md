---
title: "집합론 2: 서수와 기수"
title_en: "Set Theory 2: Ordinals and Cardinals"
summary: 집합 X 의 부분집합 위의 정렬의 순서형을 X 의 서수로 정하고, 그 위에서 서수와 기수의 이론을 전개한다. 치환 공리와 선택 공리를 받아들이지 않고, 정렬이나 선택함수가 필요한 곳은 정리의 가정에 드러낸다.
level: undergrad
order: 86
track: 기초
requires: [linear-algebra, language-of-math, analysis-intro, combinatorics-and-graphs, topology-intro, model-theory-intro, number-theory-intro, abstract-algebra, polynomials-fields-and-galois, lebesgue-integration, discrete-probability, set-theory-size-order-choice]
status: in-progress
---

집합론 기초 강의는 정렬집합을 비교하는 법을 세우고, 집합 $X$마다 $X$로 단사로 들어가지 못하는 정렬집합 $H(X)$를 만들었습니다. 이 강의는 그 $H(X)$에서 시작합니다. $H(X)$의 원소는 $X$의 부분집합 위의 정렬을 순서동형인 것끼리 묶은 것이고, 이것을 **$X$의 서수**라고 부릅니다. 유한집합의 원소를 세는 일을 무한한 줄로 넓힌 것이 서수입니다.

이 강의의 서수는 보통의 집합론 교재의 서수와 정하는 방법이 다릅니다. 보통의 교재는 자기보다 작은 서수 전체와 같은 집합, 곧 폰 노이만 서수를 쓰고, 모든 정렬집합이 폰 노이만 서수 하나와 순서동형이라는 것을 치환 공리로 증명합니다. 이 사이트는 치환 공리를 받아들이지 않으므로 다음과 같이 정합니다.

- 서수는 집합 $X$를 먼저 정한 다음 $H(X)$의 원소로만 말하고, 어느 $X$의 서수인지를 밝힙니다. "모든 서수"를 한꺼번에 말하지 않습니다.
- 교재에서 서수 $\alpha$ 자신이 하는 일, 곧 "$\alpha$보다 작은 서수 전체의 집합"의 구실은 $H(X)_{\prec \alpha}$가 합니다. $H(X)_{\prec \alpha}$의 순서형은 $\alpha$입니다.
- 교재의 $\omega_1$, 곧 가산 서수 전체의 집합에 해당하는 것은 $H(\mathbb{N})$입니다.
- $X$를 더 큰 집합 $Y$로 바꾸면 $X$의 서수는 $Y$의 서수의 앞부분이 되므로, 모자랄 때는 집합을 키웁니다. 보통의 교재가 치환 공리로 존재를 증명하는 큰 서수나 기수는 "그런 $X$가 있으면" 꼴로만 말합니다.

선택 공리도 받아들이지 않습니다. 선택이 필요한 자리에서는 정렬, 함수의 족, 선택함수가 주어져 있다는 것을 정리의 가정에 적습니다. 다른 책의 정리와 견줄 때는 이 가정을 먼저 보기 바랍니다. 증명 없이 새로 받아들이는 사실은 없습니다.

내용은 Open Logic Project 의 *The Open Logic Text*(출처 항목 `open-logic-project-text`)의 집합론 부분, Stacks project 의 집합론 장(출처 항목 `stacks-project-sets`), Lean 의 수학 라이브러리 mathlib 의 서수와 기수 부분(출처 항목 `mathlib4-set-theory`)을 바탕으로 합니다. 출처의 서수와 이 강의의 서수가 다르므로 증명은 대개 이 강의의 틀로 다시 썼고, 다른 곳은 각 항목의 출처 메모에 적습니다.

집합론 기초 강의의 정렬집합과 하르톡스 정리까지를 배웠다고 가정합니다. 자연수와 유한집합, 귀납법은 수학의 언어의 것을, 재귀 정리는 해석학 입문의 것을, 자연수의 짝짓기 함수는 르베그 적분과 측도론 강의의 것을, 가산집합의 합집합은 이산 확률 강의의 것을, 체 위의 벡터공간은 다항식환과 체 강의의 것을 씁니다.
