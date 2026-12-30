---
title: 상수체가 커질 때의 초등적분
title_en: Elementary Integrals When New Constants Appear
aliases: [새 상수와 초등적분, 아크탄젠트와 실수 상수, 상수체의 가정이 필요한 까닭, new constants in elementary extensions]
kind: proposition
field: field-theory
msc: ["12H05"]
level: undergrad
summary: 실수를 상수로 하는 유리함수체에서 1/(z²+1)은 초등적으로 적분되지 않지만 상수가 늘어나는 초등 확대에서는 원시함수를 갖는다. 아크탄젠트에 해당하는 원소를 붙인 체는 실수를 상수로 하는 초등 확대 안에 들어가지 않는다. 로그를 두 번 붙이면 초월적인 새 상수가 생길 수 있다.
requires: [derivation-of-a-ring, differential-constants, differential-field-examples, derivations-on-a-rational-function-field, rational-functions-with-elementary-form, rational-integration-examples, elementary-function-on-a-region, real-elementary-function, logarithmic-and-exponential-elements, liouville-theorem-on-elementary-integrals, complex-field, algebraic-element-and-minimal-polynomial, dimension-and-algebraic-independence]
proof: full
sources:
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "1절, p. 1"
    checked: original
    note: "출처는 상수체가 같다는 가정을 둔 정리를 진술한다. 이 항목은 그 가정을 만족하지 않는 확대에서 무엇이 달라지는지를 본다."
  - ref: mathlib4-differential-fields
    loc: "Mathlib/FieldTheory/Differential/Liouville.lean, IsLiouville.trans(56행)"
    checked: original
    note: "출처는 확대를 이을 때 작은 체가 큰 체의 상수를 모두 갖는다는 가정(ContainConstants)을 둔다. (1)과 (4)는 그 가정을 만족하지 않는 확대의 예이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 증명 순서의 순환 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체와 미분 확대체는 [[derivation-of-a-ring|환의 미분]], $\operatorname{Const}$는 [[differential-constants|미분 상수]], 유리함수체와 $K(t)$는 [[derivations-on-a-rational-function-field|유리함수체의 미분]], 초등 확대는 [[elementary-function-on-a-region|영역 위의 초등함수]], 초등적으로 적분된다는 말은 [[liouville-theorem-on-elementary-integrals|초등적분에 관한 리우빌 정리]], 로그형 원소는 [[logarithmic-and-exponential-elements|로그형 원소와 지수형 원소]]의 것이다.

$\mathbb{C}(z)$를 $\mathbb{C}$ 위의 $z$의 유리함수체에 $\mathbb{C}$의 원소를 상수로 두고 $z' = 1$로 정한 미분을 준 미분체라 하자. $\mathbb{R}$를 [[complex-field|복소수체]]의 약속에 따라 $\mathbb{C}$의 부분체로 보고, $\mathbb{R}(z) \subseteq \mathbb{C}(z)$라 하자. $\operatorname{Const}(\mathbb{R}(z)) = \mathbb{R}$, $\operatorname{Const}(\mathbb{C}(z)) = \mathbb{C}$이고 $f = \dfrac{1}{z^2 + 1} \in \mathbb{R}(z)$이다. 다음이 성립한다.

1. (실수를 상수로 할 때)
   - (i) $f$는 $\mathbb{R}(z)$에서 초등적으로 적분되지 않는다.
   - (ii) $\mathbb{R}(z)$의 초등 확대 $L$로서 $g' = f$인 $g \in L$이 있는 것이 있다. 그런 모든 $L$에서 $\operatorname{Const}(L) \ne \mathbb{R}$이다.
