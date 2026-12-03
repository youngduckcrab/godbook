---
title: 분수체
summary: 정역의 원소의 쌍을 엇갈린 곱으로 묶어 분수체를 만들고, 정역에서 체로 가는 단사 환 준동형이 분수체로 정확히 한 가지로 늘어난다는 보편 성질과 분수체 꼴의 쌍을 다룬 뒤, 정수의 분수체가 유리수체와 동형이고 표수가 0 인 체의 가장 작은 부분체가 유리수체와 동형임을 보인다. 분수체 꼴의 쌍에서 원소 유한개와 다항식의 분모를 없애는 공분모와, 체와 다항식환의 분수체의 예를 다룬다.
concepts:
  - field-of-fractions
  - universal-property-of-field-of-fractions
  - rationals-as-field-of-fractions
  - smallest-subfield-of-characteristic-zero
  - common-denominator-in-field-of-fractions
  - field-of-fractions-examples
---

정수 $\mathbb{Z}$는 정역이지만 체가 아니고, 정수끼리의 몫을 모두 모으면 유리수체 $\mathbb{Q}$가 됩니다. 이 단원은 같은 일을 아무 정역에서 합니다. 수학의 언어 강의의 [[equivalence-class|동치류]], 추상대수 강의 1단원의 [[operation-on-equivalence-classes|동치류 위의 연산]], 7단원 "환, 정역, 체"의 [[integral-domain|정역]]과 [[field|가역원과 체]], 8단원의 [[ring-homomorphism|환 준동형]], 다항식환과 체 강의 3단원의 [[subfield|부분체]]와 [[rational-numbers-field|유리수체]]를 먼저 읽는다고 가정합니다. 이 강의의 1·2단원은 쓰지 않습니다. 근거는 Judson 의 18장, 주로 18.1절입니다.

[[field-of-fractions|분수체]]는 정역 $D$의 원소의 쌍 $(a, b)$($b \ne 0$)를 $ad = bc$일 때 같은 것으로 묶은 동치류 $[(a, b)]$의 집합 $\operatorname{Frac} D$입니다. 쌍 위의 덧셈과 곱셈을 분수의 계산처럼 정해 동치류 위로 내리면 $\operatorname{Frac} D$는 체가 되고, $a$를 $[(a, 1)]$로 보내는 $\iota_D$는 $D$를 그 안에 단사로 옮깁니다. 영인자가 없다는 가정은 이 관계가 추이적이라는 것과 분모의 곱이 $0$이 아니라는 것에 쓰이고, 이 가정이 없으면 관계가 동치관계가 아닐 수 있습니다. $\operatorname{Frac} D$의 모든 원소는 $\iota_D(a)\iota_D(b)^{-1}$ 꼴이고, $[(a, b)]$가 $\iota_D(D)$에 들어 있는 것은 정확히 $D$에서 $b$가 $a$를 나눌 때입니다.

[[universal-property-of-field-of-fractions|분수체의 보편 성질]]은 정역에서 체로 가는 단사인 환 준동형 $\varphi$가 $\operatorname{Frac} D$에서 같은 체로 가는 환 준동형으로 정확히 한 가지로 늘어난다는 정리입니다. 늘인 준동형은 $[(a, b)]$를 $\varphi(a)\varphi(b)^{-1}$로 보내고, 단사이며, 그 상은 $\varphi(D)$를 포함하는 가장 작은 부분체입니다. 체의 모든 원소가 이런 몫으로 쓰이는 체와 단사 준동형의 쌍을 분수체 꼴의 쌍이라 부르고, 그런 두 쌍 사이에는 $D$를 맞추는 동형사상이 꼭 하나 있다는 것을 보입니다. 그래서 분수체 꼴의 쌍은 $D$를 맞추는 동형사상을 거치면 $(\operatorname{Frac} D, \iota_D)$와 같은 것으로 옮겨집니다.

[[rationals-as-field-of-fractions|정수의 분수체와 유리수체]]는 이 정리를 정수에 씁니다. 유리수체와 포함 함수의 쌍은 정수의 분수체 꼴의 쌍이고, 그래서 $[(a, b)]$를 $a/b$로 보내는 사상이 $\operatorname{Frac} \mathbb{Z}$에서 $\mathbb{Q}$로 가는 환 동형사상입니다. 유리수체가 정수를 포함하는 $\mathbb{R}$의 부분체 가운데 가장 작다는 것도 같은 정리에서 나옵니다. [[smallest-subfield-of-characteristic-zero|표수가 0 인 체의 가장 작은 부분체]]는 이것을 표수가 $0$인 아무 체로 옮깁니다. 정수 $k$를 $k \cdot 1$로 보내는 사상이 단사이므로 보편 성질이 그것을 유리수체 위로 늘여 주고, 그 상은 유리수체와 동형이며 모든 부분체에 들어 있습니다. 표수가 소수인 체의 가장 작은 부분체는 다항식환과 체 강의의 [[order-of-a-finite-field|유한체의 원소의 개수]]에서 다뤘습니다.

[[common-denominator-in-field-of-fractions|분수체에서의 공분모]]는 분수체 꼴의 쌍의 원소 유한개에 공통의 분모가 있다는 것, 그래서 분수체 위의 다항식에 적당한 상수를 곱하면 계수가 정역의 원소를 옮긴 것이 된다는 것을 보입니다. 원소가 늘 때마다 새 분모를 곱하는 귀납법으로 분모를 만들며, 차수는 바뀌지 않습니다. [[field-of-fractions-examples|분수체의 예]]는 체의 분수체가 그 체 자신과 동형이라는 것, 체 위의 다항식환의 분수체가 다항식환보다 크다는 것, 그 원소가 함수가 아니라는 것($\mathbb{Z}_2$ 위에서 분모 $X^2 + X$는 모든 점에서 $0$이 됩니다), 그리고 $\mathbb{Z}[X]$의 분수체와 $\mathbb{Q}[X]$의 분수체가 동형이라는 것을 보입니다.
