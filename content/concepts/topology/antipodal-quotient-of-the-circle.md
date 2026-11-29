---
title: 원의 대척점을 붙인 몫공간
title_en: The Circle with Antipodal Points Identified
aliases: [대척점을 붙인 원, 원의 대척점 관계, 제곱하는 함수와 원, antipodal identification on the circle, the real projective line]
kind: proposition
field: topology
msc: ["54B15"]
level: undergrad
summary: 원 𝕋 에서 각 점을 그 반대편 점 −z 와 묶는 관계는 동치관계이고, 모든 동치류는 서로 다른 두 점으로 이루어진다. z 를 z² 로 보내는 함수는 𝕋 에서 𝕋 로 가는 연속 전사이고 그 섬유가 정확히 이 동치류이므로, 대척점을 붙인 몫공간은 다시 원 𝕋 와 위상동형이다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, relation, equivalence-relation, equivalence-class, operation-on-equivalence-classes, real-number-arithmetic, ring, ring-basic-properties, integral-domain, field, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, addition-law-of-complex-exponential, continuity-of-complex-operations, unit-circle-parametrization, topological-space, subspace-topology, continuous-map, subspace-and-continuity, homeomorphism, compact-space, continuous-image-of-compact, hausdorff-space, quotient-topology, quotient-map, quotient-map-and-quotient-space, circle-from-interval]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "연습문제 4.10, content/exercises.tex:152"
    checked: original
    note: "출처 연습문제 4.10 은 Sⁿ 위에 x = ±y 이면 x ∼ y 로 정한 동치관계의 몫공간을 실사영공간 ℝPⁿ 이라 부르고, n ≥ 2 에서 그 기본군이 원소가 둘인 군임을 보이라고 한다. 이 항목의 관계는 그 관계의 n = 1 경우를 원 𝕋 위에서 쓴 것이다(𝕋 의 점 z 의 반대편 점은 −z). 이 항목은 실사영공간이라는 이름을 쓰지 않는다. 확인 질문 '몫공간 $\\mathbb{T}/{\\sim}$는 콤팩트인가?'의 답은 출처의 Corollary compact-quotient(content/compactness.tex:71–77: 몫사상의 정의역이 콤팩트이면 공역도 콤팩트)와 같은 길이다."
  - ref: fuglede-basic-topology
    loc: "연습문제 2.13, content/exercises.tex:91"
    checked: original
    note: "출처 연습문제 2.13 은 연속함수 f : S¹ → ℝ 에 대하여 f(x) = f(−x) 인 점 x 가 있음을 보이라고 한다. 같은 대척점의 짝 x, −x 를 다루는 연습문제이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Fuglede 원환면 관계가 적힌 그대로 대칭·추이가 아님을 원문 대조, e 가 몫사상이라는 빈틈을 메운 길, 꼭짓점의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, $\mathbb{T}$의 위상은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]과 같이 $\mathbb{C}$의 부분공간 위상이다. 체 $\mathbb{C}$의 연산과 $-z$는 [[complex-field]]의 것이고, 거듭제곱 $z^2$은 [[power-of-a-complex-number]]의 것이다. 몫사상은 [[quotient-map|몫사상]], 동치류 $[z]$와 몫공간은 [[quotient-topology|몫위상]], 위상동형사상과 $\simeq$는 [[homeomorphism|위상동형사상]]의 것이다.

**대척점의 관계.** $\mathbb{T}$ 위의 관계 $\sim$을, $z, w \in \mathbb{T}$에 대하여 $z \sim w$인 것이 정확히 $w = z$이거나 $w = -z$일 때로 정한다. $z \in \mathbb{T}$이면 $-z \in \mathbb{T}$이고, $-z$를 $z$의 **대척점**(antipodal point)이라 한다. 또 $z \in \mathbb{T}$에서의 값이 $h(z) = z^2$인 함수 $h : \mathbb{T} \to \mathbb{T}$를 쓴다.

다음이 성립한다.

