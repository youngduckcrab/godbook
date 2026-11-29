---
title: 원 𝕋 는 실수의 부분집합과 위상동형이 아니다
title_en: The Circle Is Not Homeomorphic to Any Subset of the Real Line
aliases: [원은 구간과 위상동형이 아니다, 원과 닫힌구간, 한 점을 뺀 원, the circle is not homeomorphic to an interval, circle minus a point]
kind: theorem
field: topology
msc: ["54D05", "54C05"]
level: undergrad
summary: 원 𝕋 에서 어느 한 점을 빼도 남은 집합은 길이 1 인 열린구간의 연속 상이라 경로연결이고 연결이다. 한편 실수의 구간에는 빼면 연결이 아니게 되는 점이 있다. 점을 빼는 논법과 연결성으로 𝕋 가 실수의 어떤 부분집합과도 위상동형이 아님을 보인다. 𝕋 와 [0, 1] 은 둘 다 콤팩트이고 연결이어서 이 두 성질로는 갈리지 않는다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, image-and-preimage, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, complex-number, complex-field, unit-circle-parametrization, topological-space, subspace-topology, continuous-map, homeomorphism, connected-space, connected-subsets-of-reals, compact-space, closed-interval-is-compact, product-of-compact-spaces, continuous-image-of-compact, max-metric-and-product-topology, path-connected-space, continuous-image-of-path-connected, path-connected-subsets-of-reals, removing-a-point, circle-from-interval]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Connectedness 절의 Proposition(Sⁿ ≄ ℝ)과 증명, content/connectedness.tex:134–139"
    checked: original
    note: "출처는 위상동형사상 f : Sⁿ → ℝ 가 있다고 하고 북극 p 를 빼면, Sⁿ ∖ {p} ≃ ℝⁿ 은 연결인데 ℝ ∖ {f(p)} 는 연결이 아니어서 모순이라는 것으로 Sⁿ ≄ ℝ 을 보인다. (3)은 n = 1 에서 ℝ 대신 ℝ 의 모든 부분집합을 다루고, 같은 논법을 removing-a-point 의 (2)로 쓴다. 출처는 S¹ 에서 뺀 점이 북극일 때 그 나머지가 ℝ 과 위상동형이라는 것을 쓰고, 이 항목의 (1)은 어느 점을 빼도 나머지가 열린구간의 연속 상이라는 것만 써서 경로연결임을 얻는다. 예시 '원에서 1 을 빼고 남은 것'은 출처가 북극을 빼는 것과 같은 발상으로 점 1 을 뺀 것이다. 확인 질문 '$\\mathbb{T}$와 $[0, 1]$은 콤팩트성이나 연결로 구별되는가?'가 쓰는 원의 콤팩트성과 연결은 출처의 예 s1-compact(content/compactness.tex:78–81)와 Sⁿ 이 연결이라는 Proposition(content/connectedness.tex:123–130)의 결론이다."
  - ref: fuglede-basic-topology
    loc: "The n-dimensional sphere 소절의 Remark south-pole-removed, content/homeomorphisms.tex:125–140"
    checked: original
    note: "출처는 남극을 뺀 Sⁿ 도 ℝⁿ 과 위상동형임을 보인 뒤, 더 일반적으로 Sⁿ 의 모든 점 x 에 대하여 Sⁿ ∖ {x} ≃ ℝⁿ 임을 보일 수 있다고 적는다(139). (1)은 n = 1 에서 이 문장보다 약한 '어느 점을 빼도 경로연결'을 증명한 것이다."
  - ref: fuglede-basic-topology
    loc: "연습문제 2.5, content/exercises.tex:83; 연습문제 2.6, content/exercises.tex:84"
    checked: original
    note: "출처 연습문제 2.6 은 ℝⁿ ≄ ℝ 을 보이라고 한다. 한 점을 빼 연결을 보는 같은 발상의 연습문제이다. 출처 연습문제 2.5 는 n ≥ 2 에서 ℝⁿ ∖ {0} 이 연결임을 보이라고 한다. 반례 '빼도 연결로 남는 점만으로는 갈리지 않는 두 공간'이 쓰는 N_{ℝ × ℝ} = ℝ × ℝ 와 같은 대상(평면에서 한 점을 뺀 것)이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Fuglede 원환면 관계가 적힌 그대로 대칭·추이가 아님을 원문 대조, e 가 몫사상이라는 빈틈을 메운 길, 꼭짓점의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, 함수 $e : \mathbb{R} \to \mathbb{T}$, $e(t) = \exp(2\pi i t)$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이며, $\mathbb{T}$와 $\mathbb{R}$의 부분집합의 위상도 그 항목과 같이 준다. 연결 부분집합은 [[connected-space|연결공간]], 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이고, 위상동형사상과 $\simeq$는 [[homeomorphism|위상동형사상]]의 것이다. 구간과 구간의 기호는 [[interval]]의 것이고, 빼도 연결로 남는 점 전체의 집합 $N_X$는 [[removing-a-point|점을 빼서 위상동형이 아님을 보이기]]의 것이다.

