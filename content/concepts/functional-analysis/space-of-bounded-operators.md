---
title: 유계 작용소의 공간
title_en: The Space of Bounded Operators
aliases: [유계 작용소의 공간은 바나흐 공간이다, 작용소 노름의 성질, space of bounded operators, submultiplicativity of the operator norm]
kind: theorem
field: functional-analysis
msc: ["46B28", "47A30", "46B20", "03E25"]
level: undergrad
summary: 두 노름공간 사이의 유계 작용소 전체는 작용소 노름으로 노름공간이고, 도착하는 공간이 바나흐 공간이면 바나흐 공간이다. 합성의 노름은 노름의 곱을 넘지 않고 합성은 연속이다. 노름으로 수렴하면 벡터마다 수렴하지만 거꾸로는 성립하지 않을 수 있다.
requires: [bounded-linear-operator, normed-space, banach-space, cantor-complete-metric-space, space-of-bounded-functions-is-banach, bounded-maps-and-uniform-metric, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, vector-space-over-a-field, span-and-independence-over-a-field, recursion-theorem, mathematical-induction, power-of-a-real-number, upper-bound-and-supremum, closed-set, closure-in-a-metric-space, interior-and-closure, open-ball, convergence-in-metric-spaces, bounded-sequence-in-metric-space, operator-norm, operator-norm-properties, injective-surjective-bijective, order-properties-of-reals]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, Exercise 3.3, Theorem 3.6, Exercise 3.4 와 그 뒤 문단 (p.60), 세 위상의 정의 (p.61); 6.1.1 Definition and basic properties, 보기 (1) (p.136)"
    checked: original
    note: "Exercise 3.3 은 작용소 노름이 L(X, Y) 의 노름임을, Theorem 3.6 은 X, Y 가 바나흐 공간이면 L(X, Y) 가 완비임을, Exercise 3.4 는 합성의 노름이 노름의 곱 이하임을 말한다. (1), (5), (2)의 (i)이 이것이다. 출처의 완비는 코시 수열의 뜻이고 증명은 코시 수열의 점별 극한을 잡는다. (5)의 증명은 단위 공으로 제한해 유계 함수의 공간에 넣는다. 출처는 X 도 바나흐 공간이라 가정하지만 그 증명은 X 의 완비를 쓰지 않는다. p.61 은 작용소 노름의 위상과, 벡터마다의 수렴으로 정한 강한 작용소 위상을 나눈다. (3)은 앞의 수렴에서 뒤의 수렴이 나온다는 것이다. p.60 과 p.136 은 L(X) 가 합성을 곱으로 하는 바나흐 대수이고 항등작용소의 노름이 1 이라고 적는다. (2)를 한 공간에서 적은 것이다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "7절 Bounded Operators, Proposition 7.0.1 과 그 뒤 문단 (p.30)"
    checked: original
    note: "힐베르트 공간 H 위의 유계 작용소의 공간이 이 사이트의 칸토어 완비에 해당하는 뜻으로 완비라는 명제이고, 뒤 문단은 노름공간 X 와 완비인 노름공간 Y 사이로 넓혀도 성립한다고 적는다. (5)와 같은 결론이다. 출처의 증명은 작용소의 감소열에서 벡터마다 값의 집합의 감소열을 얻어 한 점으로 좁힌다. 이 항목에서는 그 논법이 유계 함수의 공간의 증명 안에 들어 있다."
  - ref: lebl-basic-analysis-2
    loc: "8.2 Analysis with vector spaces, Proposition 8.2.5 (p.23); 8.2.4 Exercises, Exercise 8.2.5 d), Exercise 8.2.6 a) (p.32)"
    checked: original
    note: "유한차원 노름공간에서 작용소 노름의 삼각부등식, 동차성, 합성의 부등식을 진술하고 증명한다. (1)과 (2)의 (i)의 증명이 같다. Exercise 8.2.6 a)는 x 를 xa 로 보내는 ℝ 에서 ℝⁿ 으로의 사상의 노름이 a 의 노름임을 보이라는 문제이고, 예시 '스칼라에서 나가는 작용소'와 같은 사상이다. Exercise 8.2.5 d)의 행렬이 주는 작용소는 첫 확인 질문의 T 와 같다."
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 4절, 4.2 Operator norm of a linear transformation (p.182)"
    checked: original
    note: "작용소 노름이 노름의 네 성질을 가져 선형변환의 공간 위의 노름이 된다고 적는다. 유한차원 내적공간의 경우의 (1)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$, 노름공간, 닫힌 공 $C(0_X, 1)$은 [[normed-space|노름공간]]의 것이고, 유계 작용소와 작용소 노름 $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 것이다. 선형사상의 공간 $L(X, Y)$와 그 두 연산, 영사상 $o$, 항등함수 $i_X$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 바나흐 공간은 [[banach-space|바나흐 공간]], $\operatorname{Bd}(S, Y)$와 고른 노름 $\lVert \cdot \rVert_\infty$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 것이다. 아래에서 $X$, $Y$, $Z$는 $\mathbb{K}$ 위의 노름공간이다.

