---
title: 닫힌 그래프 정리
title_en: Closed Graph Theorem
aliases: [선형사상의 그래프, 닫힌 그래프, 헬링거–퇴플리츠 정리, closed graph theorem, closed graph, Hellinger–Toeplitz theorem]
kind: theorem
field: functional-analysis
msc: ["47A05", "46B20", "46B26", "03E25"]
level: undergrad
summary: 두 가분 바나흐 공간 사이의 선형사상은 그래프가 닫힌집합이면 유계이다. 연속을 확인할 때 상의 극한이 있다는 것까지 가정해도 된다는 뜻이다. 따름으로, 유계 범함수들로 점을 가를 수 있으면 그 범함수들과의 합성만 유계여도 충분하고, 내적에 대하여 대칭인 작용소는 유계이다.
requires: [normed-space, banach-space, bounded-linear-operator, space-of-bounded-operators, separable-normed-space, open-mapping-theorem-for-bounded-operators, space-of-bounded-functions-is-banach, linear-maps-over-a-field, span-and-independence-over-a-field, metric-space-examples, open-ball, closure-in-a-metric-space, interior-and-closure, inner-product-space, complex-inner-product-space, cauchy-schwarz-inequality, complex-cauchy-schwarz-inequality, convergence-in-metric-spaces, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.6 The Open Mapping Theorem and the Closed Graph Theorem, 그래프의 정의와 Exercise 3.19, Theorem 3.17 (pp.78–79)"
    checked: original
    note: "Theorem 3.17 은 두 바나흐 공간 사이의 선형사상의 그래프가 닫혀 있으면 유계라는 정리이고, 증명은 그래프에서 두 공간으로 가는 사영 가운데 첫째의 역이 유계라는 것이다. (4)의 증명이 같다. 출처는 가분을 가정하지 않는다. 출처는 곱공간에 두 노름의 합을 노름으로 주고, 이 항목은 두 노름 가운데 큰 것을 준다. 두 노름은 동치이다. Exercise 3.19 는 유계 작용소의 그래프가 닫혀 있다는 것이다((3))."
  - ref: arcozzi-functional-analysis
    loc: "3.8 Sesquilinear forms on Hilbert spaces, Theorem 3.18 (p.83)"
    checked: original
    note: "힐베르트 공간 전체에서 정의되고 모든 x, y 에서 ⟨Ax, y⟩ = ⟨x, Ay⟩ 인 작용소는 유계라는 정리이고, 출처는 Hellinger–Toeplitz 라는 이름을 붙인다. (6)이 가분인 경우이다. 출처는 그래프가 닫혀 있음을 수열로 보이고, 이 항목은 (5)를 거친다."
  - ref: mathlib4-functional-analysis
    loc: "LinearMap.continuous_of_isClosed_graph, LinearMap.continuous_of_seq_closed_graph, Analysis/Normed/Operator/Banach.lean:545–572"
    checked: original
    note: "앞의 것이 (4)의 한 방향이다. 뒤의 것은 x 로 수렴하는 수열의 상이 y 로 수렴할 때마다 y 가 x 의 상이면 연속이라는 꼴이다. 이 항목은 수열 대신 (2)의 ε 으로 쓴 조건으로 판정하고, 수열에 관해서는 (3)의 한 방향만 적는다."
  - ref: karagila-zornian-functional-analysis
    loc: "2.4 On consequences of the Baire Category Theorem (p.11)"
    checked: original
    note: "출처는 이 정리를 열린 사상 정리, 고른 유계 원리와 함께 베어 정리의 결과로 들고, 세 정리가 선택 공리 없는 집합론에서 서로 동치라고 증명 없이 적는다."
  - ref: fuglede-basic-topology
    loc: "Set #3 소절, 그래프에 관한 연습문제, content/exercises.tex:114–122"
    checked: original
    note: "(b)는 콤팩트 하우스도르프 공간으로 가는 함수가 연속인 것과 그래프가 닫혀 있는 것이 같다는 문제이다. 이 항목의 정리는 콤팩트성 대신 선형이라는 것과 두 공간이 가분 바나흐 공간이라는 것을 쓴다. 실직선으로 가는 반례 '선형이 아닌 함수'에서는 도착하는 공간이 콤팩트가 아니다."
  - ref: arcozzi-functional-analysis
    loc: "7.3 Closed operators and their adjoints, 그래프와 닫힌 작용소의 정의, Remark 7.1, Example 7.1 (pp.191–192)"
    checked: original
    note: "출처는 힐베르트 공간의 부분공간에서 정의된 작용소의 그래프가 닫혀 있을 때 닫힌 작용소라 하고, 그것을 수열로 풀어 쓴다. (3)의 (ii)가 그 가운데 한 방향이다. Example 7.1 은 L²(ℝ) 의 부분공간에서 정의된, x 를 곱하는 작용소가 닫힌 작용소라는 것이다. 반례 '도함수를 취하는 작용소와 완비성'도 정의역이 완비가 아니고 그래프가 닫혀 있는 작용소이다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "8.5.4 (p.41)"
    checked: original
    note: "출처는 선택 공리 없는 집합론에서, 어떤 조건을 만족하는 집합 X 가 있으면 ℓ²(X) 에서 닫힌 그래프 정리가 성립하지 않는다고 적는다. (4)는 가분인 공간에서만 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라 $\mathbb{K}$, 노름공간, $\mathbb{K}$ 위의 내적공간, 두 노름공간의 곱 $X \times Y$와 그 노름 $\max\{\lVert x \rVert_X, \lVert y \rVert_Y\}$는 [[normed-space|노름공간]]의 것이고, 바나흐 공간은 [[banach-space|바나흐 공간]], 가분은 [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 것이다. 유계 작용소는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 선형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 아래에서 $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이고 $T : X \to Y$는 선형사상이다.

**그래프.** $X \times Y$의 부분집합
$$
\operatorname{Gr}(T) = \{(x, Tx) : x \in X\}
$$
을 $T$의 **그래프**(graph)라 한다. $\operatorname{Gr}(T)$가 $X \times Y$의 닫힌집합일 때 "$T$의 그래프는 닫혀 있다"고 한다.

다음이 성립한다.

1. (그래프와 사영) $\operatorname{Gr}(T)$는 $X \times Y$의 부분공간이다. $(x, Tx)$를 $x$로 보내는 사상 $p : \operatorname{Gr}(T) \to X$는 전단사인 유계 작용소이고, $(x, Tx)$를 $Tx$로 보내는 사상 $q : \operatorname{Gr}(T) \to Y$는 유계 작용소이며, $T = q \circ p^{-1}$이다.
2. (닫혀 있다는 것의 판정) 다음은 서로 같은 말이다.
   - (a) $T$의 그래프는 닫혀 있다.
   - (b) $x \in X$, $y \in Y$이고, 모든 실수 $\varepsilon > 0$에 대하여 $\lVert x - z \rVert_X < \varepsilon$, $\lVert y - Tz \rVert_Y < \varepsilon$인 $z \in X$가 있으면 $y = Tx$이다.
   - (c) $y \in Y$이고, 모든 실수 $\varepsilon > 0$에 대하여 $\lVert z \rVert_X < \varepsilon$, $\lVert y - Tz \rVert_Y < \varepsilon$인 $z \in X$가 있으면 $y = 0_Y$이다.
3. (필요조건)
   - (i) $T$가 유계 작용소이면 $T$의 그래프는 닫혀 있다.
   - (ii) $T$의 그래프가 닫혀 있고, $X$의 수열 $(x_n)$이 $x$로, $Y$의 수열 $(Tx_n)$이 $y$로 수렴하면 $y = Tx$이다.
4. (**닫힌 그래프 정리**, closed graph theorem) $X$와 $Y$가 가분 바나흐 공간이면, $T$가 유계 작용소인 것은 정확히 $T$의 그래프가 닫혀 있을 때이다.
5. (점을 가르는 범함수로 확인하기) $X$와 $Y$가 가분 바나흐 공간이고 $\mathcal{S}$가 $\mathscr{L}(Y, \mathbb{K})$의 부분집합이며, 모든 $S \in \mathcal{S}$에서 $Sy = 0$인 $y \in Y$는 $0_Y$뿐이라고 하자. 모든 $S \in \mathcal{S}$에서 합성 $S \circ T : X \to \mathbb{K}$가 유계 작용소이면 $T$는 유계 작용소이다.
6. (**헬링거–퇴플리츠 정리**, Hellinger–Toeplitz theorem) $H$가 $\mathbb{K}$ 위의 내적공간이고 내적이 정하는 노름으로 가분 바나흐 공간이라 하자. 선형사상 $A : H \to H$가 모든 $x, y \in H$에서 $\langle Ax, y \rangle = \langle x, Ay \rangle$이면 $A$는 유계 작용소이다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, inner product spaces over $\mathbb{K}$, and the product $X \times Y$ of two normed spaces with its norm $\max\{\lVert x \rVert_X, \lVert y \rVert_Y\}$ are as in the entry on normed spaces, Banach spaces as in the entry on Banach spaces, and separability as in the entry on separable metric spaces. Bounded operators are as in the entry on bounded operators, $\mathscr{L}(X, Y)$ as in the entry on the space of bounded operators, and linear maps as in the entry on linear maps over a field. Below, $X$ and $Y$ are normed spaces over $\mathbb{K}$ and $T : X \to Y$ is a linear map.

**Graph.** The subset
$$
\operatorname{Gr}(T) = \{(x, Tx) : x \in X\}
$$
of $X \times Y$ is called the **graph** of $T$. When $\operatorname{Gr}(T)$ is a closed set of $X \times Y$, we say that "the graph of $T$ is closed".

The following hold.

1. (The graph and its projections) $\operatorname{Gr}(T)$ is a subspace of $X \times Y$. The map $p : \operatorname{Gr}(T) \to X$ sending $(x, Tx)$ to $x$ is a bijective bounded operator, the map $q : \operatorname{Gr}(T) \to Y$ sending $(x, Tx)$ to $Tx$ is a bounded operator, and $T = q \circ p^{-1}$.
2. (Criteria for closedness) The following are equivalent.
   - (a) The graph of $T$ is closed.
   - (b) If $x \in X$ and $y \in Y$, and for every real number $\varepsilon > 0$ there is a $z \in X$ with $\lVert x - z \rVert_X < \varepsilon$ and $\lVert y - Tz \rVert_Y < \varepsilon$, then $y = Tx$.
   - (c) If $y \in Y$, and for every real number $\varepsilon > 0$ there is a $z \in X$ with $\lVert z \rVert_X < \varepsilon$ and $\lVert y - Tz \rVert_Y < \varepsilon$, then $y = 0_Y$.
3. (Necessary conditions)
   - (i) If $T$ is a bounded operator, then the graph of $T$ is closed.
   - (ii) If the graph of $T$ is closed, a sequence $(x_n)$ in $X$ converges to $x$ and the sequence $(Tx_n)$ in $Y$ converges to $y$, then $y = Tx$.
4. (**Closed graph theorem**) If $X$ and $Y$ are separable Banach spaces, then $T$ is a bounded operator exactly when the graph of $T$ is closed.
5. (Checking with functionals that separate points) Let $X$ and $Y$ be separable Banach spaces, let $\mathcal{S}$ be a subset of $\mathscr{L}(Y, \mathbb{K})$, and suppose that $0_Y$ is the only $y \in Y$ with $Sy = 0$ for every $S \in \mathcal{S}$. If the composition $S \circ T : X \to \mathbb{K}$ is a bounded operator for every $S \in \mathcal{S}$, then $T$ is a bounded operator.
6. (**Hellinger–Toeplitz theorem**) Let $H$ be an inner product space over $\mathbb{K}$ that is a separable Banach space with the norm given by the inner product. If a linear map $A : H \to H$ satisfies $\langle Ax, y \rangle = \langle x, Ay \rangle$ for all $x, y \in H$, then $A$ is a bounded operator.
:::

## 직관

$T$가 연속임을 보이려면 $x_n$이 $x$로 갈 때 $Tx_n$이 $Tx$로 간다는 것을 확인해야 합니다. 여기에는 두 가지 일이 섞여 있습니다. $Tx_n$이 어디론가 수렴한다는 것과, 그 극한이 $Tx$라는 것입니다. 앞의 일이 보통 어렵습니다. 닫힌 그래프 정리는 가분 바나흐 공간에서는 앞의 일을 거저 준다고 말합니다. $Tx_n$이 어떤 $y$로 수렴한다고 가정한 다음 $y = Tx$만 확인하면 됩니다.

증명은 그래프를 하나의 공간으로 보는 것입니다. 닫힌 부분공간이므로 그래프는 그 자체로 가분 바나흐 공간입니다. 그래프에서 $X$로 내려가는 사영은 전단사이고 연속입니다. 열린 사상 정리에 의해 거꾸로 올라가는 사상도 연속이고, 올라간 다음 $Y$ 쪽을 읽으면 $T$입니다.

(5)는 실제로 자주 쓰는 꼴입니다. $Y$가 함수의 공간이라면 점 하나에서의 값을 재는 범함수들이 $\mathcal{S}$가 될 수 있습니다. 상의 값을 점마다 따로 어림하기만 하면, 한꺼번에 통하는 어림은 정리가 줍니다.

(3)의 (ii)는 수열로 쓴 조건을 한 방향으로만 적었습니다. 거꾸로 가는 보통의 증명은 그래프의 점을 한없이 고르는데, 이 강의는 그렇게 하지 않습니다. 그래서 판정에는 $\varepsilon$으로 쓴 (2)를 씁니다. 확인하는 일은 거의 같습니다.

## 증명

:::idea
그래프는 닫힌 부분공간이므로 가분 바나흐 공간이고, 첫째 성분으로 가는 사영 $p$는 전단사인 유계 작용소이다. 열린 사상 정리에 의해 $p^{-1}$이 유계이므로 $T = q \circ p^{-1}$도 유계이다.
:::

:::hint
(5)에서는 (2)의 (c)를 확인한다. $z$가 $0_X$에 가깝고 $Tz$가 $y$에 가까우면 $S(Tz)$는 $0$에도 $Sy$에도 가깝다.
:::

:::proof
**(1).** $(0_X, 0_Y) = (0_X, T0_X)$이고, $\alpha (x, Tx) + (x', Tx') = (\alpha x + x', T(\alpha x + x'))$이므로 $\operatorname{Gr}(T)$는 부분공간이다. $p$와 $q$는 선형이고, $\lVert x \rVert_X$와 $\lVert Tx \rVert_Y$는 $\lVert (x, Tx) \rVert_{X \times Y}$ 이하이므로 둘 다 유계 작용소이다. $x \in X$에 대하여 첫째 성분이 $x$인 그래프의 원소는 $(x, Tx)$ 하나이므로 $p$는 전단사이고 $q(p^{-1}(x)) = Tx$이다.