1. (한 점을 뺀 원) $z \in \mathbb{T}$이고 $a$가 $e(a) = z$인 실수이면 $\mathbb{T} - \{z\} = e((a, a + 1))$이다. 이런 실수 $a$는 늘 있고, $\mathbb{T} - \{z\}$는 $\mathbb{T}$의 경로연결 부분집합이며 연결 부분집합이다. 따라서 $N_{\mathbb{T}} = \mathbb{T}$이다.
2. (구간에는 빼면 끊어지는 점이 있다) $I$가 구간이면, $I - \{y\}$가 $I$의 연결 부분집합이 아닌 $y \in I$가 있다. 따라서 $N_I \ne I$이다.
3. (실수의 부분집합과 위상동형이 아니다) $S$가 $\mathbb{R}$의 부분집합이면 $\mathbb{T}$와 $S$는 위상동형이 아니다. 특히 $\mathbb{T}$는 $[0, 1]$, $[0, 1)$, $(0, 1)$, $\mathbb{R}$의 어느 것과도 위상동형이 아니다.
:::

:::english
The circle $\mathbb{T}$ and the map $e : \mathbb{R} \to \mathbb{T}$, $e(t) = \exp(2\pi i t)$, are those of gluing the ends of a closed interval into a circle, with the same topologies as there. $N_X$ denotes the set of points whose removal leaves $X$ connected, as in removing a point to distinguish spaces.

1. (The circle minus a point) If $z \in \mathbb{T}$ and $a$ is a real number with $e(a) = z$, then $\mathbb{T} - \{z\} = e((a, a + 1))$. Such a real number $a$ always exists, and $\mathbb{T} - \{z\}$ is a path-connected subset and a connected subset of $\mathbb{T}$. Hence $N_{\mathbb{T}} = \mathbb{T}$.
2. (An interval has a cut point) If $I$ is an interval, then there is $y \in I$ such that $I - \{y\}$ is not a connected subset of $I$. Hence $N_I \ne I$.
3. (Not homeomorphic to a subset of the line) If $S$ is a subset of $\mathbb{R}$, then $\mathbb{T}$ and $S$ are not homeomorphic. In particular, $\mathbb{T}$ is homeomorphic to none of $[0, 1]$, $[0, 1)$, $(0, 1)$, $\mathbb{R}$.
:::

## 직관

[[removing-a-point|점을 빼서 위상동형이 아님을 보이기]]의 비유대로, 고리는 어디를 한 번 잘라도 한 토막이고 끈은 끝이 아닌 곳을 자르면 두 토막이 됩니다. 원 $\mathbb{T}$가 고리이고 구간이 끈입니다. $\mathbb{T}$에서 점 $z = e(a)$를 빼면 남은 것은 $a$에서 $a + 1$까지를 끝을 빼고 감은 것, 곧 열린구간 $(a, a + 1)$의 상이므로 한 토막입니다((1)). 구간에서는 두 점 사이의 가운데 점을 빼면 연결이 아니게 됩니다((2)). 위상동형사상은 "빼도 연결로 남는 점"을 그런 점으로 옮기므로 원과 구간은 위상동형일 수 없습니다.

[[continuous-bijection-onto-the-circle|원으로 가는 위상동형이 아닌 연속 전단사]]의 (4)는 콤팩트성으로 $[0, 1)$과 $\mathbb{T}$를 갈랐지만, $[0, 1]$은 $\mathbb{T}$처럼 콤팩트이고 연결이므로 콤팩트성과 연결만으로는 갈리지 않습니다. 이 항목은 한 점을 빼 보아 가릅니다.

## 증명

