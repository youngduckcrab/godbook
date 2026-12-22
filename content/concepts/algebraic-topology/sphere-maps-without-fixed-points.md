---
title: 고정점이 없는 구면의 자기 사상
title_en: Sphere Maps without Fixed Points
aliases: [구면의 자기 사상의 고정점, 대척점으로 가는 점, 짝수 차원 구면의 고정점, fixed points of self-maps of spheres]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55M20", "55M25"]
level: undergrad
summary: 구면에서 자신으로 가는 연속함수에 고정점이 없으면 대척 사상과 호모토픽하고, 자기 반대쪽 점으로 가는 점이 없으면 항등함수와 호모토픽하다. 그래서 사상도가 (-1)ⁿ⁺¹ 이 아니면 고정점이 있고, 1이 아니면 반대쪽 점으로 가는 점이 있다. n 이 짝수이면 모든 연속함수가 둘 가운데 적어도 하나를 갖는다.
requires: [degree-of-a-sphere-map, degree-of-reflections-and-antipodal-map, unit-sphere-in-rn, homotopy-of-maps, contraction-mapping, continuous-map]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number, Theorem 4.1.33 과 그 증명, p.69"
    checked: original
    note: "(1)의 근거이다. 출처는 h : S^n → S^n 의 사상도가 (−1)^{n+1} 이 아니면 고정점이 있다고 진술하고, 고정점이 없는 h 와 대척 사상 사이의 호모토피 ((1 − t)h(x) + t(−x))/||(1 − t)h(x) + t(−x)|| 를 적는다. 출처는 이 식을 쓸 수 있는 까닭을 'since h(x) and x are not antipodal' 이라 적지만, 식의 분모가 0 이 아니기 위해 필요한 것은 h(x) 와 −x 가 서로 반대쪽 점이 아니라는 것, 곧 h(x) ≠ x 이고, 뒤이은 계산은 이것을 쓴다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절, Theorem 4.1.34 와 그 증명, p.69"
    checked: original
    note: "(2)의 근거이다. 출처는 h 의 사상도가 1 이 아니면 h 가 어떤 x 를 −x 로 보낸다고 진술하고, 대척 사상과 h 의 합성에 앞 정리를 써서 증명한다. 이 항목은 항등함수와의 호모토피를 바로 얻는다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절, Theorem 4.1.35 의 증명, p.69"
    checked: original
    note: "(3)과 관계있다. 출처는 접벡터장에서 얻은 h 에 대하여 h(x) 가 x 도 −x 도 아니므로 사상도가 (−1)^{n+1} 이면서 1 이고, 그래서 n 이 홀수라고 적는다. (3)은 같은 논법을 접벡터장 없이 적은 것이다."
  - ref: bjorner-brouwer
    loc: "1.2절, Theorem 1.4 의 (Br3)과 그 증명, p.8"
    checked: original
    note: "(4)와 관계있다. 출처는 영호모토픽인 연속함수 S^{d−1} → S^{d−1} 에 고정점이 있다는 것을 브라우어 고정점 정리와 동치인 진술로 적는다. 이 항목은 사상도가 0 이라는 것으로 얻는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 1$은 정수이고 $f : \mathbb{S}^n \to \mathbb{S}^n$은 [[continuous-map|연속함수]]이다. $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것, 사상도는 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 것, 대척 사상은 [[degree-of-reflections-and-antipodal-map|좌표의 부호와 자리를 바꾸는 사상의 사상도]]의 것이고, 호모토픽과 영호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다. $f$의 고정점은 [[contraction-mapping|축소 사상과 고정점]]에서와 같이 $f(x) = x$인 $x \in \mathbb{S}^n$이다.

1. (고정점이 없으면) $f$에 고정점이 없으면 $f$는 대척 사상과 호모토픽하고 $f$의 사상도는 $(-1)^{n+1}$이다. 따라서 $f$의 사상도가 $(-1)^{n+1}$이 아니면 $f$는 고정점을 갖는다.
2. (대척점으로 가는 점이 없으면) $f(x) = -x$인 $x \in \mathbb{S}^n$이 없으면 $f$는 항등함수와 호모토픽하고 $f$의 사상도는 $1$이다. 따라서 $f$의 사상도가 $1$이 아니면 $f(x) = -x$인 $x \in \mathbb{S}^n$이 있다.
3. ($n$이 짝수일 때) $n$이 짝수이면 $f(x) = x$이거나 $f(x) = -x$인 $x \in \mathbb{S}^n$이 있다.
4. (사상도가 $1$도 $-1$도 아닐 때) $f$의 사상도가 $1$도 $-1$도 아니면 $f(x) = x$인 $x \in \mathbb{S}^n$과 $f(y) = -y$인 $y \in \mathbb{S}^n$이 모두 있다. 특히 $f$가 전사가 아니거나 영호모토픽이면 그렇다.
5. (항등함수와 호모토픽할 때) $n$이 짝수이고 $f$가 항등함수와 호모토픽하면 $f$는 고정점을 갖는다.
:::

