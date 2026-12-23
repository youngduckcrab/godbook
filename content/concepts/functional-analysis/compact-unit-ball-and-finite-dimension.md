---
title: 단위 공이 콤팩트인 노름공간은 유한차원이다
title_en: A Normed Space with Compact Unit Ball Is Finite-Dimensional
aliases: [리스 보조정리, 거의 수직인 단위벡터, 단위 공의 콤팩트성과 차원, Riesz lemma, "Riesz's theorem on compact balls"]
kind: theorem
field: functional-analysis
msc: ["46B20", "46B50", "03E25"]
level: undergrad
summary: 전체가 아닌 닫힌 부분공간에서 1에 가까운 거리만큼 떨어진 단위벡터가 있다. 이것을 쓰면 닫힌 단위 공이 콤팩트이거나 완전유계인 노름공간은 유한차원이라는 것이 나온다. 벡터의 열을 차례로 고르지 않고, 공을 덮는 유한 개의 작은 공에서 바로 증명한다.
requires: [norms-on-finite-dimensional-spaces, normed-space, bounded-linear-operator, totally-bounded, compact-space, distance-to-a-set, span-and-independence-over-a-field, dimension-over-a-field, finite-set, interior-and-closure, open-ball, open-set-in-metric-space, closed-set, space-of-bounded-functions-is-banach, order-properties-of-reals]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "4.1.1 Compact subsets of Banach spaces, Lemma 4.1, Corollary 4.1 (p.93–94)"
    checked: original
    note: "Lemma 4.1 은 (1)이고 증명도 같다. 출처는 바나흐 공간에서 진술하는데 증명은 완비를 쓰지 않으므로 이 항목은 노름공간에서 진술한다. Corollary 4.1 은 단위 공이 콤팩트인 것과 유한차원인 것이 같다는 것이다. 출처는 무한차원일 때 단위벡터와 부분공간의 열을 차례로 만들어 증명한다. 이 항목의 (3)은 단위 공을 덮는 유한 개의 공의 중심이 만드는 부분공간에 (1)을 한 번 쓴다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/Normed/Module/RieszLemma.lean:35–71 (riesz_lemma), Mathlib/Analysis/Normed/Module/FiniteDimension.lean:403–424 (exists_norm_le_le_norm_sub_of_finset), 449–463 (of_isCompact_closedBall₀, of_isCompact_closedBall)"
    checked: original
    note: "riesz_lemma 는 (1)을 단위벡터로 정규화하지 않은 꼴이다. exists_norm_le_le_norm_sub_of_finset 은 무한차원일 때 유한 개의 점이 생성하는 부분공간에 이 보조정리를 써서 그 점들 모두에서 떨어진 벡터를 얻는다. (3)의 (c) ⇒ (a)와 같은 생각이다. of_isCompact_closedBall 은 중심이 아무 점인 닫힌 공 하나가 콤팩트이면 유한차원이라는 것이고, 콤팩트에서 완전유계를 얻어 증명한다. (3)의 (d) ⇒ (a)에 들어 있다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "4절 Finite-Dimensional and Separable Hilbert Spaces, 4.0.2 (p.9)"
    checked: original
    note: "무한차원 내적공간의 닫힌 단위 공이 완전유계가 아니라는 것을 정규직교인 벡터 n + 1 개로 증명한다. 내적공간의 경우의 (3)이다."
  - ref: trench-real-analysis
    loc: "8.2 Compact Sets in a Metric Space, 연습문제 8.2.4 (b), trench_real_analysis.tex:38650–38664"
    checked: original
    note: "ℓ_∞ 에서 한 번호의 값만 1 이고 나머지가 0 인 수열 전체의 집합이 유계이지만 완전유계가 아님을 보이라는 문제이다. 서로의 거리가 1 인 단위벡터의 열이고, 예시 '서로 거리가 $1$인 단위벡터의 열'이 연속함수의 공간에서 같은 생각을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$, 노름공간, 단위벡터, 닫힌 공 $C(x, r)$은 [[normed-space|노름공간]]의 것이고, 유한차원과 무한차원은 $\mathbb{K}$ 위에서 [[dimension-over-a-field|체 위의 차원]]의 뜻이다. 콤팩트 부분집합은 [[compact-space|콤팩트 공간]], 완전유계인 부분집합은 [[totally-bounded|완전유계]], 내부는 [[interior-and-closure|내부와 폐포]], $\operatorname{dist}(x, M)$은 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다. $X$는 $\mathbb{K}$ 위의 노름공간이다.