1. (제곱하는 함수) $z \in \mathbb{T}$이면 $-z \in \mathbb{T}$이고 $z^2 \in \mathbb{T}$이다. $h : \mathbb{T} \to \mathbb{T}$는 연속인 전사이다.
2. (섬유와 동치류) $z, w \in \mathbb{T}$에 대하여 $h(z) = h(w)$인 것은 정확히 $z \sim w$일 때이다. $\sim$은 $\mathbb{T}$ 위의 동치관계이고, $z \in \mathbb{T}$의 동치류는 $[z] = \{z, -z\}$이며, $z \ne -z$이다. 곧 모든 동치류는 서로 다른 두 원소를 갖는다.
3. (다시 원) $h$는 몫사상이다. 모든 $z \in \mathbb{T}$에서 $\bar h([z]) = z^2$인 함수 $\bar h : \mathbb{T}/{\sim} \to \mathbb{T}$가 정확히 하나 있고, $\bar h$는 위상동형사상이다. 따라서 $\mathbb{T}/{\sim} \simeq \mathbb{T}$이다.
:::

:::english
The circle $\mathbb{T}$ is that of the parametrization of the circle $\mathbb{T}$, with the subspace topology of $\mathbb{C}$ as in gluing the ends of a closed interval into a circle. The field operations of $\mathbb{C}$, $-z$ and the power $z^2$ are as for complex numbers.

**The antipodal relation.** Define the relation $\sim$ on $\mathbb{T}$ by declaring, for $z, w \in \mathbb{T}$, that $z \sim w$ exactly when $w = z$ or $w = -z$. If $z \in \mathbb{T}$, then $-z \in \mathbb{T}$, and $-z$ is called the **antipodal point** of $z$. Let $h : \mathbb{T} \to \mathbb{T}$ be the map with $h(z) = z^2$ for $z \in \mathbb{T}$.

The following hold.

1. (The squaring map) If $z \in \mathbb{T}$, then $-z \in \mathbb{T}$ and $z^2 \in \mathbb{T}$. The map $h : \mathbb{T} \to \mathbb{T}$ is a continuous surjection.
2. (Fibres and classes) For $z, w \in \mathbb{T}$, $h(z) = h(w)$ exactly when $z \sim w$. The relation $\sim$ is an equivalence relation on $\mathbb{T}$, the class of $z \in \mathbb{T}$ is $[z] = \{z, -z\}$, and $z \ne -z$. That is, every class has two distinct elements.
3. (The circle again) $h$ is a quotient map. There is exactly one map $\bar h : \mathbb{T}/{\sim} \to \mathbb{T}$ with $\bar h([z]) = z^2$ for all $z \in \mathbb{T}$, and $\bar h$ is a homeomorphism. Hence $\mathbb{T}/{\sim} \simeq \mathbb{T}$.
:::

## 직관

원 위의 점과 그 반대편 점을 한 점으로 붙이면 원이 반으로 접히는 것이 아니라, 반원 하나의 두 끝이 붙어 다시 원이 됩니다. 위쪽 반원의 점 $\exp(i\theta)$($0 \le \theta \le \pi$) 가운데 서로 반대편인 것은 두 끝 $1$과 $-1$뿐이어서, 반원에서는 두 끝만 붙습니다. 이것은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]에서 구간의 두 끝을 붙인 것과 같은 모양입니다.

제곱하는 함수 $h$가 이것을 한꺼번에 보여 줍니다. $h(\exp(i\theta)) = \exp(2i\theta)$이므로 $h$는 각을 두 배로 늘려, 원을 두 바퀴 감습니다. 그래서 원의 각 점 위에는 정확히 두 점, 서로 반대편인 $z$와 $-z$가 놓입니다((2)). 비유하자면 고무줄 고리를 두 겹으로 감아 다른 고리에 붙이는 것입니다. 두 겹이 겹친 자리의 두 점이 한 동치류에, 아래 고리가 몫공간에 맞습니다.

## 증명

:::idea
$z^2 = w^2$은 $(z - w)(z + w) = 0$과 같고, $\mathbb{C}$는 체이므로 정역이라 $w = z$이거나 $w = -z$이다. $h$는 콤팩트 공간에서 하우스도르프 공간으로 가는 연속 전사이므로 몫사상이다.
:::

