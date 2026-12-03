---
title: ℝⁿ 의 상자 위의 함수의 진동
title_en: Oscillation of a Function on a Box in ℝⁿ
aliases: [ℝⁿ 위의 함수의 진동, 상자 위의 진동, 점에서의 진동, oscillation in Rn, oscillation of a function on a box]
kind: definition
field: real-analysis
msc: ["26B05", "26B15"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자 R 위의 유계함수 f 와 R 의 점 x 에 대해, x 에서 거리가 δ 보다 작은 R 의 점들 위에서의 f 의 진동 o(f, x, δ) 의 하한을 x 에서의 f 의 진동 o(f, x) 라 한다. 진동이 0 인 것은 정확히 연속일 때이고, 진동이 r 이상인 점 전체는 콤팩트 집합이며, 좌표마다 s 이내인 점들 위의 진동과 분할의 작은 상자 위의 진동으로 어림할 수 있다. n = 1 이면 닫힌구간 위의 점에서의 진동과 같다."
requires: [set-operations, function, interval, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, natural-numbers-are-infinite, archimedean-property, maximum-of-finite-set, image-and-preimage, upper-bound-and-supremum, infimum-exists, real-valued-function, bounded-function, supremum-of-function-values, continuous-function, real-function-space, euclidean-metric-on-rn, metric-space-examples, open-ball, open-set-in-metric-space, closed-set, continuous-map, continuity-in-metric-spaces, compact-space, closed-subset-of-compact, rn-identifications-and-concatenation, closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, oscillation-of-a-function]
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.4.1 소절 Oscillation and continuity, 진동의 정의와 그 뒤의 예, Proposition 10.4.1 (p.117), Proposition 10.4.2 (p.118); 10.4.3 소절, Exercise 10.4.10 (p.122)"
    checked: original
    note: "출처는 D ⊂ ℝⁿ 위의 함수 f 와 x ∈ D 에 대해 B_D(x, δ) = B_{ℝⁿ}(x, δ) ∩ D 위에서의 sup − inf 를 o(f, x, δ) 로 두고 o(f, x) := lim_{δ→0⁺} o(f, x, δ) = inf_{δ>0} o(f, x, δ) 로 정의하며, 유계가 아닌 함수에는 값 ∞ 를 허락한다. 이 항목은 정의역을 비퇴화 닫힌 상자 R 로, f 를 유계함수로 좁히고 하한으로만 정의한다. 출처 Proposition 10.4.1(p.117)은 'A function f : D → ℝ is continuous at x ∈ D if and only if o(f, x) = 0' 으로 이 항목의 (2)이고, Proposition 10.4.2(p.118)는 'Let D ⊂ ℝⁿ be closed, f : D → ℝ, and ε > 0. The set {x ∈ D : o(f, x) ≥ ε} is closed' 로 이 항목의 (3)의 (ii)의 앞부분이다. 출처는 그 증명에서 G = {x ∈ D : o(f, x) < ε} 가 부분공간 위상에서 열린집합임을 보이고 'D ∖ G is closed as claimed' 로 마친다. 이 항목의 (3)의 (i)이 그 증명의 δ/2 단계와 같다. (4)와 (5)는 출처 Theorem 10.4.3 의 증명이 쓰는 단계(점 x 를 품는 작은 직사각형 위의 진동, 분할의 끝점으로 만든 직사각형)를 이 항목이 따로 진술한 것이다. 진동의 정의 뒤의 예(p.117)는 g(x) = sin(1/x), g(0) = 0 의 0 에서의 진동이 2 라고 하고 그 까닭을 0 의 어느 근방에서나 값 1 과 −1 을 모두 갖는다는 것으로 들며, 예시 '(5)의 (ii)에서 2가 쓰이는 경우'도 한 점의 근방에서 값 1 과 −1 을 모두 가져 2 가 나오는 같은 경우이다. Exercise 10.4.10(p.122)은 (x, y) ≠ (0, 0) 에서 xy/(x² + y²) 인 함수의 진동을 ℝ² 의 모든 점에서 구하라고 하고, 예시 '반평면에서 뛰는 함수의 진동'은 모든 점에서 진동을 구하는 같은 종류의 계산이다."
  - ref: trench-real-analysis
    loc: "3.5 A More Advanced Look at the Existence of the Proper Riemann Integral, Definition 3.5.1, trench_real_analysis.tex:12400–12425; Theorem 3.5.2, trench_real_analysis.tex:12433–12473; Lemma 3.5.4, trench_real_analysis.tex:12533–12545"
    checked: original
    note: "Trench 의 Definition 3.5.1 은 닫힌구간 [a, b] 위의 유계함수에 대해 구간 위의 진동 W_f[a, b] 와, 가운데가 x 인 열린구간 위의 진동의 h → 0⁺ 극한으로 점에서의 진동 w_f(x) 를 정의하고(끝점에서는 한쪽 구간으로), Theorem 3.5.2 는 f 가 x 에서 연속인 것과 w_f(x) = 0 이 같다는 것이다. Lemma 3.5.4 는 E_ρ = {x ∈ [a, b] : w_f(x) ≥ ρ} 가 닫힌집합이라는 것을 포함한다. 모두 1차원이고, 이 항목의 (2)와 (3)의 (ii)의 n = 1 인 꼴에 해당한다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Lebl II 의 content zero 이름 검색, ⇐ 증명의 ρ 상수와 덮는 상자 (4)(iii) 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$, $x_k$, 닫힌 상자, 비퇴화는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할 $\mathbf{P}$, 그 점 $t_{k,i}$, 첨수 열의 집합 $\Lambda(\mathbf{P})$, 작은 상자 $R_\alpha$는 [[partition-of-a-box|상자의 분할]]의 것이다. $R$ 위의 함수의 유계, 상 $f(D)$와 그 상한 $\sup$, 하한 $\inf$, 그리고 $m_\alpha$, $M_\alpha$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $d(x, y) = \lVert x - y \rVert$를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를, $\mathbb{R}$에는 보통 거리를 주고, 연속과 "$x$에서 연속"은 거리위상에 대한 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 닫힌집합은 [[open-set-in-metric-space]]의 것이고 콤팩트 부분집합은 [[compact-space]]의 것이다. 닫힌구간 위의 점에서의 진동은 [[oscillation-of-a-function|점에서의 진동]]의 것이다. 아래에서 $R$는 $a$와 $b$가 정하는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이고, $f : R \to \mathbb{R}$는 유계이다.

**점의 둘레.** $R$의 점 $x$와 양수 $\delta$에 대하여
$$
B_R(x, \delta) = \{y \in R : \lVert y - x \rVert < \delta\}
$$
로 둔다. $x$가 이 집합의 원소이므로 이 집합은 공집합이 아니다. 이 집합은 $R$에 부분공간 거리를 준 거리공간에서 중심이 $x$이고 반지름이 $\delta$인 열린 공이다([[open-ball]]의 (7)의 기호 $B_Y(y, r)$와 같다).

**$\delta$ 둘레에서의 진동.** $R$의 점 $x$와 양수 $\delta$에 대하여, $B_R(x, \delta)$ 위에서의 $f$의 진동을
$$
\begin{aligned}
o(f, x, \delta) &= \sup f\bigl(B_R(x, \delta)\bigr) \\
&\quad - \inf f\bigl(B_R(x, \delta)\bigr)
\end{aligned}
$$
로 쓴다.

**점에서의 진동.** $R$의 점 $x$에 대하여, 실수 $t$ 가운데 "$t = o(f, x, \delta)$인 양수 $\delta$가 있다"를 만족하는 것 전체의 집합을 $\{o(f, x, \delta) : \delta > 0\}$로 쓴다. 이 집합은 공집합이 아니고 $0$이 그 하계이므로 하한이 있다(아래 증명). 그 하한
$$
o(f, x) = \inf\{o(f, x, \delta) : \delta > 0\}
$$
을 $x$**에서의 $f$의 진동**(oscillation of $f$ at $x$)이라 한다. 공집합이 아닌 $D \subseteq R$ 위에서의 $f$의 진동(실수 $\sup f(D) - \inf f(D)$)과 점 $x$에서의 진동(실수 $o(f, x)$)은 다른 것이므로, 늘 "$D$ 위에서의", "$x$에서의"를 붙여 구별한다. 이 항목의 $o(f, x, \delta)$, $o(f, x)$는 정의역이 $\mathbb{R}^n$의 비퇴화 닫힌 상자인 함수에 대한 것이고, [[oscillation-of-a-function|점에서의 진동]]의 같은 기호는 정의역이 닫힌구간 $[a, b]$인 함수에 대한 것이다. 둘은 아래 (6)으로 이어진다. $f$가 유계가 아니면 이 항목의 기호를 쓰지 않는다.

다음이 성립한다. 아래에서 $x$는 $R$의 점이다.

1. (기본 성질)
   - (i) 양수 $\delta'$, $\delta$가 $\delta' \le \delta$이면 $B_R(x, \delta') \subseteq B_R(x, \delta)$이고
     $$
     \begin{aligned}
     0 &\le o(f, x, \delta') \le o(f, x, \delta) \\
     &\le \sup f(R) - \inf f(R)
     \end{aligned}
     $$
     이다.
   - (ii) 모든 양수 $\delta$에서 $0 \le o(f, x) \le o(f, x, \delta)$이다. 특히 $0 \le o(f, x) \le \sup f(R) - \inf f(R)$이다.
   - (iii) 실수 $r$에 대하여, $o(f, x) < r$인 것은 정확히 $o(f, x, \delta) < r$인 양수 $\delta$가 있을 때이다. 그런 $\delta$가 있으면 $0 < \delta' \le \delta$인 모든 $\delta'$에서도 $o(f, x, \delta') < r$이다. 따라서 $r \le o(f, x)$인 것은 정확히 모든 양수 $\delta$에서 $r \le o(f, x, \delta)$일 때이다.
   - (iv) 양수 $\delta$와 $B_R(x, \delta)$의 모든 원소 $y$, $z$에 대하여 $|f(y) - f(z)| \le o(f, x, \delta)$이다.
2. (연속과 진동) $f$가 $x$에서 연속인 것은 정확히 $o(f, x) = 0$일 때이다. 따라서 $f$가 $x$에서 불연속인 것은 정확히 $0 < o(f, x)$일 때이고, 또 정확히 $\dfrac{1}{k} \le o(f, x)$인 자연수 $k$가 있을 때이다.
3. (진동이 $r$ 이상인 점의 집합) 실수 $r$에 대하여 $S_r = \{x \in R : r \le o(f, x)\}$로 두자.
   - (i) $R$의 점 $x$가 $o(f, x) < r$을 만족하면, 양수 $\eta$가 있어 $\lVert \xi - x \rVert < \eta$인 $R$의 모든 점 $\xi$에서 $o(f, \xi) < r$이다.
   - (ii) $S_r$은 $\mathbb{R}^n$에서 닫힌집합이고 $\mathbb{R}^n$의 콤팩트 부분집합이다. $S_r$은 공집합이어도 된다.
   - (iii) $0 < r$이면 $f$는 $S_r$의 모든 점에서 불연속이다.
4. (좌표마다 가까운 점들 위의 진동) 양수 $s$에 대하여 $D = \{y \in R : \text{모든 } k \text{에서 } |y_k - x_k| \le s\}$라 하자. $D$는 $x$를 원소로 갖는다.
   - (i) 실수 $c$에 대하여 $\sup f(D) - \inf f(D) \le c$이면 $o(f, x) \le c$이다.
   - (ii) 실수 $r$에 대하여 $o(f, x) < r$이면, 양수 $s_0$이 있어 $0 < s \le s_0$인 모든 $s$에서 위의 $D$가 $\sup f(D) - \inf f(D) < r$을 만족한다.
5. (분할의 작은 상자와 진동) $\mathbf{P}$가 $R$의 분할이라 하자.
   - (i) 양수 $\delta$가 있어, $B_R(x, \delta)$의 모든 점 $y$에 대하여 $x \in R_\gamma$이고 $y \in R_\gamma$인 $\gamma \in \Lambda(\mathbf{P})$가 있다.
   - (ii) $x \in R_\gamma$이고 $o(f, x) \le 2(M_\gamma - m_\gamma)$인 $\gamma \in \Lambda(\mathbf{P})$가 있다.
6. ($n = 1$) $n = 1$이고 $R$가 $ae_1$과 $be_1$이 정하는 닫힌 상자라 하자($te_1$은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)의 것이고 $a < b$인 실수 $a$, $b$를 같은 글자로 쓴다). $g : [a, b] \to \mathbb{R}$를 $g(t) = f(te_1)$로 정하면 $g$는 유계이고, $[a, b]$의 모든 점 $t$와 양수 $\delta$에서 $o(f, te_1, \delta) = o(g, t, \delta)$, $o(f, te_1) = o(g, t)$이다. 따라서 $f$가 $te_1$에서 연속인 것은 정확히 $g$가 $t$에서 연속일 때이다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$, $x_k$, closed boxes and nondegenerate boxes are as in the entry on closed boxes in $\mathbb{R}^n$; partitions $\mathbf{P}$ of a box, their points $t_{k,i}$, sets of index sequences $\Lambda(\mathbf{P})$ and subboxes $R_\alpha$ are as in the entry on partitions of a box. Boundedness of functions on $R$, images $f(D)$ with their suprema $\sup$ and infima $\inf$, and $m_\alpha$, $M_\alpha$ are as in the entry on Darboux sums on a box. $\mathbb{R}^n$ carries the euclidean metric $d(x, y) = \lVert x - y \rVert$, its subsets the subspace metric ((3) of the entry on examples of metric spaces) and $\mathbb{R}$ the usual metric; continuity and "continuous at $x$" are those of the entry on continuous maps between topological spaces, for the metric topologies. Closed sets are as in the entry on open sets in metric spaces and compact subsets as in the entry on compact spaces. The oscillation at a point on a closed interval is that of the entry on oscillation at a point. Below, $R$ is the nondegenerate closed box in $\mathbb{R}^n$ determined by $a$ and $b$, and $f : R \to \mathbb{R}$ is bounded.

**Neighbourhoods of a point.** For a point $x$ of $R$ and positive $\delta$ put
$$
B_R(x, \delta) = \{y \in R : \lVert y - x \rVert < \delta\}.
$$
Since $x$ belongs to this set, it is nonempty. It is the open ball with centre $x$ and radius $\delta$ in the metric space $R$ with the subspace metric (the same as the symbol $B_Y(y, r)$ of (7) of the entry on open balls).

**Oscillation on a $\delta$-neighbourhood.** For a point $x$ of $R$ and positive $\delta$ we write the oscillation of $f$ on $B_R(x, \delta)$ as
$$
\begin{aligned}
o(f, x, \delta) &= \sup f\bigl(B_R(x, \delta)\bigr) \\
&\quad - \inf f\bigl(B_R(x, \delta)\bigr).
\end{aligned}
$$

**Oscillation at a point.** For a point $x$ of $R$, we write $\{o(f, x, \delta) : \delta > 0\}$ for the set of all real numbers $t$ such that "there is a positive $\delta$ with $t = o(f, x, \delta)$". This set is nonempty and $0$ is a lower bound of it, so it has an infimum (see the proof). That infimum
$$
o(f, x) = \inf\{o(f, x, \delta) : \delta > 0\}
$$
is called the **oscillation of $f$ at $x$**. The oscillation of $f$ on a nonempty $D \subseteq R$ (the real number $\sup f(D) - \inf f(D)$) and the oscillation at a point $x$ (the real number $o(f, x)$) are different things, so we always add "on $D$" or "at $x$". The $o(f, x, \delta)$ and $o(f, x)$ of this entry are for functions whose domain is a nondegenerate closed box in $\mathbb{R}^n$, while the same symbols in the entry on oscillation at a point are for functions whose domain is a closed interval $[a, b]$. The two are linked by (6) below. If $f$ is not bounded, the symbols of this entry are not used.

The following hold. Below, $x$ is a point of $R$.

1. (Basic properties)
   - (i) If $\delta'$, $\delta$ are positive with $\delta' \le \delta$, then $B_R(x, \delta') \subseteq B_R(x, \delta)$ and
     $$
     \begin{aligned}
     0 &\le o(f, x, \delta') \le o(f, x, \delta) \\
     &\le \sup f(R) - \inf f(R).
     \end{aligned}
     $$
   - (ii) For every positive $\delta$, $0 \le o(f, x) \le o(f, x, \delta)$. In particular $0 \le o(f, x) \le \sup f(R) - \inf f(R)$.
   - (iii) For a real number $r$, $o(f, x) < r$ holds exactly when there is a positive $\delta$ with $o(f, x, \delta) < r$. If such a $\delta$ exists, then $o(f, x, \delta') < r$ for every $\delta'$ with $0 < \delta' \le \delta$ as well. Hence $r \le o(f, x)$ holds exactly when $r \le o(f, x, \delta)$ for every positive $\delta$.
   - (iv) For positive $\delta$ and all elements $y$, $z$ of $B_R(x, \delta)$, $|f(y) - f(z)| \le o(f, x, \delta)$.
2. (Continuity and oscillation) $f$ is continuous at $x$ exactly when $o(f, x) = 0$. Hence $f$ is discontinuous at $x$ exactly when $0 < o(f, x)$, and also exactly when there is a natural number $k$ with $\dfrac{1}{k} \le o(f, x)$.
3. (The set of points with oscillation at least $r$) For a real number $r$ put $S_r = \{x \in R : r \le o(f, x)\}$.
   - (i) If a point $x$ of $R$ satisfies $o(f, x) < r$, then there is a positive $\eta$ such that $o(f, \xi) < r$ for every point $\xi$ of $R$ with $\lVert \xi - x \rVert < \eta$.
   - (ii) $S_r$ is a closed set in $\mathbb{R}^n$ and a compact subset of $\mathbb{R}^n$. $S_r$ may be empty.
   - (iii) If $0 < r$, then $f$ is discontinuous at every point of $S_r$.
4. (Oscillation on points close in every coordinate) For positive $s$ let $D = \{y \in R : |y_k - x_k| \le s \text{ for every } k\}$. $D$ contains $x$.
   - (i) For a real number $c$, if $\sup f(D) - \inf f(D) \le c$ then $o(f, x) \le c$.
   - (ii) For a real number $r$, if $o(f, x) < r$ then there is a positive $s_0$ such that for every $s$ with $0 < s \le s_0$ the set $D$ above satisfies $\sup f(D) - \inf f(D) < r$.
5. (Subboxes of a partition and oscillation) Let $\mathbf{P}$ be a partition of $R$.
   - (i) There is a positive $\delta$ such that for every point $y$ of $B_R(x, \delta)$ there is a $\gamma \in \Lambda(\mathbf{P})$ with $x \in R_\gamma$ and $y \in R_\gamma$.
   - (ii) There is a $\gamma \in \Lambda(\mathbf{P})$ with $x \in R_\gamma$ and $o(f, x) \le 2(M_\gamma - m_\gamma)$.
6. ($n = 1$) Let $n = 1$ and let $R$ be the closed box determined by $ae_1$ and $be_1$ ($te_1$ is as in (2) of the entry on identifications with $\mathbb{R}^1$, $\mathbb{R}^2$ and concatenation of vectors, and the same letters denote real numbers $a < b$). If $g : [a, b] \to \mathbb{R}$ is defined by $g(t) = f(te_1)$, then $g$ is bounded and, for every point $t$ of $[a, b]$ and positive $\delta$, $o(f, te_1, \delta) = o(g, t, \delta)$ and $o(f, te_1) = o(g, t)$. Hence $f$ is continuous at $te_1$ exactly when $g$ is continuous at $t$.
:::

## 직관

$o(f, x, \delta)$는 $x$에서 $\delta$보다 가까운 점들에서 $f$의 값이 흔들리는 폭이고, $\delta$를 줄이면 이 폭은 줄어들거나 그대로입니다. 그 하한 $o(f, x)$는 "$x$에 아무리 가까이 가도 남는 흔들림"입니다. 연속인 점에서는 이것이 $0$이고, 뛰는 점에서는 대략 뛰는 폭입니다. 예컨대 $\mathbb{R}^2$에서 $(0, 0)$과 $(1, 1)$이 정하는 상자 위에서 첫째 성분이 $1/2$ 이상인 점에서 $1$, 나머지에서 $0$인 함수는, 첫째 성분이 $1/2$인 점에서 진동이 $1$이고 다른 점에서 진동이 $0$입니다.

(3)이 리만–르베그 판정에서 하는 일은, 진동이 $r$ 이상인 점들을 콤팩트 집합으로 모아 주는 것입니다. 그러면 그 집합을 덮는 유한 개의 상자를 고를 수 있습니다. (4)와 (5)는 공 대신 좌표 상자와 분할의 작은 상자로 진동을 어림하게 해 줍니다. 상자 위의 다르부 합은 작은 상자 위에서 계산하므로 이 어림이 필요합니다. (5)의 (ii)의 $2$는 $x$가 분할의 경계에 있을 때 쓰입니다. 그런 $x$의 가까운 점들은 $x$를 품는 여러 작은 상자에 나뉘어 들고, 두 점의 값의 차를 $x$를 거쳐 두 상자에서 하나씩 어림합니다.

## 증명

:::idea
1차원의 [[oscillation-of-a-function|점에서의 진동]]의 증명에서 절댓값 $|y - x|$를 유클리드 거리 $\lVert y - x \rVert$로 바꾼다. 좌표 상자와 공은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)으로 서로 품는다. 분할에 대해서는, $x$의 $k$번째 성분과 분할의 다른 점들 사이의 가장 작은 거리보다 가까운 점은 $x$와 같은 작은 상자에 든다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]], [[real-order-axioms]], [[order-properties-of-reals]]로 다룬다. "다르부 ($n$)"은 [[darboux-sums-on-a-box]]의 번호, "유클리드 ($n$)"은 [[euclidean-metric-on-rn]]의 번호이다. $R$의 공집합이 아닌 부분집합 $D$에 대하여 다르부 (1)의 (i)에 의해 $\sup f(D)$와 $\inf f(D)$가 있고, 다르부 (3)의 "특히"에 의해 $0 \le \sup f(D) - \inf f(D)$이다.

**정의가 뜻을 갖는다는 것.** $\lVert x - x \rVert = 0 < \delta$이므로 $x \in B_R(x, \delta)$이다. $R$ 위의 부분공간 거리는 $R$의 점 $u$, $v$에서 $\lVert u - v \rVert$이므로([[metric-space-examples]]의 (3)) 그 거리공간의 열린 공은 위의 집합과 같다. 따라서 $o(f, x, \delta)$는 $0$ 이상인 실수이다. 집합 $E = \{o(f, x, \delta) : \delta > 0\}$은 $o(f, x, 1)$을 원소로 가지므로 공집합이 아니고 $0$이 그 하계이다. [[infimum-exists]]의 (4)에 의해 $E$는 하한을 가진다.

**1의 증명.** (i) $y \in B_R(x, \delta')$이면 $\lVert y - x \rVert < \delta' \le \delta$이므로 $y \in B_R(x, \delta)$이다. $B_R(x, \delta')$은 공집합이 아니므로 다르부 (1)의 (iii)을 $D = B_R(x, \delta)$, $A = B_R(x, \delta')$에 쓰면 $o(f, x, \delta') \le o(f, x, \delta)$이고, $D = R$, $A = B_R(x, \delta)$에 쓰면 $o(f, x, \delta) \le \sup f(R) - \inf f(R)$이다.

(ii) $o(f, x)$는 $E$의 하한이므로 $E$의 하계이고, $0$은 $E$의 하계이며 하한은 모든 하계 이상이다([[upper-bound-and-supremum]]의 하한의 정의). $\delta = 1$과 (i)에서 나머지가 나온다.

(iii) $o(f, x, \delta) < r$인 $\delta > 0$이 있으면 (ii)에 의해 $o(f, x) \le o(f, x, \delta) < r$이다. 그런 $\delta$가 없으면 모든 $\delta > 0$에서 $r \le o(f, x, \delta)$이므로([[order-properties-of-reals]]의 (1)의 (iii)) $r$은 $E$의 하계이고, 하한의 정의에 의해 $r \le o(f, x)$이다. 그런 $\delta$와 $0 < \delta' \le \delta$에서 (i)에 의해 $o(f, x, \delta') \le o(f, x, \delta) < r$이다. 마지막 문장은 첫 문장의 양쪽을 부정한 것이다.

(iv) 다르부 (3)의 (i)에서 (iii)으로 가는 방향을 $D = B_R(x, \delta)$, $r = o(f, x, \delta)$에 쓴 것이다.

**2의 증명.** [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)에 의해 $f$가 $x$에서 연속인 것은 정확히 다음이 성립할 때이다: 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어 $\lVert y - x \rVert < \delta$인 $R$의 모든 점 $y$, 곧 $B_R(x, \delta)$의 모든 점 $y$에서 $|f(y) - f(x)| < \varepsilon$이다.

$f$가 $x$에서 연속이라 하고 $\varepsilon > 0$이라 하자. 위의 조건을 $\varepsilon/2$에 써서 $\delta$를 얻는다. $B_R(x, \delta)$의 점 $y$, $z$에서 [[triangle-inequality]]의 (4)와 [[absolute-value]]의 (3)에 의해
$$
\begin{aligned}
|f(y) - f(z)| &\le |f(y) - f(x)| \\
&\quad + |f(x) - f(z)| < \varepsilon
\end{aligned}
$$
이므로 다르부 (3)의 (iii)에서 (i)로 가는 방향에 의해 $o(f, x, \delta) \le \varepsilon$이고, (1)의 (ii)에 의해 $o(f, x) \le \varepsilon$이다. 이것이 모든 양수 $\varepsilon$에서 성립하고 $0 \le o(f, x)$이므로 [[order-properties-of-reals]]의 (9)에 의해 $o(f, x) = 0$이다.

거꾸로 $o(f, x) = 0$이고 $\varepsilon > 0$이면 (1)의 (iii)에 의해 $o(f, x, \delta) < \varepsilon$인 양수 $\delta$가 있다. $B_R(x, \delta)$의 점 $y$에서 $y$와 $x$가 모두 그 집합의 원소이므로 (1)의 (iv)에 의해 $|f(y) - f(x)| \le o(f, x, \delta) < \varepsilon$이다. 따라서 $f$는 $x$에서 연속이다.

나머지 두 문장은 [[oscillation-of-a-function|점에서의 진동]]의 (2)의 증명의 마지막 문단과 같다: $0 \le o(f, x)$이므로 $o(f, x) \ne 0$은 $0 < o(f, x)$와 같고, $0 < o(f, x)$이면 [[archimedean-property]]의 (3)에 의해 $1/k < o(f, x)$인 자연수 $k$가 있으며, 거꾸로 자연수 $k$에서 $0 < 1/k$이다([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]], [[order-properties-of-reals]]의 (10), (6)의 (i)).

**3의 증명.** (i) (1)의 (iii)에 의해 $o(f, x, \delta) < r$인 양수 $\delta$가 있다. $\eta = \delta/2$로 둔다. $\xi \in R$이고 $\lVert \xi - x \rVert < \eta$라 하자. $y \in B_R(\xi, \eta)$이면 유클리드 거리의 삼각부등식(유클리드 (1))에 의해 $\lVert y - x \rVert \le \lVert y - \xi \rVert + \lVert \xi - x \rVert < \eta + \eta = \delta$이므로 $y \in B_R(x, \delta)$이다. $B_R(\xi, \eta)$는 $\xi$를 원소로 가지므로 공집합이 아니고, 다르부 (1)의 (iii)에 의해 $o(f, \xi, \eta) \le o(f, x, \delta) < r$이다. (1)의 (ii)에 의해 $o(f, \xi) < r$이다.

(ii) [[open-set-in-metric-space]]의 (3)에 의해, $\mathbb{R}^n - S_r$의 모든 점 $x$에 대하여 $B(x, \rho) \cap S_r = \emptyset$인 양수 $\rho$가 있음을 보이면 된다. 여기서 $B(x, \rho)$는 $\mathbb{R}^n$의 열린 공이다([[open-ball]]). $x \in \mathbb{R}^n - S_r$라 하자.
- $x \notin R$인 경우. [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (3)에 의해 $R$는 $\mathbb{R}^n$에서 닫힌집합이므로, [[open-set-in-metric-space]]의 (3)에 의해 $B(x, \rho) \cap R = \emptyset$인 양수 $\rho$가 있다. $S_r \subseteq R$이므로 $B(x, \rho) \cap S_r = \emptyset$이다.
- $x \in R$인 경우. $x \notin S_r$이므로 $o(f, x) < r$이다. (i)의 $\eta$를 $\rho$로 둔다. $u \in B(x, \rho)$라 하자. $u \notin R$이면 $u \notin S_r$이다. $u \in R$이면 $\lVert u - x \rVert < \rho$이므로 (i)에 의해 $o(f, u) < r$이고 $u \notin S_r$이다.

따라서 $S_r$은 $\mathbb{R}^n$에서 닫힌집합이다. [[closed-set]]의 (6)에 의해 $S_r$은 거리위상에서 닫힌집합이고, $R$는 $\mathbb{R}^n$의 콤팩트 부분집합(상자 항목의 (3))이며 $S_r \subseteq R$이므로 [[closed-subset-of-compact]]의 (2)에 의해 $S_r$은 $\mathbb{R}^n$의 콤팩트 부분집합이다.

(iii) $0 < r$이고 $x \in S_r$이면 $0 < r \le o(f, x)$이므로 (2)에 의해 $f$는 $x$에서 불연속이다.

**4의 증명.** $|x_k - x_k| = 0 \le s$이므로 $x \in D$이다.

(i) $y \in B_R(x, s)$이면 유클리드 (3)의 (i)에 의해 모든 $k$에서 $|y_k - x_k| \le \lVert y - x \rVert < s$이므로 $y \in D$이다. 다르부 (1)의 (iii)에 의해 $o(f, x, s) \le \sup f(D) - \inf f(D) \le c$이고, (1)의 (ii)에 의해 $o(f, x) \le c$이다.

(ii) (1)의 (iii)에 의해 $o(f, x, \delta) < r$인 양수 $\delta$가 있다. $s_0 = \delta/(2n)$으로 둔다. $0 < s \le s_0$이고 $y \in D$이면 모든 $k$에서 $|y_k - x_k| \le s$이므로 유클리드 (3)의 (iii)에 의해 $\lVert y - x \rVert \le ns \le \delta/2 < \delta$이고 $y \in B_R(x, \delta)$이다. $D$는 공집합이 아니므로 다르부 (1)의 (iii)에 의해 $\sup f(D) - \inf f(D) \le o(f, x, \delta) < r$이다.

**5의 증명.** $\mathbf{P}$의 $k$번째 분할의 점을 $a_k = t_{k,0} < t_{k,1} < \cdots < t_{k,\ell_k} = b_k$라 하자.

(i) $k$마다 $T_k = \{|t_{k,i} - x_k| : 0 \le i \le \ell_k,\ t_{k,i} \ne x_k\}$로 둔다. $1 \le \ell_k$이므로 $t_{k,0} \ne t_{k,\ell_k}$이고, 둘 가운데 적어도 하나는 $x_k$와 다르므로 $T_k$는 양수로 이루어진 공집합이 아닌 유한집합이다. [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)과 (5)에 의해 $T_k$의 최솟값 $\delta_k$가 있고 양수이며, 같은 까닭으로 $\delta = \min\{\delta_1, \dots, \delta_n\}$은 양수이다.

$y \in B_R(x, \delta)$라 하자. $k$를 고정하고 $u$, $v$를 $x_k$, $y_k$ 가운데 작지 않은 것과 크지 않은 것, 곧 $v \le u$이고 $\{u, v\} = \{x_k, y_k\}$인 것으로 둔다. $x$, $y \in R$이므로 $a_k \le v \le u \le b_k$이다. 유클리드 (3)의 (i)에 의해 $u - v = |y_k - x_k| \le \lVert y - x \rVert < \delta \le \delta_k$이다.

$1 \le i \le \ell_k$이고 $t_{k,i-1} \le v$, $u \le t_{k,i}$인 $i$가 있음을 보인다. $u \le t_{k,i}$인 $i \in \{0, \dots, \ell_k\}$ 전체의 집합은 $\ell_k$를 원소로 가지므로 가장 작은 원소 $i_0$이 있다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)).
- $i_0 = 0$이면 $u \le a_k \le v \le u$이므로 $v = u = a_k = t_{k,0}$이고, $i = 1$이 조건을 만족한다.
- $1 \le i_0$이면 $i_0$이 가장 작으므로 $t_{k,i_0-1} < u$이다. $v < t_{k,i_0-1}$이라고 하면 $t = t_{k,i_0-1}$은 $v < t < u$이므로 $x_k$와 다르고, $|t - x_k| < u - v < \delta_k$이다($x_k$가 $u$이든 $v$이든). 이것은 $|t - x_k| \in T_k$의 최솟값이 $\delta_k$라는 것과 어긋난다. 따라서 $t_{k,i_0-1} \le v$이고 $i = i_0$이 조건을 만족한다.

$k$마다 이렇게 얻은 $i$를 $\gamma(k)$로 두면 $\gamma \in \Lambda(\mathbf{P})$이고, 모든 $k$에서 $t_{k,\gamma(k)-1} \le x_k, y_k \le t_{k,\gamma(k)}$이므로 [[partition-of-a-box|상자의 분할]]의 작은 상자의 정의에 의해 $x, y \in R_\gamma$이다. ($k$마다의 $i$는 위의 경우 나눔으로 하나씩 정해지므로 $\gamma$는 함수로 정해진다.)

(ii) $G = \{\gamma \in \Lambda(\mathbf{P}) : x \in R_\gamma\}$로 둔다. (i)의 $\delta$와 $y = x$에서 $G$는 공집합이 아니고, $\Lambda(\mathbf{P})$의 부분집합이므로 유한집합이다([[partition-of-a-box|상자의 분할]]의 (1)의 (iii)). 실수 $M_\gamma - m_\gamma$ ($\gamma \in G$)의 최댓값을 $c$라 하고 그 값을 갖는 $\gamma_0 \in G$를 하나 잡는다. $x \in R_{\gamma_0}$이고 $c = M_{\gamma_0} - m_{\gamma_0}$이므로 $o(f, x) \le 2c$를 보이면 된다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). $y$, $z \in B_R(x, \delta)$이면 (i)에 의해 $x, y \in R_\gamma$와 $x, z \in R_{\gamma'}$인 $\gamma$, $\gamma' \in G$가 있고, 다르부 (4)와 [[triangle-inequality]]의 (4)에 의해
$$
\begin{aligned}
|f(y) - f(z)| &\le |f(y) - f(x)| \\
&\quad + |f(x) - f(z)| \\
&\le (M_\gamma - m_\gamma) \\
&\quad + (M_{\gamma'} - m_{\gamma'}) \le 2c
\end{aligned}
$$
이다. 다르부 (3)에 의해 $o(f, x, \delta) \le 2c$이고, (1)의 (ii)에 의해 $o(f, x) \le 2c$이다.

**6의 증명.** [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (7)의 (i)에 의해 $R = \{te_1 : a \le t \le b\}$이므로 $g$는 함수 $[a, b] \to \mathbb{R}$로 정해지고, $g([a, b]) = f(R)$이므로 $g$는 유계이다([[bounded-function]]). [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 $\lVert se_1 - te_1 \rVert = |s - t|$이므로
$$
B_R(te_1, \delta) = \{se_1 : s \in B_{[a, b]}(t, \delta)\}
$$
이고 $f(B_R(te_1, \delta)) = g(B_{[a, b]}(t, \delta))$이다. 같은 실수의 집합의 상한과 하한이므로([[upper-bound-and-supremum]], [[supremum-of-function-values]]) $o(f, te_1, \delta) = o(g, t, \delta)$이고, 두 하한도 같은 집합의 하한이므로 $o(f, te_1) = o(g, t)$이다. 마지막 문장은 이 항목의 (2)와 [[oscillation-of-a-function|점에서의 진동]]의 (2)이다($g$의 연속은 [[continuous-function]]의 것이다).
:::

## 예시와 반례

:::example[반평면에서 뛰는 함수의 진동]
$n = 2$이고 $R$가 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자라 합시다. $f(y) = 1$ ($y_1 \ge 1/2$), $f(y) = 0$ ($y_1 < 1/2$)로 정하면 $f$는 유계입니다.

- $x_1 = 1/2$인 $R$의 점 $x$에서: 모든 양수 $\delta$에 대하여 $B_R(x, \delta)$에는 $x$ 자신($f = 1$)과, $\delta$와 $1/2$ 가운데 작은 것의 절반을 $x_1$에서 뺀 점($f = 0$)이 들어 있습니다. 그래서 $o(f, x, \delta) = 1 - 0 = 1$이고 $o(f, x) = 1$입니다.
- $x_1 \ne 1/2$인 $R$의 점 $x$에서: $\delta = |x_1 - 1/2|$로 두면 $B_R(x, \delta)$의 점 $y$는 $|y_1 - x_1| < \delta$이므로 $y_1 - 1/2$의 부호가 $x_1 - 1/2$의 부호와 같고, $f$는 그 위에서 상수입니다. 그래서 $o(f, x) = 0$입니다.

따라서 $r$이 $0 < r \le 1$이면 $S_r = \{x \in R : x_1 = 1/2\}$이고, 이것은 $(1/2, 0)$과 $(1/2, 1)$이 정하는 퇴화 닫힌 상자입니다. $1 < r$이면 $S_r = \emptyset$이고, $r \le 0$이면 $S_r = R$입니다.
:::

:::example[(5)의 (ii)에서 2가 쓰이는 경우]
$R$가 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자이고, $g(y) = 1$ ($y_1 < 1/2$), $g(y) = 0$ ($y_1 = 1/2$), $g(y) = -1$ ($y_1 > 1/2$)이라 합시다. $\mathbf{P}$가 $R$의 $2$등분 균등 분할이면 작은 상자는 넷이고, $x = (1/2, 1/2)$은 넷 모두에 듭니다. 첫째 성분이 $1/2$ 이하인 두 작은 상자에서 $g$의 값은 $1$과 $0$이므로 $M_\gamma - m_\gamma = 1$이고, $1/2$ 이상인 두 작은 상자에서 $g$의 값은 $0$과 $-1$이므로 역시 $M_\gamma - m_\gamma = 1$입니다.

한편 모든 양수 $\delta$에 대하여 $B_R(x, \delta)$에는 첫째 성분이 $1/2$보다 조금 작은 점과 조금 큰 점이 있으므로 $o(g, x, \delta) = 1 - (-1) = 2$이고 $o(g, x) = 2$입니다. 따라서 $o(g, x) = 2 = 2 \cdot 1$이고, 이 $x$와 $\mathbf{P}$에서는 (5)의 (ii)의 $2$를 $1$로 바꾸면 성립하지 않습니다.
:::

## 확인 질문

:::check[$f$가 상수함수이면 $S_r$은 무엇인가?]
모든 $D$에서 $\sup f(D) = \inf f(D)$이므로 모든 $x$, $\delta$에서 $o(f, x, \delta) = 0$이고 $o(f, x) = 0$입니다. 그래서 $0 < r$이면 $S_r = \emptyset$이고 $r \le 0$이면 $S_r = R$입니다. (3)의 (ii)가 "$S_r$은 공집합이어도 된다"고 적는 경우입니다.
:::

:::check[$o(f, x) = 0$이면 (4)의 $D$ 위에서의 진동이 $0$인 양수 $s$가 있는가?]
꼭 그렇지는 않습니다. $R$가 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자이고 $f(y) = y_1$이면 $f$는 연속이므로 (2)에 의해 모든 점에서 $o(f, x) = 0$입니다. 그런데 $x = (1/2, 1/2)$이고 $0 < s \le 1/2$이면 $D$ 위에서 $f$의 값 전체는 $1/2 - s$부터 $1/2 + s$까지의 실수이므로 $D$ 위에서의 진동은 $2s$이고 양수입니다. (4)의 (ii)가 $o(f, x) < r$인 양수 $r$마다 $D$ 위의 진동을 $r$보다 작게 하는 $s$를 주는 것이고, $r = 0$에는 쓸 수 없습니다.
:::
