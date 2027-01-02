---
title: 다양체의 매끄러운 단위분할
title_en: "Smooth Partitions of Unity on Manifolds"
aliases: ["다양체의 단위분할", "첨자가 같은 단위분할", "고유 사상", "고유한 매끄러운 함수", "매끄러운 상계", "partition of unity on a manifold", "proper map", "exhaustion function"]
kind: theorem
field: low-dimensional-topology
msc: ["57R05", "58C25"]
level: grad
summary: "다양체의 아무 열린 덮개에 대해서도, 받침이 콤팩트하고 덮개의 원소에 드는 매끄러운 함수들의 국소 유한한 합으로 1 을 쓸 수 있음을 증명한다. 닫힌집합에서 1 인 함수, 국소적으로 유계인 함수의 매끄러운 상계, 고유한 매끄러운 함수를 얻는다."
requires: [compact-exhaustion-of-a-manifold, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, smooth-bump-functions, interior-and-closure, compact-space, finite-sum-of-reals]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Partitions of unity, 1-manifolds.tex:836–931"
    checked: original
    note: "(3)은 명제 836–844행이고, 출처는 이것을 단위분할의 존재에서 끌어낸다(926–931행). 단위분할의 존재 정리(921–924행)는 증명을 생략한다. (2)의 (ii)가 그 정리이며, 여기서는 번호 붙은 덮개로 진술한다."
  - ref: chua-differential-geometry
    loc: "Bump functions and partitions of unity, dg.tex:640–684"
    checked: original
    note: "출처의 정의는 점마다 0 이 아닌 함수가 유한 개라는 것만 요구한다(651행). 콤팩트한 다양체에서 범프 함수를 합으로 나누는 증명(667–682행)을 국소 유한한 덮개로 넓힌 것이 (2)의 증명이다. 예시 '계량을 이어 붙이는 방식'은 640–661행에서 접공간의 내적을 이어 붙이는 것과 같은 방법이다."
  - ref: benedetti-differential-topology
    loc: "p. 36–37"
    checked: original
    note: "유클리드 공간에서 범프 함수를 그 합으로 나눈다. p. 36 은 유한한 덮개, p. 37 의 Remark 1.15 는 열린집합의 아무 열린 덮개를 세분하는 국소 유한한 공의 덮개를 쓴다. p. 36 에는 예시 '계량을 이어 붙이는 방식'처럼 리만 계량을 이어 붙이는 식이 있다."
  - ref: rossetti-differentiable-manifolds
    loc: "Differentiable Manifolds.tex:2762–2764"
    checked: original
    note: "아무 열린 덮개에 딸린 매끄러운 단위분할이 있다는 정리의 진술이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$M$은 $m$차원 [[abstract-smooth-manifold|매끄러운 다양체]]이고, 매끄러운 사상, $C^\infty(M)$, 받침 $\operatorname{supp} f$는 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 것, 국소 유한은 [[compact-exhaustion-of-a-manifold|콤팩트 소진과 국소 유한 덮개]]의 것이다. $P$는 자연수이다.

**국소 유한한 합.** 매끄러운 사상 $f_i : M \to \mathbb{R}^P$의 가족 $(f_i)_{i \in I}$에서 받침의 가족 $(\operatorname{supp} f_i)_{i \in I}$가 국소 유한하면, 모든 $p \in M$에서 $f_i(p) \ne 0$인 $i$는 유한 개이다. 그런 $i$들에 대한 유한합을 $\sum_{i \in I} f_i(p)$로 쓴다.

**단위분할.** $C^\infty(M)$의 원소의 가족 $(\rho_i)_{i \in I}$가 다음을 만족할 때 $M$의 **매끄러운 단위분할**(smooth partition of unity)이라 한다: 모든 $i$에서 $0 \le \rho_i \le 1$이고, $(\operatorname{supp} \rho_i)_{i \in I}$가 국소 유한하며, 모든 $p \in M$에서 $\sum_{i \in I} \rho_i(p) = 1$이다.