:::hint
(1)의 전사: $w \in \mathbb{T}$이면 $w = \exp(i\theta)$인 실수 $\theta$가 있습니다. $\exp(i\theta / 2)$를 제곱해 보십시오.
:::

:::proof
아래에서 "원 (4)"처럼 쓴 것은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 번호이고, "매개화 (4)"는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 번호이다. 환 $\mathbb{C}$의 계산은 [[complex-field]]의 (1)에 의해 $\mathbb{C}$가 체, 따라서 가환환이라는 것과 [[ring|환]]의 법칙, [[ring-basic-properties|환의 기본 성질]]으로 한다.

**(1).** $z \in \mathbb{T}$, 곧 $|z| = 1$이라 하자. [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $|-z| = |z| = 1$이므로 $-z \in \mathbb{T}$이고, [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)에 의해 $|z^2| = |z|^2 = 1$이므로 $z^2 \in \mathbb{T}$이다. 따라서 $h$는 $\mathbb{T}$에서 $\mathbb{T}$로의 함수이다.

연속: $Z = \mathbb{T}$에 부분공간 위상을 주고 $f : \mathbb{T} \to \mathbb{C}$를 $f(z) = z$인 포함함수라 하면 [[subspace-and-continuity|부분공간 위상과 연속]]의 (1)의 (i)에 의해 $f$는 연속이고, [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)에 의해 $f^2$, 곧 $z$에서의 값이 $z^2$인 함수 $\mathbb{T} \to \mathbb{C}$는 연속이다. 그 값이 모두 $\mathbb{T}$에 들므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 $h : \mathbb{T} \to \mathbb{T}$는 연속이다.

전사: $w \in \mathbb{T}$이면 매개화 (4)에 의해 $\exp(i\theta) = w$인 실수 $\theta$가 있다. $u = \exp(i\theta/2)$로 두면 매개화 (2)에 의해 $u \in \mathbb{T}$이다. [[complex-field]]의 (2)에 의해 $\iota(\theta/2) + \iota(\theta/2) = \iota(\theta)$이므로 $i\,\iota(\theta/2) + i\,\iota(\theta/2) = i\,\iota(\theta)$이고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)과 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (1)에 의해 $h(u) = u^2 = uu = \exp(i\theta) = w$이다.

**(2).** $z, w \in \mathbb{T}$라 하자. 가환환 $\mathbb{C}$에서 $(z - w)(z + w) = zz + zw - wz - ww = z^2 - w^2$이다. 그래서 $z^2 = w^2$인 것은 정확히 $(z - w)(z + w) = 0$일 때이다. [[field|가역원과 체]]의 (3)에 의해 체 $\mathbb{C}$는 정역이므로, [[integral-domain|정역]]의 정의에 의해 이것은 정확히 $z - w = 0$이거나 $z + w = 0$일 때, 곧 $w = z$이거나 $w = -z$일 때이다. 따라서 $h(z) = h(w)$인 것은 정확히 $z \sim w$일 때이다.

