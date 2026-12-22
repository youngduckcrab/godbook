---
title: "평면에서: 그린 정리와의 관계"
title_en: "In the Plane: Relation to Green's Theorem"
aliases: [입방체로 매개된 집합의 그린 정리, 원환의 그린 정리, 스토크스 정리와 그린 정리, Green's theorem from Stokes' theorem, Green's theorem on an annulus]
kind: theorem
field: real-analysis
msc: ["26B20", "58C35"]
level: undergrad
summary: "평면의 2-입방체에서 스토크스 정리를 두 함수 P, Q 의 말로 적으면 그린 정리의 등식이 된다. 원판에서는 이미 아는 등식과 같고, 원환에서는 바깥 원의 적분에서 안쪽 원의 적분을 뺀 꼴이 된다. 세로 단순 영역의 그린 정리와 견주어, 한 정리의 가정이 다른 정리의 가정을 포함하지 않는다는 것을 예로 보인다."
requires: [euclidean-metric-on-rn, cube-in-rn, integral-of-a-form-over-a-cube, boundary-of-a-cube, vector-field-and-line-integral, integral-over-a-jordan-measurable-set, open-set-in-metric-space, polar-cylindrical-and-spherical-cubes, circle-curve, green-theorem-on-a-disc, simple-regions-in-the-plane, green-theorem, exterior-derivative, stokes-theorem, integrals-over-cubes-and-known-integrals, chain-of-cubes, properties-of-line-integrals, rules-for-k-times-continuously-differentiable-maps, real-number-arithmetic, order-properties-of-reals, absolute-value, injective-surjective-bijective, interior-and-closure]
proof: full
sources:
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Boundaries 절의 예 Boundary of a unit disk, tex/diffgeo/stokes.tex:389–426; Back to Earth: A comparison to what you learned in vector calculus 절, tex/diffgeo/stokes.tex:821–822; 연습문제 Green's theorem, tex/diffgeo/stokes.tex:849–858; 연습문제, tex/diffgeo/stokes.tex:899–909"
    checked: original
    note: "평면의 2-cell c 와 매끄러운 두 함수에서 (1)의 첫 등식을 보이게 하고, 1-형식에 스토크스 정리를 바로 쓰라는 힌트를 준다. (1)의 증명이 그 풀이이다. 389–426 은 극좌표로 매개한 단위 원판의 네 변에서 두 변이 지워지고 하나가 상수 함수임을 그림으로 보이며, (3)에서 원 하나만 남는 까닭과 같다. 899–909 의 연습문제는 중심이 같은 두 원에서 완전 1-형식의 적분이 같음을 원환으로 보이게 한다. 예시 '원점이 빠진 원환'은 완전 형식이 아닌 닫힌 형식에서 같은 원환을 쓴다."
  - ref: sadun-differential-forms
    loc: "2. Stokes' Theorem, 2절 뒤의 Exercise 4, Exercise 7 (p.16)"
    checked: original
    note: "평면의 유계 영역에서 스토크스 정리를 적고 고전적인 그린 정리와 견주어 보게 한다. (2)와 (5)가 입방체로 매개된 집합에서 그 비교를 한 것이다. Exercise 7 은 예시 '원점이 빠진 원환'의 P, Q 로 된 1-형식이 닫힌 형식이지만 어떤 함수의 외미분도 아님을 보이게 한다."
  - ref: hulak-stokes-singular-cubes
    loc: "2.4절 The Main Theorem, Theorem 2.8 (p.7) 뒤의 문단 (p.8)"
    checked: original
    note: "반지름이 1과 2인 원환을 극좌표로 매개한 2-입방체와 1-형식 (x dy − y dx)/2 에서 정리의 양쪽이 3π 임을 계산하고, 각이 0 인 변과 1 인 변이 주기성 때문에 지워진다고 적는다. (4)는 아무 원환과 아무 P, Q 에서 같은 두 변이 지워지는 것을 쓴다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $2$-입방체와 그 미분 $Dc(t)$는 [[cube-in-rn|k-입방체]], 적분 $\int_c$는 [[integral-of-a-form-over-a-cube|입방체 위의 적분]], 경계 $\partial c$와 네 변의 곡선열 $\Gamma = (\alpha_1, \alpha_2, \alpha_3^-, \alpha_4^-)$은 [[boundary-of-a-cube|입방체의 경계]]의 정의와 (5)의 것이다. 이 $\Gamma$를 $\Gamma_c$로 쓴다. 표기 $\int_\Gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 조르당 가측 집합 $K$ 위의 적분 $\int_K$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. $U$는 $\mathbb{R}^2$의 열린집합([[open-set-in-metric-space]])이고 $P, Q : U \to \mathbb{R}$는 연속미분가능하다. $\partial_1Q - \partial_2P$는 $x \in U$에서의 값이 $\partial_1Q(x) - \partial_2P(x)$인 연속함수이고, $K \subseteq U$ 위의 적분에서는 그것을 $K$로 제한한다.

1. (평면의 스토크스 정리) $c : T \to \mathbb{R}^2$이 상이 $U$에 포함되는 두 번 연속미분가능한 $2$-입방체이면
   $$
   \begin{aligned}
   &\int_c (\partial_1Q - \partial_2P)\,dx_1 \wedge dx_2 \\
   &\quad = \int_{\partial c} P\,dx_1 + Q\,dx_2 \\
   &\quad = \int_{\Gamma_c} P\,dx + Q\,dy
   \end{aligned}
   $$
   이다.
2. (상 위의 적분) (1)에 더해 $c$가 $\operatorname{Int} T$에서 단사이고 $\operatorname{Int} T$의 모든 점 $t$에서 $\det\,[Dc(t)] \ne 0$이라 하자. $\operatorname{Int} T$에서 $\varepsilon\det\,[Dc(t)] > 0$인 $\varepsilon \in \{1, -1\}$이 정확히 하나 있고, $c(T)$는 조르당 가측이며
   $$
   \begin{aligned}
   &\varepsilon\int_{c(T)} (\partial_1Q - \partial_2P) \\
   &\quad = \int_{\Gamma_c} P\,dx + Q\,dy
   \end{aligned}
   $$
   이다.
3. (원판) $p \in \mathbb{R}^2$, $r > 0$이고 닫힌 공 $C(p, r)$가 $U$의 부분집합이라 하자. $c$가 원판의 입방체 $q_{p,r}$([[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]])이면 $\varepsilon = 1$이고, (2)의 등식은
   $$
   \begin{aligned}
   &\int_{C(p,r)} (\partial_1Q - \partial_2P) \\
   &\quad = \int_{c_{p,r}} P\,dx + Q\,dy
   \end{aligned}
   $$
   가 된다. $c_{p,r}$는 [[circle-curve|원 곡선]]이고, 이것은 [[green-theorem-on-a-disc|원판의 그린 정리]]의 (2)와 같은 등식이다.
4. (원환) $p \in \mathbb{R}^2$이고 $0 < r_1 < r_2$이며
   $$
   \begin{aligned}
   A = \{x \in \mathbb{R}^2 :\ &r_1 \le \lVert x - p \rVert, \\
   &\lVert x - p \rVert \le r_2\}
   \end{aligned}
   $$
   가 $U$의 부분집합이면, $A$는 조르당 가측이고
   $$
   \begin{aligned}
   &\int_A (\partial_1Q - \partial_2P) \\
   &\quad = \int_{c_{p,r_2}} P\,dx + Q\,dy \\
   &\qquad - \int_{c_{p,r_1}} P\,dx + Q\,dy
   \end{aligned}
   $$
   이다. $P$, $Q$가 안쪽 원의 안에서 정의될 필요는 없다.
5. (단순 영역의 그린 정리와의 관계) 세로·가로 단순 영역, 그 자료와 경계 곡선열은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 것이다.
   - (i) (겹치는 곳) $J$가 $[a, b]$를 포함하는 열린구간이고 $f, g : J \to \mathbb{R}$가 두 번 미분가능하고 이계 도함수가 연속이며, $[a, b]$에서 $f \le g$이고 $(a, b)$에서 $f < g$라 하자. $T = \{t \in \mathbb{R}^2 : a \le t_1 \le b,\ 0 \le t_2 \le 1\}$에서
     $$
     \begin{aligned}
     c(t) = \bigl(&t_1, \\
     &(1 - t_2)f(t_1) \\
     &\ + t_2\,g(t_1)\bigr)
     \end{aligned}
     $$
     라 하면 $c$는 (2)의 가정을 $\varepsilon = 1$로 만족하고, $c(T)$는 자료 $(a, b, \{a, b\}, f|_{[a,b]}, g|_{[a,b]})$의 세로 단순 영역이며 $\Gamma_c$는 그 자료의 경계 곡선열이다. 이때 (2)는 [[green-theorem|그린 정리]]의 (1)의 셋째 등식이다.
   - (ii) (단순 영역이 아닌 상) (4)의 원환 $A$는 (2)의 가정을 만족하는 입방체의 상이지만 세로 단순 영역도 가로 단순 영역도 아니다.
   - (iii) (입방체의 네 변이 아닌 경계 곡선열) $[-1, 1]$에서 $f(x) = x|x|$, $g(x) = 2$라 하자. $(-1, 1, \{-1, 1\}, f, g)$는 세로 단순 영역의 자료이지만, 그 경계 곡선열은 어떤 두 번 연속미분가능한 $2$-입방체 $c$의 $\Gamma_c$와도 같지 않다.

   따라서 그린 정리의 (1)의 가정과 (2)의 가정은 어느 쪽도 다른 쪽을 포함하지 않는다. (ii)의 집합에는 그린 정리의 (1)을 그대로 쓸 수 없고, (iii)의 경계 곡선열에는 (2)를 그대로 쓸 수 없다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open and $P, Q : U \to \mathbb{R}$ continuously differentiable. For a $2$-cube $c$, $\Gamma_c = (\alpha_1, \alpha_2, \alpha_3^-, \alpha_4^-)$ denotes the chain of its four sides from (5) of the boundary of a cube.

1. (Stokes' theorem in the plane) If $c : T \to \mathbb{R}^2$ is a twice continuously differentiable $2$-cube with image in $U$, then $\int_c (\partial_1Q - \partial_2P)\,dx_1 \wedge dx_2 = \int_{\partial c} P\,dx_1 + Q\,dx_2 = \int_{\Gamma_c} P\,dx + Q\,dy$.
2. (Over the image) If moreover $c$ is injective on $\operatorname{Int} T$ and $\det\,[Dc(t)] \ne 0$ for $t \in \operatorname{Int} T$, then exactly one $\varepsilon \in \{1, -1\}$ satisfies $\varepsilon\det\,[Dc(t)] > 0$ on $\operatorname{Int} T$, $c(T)$ is Jordan measurable, and $\varepsilon\int_{c(T)} (\partial_1Q - \partial_2P) = \int_{\Gamma_c} P\,dx + Q\,dy$.
3. (Discs) If $C(p, r) \subseteq U$ and $c = q_{p,r}$ is the cube of the disc, then $\varepsilon = 1$ and the equation in (2) becomes $\int_{C(p,r)} (\partial_1Q - \partial_2P) = \int_{c_{p,r}} P\,dx + Q\,dy$, the equation in (2) of Green's theorem on a disc.
4. (Annuli) If $0 < r_1 < r_2$ and $A = \{x : r_1 \le \lVert x - p \rVert \le r_2\} \subseteq U$, then $A$ is Jordan measurable and $\int_A (\partial_1Q - \partial_2P) = \int_{c_{p,r_2}} P\,dx + Q\,dy - \int_{c_{p,r_1}} P\,dx + Q\,dy$. The functions $P$, $Q$ need not be defined inside the inner circle.
5. (Relation to Green's theorem on simple regions) (i) (Common cases) Let $f$, $g$ be twice differentiable with continuous second derivatives on an open interval $J \supseteq [a, b]$, with $f \le g$ on $[a, b]$ and $f < g$ on $(a, b)$, and let $c(t) = (t_1, (1 - t_2)f(t_1) + t_2\,g(t_1))$ for $a \le t_1 \le b$, $0 \le t_2 \le 1$. Then $c$ satisfies the hypotheses of (2) with $\varepsilon = 1$, $c(T)$ is the vertically simple region of the data $(a, b, \{a, b\}, f|_{[a,b]}, g|_{[a,b]})$, $\Gamma_c$ is the boundary chain of these data, and (2) is the third equation in (1) of Green's theorem. (ii) (Images that are not simple) The annulus $A$ of (4) is the image of a cube satisfying the hypotheses of (2), but it is neither a vertically nor a horizontally simple region. (iii) (Boundary chains that are not the sides of a cube) Let $f(x) = x|x|$ and $g(x) = 2$ on $[-1, 1]$. Then $(-1, 1, \{-1, 1\}, f, g)$ are data of a vertically simple region, but their boundary chain is not $\Gamma_c$ for any twice continuously differentiable $2$-cube $c$. Hence neither the hypotheses of (1) of Green's theorem nor those of (2) contain the other: Green's theorem (1) does not apply as it stands to the set in (ii), and (2) does not apply as it stands to the boundary chain in (iii).
:::

## 직관

그린 정리의 왼쪽과 오른쪽을 형식의 말로 적으면 $\int d\omega$와 $\int \omega$입니다. $\omega = P\,dx_1 + Q\,dx_2$를 외미분하면 $(\partial_1Q - \partial_2P)\,dx_1 \wedge dx_2$가 나오기 때문입니다. 그래서 평면의 $2$-입방체에서는 스토크스 정리가 곧 그린 정리의 등식입니다.

두 정리는 같은 등식을 서로 다른 집합에서 말합니다. 그린 정리는 두 그래프 사이의 집합에서 출발하고, 여기서는 직사각형을 휘어서 만든 집합에서 출발합니다. 원판이나 원환처럼 둥근 집합은 극좌표로 직사각형에서 곧바로 만들 수 있어 여기가 편합니다. 그래프에 꺾인 곳이 있거나 이계 도함수가 없는 곳이 있는 집합은 그린 정리가 편합니다.

원환에서 안쪽 원의 적분에 빼기가 붙는 까닭은 네 변을 도는 순서에 있습니다. 직사각형의 오른쪽 변은 위로, 왼쪽 변은 아래로 지납니다. 극좌표에서 오른쪽 변은 바깥 원이고 왼쪽 변은 안쪽 원이라, 바깥 원은 반시계 방향으로, 안쪽 원은 시계 방향으로 돕니다. 나머지 두 변은 같은 선분을 반대로 지나서 지워집니다.

## 증명

:::idea
$1$-형식 $P\,dx_1 + Q\,dx_2$에 스토크스 정리를 쓴다. (3)과 (4)는 극좌표의 입방체에서 어떤 변이 지워지는지 읽는 일이고, (5)는 네 변의 곡선을 적어 견주는 일이다.
:::

:::hint
- 원환의 입방체는 원판의 입방체 $q_{p,r_2}$를 어떤 상자로 제한한 것인가?
- $x|x|$는 $0$에서 두 번 미분가능한가?
:::

:::proof
**1의 증명.** $\omega = P\,dx_1 + Q\,dx_2$는 $U$ 위의 연속미분가능한 $1$-형식이고, 성분이 $P$, $Q$인 벡터장 $F$의 일 형식 ${\operatorname{wk}_F}$이다. [[exterior-derivative|외미분]]의 정의에 의해
$$
\begin{aligned}
d\omega &= dP \wedge dx_1 + dQ \wedge dx_2 \\
&= (\partial_1Q - \partial_2P)\,dx_1 \wedge dx_2
\end{aligned}
$$
이다. 첫 등호는 [[stokes-theorem|스토크스 정리]]의 (1)이고 둘째 등호는 입방체의 경계의 (5)이다.

**2의 증명.** [[integrals-over-cubes-and-known-integrals|입방체 위의 적분과 이미 아는 적분]]의 (5)에 의해 $\varepsilon$이 하나 있고 $c(T)$는 조르당 가측이며, (1)의 왼쪽은 $\varepsilon\int_{c(T)} (\partial_1Q - \partial_2P)$이다.

**3의 증명.** $q = q_{p,r}$의 상은 $C(p, r)$이고 $\operatorname{Int} T$에서 행렬식은 $t_1 > 0$이다(원판, 원기둥, 공, 원환면의 입방체의 (1), (5)). 같은 항목의 (5)에 의해
$$
\begin{aligned}
&\int_q (\partial_1Q - \partial_2P)\,dx_1 \wedge dx_2 \\
&\quad = \int_{C(p,r)} (\partial_1Q - \partial_2P)
\end{aligned}
$$
이고, 입방체의 경계의 (7)의 (i)과 [[chain-of-cubes|입방체 사슬]]의 (5)에 의해 $\int_{\partial q} \omega$는 $c_{p,r}$를 옮긴 $1$-입방체 위의 $\omega$의 적분, 곧 $\int_{c_{p,r}} P\,dx + Q\,dy$이다(입방체 위의 적분과 이미 아는 적분의 (2)). $q$는 $\operatorname{Int} T$에서 단사이기도 하므로 이것은 (2)의 등식의 특별한 경우이다.

**4의 증명.** $T' = \{t \in \mathbb{R}^2 : r_1 \le t_1 \le r_2,\ 0 \le t_2 \le 2\pi\}$이고 $c = q_{p,r_2}|_{T'}$이라 하자. $c$는 두 번 연속미분가능한 $2$-입방체이고(k-입방체의 (6)), $\operatorname{Int} T'$이 $q_{p,r_2}$의 정의역의 내부에 포함되므로 $\operatorname{Int} T'$에서 단사이며 $\det\,[Dc(t)] = t_1 > 0$이다. $\lVert c(t) - p \rVert = t_1$이므로 $c(T') \subseteq A$이다. $x \in A$이면 $x \in C(p, r_2)$이므로 $x = q_{p,r_2}(t)$인 $t$가 있고 $t_1 = \lVert x - p \rVert \in [r_1, r_2]$이므로 $t \in T'$이다. 따라서 $c(T') = A$이다. (2)에 의해 $A$는 조르당 가측이고 $\int_A (\partial_1Q - \partial_2P)$는 $\int_{\Gamma_c} P\,dx + Q\,dy$와 같다. 네 변의 곡선은
$$
\begin{aligned}
\alpha_1(t) &= \alpha_3(t) = p + t(1, 0), \\
\alpha_2 &= c_{p,r_2}, \\
\alpha_4 &= c_{p,r_1}
\end{aligned}
$$
이다. $\alpha_3^- = \alpha_1^-$이므로 $\alpha_1$과 $\alpha_3^-$의 선적분은 서로 지워지고, $\alpha_4^-$의 선적분은 $c_{p,r_1}$의 선적분의 $-1$배이다([[properties-of-line-integrals|선적분의 성질]]).

**5의 증명.** (i) $J \times \mathbb{R}$의 꼴인 열린집합 $\{x \in \mathbb{R}^2 : x_1 \in J\}$에서 $c$의 식은 좌표 함수와 $f(x_1)$, $g(x_1)$의 합과 곱이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)에 의해 두 번 연속미분가능하다. $c$는 두 번 연속미분가능한 $2$-입방체이다. $\partial_1c(t)$의 첫째 값은 $1$이고 $\partial_2c(t) = (0, g(t_1) - f(t_1))$이므로
$$
\det\,[Dc(t)] = g(t_1) - f(t_1)
$$
이고, $\operatorname{Int} T$에서 양수이다. $\operatorname{Int} T$의 두 점의 값이 같으면 첫째 좌표가 같고, $g(t_1) - f(t_1) > 0$이므로 둘째 좌표도 같다. $t_1$을 고정하면 둘째 성분은 $f(t_1)$에서 $g(t_1)$까지의 모든 값을 가지므로 $c(T)$는 주어진 자료의 세로 단순 영역이다. $\alpha_1(t) = (t, f(t))$와 $\alpha_3(t) = (t, g(t))$는 $f$와 $g$의 그래프 곡선이고, $\alpha_2(t) = (b, (1 - t)f(b) + t\,g(b))$와 $\alpha_4(t) = (a, (1 - t)f(a) + t\,g(a))$는 $0 \le t \le 1$에서 정한 세로 선분 곡선이다. 이 순서로 $\Gamma_c = (\alpha_1, \alpha_2, \alpha_3^-, \alpha_4^-)$은 분할 $\{a, b\}$인 자료의 경계 곡선열이다.

(ii) $A$가 입방체의 상이라는 것은 4의 증명에 있다. $s = \frac{1}{2}(r_1 + r_2)$이면 $(p_1, p_2 - s)$와 $(p_1, p_2 + s)$는 $A$의 점이지만 그 가운데 점 $p$는 $A$의 점이 아니다. 세로 단순 영역의 두 점의 첫째 좌표가 같으면 둘을 잇는 선분의 점은 모두 그 영역에 들므로 $A$는 세로 단순 영역이 아니다. $(p_1 - s, p_2)$와 $(p_1 + s, p_2)$로 가로 단순 영역도 아님을 안다.

(iii) $f(x) = x|x|$는 $[-1, 1]$에서 미분가능하고 $f'(x) = 2|x|$이다: $x \ne 0$이면 $x$ 근처에서 $x^2$이거나 $-x^2$이고, $0$에서 차분몫 $|h|$는 $0$으로 간다. $f'$은 연속이고 $f(x) \le 1 < 2$이므로 세로 단순 영역의 자료이다. $c$가 두 번 연속미분가능한 $2$-입방체이고 $\Gamma_c$가 그 경계 곡선열과 같다고 하자. 첫째 곡선을 견주면 $c$의 정의역의 첫째 변은 $[-1, 1]$이고, 정의역의 둘째 변의 왼쪽 끝을 $a_2$라 할 때 $-1 \le x \le 1$에서 $c((x, a_2)) = (x, x|x|)$이다. $c$의 확장 $\hat{c}$의 둘째 성분 $\hat{c}_2$는 두 번 연속미분가능하므로 $x$에서의 값이 $\partial_1\hat{c}_2((x, a_2))$인 함수는 $0$에서 미분가능하다. 그런데 $-1 < x < 1$에서 그 값은 $f'(x) = 2|x|$이고, $|x|$는 $0$에서 미분가능하지 않다. 모순이다.
:::

## 예시와 반례

:::example[직사각형을 휘어 만든 조각의 넓이]
$T = \{t \in \mathbb{R}^2 : 1 \le t_1 \le 2,\ 0 \le t_2 \le 1\}$에서 $c(t) = (t_1^2 - t_2^2, 2t_1t_2)$라 합시다. $\det\,[Dc(t)] = 4(t_1^2 + t_2^2) > 0$이고, $c$는 $T$에서 단사입니다. 두 점의 값이 같으면 $c(t)$의 노름 $t_1^2 + t_2^2$도 같아서 $t_1^2$과 $t_2^2$이 같고, $t_1$, $t_2$는 $0$ 이상이기 때문입니다. 상의 넓이를 $P = 0$, $Q(x) = x_1$로 네 변에서 구하면
$$
\begin{aligned}
\int_{\alpha_1} Q\,dy &= 0, \\
\int_{\alpha_2} Q\,dy &= \int_0^1 4(4 - t^2)\,dt = \frac{44}{3}, \\
\int_{\alpha_3} Q\,dy &= \int_1^2 2(t^2 - 1)\,dt = \frac{8}{3}, \\
\int_{\alpha_4} Q\,dy &= \int_0^1 2(1 - t^2)\,dt = \frac{4}{3}
\end{aligned}
$$
이므로 넓이는 $\frac{44}{3} - \frac{8}{3} - \frac{4}{3} = \frac{32}{3}$입니다. 왼쪽에서 직접 구한 $\int_T 4(t_1^2 + t_2^2)\,dt = 4\bigl(\frac{7}{3} + \frac{1}{3}\bigr)$와 같습니다.
:::

:::example[원점이 빠진 원환]
$P(x) = -x_2\lVert x \rVert^{-2}$, $Q(x) = x_1\lVert x \rVert^{-2}$는 원점을 뺀 평면에서 연속미분가능하고 $\partial_1Q - \partial_2P = 0$입니다. $p = 0$인 (4)에 넣으면 두 원 위의 선적분이 같습니다. 실제로 둘 다 $2\pi$입니다. 원판에서는 (3)을 쓸 수 없습니다. $P$와 $Q$가 원점에서 정의되지 않기 때문이고, 등식도 $0$과 $2\pi$로 어긋납니다.
:::

:::counterexample[단사 가정이 없을 때의 상 위의 적분]
$0 \le t_1 \le 1$, $0 \le t_2 \le 4\pi$에서 $c(t) = t_1(\cos t_2, \sin t_2)$라 하면 원판을 두 번 덮습니다. $P = 0$, $Q(x) = x_1$이면 (1)의 왼쪽은 $\int_0^{4\pi}\!\int_0^1 t_1\,dt_1\,dt_2 = 2\pi$이고 오른쪽도 단위원을 두 바퀴 돈 $2\pi$입니다. 그런데 상 $C(0, 1)$의 넓이는 $\pi$이므로 (2)의 등식은 성립하지 않습니다. $\operatorname{Int} T$에서 행렬식은 양수이지만 $c$가 단사가 아닙니다.
:::

## 확인 질문

:::check[(5)의 (iii)은 그 집합이 어떤 입방체의 상도 될 수 없다고 말하는가?]
아닙니다. 네 변이 정해진 매개변수로 그 자료의 경계 곡선열과 똑같을 수 없다는 말입니다. 같은 집합을 다르게 매개하거나 여럿으로 나누는 것까지 막지는 않습니다. 이를테면 $x = 0$에서 둘로 자르면 왼쪽에서는 $f(x) = -x^2$, 오른쪽에서는 $f(x) = x^2$이라 두 조각에 각각 (i)을 쓸 수 있고, 두 등식을 더하면 자른 자리의 세로 변은 지워집니다.
:::

:::check[(2)에서 정의역의 두 좌표를 맞바꾸면 무엇이 달라지는가?]
$c'((t_1, t_2)) = c((t_2, t_1))$이라 하면 행렬식의 부호가 바뀌어 $\varepsilon$이 $-\varepsilon$이 됩니다. 네 변도 반대 방향으로 돌게 되어 오른쪽도 $-1$배가 됩니다. 상 위의 적분 $\int_{c(T)} (\partial_1Q - \partial_2P)$는 그대로이고 등식도 그대로 성립합니다.
:::
