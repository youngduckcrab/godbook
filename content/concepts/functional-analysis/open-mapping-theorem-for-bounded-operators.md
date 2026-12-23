---
title: 유계 작용소의 열린 사상 정리
title_en: Open Mapping Theorem for Bounded Operators
aliases: [바나흐 공간의 열린 사상 정리, 바나흐–샤우데르 정리, 역작용소의 유계성, 유계 역작용소 정리, open mapping theorem for Banach spaces, Banach–Schauder theorem, bounded inverse theorem, inverse mapping theorem for bounded operators]
kind: theorem
field: functional-analysis
msc: ["47A05", "46B20", "46B26", "03E25"]
level: undergrad
summary: 가분 바나흐 공간에서 바나흐 공간 위로 가는 전사인 유계 작용소는 열린집합을 열린집합으로 보낸다. 방정식의 말로는, 해를 오른쪽 변의 크기의 정해진 배수 안에서 잡을 수 있다는 뜻이다. 전단사인 유계 작용소의 역은 저절로 유계이고, 한 노름이 다른 노름을 누르면 두 노름은 동치이다.
requires: [normed-space, banach-space, bounded-linear-operator, space-of-bounded-operators, separable-normed-space, operators-bounded-below, absolutely-convergent-series-in-a-normed-space, baire-category-theorem, space-of-bounded-functions-is-banach, normed-space-examples, linear-maps-over-a-field, homeomorphism, open-ball, open-ball-is-open, open-set-in-metric-space, interior-and-closure, closure-in-a-metric-space, recursion-theorem, well-ordering-principle, archimedean-property, inverse-function, injective-surjective-bijective, fundamental-theorem-of-calculus-second-form]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.6 The Open Mapping Theorem and the Closed Graph Theorem, Exercise 3.15 (p.77), Theorem 3.15, Exercise 3.16, Theorem 3.16, Exercises 3.17–3.18 (p.78)"
    checked: original
    note: "Theorem 3.15 는 바나흐 공간 사이의 전사인 유계 작용소가 열린 사상이라는 정리이다((2)). 출처는 가분을 가정하지 않고, 근사하는 벡터 x_1, x_2, … 를 차례로 고른다. (2)의 증명은 정의역의 조밀한 수열에서 번호가 가장 작은 것을 쓴다. 출처의 증명에서 'provided' 뒤의 y 의 노름에 관한 조건에는 부등호가 빠져 있다. Exercise 3.15 는 열린 사상이라는 것과 공의 상이 공을 포함하는 것이 같고 그때 전사라는 것으로, (1)의 (a), (b)와 확인 질문 '열린 사상인 선형사상은 전사인가?'에 해당한다. Theorem 3.16 은 전단사인 유계 작용소의 역이 유계라는 것이다((3)). Exercise 3.17 은 두 노름의 비교이다. 출처는 X 가 큰 쪽의 노름으로 바나흐라는 것만 적는다. (4)는 두 노름 모두로 바나흐 공간이라고 가정한다. C([0, 1]) 의 고른 노름과 적분 노름에서는 큰 쪽만 바나흐이고 결론이 성립하지 않는다. Exercise 3.16 은 평면의 전단사 선형사상에서 노름이 1 이어도 공의 상에 드는 공이 얼마든지 작을 수 있다는 것이고, 확인 질문 '(1)의 (c)의 상수를 작용소 노름만으로 정할 수 있는가?'와 같은 내용이다. Exercise 3.18 은 같은 것을 평면의 두 노름으로 말한다."
  - ref: mathlib4-functional-analysis
    loc: "ContinuousLinearMap.exists_approx_preimage_norm_le, exists_preimage_norm_le, isOpenMap, isClosed_range_iff_antilipschitz_of_injective, Analysis/Normed/Operator/Banach.lean:90–157, 164–229, 231–252, 406–412"
    checked: original
    note: "근사 단계는 오차가 y 의 노름의 반 이하인 근사해가 y 의 노름의 정해진 배수 안에 있다는 것이고, 둘째 정리는 그것을 되풀이해 (1)의 (c)를 얻는다. (2)의 증명이 같은 순서를 따른다. 마지막 것은 단사인 유계 작용소의 상이 닫혀 있는 것과 아래에서 어림되는 것이 같다는 것으로 (5)의 (ii)이다. 형식 증명은 두 공간이 완비라고만 가정한다."
  - ref: karagila-zornian-functional-analysis
    loc: "2.4 On consequences of the Baire Category Theorem (p.11)"
    checked: original
    note: "출처는 이 정리가 가산 선택 공리만으로 증명된다는 것을 Adrian Fellhauer 의 결과로 적고, 가산 선택 공리가 의존 선택 공리보다 엄밀히 약하다고 적는다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "8.5.4 와 각주 7 (p.41)"
    checked: original
    note: "출처는 선택 공리 없는 집합론에서, 어떤 조건을 만족하는 집합 X 가 있으면 ℓ²(X) 위의 유계이고 전단사인 작용소 가운데 역이 유계가 아닌 것이 있어 열린 사상 정리와 역에 관한 정리가 성립하지 않는다고 적는다. 각주 7 은 열린 사상 정리가 'roughly equivalent to the countable Axiom of Choice' 라고 적는다. (2)와 (3)은 가분인 공간에서만 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라 $\mathbb{K}$, 노름공간, 동치인 노름은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 가분은 [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 것이다. 유계 작용소와 작용소 노름은 [[bounded-linear-operator|유계 작용소와 작용소 노름]], $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]], "아래에서 어림된다"는 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]]의 것이다. 열린 사상은 열린집합의 상이 언제나 열린집합인 함수이다([[homeomorphism|위상동형사상]]). 상 $\operatorname{Ran} T$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 아래에서 $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이다.