$\sim$은 $h$의 섬유의 관계와 같으므로 [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 (1)에 의해 동치관계이다. $[z]$의 원소는 $w \sim z$인 $w \in \mathbb{T}$, 곧 앞 문단에 의해 $h(w) = h(z)$인 $w$이고, 이것은 정확히 $w = z$이거나 $w = -z$인 $w$이다. (1)에 의해 $-z \in \mathbb{T}$이므로 $[z] = \{z, -z\}$이다.

$z = -z$라 하면 $z + z = 0$이고, [[ring-basic-properties|환의 기본 성질]]의 (6)과 분배법칙에 의해 $(1 + 1)z = 0$이다. [[complex-field]]의 (2)에 의해 $1 + 1 = \iota(2)$이고, [[real-number-arithmetic]]의 (K7)의 $2 \ne 0$과 같은 항목 (2)의 (i)에 의해 $\iota(2) \ne 0$이다. 정역이므로 $z = 0$인데, [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $|0| = 0 \ne 1$이므로 $0 \notin \mathbb{T}$이고 이것은 $z \in \mathbb{T}$와 어긋난다. 따라서 $z \ne -z$이다.

**(3).** 원 (4)에 의해 $\mathbb{T}$는 콤팩트이고 하우스도르프 공간이다. (1)에 의해 $h$는 연속인 전사이고, (2)에 의해 $\sim$은 동치관계이며 $z \sim w$인 것은 정확히 $h(z) = h(w)$일 때이다. [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 (4)에 의해 $h$는 몫사상이고, 같은 항목의 (5)에 의해 모든 $z$에서 $\bar h([z]) = h(z) = z^2$인 하나뿐인 함수 $\bar h$는 위상동형사상이며 $\mathbb{T}/{\sim} \simeq \mathbb{T}$이다.
:::

## 예시와 반례

:::example[네 점이 만드는 두 동치류]
$1, i, -1, -i$는 $\mathbb{T}$의 원소입니다([[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)). (2)에 의해 $[1] = \{1, -1\}$이고 $[i] = \{i, -i\}$입니다. [[power-of-a-complex-number|복소수의 거듭제곱]]의 (6)에 의해 $i^2 = -1$이고, $1^2 = 1$이며 [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $(-1)^2 = (-1)(-1) = 1$이고 $-i = (-1)i$이므로, [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (i)에 의해 $(-i)^2 = (-1)^2 i^2 = -1$입니다. 그래서 $\bar h([1]) = 1$이고 $\bar h([i]) = -1$입니다. [[complex-field]]의 (4)에 의해 $1 = 1 + 0i$, $i = 0 + 1i$, $-i = 0 + (-1)i$이고 $1$의 허수부 $0$은 $1$과도 $-1$과도 다르므로, $1$은 $[i] = \{i, -i\}$의 원소가 아닙니다. 따라서 $[1] \ne [i]$이고, 두 동치류는 몫공간의 서로 다른 두 점입니다.
:::

:::counterexample[원 대신 원판에서 대척점을 붙이면]
대척점의 관계가 모든 류를 두 점으로 만드는 것은 $\mathbb{T}$에 $0$이 없기 때문입니다. 같은 식 "$w = z$이거나 $w = -z$"를 닫힌 원판 $\{z \in \mathbb{C} : |z| \le 1\}$ 위의 관계로 쓰면 $0$의 동치류는 $\{0, -0\} = \{0\}$으로 한 점입니다([[ring-basic-properties|환의 기본 성질]]의 (6)과 (1)에 의해 $-0 = (-1)0 = 0$). 그래서 (2)의 "모든 동치류는 서로 다른 두 원소를 갖는다"는 원판에서는 성립하지 않고, (2)의 증명에서 $z \ne -z$를 보일 때 $0 \notin \mathbb{T}$가 쓰입니다.
:::

## 확인 질문

:::check[$\bar h$의 역함수는 원의 점 $-1$을 어느 동치류로 보내는가?]
$\{i, -i\}$입니다. 위 예시에서 $\bar h([i]) = i^2 = -1$이고 $[i] = \{i, -i\}$입니다. $\bar h$는 (3)에 의해 전단사이므로 역함수는 $-1$을 이 동치류로 보냅니다.
:::

:::check[몫공간 $\mathbb{T}/{\sim}$는 콤팩트인가?]
콤팩트입니다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (4)에 의해 $\mathbb{T}$는 콤팩트이고, [[quotient-map|몫사상]]의 (3)에 의해 표준 몫사상 $q : \mathbb{T} \to \mathbb{T}/{\sim}$는 몫사상이고, 몫사상의 정의와 같은 항목의 (2)의 (i)에 의해 연속인 전사이므로, [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 $\mathbb{T}/{\sim}$는 콤팩트입니다. (3)의 위상동형으로도 같은 답이 나오지만, 콤팩트성은 몫공간이 무엇과 위상동형인지 모르고도 나옵니다.
:::
