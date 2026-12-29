---
title: 볼록함수는 내부에서 국소 립시츠이다
title_en: Convex Functions Are Locally Lipschitz in the Interior
aliases: [볼록함수의 연속, continuity of convex functions, local Lipschitz continuity of convex functions]
kind: theorem
field: convex-geometry
msc: ["52A41", "26B25"]
level: undergrad
summary: ℝⁿ 의 볼록집합 위의 볼록함수는 정의역의 내부에서 연속이고, 내부의 콤팩트 부분집합에서 립시츠이다. 정육면체의 꼭짓점 값만으로 립시츠 상수를 정한다. 정의역의 경계에서는 닫힌 볼록함수도 연속이 아닐 수 있다.
requires: [euclidean-metric-on-rn, convex-function, interior-and-closure, lipschitz-map, epigraph-and-closed-convex-function, number-of-functions, image-of-finite-set, maximum-of-finite-set, distance-to-a-set, heine-borel-in-rn, convex-function-examples]
proof: full
sources:
  - ref: chewi-lectures-on-optimization
    loc: "6.1 Convex analysis, Lemma 6.7 과 증명 p.42"
    checked: original
    note: "Lemma 6.7 은 정의역의 내부의 점 둘레에서 국소 립시츠라는 것이고, 십자다포체의 꼭짓점에서의 값으로 위를 막고 2f(0) − f(−x) 로 아래를 막은 뒤, 두 점을 이은 선분을 늘여 립시츠 어림을 얻는다. (1)과 (2)는 같은 길을 정육면체로 걸은 것이다. 이 항목은 상수를 꼭짓점 값의 최댓값과 가운데 값으로 적는다. (3)의 콤팩트 부분집합의 립시츠 상수는 같은 늘이기를 거리의 절반만큼 넓힌 콤팩트 집합에 써서 얻는다."
  - ref: optlib-lean
    loc: "Optlib/Convex/FiniteDimensionalConvexFunctionsLocallyLipschitz.lean:71, 130, 314, 488, 498"
    checked: original
    note: "71행은 위로 유계인 볼록함수가 공에서 유계라는 것, 130행은 유계이면 더 작은 공에서 립시츠라는 것, 314행은 유한차원에서 국소적으로 위로 유계라는 것이고, 488행과 498행은 열린 볼록집합 위의 볼록함수가 국소 립시츠이고 연속이라는 것이다. 314행의 증명은 기저 벡터의 배수로 만든 점들의 볼록 껍질을 쓴다. (1)은 그 자리에 정육면체를 쓴다."
  - ref: habring-convex-optimization
    loc: "2.2 Convex functions, Example 2.22 의 (ii) p.26"
    checked: original
    note: "x₂ 가 양수인 곳에서 x₁² 을 x₂ 로 나눈 함수가 볼록이라고 적는다. (4)의 (ii)는 이 함수에 원점에서의 값 0 을 더한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. $K \subseteq \mathbb{R}^n$은 볼록집합이고 $f : K \to \mathbb{R}$는 [[convex-function|볼록함수]]이다. 내부 $\operatorname{Int} K$는 [[interior-and-closure|내부와 폐포]]의 것이고, $L$-립시츠는 [[lipschitz-map|립시츠 사상]]의 것이다. $p \in \operatorname{Int} K$이고 $\rho$는
$$
\begin{aligned}
&Q = \{x \in \mathbb{R}^n : \\
&\quad \text{모든 } i \text{에서 } |x_i - p_i| \le \rho\}
\end{aligned}
$$
가 $K$에 포함되는 양수이다($p$가 내부의 점이므로 그런 $\rho$가 있다). 모든 $i$에서 $x_i$가 $p_i - \rho$이거나 $p_i + \rho$인 점 $x$, 곧 $Q$의 꼭짓점은 $2^n$개이고, 거기에서 $f$의 값 가운데 가장 큰 것을 $M$이라 하자. 다음이 성립한다.

