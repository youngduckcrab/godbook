---
title: ℝⁿ 의 하이네–보렐 정리
title_en: Heine–Borel Theorem in ℝⁿ
aliases: [하이네-보렐 정리, ℝⁿ 의 콤팩트 집합, 닫힌 상자, ℝⁿ 의 볼차노–바이어슈트라스 정리, Heine–Borel theorem, Bolzano–Weierstrass theorem in ℝⁿ]
kind: theorem
field: real-analysis
msc: ["54D30", "26B99"]
level: undergrad
summary: ℝⁿ 의 닫힌 상자, 곧 모든 성분의 절댓값이 r 이하인 점 전체는 콤팩트이다. 그래서 ℝⁿ 의 부분집합이 콤팩트인 것은 정확히 닫혀 있고 유계일 때이고, 공집합이 아닌 콤팩트 집합 위의 연속 실함수는 최댓값과 최솟값을 가지며, ℝⁿ 의 유계인 수열은 수렴하는 부분수열을 갖는다.
requires: [set, subset, function, image-and-preimage, cartesian-product, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, mathematical-induction, interval, real-function-space, vector-space-basic-properties, standard-basis, norm-in-inner-product-space, metric-space, open-ball, open-set-in-metric-space, topology-examples, metric-subspace-topology, continuous-map, continuity-in-metric-spaces, compact-space, closed-interval-is-compact, closed-subset-of-compact, compact-metric-closed-and-bounded, extreme-value-theorem-for-compact-spaces, sequence-in-a-space, bounded-sequence-in-metric-space, compact-metric-space-sequences, continuity-criteria, archimedean-property, euclidean-metric-on-rn, rn-identifications-and-concatenation, continuity-of-maps-into-rn]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: "7.4절 7.4.2소절 Compactness, Definition 7.4.7 (p.280), Proposition 7.4.9 (p.280), Theorem 7.4.11 (p.282), Example 7.4.12, Proposition 7.4.13, Theorem 7.4.14 와 증명 (pp.284–285); 7.4.3소절 연습문제 7.4.5 (p.285), 연습문제 7.4.14 (p.286); 7.5절 7.5.2소절 Compactness and continuity, Theorem 7.5.6 (p.290)"
    checked: original
    note: "출처 Theorem 7.4.14(p.284)는 'A closed bounded subset K ⊂ ℝⁿ is compact' 이고, 뒤 문단에서 ℝⁿ 의 부분집합이 콤팩트인 것은 정확히 닫혀 있고 유계일 때라고 적는다(거꾸로는 Proposition 7.4.9). 출처의 콤팩트는 이 사이트와 같은 열린 덮개의 정의(Definition 7.4.7)이지만, 증명은 Theorem 7.4.11(p.282: 거리공간에서 콤팩트인 것은 정확히 모든 수열이 그 집합의 점으로 수렴하는 부분수열을 가질 때)로 수열의 말로 바꾼 뒤, n = 2 에서 부분수열의 부분수열을 잡고 일반 n 은 연습문제 7.4.5 로 둔다. 이 사이트는 수열 판정의 '모든 수열이 수렴하는 부분수열을 가지면 콤팩트' 방향을 쓰지 않으므로, (1)을 n 에 대한 귀납과 두 콤팩트 집합을 이어 붙인 집합의 콤팩트성(rn-identifications-and-concatenation 의 (4)의 (vii))으로 보인다. (3)의 증명에서 닫힌 부분집합으로 줄이는 것은 출처 Proposition 7.4.13(p.284)과 같은 단계이다. 출처 Example 7.4.12(p.284)는 닫힌구간이 콤팩트라는 것을 볼차노–바이어슈트라스 정리로 보인다. (5)는 이 방향을 거꾸로 써서 콤팩트성에서 수렴하는 부분수열을 얻는다. 반례 'ℝ² 의 열린 공 안에서 닫혀 있고 유계인 집합'은 출처가 Theorem 7.4.14 뒤 문단(p.284)에서 'The theorem does not hold even for subspaces of ℝⁿ' 이라고 적는 것을 한 예로 보인 것이다. (5)의 첫 문장은 출처 연습문제 7.4.14(p.286: ℝⁿ 의 유계인 수열은 수렴하는 부분수열을 갖는다는 일반 볼차노–바이어슈트라스 정리를 증명하라)와 같은 진술이다. (4)는 출처 Theorem 7.5.6(p.290: 공집합이 아닌 콤팩트 거리공간 위의 연속인 실숫값 함수는 최솟값과 최댓값을 갖는다)을 ℝⁿ 의 콤팩트 부분집합에 쓴 것이다."
  - ref: trench-real-analysis
    loc: "5.1 Structure of ℝⁿ, 소절 Neighborhoods and Open Sets in ℝⁿ, Theorem 5.1.18 (Heine–Borel Theorem) 앞 문단과 증명, trench_real_analysis.tex:20820–20924; 연습문제 5.1.19, tex:21344–21358; 연습문제 5.1.32, tex:21473–21477; 5.2 Continuous Real-Valued Functions of n Variables, 소절 Bounded Functions, Theorem 5.2.12, tex:22237–22248"
    checked: original
    note: "출처는 ℝⁿ 의 콤팩트 집합을 닫혀 있고 유계인 집합으로 정의하고(tex:20822–20823), Theorem 5.1.18 에서 그런 집합의 열린 덮개가 유한 부분덮개를 갖는다는 것을 귀류법과 상자를 반으로 나누어 덮이지 않는 조각을 잡는 되풀이로 증명한다. 이 사이트는 조각을 하나씩 잡아 가는 되풀이 대신 (1)의 귀납을 쓴다. (5)는 출처 연습문제 5.1.32(tex:21473: ℝⁿ 의 유계인 수열은 수렴하는 부분수열을 갖는다)와 같은 진술이다. (4)는 출처 Theorem 5.2.12(tex:22237: ℝⁿ 의 콤팩트 집합 위의 연속함수는 하한과 상한을 값으로 갖는다)와 같은 진술이다. 출처 연습문제 5.1.19 (d)(tex:21354)는 모든 성분의 절댓값이 L 이하인 점 전체의 지름을 구하게 하고, 이 집합은 (1)의 닫힌 상자와 같은 대상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(상자와 공의 포함 B(0,r) ⊆ Q_n(r) ⊆ C(0,nr) 경계, 선택 없는 하이네–보렐). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $d$와 그 거리위상을 준다. $x \in \mathbb{R}^n$의 $k$에서의 값은 $x_k$이다. 콤팩트 부분집합은 [[compact-space]]의 것이고, 거리공간의 유계 집합은 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 것이며, 닫힌집합은 [[open-set-in-metric-space]]의 것이다. 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball]]의 것이다. 수열과 부분수열, 수렴은 [[sequence-in-a-space|위상공간의 수열과 수렴]]의 것이고, 유계인 수열은 [[bounded-sequence-in-metric-space]]의 것이다.

