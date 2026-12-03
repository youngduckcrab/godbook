---
title: 직사각형 틀
title_en: Rectangular Frames
aliases: [직사각형 틀과 그린 정리, 둘레 꺾은선, 두 직사각형 사이의 영역, rectangular frame, region between two rectangles]
kind: proposition
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "닫힌 직사각형 E 에서 그 안쪽의 열린 직사각형을 뺀 직사각형 틀 W 를 세로로 두 번 잘라 네 직사각형으로 나누면, 네 조각의 경계 곡선열을 따른 선적분의 합은 바깥 둘레 꺾은선을 따른 적분에서 안쪽 둘레 꺾은선을 따른 적분을 뺀 것이다. 그래서 W 의 모든 점에서 ∂₁G₂ = ∂₂G₁ 이면 두 둘레를 따른 G 의 적분이 같다. 안쪽 열린 직사각형에서는 G 가 정의되지 않아도 된다. 직사각형의 경계 곡선열을 따른 적분은 직사각형이 U 안에 있지 않아도 둘레 꺾은선이 U 안에 있으면 둘레 꺾은선을 따른 적분과 같다."
requires: [set, subset, function, real-number-arithmetic, order-properties-of-reals, real-function-space, finite-sum-of-reals, partial-derivative, continuously-differentiable-map, curve-on-a-closed-interval, chain-of-curves, vector-field-and-line-integral, properties-of-line-integrals, reparametrization-and-line-integrals, curl-free-vector-field, simple-regions-in-the-plane, green-theorem, area-as-line-integral, boundary-integral-of-curl-free-field, vortex-vector-field, vortex-field-on-slit-planes]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Example 10.6.5 (p.131)"
    checked: original
    note: "출처 Example 10.6.5 는 원점을 안에 품는 직사각형을 시계 반대 방향으로 도는 경로 γ 와, γ 안에 들어가는 원점 중심의 원 C(시계 방향)를 잡고, 둘 사이의 영역 U 를 축을 따라 잘라 type III 영역 U₁, U₂, U₃, U₄ 로 나눈다. 두 조각이 함께 가진 자른 선은 두 조각에서 반대 방향이라 적분이 지워지고, ∂U 를 따른 적분은 네 조각의 경계 적분의 합이며 ∂U 는 C 와 γ 를 합친 것이라고 적는다. (3)은 이 계산을 안쪽 경계도 직사각형인 경우에 진술한 것이다. 출처의 안쪽 경계는 시계 방향의 원이고, (3)은 안쪽 둘레 꺾은선을 시계 반대 방향으로 두고 그 적분을 뺀다. 출처는 원점을 지나는 두 축으로 자르고, 이 항목은 안쪽 직사각형의 두 세로 변을 늘인 직선으로 자른다. (5)는 같은 예에서 각 조각 위의 ∂Q/∂x − ∂P/∂y 가 0 이라 조각마다의 경계 적분이 0 이라는 단계와 같은 논법이다. 반례 '두 둘레 적분이 같지만 $0$은 아닌 회오리 벡터장'은 같은 예와 같은 대상(원점을 품는 직사각형의 둘레와 그 안의 원점 둘레를 도는 회오리 벡터장)이다. 출처는 시계 방향으로 둔 원 C 위의 적분이 γ 위의 적분의 −1 배라는 것을 얻고, γ 위의 적분이 2π 라고 적는다."
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Theorem 10.6.4 뒤 문단 (p.129)"
    checked: original
    note: "출처는 그린 정리를 일반 영역에서 진술한 뒤, 특별한 영역에서만 증명하고 일반판은 더 많은 기하와 일반 영역을 특별한 영역들로 잘라 내는 것(cutting up the general domain into smaller domains)으로 따른다고 적는다. 이 항목은 그런 자르기를 직사각형 틀 하나에서 해 보인다."
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Definition 10.6.2 와 그 뒤 문단 (pp.128–129)"
    checked: original
    note: "출처는 경계의 양의 방향을 영역이 왼쪽에 있도록 도는 방향으로 정의하고, Figure 10.14 에 구멍이 있는 영역을 그린 뒤, 구멍이 없으면 경계를 시계 반대 방향으로, 구멍이 있으면 구멍 둘레를 시계 방향으로 돈다고 적는다. (3)에서 바깥 둘레 꺾은선의 적분에서 안쪽 둘레 꺾은선의 적분을 빼는 것은 안쪽 둘레를 시계 방향으로 도는 것에 해당한다. 이 사이트는 경계의 방향을 정의하지 않고 둘레 꺾은선의 꼭짓점 순서로만 정한다."
  - ref: lebl-basic-analysis-2
    loc: "9.2.1소절 Piecewise smooth paths, Example 9.2.2 (p.71)"
    checked: original
    note: "출처의 경로 γ 는 (0, 0), (1, 0), (1, 1), (0, 1) 을 차례로 지나 시계 반대 방향으로 도는 단위 정사각형이고, 조각마다 매끄러운 경로라고 적는다. [0, 1] × [0, 1] 꼴의 직사각형의 둘레 꺾은선 Π_B 와 같은 모양이다. 출처는 하나의 정의역 [0, 4] 위의 경로로 쓰고, 이 사이트는 선분 곡선 넷의 꺾은선으로 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 원점을 품는 직사각형의 4κ 증명 경로와 이름 충돌 확인). 필요조건처럼 읽히던 문장, 일반 문장 1건, 원점이 변 위인 경우를 빠뜨린 문장과 이름 겹침 셋을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
