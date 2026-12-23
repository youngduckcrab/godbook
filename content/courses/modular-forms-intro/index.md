---
title: 모듈러 형식 입문
title_en: Introduction to Modular Forms
summary: 허수부가 양수인 복소수 전체의 집합 위에서, 정수 행렬이 주는 변환에 대해 정해진 꼴로 바뀌는 정칙함수를 다루는 강의입니다. 아이젠슈타인 급수와 모듈러 판별식을 만들고, 모듈러 형식의 공간이 유한차원임을 보인 뒤, 계수를 비교해 약수의 합의 항등식과 라마누잔 함수의 곱셈성, 네 제곱수의 합의 개수를 얻습니다.
level: undergrad
order: 43
track: 해석
requires: [language-of-math, number-theory-intro, analysis-intro, topology-intro, linear-algebra, abstract-algebra, group-actions-and-sylow, group-theory-2, riemann-integral, lebesgue-integration, metric-spaces-and-completeness, series-and-power-series, complex-numbers, complex-analysis, complex-analysis-2, polynomials-fields-and-galois, complex-linear-algebra, combinatorics-and-graphs, discrete-probability, analytic-number-theory-intro, number-theory-3, fourier-series, prime-number-theorem, matrix-groups-and-lie-algebras, fourier-transform-and-zeta, free-groups-and-covering-spaces]
status: in-progress
planned_units:
  - q-전개와 모듈러 형식
  - 아이젠슈타인 급수
  - 무게 2 의 급수와 판별식
  - 모듈러 형식의 공간
  - j-함수와 영점의 개수
  - 헤케 작용소의 첫걸음
  - 네 제곱수의 합
---

자연수 $n$을 정수 네 개의 제곱의 합으로 쓰는 방법은 몇 가지일까요? $n = 1$이면 $\pm 1$ 하나를 네 자리 가운데 하나에 놓는 여덟 가지입니다. 답은 $n$의 약수로 적을 수 있는데, 그 까닭은 뜻밖의 곳에 있습니다. 개수를 계수로 하는 급수를 만들면 복소평면의 위쪽 반에서 정의된 함수가 되고, 이 함수는 정수를 성분으로 하는 행렬이 주는 변환에 대해 아주 엄격한 규칙을 지킵니다. 그 규칙을 지키는 함수가 몇 개 없으므로, 계수 몇 개만 맞춰 보면 두 급수가 같다는 것을 알 수 있습니다.

이런 함수가 **모듈러 형식**(modular form)입니다. 이 강의는 상반평면 $\mathfrak{H} = \{z \in \mathbb{C} : \operatorname{Im} z > 0\}$과, 그 위에 $\dfrac{az + b}{cz + d}$ 꼴의 식으로 작용하는 행렬의 군 $SL_2(\mathbb{Z})$에서 시작합니다. 주기가 $1$인 정칙함수를 $q = \exp(2\pi i z)$의 멱급수로 쓰는 법을 익힌 뒤 모듈러 형식을 정의하고, 아이젠슈타인 급수와 모듈러 판별식을 예로 만듭니다. 이 둘로 무게마다 모듈러 형식의 공간의 차원과 기저를 구합니다.

나머지 절반은 이 결과를 쓰는 이야기입니다. 같은 공간에 드는 두 함수의 계수를 비교해 약수의 거듭제곱의 합 사이의 항등식을 얻고, 무게가 $0$인 $\mathsf{j}$-함수로 모듈러 형식의 영점을 셉니다. 헤케 작용소로는 라마누잔 함수가 서로소인 두 수의 곱에서 값의 곱이 된다는 것을 증명하고, 끝으로 처음의 물음으로 돌아가 네 제곱수의 합의 개수를 구합니다.

복소해석 강의와 복소해석 2 강의의 정칙함수, 최대 절댓값 원리, 루셰 정리를 배웠다고 가정합니다. 군이 집합에 작용한다는 말과 궤도, 안정자는 군의 작용과 실로우 정리 강의의 것을 씁니다. 급수로 만든 함수가 정칙이라는 것은 소수 정리 강의의 정리로, 짝수에서의 제타 함수의 값은 푸리에 변환과 제타 함수의 함수 방정식 강의의 것으로 얻습니다.

내용은 William Stein 의 *Modular Forms: A Computational Approach*(출처 항목 `stein-modular-forms`)와 Henri Cohen 의 *An Introduction to Modular Forms*(출처 항목 `cohen-introduction-modular-forms`)를 진술과 용어의 근거로 삼고, 증명의 길은 공개된 형식 증명인 mathlib4(출처 항목 `mathlib4-modular-forms`)를 많이 따릅니다. 두 책은 여러 정리의 증명을 다른 책으로 미루므로, 증명이 어디에서 왔는지는 항목마다 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 말에 관한 약속도 하나 있습니다. 많은 책이 $SL_2(\mathbb{Z})$를 모듈러 군이라 부르지만, 이 사이트에서 [[modular-group-is-a-free-product|모듈러 군]]은 $SL_2(\mathbb{Z})$를 $\{I_2, -I_2\}$로 나눈 몫군의 이름입니다. 그래서 상반평면에 작용하는 군은 늘 $SL_2(\mathbb{Z})$라고 적습니다.

다음은 이 강의가 다루지 않습니다. 합동 부분군과 그 위의 모듈러 형식의 일반론, 무게가 정수가 아닌 형식, 윤곽 적분으로 하는 영점 개수 공식의 증명, 데데킨트 에타 함수, 아무 자연수에 대한 헤케 작용소와 그 대수, 페터슨 내적, 모듈러 형식의 L-함수, 푸리에 계수에 대한 들리뉴의 어림, $SL_2(\mathbb{Z})$로 나눈 몫을 리만 곡면으로 보는 일, 격자와 복소수 위의 타원곡선, $\mathsf{j}$-함수와 유체론, 세 제곱수의 합의 개수, 일반 이차 형식의 세타 급수입니다.