**닫힌 상자.** 실수 $r > 0$에 대하여
$$
\begin{aligned}
&Q_n(r) = \{x \in \mathbb{R}^n : \\
&\quad \text{모든 } k \in \{1, \dots, n\} \\
&\quad \text{에서 } |x_k| \le r\}
\end{aligned}
$$
로 정하고, 이것을 $\mathbb{R}^n$의 반지름 $r$인 **닫힌 상자**(closed box)라 한다. 이 항목 밖에서는 기호 $Q_n(r)$ 대신 이 집합을 식으로 쓴다.

1. (닫힌 상자는 콤팩트) 모든 실수 $r > 0$에서 $Q_n(r)$는 $\mathbb{R}^n$의 콤팩트 부분집합이다.
2. (유계와 상자) $S \subseteq \mathbb{R}^n$이 유계인 것은 정확히 $S \subseteq Q_n(r)$인 실수 $r > 0$이 있을 때이다. 또 $r > 0$이면 $B(0_{\mathbb{R}^n}, r) \subseteq Q_n(r) \subseteq C(0_{\mathbb{R}^n}, nr)$이다.
3. (하이네–보렐 정리) $K \subseteq \mathbb{R}^n$이 $\mathbb{R}^n$의 콤팩트 부분집합인 것은 정확히 $K$가 $\mathbb{R}^n$에서 닫힌집합이고 유계일 때이다. 특히 $p \in \mathbb{R}^n$이고 $r > 0$이면 닫힌 공 $C(p, r)$는 콤팩트이고, $\mathbb{R}^n$ 자신은 콤팩트가 아니다.
4. (최대·최소) $K$가 공집합이 아닌 $\mathbb{R}^n$의 콤팩트 부분집합이고, $K$에 부분공간 거리를 줄 때 $f : K \to \mathbb{R}$가 연속이면($\mathbb{R}$에는 보통 거리), 모든 $x \in K$에서 $f(c') \le f(x) \le f(c)$인 점 $c, c' \in K$가 있다.
5. (볼차노–바이어슈트라스 정리) $\mathbb{R}^n$의 유계인 수열은 $\mathbb{R}^n$의 점으로 수렴하는 부분수열을 갖는다. 수열의 모든 항이 닫힌집합 $F \subseteq \mathbb{R}^n$에 들고 수열이 유계이면, 그 점을 $F$의 점으로 잡을 수 있다.
:::

:::english
Let $n$ be a natural number, and give $\mathbb{R}^n$ the euclidean metric $d$ and its metric topology. The value of $x \in \mathbb{R}^n$ at $k$ is $x_k$. Compact subsets are as in the entry on compact spaces, bounded sets in a metric space are as in the entry on boundedness and compactness in metric spaces, and closed sets are as in the entry on open sets in a metric space. Open balls $B(p, r)$ and closed balls $C(p, r)$ are as in the entry on open balls. Sequences, subsequences and convergence are as in the entry on sequences in a topological space, and bounded sequences are as in the entry on bounded sequences in a metric space.

**Closed boxes.** For a real number $r > 0$ define
$$
\begin{aligned}
Q_n(r) = \{&x \in \mathbb{R}^n : |x_k| \le r \\
&\text{for all } k \in \{1, \dots, n\}\},
\end{aligned}
$$
and call it the **closed box** of radius $r$ in $\mathbb{R}^n$. Outside this entry the set is written by its formula instead of the symbol $Q_n(r)$.

1. (Closed boxes are compact) For every real $r > 0$, $Q_n(r)$ is a compact subset of $\mathbb{R}^n$.
2. (Boundedness and boxes) $S \subseteq \mathbb{R}^n$ is bounded exactly when there is a real $r > 0$ with $S \subseteq Q_n(r)$. Moreover, if $r > 0$, then $B(0_{\mathbb{R}^n}, r) \subseteq Q_n(r) \subseteq C(0_{\mathbb{R}^n}, nr)$.
3. (Heine–Borel theorem) $K \subseteq \mathbb{R}^n$ is a compact subset of $\mathbb{R}^n$ exactly when $K$ is closed in $\mathbb{R}^n$ and bounded. In particular, if $p \in \mathbb{R}^n$ and $r > 0$, the closed ball $C(p, r)$ is compact, and $\mathbb{R}^n$ itself is not compact.
4. (Maximum and minimum) If $K$ is a nonempty compact subset of $\mathbb{R}^n$ and $f : K \to \mathbb{R}$ is continuous when $K$ carries the subspace metric (and $\mathbb{R}$ the standard metric), then there are points $c, c' \in K$ with $f(c') \le f(x) \le f(c)$ for all $x \in K$.
5. (Bolzano–Weierstrass theorem) A bounded sequence in $\mathbb{R}^n$ has a subsequence converging to a point of $\mathbb{R}^n$. If all terms of the sequence lie in a closed set $F \subseteq \mathbb{R}^n$ and the sequence is bounded, that point can be taken in $F$.
:::

