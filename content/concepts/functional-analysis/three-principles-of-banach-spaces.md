---
title: 세 원리의 정렬 가분 판
title_en: The Three Principles for Well-Orderably Separable Banach Spaces
aliases: [정렬 가분 바나흐 공간의 고른 유계 원리, 정렬 가분 바나흐 공간의 열린 사상 정리, 정렬 가분 바나흐 공간의 닫힌 그래프 정리, 변수마다 연속인 쌍선형사상, uniform boundedness, open mapping and closed graph without choice, separately continuous bilinear map]
kind: theorem
field: functional-analysis
msc: ["46B25", "46A30", "47A05", "03E25"]
level: grad
summary: 정렬 가분인 바나흐 공간에서 고른 유계 원리, 열린 사상 정리, 닫힌 그래프 정리를 선택 공리 없이 증명한다. 단위 공의 상의 폐포가 공을 포함하기만 하면 전사이고 열린 사상이라는 것, 닫힌 상의 판정, 변수마다 연속인 쌍선형사상의 유계성, 두 닫힌 부분공간으로의 직합이 주는 사영의 유계성도 함께 얻는다.
requires: [baire-category-in-well-orderably-separable-spaces, well-orderably-separable-space, closed-sets-selection-theorem, quotient-of-a-normed-space, uniform-boundedness-principle, open-mapping-theorem-for-bounded-operators, closed-graph-theorem, operators-bounded-below, bounded-linear-operator, space-of-bounded-operators, banach-space, normed-space, absolutely-convergent-series-in-a-normed-space, closure-in-a-metric-space, interior-and-closure, recursion-theorem, linear-maps-over-a-field, internal-direct-sum-of-submodules, limit-superior-and-inferior, dense-subset, closed-set-and-limits]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.5절, Theorem 3.13 (p.71), Corollary 3.4 (pp.71–72); 3.6절, Theorem 3.15 (p.78), Theorem 3.16 (p.78), Theorem 3.17 (pp.78–79)"
    checked: original
    note: "고른 유계 원리, 열린 사상 정리, 역작용소, 닫힌 그래프 정리의 근거이다. 베어 범주 정리로 공 하나를 얻고 급수로 해를 고쳐 가는 길이 출처의 것이다. 출처는 공간에 가산성의 가정을 두지 않고 선택을 자유롭게 쓴다. 이 항목은 정렬 가분을 가정하고, 어림하는 벡터를 정렬된 조밀한 집합에서 가장 작은 것으로 정한다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "banach_steinhaus (Analysis/Normed/Operator/BanachSteinhaus.lean:37); exists_approx_preimage_norm_le, exists_preimage_norm_le, isOpenMap, isClosed_range_iff_antilipschitz_of_injective, LinearMap.continuous_of_isClosed_graph (Analysis/Normed/Operator/Banach.lean:96, 166, 233, 408, 547); IsCompl.isTopCompl_of_isClosed (Analysis/Normed/Module/Complemented.lean:85)"
    checked: original
    note: "(1), (3), (4)의 (ii), (5), (7)에 해당하는 형식 진술이다. 어림하는 해에서 정확한 해로 가는 두 단계의 나눔이 이 항목의 (3)과 (2)의 나눔과 같다."
  - ref: saito-bnb-theorem-and-minimum-modulus
    loc: "부록 A, Lemma 42 와 증명 (pp.22–23)"
    checked: original
    note: "(2)의 근거이다. 단위 공의 상의 폐포가 공을 포함하면 상 자신이 조금 작은 공을 포함한다는 보조정리이다. 출처의 두 공간은 바나흐 공간이고 T 는 닫힌 작용소이며, 이 항목은 공역이 완비라는 것을 가정하지 않는 대신 정의역이 정렬 가분이라고 가정한다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "Proposition 2.0.1 의 (6)과 그 증명 (pp.3–4)"
    checked: original
    note: "가분인 정의역에서 세 정리가 선택 없이 성립한다는 진술의 근거이다. 출처의 바나흐 공간은 σ-완비로 정한 것이고, 가분이면 완비와 같다. 닫힌 그래프 정리에는 공역도 가분이라는 가정을 둔다."
  - ref: waterstraat-fredholm-operators
    loc: "1.1절, Theorem 1.1.3, Lemma 1.1.6 (p.8)"
    checked: original
    note: "열린 사상 정리((3))와, 대수적 직합의 사영이 유계인 것이 두 부분공간이 닫힌집합인 것과 같다는 것((7))이 증명 없이 있다."
  - ref: ramesh-weak-topologies
    loc: "2.2절, Theorem 2.16 (p.9)"
    checked: original
    note: "점마다 수렴하는 유계 작용소의 열의 극한이 유계이고 그 노름이 하극한 이하라는 진술이 증명 없이 있다((1)의 (iii))."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$, 노름공간, 곱 $X \times Y$의 노름은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이다. 작용소 노름은 [[bounded-linear-operator|유계 작용소와 작용소 노름]], $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 점마다 유계는 [[uniform-boundedness-principle|고른 유계 원리]], 열린 사상은 [[open-mapping-theorem-for-bounded-operators|유계 작용소의 열린 사상 정리]], 아래에서 어림된다는 것은 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]], 그래프 $\operatorname{Gr}(T)$는 [[closed-graph-theorem|닫힌 그래프 정리]], 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], $\liminf$는 [[limit-superior-and-inferior|상극한과 하극한]], 폐포는 [[interior-and-closure|내부와 폐포]], 조밀하다는 것은 [[dense-subset|조밀한 부분집합]]의 것이다.

