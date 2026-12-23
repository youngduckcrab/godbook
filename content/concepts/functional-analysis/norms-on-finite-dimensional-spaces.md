---
title: 유한차원 공간의 노름
title_en: Norms on Finite-Dimensional Spaces
aliases: [유한차원 노름공간, 유한차원에서는 모든 노름이 동치이다, 유한차원 부분공간은 닫혀 있다, finite-dimensional normed space, equivalence of norms in finite dimension]
kind: theorem
field: functional-analysis
msc: ["46B20", "46B50", "15A60"]
level: undergrad
summary: 유한차원 벡터공간의 두 노름은 언제나 동치이다. 유한차원 노름공간은 바나흐 공간이고 어떤 노름공간 안에 있어도 닫혀 있으며, 거기서 나가는 선형사상은 모두 유계이다. 닫힌 유계집합은 콤팩트이고, 유한차원 부분공간에는 주어진 벡터에서 가장 가까운 점이 있다.
requires: [normed-space, banach-space, bounded-linear-operator, space-of-bounded-operators, operators-bounded-below, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, basis-extension-over-a-field, dimension-over-a-field, distance-to-a-set, mathematical-induction, compact-space, compact-metric-closed-and-bounded, closed-subset-of-compact, continuous-image-of-compact, product-of-compact-spaces, max-metric-and-product-topology, extreme-value-theorem-for-compact-spaces, closed-interval-is-compact, compact-subsets-of-complex-plane, continuous-map, continuity-in-metric-spaces, lipschitz-map, finite-set, order-properties-of-reals, space-of-bounded-functions-is-banach]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.2 Analysis with vector spaces, Proposition 8.2.4 (p.22–23), Exercise 8.2.12 (p.32), Exercise 8.2.13 (p.33)"
    checked: original
    note: "Proposition 8.2.4 는 유한차원 노름공간에서 나가는 선형사상의 작용소 노름이 유한하다는 것이고 (4)의 첫 부분이다. 본문의 증명은 정의역이 유클리드 공간인 경우이고 나머지는 Exercise 8.2.12 d)로 돌린다. Exercise 8.2.12 와 8.2.13 은 실수 스칼라에서 (1)의 두 부등식(유클리드 노름과 견준 꼴)과 (2)를 말한다. Exercise 8.2.12 는 계수를 일차결합의 노름으로 보내는 함수가 연속임을 먼저 묻고, 유클리드 단위구 위에서 두 상수를 찾게 한다. 이 항목은 기저의 길이에 대한 귀납과 '바나흐 부분공간은 닫혀 있다'로 얻어 실수와 복소수를 함께 다루고, 콤팩트성은 그 뒤 (5)에서 증명한다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/Normed/Module/FiniteDimension.lean:19–47 (주요 결과의 목록), 214–229 (exists_antilipschitzWith, injective_iff_antilipschitz), 531–534 (proper)"
    checked: original
    note: "완비인 체 위의 유한차원 노름공간에서 노름이 모두 동치이고 선형사상이 모두 연속이며 유한차원 부분공간이 완비이고 닫혀 있다는 것을 적는다. (2), (3), (4)이다. 214–229 줄은 유한차원 공간에서 나가는 선형사상이 단사인 것과 아래에서 어림되는 것이 같다는 것이고, proper 는 닫힌 공이 콤팩트라는 뜻으로 (5)에 해당한다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "2절 Hilbert Spaces, 2.0.1 (p.5); 4절 4.0.1 (iv), (v) (p.8)"
    checked: original
    note: "유한차원 노름공간의 유계인 닫힌집합이 콤팩트라는 것을 선택 없이 증명할 수 있다고 적고 증명은 생략한다. (5)이다. 4.0.1 (iv), (v)는 유한차원 내적공간이 σ-complete 이고 닫힌 단위 공이 콤팩트라고 적는다. (3)과 (5)의 내적공간의 경우이다."
  - ref: trench-real-analysis
    loc: "8.1 Introduction to Metric Spaces, Definition 8.1.20, Theorem 8.1.21, trench_real_analysis.tex:37450–37482; Theorem 8.1.22 와 증명, tex:37483–37547"
    checked: original
    note: "ℝⁿ 위의 두 노름이 정하는 거리가 늘 동치라는 것((2)의 𝕂 = ℝ 인 경우)을, 유클리드 노름의 단위구 위에서 다른 노름이 양의 최솟값과 최댓값을 갖는다는 것으로 증명한다. 두 상수를 콤팩트성으로 얻는 길이며 (1)의 증명과 다르다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$, 노름공간, 부분공간의 노름과 동치인 노름은 [[normed-space|노름공간]]의 것이고, 바나흐 공간은 [[banach-space|바나흐 공간]], 유계 작용소와 $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 아래에서 어림된다는 것은 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]]의 것이다. 일차독립과 생성은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 유한차원은 [[dimension-over-a-field|체 위의 차원]]의 것이고 스칼라의 체는 $\mathbb{K}$이다. 유한차원에는 영공간도 들어간다. 콤팩트 부분집합은 [[compact-space|콤팩트 공간]], $\operatorname{dist}(x, M)$은 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다. 아래에서 $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이다.

