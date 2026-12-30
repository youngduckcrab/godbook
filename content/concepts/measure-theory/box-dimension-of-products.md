---
title: 곱의 상자 차원
title_en: Box Dimension of Products
aliases: [곱집합의 상자 차원, box dimension of a product set]
kind: theorem
field: measure-theory
msc: ["28A80"]
level: undergrad
summary: "이어 붙인 집합과 만나는 격자 정육면체의 수가 두 집합의 것의 곱임을 보이고, 곱의 아래와 위 상자 차원이 두 집합의 상자 차원의 합으로 어떻게 눌리는지, 한쪽이 상자 차원을 가지면 등식이 됨을 증명한다."
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, double-counting, real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, maximum-of-finite-set, limit-of-sum-and-product, limits-preserve-inequalities, limit-superior-and-inferior, natural-logarithm, laws-of-logarithm, real-function-space, compact-metric-closed-and-bounded, euclidean-metric-on-rn, rn-identifications-and-concatenation, heine-borel-in-rn, covering-number-at-a-scale, box-dimension, box-dimension-by-grids, properties-of-box-dimension, box-dimension-of-countable-sets]
proof: full
sources:
  - ref: lima-moreira-marstrand
    loc: "2.2절 Dyadic squares, 성질 (1)–(4) (p.3–4)"
    checked: original
    note: "출처는 평면의 이진 정사각형의 성질을 적는다. 이 항목은 ℝ^{n+m} 의 격자 정육면체가 ℝⁿ 과 ℝᵐ 의 격자 정육면체를 이어 붙인 것임을 써서 곱의 상자 차원을 구한다. 이 항목의 진술 (1)–(4)와 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
격자 정육면체의 집합 $\mathcal{D}(\delta)$는 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 것이고, 상자 차원과 아래·위 상자 차원은 [[box-dimension]]의 것이며, 집합과 만나는 $\mathcal{D}(\delta)$의 원소의 개수 $G(\cdot, \delta)$는 [[box-dimension-by-grids|격자, 공, 떨어진 점으로 세기]]의 것이다. $n$, $m$은 자연수이고, $x \in \mathbb{R}^n$과 $y \in \mathbb{R}^m$을 이어 붙인 벡터 $x \frown y \in \mathbb{R}^{n+m}$은 [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 것이다. $A \subseteq \mathbb{R}^n$, $B \subseteq \mathbb{R}^m$에 대하여
$$
A \frown B = \{x \frown y : x \in A,\ y \in B\}
$$
로 쓴다. 이것은 $\mathbb{R}^{n+m}$의 부분집합이다.

$E \subseteq \mathbb{R}^n$과 $F \subseteq \mathbb{R}^m$이 공집합이 아니고 유계라 하자. 그러면 $E \frown F$도 공집합이 아니고 유계이며, 다음이 성립한다.

1. (격자의 곱) $\delta > 0$이 실수이면, $\mathbb{R}^n$과 $\mathbb{R}^m$의 $\mathcal{D}(\delta)$의 원소 $Q$, $Q'$의 순서쌍 $(Q, Q')$에 $Q \frown Q'$을 대응시키는 함수는 이 순서쌍 전체의 집합에서 $\mathbb{R}^{n+m}$의 $\mathcal{D}(\delta)$로의 전단사이다. 또
   $$
   G(E \frown F, \delta) = G(E, \delta)\, G(F, \delta)
   $$
   이다.
2. (부등식)
   $$
   \begin{aligned}
   &\underline{\dim}_{\mathrm B} E + \underline{\dim}_{\mathrm B} F \\
   &\ \le \underline{\dim}_{\mathrm B}(E \frown F) \\
   &\ \le \min\{\underline{\dim}_{\mathrm B} E + \overline{\dim}_{\mathrm B} F, \\
   &\qquad\quad\ \overline{\dim}_{\mathrm B} E + \underline{\dim}_{\mathrm B} F\} \\
   &\ \le \max\{\underline{\dim}_{\mathrm B} E + \overline{\dim}_{\mathrm B} F, \\
   &\qquad\quad\ \overline{\dim}_{\mathrm B} E + \underline{\dim}_{\mathrm B} F\} \\
   &\ \le \overline{\dim}_{\mathrm B}(E \frown F) \\
   &\ \le \overline{\dim}_{\mathrm B} E + \overline{\dim}_{\mathrm B} F
   \end{aligned}
   $$
   이다.