**유계 작용소의 공간.** $X$에서 $Y$로의 유계 작용소 전체의 집합을 $\mathscr{L}(X, Y)$로 쓴다. $L(X, Y)$는 선형사상 전체의 집합이고 $\mathscr{L}(X, Y) \subseteq L(X, Y)$이다. $\mathscr{L}(X, X)$를 $\mathscr{L}(X)$로도 쓴다.

**합성과 거듭제곱.** $T \in \mathscr{L}(X, Y)$, $S \in \mathscr{L}(Y, Z)$의 합성 $S \circ T$를 $ST$로도 쓴다. $T \in \mathscr{L}(X)$이면 $T^0 = i_X$이고 $0$ 이상인 모든 정수 $k$에서 $T^{k+1} = T^k T$로 재귀적으로 정한다([[recursion-theorem|재귀 정리]]). 실수 스칼라이면 이것은 선형대수 4 강의에서 정한 선형사상의 거듭제곱과 같다.

다음이 성립한다.

1. (노름공간) $\mathscr{L}(X, Y)$는 $L(X, Y)$의 부분공간이고 $\lVert \cdot \rVert_{\mathrm{op}}$는 그 위의 노름이다. $\mathscr{L}(X, Y)$를 노름공간이라 하면 이 노름을 준 것이다.
2. (합성) $T, T' \in \mathscr{L}(X, Y)$이고 $S, S' \in \mathscr{L}(Y, Z)$라 하자.
   - (i) $ST \in \mathscr{L}(X, Z)$이고 $\lVert ST \rVert_{\mathrm{op}} \le \lVert S \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}}$이다.
   - (ii) $\lVert ST - S'T' \rVert_{\mathrm{op}}$는 $\lVert S - S' \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}} + \lVert S' \rVert_{\mathrm{op}} \lVert T - T' \rVert_{\mathrm{op}}$ 이하이다.
   - (iii) $\mathscr{L}(Y, Z)$의 수열 $(S_n)$이 $S$로, $\mathscr{L}(X, Y)$의 수열 $(T_n)$이 $T$로 수렴하면 $(S_n T_n)$은 $\mathscr{L}(X, Z)$에서 $ST$로 수렴한다.
   - (iv) $R \in \mathscr{L}(X)$이고 $j$, $k$가 $0$ 이상인 정수이면 $R^k \in \mathscr{L}(X)$, $R^j R^k = R^{j+k}$, $\lVert R^k \rVert_{\mathrm{op}} \le \lVert R \rVert_{\mathrm{op}}^k$이다.
