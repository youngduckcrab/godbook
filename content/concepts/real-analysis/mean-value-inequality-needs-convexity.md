---
title: 볼록이 아닌 집합에서 평균값 부등식이 깨지는 예
title_en: An Example Where the Mean Value Inequality Fails on a Nonconvex Set
aliases: [볼록이 아닌 집합의 평균값 부등식, 잘린 원판 위의 함수, 전미분이 유계이지만 립시츠가 아닌 함수, mean value inequality needs convexity, slit disk example]
kind: proposition
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: "ℝ² 의 반지름 2 인 열린 공에서 x₂ = 0, x₁ ≥ 0 인 점을 뺀 집합 U 는 열려 있고 연결이지만 볼록이 아니다. U 위에서 x₁ > 0, x₂ > 0 이면 x₁², 아니면 0 인 함수는 모든 점에서 미분가능하고 전미분의 노름이 4 보다 작지만, 잘린 곳의 위아래 두 점 (1, ε), (1, −ε) 에서 값의 차가 1 이어서 어떤 상수 M 으로도 |f(p) − f(q)| ≤ M‖p − q‖ 가 성립하지 않는다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, family-of-sets, vector-space-basic-properties, standard-basis, standard-inner-product, norm-in-inner-product-space, triangle-inequality-for-norm, open-ball, differentiable-implies-continuous-in-rn, open-set-in-metric-space, connected-space, connected-subsets-of-reals, continuous-image-of-connected, union-of-connected-sets, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, convex-set, total-derivative, mean-value-inequality]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.4절 8.4.1소절 Bounding the derivative, Example 8.4.3 과 Figure 8.10 (p.47); 9.3절 9.3.3소절 연습문제 9.3.4, 9.3.5 (p.89)"
    checked: original
    note: "출처 Example 8.4.3(p.47)은 고리 {0.5 < x² + y² < 2} 에서 음의 x 축 {(x, 0) : x < 0} 을 뺀 집합 위의 각도 함수 2 arctan(y/(x + √(x² + y²))) 로 같은 결론을 보인다. 출처는 그 함수가 미분가능하고 도함수가 유계라는 것을 'not hard to see' 라고만 적고, 잘린 곳의 위아래 두 점 (−1, ε), (−1, −ε) 에서 값의 차가 2π 에 가까워지는 반면 두 점의 거리는 2ε 이라는 것으로 결론을 보인다. 이 항목은 arctan 을 쓰지 않으려고 반지름 2 인 공에서 양의 x₁ 축 쪽 반직선을 뺀 집합과, 위쪽 사분면에서만 x₁² 인 함수로 바꾸었고, 잘린 곳의 위아래 두 점에서 값의 차는 0 으로 가지 않는데 두 점의 거리는 2ε 이라는 발상은 출처의 것과 같다. 미분가능성과 전미분의 상한은 이 항목이 (2)에서 증명한다. 출처 연습문제 9.3.5(p.89)는 ℝ² 에서 {(x, y) : x ≤ 0, y = 0} 을 뺀 집합이 별 모양 정의역임을 보이라고 하며, (4)의 증명이 U 의 모든 점을 (−1, 0) 과 선분으로 잇는 것과 같은 발상이다. 출처 연습문제 9.3.4(p.89)는 별 모양 정의역이 경로연결임을 보이라고 하며, (4)가 한 점과 선분으로 이어지는 것에서 연결을 얻는 것과 같은 발상이다. 반례 '반대쪽 반직선을 잘라낸 집합에서 미분가능하지 않은 점'의 집합 U′ 은 출처 Example 8.4.3 처럼 음의 x 축 쪽을 자른 집합이고, 연습문제 9.3.5 의 집합 ℝ² ∖ {(x, y) : x ≤ 0, y = 0} 을 B(0, 2) 와 겹친 것과 같다."
  - ref: lebl-basic-analysis
    loc: "3.4절 3.4.4소절 연습문제 3.4.17 (p.144)"
    checked: original
    note: "확인 질문 '공 $B((1, 1), \\tfrac{1}{2})$ 안의 두 점 $p$, $q$에서 $|f(p) - f(q)|$를 어림하면?'과 (3)을 합친 결론, 곧 점 둘레마다 립시츠 어림이 있지만 정의역 전체에서는 없다는 것은 출처 연습문제 3.4.17 b)(p.144: 열린구간 위에서 locally Lipschitz 이지만 Lipschitz 가 아닌 함수를 찾아라)와 같은 꼴의 결론이다."
  - ref: trench-real-analysis
    loc: "5.4 The Chain Rule and Taylor's Theorem, 연습문제 5.4.15, trench_real_analysis.tex:25475–25478"
    checked: original
    note: "출처 연습문제 5.4.15 는 '영역 D 에서 f 가 미분가능하고 f_x = 0 이면 f(x, y) 는 y 에만 기대는가'를 증명하거나 반례를 들라고 한다. 이 항목의 f 는 (2)의 벡터의 둘째 성분이 모든 점에서 0 인데 f(1, ε) ≠ f(1, −ε) 인 함수여서, 두 좌표의 이름을 바꾸어 읽으면 그 물음의 반례와 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench Cor 5.4.6 메모 대조, 경계 문장). 자기 검토에서 경계 경우의 설명 문장 6건과 메모 4건을 고쳤다."