2. (복소수를 상수로 할 때) $f$는 $\mathbb{C}(z)$에서 초등적으로 적분된다.
3. (아크탄젠트를 붙인 체) $\mathbb{R}(z)$ 위의 $t$의 유리함수체 $T$에 $t' = f$인 미분을 주면, $t$는 $\mathbb{R}(z)$ 위의 로그형 원소이고 $\operatorname{Const}(T) = \mathbb{R}$이다. $T$는 $\mathbb{R}(z)$의 초등 확대가 아니고, $\operatorname{Const}(L) = \mathbb{R}$인 $\mathbb{R}(z)$의 어떤 초등 확대 $L$의 미분 부분체도 아니다.
4. (초월적인 새 상수) $\mathbb{C}(z)$ 위의 $t_1$, $t_2$의 유리함수체 $M$에 $t_1' = t_2' = \dfrac{1}{z}$인 미분을 주면, $M$은 $\mathbb{C}(z)$의 초등 확대이다. $c = t_2 - t_1$은 $\mathbb{C}$ 위에서 초월적인 상수이고 $\operatorname{Const}(M) = \mathbb{C}(c)$이다. $\mathbb{C}(z)$의 상수체가 대수적으로 닫혀 있어도 초등 확대에 새 상수가 생길 수 있다.
:::

:::english
Let $\mathbb{C}(z)$ be the field of rational functions in $z$ over $\mathbb{C}$, with the derivation for which the elements of $\mathbb{C}$ are constants and $z' = 1$. View $\mathbb{R}$ as a subfield of $\mathbb{C}$ and let $\mathbb{R}(z) \subseteq \mathbb{C}(z)$. Then $\operatorname{Const}(\mathbb{R}(z)) = \mathbb{R}$, $\operatorname{Const}(\mathbb{C}(z)) = \mathbb{C}$, and $f = \dfrac{1}{z^2 + 1} \in \mathbb{R}(z)$. The following hold.

1. (With real constants)
   - (i) $f$ does not have an elementary integral over $\mathbb{R}(z)$.
   - (ii) There is an elementary extension $L$ of $\mathbb{R}(z)$ containing some $g$ with $g' = f$. For every such $L$, $\operatorname{Const}(L) \ne \mathbb{R}$.
2. (With complex constants) $f$ has an elementary integral over $\mathbb{C}(z)$.
3. (Adjoining an arctangent) Give the field $T$ of rational functions in $t$ over $\mathbb{R}(z)$ the derivation with $t' = f$. Then $t$ is a logarithmic element over $\mathbb{R}(z)$ and $\operatorname{Const}(T) = \mathbb{R}$. The field $T$ is not an elementary extension of $\mathbb{R}(z)$, nor is it a differential subfield of any elementary extension $L$ of $\mathbb{R}(z)$ with $\operatorname{Const}(L) = \mathbb{R}$.
4. (A transcendental new constant) Give the field $M$ of rational functions in $t_1, t_2$ over $\mathbb{C}(z)$ the derivation with $t_1' = t_2' = \dfrac{1}{z}$. Then $M$ is an elementary extension of $\mathbb{C}(z)$. The element $c = t_2 - t_1$ is a constant transcendental over $\mathbb{C}$, and $\operatorname{Const}(M) = \mathbb{C}(c)$. New constants can appear in an elementary extension even when the constant field of $\mathbb{C}(z)$ is algebraically closed.
:::

## 직관

미적분에서 $\dfrac{1}{x^2 + 1}$의 원시함수는 $\arctan x$입니다. 이 함수는 로그로도 쓸 수 있지만 그러려면 $i$가 필요합니다. 실수만 상수로 허락하면 $\arctan$는 로그, 지수, 대수방정식의 근으로는 만들 수 없는 새 재료입니다. (3)이 그 말입니다. 그래서 실변수의 초등함수를 정의할 때 역삼각함수를 목록에 따로 넣거나, 처음부터 복소수를 상수로 삼아야 합니다. [[real-elementary-function|구간 위의 초등함수]]는 앞의 방법을, 영역 위의 초등함수는 뒤의 방법을 씁니다.