:::english
Let $n \ge 1$ and let $f : \mathbb{S}^n \to \mathbb{S}^n$ be continuous. A fixed point of $f$ is an $x \in \mathbb{S}^n$ with $f(x) = x$.

1. (No fixed point) If $f$ has no fixed point, then $f$ is homotopic to the antipodal map and has degree $(-1)^{n+1}$. Hence if the degree of $f$ is not $(-1)^{n+1}$, then $f$ has a fixed point.
2. (No point sent to its antipode) If there is no $x \in \mathbb{S}^n$ with $f(x) = -x$, then $f$ is homotopic to the identity map and has degree $1$. Hence if the degree of $f$ is not $1$, there is $x \in \mathbb{S}^n$ with $f(x) = -x$.
3. (Even $n$) If $n$ is even, there is $x \in \mathbb{S}^n$ with $f(x) = x$ or $f(x) = -x$.
4. (Degree neither $1$ nor $-1$) If the degree of $f$ is neither $1$ nor $-1$, there are both $x \in \mathbb{S}^n$ with $f(x) = x$ and $y \in \mathbb{S}^n$ with $f(y) = -y$. This holds in particular if $f$ is not surjective or is null-homotopic.
5. (Homotopic to the identity) If $n$ is even and $f$ is homotopic to the identity map, then $f$ has a fixed point.
:::

## 직관

구면의 두 점은 서로 반대쪽에 있지만 않으면 가장 짧은 호로 이을 수 있고, 그 호는 두 점을 따라 연속으로 움직입니다. $f(x)$가 $x$가 아니면 $f(x)$는 $-x$의 반대쪽 점이 아니므로, $f(x)$를 $-x$까지 호를 따라 끌고 갈 수 있습니다. 모든 $x$에서 한꺼번에 그렇게 하면 $f$가 대척 사상으로 바뀝니다. 마찬가지로 $f(x)$가 $-x$가 아니면 $f(x)$를 $x$까지 끌고 갈 수 있습니다.

두 가지를 모두 할 수 있다면 대척 사상과 항등함수가 호모토픽하게 됩니다. $n$이 짝수이면 그럴 수 없으므로 어느 한쪽은 막혀야 하고, 막히는 자리가 고정점이거나 대척점으로 가는 점입니다. $n$이 홀수이면 막히지 않는 함수가 실제로 있습니다.

## 증명

:::idea
단위구면의 (3)은 어느 점에서도 서로 반대쪽 점을 값으로 갖지 않는 두 함수가 호모토픽하다는 것이다. 이것을 $f$와 대척 사상에, 그리고 $f$와 항등함수에 쓴다. 나머지는 사상도를 비교한 것이다.
:::

:::hint
$x$에서의 값이 $-x$인 함수와 $f$가 서로 반대쪽 점을 값으로 갖는 것은 $-x = -f(x)$일 때이다.
:::