3. (값 매기기와 점별 수렴) $x \in X$이면 $T$를 $Tx$로 보내는 사상 $\mathscr{L}(X, Y) \to Y$는 유계 작용소이고 그 작용소 노름은 $\lVert x \rVert_X$ 이하이다. 따라서 $\mathscr{L}(X, Y)$에서 $(T_n)$이 $T$로 수렴하면 모든 $x \in X$에서 $(T_n x)$가 $Tx$로 수렴한다. 또 이때 $X$에서 $(x_n)$이 $x$로 수렴하면 $(T_n x_n)$은 $Tx$로 수렴한다.
4. (단위 공으로 제한하기) $C = C(0_X, 1)$이라 하자. $T \in \mathscr{L}(X, Y)$를 제한 $T|_C$로 보내는 사상 $J : \mathscr{L}(X, Y) \to \operatorname{Bd}(C, Y)$는 선형이고 $\lVert J(T) \rVert_\infty = \lVert T \rVert_{\mathrm{op}}$이다. $J$의 상은 $\operatorname{Bd}(C, Y)$의 닫힌 부분공간이고, 다음을 만족하는 $f \in \operatorname{Bd}(C, Y)$ 전체이다: $x, y \in C$이고 $\alpha, \beta \in \mathbb{K}$이며 $\alpha x + \beta y \in C$이면 $f(\alpha x + \beta y) = \alpha f(x) + \beta f(y)$이다.
5. (바나흐 공간) $Y$가 바나흐 공간이면 $\mathscr{L}(X, Y)$는 바나흐 공간이다. $X$는 바나흐 공간이 아니어도 된다. 특히 유계 작용소 $X \to \mathbb{K}$ 전체의 공간 $\mathscr{L}(X, \mathbb{K})$는 언제나 바나흐 공간이다.
6. (영공간) $X = \{0_X\}$이거나 $Y = \{0_Y\}$이면 $\mathscr{L}(X, Y) = \{o\}$이다.
7. (유클리드 공간) $m$, $n$이 자연수이고 $\mathbb{R}^n$, $\mathbb{R}^m$에 표준내적의 노름을 주면 $\mathscr{L}(\mathbb{R}^n, \mathbb{R}^m) = L(\mathbb{R}^n, \mathbb{R}^m)$이고, 이 항목의 노름이 정하는 거리는 [[operator-norm-properties|연산자 노름 거리]] $d_{\mathrm{op}}$이다.
:::

:::english
The field $\mathbb{K}$, normed spaces and the closed ball $C(0_X, 1)$ are as in the entry on normed spaces, and bounded operators and the operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ are as in the entry on bounded operators and the operator norm. The space of linear maps $L(X, Y)$ with its two operations, the zero map $o$ and the identity $i_X$ are as in the entry on matrices and linear maps over a field, Banach spaces are as in the entry on Banach spaces, and $\operatorname{Bd}(S, Y)$ with the uniform norm $\lVert \cdot \rVert_\infty$ is as in the entry on the space of bounded functions. Below, $X$, $Y$ and $Z$ are normed spaces over $\mathbb{K}$.

**The space of bounded operators.** The set of all bounded operators from $X$ to $Y$ is written $\mathscr{L}(X, Y)$. $L(X, Y)$ is the set of all linear maps, and $\mathscr{L}(X, Y) \subseteq L(X, Y)$. We also write $\mathscr{L}(X)$ for $\mathscr{L}(X, X)$.

**Composition and powers.** The composition $S \circ T$ of $T \in \mathscr{L}(X, Y)$ and $S \in \mathscr{L}(Y, Z)$ is also written $ST$. For $T \in \mathscr{L}(X)$ we define recursively $T^0 = i_X$ and $T^{k+1} = T^k T$ for all integers $k \ge 0$ (by the recursion theorem). For real scalars this agrees with the powers of a linear map defined in the course Linear Algebra 4.

The following hold.

1. (A normed space) $\mathscr{L}(X, Y)$ is a subspace of $L(X, Y)$ and $\lVert \cdot \rVert_{\mathrm{op}}$ is a norm on it. When $\mathscr{L}(X, Y)$ is called a normed space, it carries this norm.
2. (Composition) Let $T, T' \in \mathscr{L}(X, Y)$ and $S, S' \in \mathscr{L}(Y, Z)$.
   - (i) $ST \in \mathscr{L}(X, Z)$ and $\lVert ST \rVert_{\mathrm{op}} \le \lVert S \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}}$.
   - (ii) $\lVert ST - S'T' \rVert_{\mathrm{op}}$ is at most $\lVert S - S' \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}} + \lVert S' \rVert_{\mathrm{op}} \lVert T - T' \rVert_{\mathrm{op}}$.
   - (iii) If a sequence $(S_n)$ in $\mathscr{L}(Y, Z)$ converges to $S$ and a sequence $(T_n)$ in $\mathscr{L}(X, Y)$ converges to $T$, then $(S_n T_n)$ converges to $ST$ in $\mathscr{L}(X, Z)$.
   - (iv) If $R \in \mathscr{L}(X)$ and $j$, $k$ are integers $\ge 0$, then $R^k \in \mathscr{L}(X)$, $R^j R^k = R^{j+k}$ and $\lVert R^k \rVert_{\mathrm{op}} \le \lVert R \rVert_{\mathrm{op}}^k$.