:::idea
$\mathbb{T}$에서 $e(a)$를 빼면 $e$가 $[a, a + 1)$ 위에서 전단사이므로 남는 것은 $e((a, a + 1))$이고, 열린구간의 연속 상이라 경로연결이다. 구간은 가운데 점을 빼면 사이의 점을 다 갖지 않는다. 위상동형사상 $\mathbb{T} \to S$가 있으면 $S$는 두 점 이상인 연결 부분집합, 곧 구간이고, 빼도 연결로 남는 점의 집합끼리 옮겨져 모순이 된다.
:::

:::hint
(3): 먼저 $S$가 연결이어야 한다는 것과, $S$가 서로 다른 두 점을 가져야 한다는 것을 보이십시오. 그러면 $S$는 구간입니다.
:::

:::proof
아래에서 "원 (1)"처럼 쓴 것은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 번호이고, "순서 (8)"은 [[order-properties-of-reals]]의 번호이다.

**(1).** 원 (1)의 (iv)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 전사이므로 $e(a) = z$인 실수 $a$가 있다. 이런 $a$를 하나 두자. $0 < 1$이므로 순서 (2)의 (ii)에 의해 $a < a + 1$이고 기호 $(a, a + 1)$, $[a, a + 1)$을 쓸 수 있다. 원 (1)의 (iii)에 의해 $e$를 $[a, a + 1)$로 제한한 것은 $\mathbb{T}$로의 전단사이다.

$w \in \mathbb{T} - \{z\}$라 하자. $a \le t < a + 1$이고 $e(t) = w$인 $t$가 있다. $t = a$이면 $w = e(a) = z$가 되어 $w \ne z$와 어긋나므로 $t \ne a$이고, $a < t < a + 1$이다. 따라서 $w \in e((a, a + 1))$이다. 거꾸로 $a < t < a + 1$이면 $e(t) \in \mathbb{T}$이고, $t$와 $a$는 $[a, a + 1)$의 서로 다른 점이므로 단사에 의해 $e(t) \ne e(a) = z$이다. 따라서 $e(t) \in \mathbb{T} - \{z\}$이다. 두 포함에 의해 $\mathbb{T} - \{z\} = e((a, a + 1))$이다.