## 직관

해석학 입문과 위상수학 입문은 닫힌구간이 콤팩트라는 것을 증명했습니다. $\mathbb{R}^n$에서 닫힌구간에 해당하는 것이 닫힌 상자이고, 상자는 닫힌구간 $n$개를 "곱한" 것입니다. 이 사이트에서는 $\mathbb{R}^{n+1}$의 점을 $\mathbb{R}^n$의 점과 $\mathbb{R}^1$의 점을 이어 붙인 것으로 보면 $Q_{n+1}(r)$이 $Q_n(r)$의 점과 $Q_1(r)$의 점을 이어 붙인 것 전체이므로, 두 콤팩트 공간의 곱이 콤팩트라는 위상수학 입문의 정리로 차원을 하나씩 올릴 수 있습니다((1)).

상자가 콤팩트이면 나머지는 짧습니다. 유계인 집합은 어떤 상자 안에 들고((2)), 콤팩트 집합 안의 닫힌 부분집합은 콤팩트이므로 닫혀 있고 유계인 집합은 콤팩트입니다((3)). 거꾸로 콤팩트 집합이 닫혀 있고 유계라는 것은 모든 거리공간에서 성립합니다. 출처들은 상자를 반으로 나누어 가며 조각을 하나씩 잡거나 부분수열을 거듭 잡아 증명하지만, 이 사이트는 그 대신 차원에 대한 귀납을 씁니다.