1. (유계) 모든 $x \in Q$에서 $2f(p) - M \le f(x) \le M$이다. 특히 $f(p) \le M$이다.
2. (립시츠 어림) $\lVert x - p \rVert < \rho/2$이고 $\lVert y - p \rVert < \rho/2$이면
   $$
   \begin{aligned}
   &|f(x) - f(y)| \\
   &\quad \le \frac{4(M - f(p))}{\rho}\,\lVert x - y \rVert
   \end{aligned}
   $$
   이다.
3. (연속과 콤팩트 부분집합)
   - (i) $f$는 $\operatorname{Int} K$의 모든 점에서 연속이다. 특히 $K$가 열린집합이면 $f$는 연속이다.
   - (ii) $E$가 콤팩트 부분집합이고 $E \subseteq \operatorname{Int} K$이면, $f|_E$가 $L$-립시츠인 실수 $L \ge 0$이 있다.
4. (경계에서는 연속이 아닐 수 있다)
   - (i) $[0, 1]$에서 $f(0) = 1$이고 $0 < x \le 1$이면 $f(x) = 0$인 볼록함수는 $0$에서 연속이 아니다.
   - (ii) $K = \{x \in \mathbb{R}^2 : x_2 > 0\} \cup \{0_{\mathbb{R}^2}\}$에서 $f(0_{\mathbb{R}^2}) = 0$이고 $x_2 > 0$이면 $f(x) = x_1^2x_2^{-1}$인 함수는 [[epigraph-and-closed-convex-function|닫힌 볼록함수]]이지만 $0_{\mathbb{R}^2}$에서 연속이 아니다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the euclidean metric and its metric topology. $K \subseteq \mathbb{R}^n$ is a convex set and $f : K \to \mathbb{R}$ is a convex function. The interior $\operatorname{Int} K$ is as in the entry on interior and closure, and $L$-Lipschitz is as in the entry on Lipschitz maps. Let $p \in \operatorname{Int} K$ and let $\rho$ be a positive number such that
$$
\begin{aligned}
&Q = \{x \in \mathbb{R}^n : \\
&\quad |x_i - p_i| \le \rho \text{ for all } i\}
\end{aligned}
$$
is contained in $K$ (such a $\rho$ exists because $p$ is an interior point). There are $2^n$ vertices of $Q$, that is, points $x$ such that every $x_i$ is $p_i - \rho$ or $p_i + \rho$; let $M$ be the largest value of $f$ at them. The following hold.

1. (Boundedness) $2f(p) - M \le f(x) \le M$ for all $x \in Q$. In particular $f(p) \le M$.
2. (Lipschitz estimate) If $\lVert x - p \rVert < \rho/2$ and $\lVert y - p \rVert < \rho/2$, then
   $$
   \begin{aligned}
   &|f(x) - f(y)| \\
   &\quad \le \frac{4(M - f(p))}{\rho}\,\lVert x - y \rVert.
   \end{aligned}
   $$
3. (Continuity and compact subsets)
   - (i) $f$ is continuous at every point of $\operatorname{Int} K$. In particular $f$ is continuous if $K$ is open.
   - (ii) If $E$ is a compact subset with $E \subseteq \operatorname{Int} K$, then there is a real number $L \ge 0$ such that $f|_E$ is $L$-Lipschitz.
4. (Continuity may fail on the boundary)
   - (i) The convex function on $[0, 1]$ with $f(0) = 1$ and $f(x) = 0$ for $0 < x \le 1$ is not continuous at $0$.
   - (ii) On $K = \{x \in \mathbb{R}^2 : x_2 > 0\} \cup \{0_{\mathbb{R}^2}\}$, the function with $f(0_{\mathbb{R}^2}) = 0$ and $f(x) = x_1^2x_2^{-1}$ for $x_2 > 0$ is a closed convex function but is not continuous at $0_{\mathbb{R}^2}$.
:::

## 직관

볼록함수의 정의에는 연속이라는 말이 없습니다. 그런데도 내부에서는 연속이 저절로 따라 나옵니다. 막대 규칙이 값을 위와 아래에서 모두 묶어 주기 때문입니다. 위에서는 정육면체의 꼭짓점 값이 묶습니다. 정육면체의 점은 꼭짓점들을 거듭 이어서 얻으므로 값이 꼭짓점 값의 최댓값을 넘지 못합니다. 아래에서는 가운데 점이 묶습니다. $x$에서 값이 아주 낮으면, $p$를 사이에 두고 맞은편에 있는 점의 값은 그만큼 높아야 $p$에서의 값을 떠받칠 수 있는데, 맞은편의 값에는 이미 천장이 있습니다.