1. (거의 수직인 단위벡터) $M$이 $X$의 닫힌 부분공간이고 $M \ne X$이며 $0 < \alpha < 1$이면,
   $$
   \alpha \le \operatorname{dist}(z, M) \le 1
   $$
   인 단위벡터 $z \in X$가 있다. 이것을 **리스 보조정리**(Riesz's lemma)라 한다.
2. (유한차원 부분공간) $M$이 $X$의 유한차원 부분공간이고 $M \ne X$이면 $\operatorname{dist}(z, M) = 1$인 단위벡터 $z \in X$가 있다.
3. (단위 공과 차원) 다음은 서로 같은 말이다.
   - (a) $X$는 유한차원이다.
   - (b) 닫힌 단위 공 $C(0_X, 1)$은 콤팩트이다.
   - (c) $C(0_X, 1)$은 완전유계이다.
   - (d) 어떤 $x \in X$와 실수 $r > 0$에 대하여 $C(x, r)$은 완전유계이다.
   - (e) $X$의 유계인 부분집합은 모두 완전유계이다.
4. (무한차원의 콤팩트 집합) $X$가 무한차원이면 $X$의 완전유계인 부분집합의 내부는 공집합이다. 특히 콤팩트 부분집합의 내부는 공집합이다.
:::

:::english
The field $\mathbb{K}$, normed spaces, unit vectors and the closed ball $C(x, r)$ are as in the entry on normed spaces, and finite-dimensional and infinite-dimensional are over $\mathbb{K}$ in the sense of the entry on dimension over a field. Compact subsets are as in the entry on compact spaces, totally bounded subsets are as in the entry on total boundedness, interiors are as in the entry on interior and closure, and $\operatorname{dist}(x, M)$ is as in the entry on the distance between a point and a set. $X$ is a normed space over $\mathbb{K}$.

1. (An almost perpendicular unit vector) If $M$ is a closed subspace of $X$ with $M \ne X$ and $0 < \alpha < 1$, then there is a unit vector $z \in X$ with
   $$
   \alpha \le \operatorname{dist}(z, M) \le 1.
   $$
   This is called **Riesz's lemma**.
2. (Finite-dimensional subspaces) If $M$ is a finite-dimensional subspace of $X$ with $M \ne X$, then there is a unit vector $z \in X$ with $\operatorname{dist}(z, M) = 1$.
3. (The unit ball and dimension) The following are equivalent.
   - (a) $X$ is finite-dimensional.
   - (b) The closed unit ball $C(0_X, 1)$ is compact.
   - (c) $C(0_X, 1)$ is totally bounded.
   - (d) $C(x, r)$ is totally bounded for some $x \in X$ and some real number $r > 0$.
   - (e) Every bounded subset of $X$ is totally bounded.
4. (Compact sets in infinite dimension) If $X$ is infinite-dimensional, then the interior of every totally bounded subset of $X$ is empty. In particular, the interior of every compact subset is empty.
:::

## 직관

유클리드 공간에서는 평면 밖에 있는 방향 하나를 잡아 평면에 수직으로 세울 수 있습니다. 그 단위벡터는 평면에서 거리 $1$만큼 떨어져 있습니다. 일반 노름공간에는 각도가 없어서 "수직"이라는 말을 쓸 수 없지만, 부분공간에서 거리가 거의 $1$인 단위벡터는 언제나 있습니다. 부분공간 밖의 점 하나에서 가장 가까운 점에 거의 가까운 점을 빼고, 길이를 $1$로 맞추면 됩니다.

이것이 왜 콤팩트성과 관계될까요? 무한차원에서는 유한 개의 벡터가 만드는 부분공간이 전체가 될 수 없으므로, 언제나 그 부분공간에서 멀리 떨어진 새 방향이 남아 있습니다. 그래서 반지름이 $1/2$인 공 유한 개로 단위 공을 덮으려 해도 빠져나가는 단위벡터가 있습니다. 유계인 닫힌집합이면 콤팩트라는 유한차원의 습관을 무한차원에 가져올 수 없는 까닭입니다.

## 증명

:::idea
(3)에서 할 일이 있는 곳은 (c)에서 (a)로 가는 단계이다. 단위 공을 덮는 공들의 중심이 생성하는 부분공간이 전체가 아니라면, (1)이 주는 단위벡터는 어느 공에도 들 수 없다. 벡터를 하나만 잡으면 된다.
:::

:::proof
**준비.** $x_0 \in X$, $m_0 \in M$이고 $\rho = \lVert x_0 - m_0 \rVert_X > 0$이면 $z = \rho^{-1}(x_0 - m_0)$은 단위벡터이고
$$
\operatorname{dist}(z, M) \ge \rho^{-1} \operatorname{dist}(x_0, M)
$$
이다. 모든 $m \in M$에서 $m_0 + \rho m \in M$이므로 $\lVert z - m \rVert_X = \rho^{-1} \lVert x_0 - (m_0 + \rho m) \rVert_X \ge \rho^{-1} \operatorname{dist}(x_0, M)$이기 때문이다. 또 $0_X \in M$이므로 $\operatorname{dist}(z, M) \le \lVert z \rVert_X = 1$이다.

**(1).** $x_0 \in X$를 $M$에 들지 않는 점이라 하자. $M$이 닫힌집합이므로 점과 집합 사이의 거리의 (5)에 의해 $d = \operatorname{dist}(x_0, M) > 0$이고, $\alpha < 1$이므로 $d < \alpha^{-1} d$이다. 같은 항목의 (2)에 의해 $\lVert x_0 - m_0 \rVert_X < \alpha^{-1} d$인 $m_0 \in M$이 있다. $\rho = \lVert x_0 - m_0 \rVert_X \ge d > 0$이므로 준비의 $z$를 쓰면 $\operatorname{dist}(z, M) \ge \rho^{-1} d > \alpha$이다.

**(2).** [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (3)에 의해 $M$은 닫힌집합이다. $x_0 \notin M$이면 같은 항목의 (6)에 의해 $\lVert x_0 - m_0 \rVert_X = \operatorname{dist}(x_0, M) > 0$인 $m_0 \in M$이 있다. 준비에서 $\rho = \operatorname{dist}(x_0, M)$이므로 $1 \le \operatorname{dist}(z, M) \le 1$이다.

**(3).** (a) ⇒ (e). $S$의 모든 원소의 노름이 $R$ 이하이고 $R > 0$이라 하자. $C(0_X, R)$은 유계인 닫힌집합이므로 유한차원 공간의 노름의 (5)에 의해 콤팩트이고, 완전유계의 (4)와 (2)에 의해 그 부분집합 $S$는 완전유계이다. (a) ⇒ (b)는 유한차원 공간의 노름의 (5), (b) ⇒ (c)는 완전유계의 (4)이고, (e) ⇒ (c)와 (c) ⇒ (d)는 분명하다.

(d) ⇒ (c). $\varepsilon > 0$이라 하자. $X$의 유한 부분집합 $F$가 있어 $C(x, r)$이 $y \in F$인 $B(y, r\varepsilon)$들의 합집합에 포함된다. $u \in C(0_X, 1)$이면 $x + ru \in C(x, r)$이므로 $\lVert x + ru - y \rVert_X < r\varepsilon$인 $y \in F$가 있고, $\lVert u - r^{-1}(y - x) \rVert_X < \varepsilon$이다. 따라서 $C(0_X, 1)$은 $r^{-1}(y - x)$ 꼴의 유한 개의 점을 중심으로 하는 반지름 $\varepsilon$인 공들로 덮인다.

(c) ⇒ (a). $X$의 유한 부분집합 $F$가 있어 $C(0_X, 1)$이 $y \in F$인 $B(y, 1/2)$들의 합집합에 포함된다. $0_X$가 어느 공에 들므로 $F \ne \emptyset$이다. $F$의 원소를 늘어놓은 열이 생성하는 부분공간을 $M$이라 하면 $M$은 유한차원이고 $F \subseteq M$이며, 유한차원 공간의 노름의 (3)에 의해 닫힌집합이다. $M \ne X$라 하면 (1)에 의해 $\operatorname{dist}(z, M) \ge 1/2$인 단위벡터 $z$가 있다. 그런데 $z \in C(0_X, 1)$이므로 $\lVert z - y \rVert_X < 1/2$인 $y \in F$가 있고, $y \in M$이므로 $\operatorname{dist}(z, M) < 1/2$이 되어 모순이다. 따라서 $X = M$이고 $X$는 유한차원이다.

**(4).** $S$가 완전유계이고 내부가 공집합이 아니라 하자. 그러면 $B(x, 2r) \subseteq S$인 $x \in X$와 $r > 0$이 있다. $C(x, r) \subseteq B(x, 2r) \subseteq S$이므로 완전유계의 (2)에 의해 $C(x, r)$은 완전유계이고, (3)에 의해 $X$는 유한차원이다. 콤팩트 부분집합은 완전유계의 (4)에 의해 완전유계이다.
:::

## 예시와 반례

:::example[서로 거리가 $1$인 단위벡터의 열]
$X = C([0, 1], \mathbb{R})$에 [[space-of-bounded-functions-is-banach|고른 노름]]을 줍시다. 자연수 $n$마다 $[1/(n+1), 1/n]$의 가운데 점에서 값이 $1$이고 이 구간의 양 끝과 바깥에서 값이 $0$이며 그 사이에서 일차식인 함수를 $f_n$이라 합시다. $m \ne n$이면 $f_n$이 $1$인 점에서 $f_m$은 $0$이고 두 함수의 값은 모두 $0$과 $1$ 사이이므로 $\lVert f_m - f_n \rVert_\infty = 1$입니다.

반지름이 $1/2$인 공 하나에는 $f_n$ 가운데 많아야 하나가 듭니다. 둘이 들면 그 거리가 $1$보다 작아야 하기 때문입니다. 따라서 이런 공 유한 개로는 단위 공을 덮을 수 없습니다. 이 공간에서는 단위 공이 완전유계가 아니라는 것을 이렇게 눈으로 볼 수 있습니다.
:::

:::counterexample[(1)에서 $\alpha = 1$로 할 수 없는 부분공간]
$X = \{f \in C([0, 1], \mathbb{R}) : f(0) = 0\}$에 고른 노름을 주고 $M = \{f \in X : \int_0^1 f = 0\}$이라 합시다. $f$를 적분으로 보내는 사상은 유계 작용소이므로 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (5)에 의해 $M$은 $X$의 닫힌 부분공간입니다.

$z \in X$가 단위벡터라 합시다. $z(0) = 0$이고 $z$가 연속이므로 $0$ 근처의 어떤 구간에서 $|z| \le 1/2$이고, 따라서 $q = \bigl|\int_0^1 z\bigr| < 1$입니다. 한편 $0 < \delta < 1$에 대하여 $g_\delta(t) = \min\{t/\delta, 1\}$은 노름이 $1$이고 적분이 $1 - \delta/2$입니다. $z$에서 $g_\delta$의 알맞은 배수를 빼면 적분이 $0$이 되고, 그 배수의 절댓값은 $q/(1 - \delta/2)$입니다. 곧
$$
\operatorname{dist}(z, M) \le \frac{q}{1 - \delta/2}
$$
입니다. $\delta$를 충분히 작게 잡으면 오른쪽이 $1$보다 작습니다. 그래서 $M$에서 거리가 $1$인 단위벡터는 하나도 없습니다. $M$은 유한차원이 아니므로 (2)와 어긋나지 않습니다.
:::

## 확인 질문

:::check[(3)은 $X = \{0_X\}$에서도 성립하는가?]
그렇습니다. 영공간은 $0$차원이고 닫힌 단위 공은 한 점이라 콤팩트입니다. (1)과 (2)는 영공간에서는 할 말이 없습니다. $M \ne X$인 부분공간 $M$이 없기 때문입니다.
:::

:::check[$X$가 무한차원일 때 $X$의 콤팩트 부분집합은 유한집합뿐인가?]
그렇지 않습니다. 예를 들어 $v \ne 0_X$이면 $\{tv : t \in [0, 1]\}$은 닫힌구간의 연속인 상이므로 콤팩트이고 원소가 무한히 많습니다. (4)가 말하는 것은 콤팩트 집합이 열린 공을 포함할 만큼 두꺼울 수 없다는 것입니다.
:::
