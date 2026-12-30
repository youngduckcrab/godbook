---
title: 거리를 위아래로 누르는 축소사상계
title_en: Bi-Lipschitz Iterated Function Systems
aliases: [양쪽 립시츠 축소사상계, 닮음이 아닌 축소사상계의 차원, bi-Lipschitz iterated function system]
kind: theorem
field: measure-theory
msc: ["28A80", "28A78"]
level: undergrad
summary: "닮음사상이 아니어도 각 사상이 거리를 줄이는 비가 위아래로 눌리고 조각들이 서로 떨어져 있으면, 끌개의 하우스도르프 차원은 아래쪽 비의 지수와 위쪽 비의 지수 사이에 있다. 두 비가 같으면 완비 거리공간 어디에서나 차원이 정확히 정해진다. 연분수로 만든 끌개에서 두 지수를 계산한다."
requires: [moran-hutchinson-theorem, open-set-condition, similarity-exponent, iterated-function-system, attractor-of-an-iterated-function-system, address-map, strongly-separated-attractors, hausdorff-measure, hausdorff-dimension, hausdorff-and-box-dimension, box-dimension, mass-distribution-principle, probability-on-infinite-sequences, stationary-measure-on-sequences, space-of-infinite-sequences-of-letters, complete-metric-space, compact-metric-space-is-complete, injective-surjective-bijective, real-power]
proof: full
sources:
  - ref: semmes-hausdorff-measure
    loc: "20절 (20.2) (p.19), 22절 Sequence spaces 의 (22.1)–(22.7) (p.20–21)"
    checked: original
    note: "출처는 글자가 n 개인 무한 열의 공간에 ρ^l 꼴의 거리를 주고 n ρ^α = 1 인 α 에서 하우스도르프 측도가 1 임을 증명한다. 예시 '글자의 무한 열의 공간'이 같은 대상을 (3)으로 다룬 것이다. 출처의 증명은 덮개를 크기가 같은 조각으로 바꾸어 세는 것이고 (3)의 증명은 질량 분포 원리를 쓴다. (1), (2), (4)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
[[iterated-function-system|축소사상계]]와 $f_u$, [[attractor-of-an-iterated-function-system|끌개]], [[strongly-separated-attractors|강한 분리 조건]]은 각 항목의 것이고, 지수는 [[similarity-exponent|축소비의 지수]]의 것이다. $\operatorname{dm}_s$와 하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]], 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]], 아래·위 상자 차원은 [[box-dimension]]의 것이고, $\mathbb{C}$의 부분집합의 상자 차원은 [[open-set-condition|열린집합 조건]]에서 정한 것이다.

$(X, d)$는 공집합이 아닌 [[complete-metric-space|완비 거리공간]]이고 $N$은 자연수이다. $f_1, \dots, f_N : X \to X$이고, 실수 $a_i$, $b_i$가 모든 $i$에서 $0 < a_i \le b_i < 1$이며 모든 $x, y \in X$에서
$$
\begin{aligned}
a_i\, d(x, y) &\le d(f_i(x), f_i(y)) \\
&\le b_i\, d(x, y)
\end{aligned}
$$
라 하자. $f_1, \dots, f_N$을 축소 상수 $b_1, \dots, b_N$의 축소사상계로 보고 그 끌개를 $K$라 한다. 각 $f_i$는 단사이다. 이 축소사상계가 강한 분리 조건을 만족한다고 하자. $\alpha$는 $a_1, \dots, a_N$의 지수이고 $\beta$는 $b_1, \dots, b_N$의 지수이다. $\eta$는 $i \ne j$이고 $p \in f_i(K)$, $q \in f_j(K)$이면 언제나 $d(p, q) \ge \eta$인 양의 실수이다. 그런 $\eta$는 있다.

1. (두 지수 사이) $\alpha \le \beta$이고
   $$
   \begin{gathered}
   \eta^{\alpha} \le \mathscr{H}^{\alpha}(K), \\
   \mathscr{H}^{\beta}(K) \le \operatorname{dm}_\beta(K)
   \end{gathered}
   $$
   이다. 따라서 $\alpha \le \dim_{\mathrm H} K \le \beta$이다.
2. (유클리드 공간에서) $X$가 $\mathbb{R}^n$, $\mathbb{R}$($n = 1$), $\mathbb{C}$($n = 2$) 가운데 하나의 부분집합이고 $d$가 부분공간 거리이면
   $$
   \begin{aligned}
   \alpha &\le \dim_{\mathrm H} K \le \underline{\dim}_{\mathrm B} K \\
   &\le \overline{\dim}_{\mathrm B} K \le \min\{n, \beta\}
   \end{aligned}
   $$
   이다.