1. (열린 사상의 뜻) $T : X \to Y$가 선형사상이면 다음은 서로 같은 말이다. $X$, $Y$는 가분이거나 바나흐 공간이 아니어도 되고 $T$는 유계가 아니어도 된다.
   - (a) $T$는 열린 사상이다.
   - (b) $B(0_Y, \eta) \subseteq T(B(0_X, 1))$인 실수 $\eta > 0$이 있다.
   - (c) 실수 $c \ge 0$이 있어, 모든 $y \in Y$에 대하여 $Tx = y$이고 $\lVert x \rVert_X \le c\, \lVert y \rVert_Y$인 $x \in X$가 있다.
2. (**열린 사상 정리**, open mapping theorem) $X$가 가분 바나흐 공간이고 $Y$가 바나흐 공간이며 $T \in \mathscr{L}(X, Y)$가 전사이면, $T$는 열린 사상이다. 따라서 (1)의 (b)와 (c)도 성립한다.
3. (역작용소) (2)에서 $T$가 전단사이면 $T^{-1} \in \mathscr{L}(Y, X)$이고, $T$는 아래에서 어림되며 위상동형사상이다.
4. (두 노름의 비교) $\lVert \cdot \rVert_a$, $\lVert \cdot \rVert_b$가 $\mathbb{K}$ 위의 벡터공간 $V$ 위의 두 노름이고, $V$가 $\lVert \cdot \rVert_a$로 가분 바나흐 공간이며 $\lVert \cdot \rVert_b$로 바나흐 공간이라 하자. 실수 $c \ge 0$이 있어 모든 $x \in V$에서 $\lVert x \rVert_b \le c\, \lVert x \rVert_a$이면 두 노름은 동치이다.
5. (닫힌 상) $X$가 가분 바나흐 공간이고 $Y$가 바나흐 공간이며 $T \in \mathscr{L}(X, Y)$라 하자.
   - (i) $\operatorname{Ran} T$가 $Y$의 닫힌집합이면, 실수 $c \ge 0$이 있어 모든 $y \in \operatorname{Ran} T$에 대하여 $Tx = y$이고 $\lVert x \rVert_X \le c\, \lVert y \rVert_Y$인 $x \in X$가 있다.
   - (ii) $T$가 단사이면, $\operatorname{Ran} T$가 $Y$의 닫힌집합인 것은 정확히 $T$가 아래에서 어림될 때이다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces and equivalent norms are as in the entry on normed spaces, Banach spaces as in the entry on Banach spaces, and separability as in the entry on separable metric spaces. Bounded operators and the operator norm are as in the entry on bounded operators, $\mathscr{L}(X, Y)$ as in the entry on the space of bounded operators, and "bounded below" as in the entry on operators bounded below. An open map is a function for which the image of every open set is open (see the entry on homeomorphisms). The range $\operatorname{Ran} T$ is as in the entry on linear maps over a field. Below, $X$ and $Y$ are normed spaces over $\mathbb{K}$.

