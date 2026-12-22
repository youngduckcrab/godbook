---
title: 닫힌 볼록집합으로의 사영
title_en: Projection onto a Closed Convex Set
aliases: [볼록집합의 가장 가까운 점, 가장 가까운 점, nearest point in a closed convex set, projection theorem, metric projection]
kind: theorem
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: ℝⁿ 의 공집합이 아닌 닫힌 볼록집합 K 와 점 x 에 대하여, K 의 점 가운데 x 에 가장 가까운 점이 있고 하나뿐이다. 그 점 w 는 w 에서 x 를 보는 방향과 w 에서 K 의 점을 보는 방향의 내적이 늘 0 이하라는 조건으로 판정된다. x 를 가장 가까운 점으로 보내는 사상은 거리를 늘리지 않으며, K 가 부분공간이면 직교사영이다.
requires: [set, subset, function, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, standard-basis, convex-set, open-ball, distance-to-a-set, subspace, orthogonal-projection, heine-borel-in-rn, continuity-of-maps-into-rn, subspace-and-continuity, upper-bound-and-supremum, cauchy-schwarz-inequality, lipschitz-map, dimension-of-subspace, orthogonal-complement, half-space, closed-set, continuity-criteria, triangle-inequality-for-norm]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "4 projected subgradient descent, Theorem 4.1 과 증명 pp.38–39, Lemma 4.2 와 증명 pp.39–40, Proposition 4.3 과 증명 p.40"
    checked: original
    note: "출처는 가장 가까운 점을 proj_C(x) 로 쓰고 (1)의 존재와 유일성을 Theorem 4.1 로, (2)의 한 방향을 Lemma 4.2 로, (3)의 립시츠 부등식을 Proposition 4.3 으로 진술한다. Theorem 4.1 은 가정에 내적공간이라고만 적고, 증명은 유계인 수열의 수렴하는 부분수열을 쓴다. 이 항목은 ℝⁿ 에서만 진술하고, 존재는 콤팩트 집합 위의 최솟값으로, 유일성은 평행사변형 법칙으로 증명한다. (2)의 증명에서 출처는 t 를 0 으로 보내는 극한을 쓰고, 이 항목은 t 를 식으로 잡는다. 부분공간에서 x − proj_C(x) 가 부분공간과 직교한다는 것은 Lemma 4.2 의 뒷부분이고 출처는 연습으로 남긴다. 유일성의 증명은 출처도 두 점의 중점을 쓰고, 평행사변형 법칙 대신 영의 부등식(Young's inequality)으로 어림한 뒤 등호가 되는 경우를 따진다."
  - ref: kager-farkas-closed-cones
    loc: "Remark 1, p.2"
    checked: original
    note: "출처는 유한생성 볼록 뿔에서 한 점에 가장 가까운 점이 하나뿐이라는 것을, 두 점의 중점과 평행사변형 법칙의 계산으로 보인다. 이 항목의 (1)의 유일성의 증명이 같은 계산이다."
  - ref: gallier-convex-sets
    loc: "3.1 Separation Theorems and Farkas Lemma, Corollary 3.9 뒤의 문단들, pp.29–30"
    checked: original
    note: "출처는 볼록이 아니어도 공집합이 아닌 닫힌집합에는 주어진 점까지의 거리를 주는 점이 있다고 하고 증명을 연습으로 남긴다. (1)의 존재 부분이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$, [[norm-in-inner-product-space|노름]] $\lVert x \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. $0_{\mathbb{R}^n}$은 영벡터이고 $e_1$은 [[standard-basis|표준기저]]의 첫째 항이다. 볼록집합은 [[convex-set]]의 것이고, 열린 공은 [[open-ball]], 점과 집합 사이의 거리 $\operatorname{dist}(x, K)$는 [[distance-to-a-set]]의 것이다. $K$는 $\mathbb{R}^n$의 공집합이 아닌 닫힌 볼록집합이고 $x, x' \in \mathbb{R}^n$이라 하자. 다음이 성립한다.