**고유 사상.** 위상공간 사이의 연속함수 $f : X \to Y$가 **고유 사상**(proper map)이라는 것은, 모든 콤팩트 집합 $C \subseteq Y$의 역상 $f^{-1}(C)$가 콤팩트하다는 뜻이다.

다음이 성립한다.

1. (국소 유한한 합) 국소 유한한 받침을 갖는 매끄러운 사상의 가족의 합 $\sum_{i \in I} f_i : M \to \mathbb{R}^P$는 매끄럽고 $\operatorname{supp} \sum_{i \in I} f_i \subseteq \bigcup_{i \in I} \operatorname{supp} f_i$이다.
2. (단위분할의 존재)
   - (i) $\mathcal{U}$가 $M$의 열린 덮개이면, 첨자의 집합이 $\mathbb{N}$의 부분집합 $\kappa$이고 모든 $\operatorname{supp} \rho_k$가 콤팩트하며 $\mathcal{U}$의 어떤 원소와 $M$의 어떤 차트의 정의역에 포함되는 매끄러운 단위분할 $(\rho_k)_{k \in \kappa}$가 있다.
   - (ii) $A \subseteq \mathbb{N}$이고 열린집합 $O_n$, $n \in A$가 $M$을 덮으면, 모든 $n \in A$에서 $\operatorname{supp} \sigma_n \subseteq O_n$인 매끄러운 단위분할 $(\sigma_n)_{n \in A}$가 있다.
3. (닫힌집합에서 $1$인 함수) $A \subseteq M$이 닫혀 있고 $O \subseteq M$이 $A \subseteq O$인 열린집합이면, 모든 점에서 $0 \le f \le 1$이고 $A$를 포함하는 어떤 열린집합 위에서 $f = 1$이며 $\operatorname{supp} f \subseteq O$인 $f \in C^\infty(M)$이 있다. $A$가 콤팩트하면 $\operatorname{supp} f$도 콤팩트하게 잡을 수 있다.
4. (매끄러운 상계) 함수 $h : M \to \mathbb{R}$가 모든 점의 어떤 근방에서 위로 유계이면, 모든 $p \in M$에서 $f(p) > h(p)$이고 $f(p) \ge 1$인 $f \in C^\infty(M)$이 있다. 따라서 $\delta : M \to \mathbb{R}$가 양의 값만 갖는 연속함수이면 모든 점에서 $0 < \varepsilon < \delta$인 $\varepsilon \in C^\infty(M)$이 있다.
5. (고유한 함수) 모든 점에서 $f \ge 1$이고, 모든 실수 $c$에서 $\{p \in M : f(p) \le c\}$가 콤팩트한 $f \in C^\infty(M)$이 있다. 이 $f : M \to \mathbb{R}$는 고유 사상이다.
:::

:::english
Let $M$ be a smooth manifold. If the supports of smooth maps $f_i : M \to \mathbb{R}^P$ form a locally finite family, then at each $p$ only finitely many $f_i(p)$ are nonzero and $\sum_i f_i(p)$ denotes their sum. A **smooth partition of unity** is a family $(\rho_i)$ in $C^\infty(M)$ with $0 \le \rho_i \le 1$, locally finite supports, and $\sum_i \rho_i = 1$. A continuous map is a **proper map** if preimages of compact sets are compact.

