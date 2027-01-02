---
title: 완전유계 집합의 폐포와 콤팩트 작용소
title_en: Totally Bounded Sets, Compact Closures and Compact Operators
aliases: [상대콤팩트 집합, 콤팩트 작용소와 수열, 콤팩트 작용소와 약한 수렴, relatively compact set, completely continuous operator]
kind: theorem
field: functional-analysis
msc: ["47B07", "46B50", "54E45"]
level: grad
summary: 완비 거리공간에서 완전유계인 수열은 수렴하는 부분수열을 갖고, 그 첨자열은 수열만으로 정해진다. 공간이 정렬 가분이면 완전유계인 집합의 폐포는 콤팩트이다. 이것으로 콤팩트 작용소를 상의 폐포로, 유계 수열의 상으로, 약하게 수렴하는 수열의 상으로 판정하고, 판정마다 어떤 가정이 쓰이는지 가른다.
requires: [normed-space, complete-metric-space, totally-bounded, compact-space, interior-and-closure, subsequence, well-orderably-separable-space, separable-normed-space, space-of-bounded-operators, compact-operator, norm-preserving-extension-theorem, bidual-and-reflexive-space, weak-and-weak-star-topology, recursion-theorem, closed-sets-selection-theorem, weakly-bounded-sets-are-bounded, metrizability-of-the-dual-ball, schur-property-of-l1]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "4.1.2, 콤팩트 작용소의 정의 (p.94), Exercise 4.1 (p.94), Theorem 4.1 과 증명 (pp.94–95), Theorem 4.2 (p.95)"
    checked: original
    note: "(4)의 근거이다. 출처는 단위 공의 상이 콤팩트인 것으로 콤팩트 작용소를 정하고, 공간은 바나흐 공간이다. Exercise 4.1 은 ℓ² 의 곱셈 작용소가 콤팩트인 것과 곱하는 수열이 0 으로 가는 것이 같다는 문제이고, '좌표를 줄이는 작용소'가 그 한 경우이다. Theorem 4.2 는 반사적인 공간에서의 역이고, 출처의 증명은 첫 문장의 중간에서 끊겨 있다. 이 항목은 부분수열로 모순을 얻는 출처의 논법 대신 유한 개의 범함수로 노름을 어림하고, 역에는 쌍대공간이 가분이라는 가정을 드러낸다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2.2.5 (p.6)"
    checked: original
    note: "완비이고 완전유계인 거리공간이 콤팩트라는 것이 ZF 에서 증명되지 않는다는 사실의 근거이다. 출처는 그 증명을 다른 문헌에 맡긴다. 이 항목이 (2)의 (ii)에서 정렬 가분을 가정하는 까닭이다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "isCompactOperator_iff_isCompact_closure_image_closedBall (Analysis/Normed/Operator/Compact/Basic.lean:192)"
    checked: original
    note: "(3)의 (ii)에 해당하는 형식 진술이다. 거기서는 영벡터의 어떤 근방의 상이 콤팩트 집합에 들어가는 것으로 콤팩트 작용소를 정한다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "7.1.1–7.1.3 (p.32)"
    checked: original
    note: "콤팩트 작용소의 여러 정의가 선택 공리 없이는 서로 같지 않을 수 있다고 적고, 유계집합의 상이 완전유계라는 것을 정의로 삼는다. 힐베르트 공간에서만 다룬다. (2)와 (3)이 정렬 가분을 가정하는 까닭과 관계가 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$, 노름공간, 닫힌 공 $C(x, r)$는 [[normed-space|노름공간]], 완비는 [[complete-metric-space|완비 거리공간]], 완전유계는 [[totally-bounded|완전유계]], 콤팩트 부분집합은 [[compact-space|콤팩트 공간]], 폐포는 [[interior-and-closure|내부와 폐포]], 첨자열은 [[subsequence|부분수열]]의 것이다. 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], 가분은 [[separable-normed-space|가분 거리공간과 가분 노름공간]], $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 콤팩트 작용소는 [[compact-operator|콤팩트 작용소]], 쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 반사적이라는 말은 [[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]], 약하게 수렴한다는 말은 [[weak-and-weak-star-topology|약위상과 약\*위상]]의 것이다.

$(M, d)$는 거리공간, $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이고 $K \in \mathscr{L}(X, Y)$이며 $C = C(0_X, 1)$이다. 다음이 성립한다.