(3)의 "닫혀 있고 유계이면 콤팩트"는 $\mathbb{R}^n$의 유클리드 거리에 대한 진술입니다. 일반 거리공간에서는 닫혀 있고 유계여도 콤팩트가 아닐 수 있고, 아래 반례가 그 경우를 $\mathbb{R}^n$의 부분공간에서 보입니다.

## 증명

:::idea
$n = 1$이면 상자는 닫힌구간을 $t$에서의 값이 $te_1$인 함수로 옮긴 것이고, $Q_{n+1}(r)$은 $Q_n(r)$의 점과 $Q_1(r)$의 점을 이어 붙인 것 전체이다. 상자가 콤팩트이면 유계인 닫힌집합은 상자 안의 닫힌 부분집합이다.
:::

:::hint
$\mathbb{R}^{n+1}$의 점 $z$는 $x_i = z_i$ ($i \le n$), $y_1 = z_{n+1}$인 $x \in \mathbb{R}^n$, $y \in \mathbb{R}^1$에 대하여 $z = x \frown y$입니다. $z$의 모든 성분의 절댓값이 $r$ 이하인 것은 $x$와 $y$의 모든 성분이 그런 것과 같습니다.
:::

:::hint
$S \subseteq B(p, s)$이면 $|x_k| \le |x_k - p_k| + |p_k| \le \lVert x - p \rVert + \lVert p \rVert$입니다.
:::

:::proof
"유클리드 (n)"은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 번호, "대응 (n)"은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 번호, "유계 (n)"은 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다.

**(1).** $r > 0$을 고정하고 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다.

$n = 1$. 대응 (2)의 함수 $\theta$($t$에서의 값이 $te_1$인 함수 $\mathbb{R} \to \mathbb{R}^1$, 이 증명 안의 이름)에 대하여 $Q_1(r) = \theta([-r, r])$이다. 실제로 $\mathbb{R}^1$의 모든 $x$는 [[standard-basis|표준기저]]의 (3)에 의해 $x = x_1 e_1 = \theta(x_1)$이고, $x \in Q_1(r)$인 것은 정확히 $|x_1| \le r$, 곧 [[absolute-value|절댓값]]의 (7)에 의해 $-r \le x_1 \le r$일 때이다. $-r < r$이므로 [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)에 의해 $[-r, r]$은 $\mathbb{R}$의 콤팩트 부분집합이고, 대응 (2)에 의해 $\theta$는 거리를 보존하는 전단사이므로 대응 (1)의 (iv)에 의해 $Q_1(r)$은 $\mathbb{R}^1$의 콤팩트 부분집합이다.

$n$에서 $n + 1$로. $Q_n(r)$이 $\mathbb{R}^n$의 콤팩트 부분집합이라 하자. 다음 등식을 보인다.
$$
\begin{aligned}
Q_{n+1}(r) = \{&x \frown y : x \in Q_n(r), \\
&y \in Q_1(r)\}
\end{aligned}
$$
$z \in \mathbb{R}^{n+1}$이면 대응 (4)의 (i)에 의해 $z = x \frown y$인 $(x, y) \in \mathbb{R}^n \times \mathbb{R}^1$이 정확히 하나 있고 $i \le n$에서 $x_i = z_i$, $y_1 = z_{n+1}$이다. 따라서 모든 $k \in \{1, \dots, n + 1\}$에서 $|z_k| \le r$인 것은 정확히 모든 $i \in \{1, \dots, n\}$에서 $|x_i| \le r$이고 $|y_1| \le r$일 때, 곧 $x \in Q_n(r)$이고 $y \in Q_1(r)$일 때이다. 이것이 위의 등식이다. 귀납 가정과 $n = 1$의 경우에 의해 $Q_n(r)$과 $Q_1(r)$은 콤팩트 부분집합이므로, 대응 (4)의 (vii)에 의해 $Q_{n+1}(r)$은 $\mathbb{R}^{n+1}$의 콤팩트 부분집합이다.