**(2).** 곱의 노름이 정하는 거리는 최대 거리이므로, $(z, Tz)$가 $(x, y)$를 중심으로 하고 반지름이 $\varepsilon$인 열린 공에 속하는 것은 정확히 $\lVert x - z \rVert_X < \varepsilon$이고 $\lVert y - Tz \rVert_Y < \varepsilon$일 때이다. [[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)에 의해 (b)의 가정은 $(x, y) \in \overline{\operatorname{Gr}(T)}$라는 것이고, 결론 $y = Tx$는 $(x, y) \in \operatorname{Gr}(T)$라는 것이다. 따라서 (a)와 (b)는 같다([[interior-and-closure|내부와 폐포]]의 (1), (3)).

(b)에서 $x = 0_X$으로 두면 (c)이다. (c)라 하고 $x$, $y$가 (b)의 가정을 만족한다고 하자. $z$가 $\varepsilon$에 대한 (b)의 벡터이면 $z' = z - x$에 대하여 $\lVert z' \rVert_X < \varepsilon$이고 $(y - Tx) - Tz' = y - Tz$이므로 $\lVert (y - Tx) - Tz' \rVert_Y < \varepsilon$이다. (c)에 의해 $y - Tx = 0_Y$이다.

**(3).** (i) $y$가 (2)의 (c)의 가정을 만족하면 모든 $\varepsilon > 0$에 대하여
$$
\begin{aligned}
\lVert y \rVert_Y &\le \lVert y - Tz \rVert_Y + \lVert Tz \rVert_Y \\
&\le (1 + \lVert T \rVert_{\mathrm{op}})\, \varepsilon
\end{aligned}
$$
이다. 따라서 $y = 0_Y$이다.

(ii) $\varepsilon > 0$이면 충분히 큰 $n$에서 $z = x_n$이 (2)의 (b)의 두 부등식을 만족한다. 따라서 $y = Tx$이다.

**(4).** 한쪽은 (3)의 (i)이다. $T$의 그래프가 닫혀 있다고 하자. 가분 거리공간과 가분 노름공간의 (6)과 바나흐 공간의 (5)에 의해 $X \times Y$는 가분 바나흐 공간이고, 가분 거리공간과 가분 노름공간의 (5)에 의해 그 닫힌 부분공간 $\operatorname{Gr}(T)$도 가분 바나흐 공간이다. (1)의 $p$는 $\operatorname{Gr}(T)$에서 바나흐 공간 $X$로의 전단사인 유계 작용소이므로 [[open-mapping-theorem-for-bounded-operators|유계 작용소의 열린 사상 정리]]의 (3)에 의해 $p^{-1}$은 유계 작용소이다. $T = q \circ p^{-1}$은 유계 작용소의 합성이므로 유계 작용소이다(유계 작용소의 공간의 (2)의 (i)).

**(5).** (2)의 (c)를 확인한다. $y$가 그 가정을 만족하고 $S \in \mathcal{S}$라 하자. $\varepsilon > 0$이고 $z$가 $\varepsilon$에 대한 벡터이면
$$
\begin{aligned}
|Sy| &\le |S(y - Tz)| + |(S \circ T)z| \\
&\le \bigl(\lVert S \rVert_{\mathrm{op}} + \lVert S \circ T \rVert_{\mathrm{op}}\bigr)\, \varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수이므로 $Sy = 0$이다. 모든 $S \in \mathcal{S}$에서 그러므로 $y = 0_Y$이다. 그래프가 닫혀 있으므로 (4)에 의해 $T$는 유계 작용소이다.

**(6).** $y \in H$에 대하여 $S_y : H \to \mathbb{K}$를 $S_y x = \langle x, y \rangle$로 정한다. 내적은 첫째 자리에 대하여 선형이고, 코시–슈바르츠 부등식([[cauchy-schwarz-inequality|실수의 경우]]의 (2), [[complex-cauchy-schwarz-inequality|복소수의 경우]]의 (2))에 의해 $|S_y x| \le \lVert y \rVert\, \lVert x \rVert$이므로 $S_y \in \mathscr{L}(H, \mathbb{K})$이다. 모든 $y$에서 $S_y x = 0$이면 $\langle x, x \rangle = 0$이므로 $x = 0_H$이다. 가정에 의해 $S_y(Ax) = \langle x, Ay \rangle$이므로 $S_y \circ A = S_{Ay}$는 유계 작용소이다. $\mathcal{S} = \{S_y : y \in H\}$에 (5)를 쓴다.
:::

## 예시와 반례

:::example[점마다의 어림에서 고른 어림으로]
$X$가 가분 바나흐 공간이고 $T : X \to C([0, 1], \mathbb{K})$가 선형사상이라 합시다. 각 $t \in [0, 1]$마다 실수 $c_t$가 있어 모든 $x \in X$에서 $|(Tx)(t)| \le c_t\, \lVert x \rVert_X$라고 합시다. $c_t$가 $t$에 따라 어떻게 변하는지는 모릅니다. 그래도 $T$는 고른 노름에 대하여 유계입니다. $t$에서의 값을 재는 범함수들이 [[space-of-bounded-functions-is-banach|연속함수의 공간]]의 점을 가르므로 (5)를 쓸 수 있기 때문입니다. 따라서 $c_t$를 $t$와 무관한 상수로 바꿀 수 있습니다.
:::

:::counterexample[도함수를 취하는 작용소와 완비성]
$X$를 $[0, 1]$에서 연속미분가능한 실함수 전체라 하고 $C([0, 1], \mathbb{R})$의 부분공간으로 보아 고른 노름을 줍시다. $T : X \to C([0, 1], \mathbb{R})$를 $Tf = f'$으로 정합니다. $f_n(t) = t^n$은 노름이 $1$이고 $Tf_n$은 노름이 $n$이므로 $T$는 유계 작용소가 아닙니다.

그래프는 닫혀 있습니다. (2)의 (c)를 확인합시다. $g$가 가정을 만족하고 $z \in X$가 $\varepsilon$에 대한 함수이면, 모든 $t \in [0, 1]$에서 $\int_0^t z' = z(t) - z(0)$이므로([[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]])
$$
\begin{aligned}
\Bigl|\int_0^t g\Bigr| &\le \Bigl|\int_0^t (g - z')\Bigr| \\
&\quad + |z(t) - z(0)| \\
&\le 3\varepsilon
\end{aligned}
$$
입니다. $\varepsilon$은 아무 양수이므로 $\int_0^t g = 0$이고, 양변을 미분하면([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]) $g = 0$입니다. 그러니 (4)에서 $X$가 바나흐 공간이라는 가정을 그냥 뺄 수는 없습니다. (4)에 의해 이 $X$는 가분 바나흐 공간이 아닙니다.
:::

:::counterexample[선형이 아닌 함수]
$f : \mathbb{R} \to \mathbb{R}$를 $x \ne 0$이면 $f(x) = 1/x$, $f(0) = 0$으로 정합시다. 그래프는 곡선 $xy = 1$과 원점의 합집합이므로 평면의 닫힌집합입니다. 그런데 $f$는 $0$에서 연속이 아닙니다. 닫힌 그래프에서 연속을 얻는 데 선형이라는 가정이 쓰입니다.
:::

## 확인 질문

:::check[그래프가 닫혀 있으면 $\operatorname{Ker} T$는 닫힌집합인가?]
그렇습니다. $X$와 $Y$가 바나흐 공간이 아니어도 됩니다. $x$가 $\operatorname{Ker} T$의 폐포에 속하면 모든 $\varepsilon > 0$에 대하여 $\lVert x - z \rVert_X < \varepsilon$이고 $Tz = 0_Y$인 $z$가 있습니다. $y = 0_Y$로 (2)의 (b)를 쓰면 $Tx = 0_Y$입니다.
:::

:::check[(6)에서 $A$가 $H$ 전체에서 정의되었다는 것은 어디에 쓰이는가?]
(4)는 정의역이 바나흐 공간일 것을 요구합니다. 전체가 아닌 부분공간에서만 정의된 작용소에는 이 증명을 쓸 수 없습니다. (6)을 거꾸로 읽으면, 등식 $\langle Ax, y \rangle = \langle x, Ay \rangle$를 만족하면서 유계가 아닌 작용소는 $H$의 모든 벡터에서 정의될 수 없습니다.
:::