$X$가 $\mathbb{K}$ 위의 정렬 가분인 바나흐 공간이고 $Y$, $Z$가 $\mathbb{K}$ 위의 노름공간이라 하자. 다음이 성립한다.

1. (고른 유계) $\mathcal{A} \subseteq \mathscr{L}(X, Y)$라 하자.
   - (i) $\mathcal{A}$가 점마다 유계이면, 모든 $T \in \mathcal{A}$에서 $\lVert T \rVert_{\mathrm{op}} \le C$인 실수 $C$가 있다.
   - (ii) 그런 $C$가 없으면, $\{\lVert Tx \rVert_Y : T \in \mathcal{A}\}$가 위로 유계가 아닌 $x \in X$ 전체의 집합은 $X$에서 조밀하다.
   - (iii) $(T_n)$이 $\mathscr{L}(X, Y)$의 수열이고 모든 $x \in X$에서 $(T_n x)$가 $Y$에서 수렴하면, $(\lVert T_n \rVert_{\mathrm{op}})$은 유계이고 극한을 값으로 하는 함수 $T$는 $\mathscr{L}(X, Y)$에 들며 $\lVert T \rVert_{\mathrm{op}} \le \liminf_{n \to \infty} \lVert T_n \rVert_{\mathrm{op}}$이다.
2. (어림하는 해에서 정확한 해로) $T \in \mathscr{L}(X, Y)$이고 $\eta > 0$이 실수이며
   $$
   B(0_Y, \eta) \subseteq \overline{T(B(0_X, 1))}
   $$
   이라 하자. 그러면 모든 $y \in Y$에 대하여 $Tx = y$이고 $\lVert x \rVert_X \le (4/\eta) \lVert y \rVert_Y$인 $x \in X$가 있다. 따라서 $T$는 전사이고 열린 사상이며, $Y$는 정렬 가분인 바나흐 공간이다. $Y$가 완비라고 가정하지 않는다.
3. (열린 사상) $Y$가 바나흐 공간이고 $T \in \mathscr{L}(X, Y)$가 전사이면, $T$는 열린 사상이고, 실수 $c \ge 0$이 있어 모든 $y \in Y$에 대하여 $Tx = y$이고 $\lVert x \rVert_X \le c\, \lVert y \rVert_Y$인 $x \in X$가 있다. $T$가 전단사이면 $T^{-1} \in \mathscr{L}(Y, X)$이다.
4. (닫힌 상) $Y$가 바나흐 공간이고 $T \in \mathscr{L}(X, Y)$라 하자.
   - (i) $\operatorname{Ran} T$가 $Y$의 닫힌집합인 것은 정확히, 실수 $c \ge 0$이 있어 모든 $y \in \operatorname{Ran} T$에 대하여 $Tx = y$이고 $\lVert x \rVert_X \le c\, \lVert y \rVert_Y$인 $x \in X$가 있을 때이다.
   - (ii) $T$가 단사이면, $\operatorname{Ran} T$가 $Y$의 닫힌집합인 것은 정확히 $T$가 아래에서 어림될 때이다.