**(2).** 먼저 두 포함 관계를 보인다. $x \in B(0_{\mathbb{R}^n}, r)$이면 유클리드 (3)의 (i)과 (2)에 의해 모든 $k$에서 $|x_k| = |x_k - 0| \le d(x, 0_{\mathbb{R}^n}) < r$이므로 $x \in Q_n(r)$이다. $x \in Q_n(r)$이면 모든 $k$에서 $|x_k - 0| \le r$이므로 유클리드 (3)의 (iii)에 의해 $d(x, 0_{\mathbb{R}^n}) \le nr$, 곧 $x \in C(0_{\mathbb{R}^n}, nr)$이다($nr > 0$).

$S \subseteq Q_n(r)$이면 $S \subseteq C(0_{\mathbb{R}^n}, nr)$이고, 유계 (1)의 (iv)에 의해 닫힌 공은 유계이므로 유계 (1)의 (i)에 의해 $S$는 유계이다. 거꾸로 $S$가 유계라 하자. $S = \emptyset$이면 $S \subseteq Q_n(1)$이다. $S \ne \emptyset$이면 유계의 정의에 의해 $S \subseteq B(p, s)$인 $p \in \mathbb{R}^n$과 $s > 0$이 있다. $x \in S$이고 $k \in \{1, \dots, n\}$이면 [[triangle-inequality|삼각부등식]]의 (4)와 유클리드 (3)의 (i), (2)에 의해
$$
\begin{aligned}
|x_k| &\le |x_k - p_k| + |p_k - 0| \\
&\le d(x, p) + \lVert p \rVert < s + \lVert p \rVert
\end{aligned}
$$
이다(순서 (2)의 (iv)). $r = s + \lVert p \rVert$로 두면 [[norm-in-inner-product-space|노름]]의 (1)에 의해 $r \ge s > 0$이고 $S \subseteq Q_n(r)$이다.

**(3).** $K$가 콤팩트 부분집합이면 유계 (3)에 의해 $K$는 닫힌집합이고 유계이다. 거꾸로 $K$가 닫힌집합이고 유계이면 (2)에 의해 $K \subseteq Q_n(r)$인 $r > 0$이 있고, (1)에 의해 $Q_n(r)$은 콤팩트 부분집합이며, [[topology-examples|위상의 예]]의 (4)에 의해 $\mathbb{R}^n$의 거리공간으로서의 닫힌집합은 위상공간으로서의 닫힌집합이므로, [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 $K$는 콤팩트 부분집합이다.

$C(p, r)$는 [[open-ball]]의 (4)와 [[open-set-in-metric-space]]의 (3)에 의해 닫힌집합이고 유계 (1)의 (iv)에 의해 유계이므로 콤팩트이다. $\mathbb{R}^n$이 콤팩트라면 앞 문장들에 의해 유계이고, $\mathbb{R}^n \ne \emptyset$이므로 $\mathbb{R}^n \subseteq B(p, s)$인 $p$와 $s > 0$이 있다. 그러나 $x = p + se_1$이면 $x - p = se_1$이고 노름 (3), (8)에 의해 $d(x, p) = s$이므로 $x \notin B(p, s)$이어서 어긋난다.

**(4).** [[compact-space]]의 정의에 의해 부분공간 위상을 준 $K$는 콤팩트 공간이고, [[metric-subspace-topology|거리공간의 부분공간 위상]]의 (1)에 의해 그 위상은 부분공간 거리의 거리위상이다. 따라서 $f$는 콤팩트 공간 $K$에서 보통 위상의 $\mathbb{R}$로의 연속함수이고, [[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]의 (2)에 의해 진술의 $c$, $c'$이 있다.

**(5).** $(x_m)$이 유계이면 [[bounded-sequence-in-metric-space|거리공간의 유계인 수열]]의 정의에 의해 그 값의 집합 $S$가 유계이고, (2)에 의해 $S \subseteq Q_n(r)$인 $r > 0$이 있다. 모든 항이 콤팩트 부분집합 $Q_n(r)$에 들므로 [[compact-metric-space-sequences|콤팩트 거리공간의 수열]]의 (3)에 의해 $(x_m)$의 부분수열 가운데 $Q_n(r)$의 점으로 수렴하는 것이 있다. 모든 항이 닫힌집합 $F$에 들면 $F \cap Q_n(r)$은 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트 부분집합이고 모든 항이 거기에 드므로, 같은 (3)에 의해 그 점을 $F \cap Q_n(r) \subseteq F$에서 잡을 수 있다.
:::

## 예시와 반례

:::example[쌍곡선의 한 조각]
$\mathbb{R}^2$의 $K = \{x \in \mathbb{R}^2 : x_1 x_2 = 1,\ 1 \le x_1 \le 2\}$는 콤팩트입니다. $K$의 점은 $x_2 = x_1^{-1}$이고 $1 \le x_1 \le 2$에서 $\tfrac{1}{2} \le x_2 \le 1$이므로 $K \subseteq Q_2(2)$입니다. $x$에서의 값이 $x_1 x_2$인 함수 $f$와 $x_1$인 함수 $g$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)과, (2)를 모든 점에서 쓴 것과 [[continuity-in-metric-spaces|거리공간의 연속]]의 (2)에 의해 $\mathbb{R}^2$에서 $\mathbb{R}$로의 연속함수입니다. $\{1\}$은 [[open-set-in-metric-space]]의 (5)에 의해, $[1, 2] = C(\tfrac{3}{2}, \tfrac{1}{2})$는 [[open-ball]]의 (5), (4)와 [[open-set-in-metric-space]]의 (3)에 의해 $\mathbb{R}$의 닫힌집합이므로, [[continuity-criteria|연속의 판정]]의 (1)에 의해 $F_1 = f^{-1}(\{1\})$과 $F_2 = g^{-1}([1, 2])$는 닫힌집합입니다. $K = (Q_2(2) \cap F_1) \cap F_2$이고, (1)과 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)를 두 번 쓰면 $K$는 콤팩트입니다.
:::