1. (좌표와 노름의 비교) $n \ge 0$이 정수이고 $b_1, \dots, b_n$이 $X$의 일차독립인 열이면, 양의 실수 $c$, $C$가 있어 $\mathbb{K}$의 모든 원소 $\alpha_1, \dots, \alpha_n$에서 다음이 성립한다.
   $$
   \begin{aligned}
   c \sum_{k=1}^{n} |\alpha_k| &\le \Bigl\lVert \sum_{k=1}^{n} \alpha_k b_k \Bigr\rVert_X \\
   &\le C \sum_{k=1}^{n} |\alpha_k|
   \end{aligned}
   $$
2. (노름은 모두 동치이다) $V$가 $\mathbb{K}$ 위의 유한차원 벡터공간이면 $V$ 위의 임의의 두 노름은 동치이다.
3. (완비와 닫힘) $X$가 유한차원이면 $X$는 바나흐 공간이다. $M$이 $X$의 유한차원 부분공간이면, $X$의 차원과 관계없이 $M$은 $X$의 닫힌집합이다.
4. (선형사상) $X$가 유한차원이면 $X$에서 $Y$로의 모든 선형사상은 유계 작용소이다. 곧 $\mathscr{L}(X, Y) = L(X, Y)$이다. $X$가 유한차원이고 선형사상 $T : X \to Y$가 단사이면 $T$는 아래에서 어림된다.
5. (콤팩트 집합) $X$가 유한차원이면, $X$의 부분집합이 콤팩트인 것은 정확히 유계인 닫힌집합일 때이다.
6. (가장 가까운 점) $M$이 $X$의 유한차원 부분공간이고 $x \in X$이면 $\lVert x - m \rVert_X = \operatorname{dist}(x, M)$인 $m \in M$이 있다.
:::

:::english
The field $\mathbb{K}$, normed spaces, the norm on a subspace and equivalent norms are as in the entry on normed spaces, Banach spaces are as in the entry on Banach spaces, bounded operators and $\mathscr{L}(X, Y)$ are as in the entry on the space of bounded operators, and being bounded below is as in the entry on operators bounded below and closed range. Linear independence and spans are as in the entry on span and linear independence over a field, finite-dimensionality is as in the entry on dimension over a field, and the field of scalars is $\mathbb{K}$. Finite-dimensional spaces include the zero space. Compact subsets are as in the entry on compact spaces, and $\operatorname{dist}(x, M)$ is as in the entry on the distance between a point and a set. Below, $X$ and $Y$ are normed spaces over $\mathbb{K}$.

1. (Comparing coordinates and norm) If $n \ge 0$ is an integer and $b_1, \dots, b_n$ is a linearly independent list in $X$, then there are positive real numbers $c$, $C$ such that the following holds for all elements $\alpha_1, \dots, \alpha_n$ of $\mathbb{K}$.
   $$
   \begin{aligned}
   c \sum_{k=1}^{n} |\alpha_k| &\le \Bigl\lVert \sum_{k=1}^{n} \alpha_k b_k \Bigr\rVert_X \\
   &\le C \sum_{k=1}^{n} |\alpha_k|
   \end{aligned}
   $$
2. (All norms are equivalent) If $V$ is a finite-dimensional vector space over $\mathbb{K}$, then any two norms on $V$ are equivalent.
3. (Completeness and closedness) If $X$ is finite-dimensional, then $X$ is a Banach space. If $M$ is a finite-dimensional subspace of $X$, then $M$ is a closed set of $X$, whatever the dimension of $X$.
4. (Linear maps) If $X$ is finite-dimensional, then every linear map from $X$ to $Y$ is a bounded operator. That is, $\mathscr{L}(X, Y) = L(X, Y)$. If $X$ is finite-dimensional and a linear map $T : X \to Y$ is injective, then $T$ is bounded below.
5. (Compact sets) If $X$ is finite-dimensional, then a subset of $X$ is compact exactly when it is a bounded closed set.
6. (Nearest points) If $M$ is a finite-dimensional subspace of $X$ and $x \in X$, then there is $m \in M$ with $\lVert x - m \rVert_X = \operatorname{dist}(x, M)$.
:::