3. (비가 하나로 정해지는 경우) 모든 $i$에서 $a_i = b_i$이면, $s = \alpha = \beta$에 대하여
   $$
   \eta^s \le \mathscr{H}^s(K) \le \operatorname{dm}_s(K)
   $$
   이고 $\dim_{\mathrm H} K = s$이다. $X$는 아무 완비 거리공간이어도 된다.
4. (긴 낱말로 좁히기) $m$이 자연수이고, 길이 $m$인 낱말 $u$마다 실수 $A_u$, $B_u$가 $0 < A_u \le B_u < 1$이며 모든 $x, y \in X$에서 $A_u\, d(x, y) \le d(f_u(x), f_u(y)) \le B_u\, d(x, y)$라 하자. 그러면 $\dim_{\mathrm H} K$는 $A_u$들의 지수 이상이고 $B_u$들의 지수 이하이다.
:::

:::english
Iterated function systems, the maps $f_u$, attractors, the strong separation condition and the exponent are those of the entries of those names. The value $\operatorname{dm}_s$, the Hausdorff measure $\mathscr{H}^s$, the Hausdorff dimension $\dim_{\mathrm H}$ and the lower and upper box dimensions are those of the respective entries, and box dimensions of subsets of $\mathbb{C}$ are as defined in the entry on the open set condition.

Let $(X, d)$ be a nonempty complete metric space and $N$ a natural number. Let $f_1, \dots, f_N : X \to X$, and let $a_i$, $b_i$ be real numbers with $0 < a_i \le b_i < 1$ such that
$$
\begin{aligned}
a_i\, d(x, y) &\le d(f_i(x), f_i(y)) \\
&\le b_i\, d(x, y)
\end{aligned}
$$
for all $i$ and all $x, y \in X$. Regard $f_1, \dots, f_N$ as an iterated function system with contraction constants $b_1, \dots, b_N$ and let $K$ be its attractor. Each $f_i$ is injective. Assume that the system satisfies the strong separation condition. Let $\alpha$ be the exponent of $a_1, \dots, a_N$ and $\beta$ the exponent of $b_1, \dots, b_N$. Let $\eta$ be a positive real number such that $d(p, q) \ge \eta$ whenever $i \ne j$, $p \in f_i(K)$ and $q \in f_j(K)$. Such an $\eta$ exists.

1. (Between two exponents) $\alpha \le \beta$ and
   $$
   \begin{gathered}
   \eta^{\alpha} \le \mathscr{H}^{\alpha}(K), \\
   \mathscr{H}^{\beta}(K) \le \operatorname{dm}_\beta(K).
   \end{gathered}
   $$
   Hence $\alpha \le \dim_{\mathrm H} K \le \beta$.
2. (In Euclidean spaces) If $X$ is a subset of one of $\mathbb{R}^n$, $\mathbb{R}$ (with $n = 1$), $\mathbb{C}$ (with $n = 2$) and $d$ is the subspace metric, then
   $$
   \begin{aligned}
   \alpha &\le \dim_{\mathrm H} K \le \underline{\dim}_{\mathrm B} K \\
   &\le \overline{\dim}_{\mathrm B} K \le \min\{n, \beta\}.
   \end{aligned}
   $$
3. (When the ratios are exact) If $a_i = b_i$ for every $i$, then for $s = \alpha = \beta$ we have
   $$
   \eta^s \le \mathscr{H}^s(K) \le \operatorname{dm}_s(K)
   $$
   and $\dim_{\mathrm H} K = s$. Here $X$ may be any complete metric space.
4. (Sharpening with longer words) Let $m$ be a natural number, and for each word $u$ of length $m$ let $A_u$, $B_u$ be real numbers with $0 < A_u \le B_u < 1$ and $A_u\, d(x, y) \le d(f_u(x), f_u(y)) \le B_u\, d(x, y)$ for all $x, y \in X$. Then $\dim_{\mathrm H} K$ is at least the exponent of the $A_u$ and at most the exponent of the $B_u$.
:::

## 직관

닮음사상은 모든 거리를 똑같은 비로 줄입니다. 분수함수나 제곱근 같은 사상은 그렇지 않아서, 자리에 따라 더 줄이기도 하고 덜 줄이기도 합니다. 그래도 줄이는 비가 $a_i$ 이상 $b_i$ 이하라는 것만 알면 차원을 두 수 사이에 가둘 수 있습니다. 조각이 $b_i$배보다 크지 않다는 것은 덮는 비용을 위에서 누르고, $a_i$배보다 작지 않다는 것은 조각끼리의 틈을 아래에서 받칩니다.