5. (닫힌 그래프) $Y$도 정렬 가분인 바나흐 공간이고 $T : X \to Y$가 선형사상이면, $T \in \mathscr{L}(X, Y)$인 것은 정확히 $\operatorname{Gr}(T)$가 $X \times Y$의 닫힌집합일 때이다.
6. (변수마다 연속인 쌍선형사상) $\beta : X \times Y \to Z$가 쌍선형사상, 곧 변수마다 선형인 함수이고, $x \in X$를 고정하면 $y$의 함수 $\beta(x, y)$가, $y \in Y$를 고정하면 $x$의 함수 $\beta(x, y)$가 유계 작용소라 하자. 그러면 모든 $x \in X$와 $y \in Y$에서 $\lVert \beta(x, y) \rVert_Z \le C\, \lVert x \rVert_X \lVert y \rVert_Y$인 실수 $C \ge 0$이 있다.
7. (두 닫힌 부분공간의 직합) $M$, $N$이 $X$의 닫힌 부분공간이고 $X$가 $M$, $N$의 내부 직합이면, $x \in X$를 그 $M$-성분으로 보내는 사상 $P : X \to X$는 $\mathscr{L}(X)$의 원소이다.
8. (가분인 경우) $X$가 가분인 바나흐 공간이면 (1)–(4), (6), (7)이, $X$와 $Y$가 가분인 바나흐 공간이면 (5)가 정렬 가분에 대한 가정 없이 성립한다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, the norm of $X \times Y$, Banach spaces, well-orderable separability, the operator norm, $\mathscr{L}(X, Y)$, pointwise boundedness, open maps, operators bounded below, the graph $\operatorname{Gr}(T)$, internal direct sums, $\liminf$, closures and density are as in the corresponding entries.

Let $X$ be a well-orderably separable Banach space over $\mathbb{K}$ and let $Y$, $Z$ be normed spaces over $\mathbb{K}$. The following hold.

1. (Uniform boundedness) Let $\mathcal{A} \subseteq \mathscr{L}(X, Y)$.
   - (i) If $\mathcal{A}$ is pointwise bounded, then there is a real $C$ with $\lVert T \rVert_{\mathrm{op}} \le C$ for every $T \in \mathcal{A}$.
   - (ii) If there is no such $C$, then the set of all $x \in X$ for which $\{\lVert Tx \rVert_Y : T \in \mathcal{A}\}$ is not bounded above is dense in $X$.
   - (iii) If $(T_n)$ is a sequence in $\mathscr{L}(X, Y)$ and $(T_n x)$ converges in $Y$ for every $x \in X$, then $(\lVert T_n \rVert_{\mathrm{op}})$ is bounded, the function $T$ given by the limits belongs to $\mathscr{L}(X, Y)$, and $\lVert T \rVert_{\mathrm{op}} \le \liminf_{n \to \infty} \lVert T_n \rVert_{\mathrm{op}}$.
2. (From approximate to exact solutions) Let $T \in \mathscr{L}(X, Y)$, let $\eta > 0$ be real, and suppose
   $$
   B(0_Y, \eta) \subseteq \overline{T(B(0_X, 1))}.
   $$
   Then for every $y \in Y$ there is $x \in X$ with $Tx = y$ and $\lVert x \rVert_X \le (4/\eta) \lVert y \rVert_Y$. Hence $T$ is surjective and open, and $Y$ is a well-orderably separable Banach space. Completeness of $Y$ is not assumed.