## 직관

평면에서 벡터의 크기를 재는 방법은 여럿입니다. 피타고라스의 길이로 잴 수도 있고 좌표의 절댓값을 더할 수도 있습니다. 값은 달라도 한쪽으로 작은 벡터는 다른 쪽으로도 작습니다. 유한차원에서는 어떤 노름을 골라도 사정이 같다는 것이 (2)입니다. 그래서 수렴, 닫힌집합, 연속을 말할 때 어느 노름인지 밝히지 않아도 됩니다.

어려운 쪽은 (1)의 아래쪽 부등식입니다. 좌표가 큰데 벡터는 작은 일이 생기지 않는다는 말입니다. 두 기저 벡터가 거의 나란하면 큰 좌표들이 서로 지워질 수 있으므로 $c$는 매우 작을 수 있습니다. 그래도 $0$은 아닙니다. 마지막 기저 벡터 $b_n$이 나머지가 만드는 부분공간에서 양의 거리만큼 떨어져 있기 때문이고, 그 거리가 양수라는 데에 그 부분공간이 닫혀 있다는 것을 씁니다. 차원이 하나 낮은 공간이 바나흐 공간임을 알면 닫혀 있다는 것이 나오므로 차원을 하나씩 올리며 증명합니다.

무한차원에서는 이런 성질을 그대로 기대할 수 없습니다. 다음 항목에서 (5)가 유한차원에서만 성립한다는 것을 봅니다.

## 증명

:::idea
(1)을 "그 열이 생성하는 부분공간은 바나흐 공간이다"와 함께 $n$에 대한 귀납법으로 보인다. (5)도 차원에 대한 귀납법으로, 좌표 하나를 떼어 낸 곱공간의 콤팩트성에서 얻는다.
:::

:::proof
**(1).** 정수 $n \ge 0$에 대한 [[mathematical-induction|수학적 귀납법]]으로, 모든 노름공간 $X$와 일차독립인 열 $b_1, \dots, b_n$에 대하여 (1)이 성립하고 $\operatorname{span}(b_1, \dots, b_n)$이 바나흐 공간임을 보인다. $n = 0$이면 합이 모두 $0$이므로 $c = C = 1$이면 되고, 생성은 영공간이므로 바나흐 공간의 (4)에 의해 바나흐 공간이다.

$n \ge 1$이고 $n - 1$에서 성립한다고 하자. $M = \operatorname{span}(b_1, \dots, b_{n-1})$은 귀납 가정에 의해 바나흐 공간이고, 바나흐 공간의 (3)의 (ii)에 의해 $X$의 닫힌집합이다. 열이 일차독립이므로 $b_n \notin M$이고, 점과 집합 사이의 거리의 (5)에 의해 $d = \operatorname{dist}(b_n, M) > 0$이다. $c'$을 귀납 가정이 $b_1, \dots, b_{n-1}$에 주는 아래쪽 상수라 하자.

$m = \sum_{k=1}^{n-1} \alpha_k b_k$, $x = m + \alpha_n b_n$이라 하자. $\alpha_n \ne 0$이면 $-\alpha_n^{-1} m \in M$이므로
$$
\begin{aligned}
\lVert x \rVert_X &= |\alpha_n| \lVert b_n - (-\alpha_n^{-1} m) \rVert_X \\
&\ge |\alpha_n|\, d
\end{aligned}
$$
이고, $\alpha_n = 0$이면 이 부등식은 분명하다. 따라서 $|\alpha_n| \le d^{-1} \lVert x \rVert_X$이고
$$
\begin{aligned}
\lVert m \rVert_X &\le \lVert x \rVert_X + |\alpha_n| \lVert b_n \rVert_X \\
&\le (1 + d^{-1} \lVert b_n \rVert_X) \lVert x \rVert_X
\end{aligned}
$$
이다. $c' \sum_{k=1}^{n-1} |\alpha_k| \le \lVert m \rVert_X$이므로 $a = (1 + d^{-1} \lVert b_n \rVert_X)/c' + d^{-1}$로 두면 $\sum_{k=1}^{n} |\alpha_k| \le a \lVert x \rVert_X$이다. $c = a^{-1}$로 둔다. 위쪽 부등식은 삼각부등식에 의해 $C = 1 + \sum_{k=1}^{n} \lVert b_k \rVert_X$로 성립한다.