added: 2026-12-02
---

:::statement
$\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. 점 $x \in \mathbb{R}^2$를 $x = (x_1, x_2)$로 쓰고, $0 = (0, 0)$은 영벡터이다. 열린 공 $B(c, r)$는 [[open-ball]]의 것, 열린집합은 [[open-set-in-metric-space]]의 것, 볼록은 [[convex-set|볼록집합]]의 것, 연결 부분집합은 [[connected-space|연결공간]]의 것이고, 실숫값 함수의 미분가능과 그 벡터, $fe_1$은 [[total-derivative|전미분]]의 (5)의 (ii)와 그 머리말의 것이다. 반직선 $R$와 집합 $U$를
$$
\begin{aligned}
R &= \{x \in \mathbb{R}^2 : x_2 = 0,\ x_1 \ge 0\}, \\
U &= B(0, 2) - R
\end{aligned}
$$
로 정하고, 함수 $f : U \to \mathbb{R}$를 $x_1 > 0$이고 $x_2 > 0$이면 $f(x) = x_1 x_1$, 그렇지 않으면 $f(x) = 0$으로 정한다.

1. (열려 있고 볼록이 아니다) $U$는 $\mathbb{R}^2$의 열린집합이다. $(1, \tfrac{1}{2})$와 $(1, -\tfrac{1}{2})$는 $U$의 점이지만 그 둘을 잇는 선분의 점 $(1, 0)$은 $U$에 들지 않는다. 따라서 $U$는 볼록이 아니다.
2. (미분가능하고 전미분이 유계이다) $f$는 $U$의 모든 점 $p$에서 미분가능하다. 그 벡터 $a_p$는 $p_1 > 0$이고 $p_2 > 0$이면 $(2p_1, 0)$, 그렇지 않으면 $(0, 0)$이다. 모든 $p \in U$에서 $\lVert D(fe_1)(p) \rVert_{\mathrm{op}} = \lVert a_p \rVert < 4$이다.
3. (상수 어림이 없다) $0 < \varepsilon < 1$인 모든 실수 $\varepsilon$에서 $(1, \varepsilon)$와 $(1, -\varepsilon)$은 $U$의 점이고
   $$
   \begin{aligned}
   f(1, \varepsilon) - f(1, -\varepsilon) &= 1, \\
   \lVert (1, \varepsilon) - (1, -\varepsilon) \rVert &= 2\varepsilon
   \end{aligned}
   $$
   이다. 따라서 모든 실수 $M$에 대하여 $|f(p) - f(q)| > M \lVert p - q \rVert$인 $U$의 점 $p$, $q$가 있다. 특히 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (1)의 결론은 $fe_1$과 $M = 4$에서 성립하지 않는다.
4. (연결이다) $U$는 $\mathbb{R}^2$의 연결 부분집합이다. $U$의 모든 점 $x$와 $0 \le t \le 1$인 모든 실수 $t$에서 $(1 - t)(-1, 0) + tx \in U$이다.
:::