1. (Locally finite sums) Such a sum is smooth, and its support lies in the union of the supports.
2. (Existence) (i) For every open cover $\mathcal{U}$ there is a smooth partition of unity indexed by a subset of $\mathbb{N}$ such that each support is compact and lies in a member of $\mathcal{U}$ and in the domain of a chart. (ii) If open sets $O_n$, $n \in A \subseteq \mathbb{N}$, cover $M$, there is a smooth partition of unity $(\sigma_n)_{n \in A}$ with $\operatorname{supp} \sigma_n \subseteq O_n$.
3. (Functions equal to $1$ on a closed set) If $A$ is closed, $O$ is open and $A \subseteq O$, some $f \in C^\infty(M)$ has $0 \le f \le 1$, equals $1$ on an open set containing $A$, and has $\operatorname{supp} f \subseteq O$. If $A$ is compact, $\operatorname{supp} f$ can be taken compact.
4. (Smooth upper bounds) If $h : M \to \mathbb{R}$ is bounded above near every point, some $f \in C^\infty(M)$ satisfies $f > h$ and $f \ge 1$ everywhere. Hence for every positive continuous $\delta$ there is $\varepsilon \in C^\infty(M)$ with $0 < \varepsilon < \delta$.
5. (Proper functions) Some $f \in C^\infty(M)$ has $f \ge 1$ and $\{f \le c\}$ compact for every real $c$; it is a proper map $M \to \mathbb{R}$.
:::

## 직관

단위분할은 상수함수 $1$을 작은 조각들로 나누는 일입니다. 차트마다 만든 것 $s_i$가 있을 때 $\sum \rho_i s_i$로 섞으면, 각 점에서 그 점의 둘레에 있는 몇 개의 차트가 낸 값의 가중 평균이 됩니다. 평균을 취해도 깨지지 않는 성질, 가령 "양수이다"나 "어떤 값보다 크다"는 그대로 남습니다. (4)와 (5)가 이 방식을 씁니다.