$\mathbb{K}^n$에 표준내적의 노름 $\lVert \cdot \rVert$를 주고 $T(\alpha_1, \dots, \alpha_n) = \sum_{k=1}^{n} \alpha_k b_k$로 둔다. $T$는 $\mathbb{K}^n$에서 $\operatorname{span}(b_1, \dots, b_n)$으로의 전단사인 선형사상이다. $|\alpha_k| \le \lVert \alpha \rVert \le \sum_{j=1}^{n} |\alpha_j|$이므로
$$
c \lVert \alpha \rVert \le \lVert T\alpha \rVert_X \le nC \lVert \alpha \rVert
$$
이다. 바나흐 공간의 (4)와 (6)에 의해 $\operatorname{span}(b_1, \dots, b_n)$은 바나흐 공간이다.

**(2).** 체 위의 차원의 (4)에 의해 $V$의 기저 $b_1, \dots, b_n$이 있다. 두 노름 $\lVert \cdot \rVert_a$, $\lVert \cdot \rVert_b$에 (1)을 써서 얻은 상수를 $c_a, C_a, c_b, C_b$라 하면, 모든 $x = \sum_{k=1}^{n} \alpha_k b_k$에서
$$
\begin{aligned}
\lVert x \rVert_a &\le C_a \sum_{k=1}^{n} |\alpha_k| \le C_a c_b^{-1} \lVert x \rVert_b, \\
\lVert x \rVert_b &\le C_b c_a^{-1} \lVert x \rVert_a
\end{aligned}
$$
이다.

**(3).** 유한차원 공간은 기저가 생성하므로 (1)의 증명에 의해 바나흐 공간이다. 이것을 $M$에 쓰면 바나흐 공간의 (3)의 (ii)에 의해 $M$은 닫힌집합이다.

**(4).** $b_1, \dots, b_n$이 $X$의 기저이고 $c$, $C$가 (1)의 상수라 하자. $A = \sum_{k=1}^{n} \lVert Tb_k \rVert_Y$이면 $x = \sum_{k=1}^{n} \alpha_k b_k$에서 $\lVert Tx \rVert_Y \le A \sum_{k=1}^{n} |\alpha_k| \le A c^{-1} \lVert x \rVert_X$이다. $T$가 단사이면 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (3)에 의해 $Tb_1, \dots, Tb_n$은 일차독립이다. 이 열에 (1)을 쓰면 양수 $c''$이 있어 $\lVert Tx \rVert_Y \ge c'' \sum_{k=1}^{n} |\alpha_k| \ge c'' C^{-1} \lVert x \rVert_X$이다.