1. (가장 가까운 점) 모든 $y \in K$에서 $\lVert x - w \rVert \le \lVert x - y \rVert$인 $w \in K$가 정확히 하나 있다. 이 점을 $\operatorname{near}_K(x)$로 쓰고 $K$에서 $x$에 **가장 가까운 점**(nearest point)이라 한다. $\lVert x - \operatorname{near}_K(x) \rVert = \operatorname{dist}(x, K)$이다.
2. (내적으로 하는 판정) $w \in K$라 하자. $w = \operatorname{near}_K(x)$인 것은 정확히 모든 $y \in K$에서 $\langle x - w, y - w \rangle \le 0$일 때이다.
3. (거리를 늘리지 않는다) $w = \operatorname{near}_K(x)$, $w' = \operatorname{near}_K(x')$이면 $\lVert w - w' \rVert^2 \le \langle x - x', w - w' \rangle$이고
   $$
   \lVert w - w' \rVert \le \lVert x - x' \rVert
   $$
   이다. 따라서 $x$를 $\operatorname{near}_K(x)$로 보내는 사상 $\mathbb{R}^n \to \mathbb{R}^n$은 $1$-립시츠이고 연속이다. $\operatorname{near}_K(x) = x$인 것은 정확히 $x \in K$일 때이다.
4. (부분공간) $\mathbb{R}^n$의 모든 [[subspace|부분공간]] $E$는 공집합이 아닌 닫힌 볼록집합이고, $\operatorname{near}_E(x)$는 $x$의 $E$로의 [[orthogonal-projection|직교사영]] $\operatorname{proj}_E x$이다.
5. (가정을 뺀 경우)
   - (i) (볼록이 아닌 경우) $S = \{y \in \mathbb{R}^n : \lVert y \rVert = 1\}$은 공집합이 아닌 닫힌집합이고 볼록이 아니다. 모든 $y \in S$에서 $\lVert 0_{\mathbb{R}^n} - y \rVert = 1$이므로, $S$의 점은 모두 $S$의 점 가운데 $0_{\mathbb{R}^n}$과의 거리가 가장 작은 점이다. $S$는 $e_1$과 $-e_1$을 원소로 가지므로 그런 점은 하나가 아니다.
   - (ii) (닫혀 있지 않은 경우) 열린 공 $B(0_{\mathbb{R}^n}, 1)$은 볼록이지만, 모든 $y \in B(0_{\mathbb{R}^n}, 1)$에서 $\lVert 2e_1 - w \rVert \le \lVert 2e_1 - y \rVert$인 $w \in B(0_{\mathbb{R}^n}, 1)$은 없다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$, the norm $\lVert x \rVert$, and the euclidean metric with its metric topology. $0_{\mathbb{R}^n}$ is the zero vector and $e_1$ is the first member of the standard basis. Convex sets, open balls and the distance $\operatorname{dist}(x, K)$ from a point to a set are as in their own entries. Let $K$ be a nonempty closed convex subset of $\mathbb{R}^n$ and let $x, x' \in \mathbb{R}^n$. The following hold.

1. (Nearest point) There is exactly one $w \in K$ with $\lVert x - w \rVert \le \lVert x - y \rVert$ for all $y \in K$. This point is written $\operatorname{near}_K(x)$ and is called the **nearest point** to $x$ in $K$. We have $\lVert x - \operatorname{near}_K(x) \rVert = \operatorname{dist}(x, K)$.
2. (Criterion by inner products) Let $w \in K$. Then $w = \operatorname{near}_K(x)$ if and only if $\langle x - w, y - w \rangle \le 0$ for all $y \in K$.
3. (Distances do not increase) If $w = \operatorname{near}_K(x)$ and $w' = \operatorname{near}_K(x')$, then $\lVert w - w' \rVert^2 \le \langle x - x', w - w' \rangle$ and
   $$
   \lVert w - w' \rVert \le \lVert x - x' \rVert.
   $$
   Hence the map $\mathbb{R}^n \to \mathbb{R}^n$ sending $x$ to $\operatorname{near}_K(x)$ is $1$-Lipschitz and continuous. We have $\operatorname{near}_K(x) = x$ if and only if $x \in K$.
4. (Subspaces) Every subspace $E$ of $\mathbb{R}^n$ is a nonempty closed convex set, and $\operatorname{near}_E(x)$ is the orthogonal projection $\operatorname{proj}_E x$ of $x$ onto $E$.
5. (Dropping the hypotheses)
   - (i) (Not convex) $S = \{y \in \mathbb{R}^n : \lVert y \rVert = 1\}$ is a nonempty closed set that is not convex. Since $\lVert 0_{\mathbb{R}^n} - y \rVert = 1$ for all $y \in S$, every point of $S$ has the smallest distance from $0_{\mathbb{R}^n}$ among the points of $S$. As $S$ contains $e_1$ and $-e_1$, there is more than one such point.
   - (ii) (Not closed) The open ball $B(0_{\mathbb{R}^n}, 1)$ is convex, but there is no $w \in B(0_{\mathbb{R}^n}, 1)$ with $\lVert 2e_1 - w \rVert \le \lVert 2e_1 - y \rVert$ for all $y \in B(0_{\mathbb{R}^n}, 1)$.