1. (완전유계인 수열) $M$이 완비이고 $(x_n)$이 $M$의 수열이며 $\{x_n : n \in \mathbb{N}\}$이 완전유계이면 $(x_n)$은 수렴하는 부분수열을 갖는다. 그 첨자열은 $(x_n)$으로 정해진다. $M$의 정렬 가분은 가정하지 않는다.
2. (폐포) $S \subseteq M$이라 하자.
   - (i) $\overline{S}$가 콤팩트이면 $S$는 완전유계이다. $M$에 대한 가정은 없다.
   - (ii) $M$이 완비이고 정렬 가분이면, $S$가 완전유계인 것은 정확히 $\overline{S}$가 콤팩트일 때이다.
   - (iii) $M$이 완비이고 정렬 가분이며 $S$가 공집합이 아닌 완전유계 집합이면 $\overline{S}$는 가분이다.
3. (콤팩트 작용소의 판정)
   - (i) $Y$가 완비이고 $K$가 콤팩트 작용소이면, $X$의 모든 유계 수열 $(x_n)$에서 $(Kx_n)$은 수렴하는 부분수열을 갖는다. 그 첨자열은 $(Kx_n)$으로 정해진다.
   - (ii) $Y$가 완비이고 정렬 가분이면, $K$가 콤팩트 작용소인 것은 정확히 $\overline{K(C)}$가 콤팩트일 때이다.
   - (iii) $X$가 정렬 가분이고, $X$의 모든 유계 수열 $(x_n)$에서 $(Kx_n)$이 수렴하는 부분수열을 가지면, $K$는 콤팩트 작용소이다.
4. (약하게 수렴하는 수열) $X$가 정렬 가분이라 하자. $Y$에 대한 가정은 없다.
   - (i) $K$가 콤팩트 작용소이고 $X$의 수열 $(x_n)$이 $x$로 약하게 수렴하면 $\lVert Kx_n - Kx \rVert_Y$는 $0$으로 수렴한다.
   - (ii) $X$가 반사적이고 $X'$이 가분이면, $K$가 콤팩트 작용소인 것은 정확히 $X$의 약하게 수렴하는 모든 수열 $(x_n)$에서 $(Kx_n)$이 $Y$에서 노름으로 수렴할 때이다.
5. (가분인 경우) (2)의 $M$, (3)의 (ii)의 $Y$, (3)의 (iii)과 (4)의 $X$가 가분이면 정렬 가분이라는 가정을 따로 두지 않아도 된다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, the closed balls $C(x, r)$, completeness, total boundedness, compact subsets, closures, index sequences, well-orderable separability, separability, $\mathscr{L}(X, Y)$, compact operators, the dual space $X'$, reflexivity, and weak convergence are as in the corresponding entries.

Let $(M, d)$ be a metric space, $X$ and $Y$ normed spaces over $\mathbb{K}$, $K \in \mathscr{L}(X, Y)$, and $C = C(0_X, 1)$. The following hold.

1. (Totally bounded sequences) If $M$ is complete, $(x_n)$ is a sequence in $M$, and $\{x_n : n \in \mathbb{N}\}$ is totally bounded, then $(x_n)$ has a convergent subsequence. Its index sequence is determined by $(x_n)$. Well-orderable separability of $M$ is not assumed.
2. (Closures) Let $S \subseteq M$.
   - (i) If $\overline{S}$ is compact, then $S$ is totally bounded. Nothing is assumed about $M$.
   - (ii) If $M$ is complete and well-orderably separable, then $S$ is totally bounded if and only if $\overline{S}$ is compact.
   - (iii) If $M$ is complete and well-orderably separable and $S$ is a nonempty totally bounded set, then $\overline{S}$ is separable.
3. (Criteria for compact operators)
   - (i) If $Y$ is complete and $K$ is a compact operator, then for every bounded sequence $(x_n)$ in $X$ the sequence $(Kx_n)$ has a convergent subsequence. Its index sequence is determined by $(Kx_n)$.
   - (ii) If $Y$ is complete and well-orderably separable, then $K$ is a compact operator if and only if $\overline{K(C)}$ is compact.
   - (iii) If $X$ is well-orderably separable and $(Kx_n)$ has a convergent subsequence for every bounded sequence $(x_n)$ in $X$, then $K$ is a compact operator.
