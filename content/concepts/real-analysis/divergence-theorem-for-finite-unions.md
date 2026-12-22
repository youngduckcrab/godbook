---
title: 유한 합집합의 발산 정리
title_en: The Divergence Theorem for Finite Unions
aliases: [조각낸 영역의 발산 정리, 맞닿은 면 지우기, divergence theorem for finite unions, cancellation of shared faces]
kind: theorem
field: real-analysis
msc: ["26B20", "58C35"]
level: undergrad
summary: "입방체가 매개하는 영역 유한 개를 부피가 0 인 집합에서만 겹치게 모은 집합에서 발산의 적분은 조각들의 경계 위의 유량의 합과 같다. 맞닿은 면의 두 항이 적분에서 지워지는 조건을 매개변수 바꾸기의 부호로 적고, 유량의 합이 조각내는 방법에 따르지 않음을 증명한다."
requires: [set-operations, injective-surjective-bijective, real-number-arithmetic, finite-sum-of-reals, standard-inner-product, open-set-in-metric-space, interior-and-closure, compact-space, euclidean-metric-on-rn, continuous-map, closed-box-in-rn, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, curl-free-vector-field, vector-fields-and-forms, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, reparametrization-of-a-cube, boundary-of-a-cube, parametrized-region, divergence-theorem]
proof: full
sources:
  - ref: hulak-stokes-singular-cubes
    loc: "7. Formal Sums and Linear Extension, 7.1절 Two-Box Additivity and Shared-Face Cancellation (p.13–14)"
    checked: original
    note: "두 상자의 스토크스 등식을 더하고, 한 방향으로 맞닿은 두 상자에서 공통 면의 적분이 같고 부호가 반대라 지워진다고 적는다. (2)는 이것을 매개된 영역의 발산 정리로, (4)는 두 면이 같은 사상이 아니라 매개변수 바꾸기로 이어질 때로 적은 것이다. 출처의 덧셈 등식은 두 상자의 형식적 합에 대한 등식이고, (2)의 왼쪽은 합집합 위의 적분이다."
  - ref: liu-zhang-change-of-variables
    loc: "2. Integral over hypersurface, 조각마다 연속미분가능한 초곡면의 정의 (p.2)"
    checked: original
    note: "안쪽끼리 만나지 않는 매개된 조각 유한 개로 초곡면을 나누고 적분을 조각의 합으로 정한다. (1)의 (i)이 조각의 안쪽에 두는 조건이 이것과 같은 꼴이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$과 $m$은 자연수이고 $\mathbb{R}^n$에 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $i \in \{1, \dots, m\}$마다 $c_i : T_i \to \mathbb{R}^n$은 $G_i$를 매개하는 입방체([[parametrized-region|입방체가 매개하는 영역]])이고, $i \ne j$이면 $G_i \cap G_j$는 부피가 $0$인 집합([[set-of-content-zero|부피가 0 인 집합]])이라 하자.
$$
\begin{gathered}
G = G_1 \cup \cdots \cup G_m, \\
D = \partial c_1 + \cdots + \partial c_m
\end{gathered}
$$
으로 쓴다. $D$는 $(n - 1)$-입방체 사슬이다. 사슬과 "적분이 같다"는 [[chain-of-cubes|입방체 사슬]], $\partial c_i$는 [[boundary-of-a-cube|입방체의 경계]], 연속미분가능한 벡터장은 [[curl-free-vector-field|회전이 없는 벡터장]], $\operatorname{div}$와 ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. 조르당 가측과 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], $\int_G$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]], 합 $\sum_{i=1}^{m}$은 [[finite-sum-of-reals]]의 것이다.

1. (모은 집합)
   - (i) $i \ne j$일 때 $G_i \cap G_j$가 부피가 $0$인 것은 정확히 $c_i(\operatorname{Int} T_i) \cap c_j(\operatorname{Int} T_j) = \emptyset$일 때이다. 이 번호는 교집합에 관한 위의 가정 없이 성립한다.
   - (ii) $G$는 콤팩트이고 조르당 가측이며 $\operatorname{vol}(G) = \sum_{i=1}^{m} \operatorname{vol}(G_i)$이다. $f : G \to \mathbb{R}$가 연속이면
     $$
     \int_G f = \sum_{i=1}^{m} \int_{G_i} f
     $$
     이다.
2. (발산 정리) $F$가 $G$를 포함하는 [[open-set-in-metric-space|열린집합]] $U$ 위의 연속미분가능한 벡터장이면
   $$
   \begin{aligned}
   \int_G \operatorname{div} F &= \sum_{i=1}^{m} \int_{\partial c_i} {\operatorname{fl}_F} \\
   &= \int_D {\operatorname{fl}_F}
   \end{aligned}
   $$
   이다.