:::

## 직관

집합 밖의 점 $x$를 중심으로 공을 조금씩 키우다가 처음으로 $K$에 닿는 순간을 생각해 봅시다. $K$에 제 경계의 점이 빠져 있으면 닿아야 할 자리에 점이 없을 수 있습니다. 닫혀 있다는 가정이 그것을 막습니다. 닿는 점이 둘이라면 두 점의 가운데 점은 공의 안쪽에 있습니다. $K$가 볼록이면 그 가운데 점도 $K$의 점이므로, 공이 더 작을 때 이미 $K$에 닿았어야 합니다. 그래서 닿는 점은 하나입니다.

(2)의 부등식은 $w$에서 $x$를 보는 방향과 $w$에서 $K$의 다른 점 $y$를 보는 방향이 직각 이상으로 벌어져 있다는 말입니다. 각이 직각보다 작으면 $w$에서 $y$ 쪽으로 조금 움직일 때 $x$에 더 가까워지고, 움직인 점도 $K$에 있습니다.

부분공간 $E$에서는 $y - w$가 나타나면 그 반대 방향도 나타납니다. 그래서 "$0$ 이하"가 "$0$"이 되고, (2)의 조건은 $x - w$가 $E$와 직교한다는 조건으로 바뀝니다. 이것이 직교사영입니다.

## 증명

:::idea
(1)의 존재는 $K$를 $x$를 중심으로 하는 닫힌 공으로 잘라 콤팩트 집합에서 최솟값을 찾는다. 유일성은 평행사변형 법칙이다. (2)는 선분 $w + t(y - w)$ 위의 점과 비교하고, $t$를 식으로 잡아 모순을 얻는다. (3)은 (2)를 두 번 쓴 부등식을 더한다.
:::

:::hint
(1)에서 $w$와 $w'$이 둘 다 거리가 가장 작은 점이면 $u = \tfrac{1}{2}(w + w')$도 $K$의 점입니다. $x - w$와 $x - w'$에 평행사변형 법칙을 써 봅니다.
:::

:::hint
(2)에서 $\kappa = \langle x - w, y - w \rangle > 0$이라 가정하면 $0 < t \le 1$인 모든 $t$에서 $2\kappa \le t\lVert y - w \rVert^2$이어야 합니다. 이것을 어기는 $t$를 $\kappa$와 $\lVert y - w \rVert$로 적어 봅니다.
:::

:::proof
**(1)의 증명.** $c_0 \in K$를 하나 잡고 $r = \lVert x - c_0 \rVert + 1$로 두자. $K_0 = K \cap C(x, r)$는 $c_0$을 원소로 가진다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $C(x, r)$는 닫힌집합이고 유계이므로, $K_0$은 닫힌집합이고 유계이며 다시 같은 정리의 (3)에 의해 콤팩트이다. $y$에서의 값이 $\lVert x - y \rVert$인 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 연속이고 [[subspace-and-continuity]]의 (2)에 의해 그 $K_0$으로의 제한도 연속이므로, 하이네–보렐 정리의 (4)에 의해 모든 $y \in K_0$에서 $\lVert x - w \rVert \le \lVert x - y \rVert$인 $w \in K_0$이 있다. $y \in K$이고 $y \notin K_0$이면 $\lVert x - y \rVert > r > \lVert x - c_0 \rVert \ge \lVert x - w \rVert$이다. 따라서 $w$는 모든 $y \in K$에서 부등식을 만족한다.