값이 묶이면 기울기도 묶입니다. $x$에서 $y$까지 가파르게 올라갔다면, 볼록함수는 같은 방향으로 더 가도 적어도 그 기울기로 계속 올라갑니다. 정육면체의 벽까지는 아직 거리가 $\rho/2$만큼 남아 있으므로, 기울기가 너무 크면 벽에 닿기 전에 천장 $M$을 뚫습니다.

경계의 점에는 조금도 더 갈 수 없는 방향이 있습니다. 그래서 (4)와 같은 일이 생길 수 있습니다. (ii)의 함수는 $0_{\mathbb{R}^2}$으로 곧은 길을 따라가면 값이 $0$에 가까워지지만, 포물선 $x_2 = x_1^2$을 따라가면 값이 늘 $1$입니다.

## 증명

:::idea
좌표 하나씩 꼭짓점으로 밀어 (1)의 위쪽 부등식을 얻고, $p$가 $x$와 $2p - x$의 가운데 점이라는 것으로 아래쪽 부등식을 얻는다. (2)는 $x$에서 $y$로 가는 선분을 $y$ 너머로 $\rho/2$만큼 늘여 볼록 부등식을 쓴다. (3)의 (ii)는 같은 늘이기를, $E$를 조금 넓힌 콤팩트 집합 안에서 한다.
:::

:::hint
$x \ne y$일 때 $z = y + \tfrac{\rho}{2}\lVert y - x \rVert^{-1}(y - x)$로 두면 $z \in Q$이고 $y$는 $x$와 $z$를 잇는 선분 위에 있습니다.
:::

:::proof
$B(p, r) \subseteq K$인 $r > 0$이 있다. $0 < \rho < r/n$이면 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (iii)에 의해 $Q \subseteq B(p, r) \subseteq K$이다. 꼭짓점의 개수는 [[number-of-functions|함수의 개수]]의 (4)에 의해 $2^n$이고 거기에서의 $f$의 값 전체도 [[image-of-finite-set|유한집합의 상]]이므로 [[maximum-of-finite-set|최댓값]] $M$이 있다. $B(p, \rho) \subseteq Q$이다.

**(1).** $0 \le j \le n$인 정수 $j$에 대하여, $x \in Q$이고 $i > j$인 모든 $i$에서 $x_i \in \{p_i - \rho, p_i + \rho\}$이면 $f(x) \le M$이라는 것을 $j$에 대한 귀납으로 보인다. $j = 0$이면 $x$는 꼭짓점이다. $1 \le j$이고 $j - 1$에서 성립한다고 하자. $x$의 $j$번째 성분을 $p_j - \rho$로 바꾼 점을 $u$, $p_j + \rho$로 바꾼 점을 $w$라 하고 $t = (x_j - p_j + \rho)(2\rho)^{-1}$로 두면 $0 \le t \le 1$이고 $x = (1 - t)u + tw$이다. 귀납 가정에 의해 $f(u) \le M$, $f(w) \le M$이므로 $f(x) \le (1 - t)M + tM = M$이다. $j = n$일 때가 (1)의 오른쪽 부등식이다.

$x \in Q$이면 $2p - x \in Q$이고 $p = \tfrac{1}{2}x + \tfrac{1}{2}(2p - x)$이다. 따라서 $2f(p) \le f(x) + f(2p - x) \le f(x) + M$이다. $x = p$로 두면 $f(p) \le M$이다.