:::proof
[[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (3)에 의해, $g : \mathbb{S}^n \to \mathbb{S}^n$이 연속이고 모든 $x \in \mathbb{S}^n$에서 $g(x) \ne -f(x)$이면 $f$는 $g$와 호모토픽하다.

**(1)** $g$를 대척 사상으로 둔다. $g(x) = -f(x)$는 $-x = -f(x)$, 곧 $f(x) = x$라는 뜻이다. $f$에 고정점이 없으면 그런 $x$가 없으므로 $f$는 대척 사상과 호모토픽하다. [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 (2)와 [[degree-of-reflections-and-antipodal-map|좌표의 부호와 자리를 바꾸는 사상의 사상도]]의 (3)에 의해 $f$의 사상도는 $(-1)^{n+1}$이다. 뒤의 문장은 앞 문장의 대우이다.

**(2)** $g$를 항등함수로 둔다. $g(x) = -f(x)$는 $x = -f(x)$, 곧 $f(x) = -x$라는 뜻이다. 그런 $x$가 없으면 $f$는 항등함수와 호모토픽하고, 구면 사이 사상의 사상도의 (2)와 (3)에 의해 $f$의 사상도는 $1$이다. 뒤의 문장은 앞 문장의 대우이다.

**(3)** $f(x) = x$인 $x$도 $f(x) = -x$인 $x$도 없다고 하자. (1)에 의해 $f$의 사상도는 $(-1)^{n+1}$이고 (2)에 의해 $1$이다. $n$이 짝수이면 $(-1)^{n+1} = -1 \ne 1$이므로 어긋난다.

**(4)** $(-1)^{n+1}$은 $1$이거나 $-1$이므로, 사상도가 $1$도 $-1$도 아니면 (1)과 (2)의 뒤의 문장을 모두 쓸 수 있다. $f$가 전사가 아니거나 영호모토픽이면 구면 사이 사상의 사상도의 (3)에 의해 사상도는 $0$이다.

**(5)** 구면 사이 사상의 사상도의 (2)와 (3)에 의해 $f$의 사상도는 $1$이고, $n$이 짝수이므로 $(-1)^{n+1} = -1 \ne 1$이다. (1)에 의해 $f$는 고정점을 갖는다.
:::

## 예시와 반례

:::example[$\mathbb{S}^2$의 세 사상에서 찾은 점]
$\mathbb{S}^2$에서 (3)이 말하는 점을 찾아 봅시다.

- 대척 사상에는 고정점이 없고, 모든 $x$에서 $f(x) = -x$입니다.
- $f(x) = (-x_2, x_1, x_3)$이면 고정점은 $e_3$과 $-e_3$ 둘이고, $f(x) = -x$인 $x$는 없습니다.
- $f(x) = (-x_2, x_1, -x_3)$이면 고정점은 없고, $f(x) = -x$인 $x$는 $e_3$과 $-e_3$ 둘입니다. 이 함수의 사상도는 $-1$이고 (1)의 결론과 맞습니다.

셋째 함수에서 고정점이 없는 것은 $-x_3 = x_3$에서 $x_3 = 0$이고, $-x_2 = x_1$과 $x_1 = x_2$에서 $x_1 = x_2 = 0$이 되기 때문입니다.
:::

:::counterexample[$n$이 홀수일 때 (3)의 두 점이 모두 없는 사상]
$n$이 홀수이고 $v$가 [[degree-of-reflections-and-antipodal-map|좌표의 부호와 자리를 바꾸는 사상의 사상도]]의 (5)의 함수라 합시다. 모든 $x$에서 $\langle v(x), x \rangle = 0$이므로 $v(x) = x$이거나 $v(x) = -x$인 $x$는 없습니다. (3)과 (5)에서 $n$이 짝수라는 가정을 뺄 수 없습니다. $v$는 항등함수와 호모토픽하기 때문입니다.
:::

:::counterexample[(1)의 역이 성립하지 않는 함수]
$\mathbb{S}^2$에서 셋째 좌표의 부호만 바꾸는 함수의 사상도는 $-1 = (-1)^{2+1}$이지만, $x_3 = 0$인 점은 모두 고정점입니다. 사상도가 $(-1)^{n+1}$이라는 것에서 고정점이 없다는 것이 나오지는 않습니다.
:::

## 확인 질문

:::check[사상도가 $3$인 연속함수 $f : \mathbb{S}^n \to \mathbb{S}^n$이 있다면 $f$에 고정점이 있습니까?]
있습니다. $3$은 $1$도 $-1$도 아니므로 (4)에 의해 고정점도, 대척점으로 가는 점도 있습니다. $n$이 짝수인지 홀수인지와 상관없습니다.
:::

:::check[$n$이 짝수이고 $f : \mathbb{S}^n \to \mathbb{S}^n$이 연속이면 $f \circ f$는 고정점을 갖습니까?]
갖습니다. $f$의 사상도를 $d$라 하면 $f \circ f$의 사상도는 $d^2$이고, $d^2$은 $-1$이 아닙니다. $n$이 짝수이면 $(-1)^{n+1} = -1$이므로 (1)에 의해 $f \circ f$는 고정점을 갖습니다. $f$가 대척 사상일 때처럼 $f$ 자신에는 고정점이 없을 수 있습니다.
:::