$w, w' \in K$가 둘 다 그런 점이라 하자. 서로의 부등식에 의해 $\lVert x - w \rVert = \lVert x - w' \rVert$이고, 이 수를 $\delta$라 하자. $u = \tfrac{1}{2}w + \tfrac{1}{2}w'$은 $K$가 볼록이므로 $K$의 점이고 $\lVert x - u \rVert \ge \delta$이다. $(x - w) + (x - w') = 2(x - u)$이고 $(x - w) - (x - w') = w' - w$이므로, [[norm-in-inner-product-space|내적공간의 노름]]의 (7)과 (3)에 의해
$$
\begin{aligned}
\lVert w' - w \rVert^2 &= 2(\delta^2 + \delta^2) - 4\lVert x - u \rVert^2 \\
&\le 4\delta^2 - 4\delta^2 = 0
\end{aligned}
$$
이다. 따라서 $w = w'$이다.

$\lVert x - w \rVert$는 $\{\lVert x - y \rVert : y \in K\}$의 최솟값이므로 [[upper-bound-and-supremum|상계와 상한]]의 (2)에 의해 그 하한 $\operatorname{dist}(x, K)$와 같다.

**(2)의 증명.** $y \in \mathbb{R}^n$이면 $x - y = (x - w) - (y - w)$이므로 노름의 (5)에 의해
$$
\begin{aligned}
\lVert x - y \rVert^2 = {}&\lVert x - w \rVert^2 \\
&- 2\langle x - w, y - w \rangle \\
&+ \lVert y - w \rVert^2
\end{aligned}
$$
이다. 모든 $y \in K$에서 $\langle x - w, y - w \rangle \le 0$이면 $y \in K$일 때 이 식의 오른쪽은 $\lVert x - w \rVert^2$ 이상이고, 노름의 (2)에 의해 $\lVert x - w \rVert \le \lVert x - y \rVert$이다. 따라서 $w = \operatorname{near}_K(x)$이다.

거꾸로 $w = \operatorname{near}_K(x)$이고, 어떤 $y \in K$에서 $\kappa = \langle x - w, y - w \rangle > 0$이라 하자. 그러면 $y \ne w$이므로 $m = \lVert y - w \rVert^2 > 0$이다. $t$를 $1$과 $\kappa m^{-1}$ 가운데 크지 않은 쪽으로 두면 $0 < t \le 1$이고 $tm \le \kappa$이다. $y_t = w + t(y - w) = (1 - t)w + ty$는 $K$의 점이고, 위의 식을 $y_t$에 쓰면
$$
\begin{aligned}
\lVert x - y_t \rVert^2 &= \lVert x - w \rVert^2 - 2t\kappa + t^2 m \\
&\le \lVert x - w \rVert^2 - t\kappa \\
&< \lVert x - w \rVert^2
\end{aligned}
$$
이다. 이것은 $w$가 $x$에 가장 가까운 점이라는 것에 어긋난다. 따라서 모든 $y \in K$에서 $\langle x - w, y - w \rangle \le 0$이다.

**(3)의 증명.** $w, w' \in K$이므로 (2)에 의해 $\langle x - w, w' - w \rangle \le 0$이고 $\langle x' - w', w - w' \rangle \le 0$이다. 앞의 것은 $\langle w - x, w - w' \rangle \le 0$으로 쓸 수 있으므로 둘을 더하면
$$
\bigl\langle (w - w') - (x - x'),\ w - w' \bigr\rangle \le 0
$$
이다. 곧 $\lVert w - w' \rVert^2 \le \langle x - x', w - w' \rangle$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 오른쪽은 $\lVert x - x' \rVert \lVert w - w' \rVert$ 이하이다. $w \ne w'$이면 양변을 $\lVert w - w' \rVert > 0$으로 나누어 $\lVert w - w' \rVert \le \lVert x - x' \rVert$를 얻고, $w = w'$이면 왼쪽이 $0$이다. [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (3)에 의해 이 사상은 연속이다.

$x \in K$이면 $\lVert x - x \rVert = 0$이므로 $\operatorname{near}_K(x) = x$이고, $\operatorname{near}_K(x) = x$이면 $x \in K$이다.

**(4)의 증명.** $E$는 $0_{\mathbb{R}^n}$을 원소로 갖고 볼록집합의 (2)의 (i)에 의해 볼록이다. 표준기저의 2에 의해 $\mathbb{R}^n$은 유한차원이므로 [[dimension-of-subspace|부분공간의 차원]]의 (1)에 의해 $E$도 유한차원이고, [[orthogonal-complement|직교 여공간]]의 (5)에 의해 $(E^\perp)^\perp = E$이다. 곧 $E$는 $\{y \in \mathbb{R}^n : \langle s, y \rangle = 0\}$($s \in E^\perp$)의 꼴인 집합 전체로 이루어진 집합족의 교집합이다. 이 집합은 $s \ne 0_{\mathbb{R}^n}$이면 [[half-space|초평면과 반공간]]의 (1)에 의해 닫힌집합이고 $s = 0_{\mathbb{R}^n}$이면 $\mathbb{R}^n$이므로, [[closed-set|위상공간의 닫힌집합]]의 (1)과 (2)에 의해 $E$는 닫힌집합이다. 직교 여공간의 (3)에 의해 $x$의 $E$로의 직교사영 $\operatorname{proj}_E x$가 있고, 직교사영의 (2)에 의해 그것은 모든 $y \in E$에서 $\lVert x - \operatorname{proj}_E x \rVert \le \lVert x - y \rVert$인 $E$의 점이다. (1)의 유일성에 의해 $\operatorname{proj}_E x = \operatorname{near}_E(x)$이다.

**(5)의 증명.** (i) $e_1, -e_1 \in S$이고, $S$는 $y$에서의 값이 $\lVert y \rVert$인 연속함수에 의한 $\{1\}$의 역상이므로 [[continuity-criteria|연속의 판정]]의 (1)에 의해 닫힌집합이다. $\tfrac{1}{2}e_1 + \tfrac{1}{2}(-e_1) = 0_{\mathbb{R}^n} \notin S$이므로 $S$는 볼록이 아니다.

(ii) 볼록집합의 (3)에 의해 $B(0_{\mathbb{R}^n}, 1)$은 볼록이다. $w \in B(0_{\mathbb{R}^n}, 1)$이라 하자. [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (4)에 의해 $\lVert 2e_1 - w \rVert \ge 2 - \lVert w \rVert$이다. $\lVert w \rVert < t < 1$인 실수 $t$를 잡으면 $te_1 \in B(0_{\mathbb{R}^n}, 1)$이고
$$
\begin{aligned}
\lVert 2e_1 - te_1 \rVert &= 2 - t < 2 - \lVert w \rVert \\
&\le \lVert 2e_1 - w \rVert
\end{aligned}
$$
이다. 따라서 $w$는 그런 점이 아니다.
:::

## 예시와 반례

:::example[삼각형과 밖의 한 점]
$\mathbb{R}^2$에서 $K = \{y : y_1 \ge 0,\ y_2 \ge 0,\ y_1 + y_2 \le 1\}$이고 $x = (2, 1)$이라 합시다. $w = (1, 0)$으로 두면 $x - w = (1, 1)$이고, $y \in K$이면
$$
\langle x - w, y - w \rangle = (y_1 - 1) + y_2 \le 0
$$
입니다. (2)에 의해 $\operatorname{near}_K(x) = (1, 0)$이고 $\operatorname{dist}(x, K) = \sqrt{2}$입니다. 이 내적은 변 $y_1 + y_2 = 1$ 위의 모든 점에서 $0$이고 원점에서 $-1$입니다.
:::

:::example[닫힌 공으로의 사영]
$K = C(0_{\mathbb{R}^n}, 1)$이고 $\lVert x \rVert > 1$이면 $\operatorname{near}_K(x) = \lVert x \rVert^{-1}x$입니다. $w = \lVert x \rVert^{-1}x$로 두면 $x - w = (\lVert x \rVert - 1)w$입니다. $\lVert y \rVert \le 1$이면 코시–슈바르츠 부등식에 의해 $\langle w, y - w \rangle = \langle w, y \rangle - 1 \le 0$이므로 (2)의 조건이 성립합니다.
:::

:::counterexample[거리가 줄어드는 두 점]
(3)의 부등식은 등호가 아닐 수 있습니다. $K = C(0_{\mathbb{R}^2}, 1)$이고 $x = (3, 0)$, $x' = (0, 3)$이면 가장 가까운 점은 $(1, 0)$과 $(0, 1)$입니다. 두 점 사이의 거리는 $3\sqrt{2}$에서 $\sqrt{2}$로 줄어듭니다. $x = (2, 0)$, $x' = (3, 0)$이면 서로 다른 두 점이 같은 점 $(1, 0)$으로 갑니다.
:::

## 확인 질문

:::check[내적이 0 인 다른 점]
$x \notin K$이고 $w = \operatorname{near}_K(x)$라 합시다. $w$가 아닌 $y \in K$에서 $\langle x - w, y - w \rangle = 0$일 수 있습니까? 그때 $y$도 $x$에 가장 가까운 점입니까?

---

있을 수 있습니다. 예시의 삼각형에서 $y = (0, 1)$이 그렇습니다. 그러나 이때 $\lVert x - y \rVert^2 = \lVert x - w \rVert^2 + \lVert y - w \rVert^2$이므로 $y$는 $w$보다 멉니다. 내적이 $0$이라는 것은 $y - w$가 $x - w$와 직교한다는 뜻입니다.
:::

:::check[유계가 아닌 볼록집합]
$K$는 유계가 아니어도 됩니다. 그런데도 (1)의 증명은 콤팩트 집합의 최솟값을 씁니다. 어떻게 된 일입니까?

---

$K$ 전체가 아니라 $K \cap C(x, r)$에 최솟값의 정리를 썼습니다. $r$을 $K$의 한 점 $c_0$까지의 거리보다 크게 잡았으므로, 잘려 나간 점들은 $c_0$보다 멀어 가장 가까운 점이 될 수 없습니다. $K$가 닫혀 있다는 것은 잘라 낸 집합이 콤팩트가 되는 데 쓰였습니다.
:::