3. (Open mapping) If $Y$ is a Banach space and $T \in \mathscr{L}(X, Y)$ is surjective, then $T$ is open, and there is a real $c \ge 0$ such that for every $y \in Y$ there is $x \in X$ with $Tx = y$ and $\lVert x \rVert_X \le c\, \lVert y \rVert_Y$. If $T$ is bijective, then $T^{-1} \in \mathscr{L}(Y, X)$.
4. (Closed range) Let $Y$ be a Banach space and $T \in \mathscr{L}(X, Y)$.
   - (i) $\operatorname{Ran} T$ is closed in $Y$ if and only if there is a real $c \ge 0$ such that for every $y \in \operatorname{Ran} T$ there is $x \in X$ with $Tx = y$ and $\lVert x \rVert_X \le c\, \lVert y \rVert_Y$.
   - (ii) If $T$ is injective, then $\operatorname{Ran} T$ is closed in $Y$ if and only if $T$ is bounded below.
5. (Closed graph) If $Y$ is also a well-orderably separable Banach space and $T : X \to Y$ is linear, then $T \in \mathscr{L}(X, Y)$ if and only if $\operatorname{Gr}(T)$ is closed in $X \times Y$.
6. (Separately continuous bilinear maps) Let $\beta : X \times Y \to Z$ be bilinear, that is, linear in each variable, and suppose that $\beta(x, y)$ is a bounded operator as a function of $y$ for each fixed $x \in X$ and as a function of $x$ for each fixed $y \in Y$. Then there is a real $C \ge 0$ with $\lVert \beta(x, y) \rVert_Z \le C\, \lVert x \rVert_X \lVert y \rVert_Y$ for all $x \in X$ and $y \in Y$.
7. (Direct sums of two closed subspaces) If $M$, $N$ are closed subspaces of $X$ and $X$ is the internal direct sum of $M$, $N$, then the map $P : X \to X$ sending $x$ to its $M$-component belongs to $\mathscr{L}(X)$.
8. (The separable case) If $X$ is a separable Banach space, then (1)–(4), (6) and (7) hold without the assumption on well-orderable separability; if $X$ and $Y$ are separable Banach spaces, so does (5).
:::

## 직관

[[uniform-boundedness-principle|고른 유계 원리]], [[open-mapping-theorem-for-bounded-operators|유계 작용소의 열린 사상 정리]], [[closed-graph-theorem|닫힌 그래프 정리]]는 가분 바나흐 공간에서 이미 배웠습니다. 이 항목은 같은 결론을 정렬 가분인 공간으로 넓힙니다. 그 증명에서 가분이 하는 일은 두 가지였습니다. 하나는 베어 범주 정리를 쓰게 해 주는 것이고, 다른 하나는 어림하는 해를 조밀한 수열에서 번호가 가장 작은 것으로 고르게 해 주는 것입니다. 앞의 것은 [[baire-category-in-well-orderably-separable-spaces|정렬 가분 공간의 베어 정리]]가, 뒤의 것은 정렬된 조밀한 집합의 가장 작은 원소가 대신합니다.

(2)를 따로 떼어 적은 까닭이 있습니다. 열린 사상 정리의 증명은 두 도막입니다. 앞 도막은 베어 정리로 "단위 공의 상의 폐포가 공을 포함한다"를 얻고, 뒤 도막은 여기서 폐포를 떼어 냅니다. 뒤 도막에는 공역의 완비성이 쓰이지 않습니다. 폐포가 공을 포함한다는 것을 베어 정리가 아닌 다른 길로 알게 되는 때가 있고, 그때 (2)를 바로 씁니다.

뒤 도막의 생각은 오차를 줄여 가는 것입니다. 방정식 $Tx = y$를 오차가 반이 되게 풀고, 남은 오차를 새 오른쪽 항으로 삼아 다시 풉니다. 해들의 크기가 반씩 줄어들므로 모두 더하면 정확한 해가 됩니다.

(6)과 (7)은 자주 쓰는 꼴입니다. (7)은 대수로 정한 사상이 연속인지를 묻는데, 공간을 나누는 두 조각이 닫혀 있다는 것만으로 답이 나옵니다.