[[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)는 $\mathbb{R}^N$의 콤팩트 집합에서 유한 개의 함수로 $1$을 만들었습니다. 새로 얻은 것은 다양체가 콤팩트하지 않아도 되고, 덮개가 유한하지 않아도 된다는 점입니다. 유한 대신 국소 유한을 쓰므로 합은 각 점의 둘레에서 여전히 유한합입니다.

## 증명

:::idea
공의 열에서 고른 국소 유한한 공마다 범프 함수를 놓고 그 합으로 나눈다. (4)와 (5)는 단위분할의 계수를 상수 대신 번호마다 다른 수로 바꾼 것이다.
:::

:::hint
(5)에서 $f = \sum_k k\rho_k$로 두어라. $f(p) \le c$이면 $\rho_k(p) > 0$인 $k \le c$가 있다.
:::

:::proof
**(1).** $p \in M$의 열린 근방 $O$가 유한집합 $E \subseteq I$의 $\operatorname{supp} f_i$들과만 만나면 $O$에서 합은 $\sum_{i \in E} f_i$이므로 매끄럽다. 매끄러움은 국소적인 성질이므로([[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (2)의 (iii)) 합은 $M$에서 매끄럽다. 합이 $0$이 아닌 점은 $\bigcup \operatorname{supp} f_i$에 들고, 이 집합은 [[compact-exhaustion-of-a-manifold|콤팩트 소진과 국소 유한 덮개]]의 (5)의 (i)에 의해 닫혀 있다.

**(2).** $M = \emptyset$이면 (i)에서는 $\kappa = \emptyset$을, (ii)에서는 빈 함수들을 쓴다. $M \ne \emptyset$이라 하자. (i) 공의 열을 잡고 $\kappa$를 $\mathcal{U}$에 대한 같은 정리의 (4)의 집합이라 하자. $k \in \kappa$마다, $m \ge 1$이면 $C(c_k, r_k)$와 $B(c_k, 2r_k)$의 [[smooth-bump-functions|범프 함수]] $\beta$에 대하여 $U_k$에서 $\beta \circ x_k$, $M - \overline{B_k'}$에서 $0$인 함수를 $\beta_k$라 하고, $m = 0$이면 $B_k$에서 $1$, 밖에서 $0$인 함수를 $\beta_k$라 하자. $\beta$는 $B(c_k, 2r_k)$ 밖에서 $0$이므로 두 정의는 겹치는 곳에서 같고, 두 열린집합이 $M$을 덮으므로 $\beta_k \in C^\infty(M)$이다. $0 \le \beta_k \le 1$이고 $B_k$에서 $\beta_k = 1$이며 $\operatorname{supp} \beta_k \subseteq \overline{B_k'}$이다. 그래서 받침들은 국소 유한하고 $s = \sum_{k \in \kappa} \beta_k$는 매끄럽다. $B_k$, $k \in \kappa$가 $M$을 덮으므로 $s \ge 1$이다. $\rho_k = \beta_k/s$로 두면 된다. $\overline{B_k'}$은 콤팩트하고 $\mathcal{U}$의 어떤 원소와 $U_k$에 포함되며, $\operatorname{supp} \rho_k$는 그 닫힌 부분집합이므로 콤팩트하다.

(ii) $\mathcal{U} = \{O_n : n \in A\}$에 대한 (i)의 $(\rho_k)_{k \in \kappa}$를 잡고, $\operatorname{supp} \rho_k \subseteq O_n$인 가장 작은 $n \in A$를 $n(k)$라 하자. $n \in A$마다
$$
\sigma_n = \sum_{k \in \kappa,\ n(k) = n} \rho_k
$$
로 둔다. (1)에 의해 $\sigma_n$은 매끄럽고 $\operatorname{supp} \sigma_n$은 $n(k) = n$인 $\operatorname{supp} \rho_k$들의 합집합에 포함되므로 $O_n$에 포함된다. $p$의 근방 $O$가 유한 개의 $\operatorname{supp} \rho_k$와만 만나면 $O$는 그 $k$들의 $n(k)$가 아닌 $n$의 $\operatorname{supp} \sigma_n$과 만나지 않으므로 국소 유한하다. 합은 $\sum_{k} \rho_k = 1$이고 $0 \le \sigma_n \le 1$이다.

**(3).** $O_1 = O$, $O_2 = M - A$는 열린 덮개이다. (2)의 (ii)의 $\sigma_1$은 $A$에서 $1$이다($\sigma_2$의 받침이 $A$와 만나지 않으므로). $\theta$를 $0$에서 $\tfrac{1}{2}$까지의 [[smooth-bump-functions|이음 함수]]라 하고 $f = \theta \circ \sigma_1$로 두면, 열린집합 $\{\sigma_1 > \tfrac{1}{2}\} \supseteq A$에서 $f = 1$이고 $\theta(0) = 0$이므로 $\operatorname{supp} f \subseteq \operatorname{supp} \sigma_1 \subseteq O$이다. $A$가 콤팩트하면 $(K_j)$를 콤팩트 소진이라 하고 $A \subseteq K_j$인 $j$를 잡아 $O$ 대신 $O \cap \operatorname{Int} K_{j+1}$에 앞의 결과를 쓴다. 받침은 $K_{j+1}$의 닫힌 부분집합이다.

**(4).** $M$ 하나로 이루어진 덮개에 대한 (2)의 (i)의 $(\rho_k)_{k \in \kappa}$를 잡는다. 콤팩트 집합 $\operatorname{supp} \rho_k$는 $h$가 위로 유계인 열린집합 유한 개로 덮이므로 $h$는 그 위에서 위로 유계이다. $\operatorname{supp} \rho_k$의 모든 점에서 $h < c$인 가장 작은 자연수 $c$를 $c_k$라 하고 $f = \sum_{k \in \kappa} c_k\rho_k$로 둔다. $p \in M$이고 $\rho_k(p) > 0$이면 $c_k > h(p)$이고 $c_k \ge 1$이므로
$$
\begin{aligned}
&f(p) - h(p) \\
&\quad = \sum_{k \in \kappa} (c_k - h(p))\rho_k(p) > 0
\end{aligned}
$$
이고 $f(p) \ge 1$이다. 연속인 $\delta > 0$에 대하여 $h = 1/\delta$는 연속이므로 모든 점의 근방에서 유계이고, 이 $h$에 대한 $f$로 $\varepsilon = 1/f$를 정하면 $0 < \varepsilon < \delta$이다.

**(5).** 같은 $(\rho_k)$로 $f = \sum_{k \in \kappa} k\rho_k$라 하자. $k \ge 1$이므로 $f \ge 1$이다. $f(p) \le c$이면 $\rho_k(p) > 0$이고 $k \le c$인 $k$가 있다. 그렇지 않으면 $\rho_k(p) > 0$인 모든 $k$가 $c$보다 커서 $f(p) > c$이기 때문이다. 따라서 $\{f \le c\}$는 $k \le c$인 유한 개의 $\operatorname{supp} \rho_k$의 합집합에 포함되는 닫힌집합이고 콤팩트하다. $C \subseteq \mathbb{R}$가 콤팩트하면 닫혀 있고 유계이므로 $f^{-1}(C)$는 어떤 $\{f \le c\}$의 닫힌 부분집합이고 콤팩트하다.
:::

## 예시와 반례

:::example[계량을 이어 붙이는 방식]
차트 $(U_n, x_n)_{n \in A}$가 $M$을 덮고, $n$마다 $U_n$에서 양의 값만 갖는 매끄러운 함수 $g_n$이 주어졌다고 합시다. (2)의 (ii)의 $(\sigma_n)$으로 $g = \sum_n \sigma_ng_n$을 만들면($\sigma_ng_n$은 $U_n$ 밖에서 $0$으로 늘린 것입니다) $g$는 $M$ 전체에서 매끄럽고 양의 값만 갖습니다. 각 점에서 $\sigma_n(p) > 0$인 $n$이 있고 그때 $g_n(p) > 0$이기 때문입니다. 내적처럼 양수배와 합에 닫힌 조건을 갖는 것은 같은 방법으로 이어 붙일 수 있습니다.
:::

:::counterexample[평균이 지키지 못하는 성질]
$0$이 아닌 값을 갖는 함수는 단위분할로 이어 붙일 수 없습니다. $M = \mathbb{R}$을 $(-\infty, 1)$과 $(-1, \infty)$로 덮고 앞에서 $-1$, 뒤에서 $1$인 상수함수를 주면, $\sigma_2 - \sigma_1$은 연속이고 $-1$과 $1$을 모두 값으로 가지므로 어디선가 $0$입니다. 반대 부호의 값이 평균에서 지워집니다.
:::

:::counterexample[받침이 콤팩트하고 첨자가 같은 단위분할]
$M = \mathbb{R}$이고 덮개가 $O_1 = \mathbb{R}$ 하나이면 (2)의 (ii)의 $\sigma_1$은 상수함수 $1$이고 받침은 콤팩트하지 않습니다. 이 예처럼 첨자를 덮개와 맞추는 것과 받침을 콤팩트하게 하는 것을 함께 얻을 수 없는 덮개가 있습니다. (2)가 두 진술로 나뉘어 있는 까닭입니다.
:::

## 확인 질문

:::check[(5)의 $f$가 유계일 수 있는가?]
$M$이 콤팩트할 때에만 그렇습니다. 모든 점에서 $f \le c$이면 $M = \{f \le c\}$가 콤팩트합니다. 거꾸로 $M$이 콤팩트하면 모든 연속함수가 유계입니다.
:::

:::check[실직선에서 $f(t) = \arctan t + 2$는 고유 사상 $\mathbb{R} \to \mathbb{R}$인가? $t^2 + 1$은 어떤가?]
앞의 것은 아닙니다. $[0, 4]$의 역상이 $\mathbb{R}$ 전체입니다. $t^2 + 1$은 $\{t^2 + 1 \le c\}$가 닫힌 유계 집합이므로 고유 사상입니다.
:::