아래쪽 어림의 핵심은 틈입니다. 두 점의 주소가 처음 $k$글자까지 같고 그다음 글자에서 갈라진다고 합시다. 갈라지는 순간의 두 조각은 처음에는 거리가 $\eta$ 이상이었고, 앞의 $k$글자에 해당하는 사상들이 그 거리를 $a$들의 곱배 이상으로 남겨 둡니다. 그러므로 두 점이 아주 가까우면 주소의 앞부분이 길게 일치해야 합니다. 작은 집합 $U$ 안의 끌개의 점들은 모두 같은 멈춤 조각 하나에 들고, 그 조각의 질량은 작습니다.

열린집합 조건에서 쓴 것처럼 부피를 셀 필요가 없으므로, 이 논증은 부피가 없는 거리공간에서도 통합니다. 대신 조각들이 맞닿는 경우는 다루지 못합니다.

사상을 여러 번 합성한 $f_u$의 비를 따로 재면 어림을 더 좁힐 수 있습니다. $f_u$의 비는 $a$들의 곱 이상 $b$들의 곱 이하인데, 사상을 거듭 적용하는 동안 가장 많이 줄이는 자리나 가장 적게 줄이는 자리에만 계속 머무르기는 어려워서 양 끝의 값에 이르지 못하는 일이 많기 때문입니다. (4)가 그것을 허락합니다.

## 증명

:::idea
아래쪽은 글자 $i$를 확률 $a_i^{\alpha}$으로 고르는 베르누이 확률을 주소의 공간에 놓고 질량 분포 원리의 사상 꼴을 쓴다. 지름이 $r < \eta$인 집합 안의 점들의 주소는 모두 눈금 $r/\eta$의 멈춤 낱말 하나로 시작한다. 위쪽은 겹쳐도 성립하는 어림을 그대로 쓴다.
:::

:::hint
$x$, $y$가 서로 다른 주소이고 $w$가 둘의 공통된 앞부분 가운데 가장 긴 것이라 합시다. $d(\operatorname{adr}(x), \operatorname{adr}(y))$를 $w$와 $\eta$로 아래에서 눌러 보십시오.
:::

:::proof
$S = \{1, \dots, N\}$이고 $a_u = a_{u_1} \cdots a_{u_k}$로 쓴다. 가정을 되풀이해 쓰면 모든 낱말 $u$에서 $d(f_u(x), f_u(y)) \ge a_u\, d(x, y)$이다. $a_i > 0$이므로 $f_i(x) = f_i(y)$이면 $d(x, y) = 0$이고, $f_i$는 단사이다. $N \ge 2$이면 [[strongly-separated-attractors|강한 분리와 열의 공간]]의 (1)의 (iii)에 의해 $\eta$가 있다. $N = 1$이면 조건이 비어 있으므로 아무 양의 실수나 $\eta$가 된다.

**1의 증명.** $a_i \le b_i$이고 $\beta \ge 0$이므로 $\sum_i a_i^{\beta} \le \sum_i b_i^{\beta} = 1$이다. $\beta < \alpha$이면 [[similarity-exponent|축소비의 지수]]의 (1)의 (i)과 (ii)에 의해 $\sum_i a_i^{\beta} > 1$이어야 하므로 $\alpha \le \beta$이다. $\mathscr{H}^{\beta}(K) \le \operatorname{dm}_\beta(K)$와 $\dim_{\mathrm H} K \le \beta$는 [[moran-hutchinson-theorem|모란–허친슨 정리]]의 (1)이다.

아래쪽을 보이자. $\rho(i) = a_i^{\alpha}$의 합은 $1$이므로 $\rho$의 [[stationary-measure-on-sequences|베르누이 확률]] $\mu$가 있고 $\mu([u]) = a_u^{\alpha}$이다. [[mass-distribution-principle|질량 분포 원리]]의 (2)의 (i)을 $P = S^{\mathbb{N}}$, $\pi = \operatorname{adr}$([[address-map|주소 사상]]), 지수 $\alpha$, $\delta_0 = \eta$, $c = \eta^{-\alpha}$으로 쓴다.

$0 < r < \eta$이고 $U$가 공집합이 아니고 유계이며 $\operatorname{diam} U \le r$인 $X$의 열린집합이라 하자. $\operatorname{adr}^{-1}(U \cap K) = \emptyset$이면 $A = \emptyset$으로 잡는다. 아니면 $\operatorname{adr}(x) \in U \cap K$인 $x$를 하나 잡고, $\delta = r/\eta$로 둔다. $0 < \delta < 1$이므로 $a_1, \dots, a_N$의 눈금 $\delta$의 멈춤 낱말 가운데 $x$가 그것으로 시작하는 $u$가 하나 있다(축소비의 지수의 (2)의 (i)). $A = [u]$로 둔다.