3. (한쪽의 상자 차원이 있으면) $F$가 상자 차원을 가지면
   $$
   \begin{aligned}
   &\underline{\dim}_{\mathrm B}(E \frown F) \\
   &\quad = \underline{\dim}_{\mathrm B} E + \dim_{\mathrm B} F, \\
   &\overline{\dim}_{\mathrm B}(E \frown F) \\
   &\quad = \overline{\dim}_{\mathrm B} E + \dim_{\mathrm B} F
   \end{aligned}
   $$
   이다. $E$와 $F$가 모두 상자 차원을 가지면 $E \frown F$도 상자 차원을 갖고 $\dim_{\mathrm B}(E \frown F) = \dim_{\mathrm B} E + \dim_{\mathrm B} F$이다. $E$와 $F$의 자리를 바꾸어도 같다.
4. ($\mathbb{R}$의 두 부분집합) $E, F \subseteq \mathbb{R}$이 공집합이 아니고 유계이면, $\mathbb{R}^2$의 부분집합 $\{(s, t) : s \in E,\ t \in F\}$에 대해서도 (2)와 (3)이 성립한다. 이때 오른쪽의 상자 차원은 $\mathbb{R}$의 부분집합 $E$, $F$의 것이다.
:::

:::english
The set $\mathcal{D}(\delta)$ of grid cubes is that of the entry on covering numbers, the box dimension and the lower and upper box dimensions are those of the entry on box dimension, and the number $G(\cdot, \delta)$ of elements of $\mathcal{D}(\delta)$ meeting a set is that of the entry on counting by grids. $n$, $m$ are natural numbers, and $x \frown y \in \mathbb{R}^{n+m}$ is the concatenation of $x \in \mathbb{R}^n$ and $y \in \mathbb{R}^m$. For $A \subseteq \mathbb{R}^n$ and $B \subseteq \mathbb{R}^m$ we write
$$
A \frown B = \{x \frown y : x \in A,\ y \in B\}.
$$
This is a subset of $\mathbb{R}^{n+m}$.

Let $E \subseteq \mathbb{R}^n$ and $F \subseteq \mathbb{R}^m$ be nonempty and bounded. Then $E \frown F$ is also nonempty and bounded, and the following hold.