세로 단순 영역, 가로 단순 영역, 그 자료와 경계 곡선열은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 것이고, $\mathbb{R}^2$의 원소 $(x, y)$, 벡터장과 그 성분 $G_1$, $G_2$, 선적분 $\int_\Gamma G$, 표기 $\int_\Gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다. 선분 곡선 $\sigma_{p,q}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 꺾은선, 뒤집은 곡선열, "$S$ 안의" 곡선열은 [[chain-of-curves|곡선열]]의 것이다. 편도함수 $\partial_1 G_2$, $\partial_2 G_1$은 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 사상의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이며, 회전이 없는 벡터장은 [[curl-free-vector-field|회전이 없는 벡터장]]의 것이고, $\int_K (\partial_1 G_2 - \partial_2 G_1)$은 [[green-theorem|그린 정리]]의 (3)의 것이다. 유한 합은 [[finite-sum-of-reals]]의 것이다.

**둘레 꺾은선.** $a < b$, $c < d$인 실수로 정한 집합 $\{(x, y) : a \le x \le b,\ c \le y \le d\}$를 $B$라 하자. $(a, c)$, $(b, c)$, $(b, d)$, $(a, d)$, $(a, c)$를 차례로 잇는 꺾은선을 $B$의 **둘레 꺾은선**이라 하고 $\Pi_B$로 쓴다. $\Pi_B$는 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)의 꺾은선 $\Pi$이고, $(a, c)$에서 $(a, c)$로 가는 닫힌 곡선열이다. $B$의 점의 첫째 좌표 가운데 가장 작은 것이 $a$, 가장 큰 것이 $b$이고 둘째 좌표에서는 $c$, $d$이므로, $a$, $b$, $c$, $d$와 $\Pi_B$는 $B$로 정해진다.