$\operatorname{adr}(y) \in U \cap K$인 모든 $y$가 $u$로 시작함을 보이자. $y = x$이면 분명하다. $y \ne x$라 하고, 둘의 공통된 앞부분 가운데 가장 긴 낱말을 $w$라 하자. $x = w i x'$, $y = w j y'$이고 $i \ne j$이다. $p = \operatorname{adr}(i x') \in f_i(K)$, $q = \operatorname{adr}(j y') \in f_j(K)$로 두면 주소 사상의 (2)에 의해 $\operatorname{adr}(x) = f_w(p)$, $\operatorname{adr}(y) = f_w(q)$이고
$$
\begin{aligned}
r &\ge d(f_w(p), f_w(q)) \\
&\ge a_w\, d(p, q) \ge a_w\, \eta
\end{aligned}
$$
이다. 곧 $a_w \le \delta$이다. $u$는 멈춤 낱말이므로 $u$에서 끝 글자를 뗀 $u^-$는 $a_{u^-} > \delta$이고, $u^-$의 앞부분인 낱말 $w'$은 모두 $a_{w'} \ge a_{u^-} > \delta$이다. $w$와 $u$는 둘 다 $x$의 앞부분이고 $w$는 $u^-$의 앞부분이 아니므로, $w$는 $u$로 시작한다. 따라서 $y$도 $u$로 시작한다.

이것으로 $\operatorname{adr}^{-1}(U \cap K) \subseteq A$이다. 또 $a_u \le \delta$이고 $\alpha \ge 0$이므로 $\mu(A) = a_u^{\alpha} \le \delta^{\alpha} = \eta^{-\alpha} r^{\alpha}$이다. $A = \emptyset$일 때는 $\mu(A) = 0$이다. 질량 분포 원리에 의해 $\mathscr{H}^{\alpha}(K) \ge \eta^{\alpha}$이고 $\dim_{\mathrm H} K \ge \alpha$이다.

**2의 증명.** $X$가 $\mathbb{C}$의 부분집합이면 열린집합 조건의 항목에서 정한 거리를 보존하는 전단사로 $\mathbb{R}^2$로 옮긴다. 거리만으로 정해지는 가정과 결론은 모두 그대로이므로 $X$가 $\mathbb{R}^n$이나 $\mathbb{R}$의 부분집합이라 해도 된다. 축소비의 지수의 (3)의 (ii)를 축소 상수 $b_1, \dots, b_N$에 쓰면 $\overline{\dim}_{\mathrm B} K \le \min\{n, \beta\}$이고, 가운데 두 부등식은 [[hausdorff-and-box-dimension|하우스도르프 차원과 상자 차원의 비교]]의 (2)의 (ii)이다.

**3의 증명.** $a_i = b_i$이면 $\alpha = \beta$이므로 (1)에서 바로 나온다.

**4의 증명.** 길이 $m$인 낱말 전체 $S^m$에 번호를 붙인 $f_u$들은 축소 상수 $B_u$의 축소사상계이다. 끌개는 공집합이 아닌 콤팩트 집합으로서 상의 합집합이 자신인 하나뿐인 집합이고, 끌개의 (5)에 의해 $K = \bigcup_{u \in S^m} f_u(K)$이므로 이 축소사상계의 끌개도 $K$이다. $S^m$의 서로 다른 두 낱말 $u$, $v$에서 $f_u(K) \cap f_v(K) = \emptyset$이므로(강한 분리와 열의 공간의 (1)의 (ii)) 강한 분리 조건이 성립한다. 이 축소사상계에 (1)을 쓴다.
:::

## 예시와 반례

:::example[연분수로 만든 끌개]
$X = \left[\frac14, \frac12\right]$에서 $f_1(x) = \frac{1}{2 + x}$, $f_2(x) = \frac{1}{3 + x}$이라 합시다. $f_1(X) = \left[\frac25, \frac49\right]$이고 $f_2(X) = \left[\frac27, \frac{4}{13}\right]$이므로 두 사상은 $X$를 $X$ 안으로 보내고, 두 상은 떨어져 있습니다. 끌개의 점은
$$
\cfrac{1}{k_1 + \cfrac{1}{k_2 + \cdots}}
$$
꼴의 연분수에서 $k_j$를 모두 $2$나 $3$으로 고른 것입니다.
$$
\left|\frac{1}{k + x} - \frac{1}{k + y}\right| = \frac{|x - y|}{(k + x)(k + y)}
$$
이므로 $a_1 = \frac{4}{25}$, $b_1 = \frac{16}{81}$, $a_2 = \frac{4}{49}$, $b_2 = \frac{16}{169}$입니다. 두 지수를 계산하면 $\alpha = 0.3222\cdots$, $\beta = 0.3526\cdots$이고, 끌개의 하우스도르프 차원은 그 사이에 있습니다.