## 증명

:::idea
(1)은 베어 정리로 고르게 유계인 공 하나를 찾는다. (2)는 오차를 반씩 줄이는 벡터를 정렬된 조밀한 집합의 가장 작은 원소로 정한다. (3)은 베어 정리로 (2)의 가정을 만든다. 나머지는 이 셋에서 나온다.
:::

:::hint
$F_n$을 모든 $T \in \mathcal{A}$에서 $\lVert Tx \rVert_Y \le n$인 $x$ 전체라 하면 $F_n$은 닫힌집합이다.
:::

:::hint
$y \ne 0_Y$일 때 $\lVert x \rVert_X < (2/\eta)\lVert y \rVert_Y$이고 $\lVert y - Tx \rVert_Y < \frac{1}{2}\lVert y \rVert_Y$인 $x$ 전체는 열린집합이다.
:::

:::hint
(7)에서는 $(m, n)$을 $m + n$으로 보내는 사상 $M \times N \to X$에 (3)을 쓴다.
:::

:::proof
$(D, \preceq)$를 $X$의 정렬된 조밀한 집합이라 하자. 바나흐 공간은 완비이므로 $X$에 [[baire-category-in-well-orderably-separable-spaces|정렬 가분 공간의 베어 정리]]를 쓸 수 있다.

**(1).** (ii) 자연수 $n$에 대하여
$$
\begin{aligned}
F_n = \{&x \in X : \text{모든 } T \in \mathcal{A} \\
&\text{에서 } \lVert Tx \rVert_Y \le n\}
\end{aligned}
$$
이라 하자. $F_n$은 닫힌집합들의 교집합이므로 닫힌집합이다($\mathcal{A} = \emptyset$이면 $F_n = X$이다). 말하는 벡터 전체의 집합은 $X - \bigcup \{F_n : n \in \mathbb{N}\}$이다. 이것이 조밀하지 않다고 하자. 그러면 공집합이 아닌 열린집합 $U \subseteq \bigcup \{F_n : n \in \mathbb{N}\}$이 있고, 베어 정리의 (2)에 의해 $B(a, r) \subseteq F_n$인 $n$, $a$, $r > 0$이 있다. 모든 $T \in \mathcal{A}$와 $x \in B(a, r)$에서 $\lVert Tx \rVert_Y \le n$이므로 고른 유계 원리의 (1)에 의해 모든 $T \in \mathcal{A}$에서 $\lVert T \rVert_{\mathrm{op}} \le n/r$이다. 따라서 (i)의 $C$가 있다.

(i) $\mathcal{A}$가 점마다 유계이면 (ii)의 집합은 공집합이고, $X \ne \emptyset$이므로 조밀하지 않다. (ii)에 의해 $C$가 있다.

(iii) 수렴하는 수열은 유계이므로 $\{T_n : n \in \mathbb{N}\}$은 점마다 유계이고, (i)에 의해 $(\lVert T_n \rVert_{\mathrm{op}})$은 유계이다. $T$는 극한의 계산에 의해 선형이다. $x \in X$라 하고 $l = \liminf_{n \to \infty} \lVert T_n \rVert_{\mathrm{op}}$라 하자. 실수 $\varepsilon > 0$과 자연수 $k$마다 $\lVert T_n \rVert_{\mathrm{op}} < l + \varepsilon$인 $n \ge k$가 있으므로, $\lVert T_n x \rVert_Y \le (l + \varepsilon) \lVert x \rVert_X$인 $n$이 $k$ 뒤에 언제나 있다. 닫힌 공에 무한히 많은 항이 드는 수열의 극한은 그 공에 들므로([[closed-set-and-limits|닫힌집합은 수렴하는 수열의 극한을 포함한다]]의 (3)) $\lVert Tx \rVert_Y \le (l + \varepsilon) \lVert x \rVert_X$이다. $\varepsilon$은 임의이므로 $\lVert Tx \rVert_Y \le l\, \lVert x \rVert_X$이다.

