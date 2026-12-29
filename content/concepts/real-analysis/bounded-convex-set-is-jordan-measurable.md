---
title: 유계 볼록집합의 부피
title_en: Bounded Convex Sets Are Jordan Measurable
aliases: [볼록집합의 조르당 가측성, 볼록집합의 부피, 유계 볼록집합의 조르당 가측성, 볼록집합의 단면과 부피, bounded convex sets are Jordan measurable, volume of a convex set]
kind: theorem
field: real-analysis
msc: ["28A75", "52A38", "26B15"]
level: undergrad
summary: "ℝⁿ 의 유계인 볼록집합은 닫혀 있지 않아도 조르당 가측이고, 부피가 양수인 것은 정확히 내부가 공집합이 아닐 때이다. 유계 볼록집합 유한 개의 합집합도 조르당 가측이며, 그 부피는 뒤쪽 좌표를 고정한 단면의 부피를 적분한 것이다."
proof: full
requires: [set, subset, function, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, bernoulli-inequality, archimedean-property, real-function-space, inner-product-space, norm-in-inner-product-space, linear-combination-and-span, orthogonal-complement, orthogonal-projection, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, interior-and-closure, compact-metric-closed-and-bounded, heine-borel-in-rn, rn-identifications-and-concatenation, closed-box-in-rn, partition-of-a-box, darboux-sums-and-mesh-on-a-box, riemann-integral-on-a-box, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, inner-and-outer-approximation-by-boxes, volume-under-linear-map, fubini-theorem-on-a-box, convex-set, half-space, direction-space-of-a-convex-set]
sources:
  - ref: henk-successive-minima-and-lattice-points
    loc: "1절, 볼록체의 모임과 부피의 약속 (p.1)"
    checked: original
    note: "출처의 부피는 르베그 측도이므로 볼록체의 부피가 있다는 것을 따로 말하지 않고, 원점에 대해 대칭이고 내부가 공집합이 아닌 볼록체 전체의 모임을 정한 뒤 바로 부피를 쓴다. 이 항목은 조르당 부피로도 그렇게 말할 수 있다는 것을 보인다. 증명은 볼록집합을 조금 줄인 것과 조금 늘인 것 사이에 상자들의 합집합을 끼우는 방법으로 여기서 적었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 볼록집합은 [[convex-set|볼록집합]], 유계는 [[compact-metric-closed-and-bounded|거리공간의 유계]], 내부 $\operatorname{Int}$는 [[interior-and-closure|내부와 폐포]]의 것이다. 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이고, 유한 개의 합집합은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)의 것이다. 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4), 이어 붙인 상자 $R \frown J$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자]]의 (8)의 것이다.

1. (가측) $K \subseteq \mathbb{R}^n$이 유계인 볼록집합이면 $K$는 조르당 가측이다.
2. (부피의 부호) $K \subseteq \mathbb{R}^n$이 유계인 볼록집합일 때, $\operatorname{vol}(K) > 0$인 것은 정확히 $\operatorname{Int} K \ne \emptyset$일 때이다.
3. (유한 개의 합집합) $\mathbb{R}^n$의 유계인 볼록집합 유한 개의 합집합은 조르당 가측이다.
4. (단면) $m$도 자연수이고 $S \subseteq \mathbb{R}^{n+m}$이 유계인 볼록집합 유한 개의 합집합이라 하자. $y \in \mathbb{R}^m$마다
   $$
   S_y = \{x \in \mathbb{R}^n : x \frown y \in S\}
   $$
   로 두면 다음이 성립한다.
   - (i) $S_y$는 $\mathbb{R}^n$의 유계인 볼록집합 유한 개의 합집합이고, 따라서 조르당 가측이다. $S$가 볼록이면 $S_y$도 볼록이다.
   - (ii) $R \subseteq \mathbb{R}^n$과 $J \subseteq \mathbb{R}^m$이 비퇴화 닫힌 상자이고 $S \subseteq R \frown J$이면, $y$에서의 값이 $\operatorname{vol}(S_y)$인 함수 $J \to \mathbb{R}$는 리만 적분가능하고
     $$
     \operatorname{vol}(S) = \int_J \operatorname{vol}(S_y)\,dy
     $$
     이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the Euclidean metric. Convex sets, boundedness, the interior, Jordan measurability, $\operatorname{vol}$, finite unions, concatenated vectors $x \frown y$ and concatenated boxes $R \frown J$ are as in the corresponding entries.