[[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (2)에 의해 $(a, a + 1)$은 $\mathbb{R}$의 경로연결 부분집합이다. 원 (1)의 (i)에 의해 $e$는 연속이므로 [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (2)에 의해 $e((a, a + 1))$은 $\mathbb{T}$의 경로연결 부분집합이고, [[path-connected-space|경로연결 공간]]의 (3)에 의해 연결 부분집합이다. 이것이 모든 $z \in \mathbb{T}$에서 성립하므로 $N_{\mathbb{T}}$의 정의에 의해 $N_{\mathbb{T}} = \mathbb{T}$이다.

**(2).** [[interval]]의 정의 (i)에 의해 $I$에는 $x \ne x'$인 두 원소가 있다. 순서 (1)의 (iv)와 (ii)에 의해 $x < x'$이거나 $x' < x$이므로, 이름을 바꾸어 $x < x'$이라 하자. $y = \tfrac{x + x'}{2}$로 두면 순서 (8)에 의해 $x < y < x'$이고, 구간의 정의 (ii)에 의해 $y \in I$이다. 순서 (1)의 (i)에 의해 $x \ne y$, $x' \ne y$이므로 $x$와 $x'$은 $I - \{y\}$의 원소이고, $y$는 그 사이에 있지만 $I - \{y\}$의 원소가 아니다. 따라서 $I - \{y\}$는 사이의 점을 모두 갖지 않고, [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (1)에 의해 $\mathbb{R}$의 연결 부분집합이 아니며, [[connected-space|연결공간]]의 (3)에 의해 $I$의 연결 부분집합도 아니다. 곧 $y \in I$이지만 $y \notin N_I$이므로 $N_I \ne I$이다.

**(3).** $h : \mathbb{T} \to S$가 위상동형사상이라 하자. 원 (4)에 의해 $\mathbb{T}$는 연결공간이므로 [[connected-space|연결공간]]의 (7)에 의해 $S$는 연결공간이고, 같은 항목의 (3)에 의해 $S$는 $\mathbb{R}$의 연결 부분집합이다. [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 $S = \emptyset$이거나, 어떤 실수 $p$에 대하여 $S = \{p\}$이거나, $S$가 구간이다.

[[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $1$과 $-1$은 $\mathbb{T}$의 원소이다. [[complex-field]]의 (1)에 의해 $1 = (1, 0)$이고 $-1 = (-1, 0)$이며, 실수로 $1 = -1$이라면 $1 + 1 = 1 + (-1) = 0$이 되어 [[real-number-arithmetic]]의 (K7)의 $2 \ne 0$과 어긋나므로 $1 \ne -1$이다. 따라서 복소수로도 $1 \ne -1$이다. $h$는 단사이므로 $h(1)$과 $h(-1)$은 $S$의 서로 다른 두 원소이고, $S$는 공집합도 한 점 집합도 아니다. 그러므로 $S$는 구간이다.

[[removing-a-point|점을 빼서 위상동형이 아님을 보이기]]의 (2)에 의해 $h(N_{\mathbb{T}}) = N_S$이다. (1)에 의해 $N_{\mathbb{T}} = \mathbb{T}$이고 $h$는 전사이므로 $N_S = h(\mathbb{T}) = S$이다. 그런데 $S$는 구간이므로 (2)에 의해 $N_S \ne S$이다. 모순이므로 그런 $h$는 없다.

마지막 문장의 네 집합은 $\mathbb{R}$의 부분집합이므로 앞의 결과에 들어간다.
:::

## 예시와 반례

:::example[원에서 1 을 빼고 남은 것]
$z = 1$이면 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 $e(0) = 1$이므로 $a = 0$을 쓸 수 있고, $\mathbb{T} - \{1\} = e((0, 1))$입니다. $a = 1$도 $e(1) = 1$을 만족하므로 같은 집합이 $e((1, 2))$이기도 합니다. $a$를 하나로 정할 필요는 없고, (1)은 $e(a) = z$인 어느 $a$에서나 성립합니다.
:::

:::counterexample[빼도 연결로 남는 점만으로는 갈리지 않는 두 공간]
점을 빼는 논법이 늘 공간을 가르지는 않습니다. [[removing-a-point|점을 빼서 위상동형이 아님을 보이기]]의 (4)에 의해 $N_{\mathbb{R} \times \mathbb{R}} = \mathbb{R} \times \mathbb{R}$이고, (1)에 의해 $N_{\mathbb{T}} = \mathbb{T}$이므로, 두 공간 모두 빼도 연결로 남는 점이 전부입니다. 그래도 둘은 위상동형이 아닙니다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (4)에 의해 $\mathbb{T}$는 콤팩트이지만, [[compact-space]]의 (8)의 (vi)에 의해 $\mathbb{R}$은 콤팩트가 아니고 $\mathbb{R} \ne \emptyset$이므로, $\mathbb{R} \times \mathbb{R}$의 보통 위상이 곱위상이라는 것([[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2))과 [[product-of-compact-spaces|튜브 보조정리와 두 콤팩트 공간의 곱]]의 (3)에 의해 $\mathbb{R} \times \mathbb{R}$은 콤팩트가 아닙니다. 위상동형사상 $\mathbb{T} \to \mathbb{R} \times \mathbb{R}$이 있다면 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 $\mathbb{R} \times \mathbb{R}$이 콤팩트가 되어 어긋납니다.
:::

## 확인 질문

:::check[(2)의 점 $y$로 구간의 끝점을 고를 수 있는가?]
고를 수 없는 경우가 있습니다. $I = [0, 1]$이면 끝점 $0$을 빼도 $(0, 1]$은 사이의 점을 모두 가지므로 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (1)에 의해 연결 부분집합입니다. [[removing-a-point|점을 빼서 위상동형이 아님을 보이기]]의 (3)의 (i)에 의해 $N_{[0, 1]} = \{0, 1\}$이고, 빼면 끊어지는 점은 $0 < y < 1$인 점입니다. (2)의 증명이 두 점의 가운데 점을 쓰는 것은 그것이 늘 두 점 사이에 있기 때문입니다.
:::

:::check[$\mathbb{T}$와 $[0, 1]$은 콤팩트성이나 연결로 구별되는가?]
구별되지 않습니다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (4)에 의해 $\mathbb{T}$는 콤팩트이고 연결이며, [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)과 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 $[0, 1]$도 콤팩트이고 연결입니다. 둘을 가르는 것은 (1)과 (2), 곧 한 점을 뺀 뒤의 연결입니다.
:::