4. (Weakly convergent sequences) Let $X$ be well-orderably separable. Nothing is assumed about $Y$.
   - (i) If $K$ is a compact operator and a sequence $(x_n)$ in $X$ converges weakly to $x$, then $\lVert Kx_n - Kx \rVert_Y$ converges to $0$.
   - (ii) If $X$ is reflexive and $X'$ is separable, then $K$ is a compact operator if and only if $(Kx_n)$ converges in norm in $Y$ for every weakly convergent sequence $(x_n)$ in $X$.
5. (The separable case) If $M$ in (2), $Y$ in (3)(ii), and $X$ in (3)(iii) and (4) are separable, the assumption of well-orderable separability need not be made.
:::

## 직관

콤팩트 작용소는 단위 공을 "거의 유한한" 집합으로 보내는 작용소입니다. 얼마나 작은 자로 재더라도 그 자로는 유한 개의 점과 구별되지 않습니다. 이 항목은 같은 성질을 세 가지 다른 말로 옮깁니다. 상의 폐포가 콤팩트라는 것, 유계 수열을 보내면 수렴하는 부분수열이 생긴다는 것, 약하게만 수렴하던 수열이 노름으로 수렴하게 된다는 것입니다.

보통은 세 가지가 같다고 한 줄로 말합니다. 그 한 줄에는 점을 무한히 여러 번 고르는 일이 들어 있습니다. 여기서는 고르는 일을 모두 규칙으로 바꿉니다. 수열이 이미 주어져 있으면 공의 중심을 수열의 항에서 번호가 가장 작은 것으로 고르면 되므로 공간이 정렬 가분이라고 가정할 까닭이 없습니다. 수열 없이 집합만 있을 때에는 중심을 고를 곳이 필요하고, 정렬된 조밀한 집합이 그 일을 합니다.

약하게 수렴하는 수열이 좋아지는 까닭은 이렇습니다. 상이 완전유계이면 그 안의 벡터의 크기를 유한 개의 범함수로 거의 정확히 잴 수 있습니다. 약한 수렴은 범함수마다 수렴한다는 말이므로, 유한 개의 범함수에서는 한꺼번에 작아집니다.

## 증명

:::idea
(1)은 반지름 $1/k$인 공 가운데 무한히 많은 항이 드는 것을 번호가 가장 작은 것으로 골라 첨자의 집합을 줄여 간다. (2)의 (ii)도 같은 길인데, 중심은 폐포의 정렬된 조밀한 집합의 유한열에서 고른다. (4)의 (i)는 유한 개의 범함수로 노름을 어림한다.
:::

:::hint
(1)에서 $k$마다 처음 몇 개의 항을 중심으로 하는 반지름 $1/k$인 공들이 모든 항을 덮는다. 그런 개수 가운데 가장 작은 것을 쓰면 고를 것이 없다.
:::

:::hint
(3)의 (iii)에서, 콤팩트가 아니면 이미 뽑은 점들의 상에서 $\varepsilon/2$보다 멀리 가는 점 전체가 공집합이 아닌 열린집합이다.
:::

:::hint
(4)의 (i)에서 $y_n = K(x_n - x)$라 하고, $\{y_n\}$을 덮는 유한 개의 공의 중심마다 노름을 재는 범함수를 하나씩 잡는다.
:::

:::proof
**(1).** $k$를 자연수라 하자. 완전유계의 (3)에 의해 중심이 $\{x_n : n \in \mathbb{N}\}$의 점인 유한 개의 반지름 $1/k$인 열린 공이 모든 $x_n$을 덮는다. 그 중심은 모두 처음 몇 개의 항 가운데 있으므로, $x_1, \dots, x_m$을 중심으로 하는 반지름 $1/k$인 열린 공들이 모든 $x_n$을 덮는 자연수 $m$이 있다. 그 가운데 가장 작은 것을 $m_k$라 하자.

$A_0 = \mathbb{N}$으로 두고 $k \ge 1$에서 차례로 정한다([[recursion-theorem|재귀 정리]]). $A_{k-1}$이 무한집합이면 $A_{k-1}$은 유한 개의 집합 $\{n \in A_{k-1} : d(x_n, x_i) < 1/k\}$($1 \le i \le m_k$)의 합집합이므로 그 가운데 무한집합이 있다. 그런 $i$ 가운데 가장 작은 것을 $i_k$라 하고
$$
\begin{aligned}
&A_k = \{n \in A_{k-1} : \\
&\qquad d(x_n, x_{i_k}) < 1/k\}
\end{aligned}
$$
라 한다. $n_0 = 0$으로 두고, $A_k$의 원소 가운데 $n_{k-1}$보다 큰 것 중에서 가장 작은 것을 $n_k$라 한다. $(n_k)$는 첨자열이고 $(x_n)$만으로 정해졌다. $k \le l$이면 $n_k$와 $n_l$은 모두 $A_k$의 원소이므로 $d(x_{n_k}, x_{n_l}) < 2/k$이다. 따라서 $(x_{n_k})$는 코시 수열이고 $M$이 완비이므로 수렴한다.