1. (Products of grids) For real $\delta > 0$, the function sending the ordered pair $(Q, Q')$ of elements $Q$, $Q'$ of $\mathcal{D}(\delta)$ in $\mathbb{R}^n$ and $\mathbb{R}^m$ to $Q \frown Q'$ is a bijection from the set of all such pairs onto $\mathcal{D}(\delta)$ in $\mathbb{R}^{n+m}$. Moreover
   $$
   G(E \frown F, \delta) = G(E, \delta)\, G(F, \delta).
   $$
2. (Inequalities)
   $$
   \begin{aligned}
   &\underline{\dim}_{\mathrm B} E + \underline{\dim}_{\mathrm B} F \\
   &\ \le \underline{\dim}_{\mathrm B}(E \frown F) \\
   &\ \le \min\{\underline{\dim}_{\mathrm B} E + \overline{\dim}_{\mathrm B} F, \\
   &\qquad\quad\ \overline{\dim}_{\mathrm B} E + \underline{\dim}_{\mathrm B} F\} \\
   &\ \le \max\{\underline{\dim}_{\mathrm B} E + \overline{\dim}_{\mathrm B} F, \\
   &\qquad\quad\ \overline{\dim}_{\mathrm B} E + \underline{\dim}_{\mathrm B} F\} \\
   &\ \le \overline{\dim}_{\mathrm B}(E \frown F) \\
   &\ \le \overline{\dim}_{\mathrm B} E + \overline{\dim}_{\mathrm B} F.
   \end{aligned}
   $$
3. (When one factor has a box dimension) If $F$ has a box dimension, then
   $$
   \begin{aligned}
   &\underline{\dim}_{\mathrm B}(E \frown F) \\
   &\quad = \underline{\dim}_{\mathrm B} E + \dim_{\mathrm B} F, \\
   &\overline{\dim}_{\mathrm B}(E \frown F) \\
   &\quad = \overline{\dim}_{\mathrm B} E + \dim_{\mathrm B} F.
   \end{aligned}
   $$
   If both $E$ and $F$ have a box dimension, so does $E \frown F$, and $\dim_{\mathrm B}(E \frown F) = \dim_{\mathrm B} E + \dim_{\mathrm B} F$. The same holds with the roles of $E$ and $F$ exchanged.
4. (Two subsets of $\mathbb{R}$) If $E, F \subseteq \mathbb{R}$ are nonempty and bounded, then (2) and (3) also hold for the subset $\{(s, t) : s \in E,\ t \in F\}$ of $\mathbb{R}^2$. Here the box dimensions on the right-hand sides are those of the subsets $E$, $F$ of $\mathbb{R}$.
:::

## 직관

가로 칸을 $3$개, 세로 칸을 $5$개 지나는 두 집합을 가로축과 세로축에 놓으면, 그 곱은 모눈의 칸을 $3 \cdot 5 = 15$개 지납니다. 칸의 수가 곱해지므로 로그를 취하면 더해지고, 차원도 더해집니다. 선분의 차원 $1$ 둘을 더하면 정사각형의 차원 $2$가 되는 것과 같은 일입니다.

극한이 없을 때는 조심해야 합니다. $E$의 칸 수가 빨리 자라는 눈금과 $F$의 칸 수가 빨리 자라는 눈금이 서로 다를 수 있기 때문입니다. 두 수열이 엇갈리며 오르내리면 합의 하극한은 하극한의 합보다 클 수 있고, 합의 상극한은 상극한의 합보다 작을 수 있습니다. (2)의 부등식들은 이 엇갈림이 어디까지 갈 수 있는지를 말합니다. 한쪽이 극한을 가지면 엇갈릴 것이 없으므로 (3)의 등식이 됩니다.

## 증명

:::idea
(1)은 좌표를 앞의 $n$개와 뒤의 $m$개로 나누어 읽는 것입니다. (1)에 로그를 취하면 (2)는 유계인 두 수열의 합의 상극한과 하극한에 관한 부등식이 됩니다.
:::

:::hint
$\inf\{u_j + v_j : j \ge k\} \le \inf\{u_j : j \ge k\} + \sup\{v_j : j \ge k\}$는 왜 성립합니까?
:::

:::proof
$E \frown F$가 공집합이 아닌 것은 정의에서 바로 나온다. $E$와 $F$가 유계이면 [[heine-borel-in-rn|하이네–보렐 정리]]의 (2)에 의해 두 집합의 점의 성분의 절댓값이 모두 $r$ 이하인 $r > 0$이 있고, $E \frown F$의 점의 성분은 $E$나 $F$의 점의 성분이므로 같은 정리에 의해 $E \frown F$는 유계이다. "격자 (n)"은 [[box-dimension-by-grids|격자, 공, 떨어진 점으로 세기]]의 번호이다.

**1의 증명.** $p \in \mathbb{Z}^n$, $q \in \mathbb{Z}^m$이면 $p \frown q \in \mathbb{Z}^{n+m}$이고, 성분마다의 조건을 앞의 $n$개와 뒤의 $m$개로 나누면
$$
Q_\delta(p) \frown Q_\delta(q) = Q_\delta(p \frown q)
$$
이다. [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 (i)에 의해 $\mathbb{Z}^{n+m}$의 모든 원소는 이런 $p \frown q$로 정확히 한 가지로 쓰이고, [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 (4)의 (i)에 의해 격자 정육면체는 그 번호로 정확히 하나로 정해진다. 따라서 진술의 함수는 전단사이다.

$Q \frown Q'$이 $E \frown F$와 만나는 것은 정확히 $Q$가 $E$와 만나고 $Q'$이 $F$와 만날 때이다. $x \frown y$가 $Q \frown Q'$과 $E \frown F$에 모두 들면, 이어 붙인 벡터의 두 조각이 하나로 정해지므로 $x \in Q \cap E$이고 $y \in Q' \cap F$이다. 거꾸로 $x \in Q \cap E$이고 $y \in Q' \cap F$이면 $x \frown y$가 둘 다에 든다. 그러므로 $E \frown F$와 만나는 정육면체는 $E$와 만나는 $Q$와 $F$와 만나는 $Q'$의 순서쌍과 하나씩 대응하고, [[double-counting|두 가지로 세기]]의 (4)에 의해 개수는 $G(E, \delta)\,G(F, \delta)$이다.

**2의 증명.** 자연수 $k$에 대하여
$$
\begin{aligned}
u_k &= \frac{\ln G(E, 2^{-k})}{k \ln 2}, \\
v_k &= \frac{\ln G(F, 2^{-k})}{k \ln 2}
\end{aligned}
$$
로 두자. (1)과 [[laws-of-logarithm|로그의 법칙]]의 (1)에 의해 $\dfrac{\ln G(E \frown F, 2^{-k})}{k \ln 2} = u_k + v_k$이다. 격자 (4)에 의해 $(u_k)$, $(v_k)$, $(u_k + v_k)$는 유계이고, 그 하극한과 상극한은 차례로 $E$, $F$, $E \frown F$의 아래 상자 차원과 위 상자 차원이다.

$k$마다
$$
\begin{aligned}
B_k &= \inf\{u_j : j \ge k\}, \\
A_k &= \sup\{u_j : j \ge k\}, \\
B'_k &= \inf\{v_j : j \ge k\}, \\
A'_k &= \sup\{v_j : j \ge k\}
\end{aligned}
$$
로 쓰고, $u_j + v_j$($j \ge k$)의 하한과 상한을 $I_k$, $J_k$로 쓴다. $j \ge k$이면
$$
\begin{gathered}
B_k + B'_k \le u_j + v_j \le A_k + A'_k, \\
u_j + v_j \le u_j + A'_k, \\
u_j + v_j \ge B_k + v_j
\end{gathered}
$$
이다. 첫 줄에서 $B_k + B'_k \le I_k$이고 $J_k \le A_k + A'_k$이다. 둘째 줄에서 모든 $j \ge k$에 대하여 $I_k \le u_j + A'_k$이므로 $I_k - A'_k \le B_k$, 곧 $I_k \le B_k + A'_k$이다. 셋째 줄에서 모든 $j \ge k$에 대하여 $v_j \le J_k - B_k$이므로 $A'_k \le J_k - B_k$, 곧 $B_k + A'_k \le J_k$이다. $u$와 $v$의 자리를 바꾸면 $I_k \le A_k + B'_k \le J_k$이다.

[[limit-superior-and-inferior|상극한과 하극한]]의 정의에 의해 이 수열들은 모두 수렴하고, 극한은 해당하는 하극한과 상극한이다. [[limit-of-sum-and-product|합의 극한]]의 (1)과 [[limits-preserve-inequalities|극한과 부등식]]에 의해 다섯 부등식 $B_k + B'_k \le I_k$, $I_k \le B_k + A'_k \le J_k$, $I_k \le A_k + B'_k \le J_k$, $J_k \le A_k + A'_k$의 극한을 취하면 진술의 부등식이 모두 나온다.

**3의 증명.** $F$가 상자 차원을 가지면 $\underline{\dim}_{\mathrm B} F = \overline{\dim}_{\mathrm B} F = \dim_{\mathrm B} F$이다. (2)의 첫째와 둘째 부등식에 의해
$$
\begin{aligned}
&\underline{\dim}_{\mathrm B} E + \dim_{\mathrm B} F \\
&\quad \le \underline{\dim}_{\mathrm B}(E \frown F) \\
&\quad \le \underline{\dim}_{\mathrm B} E + \dim_{\mathrm B} F
\end{aligned}
$$
이고, 마지막 두 부등식에 의해
$$
\begin{aligned}
&\overline{\dim}_{\mathrm B} E + \dim_{\mathrm B} F \\
&\quad \le \overline{\dim}_{\mathrm B}(E \frown F) \\
&\quad \le \overline{\dim}_{\mathrm B} E + \dim_{\mathrm B} F
\end{aligned}
$$
이다. $E$도 상자 차원을 가지면 두 값이 같다. $E$가 상자 차원을 가질 때도 같은 방법이다.

**4의 증명.** $E^{*} = \{se_1 : s \in E\}$와 $F^{*} = \{te_1 : t \in F\}$는 $\mathbb{R}^1$의 부분집합이고 $E^{*} \frown F^{*} = \{(s, t) : s \in E,\ t \in F\}$이다. [[box-dimension]]의 (5)에 의해 $E^{*}$와 $F^{*}$의 두 상자 차원은 $E$와 $F$의 것과 같으므로, $n = m = 1$인 (2)와 (3)을 $E^{*}$와 $F^{*}$에 쓴다.
:::

## 예시와 반례

:::example[역수의 집합과 구간의 곱]
$H = \{0\} \cup \{1/m : m \in \mathbb{N}\}$이면 [[box-dimension-of-countable-sets|가산집합의 상자 차원]]의 (1)에 의해 $\dim_{\mathrm B} H = \frac{1}{2}$입니다. $\mathbb{R}^2$의 집합 $\{(s, t) : s \in H,\ 0 \le t \le 1\}$은 세로 선분들이 왼쪽으로 갈수록 촘촘해지는 빗 모양이고, (3)과 (4)에 의해 상자 차원은 $\frac{1}{2} + 1 = \frac{3}{2}$입니다. $\{(s, t) : s, t \in H\}$의 상자 차원은 $1$입니다.
:::

:::example[수열로 보는 엇갈림]
$k$번째 항 $u_k$가 $k$가 홀수일 때 $0$, 짝수일 때 $1$이고 $v_k = 1 - u_k$라 합시다. 두 수열의 하극한은 $0$, 상극한은 $1$이지만 $u_k + v_k$는 늘 $1$이므로 하극한도 상극한도 $1$입니다. (2)의 증명의 부등식에서 첫째와 마지막이 등식이 아니고 가운데 넷이 모두 $1$인 경우입니다.
:::

:::counterexample[곱이 아닌 평면 집합]
$E = \{(t, t) : 0 \le t \le 1\} \subseteq \mathbb{R}^2$의 첫째 좌표의 집합과 둘째 좌표의 집합은 모두 $[0, 1]$이지만 $\dim_{\mathrm B} E = 1$입니다([[box-dimension]]의 (4)의 (iii)). (3)은 두 집합의 점을 모두 짝지은 집합에 관한 것이고, 평면의 집합 하나와 그 좌표의 집합들에 관한 것이 아닙니다.
:::

## 확인 질문

:::check[$F \subseteq \mathbb{R}^m$이 한 점 집합이면 $E \frown F$의 두 상자 차원은?]
$E$의 것과 같습니다. $\dim_{\mathrm B} F = 0$이므로 (3)에서 바로 나옵니다.
:::

:::check[$Q = \{q \in \mathbb{Q} : 0 \le q \le 1\}$일 때 $\{(s, t) : s, t \in Q\}$의 상자 차원은?]
$2$입니다. $\dim_{\mathrm B} Q = 1$이므로 (4)에 의해 $1 + 1$입니다. 이 집합의 폐포가 닫힌 정사각형이라는 것을 써서 [[properties-of-box-dimension|상자 차원의 성질]]의 (2)로 구해도 같습니다.
:::