1. (Measurability) Every bounded convex set $K \subseteq \mathbb{R}^n$ is Jordan measurable.
2. (Sign of the volume) For a bounded convex set $K \subseteq \mathbb{R}^n$, $\operatorname{vol}(K) > 0$ if and only if $\operatorname{Int} K \ne \emptyset$.
3. (Finite unions) A union of finitely many bounded convex sets in $\mathbb{R}^n$ is Jordan measurable.
4. (Sections) Let $m$ also be a natural number and let $S \subseteq \mathbb{R}^{n+m}$ be a union of finitely many bounded convex sets. For $y \in \mathbb{R}^m$ put
   $$
   S_y = \{x \in \mathbb{R}^n : x \frown y \in S\}.
   $$
   - (i) $S_y$ is a union of finitely many bounded convex sets in $\mathbb{R}^n$, hence Jordan measurable. If $S$ is convex, so is $S_y$.
   - (ii) If $R \subseteq \mathbb{R}^n$ and $J \subseteq \mathbb{R}^m$ are nondegenerate closed boxes with $S \subseteq R \frown J$, then the function $J \to \mathbb{R}$ with value $\operatorname{vol}(S_y)$ at $y$ is Riemann integrable and
     $$
     \operatorname{vol}(S) = \int_J \operatorname{vol}(S_y)\,dy.
     $$
:::

## 직관

조르당 부피는 작은 상자로 안팎을 채워 재는 부피입니다. 경계가 너무 복잡하면 상자를 아무리 잘게 해도 안에서 채운 부피와 밖에서 덮은 부피가 만나지 않습니다. 볼록집합에서는 그런 일이 생기지 않습니다. 가운데의 한 점을 중심으로 조금 줄인 도형은 원래 도형 안쪽에 넉넉한 틈을 두고 들어가기 때문입니다. 줄인 도형을 덮는 작은 상자들은 틈보다 작기만 하면 모두 원래 도형 안에 들어갑니다. 그 상자들을 같은 비율로 다시 늘이면 이번에는 원래 도형을 덮습니다.

줄이고 늘이는 비율을 $1$에 가깝게 잡으면 두 부피의 차가 얼마든지 작아집니다. 경계가 어떻게 생겼는지는 물을 필요가 없습니다. 경계를 넣었는지 뺐는지도 상관이 없습니다.

(4)는 도형을 얇게 썰어 부피를 구하는 방법입니다. 볼록집합의 단면은 다시 볼록집합이므로, 단면의 부피가 있는지를 단면마다 따로 확인하지 않아도 됩니다.

## 증명

:::idea
내부가 비었으면 $K$는 초평면에 들고, 초평면에 든 유계집합은 부피가 $0$입니다. 내부가 비지 않았으면 그 안의 공 하나를 원점으로 옮긴 뒤, 줄인 도형과 만나는 작은 상자들을 $K$ 안에 넣습니다.
:::

:::hint
$B(0, r) \subseteq K$이고 $x \in K$라 합시다. $(1 - \varepsilon)x$에서 거리가 $\varepsilon r$보다 가까운 점은 왜 $K$에 들까요?
:::

:::proof
"조르당 ($n$)"은 [[jordan-measurable-set]], "연산 ($n$)"은 [[jordan-measurable-set-operations]], "부피 변환 ($n$)"은 [[volume-under-linear-map|선형사상이 바꾸는 부피]], "상자 적분 ($n$)"은 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 번호이다. $c > 0$이면 $cS = \{cx : x \in S\}$이고, $x$를 $cx$로 보내는 선형사상의 행렬식은 $c^n$이다.