**(2).** $x = y$이면 두 쪽이 모두 $0$이다. $x \ne y$라 하고 $d = \lVert y - x \rVert$, $z = y + \tfrac{\rho}{2}d^{-1}(y - x)$로 두자. $\lVert z - p \rVert \le \lVert y - p \rVert + \rho/2 < \rho$이므로 $z \in Q$이다. $s = d(d + \rho/2)^{-1}$로 두면 $0 < s < 1$이다. $z - x = (1 + \tfrac{\rho}{2}d^{-1})(y - x) = s^{-1}(y - x)$이므로 $y = (1 - s)x + sz$이다. 볼록 부등식과 (1)에 의해
$$
\begin{aligned}
&f(y) - f(x) \\
&\quad \le s(f(z) - f(x)) \\
&\quad \le s\bigl(M - (2f(p) - M)\bigr) \\
&\quad = 2s(M - f(p)) \\
&\quad \le \frac{4(M - f(p))}{\rho}\,d
\end{aligned}
$$
이다. 마지막에는 $s \le 2d/\rho$와 $0 \le M - f(p)$를 썼다. $x$와 $y$를 바꾸어도 같다.

**(3)의 (i).** $C = 4(M - f(p))/\rho$로 두면 $\lVert x - p \rVert < \rho/2$인 $x$에서 $|f(x) - f(p)| \le C\lVert x - p \rVert$이므로 $f$는 $p$에서 연속이다. $p$는 $\operatorname{Int} K$의 아무 점이다.

**(3)의 (ii).** $E = \emptyset$이면 $L = 0$으로 충분하다. $E \ne \emptyset$이라 하고 $F = \mathbb{R}^n - \operatorname{Int} K$로 두자. $F$는 닫힌집합이다. $F = \emptyset$이면 $\delta = 1$로 둔다. $F \ne \emptyset$이면 $x$에서의 값이 $\operatorname{dist}(x, F)$인 함수는 [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)과 (5)에 의해 연속이고 $E$ 위에서 양수이므로, [[heine-borel-in-rn|하이네–보렐 정리]]의 (4)에 의해 $E$ 위에서 양수인 최솟값을 갖는다. 그 절반을 $\delta$로 둔다.

