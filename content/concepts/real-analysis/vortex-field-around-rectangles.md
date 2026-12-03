---
title: 직사각형을 도는 회오리 벡터장
title_en: The Vortex Field Around Rectangles
aliases: [직사각형 둘레의 회오리 벡터장, 원점을 품는 직사각형과 회오리 벡터장, vortex field around a rectangle]
kind: proposition
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "회오리 벡터장 F 를 직사각형 R 의 경계 곡선열이나 둘레 꺾은선을 따라 적분하면, R 이 원점을 품지 않을 때 0 이고 원점을 안쪽에 품을 때 4κ 이다(κ = ∫_{−1}^{1}(1 + t²)⁻¹dt). 뒤의 경우 R 은 U₀ 안에 있지 않지만, 직사각형 틀로 원점 중심의 작은 정사각형 둘레로 옮겨 계산한다. 원점이 R 의 변 위에 있으면 적분이 정해지지 않으므로, 적분이 정해지는 직사각형에서 그 값은 원점이 R 안에 있는지를 알려 준다."
requires: [set, subset, real-number-arithmetic, order-properties-of-reals, real-function-space, change-of-variables, curve-on-a-closed-interval, chain-of-curves, vector-field-and-line-integral, properties-of-line-integrals, green-theorem, simple-regions-in-the-plane, curl-free-vector-field, vortex-vector-field, vortex-field-on-slit-planes, boundary-integral-of-curl-free-field, rectangular-frame]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Example 10.6.5 (p.131)"
    checked: original
    note: "출처 Example 10.6.5 는 (P, Q) = (−y/(x² + y²), x/(x² + y²)) 를 vortex vector field 라 부르고, 안쪽(interior)에 원점을 품는 직사각형을 시계 반대 방향으로 도는 경로 γ 를 따른 P dx + Q dy 의 적분이 2π 라고 주장한다. 증명은 γ 안에 들어가는 원점 중심의 원 C 와 γ 사이를 축을 따라 네 type III 조각으로 잘라 그린 정리로 γ 의 적분을 C 의 적분으로 옮기고, C 위의 적분이 −2π(시계 방향)라는 계산은 독자에게 맡긴다. (2)는 같은 직사각형에서 같은 옮기기를 원 대신 원점 중심의 정사각형 둘레로 하고, 값은 2π 대신 4κ 로 둔다. 같은 예의 끝 문단은 γ 가 원점을 품지 않으면 그린 정리를 γ 에 바로 써서 적분이 0 이고, 그래서 이 적분이 원점이 γ 안에 있는지를 알아낸다고 적는다. (1)과 (3)의 마지막 문장이 이것이다."
  - ref: lebl-basic-analysis-2
    loc: "9.2.2소절 Path integral of a one-form, Example 9.2.8 (p.74), Example 9.2.11 (p.75); 9.3.1소절 Path independent integrals, Example 9.3.7 (p.88)"
    checked: original
    note: "출처 Example 9.2.8 은 ℝ² ∖ {(0, 0)} 위의 일차 미분형식 ω = −y/(x² + y²) dx + x/(x² + y²) dy 를 정의하고, Example 9.2.11 은 이 ω 를 단위원 (cos t, sin t) (t ∈ [0, 2π]) 를 따라 적분해 2π 를 얻는다. Example 9.3.7 은 이 ω 가 ∂/∂y(−y/(x² + y²)) = ∂/∂x(x/(x² + y²)) 를 만족하지만 df = ω 인 f 가 없다는 것을 Example 9.2.11 의 값으로 보인다. 이 항목은 원 대신 직사각형 둘레를 따라 같은 ω 의 적분을 다룬다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 원점을 품는 직사각형의 4κ 증명 경로와 이름 충돌 확인). 필요조건처럼 읽히던 문장, 일반 문장 1건, 원점이 변 위인 경우를 빠뜨린 문장과 이름 겹침 셋을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$의 원소 $(x, y)$, 벡터장, 선적분 $\int_\Gamma F$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 곡선열과 "$S$ 안의" 곡선열은 [[chain-of-curves|곡선열]]의 것이다. 회오리 벡터장 $F$, 그 성분 $P$, $Q$, 원점을 뺀 평면 $U_0$, 정사각형 둘레 $\Sigma_a$는 [[vortex-vector-field|회오리 벡터장]]의 것이고,