**(2).** $y \in Y$이고 $y \ne 0_Y$이면
$$
\begin{aligned}
U_y = \{&x \in X : \\
&\lVert x \rVert_X < \tfrac{2}{\eta} \lVert y \rVert_Y, \\
&\lVert y - Tx \rVert_Y < \tfrac{1}{2} \lVert y \rVert_Y\}
\end{aligned}
$$
라 하자. $T$와 노름이 연속이므로 $U_y$는 열린집합이다. $U_y \ne \emptyset$이다. 실제로 $\gamma = \eta\,(2\lVert y \rVert_Y)^{-1}$이라 하면 $\lVert \gamma y \rVert_Y = \eta/2 < \eta$이므로 가정과 [[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)에 의해 $\lVert \gamma y - Tx' \rVert_Y < \eta/8$인 $x' \in B(0_X, 1)$이 있다. $x = \gamma^{-1} x'$이라 하면 $\gamma^{-1} = 2\lVert y \rVert_Y/\eta$이므로 $\lVert x \rVert_X < (2/\eta)\lVert y \rVert_Y$이고 $\lVert y - Tx \rVert_Y < \frac{1}{4}\lVert y \rVert_Y$이다.

함수 $h : Y \to X$를 $y \ne 0_Y$이면 $h(y) = \min(D \cap U_y)$로, $h(0_Y) = 0_X$으로 정한다(정렬 가분 공간의 (2)). 모든 $y \in Y$에서
$$
\begin{gathered}
\lVert h(y) \rVert_X \le \tfrac{2}{\eta} \lVert y \rVert_Y, \\
\lVert y - Th(y) \rVert_Y \le \tfrac{1}{2} \lVert y \rVert_Y
\end{gathered}
$$
이다.

$y \in Y$라 하자. $y_1 = y$, $y_{j+1} = y_j - Th(y_j)$로 수열 $(y_j)$를 정한다([[recursion-theorem|재귀 정리]]). $\lVert y_j \rVert_Y \le 2^{-(j-1)} \lVert y \rVert_Y$이므로 $x_j = h(y_j)$는 $\lVert x_j \rVert_X \le 2^{-(j-1)} (2/\eta) \lVert y \rVert_Y$이다. [[absolutely-convergent-series-in-a-normed-space|노름공간의 절대수렴하는 급수]]의 (1)–(3)에 의해 $x_j$의 급수는 $X$에서 수렴하고 그 합 $x$는 $\lVert x \rVert_X \le (4/\eta) \lVert y \rVert_Y$이다. $T(x_1 + \dots + x_N) = y - y_{N+1}$이 $y$로 수렴하고 $T$는 연속이므로 $Tx = y$이다.

따라서 유계 작용소의 열린 사상 정리의 (1)의 (c)가 $c = 4/\eta$로 성립하고, $T$는 전사이며 열린 사상이다. 정렬 가분 공간의 (3)의 (ii)에 의해 $Y$는 정렬 가분이다. [[quotient-of-a-normed-space|노름공간의 몫]]의 (3)에 의해 $X/\operatorname{Ker} T$는 바나흐 공간이고, 같은 항목의 (2)의 $\widetilde{T} : X/\operatorname{Ker} T \to Y$는 전단사인 유계 작용소이다. $y = Tx$이고 $\lVert x \rVert_X \le (4/\eta)\lVert y \rVert_Y$이면 $\widetilde{T}^{-1}y$의 몫노름은 $\lVert x \rVert_X$ 이하이므로 $\widetilde{T}^{-1}$은 유계 작용소이다. 아래에서 어림되는 작용소와 닫힌 상의 (4)에 의해 $Y$는 바나흐 공간이다.

**(3).** 정렬 가분 공간의 (3)의 (ii)에 의해 $Y$는 정렬 가분이고, 바나흐 공간이므로 완비이다. $F_n = \overline{T(B(0_X, n))}$이라 하자. $T$가 전사이므로 $\bigcup \{F_n : n \in \mathbb{N}\} = Y$이고, 베어 정리의 (2)에 의해 $B(y_0, \eta) \subseteq F_n$인 자연수 $n$과 $y_0 \in Y$와 $\eta > 0$이 있다.

$B(0_Y, \eta) \subseteq F_n$이다. $\lVert y \rVert_Y < \eta$이고 $\delta > 0$이라 하자. $y_0 + y$와 $y_0 - y$가 $F_n$에 들므로 $\lVert (y_0 + y) - Tx_1 \rVert_Y < \delta$, $\lVert (y_0 - y) - Tx_2 \rVert_Y < \delta$인 $x_1, x_2 \in B(0_X, n)$이 있다. $x = \frac{1}{2}(x_1 - x_2)$는 $B(0_X, n)$에 들고 $\lVert y - Tx \rVert_Y < \delta$이다. $\delta$는 임의이므로 $y \in F_n$이다.

$1/n$배를 하면 $B(0_Y, \eta/n) \subseteq \overline{T(B(0_X, 1))}$이다. (2)에 의해 $T$는 열린 사상이고 $c = 4n/\eta$가 있다. $T$가 전단사이면 $Tx = y$인 $x$는 $T^{-1}y$뿐이므로 $\lVert T^{-1}y \rVert_X \le c\, \lVert y \rVert_Y$이고, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)에 의해 $T^{-1}$은 선형이다.