(4)는 다른 종류의 사고입니다. $\log z$를 붙인 다음 $\dfrac{1}{z}$의 원시함수를 "하나 더" 붙이면 두 원소의 차는 미분이 $0$입니다. 진짜 함수라면 그 차는 복소수여야 하지만, 추상적으로 붙인 원소에는 그런 제약이 없으므로 이름 없는 상수가 하나 생깁니다. 로그를 붙이기 전에 그 원시함수가 이미 있는지 확인하면 이런 일을 피할 수 있습니다.

## 증명

:::idea
(1)의 (i)은 유수가 실수가 아니라는 사실이다. 나머지는 초등적분에 관한 리우빌 정리와 로그형 원소의 판정에서 따라 나온다.
:::

:::hint
(3)에서 $a' = f$인 $a \in \mathbb{R}(z)$가 있다면 $f$는 $\mathbb{R}(z)$에서 어떻게 적분됩니까?
:::

:::proof
$\mathbb{R}(z)$는 $\mathbb{R}$ 위의 $z$의 유리함수체이고 $\mathbb{C}(z)$의 미분 부분체이다. 상수체는 [[differential-field-examples|미분체의 예]]의 (1)에서 나온다.

**1의 (i).** $f$가 $\mathbb{R}(z)$에서 초등적으로 적분된다는 것은 계수가 $\operatorname{Const}(\mathbb{R}(z)) = \mathbb{R}$에 속하는 식이 있다는 것이다. [[rational-integration-examples|유리함수의 적분의 예]]의 (3)에 의해 그런 식은 없다.

**2.** 같은 (3)의 등식이 $\mathbb{C}(z)$ 안의 식이다.

**1의 (ii).** (2)와 초등적분에 관한 리우빌 정리의 (4)를 $\mathbb{C}(z)$에 쓰면, $\mathbb{C}(z)$의 초등 확대 $L$과 $g' = f$인 $g \in L$이 있다. $\mathbb{C}(z) = \mathbb{R}(z)(i)$이고 $i$는 $X^2 + 1$의 근이므로 $\mathbb{C}(z)$는 $\mathbb{R}(z)$의 초등 확대이다. 영역 위의 초등함수의 (5)의 (ii)에 의해 $L$은 $\mathbb{R}(z)$의 초등 확대이다.

$L$이 $g' = f$인 $g$를 갖는 $\mathbb{R}(z)$의 초등 확대이고 $\operatorname{Const}(L) = \mathbb{R}$라 하면, 초등적분에 관한 리우빌 정리의 (3)에 의해 $f$가 $\mathbb{R}(z)$에서 초등적으로 적분된다. (i)에 모순이다.

**3.** $a' = f$인 $a \in \mathbb{R}(z)$가 있으면 $f$는 $r = 0$, $v = a$인 식으로 $\mathbb{R}(z)$에서 초등적으로 적분되므로 (1)의 (i)에 어긋난다. 따라서 그런 $a$는 없고, 로그형 원소와 지수형 원소의 (3)의 (i)에 의해 $t$는 로그형 원소이고 $\operatorname{Const}(T) = \mathbb{R}$이다. $T$가 $\operatorname{Const}(L) = \mathbb{R}$인 $\mathbb{R}(z)$의 초등 확대 $L$의 미분 부분체이면 $g = t \in L$이 $g' = f$를 만족하므로 (1)의 (ii)에 어긋난다. $T$ 자신이 초등 확대이면 $L = T$로 두어 같은 모순을 얻는다.