1. (What openness means) If $T : X \to Y$ is a linear map, then the following are equivalent. $X$ and $Y$ need not be separable or Banach spaces, and $T$ need not be bounded.
   - (a) $T$ is an open map.
   - (b) There is a real number $\eta > 0$ with $B(0_Y, \eta) \subseteq T(B(0_X, 1))$.
   - (c) There is a real number $c \ge 0$ such that for every $y \in Y$ there is an $x \in X$ with $Tx = y$ and $\lVert x \rVert_X \le c\, \lVert y \rVert_Y$.
2. (**Open mapping theorem**) If $X$ is a separable Banach space, $Y$ is a Banach space and $T \in \mathscr{L}(X, Y)$ is surjective, then $T$ is an open map. Hence (b) and (c) of (1) hold as well.
3. (Inverse operators) If $T$ in (2) is bijective, then $T^{-1} \in \mathscr{L}(Y, X)$, and $T$ is bounded below and is a homeomorphism.
4. (Comparing two norms) Let $\lVert \cdot \rVert_a$ and $\lVert \cdot \rVert_b$ be two norms on a vector space $V$ over $\mathbb{K}$ such that $V$ is a separable Banach space with $\lVert \cdot \rVert_a$ and a Banach space with $\lVert \cdot \rVert_b$. If there is a real number $c \ge 0$ with $\lVert x \rVert_b \le c\, \lVert x \rVert_a$ for every $x \in V$, then the two norms are equivalent.
5. (Closed range) Let $X$ be a separable Banach space, $Y$ a Banach space and $T \in \mathscr{L}(X, Y)$.
   - (i) If $\operatorname{Ran} T$ is a closed set of $Y$, then there is a real number $c \ge 0$ such that for every $y \in \operatorname{Ran} T$ there is an $x \in X$ with $Tx = y$ and $\lVert x \rVert_X \le c\, \lVert y \rVert_Y$.
   - (ii) If $T$ is injective, then $\operatorname{Ran} T$ is a closed set of $Y$ exactly when $T$ is bounded below.
:::

## 직관

"열린 사상 정리"라는 이름의 정리는 여럿입니다. 복소해석의 것은 정칙함수에 관한 것이고, 다변수 해석학의 것은 미분이 가역인 연속미분가능한 사상에 관한 것입니다. 이 항목의 것은 바나흐 공간 사이의 유계 작용소에 관한 것입니다. 결론은 모두 "열린집합의 상이 열린집합"이지만 가정과 증명이 다릅니다.

이 정리는 방정식 $Tx = y$의 말로 읽으면 뜻이 분명합니다. $T$가 전사라는 것은 모든 $y$에 대하여 해가 있다는 것뿐이고, 해가 얼마나 큰지는 말하지 않습니다. 정리는 해가 언제나 있기만 하면 크기가 $c\, \lVert y \rVert_Y$ 이하인 해도 있다고 말합니다. 해가 하나뿐이면 그 해가 $y$에 연속으로 의존한다는 뜻입니다.

증명은 두 걸음입니다. 첫 걸음에서는 $Y$의 완비성을 씁니다. $X$는 공 $B(0_X, n)$들의 합집합이므로 그 상들이 $Y$를 덮고, 베어 범주 정리에 의해 어느 상의 폐포가 공을 포함합니다. 이것만으로는 방정식을 오차를 조금 남기고 풀 수 있을 뿐입니다. 둘째 걸음에서는 $X$의 완비성을 씁니다. 남은 오차를 새 오른쪽 변으로 삼아 다시 풀고, 이것을 되풀이해 근사해들을 모두 더합니다. 오차가 매번 반으로 줄므로 급수는 수렴하고 그 합이 정확한 해입니다.

단계마다 근사해를 하나 골라야 합니다. $X$가 가분이므로 조밀한 수열의 항 가운데 조건에 맞는 가장 앞의 것을 쓰면 됩니다.

## 증명

:::idea
$T(B(0_X, n))$의 폐포들에 베어 범주 정리를 써서, 모든 $y$에 대하여 오차가 $\tfrac{1}{2} \lVert y \rVert_Y$보다 작은 근사해를 크기가 $\lVert y \rVert_Y$의 정해진 배수보다 작게 잡는다. 남은 오차에 같은 일을 되풀이하고 근사해를 모두 더한다.
:::