$$
\kappa = \int_{-1}^{1} \frac{1}{1 + t^2}\,dt
$$
는 [[vortex-field-on-slit-planes|회오리 벡터장과 잘린 평면]]의 것이다. 그 항목에 의해 $a > 0$이면 $\int_{\Sigma_a} F = 4\kappa$이고 $1 \le \kappa \le 2$이다. 세로 단순 영역, 가로 단순 영역, 그 자료와 경계 곡선열은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 것이고, 둘레 꺾은선 $\Pi_R$와 직사각형 틀은 [[rectangular-frame|직사각형 틀]]의 것이다.

아래에서 $a < b$, $c < d$인 실수로 $R = \{(x, y) : a \le x \le b,\ c \le y \le d\}$라 하고, 값이 $c$, $d$인 상수함수로 만든 세로 단순 영역의 자료 $(a, b, \{a, b\}, c, d)$의 경계 곡선열을 $\Gamma$, 값이 $a$, $b$인 상수함수로 만든 가로 단순 영역의 자료 $(c, d, \{c, d\}, a, b)$의 경계 곡선열을 $\hat{\Gamma}$라 한다. 원점 $(0, 0)$이 $R$의 원소인 것은 $a \le 0 \le b$이고 $c \le 0 \le d$일 때이다.

1. (원점을 품지 않는 직사각형) $(0, 0)$이 $R$의 원소가 아니면 $R \subseteq U_0$이고, $\Gamma$, $\hat{\Gamma}$, $\Pi_R$는 $U_0$ 안의 곡선열이며
   $$
   \int_\Gamma F = \int_{\hat{\Gamma}} F = \int_{\Pi_R} F = 0
   $$
   이다.
2. (원점을 안쪽에 품는 직사각형) $a < 0 < b$이고 $c < 0 < d$이면 $R \subseteq U_0$이 아니지만, $\Gamma$, $\hat{\Gamma}$, $\Pi_R$는 $U_0$ 안의 곡선열이고
   $$
   \int_\Gamma F = \int_{\hat{\Gamma}} F = \int_{\Pi_R} F = 4\kappa
   $$
   이다. 특히 이 값은 $4$ 이상 $8$ 이하이고 $0$이 아니며, $a$, $b$, $c$, $d$에 무관하다.
3. (원점이 변 위에 있는 직사각형) $(0, 0)$이 $R$의 원소이지만 $a < 0 < b$이고 $c < 0 < d$인 것은 아니면, $(0, 0)$은 $\Pi_R$의 상의 원소이고 $\Gamma$, $\hat{\Gamma}$, $\Pi_R$ 가운데 어느 것도 $U_0$ 안의 곡선열이 아니다. 따라서 $\Pi_R$가 $U_0$ 안의 곡선열이면 $\int_{\Pi_R} F$는 $0$이거나 $4\kappa$이고, $4\kappa$인 것은 정확히 $a < 0 < b$이고 $c < 0 < d$일 때, 곧 $(0, 0)$이 $R$의 원소일 때이다.
:::

:::english
Let $F$ be the vortex field on $U_0 = \mathbb{R}^2 \setminus \{0\}$, $\kappa = \int_{-1}^{1} (1 + t^2)^{-1}\,dt$, and let $R = [a, b] \times [c, d]$ with boundary chains $\Gamma$ (vertical data) and $\hat{\Gamma}$ (horizontal data) and perimeter polygon $\Pi_R$.