**(2).** (i) 완전유계의 (4)에 의해 $\overline{S}$는 완전유계이고, (2)에 의해 그 부분집합 $S$도 완전유계이다.

(ii)와 (iii). $S$가 완전유계라 하고 $F = \overline{S}$라 하자. 완전유계의 (2)에 의해 $F$는 완전유계이다. $F = \emptyset$이면 $F$는 콤팩트이므로 $F \ne \emptyset$이라 하자. [[closed-sets-selection-theorem|닫힌집합에서 고르는 함수]]의 (3)에 의해 $F$는 정렬 가분이다. $(E, \preceq)$를 $F$의 정렬된 조밀한 집합이라 하자. 정렬 가분 공간의 (4)에 의해 $E$의 원소의 유한열 전체의 집합 위에 정렬 순서가 있으므로 그것을 하나 정해 둔다. 자연수 $k$마다 중심이 $F$의 점이고 반지름이 $1/(2k)$인 유한 개의 열린 공이 $F$를 덮고, 그 중심마다 거리가 $1/(2k)$보다 작은 $E$의 점이 있다. 따라서 그 항들을 중심으로 하는 반지름 $1/k$인 열린 공들이 $F$를 덮는 $E$의 유한열이 있다. 그런 유한열 가운데 가장 작은 것을 $s_k$라 하자.

*가분.* $s_k$의 항을 $k = 1, 2, \dots$의 차례로 이어 붙이면 $E$의 수열이 된다. $F \ne \emptyset$이므로 모든 $s_k$는 빈 열이 아니고, 이 수열은 무한하다. $F$의 모든 점은 $s_k$의 어떤 항과의 거리가 $1/k$보다 작으므로 이 수열은 $F$에서 조밀하다. 이것이 (iii)이다.

*콤팩트.* $\mathcal{U}$를 합집합이 $F$를 포함하는 $M$의 열린집합들의 집합족이라 하고, $\mathcal{U}$의 어떤 유한 부분족도 $F$를 덮지 않는다고 하자. $F_0 = F$로 둔다. $F_{k-1}$이 $\mathcal{U}$의 유한 부분족으로 덮이지 않으면, $F_{k-1}$은 $s_k$의 항을 중심으로 하는 반지름 $1/k$인 열린 공과 $F_{k-1}$의 교집합 유한 개의 합집합이므로, 그 교집합 가운데 $\mathcal{U}$의 유한 부분족으로 덮이지 않는 것이 있다. 그렇게 되는 항 가운데 번호가 가장 작은 것을 $y_k$라 하고
$$
F_k = F_{k-1} \cap B(y_k, 1/k)
$$
라 한다. $F_k$는 유한 부분족으로 덮이지 않으므로 공집합이 아니다. $k \le l$이면 $F_l$의 점은 $y_k$와의 거리가 $1/k$보다 작고 $y_l$과의 거리가 $1/l$보다 작으므로
$$
d(y_k, y_l) < \frac{1}{k} + \frac{1}{l}
$$
이다. 따라서 $(y_k)$는 코시 수열이고, 어떤 $z \in M$으로 수렴하며 $d(y_k, z) \le 1/k$이다. 모든 $y_k$가 닫힌집합 $F$의 점이므로 $z \in F$이다. $z \in U$인 $U \in \mathcal{U}$가 있고, $B(z, r) \subseteq U$인 실수 $r > 0$이 있다. $2/k < r$이면 $F_k \subseteq B(y_k, 1/k) \subseteq B(z, r) \subseteq U$이므로 $F_k$는 $\mathcal{U}$의 원소 하나로 덮인다. 모순이다. 콤팩트 공간의 (3)에 의해 $F$는 콤팩트이다.

거꾸로 $\overline{S}$가 콤팩트이면 (i)에 의해 $S$는 완전유계이다.