:::hint
폐포가 $y_0$을 중심으로 하는 공을 포함하면 $0_Y$을 중심으로 하는 공도 포함한다. $y_0 + y$와 $y_0 - y$의 차의 반이 $y$이다.
:::

:::proof
**(1).** (a)이면 $T(B(0_X, 1))$은 $T0_X = 0_Y$를 원소로 갖는 열린집합이므로 (b)이다.

(b)라 하고 $c = 2/\eta$라 하자. $y = 0_Y$이면 $x = 0_X$이다. $y \ne 0_Y$이면 $\beta = \eta\, (2 \lVert y \rVert_Y)^{-1}$에 대하여 $\lVert \beta y \rVert_Y = \eta / 2 < \eta$이므로 $Tx' = \beta y$이고 $\lVert x' \rVert_X < 1$인 $x'$이 있다. $x = \beta^{-1} x'$은 $Tx = y$이고 $\lVert x \rVert_X \le \beta^{-1} = c\, \lVert y \rVert_Y$이다. 따라서 (c)이다.

(c)라 하고 $U$를 $X$의 열린집합, $x_0 \in U$라 하자. $B(x_0, r) \subseteq U$인 $r > 0$이 있다. $\lVert y - Tx_0 \rVert_Y < r\, (c + 1)^{-1}$이면 $Tx = y - Tx_0$이고 $\lVert x \rVert_X \le c\, \lVert y - Tx_0 \rVert_Y < r$인 $x$가 있다. $x_0 + x \in U$이고 $T(x_0 + x) = y$이므로 $y \in T(U)$이다. 곧 $T(U)$는 $Tx_0$을 중심으로 하는 열린 공을 포함한다. 따라서 $T(U)$는 열린집합이고 (a)이다.

**(2).** $s$를 $X$에서 조밀한 수열이라 하자. $T$는 연속인 전사이므로 가분 거리공간과 가분 노름공간의 (3)의 (i)에 의해 $Y$는 가분이다. $Y$는 바나흐 공간이므로 완비이다.

*공의 상의 폐포.* 자연수 $n$에 대하여 $F_n = \overline{T(B(0_X, n))}$이라 하자. $y \in Y$이면 $Tx = y$인 $x$가 있고 $\lVert x \rVert_X < n$인 $n$이 있으므로 $\bigcup \{F_n : n \in \mathbb{N}\} = Y$이다. [[baire-category-theorem|베어 범주 정리]]의 (2)에 의해 $B(y_0, \eta) \subseteq F_n$인 자연수 $n$과 $y_0 \in Y$와 실수 $\eta > 0$이 있다.