1. If $(0, 0) \notin R$, then $R \subseteq U_0$ and the integrals of $F$ along $\Gamma$, $\hat{\Gamma}$, $\Pi_R$ are all $0$.
2. If $a < 0 < b$ and $c < 0 < d$, then $R \not\subseteq U_0$, but $\Gamma$, $\hat{\Gamma}$, $\Pi_R$ lie in $U_0$ and the integrals of $F$ along them are all $4\kappa$, a number between $4$ and $8$.
3. If $(0, 0)$ lies on a side of $R$, none of these chains lies in $U_0$. Hence, whenever $\Pi_R$ lies in $U_0$, $\int_{\Pi_R} F$ is $0$ or $4\kappa$, and it is $4\kappa$ exactly when the origin is in $R$.
:::

## 직관

[[vortex-vector-field|회오리 벡터장]]의 (3)은 원점을 가운데 둔 정사각형 $\Sigma_a$에서만 계산했습니다. 네 변이 대칭이라 계산이 쉬웠기 때문입니다. 원점이 가운데에 있지 않은 직사각형에서는 네 변의 적분이 서로 다르지만(예시 '가운데에서 벗어난 직사각형'), 합은 여전히 $4\kappa$입니다((2)).

까닭은 [[rectangular-frame|직사각형 틀]]입니다. $R$ 안에 원점 중심의 작은 정사각형을 그리면, 두 둘레 사이의 틀은 원점을 원소로 갖지 않습니다. 회오리 벡터장은 원점 밖에서 회전이 없으므로 틀의 (5)에 의해 $R$의 둘레를 따른 적분은 작은 정사각형의 둘레를 따른 적분과 같습니다. 그린 정리를 $R$에 바로 쓸 수는 없습니다. $R$이 원점을 품어 $R \subseteq U_0$이 아니기 때문이고, 그 가정을 무시하면 오른쪽은 $0$이 되어 $4\kappa$와 어긋납니다([[green-theorem|그린 정리]]의 반례 '원점을 품는 정사각형과 회오리 벡터장').

원점이 $R$ 밖에 있으면 $R$ 전체가 $U_0$ 안에 있어 그린 정리로 적분이 $0$입니다((1)). 원점이 $R$의 변 위에 있으면 $F$가 그 점에서 정의되지 않아 적분 자체가 정해지지 않습니다((3)). 그래서 적분이 정해지는 직사각형에서 그 값은 원점이 $R$ 안에 있는지를 알려 줍니다.

## 증명

:::idea
(1)은 [[boundary-integral-of-curl-free-field|회전이 없는 곳에서의 경계 적분]]의 (4)이다. (2)는 $R$과 원점 중심의 정사각형 $[-s, s] \times [-s, s]$가 정하는 직사각형 틀에 [[rectangular-frame|직사각형 틀]]의 (5)를 쓴다. (3)은 변 위의 원점을 직접 찾는다.
:::

:::proof
[[rectangular-frame|직사각형 틀]]의 (1)의 (i)에 의해 $\Gamma$, $\hat{\Gamma}$, $\Pi_R$의 상은 모두 같고, 그 상은 $R$의 점 가운데 첫째 좌표가 $a$나 $b$이거나 둘째 좌표가 $c$나 $d$인 점 전체의 집합이다. 이 집합을 이 증명 안에서 $\partial$라 하자. 곡선열이 $U_0$ 안에 있는 것은 그 상이 $U_0$의 부분집합일 때이므로([[chain-of-curves|곡선열]]), 세 곡선열은 모두 $U_0$ 안에 있거나 모두 그렇지 않다.