3. (Evaluation and pointwise convergence) If $x \in X$, the map $\mathscr{L}(X, Y) \to Y$ taking $T$ to $Tx$ is a bounded operator whose operator norm is at most $\lVert x \rVert_X$. Hence if $(T_n)$ converges to $T$ in $\mathscr{L}(X, Y)$, then $(T_n x)$ converges to $Tx$ for every $x \in X$. Moreover, if in this case $(x_n)$ converges to $x$ in $X$, then $(T_n x_n)$ converges to $Tx$.
4. (Restriction to the unit ball) Let $C = C(0_X, 1)$. The map $J : \mathscr{L}(X, Y) \to \operatorname{Bd}(C, Y)$ taking $T \in \mathscr{L}(X, Y)$ to the restriction $T|_C$ is linear and $\lVert J(T) \rVert_\infty = \lVert T \rVert_{\mathrm{op}}$. The range of $J$ is a closed subspace of $\operatorname{Bd}(C, Y)$, and it consists of all $f \in \operatorname{Bd}(C, Y)$ satisfying the following: if $x, y \in C$, $\alpha, \beta \in \mathbb{K}$ and $\alpha x + \beta y \in C$, then $f(\alpha x + \beta y) = \alpha f(x) + \beta f(y)$.
5. (Banach space) If $Y$ is a Banach space, then $\mathscr{L}(X, Y)$ is a Banach space. $X$ need not be a Banach space. In particular, the space $\mathscr{L}(X, \mathbb{K})$ of all bounded operators $X \to \mathbb{K}$ is always a Banach space.
6. (Zero spaces) If $X = \{0_X\}$ or $Y = \{0_Y\}$, then $\mathscr{L}(X, Y) = \{o\}$.
7. (Euclidean spaces) If $m$, $n$ are natural numbers and $\mathbb{R}^n$, $\mathbb{R}^m$ carry the norms given by the standard inner products, then $\mathscr{L}(\mathbb{R}^n, \mathbb{R}^m) = L(\mathbb{R}^n, \mathbb{R}^m)$, and the metric given by the norm of this entry is the operator norm metric $d_{\mathrm{op}}$.
:::

## 직관

작용소 하나하나를 점으로 보면 작용소들 사이에도 거리가 생깁니다. 두 작용소가 가깝다는 것은, 길이가 $1$ 이하인 벡터를 어느 것으로 보내도 결과가 고르게 가깝다는 뜻입니다. 이 말은 함수의 고른 거리와 똑같습니다. 실제로 작용소를 단위 공으로 제한하면 유계 함수가 되고, 작용소 노름은 그 함수의 고른 노름입니다(4). 단위 공 위의 값을 알면 선형성으로 나머지 값이 모두 정해지므로 잃는 정보도 없습니다.

그래서 (5)는 새로 증명할 것이 거의 없습니다. 유계 함수의 공간이 바나흐 공간이라는 것을 이미 알고 있고, 그 가운데 "선형사상에서 온 함수"는 등식으로 정해지는 조건이라 극한을 잡아도 유지됩니다. 완비에 대한 가정이 도착하는 공간 $Y$에만 붙는 까닭도 여기서 보입니다. 함수의 극한은 값이 있는 쪽에서 잡기 때문입니다.

(3)의 두 수렴은 다릅니다. 벡터마다의 수렴은 벡터 하나를 정해 놓고 보는 것이고, 노름의 수렴은 단위 공 전체에서 한꺼번에 가까워지는 것입니다. 함수열의 점별 수렴과 고른 수렴의 차이와 같습니다.

## 증명