**(3).** (i) $\{x_n : n \in \mathbb{N}\}$이 유계이므로 $\{Kx_n : n \in \mathbb{N}\}$은 완전유계이다. (1)을 $Y$의 수열 $(Kx_n)$에 쓴다.

(ii) 콤팩트 작용소의 (1)에 의해 $K$가 콤팩트 작용소인 것은 정확히 $K(C)$가 완전유계일 때이고, (2)의 (ii)에 의해 이것은 정확히 $\overline{K(C)}$가 콤팩트일 때이다.

(iii) $K$가 콤팩트 작용소가 아니라 하자. 콤팩트 작용소의 (1)의 (c)에 의해 실수 $\varepsilon > 0$이 있어, $C$의 어떤 유한 부분집합 $G$에 대해서도 모든 $g \in G$에서 $\lVert Kx - Kg \rVert_Y \ge \varepsilon$인 $x \in C$가 있다. $(D, \preceq)$를 $X$의 정렬된 조밀한 집합이라 하고 $B = B(0_X, 1)$이라 하자. $B$의 점 $x_1, \dots, x_{n-1}$이 정해졌을 때
$$
\begin{aligned}
&U_n = \{x \in B : \text{모든 } j < n \text{에서} \\
&\qquad \lVert Kx - Kx_j \rVert_Y > \varepsilon/2\}
\end{aligned}
$$
라 하자. $K$가 연속이므로 $U_n$은 열린집합이다. $U_n$은 공집합이 아니다. 실제로 모든 $j < n$에서 $\lVert Kx - Kx_j \rVert_Y \ge \varepsilon$인 $x \in C$가 있고, $0 < t < 1$이면 $tx \in B$이며
$$
\begin{aligned}
&\lVert K(tx) - Kx_j \rVert_Y \\
&\quad \ge \varepsilon - (1 - t) \lVert Kx \rVert_Y
\end{aligned}
$$
이므로 $t$가 $1$에 충분히 가까우면 $tx \in U_n$이다. $x_n = \min(D \cap U_n)$이라 한다. 정렬 가분 공간의 (2)에 의해 이 최소 원소가 있다. 이렇게 재귀적으로 정한 수열 $(x_n)$은 유계이고, $m \ne n$이면 $\lVert Kx_m - Kx_n \rVert_Y > \varepsilon/2$이므로 $(Kx_n)$의 어떤 부분수열도 코시 수열이 아니다. 따라서 수렴하는 부분수열이 없다.

**(4).** (i) [[weakly-bounded-sets-are-bounded|범함수마다 유계인 집합]]의 (3)에 의해 $(x_n)$은 유계이다. $y_n = K(x_n - x)$라 하면 $K$가 콤팩트 작용소이므로 $\{y_n : n \in \mathbb{N}\}$은 완전유계이다. $X_0$을 $x$와 모든 $x_n$이 생성하는 $X$의 부분공간, $Y_0 = K(X_0)$이라 하자. 정렬 가분 공간의 (5)에 의해 $X_0$은 정렬 가분이고, (3)의 (ii)에 의해 $Y_0$도 정렬 가분이다.

$\psi \in Y_0'$이면 $|\psi(y_n)|$은 $0$으로 수렴한다. 실제로 $u$를 $\psi(Ku)$로 보내는 $X_0$ 위의 유계 범함수는 노름을 지키는 연장과 쌍대공간의 (2)에 의해 어떤 $\varphi \in X'$의 제한이고, $\psi(y_n) = \varphi(x_n - x)$이다.

$\varepsilon > 0$을 실수라 하자. 완전유계의 (3)에 의해 $\{y_n : n \in \mathbb{N}\}$의 유한 부분집합 $G$가 있어 모든 $n$에서 $\lVert y_n - g \rVert_Y < \varepsilon$인 $g \in G$가 있다. $G$는 유한집합이므로 $g \in G$마다 $\lVert \psi_g \rVert_{\mathrm{op}} \le 1$이고 $\psi_g(g) = \lVert g \rVert_Y$인 $\psi_g \in Y_0'$을 하나씩 잡을 수 있다. $g \ne 0_Y$이면 노름을 지키는 연장과 쌍대공간의 (3)의 (i)에서 얻고, $g = 0_Y$이면 영사상을 쓴다. $\lVert y_n - g \rVert_Y < \varepsilon$이면
$$
\begin{aligned}
\lVert y_n \rVert_Y &\le \varepsilon + \lVert g \rVert_Y = \varepsilon + |\psi_g(g)| \\
&\le 2\varepsilon + |\psi_g(y_n)|
\end{aligned}
$$
이다. 따라서 모든 $n$에서 $\lVert y_n \rVert_Y \le 2\varepsilon + \max_{g \in G} |\psi_g(y_n)|$이다. $G$가 유한집합이므로 $n$이 충분히 크면 오른쪽은 $3\varepsilon$보다 작다.