:::counterexample[ℝ² 의 열린 공 안에서 닫혀 있고 유계인 집합]
$X = B(0_{\mathbb{R}^2}, 1)$에 부분공간 거리를 주면 $X$는 $X$ 자신에서 닫힌집합이고([[open-set-in-metric-space]]의 (1)) $X = B_X(0_{\mathbb{R}^2}, 1)$이라 유계이지만([[open-ball]]의 (7)), 콤팩트가 아닙니다. 콤팩트라면 [[compact-space]]의 정의와 [[metric-subspace-topology|거리공간의 부분공간 위상]]의 (1)에 의해 $X$는 $\mathbb{R}^2$의 콤팩트 부분집합이고, (3)에 의해 $\mathbb{R}^2$에서 닫혀 있어야 합니다. 그러나 $X$ 밖의 점 $e_1$을 중심으로 하는 어떤 공 $B(e_1, s)$도 $X$와 만납니다. $u = \min\{s, 1\}/2$로 두면 $0 < u < 1$이고 점 $(1 - u)e_1$은 $d((1 - u)e_1, e_1) = u < s$, $\lVert (1 - u)e_1 \rVert = 1 - u < 1$을 만족합니다. [[open-set-in-metric-space]]의 (3)에 의해 $X$는 $\mathbb{R}^2$에서 닫혀 있지 않습니다. 그래서 (3)은 $\mathbb{R}^n$ 자신에 대한 진술이고, 그 부분공간에서는 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[$\mathbb{R}^2$의 집합 $\{x \in C(0_{\mathbb{R}^2}, 1) : x_2 = 0\}$은 콤팩트인가?]
콤팩트입니다. (3)에 의해 $C(0_{\mathbb{R}^2}, 1)$은 콤팩트이고, $\{x \in \mathbb{R}^2 : x_2 = 0\}$은 연속인 둘째 좌표 함수([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i))에 의한 닫힌집합 $\{0\}$([[open-set-in-metric-space]]의 (5))의 역상이라 [[continuity-criteria|연속의 판정]]의 (1)에 의해 닫혀 있습니다. 주어진 집합은 이 둘의 교집합이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트입니다.
:::

:::check[$\mathbb{R}^2$의 집합 $\{x \in \mathbb{R}^2 : x_2 = 0\}$은 콤팩트인가?]
콤팩트가 아닙니다. 이 집합이 어떤 $Q_2(r)$에 든다면 모든 자연수 $m$에서 $me_1$이 이 집합에 들므로 $m = |(me_1)_1| \le r$이어야 하는데, [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $r < m$인 자연수 $m$이 있습니다. (2)에 의해 이 집합은 유계가 아니고, (3)에 의해 콤팩트가 아닙니다.
:::