**(5).** 콤팩트 집합이 유계인 닫힌집합이라는 것은 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)이다. 거꾸로를 $X$의 차원 $n$에 대한 귀납법으로 보인다. $n = 0$이면 $X$의 부분집합은 $\emptyset$과 $\{0_X\}$뿐이고 유한집합이므로 콤팩트이다. $n \ge 1$이고 $b_1, \dots, b_n$이 $X$의 기저이며 $K$가 $X$의 유계인 닫힌집합이라 하자. $K$의 모든 원소의 노름이 $R \ge 0$ 이하라 하고, $c$, $C$를 (1)의 상수, $M = \operatorname{span}(b_1, \dots, b_{n-1})$이라 하자. $R' = c^{-1} R (1 + C)$로 두고
$$
\begin{aligned}
K_1 &= \{m \in M : \lVert m \rVert_X \le R'\}, \\
K_2 &= \{\alpha \in \mathbb{K} : |\alpha| \le R'\}
\end{aligned}
$$
이라 하자. $K_1$은 $n - 1$차원 노름공간 $M$의 유계인 닫힌집합이므로 귀납 가정에 의해 콤팩트이다. $K_2$는 $\mathbb{K} = \mathbb{R}$이면 [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (2), $\mathbb{K} = \mathbb{C}$이면 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)에 의해 콤팩트이다. [[product-of-compact-spaces|튜브 보조정리와 두 콤팩트 공간의 곱]]의 (4)에 의해 $K_1 \times K_2$는 $M \times \mathbb{K}$의 곱위상에서 콤팩트이다. 노름공간의 (3)의 (i)에 의해 $(m, \alpha)$를 $m + \alpha b_n$으로 보내는 사상은 최대 거리로 립시츠이고, [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)에 의해 연속이다. 그 상 $K'$은 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 콤팩트이다.

$x = \sum_{k=1}^{n} \alpha_k b_k \in K$이면 (1)에 의해 $\sum_{k=1}^{n} |\alpha_k| \le c^{-1} R \le R'$이고, $m = \sum_{k=1}^{n-1} \alpha_k b_k$의 노름은 $C c^{-1} R \le R'$ 이하이다. 따라서 $x = m + \alpha_n b_n \in K'$이다. 곧 $K$는 콤팩트 집합 $K'$에 포함되는 닫힌집합이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트이다.

**(6).** $d = \operatorname{dist}(x, M)$이라 하고 $K = \{m \in M : \lVert x - m \rVert_X \le d + 1\}$이라 하자. 점과 집합 사이의 거리의 (2)에 의해 $K$는 공집합이 아니다. $K$의 원소의 노름은 $\lVert x \rVert_X + d + 1$ 이하이고, $K$는 $M$과 닫힌 공 $C(x, d + 1)$의 교집합이므로 $M$의 닫힌집합이다. (5)에 의해 $K$는 콤팩트이다. $m$을 $\lVert x - m \rVert_X$로 보내는 함수는 연속이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 $K$의 어떤 점 $m_0$에서 최솟값을 갖는다. $m \in M$이 $K$에 들지 않으면 $\lVert x - m \rVert_X > d + 1 \ge \lVert x - m_0 \rVert_X$이다. 따라서 모든 $m \in M$에서 $\lVert x - m_0 \rVert_X \le \lVert x - m \rVert_X$이고 $\lVert x - m_0 \rVert_X \le d$이다. 거꾸로의 부등식은 같은 항목의 (1)이다.
:::

## 예시와 반례

:::example[거의 나란한 두 벡터]
유클리드 노름을 준 $\mathbb{R}^2$에서 $b_1 = (1, 0)$, $b_2 = (1, 1/100)$은 일차독립입니다. 그런데 $b_2 - b_1 = (0, 1/100)$의 노름은 $1/100$이고 계수의 절댓값의 합은 $2$입니다. 그래서 (1)의 $c$는 $1/200$보다 클 수 없습니다. 상수는 있지만 기저에 따라 얼마든지 작아질 수 있습니다.
:::

:::counterexample[다항함수 전체의 공간에 준 두 노름]
$P$를 $[0, 1]$에서 다항식으로 주어지는 실함수 전체라 하면 [[space-of-bounded-functions-is-banach|고른 노름]] $\lVert \cdot \rVert_\infty$와, 다항식의 계수의 절댓값의 합 $\lVert \cdot \rVert_{\mathrm{co}}$가 모두 $P$ 위의 노름입니다. 이 반례에서만 $\lVert \cdot \rVert_{\mathrm{co}}$라는 기호를 씁니다. $f_n(t) = (1 - t)^n$이면 $\lVert f_n \rVert_\infty = 1$이지만 계수 가운데 $1$과 $-n$이 있으므로 $\lVert f_n \rVert_{\mathrm{co}} \ge n + 1$입니다. 따라서 모든 $f \in P$에서 $\lVert f \rVert_{\mathrm{co}} \le a \lVert f \rVert_\infty$인 실수 $a$는 없고 두 노름은 동치가 아닙니다. $P$는 유한차원이 아니므로 (2)와 어긋나지 않습니다.
:::

## 확인 질문

:::check[(6)의 가장 가까운 점은 하나뿐인가?]
그렇지 않을 수 있습니다. $\mathbb{R}^2$에 노름 $\lVert (s, t) \rVert_X = \max\{|s|, |t|\}$를 주고 $M = \{(s, 0) : s \in \mathbb{R}\}$, $x = (0, 1)$이라 합시다. $\lVert x - (s, 0) \rVert_X = \max\{|s|, 1\}$이므로 거리는 $1$이고, $|s| \le 1$인 모든 $(s, 0)$이 가장 가까운 점입니다.
:::

:::check[$X$가 유한차원이면 $X$의 부분공간은 모두 닫혀 있는가?]
그렇습니다. 유한차원 공간의 부분공간은 유한차원이므로([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)) (3)의 둘째 문장이 적용됩니다. $X$가 유한차원이 아니면 닫혀 있지 않은 부분공간이 있을 수 있습니다. 예를 들어 $C([0, 1], \mathbb{R})$ 안의 다항함수 전체는 조밀하면서 전체가 아니므로 닫혀 있지 않습니다.
:::