**1의 증명.** $(0, 0) \notin R$이므로 $R$의 모든 점은 $(0, 0)$이 아니고 $R \subseteq U_0$이다. $\partial \subseteq R$이므로 세 곡선열은 $U_0$ 안에 있다. $R$은 두 자료 각각의 단순 영역이므로([[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)) [[boundary-integral-of-curl-free-field|회전이 없는 곳에서의 경계 적분]]의 (4)를 $N = 1$, $K_1 = R$로 쓰면 $\int_\Gamma F = 0$이고 $\int_{\hat{\Gamma}} F = 0$이다. 직사각형 틀의 (1)의 (ii)를 $U = U_0$, $G = F$로 쓰면 $\int_{\Pi_R} F = \int_\Gamma F = 0$이다.

**2의 증명.** $a \le 0 \le b$, $c \le 0 \le d$이므로 $(0, 0) \in R$이고, $(0, 0) \notin U_0$이므로 $R \subseteq U_0$이 아니다. $\partial$의 점은 한 좌표가 $a$, $b$, $c$, $d$ 가운데 하나인데, 이 넷은 모두 $0$이 아니므로 그 점은 $(0, 0)$이 아니다. 따라서 $\partial \subseteq U_0$이고 세 곡선열은 $U_0$ 안에 있다. 직사각형 틀의 (1)의 (ii)에 의해 $\int_\Gamma F = \int_{\hat{\Gamma}} F = \int_{\Pi_R} F$이다.

네 양수 $-a$, $b$, $-c$, $d$ 가운데 가장 작은 것을 $m$이라 하고 $s = m/2$로 두자. $0 < s < m$이므로 $s < -a$, $s < b$, $s < -c$, $s < d$, 곧
$$
\begin{gathered}
a < -s < s < b, \\
c < -s < s < d
\end{gathered}
$$
이다. 직사각형 틀의 $E$, $E'$을 $E = R$, $E' = \{(x, y) : -s \le x \le s,\ -s \le y \le s\}$로 두면($a' = c' = -s$, $b' = d' = s$) 그 $O$는 $\{(x, y) : -s < x < s,\ -s < y < s\}$이고 $(0, 0) \in O$이다. 그래서 틀 $W$의 점은 $(0, 0)$이 아니고 $W \subseteq U_0$이다. [[vortex-field-on-slit-planes|회오리 벡터장과 잘린 평면]]의 (1)에 의해 $F$는 $U_0$ 위의 연속미분가능한 벡터장이고 회전이 없으므로, 직사각형 틀의 (5)를 $U = U_0$, $G = F$로 쓰면
$$
\int_{\Pi_R} F = \int_{\Pi_{E'}} F
$$
이다. $\Pi_{E'}$은 $(-s, -s)$, $(s, -s)$, $(s, s)$, $(-s, s)$, $(-s, -s)$를 차례로 잇는 꺾은선, 곧 [[vortex-vector-field|회오리 벡터장]]의 (3)의 $\Sigma_s$이므로 $\int_{\Pi_{E'}} F = 4\kappa$이다. $1 \le \kappa \le 2$이므로 $4 \le 4\kappa \le 8$이고, $4\kappa$에는 $a$, $b$, $c$, $d$가 없다.

**3의 증명.** $a \le 0 \le b$, $c \le 0 \le d$이고, $a < 0 < b$와 $c < 0 < d$ 가운데 적어도 하나가 성립하지 않으므로 $a$, $b$, $c$, $d$ 가운데 적어도 하나는 $0$이다. 그러면 $(0, 0)$은 $R$의 점이면서 첫째 좌표가 $a$나 $b$이거나 둘째 좌표가 $c$나 $d$이므로 $\partial$의 원소이고, $(0, 0) \notin U_0$이므로 세 곡선열은 $U_0$ 안에 있지 않다.

$\Pi_R$가 $U_0$ 안의 곡선열이라 하자. 방금 보인 것에 의해 "$(0, 0) \in R$이지만 $a < 0 < b$이고 $c < 0 < d$인 것은 아님"은 일어나지 않는다. $(0, 0) \notin R$이면 (1)에 의해 $\int_{\Pi_R} F = 0$이고, $(0, 0) \in R$이면 $a < 0 < b$, $c < 0 < d$이므로 (2)에 의해 $\int_{\Pi_R} F = 4\kappa$이다. $4\kappa \ge 4 > 0$이므로 두 값은 다르고, 값이 $4\kappa$인 것은 정확히 $(0, 0) \in R$일 때, 곧 $a < 0 < b$이고 $c < 0 < d$일 때이다.
:::

## 예시와 반례

:::example[가운데에서 벗어난 직사각형]
$R = \{(x, y) : -1 \le x \le 3,\ -1 \le y \le 2\}$는 $-1 < 0 < 3$, $-1 < 0 < 2$이므로 (2)에 의해 $\int_{\Pi_R} F = 4\kappa$입니다. 네 변을 따로 계산하면 값이 서로 다릅니다. [[vector-field-and-line-integral|벡터장의 선적분]]의 (2)로 선분마다 적분하고 [[change-of-variables|치환적분]]의 (3)의 일차 치환으로 정리하면

- 아래 변 $\sigma_{(-1,-1),(3,-1)}$: $\int_{-1}^{3} (1 + t^2)^{-1}\,dt \approx 2.0344$,
- 오른쪽 변 $\sigma_{(3,-1),(3,2)}$: $\int_{-1/3}^{2/3} (1 + t^2)^{-1}\,dt \approx 0.9098$,
- 위 변 $\sigma_{(3,2),(-1,2)}$: $\int_{-1/2}^{3/2} (1 + t^2)^{-1}\,dt \approx 1.4464$,
- 왼쪽 변 $\sigma_{(-1,2),(-1,-1)}$: $\int_{-1}^{2} (1 + t^2)^{-1}\,dt \approx 1.8925$

이고, 합은 약 $6.2831$입니다. $\kappa \approx 1.5708$이라 $4\kappa \approx 6.2832$이고, 소수 넷째 자리의 차이는 반올림 때문입니다. 예를 들어 오른쪽 변에서는 점 $(3, y)$에서 $Q(3, y) = 3(9 + y^2)^{-1}$이고 곡선의 도함수가 $(0, 3)$이라 피적분함수가 $9(9 + (3t - 1)^2)^{-1}$($y = 3t - 1$)이 되고, $u = y/3$으로 바꾸면 $\int_{-1/3}^{2/3} (1 + u^2)^{-1}\,du$입니다.
:::

:::counterexample[원점이 변 위에 있는 직사각형]
$R = \{(x, y) : 0 \le x \le 1,\ -1 \le y \le 1\}$이면 $(0, 0)$이 $R$의 왼쪽 변 위에 있습니다. 왼쪽 변 $\sigma_{(0,1),(0,-1)}$은 $t = \tfrac{1}{2}$에서 $(0, 0)$을 지나는데 $F$는 $(0, 0)$에서 정의되지 않으므로, 이 변을 따른 $F$의 선적분은 정해지지 않습니다. (3)대로 $\int_{\Pi_R} F$는 $0$도 $4\kappa$도 아니고 아예 정해지지 않습니다. "$R$이 원점을 품으면 $4\kappa$"라고 말하려면 원점이 $R$의 안쪽, 곧 $a < 0 < b$이고 $c < 0 < d$여야 합니다.
:::

## 확인 질문

:::check[$R$이 원점을 안쪽에 품을 때 $\Pi_R$를 뒤집은 곡선열을 따른 적분은?]
[[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해 $\int_{\Pi_R^-} F = -\int_{\Pi_R} F = -4\kappa$입니다. 시계 방향으로 돌면 부호가 바뀝니다.
:::

:::check[$R = \{(x, y) : 1 \le x \le 2,\ -5 \le y \le 5\}$이면 $\int_{\Pi_R} F$는?]
$R$의 점은 첫째 좌표가 $1$ 이상이라 원점이 $R$의 원소가 아니므로 (1)에 의해 $0$입니다. 둘레가 원점 가까이를 지나도(왼쪽 변은 원점에서 거리가 $1$이다) 원점이 $R$ 밖에 있으면 값은 $0$입니다.
:::