:::english
Give $\mathbb{R}^2$ the standard inner product, its norm $\lVert \cdot \rVert$, the euclidean metric and its metric topology. Write a point $x \in \mathbb{R}^2$ as $x = (x_1, x_2)$, and let $0 = (0, 0)$ be the zero vector. Open balls $B(c, r)$, open sets, convexity and connected subsets are as in the respective entries, and differentiability of a real-valued function together with its vector, and $fe_1$, are as in (5)(ii) and the preamble of the total derivative entry. Define the ray $R$ and the set $U$ by
$$
\begin{aligned}
R &= \{x \in \mathbb{R}^2 : x_2 = 0,\ x_1 \ge 0\}, \\
U &= B(0, 2) - R,
\end{aligned}
$$
and define $f : U \to \mathbb{R}$ by $f(x) = x_1 x_1$ if $x_1 > 0$ and $x_2 > 0$, and $f(x) = 0$ otherwise.

1. (Open and not convex) $U$ is an open subset of $\mathbb{R}^2$. The points $(1, \tfrac{1}{2})$ and $(1, -\tfrac{1}{2})$ belong to $U$, but the point $(1, 0)$ of the segment joining them does not. Hence $U$ is not convex.
2. (Differentiable with bounded derivative) $f$ is differentiable at every point $p$ of $U$. Its vector $a_p$ is $(2p_1, 0)$ if $p_1 > 0$ and $p_2 > 0$, and $(0, 0)$ otherwise. For every $p \in U$, $\lVert D(fe_1)(p) \rVert_{\mathrm{op}} = \lVert a_p \rVert < 4$.
3. (No constant bound) For every real $\varepsilon$ with $0 < \varepsilon < 1$, the points $(1, \varepsilon)$ and $(1, -\varepsilon)$ belong to $U$, and
   $$
   \begin{aligned}
   f(1, \varepsilon) - f(1, -\varepsilon) &= 1, \\
   \lVert (1, \varepsilon) - (1, -\varepsilon) \rVert &= 2\varepsilon.
   \end{aligned}
   $$
   Hence for every real number $M$ there are points $p$, $q$ of $U$ with $|f(p) - f(q)| > M \lVert p - q \rVert$. In particular, the conclusion of (1) of the mean value inequality on convex sets fails for $fe_1$ and $M = 4$.
4. (Connected) $U$ is a connected subset of $\mathbb{R}^2$. For every point $x$ of $U$ and every real $t$ with $0 \le t \le 1$, $(1 - t)(-1, 0) + tx \in U$.
:::

## 직관

담장 하나를 사이에 둔 두 집을 생각해 봅시다. 곧게 재면 몇 걸음 거리이지만 담장을 넘을 수 없으니 걸어서 가려면 담장 끝을 돌아가야 합니다. 걷는 길 어디에서나 경사가 완만해도, 돌아가는 길이 길면 두 집의 높이 차는 곧은 거리에 비해 얼마든지 클 수 있습니다. 여기서 담장이 잘라낸 반직선 $R$이고, 높이가 $f$입니다.

$f$는 위쪽 오른편($x_1 > 0$, $x_2 > 0$)에서만 $x_1 x_1$이고 나머지에서는 $0$입니다. 위쪽에서 $x_1 \le 0$인 쪽으로 넘어갈 때는 $x_1 x_1$이 $0$으로 매끄럽게 이어지고, 아래쪽으로 넘어가는 곳은 잘려 나갔으므로, $f$는 $U$의 모든 점에서 미분가능합니다. 그런데 잘린 곳의 위아래 두 점 $(1, \pm\varepsilon)$은 값이 $1$과 $0$으로 다르면서 서로 $2\varepsilon$만큼만 떨어져 있습니다. 두 점을 잇는 선분이 $U$ 밖의 점 $(1, 0)$을 지나기 때문에 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (2)를 쓸 수 없습니다.