**1의 증명.** $K = \emptyset$이면 조르당 (3)에 의해 조르당 가측이고 부피가 $0$이다. 아래에서 $K \ne \emptyset$이다.

**$\operatorname{Int} K = \emptyset$일 때.** [[direction-space-of-a-convex-set|볼록집합의 방향공간]]의 (3)에 의해 $K$를 품는 초평면이 있다. 곧 $a \in \mathbb{R}^n$, $a \ne 0$과 실수 $\beta$가 있어 모든 $x \in K$에서 $\langle a, x \rangle = \beta$이다. $x_0 \in K$를 하나 잡고 $E = \operatorname{span}(a)^{\perp}$라 하자. 모든 $x \in K$에서 $\langle a, x - x_0 \rangle = 0$이므로 $K_0 = \{x - x_0 : x \in K\}$는 $E$에 포함된다. [[orthogonal-complement|직교 여공간]]의 (6)에 의해 직교사영 $\operatorname{proj}_E : \mathbb{R}^n \to \mathbb{R}^n$이 있고, [[orthogonal-projection|직교사영]]의 (4)에 의해 이것은 선형사상이며 상은 $E$이고 $E$의 점을 움직이지 않는다. $a \notin E$이므로 $\operatorname{proj}_E$는 가역이 아니다. $K_0$은 유계이므로 [[heine-borel-in-rn|하이네–보렐 정리]]의 (2)에 의해 어떤 닫힌 상자 $Q$에 포함된다. 부피 변환 (3)의 (iii)에 의해 $\operatorname{proj}_E(Q)$는 부피가 $0$이고
$$
K_0 = \operatorname{proj}_E(K_0) \subseteq \operatorname{proj}_E(Q)
$$
이다. [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (i)과 (6)에 의해 $K_0$과 $K$도 부피가 $0$이다. 조르당 (3)에 의해 $K$는 조르당 가측이고 $\operatorname{vol}(K) = 0$이다.

**$\operatorname{Int} K \ne \emptyset$일 때.** 부피 변환 (2)에 의해 평행이동한 집합이 조르당 가측이면 $K$도 그렇다. 또 볼록집합과 유계집합의 평행이동도 그러하므로, $K$를 평행이동하여 어떤 $r > 0$에서 $B(0, r) \subseteq K$라 해도 된다.

(가) $0 < \varepsilon < 1$이고 $x \in K$이며 $\lVert p - (1 - \varepsilon)x \rVert < \varepsilon r$이면 $p \in K$이다. $u = \varepsilon^{-1}(p - (1 - \varepsilon)x)$로 두면 $\lVert u \rVert < r$이므로 $u \in K$이고, $p = (1 - \varepsilon)x + \varepsilon u$는 $K$의 두 점의 볼록 결합이다.

(나) $K$가 볼록이고 $0 \in K$이므로 $1 \le c \le 2$이면 $cK \subseteq 2K$이다. $cx = 2\bigl(\frac{c}{2}x + (1 - \frac{c}{2})0\bigr)$이기 때문이다. $2K$도 유계이므로 조르당 (1)의 (iii)에 의해 $2K \subseteq R$인 비퇴화 닫힌 상자 $R$가 있다. $0 < \varepsilon \le \frac{1}{2}$이라 하자. [[darboux-sums-and-mesh-on-a-box|상자 위의 다르부 합과 메시]]의 (5)의 (iii)에 의해 $\sqrt{n}\operatorname{mesh}\mathbf{P} < \varepsilon r$인 $R$의 분할 $\mathbf{P}$가 있다. $(1 - \varepsilon)K$와 만나는 $\mathbf{P}$의 작은 상자 전체의 합집합을 $A$라 하자. $K \subseteq 2K \subseteq R$이고 (나)의 앞부분과 같은 까닭으로 $(1 - \varepsilon)K \subseteq K$이므로 $(1 - \varepsilon)K \subseteq A$이다. $R_\alpha$가 그런 작은 상자이고 $p \in R_\alpha$이면, $(1 - \varepsilon)x \in R_\alpha$인 $x \in K$가 있고 같은 항목의 (3)에 의해 $\lVert p - (1 - \varepsilon)x \rVert < \varepsilon r$이다. (가)에 의해 $p \in K$이므로 $A \subseteq K$이다. 이제 $A' = (1 - \varepsilon)^{-1}A$로 두면
$$
A \subseteq K \subseteq A'
$$
이고, $(1 - \varepsilon)^{-1} \le 2$이므로 $A' \subseteq (1 - \varepsilon)^{-1}K \subseteq 2K \subseteq R$이다.

(다) [[inner-and-outer-approximation-by-boxes|상자로 안팎에서 어림하기]]의 (1)에 의해 $A$는 조르당 가측이고, 부피 변환 (3)에 의해 $A'$도 조르당 가측이며 $\operatorname{vol}(A) = (1 - \varepsilon)^n \operatorname{vol}(A')$이다. [[bernoulli-inequality|베르누이 부등식]]에 의해 $(1 - \varepsilon)^n \ge 1 - n\varepsilon$이고 $\operatorname{vol}(A') \le \operatorname{vol}(R)$이므로
$$
\begin{aligned}
&\operatorname{vol}(A') - \operatorname{vol}(A) \\
&\quad \le n\varepsilon \operatorname{vol}(R)
\end{aligned}
$$
이다. 지시함수들은 $R$ 위에서 $\chi_A \le \chi_K \le \chi_{A'}$을 만족하므로, 상자 적분 (7)에 의해
$$
\begin{aligned}
\operatorname{vol}(A) &\le \underline{\int_R} \chi_K \le \overline{\int_R} \chi_K \\
&\le \operatorname{vol}(A')
\end{aligned}
$$
이다. 따라서 $\chi_K$의 상적분과 하적분의 차는 $0$ 이상이고 $n\varepsilon\operatorname{vol}(R)$ 이하이다. $0 < \varepsilon \le \frac{1}{2}$인 모든 $\varepsilon$에서 그러하므로 두 값은 같고, $\chi_K$는 $R$에서 리만 적분가능하다. 곧 $K$는 조르당 가측이다.

**2의 증명.** $\operatorname{Int} K = \emptyset$이면 1의 증명에서 $\operatorname{vol}(K) = 0$이다. $\operatorname{Int} K \ne \emptyset$이면 $K$는 어떤 열린 공 $B(p, r)$를 포함한다. $s = \frac{r}{2n}$으로 두고 $p$의 각 성분에서 $s$를 뺀 점과 더한 점이 정하는 닫힌 상자를 $Q$라 하자. $x \in Q$이면 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (iii)에 의해 $\lVert x - p \rVert \le ns < r$이므로 $Q \subseteq K$이고, 조르당 (4)와 (6)에 의해 $\operatorname{vol}(K) \ge \operatorname{vol}(Q) = (2s)^n > 0$이다.

**3의 증명.** (1)과 연산 (4)이다. 집합이 하나도 없으면 합집합은 $\emptyset$이고 조르당 (3)에 의해 조르당 가측이다.

**4의 증명.** $S = K_1 \cup \cdots \cup K_N$이고 $K_1, \dots, K_N \subseteq \mathbb{R}^{n+m}$이 유계인 볼록집합이라 하자. $S = \emptyset$이면 모든 $S_y$가 공집합이고 두 주장은 분명하다.

(i) $S_y$는 $(K_j)_y = \{x \in \mathbb{R}^n : x \frown y \in K_j\}$들의 합집합이다. $x, x' \in (K_j)_y$이고 $0 \le t \le 1$이면 [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 (ii)에 의해
$$
\begin{aligned}
&\bigl((1 - t)x + tx'\bigr) \frown y \\
&\quad = (1 - t)(x \frown y) + t(x' \frown y)
\end{aligned}
$$
이고 이것은 $K_j$의 원소이다. 그러므로 $(K_j)_y$는 볼록이다. 같은 항목의 (4)의 (iii)에 의해 $\lVert x \rVert \le \lVert x \frown y \rVert$이므로 $(K_j)_y$는 유계이다. (3)에 의해 $S_y$는 조르당 가측이다. $S$가 볼록이면 $N = 1$로 잡을 수 있으므로 $S_y$는 볼록이다.

(ii) (3)과 조르당 (1)의 (i)에 의해 $\chi_S$는 $R \frown J$에서 리만 적분가능하고 그 적분은 $\operatorname{vol}(S)$이다. $y \in J$를 고정하자. $S \subseteq R \frown J$이므로 $S_y \subseteq R$이고, $x$에서의 값이 $\chi_S(x \frown y)$인 $R$ 위의 함수는 $S_y$의 지시함수를 $R$로 제한한 것이다. (i)과 조르당 (1)의 (i)에 의해 이 함수는 리만 적분가능하고 적분은 $\operatorname{vol}(S_y)$이다. [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (4)의 (iii)에 의해 $\operatorname{vol}(S_y)$는 $y$의 함수로서 $J$에서 리만 적분가능하고 그 적분은 $\operatorname{vol}(S)$이다.
:::

## 예시와 반례

:::example[뿔의 부피]
$D \subseteq \mathbb{R}^2$가 유계인 볼록집합이고 $h > 0$이라 합시다. $D$를 밑면으로 하고 높이가 $h$인 뿔 $S = \{(1 - t)x \frown the_1 : x \in D,\ 0 \le t \le 1\}$은 $\mathbb{R}^3$의 유계인 볼록집합입니다. $0 \le t < 1$일 때 높이 $th$에서 자른 단면은 $(1 - t)D$이고 넓이는 $(1 - t)^2 \operatorname{vol}(D)$입니다. (4)에 의해 부피는 $h \operatorname{vol}(D) \int_0^1 (1 - t)^2\,dt = \frac{1}{3}h \operatorname{vol}(D)$입니다. 밑면이 원판이든 삼각형이든 같은 식입니다.
:::

:::example[경계를 일부만 가진 원판]
열린 원판 $B(0, 1) \subseteq \mathbb{R}^2$에 원 위의 점을 아무렇게나 골라 더한 집합은 모두 볼록입니다. 고른 점들의 모임이 아무리 복잡해도 (1)에 의해 조르당 가측이고, 열린 원판과 닫힌 원판 사이에 있으므로 넓이는 $\pi$입니다.
:::

:::counterexample[볼록이 아니면]
$[0, 1]$에 드는 유리수 $s$에 대한 $se_1$ 전체의 집합은 $\mathbb{R}^1$의 유계집합이지만 조르당 가측이 아닙니다. 비퇴화인 작은 상자에는 이 집합의 점과 이 집합에 들지 않는 점이 모두 있으므로, $\{se_1 : 0 \le s \le 1\}$의 모든 분할에서 지시함수의 다르부 합은 $0$과 $1$입니다.
:::

## 확인 질문

:::check[볼록이라는 가정은 증명의 어디에 쓰이는가?]
내부가 비지 않은 경우에는 (가)에서 $p$를 $K$의 두 점의 볼록 결합으로 쓸 때와 $cK \subseteq 2K$를 보일 때 쓰입니다. 내부가 빈 경우에는 $K$를 품는 초평면이 있다는 데에 쓰입니다. 유리수점의 집합처럼 볼록이 아니면 내부가 비어 있어도 초평면에 들지 않을 수 있습니다.
:::

:::check[유계라는 가정을 빼면 (1)은 어떻게 되는가?]
성립하지 않습니다. $\mathbb{R}^n$ 자신은 볼록이지만 유계가 아니고, 조르당 가측인 집합은 모두 유계입니다. 열린 반공간이나 부분공간 $\{0\} \ne E$도 마찬가지입니다.
:::