(4)를 $m = 2$로 쓰면 더 좁아집니다. $f_{kl}$을 정리하면 $k, l \in \{2, 3\}$마다 분모가 $k(l + x) + 1$인 분수함수이고, 비는 $\left(k\left(l + \frac12\right) + 1\right)^{-2}$ 이상 $\left(k\left(l + \frac14\right) + 1\right)^{-2}$ 이하입니다. 네 수의 지수는 $0.3307\cdots$과 $0.3437\cdots$입니다.
:::

:::example[글자의 무한 열의 공간]
$N \ge 2$이고 $0 < \rho < 1$이라 합시다. $S^{\mathbb{N}}$의 서로 다른 두 열 $x$, $y$의 처음 $l$글자가 같고 그다음 글자가 다르면 $d_\rho(x, y) = \rho^l$로 정합니다. [[space-of-infinite-sequences-of-letters|유한 개 글자의 무한 열의 공간]]의 거리는 $\frac{1}{l + 1}$이므로 두 거리는 가까운 정도를 다른 눈금으로 적은 것이고, $d_\rho$로도 콤팩트 거리공간이고 따라서 완비입니다([[compact-metric-space-is-complete|콤팩트 거리공간은 완비이다]]의 (1)). 글자 $i$를 앞에 붙이는 사상 $f_i$는 모든 거리를 꼭 $\rho$배로 줄입니다. 공간 전체가 끌개이고, 첫 글자가 다른 두 열의 거리는 $1$이므로 $\eta = 1$입니다. 공간의 지름도 $1$입니다.

(3)에 의해 $s = \frac{\ln N}{\ln(1/\rho)}$에서 $1 = \eta^s \le \mathscr{H}^s \le 1$이므로 $s$차원 측도는 꼭 $1$이고 차원은 $s$입니다. $\rho$를 $1$에 가깝게 잡으면 $s$는 얼마든지 커집니다. 유클리드 공간의 부분집합과 달리 차원에 정해진 한계가 없습니다.
:::

:::counterexample[강한 분리 조건을 빼면]
$\mathbb{R}$에서 $f_1$과 $f_2$가 둘 다 $x$를 $\frac{x}{2}$로 보내면 $a_i = b_i = \frac12$이고 두 지수는 모두 $1$이지만, 끌개는 $\{0\}$이고 차원은 $0$입니다. 위쪽 어림은 성립하고 아래쪽 어림은 깨집니다. 증명에서 $\eta$가 있어야 하는 자리가 바로 아래쪽 어림입니다.
:::

:::counterexample[아래쪽 비가 0 인 사상]
$a_i > 0$이라는 가정도 뺄 수 없습니다. $\mathbb{R}$에서 $f_1(x) = \frac{x}{2}$이고 $f_2$는 모든 점을 $1$로 보낸다고 합시다. 끌개는 $0$과 $2^{-m}$($m = 0, 1, 2, \dots$)으로 된 가산집합이라 차원이 $0$입니다. $f_1$의 비 $\frac12$ 하나의 지수도 $0$이어서 이 예에서는 맞는 것처럼 보이지만, $f_2$의 비로 양수를 하나라도 넣으면 지수가 양수가 되어 차원보다 커집니다. $f_2$에는 아래쪽 비로 쓸 양수가 없습니다.
:::

## 확인 질문

:::check[$\alpha < \beta$일 때 차원이 정해지는가?]
(1)만으로 $\dim_{\mathrm H} K$의 값을 정할 수 있습니까?

---

없습니다. (1)은 차원이 드는 범위를 줄 뿐입니다. 예시처럼 (4)로 범위를 좁힐 수는 있지만, 범위의 폭이 $0$으로 줄어드는지는 이 정리가 말해 주지 않습니다.
:::

:::check[$a_i$를 실제보다 작게, $b_i$를 실제보다 크게 잡으면?]
부등식은 여전히 성립합니다. 결론은 어떻게 달라집니까?

---

$\alpha$는 작아지고 $\beta$는 커집니다. 결론은 여전히 참이지만 범위가 넓어집니다. 쓸모 있는 어림을 얻으려면 두 비를 될 수 있는 대로 정확하게 잡아야 합니다.
:::