(4)는 $U$가 연결이라는 것입니다. 그래서 평균값 부등식에서 볼록이라는 가정을 연결로 바꿀 수는 없습니다. 반면 전미분이 $0$이라는 더 강한 가정에서는 연결만으로 상수라는 결론이 나옵니다([[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]).

## 증명

:::idea
$U$의 점마다, 둘째 좌표의 부호나 첫째 좌표가 음수라는 것이 유지되는 작은 공을 잡는다. 그 공 안에서 $f$는 $0$이거나, 첫째 좌표의 함수 $u(t)$($t > 0$이면 $t^2$, 아니면 $0$)이다. $u$의 오차는 $s^2$ 이하이므로 미분 조건이 바로 나온다.
:::

:::hint
$p_2 > 0$이면 $\lVert x - p \rVert < p_2$인 $x$의 둘째 좌표도 양수입니다. $p_2 = 0$이면 $p \notin R$이므로 $p_1 < 0$입니다.
:::

:::hint
$t > 0 \ge t + s$이면 $|u(t + s) - u(t) - 2ts| = -t^2 - 2ts$이고, $s^2$에서 이것을 빼면 $(s + t)^2$입니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "절댓값 (n)"은 [[absolute-value|절댓값]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "유클리드 (n)"은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 번호이다. 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]으로 한다. [[standard-basis|표준기저]]의 정의와 (1)에 의해 $\mathbb{R}^2$의 점은 $x = x_1 e_1 + x_2 e_2$이고, [[standard-inner-product|표준내적]]의 정의에 의해 $\langle a, h \rangle = a_1 h_1 + a_2 h_2$이다. 유클리드 (3)의 (i)에 의해 모든 $x$, $y$에서 $|x_k - y_k| \le \lVert x - y \rVert$($k = 1, 2$)이다.

**공의 반지름 $\rho_p$.** $p \in U$에 대하여 양수 $\rho_p$를 다음과 같이 정한다. $p_2 > 0$이면 $\rho_p = p_2$, $p_2 < 0$이면 $\rho_p = -p_2$, $p_2 = 0$이면 $p \notin R$이므로 $p_1 \ge 0$이 아니고, 순서 (1)의 (iii)에 의해 $p_1 < 0$이어서 $\rho_p = -p_1$로 둔다(양수임은 순서 (3)의 (ii)). $x \in \mathbb{R}^2$이고 $\lVert x - p \rVert < \rho_p$이면 다음 (가)가 성립한다.

- (가) $p_2 > 0$이면 $x_2 > 0$이고, $p_2 < 0$이면 $x_2 < 0$이며, $p_2 = 0$이면 $x_1 < 0$이다.

첫째 경우 $|x_2 - p_2| < p_2$이므로 절댓값 (7)에 의해 $-p_2 < x_2 - p_2$, 곧 $0 < x_2$이다. 둘째 경우 $|x_2 - p_2| < -p_2$이므로 $x_2 - p_2 < -p_2$, 곧 $x_2 < 0$이다. 셋째 경우 $|x_1 - p_1| < -p_1$이므로 같은 방법으로 $x_1 < 0$이다. 어느 경우든 $x$는 $R$에 들지 않는다($x_2 \ne 0$이거나 $x_1 < 0$이므로, 순서 (1)의 (i), (iii)).

**(1).** $p \in U$이면 $\lVert p \rVert < 2$이다. 절댓값 (10)의 $r = \min\{2 - \lVert p \rVert, \rho_p\}$는 두 양수 가운데 하나이므로 양수이다. $x \in B(p, r)$이면 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (3)에 의해 $\lVert x \rVert \le \lVert p \rVert + \lVert x - p \rVert < \lVert p \rVert + (2 - \lVert p \rVert) = 2$이므로 $x \in B(0, 2)$이고, (가)에 의해 $x \notin R$이다. 따라서 $B(p, r) \subseteq U$이고, $U$는 열린집합이다.

$\lVert (1, \pm\tfrac{1}{2}) \rVert^2 = 1 + \tfrac{1}{4} < 4$이므로 노름 (2)와 (8)에 의해 두 점은 $B(0, 2)$에 들고, 둘째 좌표가 $0$이 아니므로 $R$에 들지 않는다. $t = \tfrac{1}{2}$에서 $\tfrac{1}{2}(1, \tfrac{1}{2}) + \tfrac{1}{2}(1, -\tfrac{1}{2}) = (1, 0)$이고 $(1, 0) \in R$이므로 $(1, 0) \notin U$이다. 따라서 $U$는 볼록이 아니다.

**(2).** 실수 $t$에 대하여 $t > 0$이면 $u(t) = tt$, $v(t) = 2t$로, $t \le 0$이면 $u(t) = 0$, $v(t) = 0$으로 둔다. 먼저 모든 실수 $t$, $s$에서 다음을 보인다.

- (나) $|u(t + s) - u(t) - v(t)s| \le ss$.

$t > 0$이고 $t + s > 0$이면 왼쪽은 $|(t + s)(t + s) - tt - 2ts| = |ss| = ss$이다(절댓값 (1), 순서 (5)의 (iii)). $t > 0$이고 $t + s \le 0$이면 $s \le -t < 0$이고 $t + 2s = (t + s) + s < 0$이므로 $t(t + 2s) < 0$이고(순서 (4)의 (iv)), 왼쪽은 $|-tt - 2ts| = -(tt + 2ts)$이다. $ss - (-(tt + 2ts)) = (s + t)(s + t) \ge 0$이므로(순서 (5)의 (iii)) (나)가 성립한다. $t \le 0$이고 $t + s > 0$이면 왼쪽은 $(t + s)(t + s)$이고, $0 < t + s \le s$이므로(순서 (2)의 (i)) 순서 (7)의 (ii)에 의해 $(t + s)(t + s) \le ss$이다. $t \le 0$이고 $t + s \le 0$이면 왼쪽은 $0 \le ss$이다.

$p \in U$이고 $a_p$를 (2)의 것이라 하자. $h \in \mathbb{R}^2$이고 $\lVert h \rVert < \rho_p$이며 $p + h \in U$이면 다음 (다)가 성립한다.

- (다) $|f(p + h) - f(p) - \langle a_p, h \rangle| \le \lVert h \rVert \lVert h \rVert$.

$p_2 > 0$이면 (가)에 의해 $(p + h)_2 > 0$이다. 둘째 좌표가 양수인 점 $x$에서는 정의에 의해 $f(x) = u(x_1)$이므로 $f(p + h) = u(p_1 + h_1)$, $f(p) = u(p_1)$이고, $a_p = (v(p_1), 0)$이므로 $\langle a_p, h \rangle = v(p_1)h_1$이다. (나)에 의해 왼쪽은 $h_1 h_1$ 이하이고, $|h_1| \le \lVert h \rVert$이므로 순서 (7)의 (ii)와 절댓값 (5)에 의해 $h_1 h_1 \le \lVert h \rVert \lVert h \rVert$이다. $p_2 < 0$이면 (가)에 의해 $(p + h)_2 < 0$이고, $p_2 = 0$이면 $(p + h)_1 < 0$이다. 두 경우 모두 정의에 의해 $f(p + h) = f(p) = 0$이고 $a_p = (0, 0)$이어서 왼쪽은 $0$이다.

$\varepsilon > 0$이면 $\delta = \min\{\rho_p, \varepsilon\}$은 양수이다. $\lVert h \rVert < \delta$이고 $p + h \in U$이면 (다)와 $\lVert h \rVert < \varepsilon$에 의해 $|f(p + h) - f(p) - \langle a_p, h \rangle| \le \lVert h \rVert \lVert h \rVert \le \varepsilon \lVert h \rVert$이다(순서 (4)의 (iii)). [[total-derivative|전미분]]의 (5)의 (ii)에 의해 $f$는 $p$에서 미분가능하고, 그 벡터는 $a_p$이며 $\lVert D(fe_1)(p) \rVert_{\mathrm{op}} = \lVert a_p \rVert$이다.

$p_1 > 0$이고 $p_2 > 0$이면 노름 (3)에 의해 $\lVert a_p \rVert = \lVert 2p_1 e_1 \rVert = 2p_1$이고, 유클리드 (3)의 (i)과 절댓값 (6)에 의해 $p_1 \le |p_1| \le \lVert p \rVert < 2$이므로 $\lVert a_p \rVert < 4$이다. 그렇지 않으면 $\lVert a_p \rVert = 0 < 4$이다.

**(3).** $0 < \varepsilon < 1$이면 $\lVert (1, \pm\varepsilon) \rVert^2 = 1 + \varepsilon\varepsilon < 2 < 4$이므로 두 점은 $B(0, 2)$에 들고, 둘째 좌표가 $0$이 아니므로 $U$에 든다. 정의에 의해 $f(1, \varepsilon) = 1 \cdot 1 = 1$이고 $f(1, -\varepsilon) = 0$이다. $(1, \varepsilon) - (1, -\varepsilon) = (0, 2\varepsilon) = 2\varepsilon e_2$이므로 노름 (3)에 의해 그 노름은 $2\varepsilon$이다.

실수 $M$이 주어졌다고 하자. $M \le 0$이면 $\varepsilon = \tfrac{1}{2}$로 두면 $M \cdot 2\varepsilon \le 0 < 1$이다(순서 (4)의 (iii)). $M > 0$이면 $\varepsilon = \min\{\tfrac{1}{2}, (4M)^{-1}\}$로 두면 $0 < \varepsilon < 1$이고 $M \cdot 2\varepsilon \le M \cdot 2(4M)^{-1} = \tfrac{1}{2} < 1$이다. 어느 경우든 $p = (1, \varepsilon)$, $q = (1, -\varepsilon)$에서 $|f(p) - f(q)| = 1 > M \lVert p - q \rVert$이다.

$M = 4$이면 (2)에 의해 모든 $x \in U$에서 $\lVert D(fe_1)(x) \rVert_{\mathrm{op}} \le 4$이고, [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 $\lVert f(p)e_1 - f(q)e_1 \rVert = |f(p) - f(q)|$이므로, 방금 찾은 $p$, $q$에서 $\lVert f(p)e_1 - f(q)e_1 \rVert \le 4 \lVert p - q \rVert$가 성립하지 않는다.

**(4).** $c_0 = (-1, 0)$으로 둔다. $\lVert c_0 \rVert = 1 < 2$이고 $c_0$의 첫째 좌표가 음수이므로 $c_0 \in U$이다. $x \in U$이고 $0 \le t \le 1$이라 하고 $z = (1 - t)c_0 + tx$로 두자. [[convex-set|볼록집합]]의 (3)에 의해 $B(0, 2)$는 볼록이므로 $z \in B(0, 2)$이다. $z_2 = tx_2$이고 $z_1 = -(1 - t) + tx_1$이다. $z \in R$이라 하면 $z_2 = 0$이므로 $t = 0$이거나 $x_2 = 0$이다. $t = 0$이면 $z_1 = -1 < 0$이다. $x_2 = 0$이면 $x \notin R$이므로 $x_1 < 0$이고, $t < 1$이면 $-(1 - t) < 0$, $tx_1 \le 0$이며, $t = 1$이면 $-(1 - t) = 0$, $tx_1 = x_1 < 0$이므로, 순서 (2)의 (iv)에 의해 $z_1 < 0$이다. 어느 경우든 $z_1 \ge 0$에 어긋나므로 $z \notin R$이고, $z \in U$이다.

$x \in U$마다 $t$에서의 값이 $c_0 + t(x - c_0)$인 함수 $g_x : \mathbb{R} \to \mathbb{R}^2$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (ii)에 의해 연속이다. [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 $[0, 1]$은 $\mathbb{R}$의 연결 부분집합이므로, [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)에 의해 $S(x) = g_x([0, 1])$은 $\mathbb{R}^2$의 연결 부분집합이다. $c_0 + t(x - c_0) = (1 - t)c_0 + tx$이므로 위에서 본 것에 의해 $S(x) \subseteq U$이고, $t = 0$, $t = 1$에서 $c_0 \in S(x)$, $x \in S(x)$이다. [[family-of-sets]]의 식으로 정한 집합족 $\mathcal{S} = \{S(x) : x \in U\}$의 원소는 모두 $c_0$을 원소로 갖는 연결 부분집합이므로 [[union-of-connected-sets|연결집합의 합집합]]의 (1)에 의해 $\bigcup \mathcal{S}$는 $\mathbb{R}^2$의 연결 부분집합이다. 각 $S(x) \subseteq U$이고 각 $x \in U$가 $S(x)$에 속하므로 $\bigcup \mathcal{S} = U$이다.
:::

## 예시와 반례

:::counterexample[반대쪽 반직선을 잘라낸 집합에서 미분가능하지 않은 점]
같은 식의 함수를 $B(0, 2)$에서 $R' = \{x : x_2 = 0,\ x_1 \le 0\}$을 뺀 집합 $U'$ 위에 두어 봅시다. $U'$도 열린집합입니다. $p \in U'$이면 $p_2 \ne 0$일 때 $|p_2|$, $p_2 = 0$일 때 $p_1$($p \notin R'$이므로 양수)을 $2 - \lVert p \rVert$와 비교해 작은 쪽을 $r$로 두면, (1)의 증명의 (가)와 같은 계산으로 $B(p, r) \subseteq U'$이기 때문입니다. 이제 $(1, 0) \in U'$이고 $f(1, 0) = 0$이며, $0 < \varepsilon < 1$이면 $(1, \varepsilon) \in U'$이고 $f(1, \varepsilon) = 1$입니다. $f$가 $(1, 0)$에서 미분가능하고 그 벡터가 $a$라면 [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (3)에 의해 양수 $\delta$가 있어 $\lVert h \rVert < \delta$인 모든 $h$에서 $|f((1, 0) + h) - f(1, 0)| \le (\lVert a \rVert + 1)\lVert h \rVert$입니다. $h = (0, \varepsilon)$에서 이것은 $1 \le (\lVert a \rVert + 1)\varepsilon$인데, $\varepsilon$을 $\delta$와 $1$과 $(\lVert a \rVert + 1)^{-1}$보다 작게 잡으면 오른쪽이 $1$보다 작아 어긋납니다. 따라서 $f$는 $U'$ 위에서 $(1, 0)$에서 미분가능하지 않습니다. 이 함수의 값이 갈리는 곳은 양의 $x_1$ 축의 위쪽과 아래쪽 사이이므로, 바로 그곳을 잘라내야 모든 점에서 미분가능합니다.
:::

## 확인 질문

:::check[공 $B((1, 1), \tfrac{1}{2})$ 안의 두 점 $p$, $q$에서 $|f(p) - f(q)|$를 어림하면?]
$x$가 이 공의 점이면 $|x_2 - 1| < \tfrac{1}{2}$이므로 $x_2 > \tfrac{1}{2} > 0$이고, $\lVert (1, 1) \rVert = \sqrt{2} < \tfrac{3}{2}$(제곱하면 $2 < \tfrac{9}{4}$)이므로 $\lVert x \rVert \le \lVert (1, 1) \rVert + \lVert x - (1, 1) \rVert < \tfrac{3}{2} + \tfrac{1}{2} = 2$이고, 공은 $U$에 포함됩니다. 또 $x_1 < \tfrac{3}{2}$이므로 (2)에 의해 $\lVert D(fe_1)(x) \rVert_{\mathrm{op}} \le 2x_1 < 3$입니다. 공은 볼록이므로 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (4)를 $fe_1$, $T = o$, $M = 3$에 쓰면 $|f(p) - f(q)| \le 3\lVert p - q \rVert$입니다. 잘린 곳에서 떨어진 볼록한 곳에서는 어림이 성립합니다.
:::

:::check[(3)의 두 점 $(1, \varepsilon)$, $(1, -\varepsilon)$을 잇는 선분은 왜 (2)의 미분가능성과 어긋나지 않는가?]
선분의 점 $(1, 0)$이 $R$에 들어 $U$의 점이 아니므로, $f$는 그 점에서 정의되지 않고 미분가능성도 따지지 않습니다. [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (2)는 선분 전체가 $U$ 안에 있어야 쓸 수 있습니다.
:::