**(4).** (i) $R = \operatorname{Ran} T$가 닫힌집합이면 바나흐 공간의 (3)의 (i)에 의해 $R$는 바나흐 공간이다. $T$를 $R$로의 사상으로 보고 (3)을 쓴다. 거꾸로 그런 $c$가 있다고 하자. $\widetilde{T} : X/\operatorname{Ker} T \to Y$는 (2)의 증명에서처럼 모든 $\xi$에서 $\lVert \xi \rVert_{X/\operatorname{Ker} T} \le c\, \lVert \widetilde{T}\xi \rVert_Y$이므로 상수 $(c + 1)^{-1}$로 아래에서 어림된다. $X/\operatorname{Ker} T$는 바나흐 공간이므로 아래에서 어림되는 작용소와 닫힌 상의 (3)에 의해 $\operatorname{Ran} \widetilde{T} = \operatorname{Ran} T$는 닫힌집합이다.

(ii) $T$가 단사이면 $y = Tx$의 해는 $x$뿐이므로 (i)의 조건은 모든 $x$에서 $\lVert x \rVert_X \le c\, \lVert Tx \rVert_Y$라는 것이다. 이것은 $T$가 아래에서 어림된다는 것과 같다.

**(5).** $T$가 유계 작용소이면 닫힌 그래프 정리의 (3)의 (i)에 의해 그래프는 닫혀 있다. 이것에는 가정이 필요 없다. 거꾸로 $G = \operatorname{Gr}(T)$가 닫힌집합이라 하자. 바나흐 공간의 (5)와 정렬 가분 공간의 (4)에 의해 $X \times Y$는 정렬 가분인 바나흐 공간이고, [[closed-sets-selection-theorem|닫힌집합에서 고르는 함수]]의 (4)에 의해 $G$도 그렇다. 닫힌 그래프 정리의 (1)에 의해 $(x, Tx)$를 $x$로 보내는 $p : G \to X$는 전단사인 유계 작용소이고 $(x, Tx)$를 $Tx$로 보내는 $q : G \to Y$는 유계 작용소이며 $T = q \circ p^{-1}$이다. (3)에 의해 $p^{-1}$은 유계 작용소이다.

**(6).** $\lVert y \rVert_Y \le 1$인 $y \in Y$마다 $x$를 $\beta(x, y)$로 보내는 작용소를 $T_y \in \mathscr{L}(X, Z)$라 하고 $\mathcal{A}$를 그 전체라 하자. $x \in X$를 고정하면 $y$의 함수 $\beta(x, y)$가 유계 작용소이므로 $\lVert T_y x \rVert_Z$는 그 작용소 노름 이하이다. 따라서 $\mathcal{A}$는 점마다 유계이고, (1)의 (i)에 의해 모든 $T_y$의 노름이 $C$ 이하인 실수 $C \ge 0$이 있다. $y = 0_Y$이면 부등식은 분명하고, $y \ne 0_Y$이면 $\lVert y \rVert_Y^{-1} y$에서의 부등식에 $\lVert y \rVert_Y$를 곱한다.