**4.** 유리함수체의 미분의 (1)에 의해 $M = \mathbb{C}(z)(t_1)(t_2)$이고, $t_1' = t_2' = \frac{z'}{z}$이며 $z \in \mathbb{C}(z)$이므로 두 층 모두 탑의 조건 (나)를 만족한다. 따라서 $M$은 $\mathbb{C}(z)$의 초등 확대이다.

$K_1 = \mathbb{C}(z)(t_1)$이라 하자. $\frac{1}{z}$의 $0$에서의 유수는 $1$이고 $a \in \mathbb{C}(z)$이면 $a'$의 유수는 $0$이므로([[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (1)) $a' = \frac{1}{z}$인 $a \in \mathbb{C}(z)$는 없다. 로그형 원소와 지수형 원소의 (3)의 (i)에 의해 $\operatorname{Const}(K_1) = \mathbb{C}$이다. $t_1$, $t_2$가 $\mathbb{C}(z)$ 위에서 [[dimension-and-algebraic-independence|대수적으로 독립]]이므로 $t_2$는 $K_1$ 위에서 초월적이다. 대수적이면 계수의 분모를 없애 $t_1$과 $t_2$ 사이의 영이 아닌 다항식 관계를 얻기 때문이다. $t_1 \in K_1$이므로 $c = t_2 - t_1$도 $K_1$ 위에서 초월적이며 $M = K_1(c)$이다. $c$는 $\mathbb{C}$ 위에서도 초월적이다. $c' = 0$이므로 미분체의 예의 (2)에 의해 $\operatorname{Const}(M) = \operatorname{Const}(K_1)(c) = \mathbb{C}(c)$이다.
:::

## 예시와 반례

:::example[늘어난 상수로 쓴 원시함수]
$\mathbb{C}(z)$에 $\ell_1' = \dfrac{1}{z - i}$, $\ell_2' = \dfrac{1}{z + i}$인 원소를 붙이면 $g = \dfrac{1}{2i}(\ell_1 - \ell_2)$가 $g' = \dfrac{1}{z^2 + 1}$을 만족합니다. 이 $g$를 담는 체에는 $i$가 있으므로 상수가 실수보다 많습니다.
:::

:::example[실수 계수로 적분되는 이웃]
$\dfrac{2z}{z^2 + 1} = \dfrac{(z^2 + 1)'}{z^2 + 1}$은 $\mathbb{R}(z)$에서 초등적으로 적분됩니다. 분모가 같아도 $\pm i$에서의 유수가 모두 $1$로 실수이기 때문입니다. (1)의 (i)의 까닭은 분모에 실근이 없다는 것이 아니라 유수가 실수가 아니라는 것입니다.
:::

:::counterexample[T 가 초등 확대가 아니라고 해서 아크탄젠트가 초등함수가 아닌 것은 아니다]
$\arctan$는 $\mathbb{R}$ 위의 초등함수입니다. 구간 위의 초등함수는 $\arccos$를 허락하고, 영역 위의 초등함수는 상수로 복소수를 허락하기 때문입니다. (3)이 말하는 것은 상수를 실수로 묶어 둔 채 로그, 지수, 대수적 원소만으로는 $t' = \dfrac{1}{z^2 + 1}$인 $t$를 얻지 못한다는 것뿐입니다.
:::

## 확인 질문

:::check[(3)의 t 는 로그형 원소인데 왜 T 는 초등 확대가 아닌가?]
로그형 원소의 정의는 $t'$이 밑체에 속한다는 것뿐입니다. 초등 확대의 조건 (나)는 더 강해서 $t' = \dfrac{u'}{u}$인 $u$가 밑체에 있어야 합니다. $\dfrac{1}{z^2 + 1}$은 $\mathbb{R}(z)$의 원소의 로그 미분이 아닙니다.
:::

:::check[(4)에서 t₂ 를 붙이기 전에 무엇을 확인했다면 새 상수를 피할 수 있었는가?]
$a' = \dfrac{1}{z}$인 $a$가 $\mathbb{C}(z)(t_1)$에 이미 있는지 확인했다면 됩니다. $a = t_1$이 있으므로 새 원소를 붙이지 않고 $t_1$을 그대로 쓰면 됩니다. 초등적분에 관한 리우빌 정리의 (4)의 증명이 이 순서를 따릅니다.
:::