:::idea
(5)는 [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 결과를 (4)로 옮긴다. 작용소마다 극한이 될 후보를 새로 고르지 않아도 된다.
:::

:::proof
유계 작용소와 작용소 노름의 (2)의 (i)을 "기본 어림"이라 부르자.

**(1).** $S, T \in \mathscr{L}(X, Y)$이고 $\alpha \in \mathbb{K}$이면 모든 $x \in X$에서
$$
\begin{aligned}
&\lVert (S + T)x \rVert_Y \\
&\quad \le \lVert Sx \rVert_Y + \lVert Tx \rVert_Y \\
&\quad \le (\lVert S \rVert_{\mathrm{op}} + \lVert T \rVert_{\mathrm{op}}) \lVert x \rVert_X
\end{aligned}
$$
이고 $\lVert (\alpha T)x \rVert_Y = |\alpha| \lVert Tx \rVert_Y \le |\alpha| \lVert T \rVert_{\mathrm{op}} \lVert x \rVert_X$이다. 따라서 $S + T$, $\alpha T$는 유계 작용소이고 유계 작용소와 작용소 노름의 (2)의 (ii)에 의해 $\lVert S + T \rVert_{\mathrm{op}} \le \lVert S \rVert_{\mathrm{op}} + \lVert T \rVert_{\mathrm{op}}$, $\lVert \alpha T \rVert_{\mathrm{op}} \le |\alpha| \lVert T \rVert_{\mathrm{op}}$이다. $\alpha \ne 0$이면 둘째 부등식을 $\alpha^{-1}$과 $\alpha T$에 써서 $\lVert T \rVert_{\mathrm{op}} \le |\alpha|^{-1} \lVert \alpha T \rVert_{\mathrm{op}}$이므로 등호가 성립하고, $\alpha = 0$이면 양쪽이 $0$이다. $o \in \mathscr{L}(X, Y)$이고 $\lVert T \rVert_{\mathrm{op}} = 0$인 것이 정확히 $T = o$일 때라는 것은 그 항목의 (4)이다.

**(2).** (i) $\lVert STx \rVert_Z \le \lVert S \rVert_{\mathrm{op}} \lVert Tx \rVert_Y \le \lVert S \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}} \lVert x \rVert_X$이다. (ii) 체 위의 행렬과 선형사상의 (2)에 의해 $ST - S'T' = (S - S')T + S'(T - T')$이므로 (1)과 (i)을 쓴다. (iii) (ii)에서 $S$, $T$ 자리에 $S_n$, $T_n$을, $S'$, $T'$ 자리에 $S$, $T$를 넣으면
$$
\begin{aligned}
&\lVert S_n T_n - ST \rVert_{\mathrm{op}} \\
&\quad \le \lVert S_n - S \rVert_{\mathrm{op}} \lVert T_n \rVert_{\mathrm{op}} \\
&\qquad + \lVert S \rVert_{\mathrm{op}} \lVert T_n - T \rVert_{\mathrm{op}}
\end{aligned}
$$
이다. 노름공간의 (3)의 (ii)에 의해 실수열 $(\lVert T_n \rVert_{\mathrm{op}})$는 $\lVert T \rVert_{\mathrm{op}}$로 수렴하고, 나머지 두 노름은 $0$으로 수렴하므로 오른쪽은 $0$으로 수렴한다. (iv) $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 0$이면 $R^j i_X = R^j$이고, $\lVert i_X \rVert_{\mathrm{op}}$는 $X$가 영공간이면 $0$, 아니면 $1$이므로 $\lVert R \rVert_{\mathrm{op}}^0 = 1$ 이하이다. $k$에서 성립하면 $R^{k+1} = R^k R$은 (i)에 의해 유계 작용소이고 노름이 $\lVert R \rVert_{\mathrm{op}}^k \lVert R \rVert_{\mathrm{op}}$ 이하이며, $R^j R^{k+1} = (R^j R^k) R = R^{j+k} R = R^{j+k+1}$이다.

**(3).** $L(X, Y)$의 연산의 정의에 의해 이 사상은 선형이고, 기본 어림에 의해 $\lVert Tx \rVert_Y \le \lVert x \rVert_X \lVert T \rVert_{\mathrm{op}}$이므로 첫 문장이 성립한다. 둘째 문장은 유계 작용소와 작용소 노름의 (7)이다. 셋째 문장은
$$
\begin{aligned}
&\lVert T_n x_n - Tx \rVert_Y \\
&\quad \le \lVert T_n - T \rVert_{\mathrm{op}} \lVert x_n \rVert_X \\
&\qquad + \lVert T \rVert_{\mathrm{op}} \lVert x_n - x \rVert_X
\end{aligned}
$$
이고 실수열 $(\lVert x_n \rVert_X)$가 $\lVert x \rVert_X$로 수렴한다는 것에서 나온다.

**(4).** $x \in C$에서 $\lVert Tx \rVert_Y \le \lVert T \rVert_{\mathrm{op}}$이므로 $T|_C$는 유계이고, $C \ne \emptyset$이므로 두 노름은 같은 집합의 상한이다. 연산은 양쪽 모두 값마다 하는 것이므로 $J$는 선형이다.

진술의 조건을 (∗)라 하자. $T$가 선형이므로 $T|_C$는 (∗)를 만족한다. 거꾸로 $f \in \operatorname{Bd}(C, Y)$가 (∗)를 만족한다고 하자. $x \in X$에 대하여 $r(x) = \max\{1, \lVert x \rVert_X\}$로 두고
$$
Tx = r(x)\, f\bigl(r(x)^{-1} x\bigr)
$$
로 정한다. $s \ge r(x)$인 모든 실수 $s$에서
$$
Tx = s\, f(s^{-1} x)
$$
이다. $s^{-1} x = \bigl(s^{-1} r(x)\bigr) \bigl(r(x)^{-1} x\bigr)$이므로 $\beta = 0$으로 (∗)를 쓰면 $f(s^{-1} x) = s^{-1} r(x) f(r(x)^{-1} x)$이기 때문이다. 이제 $x, y \in X$, $\alpha, \beta \in \mathbb{K}$이고 $s$를 $r(x)$, $r(y)$, $r(\alpha x + \beta y)$ 가운데 가장 큰 수라 하면
$$
\begin{aligned}
&T(\alpha x + \beta y) \\
&\quad = s f\bigl(\alpha (s^{-1} x) + \beta (s^{-1} y)\bigr) \\
&\quad = s\bigl(\alpha f(s^{-1} x) + \beta f(s^{-1} y)\bigr) \\
&\quad = \alpha Tx + \beta Ty
\end{aligned}
$$
이다. 따라서 $T$는 선형이다. $x \in C$이면 $r(x) = 1$이므로 $Tx = f(x)$이고, $f$가 유계이므로 유계 작용소와 작용소 노름의 (1)의 (e)에 의해 $T \in \mathscr{L}(X, Y)$이다. 곧 $f = J(T)$이다.

상은 부분공간이다. 닫혀 있다는 것을 보이려고 $f$를 상의 폐포의 점이라 하고, $x, y, \alpha x + \beta y \in C$라 하자. 양의 실수 $\varepsilon$마다 [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)에 의해 $\lVert f - g \rVert_\infty < \varepsilon$인 상의 원소 $g$가 있다. $g(\alpha x + \beta y) = \alpha g(x) + \beta g(y)$이므로
$$
\begin{aligned}
&\lVert f(\alpha x + \beta y) - \alpha f(x) - \beta f(y) \rVert_Y \\
&\quad \le (1 + |\alpha| + |\beta|)\, \varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 임의의 양수이므로 왼쪽은 $0$이다. 따라서 $f$는 (∗)를 만족하고 상의 원소이다.

**(5).** 유계 함수의 공간은 바나흐 공간이다의 (3)에 의해 $\operatorname{Bd}(C, Y)$는 바나흐 공간이고, 바나흐 공간의 (3)의 (i)에 의해 그 닫힌 부분공간인 $J$의 상도 바나흐 공간이다. $J$는 $\mathscr{L}(X, Y)$에서 그 상으로의 전단사인 선형사상이고 노름을 지키므로([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 단사이다), 바나흐 공간의 (6)을 두 상수를 모두 $1$로 하여 쓰면 $\mathscr{L}(X, Y)$는 바나흐 공간이다. $\mathbb{K}$는 바나흐 공간의 (4)에 의해 바나흐 공간이다.

**(6).** 유계 작용소와 작용소 노름의 (4)이다.

**(7).** 유계 작용소와 작용소 노름의 (8)에 의해 두 집합이 같고 $\lVert S - T \rVert_{\mathrm{op}}$가 두 뜻으로 같은 수이다.
:::

## 예시와 반례

:::counterexample[벡터마다 수렴하지만 작용소 노름으로는 수렴하지 않는 열]
$X = C([0, 1], \mathbb{R})$에 고른 노름을 주고 $T_n f = f(1/n)$, $Tf = f(0)$으로 둡시다. 이들은 $\mathscr{L}(X, \mathbb{R})$의 원소입니다. $f$는 $0$에서 연속이므로 모든 $f$에서 $(T_n f)$는 $Tf$로 수렴합니다.

$f_n(t)$를 $t \le 1/n$에서 $2nt - 1$, 그 뒤에서 $1$인 함수라 하면 $\lVert f_n \rVert_\infty = 1$이고 $T_n f_n - T f_n = 1 - (-1) = 2$입니다. 따라서 모든 $n$에서 $\lVert T_n - T \rVert_{\mathrm{op}} \ge 2$이고, $(T_n)$은 작용소 노름으로 $T$에 수렴하지 않습니다. 다른 $S$로 수렴할 수도 없습니다. 그렇다면 (3)에 의해 모든 $f$에서 $Sf = Tf$여야 하기 때문입니다.
:::

:::example[스칼라에서 나가는 작용소]
$y \in Y$에 대하여 $\alpha$를 $\alpha y$로 보내는 사상을 $T_y : \mathbb{K} \to Y$라 합시다. $\lVert \alpha y \rVert_Y = |\alpha| \lVert y \rVert_Y$이므로 $T_y$는 유계 작용소이고 $\lVert T_y \rVert_{\mathrm{op}} = \lVert y \rVert_Y$입니다. $\mathbb{K}$에서 나가는 선형사상은 $1$에서의 값으로 정해지므로 $\mathscr{L}(\mathbb{K}, Y)$의 원소는 모두 이런 꼴입니다. 곧 $y$를 $T_y$로 보내는 사상은 $Y$에서 $\mathscr{L}(\mathbb{K}, Y)$로의 노름을 지키는 전단사 선형사상입니다. 그래서 $Y$가 바나흐 공간이 아니면 [[banach-space|바나흐 공간]]의 (6)에 의해 $\mathscr{L}(\mathbb{K}, Y)$도 바나흐 공간이 아닙니다. (5)의 가정을 그냥 뺄 수는 없습니다.
:::

## 확인 질문

:::check[(2)의 (i)에서 등호가 성립하지 않는 예를 $\mathscr{L}(\mathbb{R}^2)$에서 찾아보자.]
$T(x_1, x_2) = (x_2, 0)$이면 $\lVert T(x_1, x_2) \rVert = |x_2| \le \lVert (x_1, x_2) \rVert$이고 $T(0, 1) = (1, 0)$이므로 $\lVert T \rVert_{\mathrm{op}} = 1$입니다. 그런데 $T^2 = o$이므로 $\lVert T^2 \rVert_{\mathrm{op}} = 0 < 1 = \lVert T \rVert_{\mathrm{op}}^2$입니다.
:::

:::check[$X \ne \{0_X\}$이고 $S, T \in \mathscr{L}(X)$가 $ST = i_X$를 만족하면 $\lVert S \rVert_{\mathrm{op}}$와 $\lVert T \rVert_{\mathrm{op}}$는 둘 다 $1$보다 작을 수 있는가?]
없습니다. (2)의 (i)에 의해 $1 = \lVert i_X \rVert_{\mathrm{op}} \le \lVert S \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}}$이므로 둘 가운데 적어도 하나는 $1$ 이상입니다. $X = \{0_X\}$이면 $i_X = o$의 노름이 $0$이라 이 논법을 쓸 수 없고, 실제로 두 노름이 모두 $0$입니다.
:::