$B(0_Y, \eta) \subseteq F_n$임을 보인다. $\lVert y \rVert_Y < \eta$이고 $\delta$가 양의 실수라 하자. $y_0 + y$와 $y_0 - y$는 $F_n$에 속하므로 $\lVert (y_0 + y) - Tx_1 \rVert_Y < \delta$, $\lVert (y_0 - y) - Tx_2 \rVert_Y < \delta$인 $x_1, x_2 \in B(0_X, n)$이 있다. $x = \tfrac{1}{2}(x_1 - x_2)$는 $B(0_X, n)$에 속하고, $y - Tx$는 두 벡터 $(y_0 + y) - Tx_1$과 $(y_0 - y) - Tx_2$의 차의 반이므로 $\lVert y - Tx \rVert_Y < \delta$이다. [[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)에 의해 $y \in F_n$이다.

*근사해.* $a = 2n/\eta$라 하자. $y \in Y$이고 $y \ne 0_Y$이면
$$
\begin{aligned}
\lVert s(k) \rVert_X &< a\, \lVert y \rVert_Y, \\
\lVert y - Ts(k) \rVert_Y &< \tfrac{1}{2} \lVert y \rVert_Y
\end{aligned}
$$
인 자연수 $k$가 있음을 보인다. $\beta = \eta\, (2 \lVert y \rVert_Y)^{-1}$이라 하면 $\beta y \in B(0_Y, \eta) \subseteq F_n$이므로 $\lVert \beta y - Tx' \rVert_Y < \eta / 8$인 $x' \in B(0_X, n)$이 있다. $x = \beta^{-1} x'$이라 하면 $\beta^{-1} = 2 \lVert y \rVert_Y / \eta$이므로 $\lVert x \rVert_X < a\, \lVert y \rVert_Y$이고 $\lVert y - Tx \rVert_Y < \tfrac{1}{4} \lVert y \rVert_Y$이다. $x$는 열린 공 $B(0_X, a \lVert y \rVert_Y)$에 속하므로, 가분 거리공간과 가분 노름공간의 (4)에 의해 $s(k)$도 이 공에 속하고
$$
\lVert x - s(k) \rVert_X < \frac{\lVert y \rVert_Y}{4 (\lVert T \rVert_{\mathrm{op}} + 1)}
$$
인 자연수 $k$가 있다. 유계 작용소와 작용소 노름의 (2)의 (i)에 의해 $\lVert Tx - Ts(k) \rVert_Y \le \tfrac{1}{4} \lVert y \rVert_Y$이므로 $\lVert y - Ts(k) \rVert_Y < \tfrac{1}{2} \lVert y \rVert_Y$이다.

함수 $h : Y \to X$를, $y \ne 0_Y$이면 위의 두 부등식을 만족하는 가장 작은 자연수 $k$에 대하여 $h(y) = s(k)$로, $h(0_Y) = 0_X$으로 정한다([[well-ordering-principle|정렬 원리]]). 모든 $y \in Y$에서 $\lVert h(y) \rVert_X \le a\, \lVert y \rVert_Y$이고 $\lVert y - Th(y) \rVert_Y \le \tfrac{1}{2} \lVert y \rVert_Y$이다.

*정확한 해.* $y \in Y$라 하자. $y_1 = y$, $y_{j+1} = y_j - Th(y_j)$로 $Y$의 수열 $(y_j)$를 재귀적으로 정한다([[recursion-theorem|재귀 정리]]). $\lVert y_j \rVert_Y \le 2^{-(j-1)} \lVert y \rVert_Y$이고, $x_j = h(y_j)$라 하면 $\lVert x_j \rVert_X \le a\, \lVert y \rVert_Y\, 2^{-(j-1)}$이다. [[absolutely-convergent-series-in-a-normed-space|노름공간의 절대수렴하는 급수]]의 (3)에 의해 $x_j$의 급수는 절대수렴하고 노름의 합은 $2a\, \lVert y \rVert_Y$ 이하이다. $X$는 완비이므로 그 항목의 (1), (2)에 의해 합 $x = \sum_{j=1}^{\infty} x_j$가 있고 $\lVert x \rVert_X \le 2a\, \lVert y \rVert_Y$이다. 한편
$$
\begin{aligned}
&T\Bigl(\sum_{j=1}^{N} x_j\Bigr) \\
&\quad = \sum_{j=1}^{N} (y_j - y_{j+1}) = y - y_{N+1}
\end{aligned}
$$
이고 이 벡터는 $N$이 커지면 $y$로 수렴한다. $T$는 연속이므로 왼쪽은 $Tx$로 수렴한다(유계 작용소와 작용소 노름의 (7)). 따라서 $Tx = y$이고, (1)의 (c)가 $c = 2a$로 성립한다. (1)에 의해 $T$는 열린 사상이다.

**(3).** 역함수 $T^{-1}$은 선형사상이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)). $y \in Y$일 때 (1)의 (c)의 $x$는 $T^{-1}y$뿐이므로 모든 $y$에서 $\lVert T^{-1}y \rVert_X \le c\, \lVert y \rVert_Y$이고 $T^{-1}$은 유계 작용소이다. 아래에서 어림되는 작용소와 닫힌 상의 (2)에 의해 $T$는 아래에서 어림된다. $T$와 $T^{-1}$이 연속이므로 $T$는 위상동형사상이다.

**(4).** $V$에 $\lVert \cdot \rVert_a$를 준 공간에서 $\lVert \cdot \rVert_b$를 준 공간으로 가는, $x$를 $x$로 보내는 사상은 전단사인 유계 작용소이다. (3)에 의해 역도 유계 작용소이므로 모든 $x$에서 $\lVert x \rVert_a \le c'\, \lVert x \rVert_b$인 실수 $c' \ge 0$이 있다. $c$와 $c'$을 $c + 1$과 $c' + 1$로 바꾸면 양수이고, 두 노름은 동치이다.