3. (다른 사슬로) $A$가 $D$와 적분이 같은 $(n - 1)$-입방체 사슬이고 $A$의 상이 (2)의 $U$에 포함되면 $\int_G \operatorname{div} F = \int_A {\operatorname{fl}_F}$이다.
4. (맞닿은 면) $n \ge 2$라 하자. $e : S \to \mathbb{R}^n$이 $(n - 1)$-입방체이고, $\varphi : S' \to S$가 [[reparametrization-of-a-cube|입방체의 매개변수 바꾸기]]의 (2)의 가정을 부호 $\varepsilon \in \{1, -1\}$로 만족하며, $\mu$, $\mu'$이 실수이고 $B$가 $(n - 1)$-입방체 사슬이라 하자. 그러면
   $$
   \begin{gathered}
   B + \mu e + \mu'(e \circ \varphi), \\
   B + (\mu + \varepsilon\mu')e
   \end{gathered}
   $$
   의 적분이 같다. 특히 $\mu + \varepsilon\mu' = 0$이면 첫째 사슬과 $B$의 적분이 같다.
5. (조각내는 방법에 따르지 않는다) $c'_1, \dots, c'_{m'}$이 $G'_1, \dots, G'_{m'}$을 매개하는 입방체이고, $i \ne j$이면 $G'_i \cap G'_j$가 부피가 $0$이며 $G = G'_1 \cup \cdots \cup G'_{m'}$이라 하자. $D' = \partial c'_1 + \cdots + \partial c'_{m'}$이면, $G$를 포함하는 열린집합 위의 연속미분가능한 모든 벡터장 $F$에서
   $$
   \int_D {\operatorname{fl}_F} = \int_{D'} {\operatorname{fl}_F}
   $$
   이다.

(4)는 사슬의 적분에 관한 말이고, 사슬 $D$에서 항이 없어진다는 말은 아니다. 집합 $G$의 경계에 방향을 정하지도 않는다. $D$, $A$와 같은 사슬이 방향의 구실을 한다.
:::

:::english
For $i \in \{1, \dots, m\}$ let $c_i : T_i \to \mathbb{R}^n$ be a cube that parametrizes $G_i$, and let $G_i \cap G_j$ have content zero for $i \ne j$. Put $G = G_1 \cup \cdots \cup G_m$ and $D = \partial c_1 + \cdots + \partial c_m$.

1. (The union) (i) For $i \ne j$, $G_i \cap G_j$ has content zero if and only if $c_i(\operatorname{Int} T_i) \cap c_j(\operatorname{Int} T_j) = \emptyset$; this holds without the above assumption on the intersections. (ii) $G$ is compact and Jordan measurable, $\operatorname{vol}(G) = \sum_{i=1}^{m} \operatorname{vol}(G_i)$, and $\int_G f = \sum_{i=1}^{m} \int_{G_i} f$ for continuous $f : G \to \mathbb{R}$.
2. (Divergence theorem) If $F$ is a continuously differentiable vector field on an open set $U$ containing $G$, then $\int_G \operatorname{div} F = \sum_{i=1}^{m} \int_{\partial c_i} {\operatorname{fl}_F} = \int_D {\operatorname{fl}_F}$.
3. (Another chain) If $A$ is a chain of $(n-1)$-cubes with the same integrals as $D$ and its image is contained in $U$, then $\int_G \operatorname{div} F = \int_A {\operatorname{fl}_F}$.
4. (Shared faces) Let $n \ge 2$, let $e : S \to \mathbb{R}^n$ be an $(n-1)$-cube, let $\varphi : S' \to S$ satisfy the hypotheses of (2) of the reparametrization of a cube with sign $\varepsilon \in \{1, -1\}$, let $\mu$, $\mu'$ be real and $B$ a chain of $(n-1)$-cubes. Then $B + \mu e + \mu'(e \circ \varphi)$ and $B + (\mu + \varepsilon\mu')e$ have the same integrals. In particular, if $\mu + \varepsilon\mu' = 0$, the first chain has the same integrals as $B$.
5. (Independence of the subdivision) Let $c'_1, \dots, c'_{m'}$ parametrize $G'_1, \dots, G'_{m'}$, let $G'_i \cap G'_j$ have content zero for $i \ne j$, let $G = G'_1 \cup \cdots \cup G'_{m'}$ and $D' = \partial c'_1 + \cdots + \partial c'_{m'}$. Then $\int_D {\operatorname{fl}_F} = \int_{D'} {\operatorname{fl}_F}$ for every continuously differentiable vector field $F$ on an open set containing $G$.

Statement (4) is about integrals of chains; it does not say that terms disappear from the chain $D$. No orientation of the boundary of the set $G$ is defined; chains such as $D$ and $A$ play that role.
:::

## 직관

벽을 맞댄 두 방에서 저마다 벽을 뚫고 나가는 공기의 양을 재어 더한다고 합시다. 가운데 벽을 왼쪽 방에서 오른쪽 방으로 지나간 공기는 왼쪽 방에서는 나간 것이고 오른쪽 방에서는 들어온 것입니다. 더하면 지워지고, 두 방을 합친 집의 바깥벽을 지난 양만 남습니다.

(4)는 이 지워짐을 식으로 적습니다. 두 입방체가 같은 벽을 저마다 다르게 매개할 수 있으므로, 벽에 붙은 계수뿐 아니라 매개변수의 방향도 함께 보아야 합니다. 왼쪽 방의 끝 면과 오른쪽 방의 시작 면이 같은 사상이면 $\varepsilon = 1$이고 계수가 반대라 지워집니다. 끝 면과 끝 면이 맞닿았으면 계수가 같은 대신 매개변수가 서로 반대로 돌아 $\varepsilon = -1$이 되어 지워집니다.

발산의 적분에는 $G$라는 집합만 나오고 조각은 나오지 않습니다. 그래서 어떻게 조각내더라도 유량의 합은 같은 수입니다. 이것이 (5)입니다.

## 증명

:::idea
조각마다 발산 정리를 쓰고 더한다. 겹치는 곳의 부피가 $0$이므로 왼쪽의 합은 합집합 위의 적분이다.
:::

:::hint
- (1)의 (i): 두 상이 겹치면 겹친 곳은 어떤 집합인가? 겹치지 않으면 $G_i \cap G_j$의 점은 어디에서 오는가?
- (5): 두 수를 모두 $G$ 위의 적분으로 적어 본다.
:::

:::proof
**1의 증명.** (i) [[parametrized-region|입방체가 매개하는 영역]]의 (1)의 (ii)에 의해 $V_i = c_i(\operatorname{Int} T_i)$와 $V_j = c_j(\operatorname{Int} T_j)$는 열린집합이다. $V_i \cap V_j \ne \emptyset$이면 이것은 $G_i \cap G_j$에 포함되는 공집합 아닌 열린집합이므로 $\operatorname{Int}(G_i \cap G_j) \ne \emptyset$이고, [[set-of-content-zero|부피가 0 인 집합]]의 (5)에 의해 $G_i \cap G_j$는 부피가 $0$이 아니다. $V_i \cap V_j = \emptyset$이면 $G_i \cap G_j$의 점은 $V_i$에 들지 않거나 $V_j$에 들지 않으므로
$$
G_i \cap G_j \subseteq c_i(\partial T_i) \cup c_j(\partial T_j)
$$
이고, 오른쪽은 입방체가 매개하는 영역의 (1)의 (iii)에 의해 부피가 $0$인 두 집합의 합집합이다. 부피가 0 인 집합의 (1)의 (i)과 (2)의 (i)을 쓴다.

(ii) $G$는 콤팩트 집합 유한 개의 합집합이므로 콤팩트이다. 조르당 가측이라는 것과 부피의 식은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)이다. $f$는 콤팩트한 $G_i$마다 연속이고 유계이므로 $G_i$ 위에서 리만 적분가능하고([[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (5)), 적분의 식은 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (5)이다.

**2의 증명.** $U$는 모든 $G_i$를 포함하므로 [[divergence-theorem|발산 정리]]의 (1)에 의해 $\int_{G_i} \operatorname{div} F = \int_{\partial c_i} {\operatorname{fl}_F}$이다. 더하면 왼쪽은 (1)의 (ii)에 의해 $\int_G \operatorname{div} F$이고, 오른쪽은 [[chain-of-cubes|입방체 사슬]]의 (1)의 (ii)에 의해 $\int_D {\operatorname{fl}_F}$이다.

**3의 증명.** $D$의 상은 $G$에 포함되므로([[boundary-of-a-cube|입방체의 경계]]의 (3)) $U$가 두 상을 모두 포함한다. 입방체 사슬의 (5)와 (2)를 쓴다.

**4의 증명.** $\omega$가 $\mathbb{R}^n$ 위의 연속인 $(n - 1)$-형식이면 [[reparametrization-of-a-cube|입방체의 매개변수 바꾸기]]의 (2)에 의해 $\int_{e \circ \varphi} \omega = \varepsilon\int_e \omega$이다. 따라서 첫째 사슬 위의 적분은 $\int_B \omega + (\mu + \varepsilon\mu')\int_e \omega$이고, 이것은 둘째 사슬 위의 적분이다. $\mu + \varepsilon\mu' = 0$이면 $\int_B \omega$이다.

**5의 증명.** (2)를 두 조각내기에 쓰면 두 수는 모두 $\int_G \operatorname{div} F$이다.
:::

## 예시와 반례

:::example[ㄴ자 모양을 정사각형 셋으로 나누기]
$Q_1 = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$이라 하고, $Q_2$를 $Q_1$을 오른쪽으로 $1$만큼, $Q_3$을 위로 $1$만큼 옮긴 정사각형이라 합시다. 저마다 포함 입방체가 매개합니다. $Q_1$의 첫째 끝 면은 $te_1$에서의 값이 $(1, t)$인 사상이고 $Q_2$의 첫째 시작 면도 같은 사상이며, 계수가 $1$과 $-1$이라 지워집니다. $Q_1$의 윗변과 $Q_3$의 아랫변도 그렇습니다. $F(x) = (x_1^2, x_1x_2)$이면 $\operatorname{div} F = 3x_1$이고 세 정사각형에서의 적분은 $\frac{3}{2}$, $\frac{9}{2}$, $\frac{3}{2}$라 합이 $\frac{15}{2}$입니다. 바깥에 남은 변에서 유량은 $Q_2$의 오른쪽 변이 $4$, $Q_3$의 오른쪽 변이 $1$, $Q_3$의 윗변이 $\int_0^1 2s\,ds = 1$, $Q_2$의 윗변이 $\int_1^2 s\,ds = \frac{3}{2}$이고 나머지는 $0$입니다. 합은 $\frac{15}{2}$입니다.
:::

:::example[끝 면과 끝 면이 맞닿은 두 정사각형]
$c_1$을 $Q = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$의 포함 입방체라 하고 $c_2(t) = (2 - t_1, 1 - t_2)$라 합시다. $c_2$의 행렬식은 $1$이고, $c_2$는 $c_1$이 매개하는 정사각형의 오른쪽에 맞닿은 정사각형을 매개합니다. 맞닿은 변은 $c_1$에서도 $c_2$에서도 첫째 끝 면이라 계수가 모두 $1$입니다. 그러나 $c_1$의 것은 $te_1$에서 $(1, t)$이고 $c_2$의 것은 $(1, 1 - t)$이므로, 둘은 $t$를 $1 - t$로 바꾸는 매개변수 바꾸기로 이어지고 $\varepsilon = -1$입니다. $1 + (-1) \cdot 1 = 0$이라 지워집니다.
:::

:::counterexample[부피가 있는 곳에서 겹친 두 직사각형]
$G_1 = \{x : 0 \le x_1 \le 2,\ 0 \le x_2 \le 1\}$, $G_2 = \{x : 1 \le x_1 \le 3,\ 0 \le x_2 \le 1\}$의 포함 입방체를 $c_1$, $c_2$라 하고 $F(x) = x$라 합시다. $\operatorname{div} F = 2$이므로 합집합 위의 적분은 $6$이지만, 두 경계 위의 유량의 합은 $4 + 4 = 8$입니다. 겹친 정사각형을 두 번 세었습니다.
:::

## 확인 질문

:::check[맞닿은 두 면의 크기가 다르면 유량은 어떻게 지워지는가?]
이를테면 $G_1 = \{x : 0 \le x_1 \le 2,\ 0 \le x_2 \le 1\}$과 그 위의 왼쪽에 놓인 $G_2 = \{x : 0 \le x_1 \le 1,\ 1 \le x_2 \le 2\}$에서 $G_1$의 윗변은 $G_2$의 아랫변보다 깁니다. 두 변은 매개변수 바꾸기로 이어지지 않아 (4)를 바로 쓸 수 없습니다. 그래도 (2)의 등식은 성립하고, $G_1$의 윗변을 $x_1 = 1$에서 둘로 나누면 왼쪽 절반이 $G_2$의 아랫변과 지워집니다. 입방체 위의 적분을 상자를 나누어 계산해도 되기 때문입니다.
:::

:::check[(2)에서 F 가 G 전체가 아니라 D 의 상을 포함하는 열린집합에서만 연속미분가능하면 어떤가?]
오른쪽은 여전히 정해지지만 왼쪽의 $\operatorname{div} F$가 $G$의 모든 점에서 정해지지 않으므로 등식을 말할 수 없습니다. 조각의 안쪽 어딘가에서 $F$가 정의되지 않으면, 그 점을 뺀 곳에서 발산이 $0$이어도 유량의 합은 $0$이 아닐 수 있습니다.
:::