(ii) $K$가 콤팩트 작용소이면 (i)에 의해 그렇다. 거꾸로 약하게 수렴하는 모든 수열의 상이 노름으로 수렴한다고 하고 $(x_n)$을 $X$의 유계 수열이라 하자. [[metrizability-of-the-dual-ball|쌍대 단위 공의 거리와 부분수열]]의 (4)에 의해 $(x_n)$은 약하게 수렴하는 부분수열을 갖고, 그 상은 노름으로 수렴한다. (3)의 (iii)에 의해 $K$는 콤팩트 작용소이다.

**(5).** 정렬 가분 공간의 (1)의 (i)에 의해 가분인 공간은 정렬 가분이다.
:::

## 예시와 반례

:::example[좌표를 줄이는 작용소]
$\ell^2(\mathbb{N})$에서 $n$번째 좌표에 $1/n$을 곱하는 작용소를 $K$라 합시다. [[compact-operator|콤팩트 작용소]]의 (9)에 의해 $K$는 콤팩트입니다. 수열 $(e_n)$은 $0$으로 약하게 수렴하지만 $\lVert e_n \rVert = 1$입니다. 상에서는 $\lVert Ke_n \rVert = 1/n$이어서 노름으로 수렴합니다. (4)의 (i)가 말하는 일입니다.
:::

:::counterexample[완비가 아니면 부분수열이 없을 수 있다]
$X = \mathrm{c}_{00}(\mathbb{N})$에 $\ell^2$의 노름을 주고, $n$번째 좌표에 $1/n$을 곱하는 사상을 $K : X \to X$라 합시다. [[compact-operator|콤팩트 작용소]]의 (4)와 (9)에 의해 $K$는 콤팩트입니다. $x_N = \sum_{n=1}^{N} 2^{-n} e_n$으로 정한 수열은 유계이고 $(Kx_N)$은 $\ell^2(\mathbb{N})$에서 $n$번째 좌표가 $2^{-n}/n$인 벡터로 수렴합니다. 이 벡터는 $0$이 아닌 좌표가 무한히 많아 $X$에 들지 않습니다. 따라서 $(Kx_N)$은 $X$에서 수렴하는 부분수열을 갖지 않습니다. (3)의 (i)에서 공역이 완비라는 가정이 필요합니다.
:::

:::counterexample[약하게 수렴하는 수열만으로는 모자란 공간]
$X = Y = \ell^1(\mathbb{N})$이고 $K$가 항등함수라 합시다. [[schur-property-of-l1|슈어 성질]]의 (1)에 의해 $\ell^1(\mathbb{N})$에서 약하게 수렴하는 수열은 모두 노름으로 수렴합니다. 그러나 무한차원 공간의 항등함수는 콤팩트 작용소가 아닙니다. $\ell^1(\mathbb{N})$은 가분이므로, (4)의 (ii)에서 반사적이고 쌍대공간이 가분이라는 가정을 통째로 뺄 수는 없습니다.
:::

## 확인 질문

:::check[$S = \emptyset$이면 (2)는 무엇을 말하는가?]
공집합은 완전유계이고 그 폐포인 공집합은 콤팩트입니다. (ii)는 성립합니다. (iii)에서는 공집합을 뺐습니다. 이 사이트의 뜻으로 가분인 공간에는 조밀한 수열이 있어야 하는데, 공집합으로 가는 수열은 없기 때문입니다.
:::

:::check[(1)의 증명에서 공의 중심을 공간의 아무 점에서나 고르면 무엇이 문제인가?]
$k$마다 중심의 유한집합을 하나씩 골라야 하고, 그것을 모든 $k$에서 한꺼번에 하는 규칙을 따로 대야 합니다. 중심을 수열의 항으로 제한하면 "처음 $m$개의 항이면 된다"는 가장 작은 $m$을 쓸 수 있어서 고를 것이 없어집니다.
:::