$E' = \{x \in \mathbb{R}^n : \operatorname{dist}(x, E) \le \delta\}$로 두자. $E \subseteq E'$이고, $\operatorname{dist}(\cdot, E)$가 연속이므로 $E'$은 닫힌집합이며, $E$가 유계이므로 $E'$도 유계이다. 또 $E' \subseteq \operatorname{Int} K$이다. $x \in F$이면 모든 $c \in E$에서 $\lVert x - c \rVert \ge \operatorname{dist}(c, F) \ge 2\delta$이므로 $\operatorname{dist}(x, E) \ge 2\delta > \delta$이기 때문이다. 하이네–보렐 정리의 (3)에 의해 $E'$은 콤팩트이고, (i)에 의해 $f|_{E'}$은 연속이므로 최솟값 $m'$과 최댓값 $M'$을 갖는다.

$x, y \in E$이고 $x \ne y$일 때 $d = \lVert y - x \rVert$, $z = y + \delta d^{-1}(y - x)$로 두면 $\lVert z - y \rVert = \delta$이므로 $z \in E'$이다. (2)에서와 같이 $s = d(d + \delta)^{-1}$에 대하여 $y = (1 - s)x + sz$이므로
$$
\begin{aligned}
f(y) - f(x) &\le s(f(z) - f(x)) \\
&\le \frac{M' - m'}{\delta}\,\lVert y - x \rVert
\end{aligned}
$$
이다. $x$와 $y$를 바꾸어도 같으므로 $L = (M' - m')/\delta$로 두면 된다.

**(4)의 (i).** 이 함수가 볼록인 것은 [[epigraph-and-closed-convex-function|닫힌 볼록함수]]의 (7)의 (iii)이다. $0$에 얼마든지 가까운 $x > 0$에서 $|f(x) - f(0)| = 1$이다.

**(4)의 (ii).** $D = \{x \in \mathbb{R}^2 : x_2 > 0\}$로 두자. [[convex-function-examples|볼록함수의 예]]의 (1)에 의해 $D$는 볼록집합이고 $f|_D$는 볼록이다. $x \in D$, $0 < t < 1$이면 $tx \in D$이고 $f(tx) = (tx_1)^2(tx_2)^{-1} = tf(x) = (1 - t)f(0_{\mathbb{R}^2}) + tf(x)$이다. 따라서 $K$는 볼록집합이고 $f$는 볼록이다. $\beta < 0$이면 $\{x \in K : f(x) \le \beta\} = \emptyset$이다. $\beta \ge 0$이면
$$
\begin{aligned}
&\{x \in K : f(x) \le \beta\} \\
&\quad = \{x \in \mathbb{R}^2 : x_2 \ge 0,\ x_1^2 \le \beta x_2\}
\end{aligned}
$$
이다. $x_2 = 0$이면 두 쪽의 조건이 모두 $x = 0_{\mathbb{R}^2}$이고, $x_2 > 0$이면 양변에 $x_2$를 곱한 것이기 때문이다. 오른쪽은 연속함수 두 개로 정한 닫힌집합이므로, 닫힌 볼록함수의 (2)에 의해 $\operatorname{epi} f$는 닫힌집합이다. 그러나 $s > 0$이면 $x = (s, s^2) \in D$에서 $f(x) = s^2(s^2)^{-1} = 1$이고, $s$를 작게 하면 $x$는 $0_{\mathbb{R}^2}$에 얼마든지 가까워지므로 $f$는 $0_{\mathbb{R}^2}$에서 연속이 아니다.
:::

## 예시와 반례

:::example[상수를 직접 계산하기]
$\mathbb{R}^2$에서 $f(x) = \lVert x \rVert^2$, $p = 0_{\mathbb{R}^2}$, $\rho = 1$이라 합시다. 꼭짓점 $(\pm 1, \pm 1)$에서 값이 $2$이므로 $M = 2$이고, (1)은 정육면체에서 $-2 \le f(x) \le 2$라고 합니다. (2)는 $\lVert x \rVert, \lVert y \rVert < \tfrac{1}{2}$에서 립시츠 상수 $8$을 줍니다. 실제로는 $|\lVert x \rVert^2 - \lVert y \rVert^2| \le (\lVert x \rVert + \lVert y \rVert)\lVert x - y \rVert \le \lVert x - y \rVert$이므로 $1$이면 됩니다. (2)의 상수는 가장 작은 상수가 아니라, 꼭짓점의 값만 알면 바로 적을 수 있는 상수입니다.
:::

:::example[내부 전체에서는 립시츠가 아닐 수 있다]
$\mathbb{R}$에서 $f(x) = x^2$은 연속인 볼록함수이지만, $f(k + 1) - f(k) = 2k + 1$이 얼마든지 커지므로 $\mathbb{R}$ 전체에서 립시츠인 상수가 없습니다. $(0, 1)$에서 $f(x) = x^{-1}$도 $0$ 가까이에서 기울기가 끝없이 커져 립시츠가 아닙니다. (3)의 (ii)에서 콤팩트라는 가정이 하는 일입니다.
:::

:::counterexample[내부가 비어 있을 때]
$K = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ x_2 = 0\}$에서 $f(0_{\mathbb{R}^2}) = 1$이고 나머지 점에서 $f(x) = 0$이라 합시다. $f$는 볼록이고 $0_{\mathbb{R}^2}$에서 연속이 아닙니다. $K$의 내부는 공집합이므로 (3)의 (i)은 이 함수에 대하여 아무 말도 하지 않습니다.
:::

## 확인 질문

:::check[아래로만 유계이면]
(2)의 증명에서 (1)의 위쪽 부등식이 없고 $f$가 $Q$에서 아래로 유계라는 것만 안다면 증명은 어디에서 막힙니까?

---

$f(z) - f(x)$를 위에서 막는 자리입니다. $f(z)$의 위쪽 한계가 있어야 기울기를 막을 수 있습니다. 거꾸로 위쪽 한계만 있으면 가운데 점의 논법으로 아래쪽 한계가 따라 나오므로, 핵심은 위쪽 한계입니다.
:::

:::check[오목함수]
$f$가 볼록집합 $K$에서 오목이면 $\operatorname{Int} K$에서 연속입니까?

---

그렇습니다. $-f$가 볼록이므로 (3)의 (i)에 의해 $-f$가 $\operatorname{Int} K$에서 연속이고, $f$도 그렇습니다.
:::