**(7).** 닫힌집합에서 고르는 함수의 (4)에 의해 $M$과 $N$은 정렬 가분인 바나흐 공간이고, (5)의 증명에서처럼 $M \times N$도 그렇다. $(m, n)$을 $m + n$으로 보내는 $s : M \times N \to X$는 노름이 $2$ 이하인 유계 작용소이고, 내부 직합의 뜻에 의해 전단사이다. (3)에 의해 $s^{-1}$은 유계 작용소이고, $P$는 $s^{-1}$과 첫째 성분을 취하는 사상과 포함 $M \to X$의 합성이다.

**(8).** 정렬 가분 공간의 (1)의 (i)이다.
:::

## 예시와 반례

:::example[주어진 급수로 정해지는 수열]
$y$가 $\mathbb{K}$의 수열이고, 모든 $x \in \mathrm{c}_0(\mathbb{N})$에서 $x(n)y(n)$의 급수가 수렴한다고 합시다. $T_N x = \sum_{n=1}^{N} x(n) y(n)$은 $\mathrm{c}_0(\mathbb{N})$ 위의 유계 범함수이고 노름은 $\sum_{n=1}^{N} |y(n)|$입니다. (1)의 (iii)에 의해 이 노름들이 유계이므로 $y \in \ell^1(\mathbb{N})$입니다. 수렴한다는 말만으로 절대합가능하다는 것이 나왔습니다.
:::

:::counterexample[완비가 아니면 변수마다 연속인 것으로 모자라다]
$X = Y = \mathrm{c}_{00}(\mathbb{N})$에 상한의 노름을 주고 $\beta(x, y) = \sum_n x(n) y(n)$이라 합시다. $y$를 고정하면 $|\beta(x, y)| \le \lVert x \rVert_\infty \sum_n |y(n)|$이고 오른쪽의 합은 유한합입니다. $x$를 고정해도 같습니다. 그러나 처음 $N$개의 좌표가 $1$이고 나머지가 $0$인 벡터를 $u_N$이라 하면 $\lVert u_N \rVert_\infty = 1$이고 $\beta(u_N, u_N) = N$입니다. 따라서 (6)의 $C$가 없습니다.
:::

:::counterexample[공역이 완비가 아니면 역이 유계가 아닐 수 있다]
$X = \ell^1(\mathbb{N})$이라 하고, 같은 벡터공간에 $\ell^2$의 노름을 준 것을 $Y$라 합시다. $x$를 $x$로 보내는 사상 $X \to Y$는 전단사인 유계 작용소입니다. 위의 $u_N$은 $X$에서 노름이 $N$이고 $Y$에서 노름이 $\sqrt{N}$이므로 역은 유계가 아닙니다. (3)에서 $Y$가 바나흐 공간이라는 가정을 뺄 수 없습니다. (2)의 가정도 성립하지 않습니다.
:::

## 확인 질문

:::check[(2)의 가정에서 $B(0_X, 1)$의 상이 아니라 상의 폐포를 쓴 것이 왜 쓸모 있는가?]
상이 공을 포함한다는 것은 정확한 해가 있다는 말이고, 폐포가 공을 포함한다는 것은 어림하는 해가 있다는 말입니다. 어림하는 해가 훨씬 찾기 쉽습니다. 베어 정리도, 볼록집합을 범함수로 가르는 정리도 닫힌집합에 대한 것이어서 폐포에 대한 정보를 줍니다.
:::

:::check[(7)에서 $N$이 닫힌집합이라는 가정은 필요한가?]
필요합니다. $P$가 유계 작용소이면 $N = \operatorname{Ker} P$는 닫힌집합입니다. 따라서 $N$이 닫힌집합이 아니면 $P$는 유계 작용소일 수 없습니다. $M$도 $i_X - P$의 핵이므로 마찬가지입니다.
:::