**(5).** (i) $Z = \operatorname{Ran} T$는 바나흐 공간 $Y$의 닫힌 부분공간이므로 바나흐 공간의 (3)의 (i)에 의해 바나흐 공간이다. $T$를 $X$에서 $Z$로의 사상으로 본 것은 전사인 유계 작용소이다(유계 작용소와 작용소 노름의 (6)). (2)와 (1)의 (c)를 쓴다.

(ii) $\operatorname{Ran} T$가 닫힌집합이고 $T$가 단사이면 (i)에서 $y = Tx$의 해는 $x$뿐이므로 모든 $x$에서 $\lVert x \rVert_X \le c\, \lVert Tx \rVert_Y$이다. 따라서 $T$는 상수 $(c + 1)^{-1}$로 아래에서 어림된다. 거꾸로는 아래에서 어림되는 작용소와 닫힌 상의 (3)이다.
:::

## 예시와 반례

:::example[적분 작용소의 상은 닫혀 있지 않다]
$X = C([0, 1], \mathbb{R})$에 [[space-of-bounded-functions-is-banach|고른 노름]]을 주고 $(Tf)(t) = \int_0^t f$로 둡시다. $\lVert Tf \rVert_\infty \le \lVert f \rVert_\infty$이므로 $T \in \mathscr{L}(X)$이고, $Tf$의 도함수가 $f$이므로([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)) $T$는 단사입니다. $f_n(t) = t^n$은 노름이 $1$이고 $Tf_n$은 노름이 $(n + 1)^{-1}$이므로 $T$는 아래에서 어림되지 않습니다. $X$는 가분 바나흐 공간이므로 (5)의 (ii)에 의해 $T$의 상은 닫힌집합이 아닙니다.

상의 원소는 $g(0) = 0$인 연속미분가능한 함수 $g$입니다. 그런 함수들의 고른 극한은 연속미분가능하지 않을 수 있다는 익숙한 사실을, 극한을 하나도 만들지 않고 얻었습니다.
:::

:::counterexample[도착하는 공간이 바나흐 공간이 아닌 경우]
$V = C([0, 1], \mathbb{K})$에 두 노름 $\lVert \cdot \rVert_\infty$와 $\lVert f \rVert_{L^1} = \int_0^1 |f(t)|\, dt$를 줍시다. $V$는 고른 노름으로 가분 바나흐 공간이고 $\lVert f \rVert_{L^1} \le \lVert f \rVert_\infty$입니다. 고른 노름을 준 $V$에서 $\lVert \cdot \rVert_{L^1}$을 준 $V$로 가는, $f$를 $f$로 보내는 사상은 전단사인 유계 작용소입니다.

그런데 $f_n(t) = t^n$은 $\lVert f_n \rVert_\infty = 1$이고 $\lVert f_n \rVert_{L^1} = (n + 1)^{-1}$이므로 역은 유계 작용소가 아닙니다. [[normed-space-examples|노름공간의 예]]의 (2)에 의해 $V$는 $\lVert \cdot \rVert_{L^1}$로 바나흐 공간이 아닙니다. (2), (3), (4)에서 $Y$가 바나흐 공간이라는 가정을 그냥 뺄 수는 없습니다.
:::

## 확인 질문

:::check[열린 사상인 선형사상은 전사인가?]
그렇습니다. (1)의 (c)가 모든 $y$에 대하여 해가 있다고 말합니다. 직접 보아도, 상은 $Y$의 부분공간이고 열린 공을 포함하므로 [[normed-space|노름공간]]의 (5)의 (iii)에 의해 $Y$ 전체입니다. 그래서 (2)에서 전사라는 가정은 없앨 수 없습니다.
:::

:::check[(1)의 (c)의 상수를 작용소 노름만으로 정할 수 있는가?]
없습니다. $0 < q \le 1$일 때 $\mathbb{R}^2$에서 $T(x_1, x_2) = (x_1, q x_2)$로 둡시다. 표준내적의 노름으로 $\lVert T \rVert_{\mathrm{op}} = 1$입니다. $T$는 전단사이고 $T^{-1}(0, 1) = (0, q^{-1})$이므로 (c)의 $c$는 $q^{-1}$ 이상이어야 합니다. $q$를 줄이면 $c$는 얼마든지 커집니다. 정리는 작용소마다 상수가 있다고 말할 뿐입니다.
:::