**직사각형 틀.** $a < a' < b' < b$이고 $c < c' < d' < d$인 실수 $a$, $b$, $c$, $d$, $a'$, $b'$, $c'$, $d'$을 잡고
$$
\begin{aligned}
E &= \{(x, y) : a \le x \le b, \\
&\qquad\quad c \le y \le d\}, \\
E' &= \{(x, y) : a' \le x \le b', \\
&\qquad\quad c' \le y \le d'\}, \\
O &= \{(x, y) : a' < x < b', \\
&\qquad\quad c' < y < d'\}
\end{aligned}
$$
이라 하자. $E$의 원소 가운데 $O$의 원소가 아닌 것 전체의 집합 $W$를 $E$와 $E'$이 정하는 **직사각형 틀**(rectangular frame)이라 한다. 또
$$
\begin{aligned}
K_1 &= \{(x, y) : a \le x \le a', \\
&\qquad\quad c \le y \le d\}, \\
K_2 &= \{(x, y) : b' \le x \le b, \\
&\qquad\quad c \le y \le d\}, \\
K_3 &= \{(x, y) : a' \le x \le b', \\
&\qquad\quad c \le y \le c'\}, \\
K_4 &= \{(x, y) : a' \le x \le b', \\
&\qquad\quad d' \le y \le d\}
\end{aligned}
$$
로 둔다. 글자 $O$, $W$, $K_1$, $K_2$, $K_3$, $K_4$는 $E$, $E'$과 함께 쓰는 이름이다.

다음이 성립한다.

1. (둘레만 $U$ 안에 있는 직사각형) $a < b$, $c < d$이고 $B$, $\Pi_B$가 위와 같다고 하자. 값이 $c$, $d$인 상수함수로 만든 세로 단순 영역의 자료 $(a, b, \{a, b\}, c, d)$의 경계 곡선열을 $\Gamma$, 값이 $a$, $b$인 상수함수로 만든 가로 단순 영역의 자료 $(c, d, \{c, d\}, a, b)$의 경계 곡선열을 $\hat{\Gamma}$라 하자.
   - (i) $\Gamma$, $\hat{\Gamma}$, $\Pi_B$의 상은 모두 같다. 그 상은 $B$의 점 가운데 첫째 좌표가 $a$나 $b$이거나 둘째 좌표가 $c$나 $d$인 점 전체의 집합이다.
   - (ii) $U$가 $\mathbb{R}^2$의 열린집합, $G$가 $U$ 위의 벡터장이고 $\Pi_B$가 $U$ 안의 곡선열이라 하자. 그러면 $\Gamma$와 $\hat{\Gamma}$는 $U$ 안의 곡선열이고
     $$
     \int_\Gamma G = \int_{\hat{\Gamma}} G = \int_{\Pi_B} G
     $$
     이다. $B \subseteq U$일 필요는 없다.
2. (틀의 네 조각) $W = K_1 \cup K_2 \cup K_3 \cup K_4$이다. $E$, $E'$, $K_1$, $K_2$, $K_3$, $K_4$는 모두 (1)의 $B$의 꼴이고(왼쪽 끝이 오른쪽 끝보다 작고 아래 끝이 위 끝보다 작다), 따라서 세로 단순 영역이면서 가로 단순 영역이다. $\Pi_E$, $\Pi_{E'}$과 $1 \le i \le 4$인 정수 $i$마다 $\Pi_{K_i}$는 $W$ 안의 곡선열이다.
3. (네 조각의 경계 적분) $U$가 $W \subseteq U$인 $\mathbb{R}^2$의 열린집합이고 $G$가 $U$ 위의 벡터장이라 하자. $1 \le i \le 4$인 정수 $i$마다 $\Gamma_i$를 (1)의 두 자료 가운데 어느 하나로 $K_i$를 정했을 때의 경계 곡선열이라 하자. 그러면 $\Pi_E$, $\Pi_{E'}$과 모든 $\Gamma_i$는 $U$ 안의 곡선열이고, 모든 $i$에서 $\int_{\Gamma_i} G = \int_{\Pi_{K_i}} G$이며
   $$
   \sum_{i=1}^{4} \int_{\Gamma_i} G = \int_{\Pi_E} G - \int_{\Pi_{E'}} G
   $$
   이다.
4. (그린 정리와 함께) (3)에서 $G : U \to \mathbb{R}^2$가 연속미분가능한 사상이면
   $$
   \begin{aligned}
   &\int_{\Pi_E} G - \int_{\Pi_{E'}} G \\
   &\quad = \sum_{i=1}^{4} \int_{K_i} (\partial_1 G_2 - \partial_2 G_1)
   \end{aligned}
   $$
   이다.
5. (회전이 없는 틀) (3)에서 $G : U \to \mathbb{R}^2$가 연속미분가능한 사상이고 $W$의 모든 점 $z$에서 $\partial_1 G_2(z) = \partial_2 G_1(z)$이면
   $$
   \int_{\Pi_E} G = \int_{\Pi_{E'}} G
   $$
   이다. 특히 $G$가 $U$ 위의 연속미분가능한 벡터장이고 회전이 없으면 그렇다. $O$의 점이 $U$의 원소가 아니어도 된다.
:::

:::english
For $a < b$, $c < d$ and $B = [a, b] \times [c, d]$, the **perimeter polygon** $\Pi_B$ is the polygonal chain through $(a, c)$, $(b, c)$, $(b, d)$, $(a, d)$, $(a, c)$. Let $a < a' < b' < b$, $c < c' < d' < d$, $E = [a, b] \times [c, d]$, $E' = [a', b'] \times [c', d']$, $O = (a', b') \times (c', d')$, and let the **rectangular frame** be $W = E \setminus O$. Cut it into $K_1 = [a, a'] \times [c, d]$, $K_2 = [b', b] \times [c, d]$, $K_3 = [a', b'] \times [c, c']$, $K_4 = [a', b'] \times [d', d]$.

1. If a vector field $G$ is defined on an open set $U$ containing the image of $\Pi_B$ (not necessarily $B$ itself), then the boundary chains of $B$, as a vertically or horizontally simple region, lie in $U$ and the integrals of $G$ along them equal $\int_{\Pi_B} G$.
2. $W = K_1 \cup K_2 \cup K_3 \cup K_4$, each piece is a closed rectangle, and $\Pi_E$, $\Pi_{E'}$, $\Pi_{K_i}$ lie in $W$.
3. If $U \supseteq W$ is open and $G$ is a vector field on $U$, then the boundary integrals of the four pieces add up to $\int_{\Pi_E} G - \int_{\Pi_{E'}} G$.
4. If moreover $G$ is continuously differentiable, this equals $\sum_i \int_{K_i} (\partial_1 G_2 - \partial_2 G_1)$.
5. If moreover $\partial_1 G_2 = \partial_2 G_1$ on $W$ (for instance, if $G$ is curl-free on $U$), then $\int_{\Pi_E} G = \int_{\Pi_{E'}} G$, even when $G$ is not defined on $O$.

In the notation $P\,dx + Q\,dy$ these read with $G_1 = P$, $G_2 = Q$.
:::

## 직관

직사각형 틀은 액자처럼 가운데가 뚫린 영역이라 그 자체는 세로 단순 영역도 가로 단순 영역도 아닙니다. 그래서 그린 정리를 바로 쓸 수 없고, 안쪽 직사각형의 두 세로 변을 위아래로 늘인 선에서 잘라 왼쪽, 오른쪽의 긴 직사각형 둘과 가운데 아래, 위의 짧은 직사각형 둘로 나눕니다. 네 조각은 모두 직사각형이므로 그린 정리를 쓸 수 있습니다.

네 조각의 둘레를 모두 따라가면, 자른 선 위의 선분은 이웃한 두 조각에서 한 번씩 서로 반대 방향으로 지나가 적분이 지워집니다. 남는 것은 바깥 직사각형의 네 변(시계 반대 방향)과 안쪽 직사각형의 네 변인데, 안쪽 변은 각 조각의 둘레에서 시계 방향으로 지나갑니다. 그래서 안쪽 둘레 꺾은선 $\Pi_{E'}$을 따른 적분에는 빼기 부호가 붙습니다((3)).

(5)가 쓸모 있는 곳은 안쪽 열린 직사각형 $O$에서 벡터장이 정의되지 않거나 회전이 있는 경우입니다. 그때 바깥 둘레를 따른 적분은 $0$이 아닐 수 있지만, 틀 위에서 회전이 없기만 하면 안쪽의 더 작은 둘레를 따른 적분과 같습니다. 바깥 적분을 계산하기 쉬운 안쪽 적분으로 옮기는 데 씁니다([[vortex-field-around-rectangles|직사각형을 도는 회오리 벡터장]]).

(1)은 따로 쓸모가 있습니다. [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)은 직사각형 전체가 $U$ 안에 있을 때 경계 곡선열을 둘레 꺾은선으로 바꾸었는데, 이것은 그린 정리와 상관없는 곡선의 문제라 둘레만 $U$ 안에 있으면 됩니다.

## 증명

:::idea
(1)은 경계 곡선열의 네 곡선을 하나씩 같은 선분 곡선으로 바꾼다. (3)은 네 조각의 둘레 꺾은선의 선분 열여섯 개를 바깥과 안쪽 둘레의 선분과 짝짓는다: 긴 선분은 [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (5)로 쪼개고, 같은 선분을 반대로 가는 둘은 같은 항목의 (3)으로 지운다. (4)와 (5)는 (3)에 [[green-theorem|그린 정리]]와 [[boundary-integral-of-curl-free-field|회전이 없는 곳에서의 경계 적분]]을 넣는다.
:::

:::proof
이 증명 안에서 $p, q \in \mathbb{R}^2$이고 $\sigma_{p,q}$가 $U$ 안의 곡선일 때 $I(p, q) = \int_{\sigma_{p,q}} G$로 쓴다. 꺾은선을 따른 적분은 곡선열의 선적분의 정의([[vector-field-and-line-integral|벡터장의 선적분]])에 의해 선분들을 따른 적분의 합이다. 다음 두 사실을 쓴다.

- (가) $\sigma_{p,q}$가 $U$ 안의 곡선이면 $\sigma_{q,p}$도 그렇고 $I(q, p) = -I(p, q)$이다. [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (4)에 의해 $(\sigma_{p,q})^- = \sigma_{q,p}$이고 상이 같으므로, [[properties-of-line-integrals|선적분의 성질]]의 (5)에서 나온다.
- (나) $\sigma_{p,q}$가 $U$ 안의 곡선이고 $0 < s_1 < s_2 < 1$이며 $r_1 = (1 - s_1)p + s_1 q$, $r_2 = (1 - s_2)p + s_2 q$이면 $I(p, q) = I(p, r_1) + I(r_1, r_2) + I(r_2, q)$이다. [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (5)에 의해 $I(p, q) = I(p, r_1) + I(r_1, q)$이고 $\sigma_{r_1, q}$는 $U$ 안의 곡선이다. $s = (s_2 - s_1)(1 - s_1)^{-1}$로 두면 $0 < s < 1$이고 $(1 - s)r_1 + sq = r_2$이므로([[real-number-arithmetic|실수의 계산 법칙]]) 같은 번호에 의해 $I(r_1, q) = I(r_1, r_2) + I(r_2, q)$이다.

또 $a < b$, $c < d$이고 $B$가 위와 같을 때 $p$, $q$의 첫째 좌표가 모두 $[a, b]$에 들고 둘째 좌표가 모두 $[c, d]$에 들면, $0 \le t \le 1$에서 $(1 - t)p + tq$의 각 좌표는 두 좌표 사이에 있으므로([[order-properties-of-reals|실수의 순서 성질]]) $\sigma_{p,q}$의 상은 $B$의 부분집합이다. 이것을 (다)라 하자.

**1의 증명.** [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)에 의해 두 자료는 각각 세로 단순 영역과 가로 단순 영역의 자료이다. 분할이 $\{a, b\}$이므로 세로 자료의 경계 곡선열은 $\Gamma = (\beta_1, \lambda_b, \theta_1^-, \lambda_a^-)$이고, $x \in [a, b]$에서 $\beta_1(x) = (x, c)$, $\theta_1(x) = (x, d)$(그래프 곡선)이며 $\lambda_b = \sigma_{(b, c), (b, d)}$, $\lambda_a^- = \sigma_{(a, d), (a, c)}$이다. 가로 자료의 경계 곡선열은 $\hat{\Gamma} = (\mu_c, \hat{\theta}_1, \mu_d^-, \hat{\beta}_1^-)$이고, $\mu_c = \sigma_{(a,c),(b,c)}$, $\mu_d = \sigma_{(a,d),(b,d)}$이며, $y \in [c, d]$에서 $\hat{\theta}_1(y) = (b, y)$, $\hat{\beta}_1(y) = (a, y)$이다. [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (4)에 의해 $\mu_d^- = \sigma_{(b,d),(a,d)}$이다.

모든 $x \in [a, b]$, $y \in [c, d]$에서
$$
\begin{aligned}
\beta_1(x) &= (a, c) + (x - a)(b - a)^{-1} \\
&\qquad \cdot \bigl((b, c) - (a, c)\bigr), \\
\hat{\theta}_1(y) &= (b, c) + (y - c)(d - c)^{-1} \\
&\qquad \cdot \bigl((b, d) - (b, c)\bigr)
\end{aligned}
$$
이고 $\theta_1$, $\hat{\beta}_1$도 같은 꼴이다. [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (3)에 의해 $\beta_1$, $\theta_1$, $\hat{\theta}_1$, $\hat{\beta}_1$은 각각 선분 곡선 $\sigma_{(a,c),(b,c)}$, $\sigma_{(a,d),(b,d)}$, $\sigma_{(b,c),(b,d)}$, $\sigma_{(a,c),(a,d)}$와 상이 같다.

(i) 곡선열의 상은 그 곡선들의 상의 합집합이고([[chain-of-curves|곡선열]]), 뒤집은 곡선은 상이 같으며 $(\sigma_{p,q})^- = \sigma_{q,p}$이다(닫힌구간 위의 연속미분가능한 곡선의 (4)). 그래서 $\Gamma$, $\hat{\Gamma}$, $\Pi_B$의 상은 모두 네 선분 곡선 $\sigma_{(a,c),(b,c)}$, $\sigma_{(b,c),(b,d)}$, $\sigma_{(a,d),(b,d)}$, $\sigma_{(a,c),(a,d)}$의 상의 합집합이다. $\sigma_{(a,c),(b,c)}$의 상은 $\{(x, c) : a \le x \le b\}$이다. $t \in [0, 1]$이면 $(1 - t)a + tb \in [a, b]$이고, 거꾸로 $x \in [a, b]$이면 $t = (x - a)(b - a)^{-1} \in [0, 1]$에서 $(1 - t)a + tb = x$이기 때문이다. 다른 셋도 같으므로 마지막 문장이 나온다.

(ii) 네 선분 곡선 $\sigma_{(a,c),(b,c)}$, $\lambda_b$, $\sigma_{(b,d),(a,d)}$, $\lambda_a^-$는 $\Pi_B$의 곡선이므로 $U$ 안에 있고, (i)에 의해 $\Gamma$와 $\hat{\Gamma}$의 모든 곡선의 상은 $\Pi_B$의 상의 부분집합이므로 $U$ 안에 있다. 다시 매기기와 선적분의 (3), [[properties-of-line-integrals|선적분의 성질]]의 (5)와 (가)에 의해
$$
\begin{aligned}
\int_{\beta_1} G &= I((a, c), (b, c)), \\
\int_{\theta_1^-} G &= -I((a, d), (b, d)) \\
&= I((b, d), (a, d)), \\
\int_{\hat{\theta}_1} G &= I((b, c), (b, d)), \\
\int_{\hat{\beta}_1^-} G &= -I((a, c), (a, d)) \\
&= I((a, d), (a, c))
\end{aligned}
$$
이다. $\Gamma$의 네 적분을 더하면 $\int_\Gamma G = \int_{\Pi_B} G$이고, $\hat{\Gamma}$의 네 적분을 더하면 $\int_{\hat{\Gamma}} G = \int_{\Pi_B} G$이다.

**2의 증명.** 부등식 $a < a' < b' < b$, $c < c' < d' < d$에 의해 여섯 집합은 모두 왼쪽 끝이 오른쪽 끝보다 작고 아래 끝이 위 끝보다 작으므로, [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)에 의해 세로 단순 영역이면서 가로 단순 영역이다.

$W \supseteq K_1 \cup K_2 \cup K_3 \cup K_4$: $K_1$의 점 $(x, y)$는 $a \le x \le a' < b$, $c \le y \le d$이므로 $E$의 원소이고, $x \le a'$이므로 $O$의 원소가 아니다. $K_2$의 점은 같은 식으로 $E$의 원소이고 $x \ge b'$이다. $K_3$의 점은 $a \le a' \le x \le b' \le b$, $c \le y \le c' \le d$이므로 $E$의 원소이고 $y \le c'$이다. $K_4$의 점은 $E$의 원소이고 $y \ge d'$이다. 어느 경우에도 $O$의 원소가 아니다.

$W \subseteq K_1 \cup K_2 \cup K_3 \cup K_4$: $(x, y) \in W$라 하자. $x \le a'$이면 $(x, y) \in K_1$이고, $x \ge b'$이면 $(x, y) \in K_2$이다. 나머지 경우 $a' < x < b'$이고, $(x, y) \notin O$이므로 $y \le c'$이거나 $y \ge d'$이다. 앞의 경우 $(x, y) \in K_3$, 뒤의 경우 $(x, y) \in K_4$이다.

$\Pi_{K_i}$의 선분은 $K_i$의 꼭짓점 둘을 잇으므로 (다)를 $K_i$에 쓰면 그 상은 $K_i \subseteq W$의 부분집합이다. $\Pi_E$의 선분의 점은 (다)에 의해 $E$의 원소이고, 첫째 좌표가 $a$나 $b$이거나 둘째 좌표가 $c$나 $d$이다. $a < a'$, $b' < b$, $c < c'$, $d' < d$이므로 그런 점은 $O$의 원소가 아니고 $W$의 원소이다. $\Pi_{E'}$의 선분의 점은 $E' \subseteq E$의 원소이고, 첫째 좌표가 $a'$이나 $b'$이거나 둘째 좌표가 $c'$이나 $d'$이므로 $O$의 원소가 아니다.

**3의 증명.** $W \subseteq U$이므로 (2)에 의해 $\Pi_E$, $\Pi_{E'}$, $\Pi_{K_i}$는 $U$ 안의 곡선열이고, (1)의 (ii)에 의해 $\Gamma_i$는 $U$ 안의 곡선열이며 $\int_{\Gamma_i} G = \int_{\Pi_{K_i}} G$이다. 이 증명 안에서 열두 점을
$$
\begin{aligned}
&o_1 = (a, c),\ o_2 = (b, c), \\
&o_3 = (b, d),\ o_4 = (a, d), \\
&m_1 = (a', c),\ m_2 = (b', c), \\
&m_3 = (b', d),\ m_4 = (a', d), \\
&n_1 = (a', c'),\ n_2 = (b', c'), \\
&n_3 = (b', d'),\ n_4 = (a', d')
\end{aligned}
$$
로 쓰자. $\Pi_E$는 $o_1, o_2, o_3, o_4, o_1$을, $\Pi_{E'}$은 $n_1, n_2, n_3, n_4, n_1$을 차례로 잇고, 네 조각의 둘레 꺾은선은 차례로
$$
\begin{aligned}
\Pi_{K_1}&: o_1, m_1, m_4, o_4, o_1, \\
\Pi_{K_2}&: m_2, o_2, o_3, m_3, m_2, \\
\Pi_{K_3}&: m_1, m_2, n_2, n_1, m_1, \\
\Pi_{K_4}&: n_4, n_3, m_3, m_4, n_4
\end{aligned}
$$
를 잇는다. 그 열여섯 선분의 적분의 합을 $S$라 하면 $S = \sum_{i=1}^4 \int_{\Gamma_i} G$이다.

바깥 둘레. $\sigma_{o_1, o_2}$는 $\Pi_E$의 곡선이라 $U$ 안에 있고, $s_1 = (a' - a)(b - a)^{-1}$, $s_2 = (b' - a)(b - a)^{-1}$로 두면 $0 < s_1 < s_2 < 1$이고 (나)의 $r_1$, $r_2$는 $m_1$, $m_2$이다. 그래서
$$
\begin{aligned}
I(o_1, o_2) &= I(o_1, m_1) + I(m_1, m_2) \\
&\quad + I(m_2, o_2)
\end{aligned}
$$
이고, 같은 식으로 $I(o_3, o_4) = I(o_3, m_3) + I(m_3, m_4) + I(m_4, o_4)$이다. 따라서 $\int_{\Pi_E} G$는 여덟 항
$$
\begin{aligned}
&I(o_1, m_1),\ I(m_1, m_2),\ I(m_2, o_2), \\
&I(o_2, o_3),\ I(o_3, m_3),\ I(m_3, m_4), \\
&I(m_4, o_4),\ I(o_4, o_1)
\end{aligned}
$$
의 합이고, 이 여덟 항은 $S$의 열여섯 항 가운데 여덟이다($\Pi_{K_1}$과 $\Pi_{K_2}$에서 셋씩, $\Pi_{K_3}$과 $\Pi_{K_4}$에서 하나씩).

남는 여덟 항. $S - \int_{\Pi_E} G$는
$$
\begin{aligned}
&I(m_1, m_4) + I(m_3, m_2) \\
&+ I(m_2, n_2) + I(n_2, n_1) + I(n_1, m_1) \\
&+ I(n_4, n_3) + I(n_3, m_3) + I(m_4, n_4)
\end{aligned}
$$
이다. $\sigma_{m_1, m_4}$는 $\Pi_{K_1}$의 곡선이라 $U$ 안에 있고, $c < c' < d' < d$이므로 (나)를 $s_1 = (c' - c)(d - c)^{-1}$, $s_2 = (d' - c)(d - c)^{-1}$로 쓰면 $r_1 = n_1$, $r_2 = n_4$이고
$$
\begin{aligned}
I(m_1, m_4) &= I(m_1, n_1) + I(n_1, n_4) \\
&\quad + I(n_4, m_4)
\end{aligned}
$$
이다. 같은 식으로 $I(m_3, m_2) = I(m_3, n_3) + I(n_3, n_2) + I(n_2, m_2)$이다. (가)에 의해 $I(m_1, n_1) + I(n_1, m_1) = 0$이고, 같은 식으로 $I(n_4, m_4)$와 $I(m_4, n_4)$, $I(m_3, n_3)$과 $I(n_3, m_3)$, $I(n_2, m_2)$와 $I(m_2, n_2)$가 지워진다. 남는 것은
$$
\begin{aligned}
&I(n_1, n_4) + I(n_3, n_2) \\
&+ I(n_2, n_1) + I(n_4, n_3)
\end{aligned}
$$
이고, (가)에 의해 이것은
$$
\begin{aligned}
-\bigl(&I(n_1, n_2) + I(n_2, n_3) \\
&+ I(n_3, n_4) + I(n_4, n_1)\bigr)
\end{aligned}
$$
곧 $-\int_{\Pi_{E'}} G$이다. 따라서 $S = \int_{\Pi_E} G - \int_{\Pi_{E'}} G$이다.

**4의 증명.** [[green-theorem|그린 정리]]의 (3)에 의해 $G$는 $U$ 위의 벡터장이고, $K_i \subseteq W \subseteq U$이므로 모든 $i$에서 $\int_{\Gamma_i} G = \int_{K_i} (\partial_1 G_2 - \partial_2 G_1)$이다. (3)에 넣으면 된다.

**5의 증명.** $K_i \subseteq W$이므로 모든 $K_i$의 모든 점에서 $\partial_1 G_2 = \partial_2 G_1$이다. [[boundary-integral-of-curl-free-field|회전이 없는 곳에서의 경계 적분]]의 (2)를 $N = 4$로 쓰면 $\sum_{i=1}^4 \int_{\Gamma_i} G = 0$이고, (3)에 의해 $\int_{\Pi_E} G - \int_{\Pi_{E'}} G = 0$이다. $G$가 회전이 없는 연속미분가능한 벡터장이면 같은 항목의 (3)이 (2)의 결론을 준다. 증명 어디에서도 $O$의 점에서의 $G$의 값을 쓰지 않았다.
:::

## 예시와 반례

:::example[넓이로 맞춰 보는 틀]
$E = \{(x, y) : 0 \le x \le 3,\ 0 \le y \le 2\}$, $E' = \{(x, y) : 1 \le x \le 2,\ \tfrac{1}{2} \le y \le 1\}$이라 하면 $0 < 1 < 2 < 3$, $0 < \tfrac{1}{2} < 1 < 2$이고, 네 조각은
$$
\begin{aligned}
K_1 &= \{0 \le x \le 1,\ 0 \le y \le 2\}, \\
K_2 &= \{2 \le x \le 3,\ 0 \le y \le 2\}, \\
K_3 &= \{1 \le x \le 2,\ 0 \le y \le \tfrac{1}{2}\}, \\
K_4 &= \{1 \le x \le 2,\ 1 \le y \le 2\}
\end{aligned}
$$
입니다(여기서는 $\{(x, y) : \dots\}$를 $\{\dots\}$로 줄여 씁니다). $G$를 $P = 0$, $Q(x, y) = x$인 벡터장, 곧 $\int_\Gamma G = \int_\Gamma x\,dy$라 합시다. [[area-as-line-integral|선적분으로 구하는 넓이]]의 (3)에 의해 단순 영역의 경계 곡선열을 따른 $\int x\,dy$는 넓이이고, (1)의 (ii)에 의해 둘레 꺾은선을 따른 적분도 그렇습니다. 그래서 $\int_{\Pi_E} x\,dy = 3 \cdot 2 = 6$, $\int_{\Pi_{E'}} x\,dy = 1 \cdot \tfrac{1}{2} = \tfrac{1}{2}$이고, 네 조각의 경계 적분은 $2$, $2$, $\tfrac{1}{2}$, $1$입니다. 실제로
$$
2 + 2 + \tfrac{1}{2} + 1 = \tfrac{11}{2} = 6 - \tfrac{1}{2}
$$
로 (3)대로입니다. 여기서는 $\partial_1 Q - \partial_2 P = 1$이라 (4)의 오른쪽은 네 조각의 넓이의 합이고, 이것은 틀 $W$의 넓이로 읽힙니다.
:::

:::counterexample[두 둘레 적분이 같지만 $0$은 아닌 회오리 벡터장]
$F$를 [[vortex-vector-field|회오리 벡터장]], $U_0$을 원점을 뺀 평면이라 하고 $E = \{(x, y) : -2 \le x \le 2,\ -2 \le y \le 2\}$, $E' = \{(x, y) : -1 \le x \le 1,\ -1 \le y \le 1\}$이라 합시다. 원점 $(0, 0)$은 $O$의 원소이므로 $W$의 원소가 아니고, $W \subseteq U_0$입니다. [[vortex-field-on-slit-planes|회오리 벡터장과 잘린 평면]]의 (1)에 의해 $F$는 $U_0$ 위의 연속미분가능한 벡터장이고 회전이 없으므로 (5)에 의해 $\int_{\Pi_E} F = \int_{\Pi_{E'}} F$입니다.

$\Pi_E$와 $\Pi_{E'}$은 회오리 벡터장의 (3)의 정사각형 둘레 $\Sigma_2$, $\Sigma_1$과 같은 꺾은선이고, 그 (3)에 의해 둘 다 $4\kappa$입니다($\kappa = \int_{-1}^{1} (1 + t^2)^{-1}\,dt$는 회오리 벡터장과 잘린 평면의 것). (5)와 맞지만 값은 $4$ 이상이라 $0$이 아닙니다. (5)는 두 둘레의 적분이 같다고만 말합니다. 둘레 적분이 $0$이라는 결론을 주는 [[boundary-integral-of-curl-free-field|회전이 없는 곳에서의 경계 적분]]은 $E$ 전체가 $U$ 안에 있다고 가정하는데, 여기서는 $E$가 원점을 품어 $E \subseteq U_0$이 아니므로 그것을 쓸 수 없습니다.
:::

## 확인 질문

:::check[(3)에서 $G$를 $P = 0$, $Q(x, y) = x$인 벡터장으로 두면, (3)은 넓이에 관한 어떤 등식이 되는가?]
예시 '넓이로 맞춰 보는 틀'과 같이 각 항이 넓이이므로
$$
\begin{aligned}
&(a' - a)(d - c) + (b - b')(d - c) \\
&\quad + (b' - a')(c' - c) \\
&\quad + (b' - a')(d - d') \\
&= (b - a)(d - c) \\
&\quad - (b' - a')(d' - c')
\end{aligned}
$$
가 됩니다. 왼쪽을 묶으면 $(d - c)\bigl((b - a) - (b' - a')\bigr) + (b' - a')\bigl((d - c) - (d' - c')\bigr)$이고, 펼치면 오른쪽과 같습니다.
:::

:::check[(3)의 오른쪽을 $\Pi_E$와 $\Pi_{E'}$의 뒤집은 곡선열을 이은 곡선열 하나를 따른 적분으로 쓸 수 있는가?]
그대로는 이을 수 없습니다. $\Pi_E$의 끝점은 $(a, c)$이고 $\Pi_{E'}^-$의 시작점은 $(a', c')$인데 $a < a'$이라 두 점이 다릅니다. 그래도 [[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해 $\int_{\Pi_E} G + \int_{\Pi_{E'}^-} G = \int_{\Pi_E} G - \int_{\Pi_{E'}} G$이므로, (3)은 두 곡선열을 따른 적분의 합으로 읽을 수 있습니다.
:::
