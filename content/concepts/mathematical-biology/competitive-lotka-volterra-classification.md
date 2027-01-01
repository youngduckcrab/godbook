---
title: 경쟁 모형의 네 가지 결말
title_en: The Four Outcomes of Two-Species Competition
aliases: [경쟁 로트카-볼테라 방정식의 분류, 경쟁 모형의 쌍안정, 경쟁하는 두 종의 공존 조건, outcomes of the competitive Lotka-Volterra equations, coexistence and bistability in competition]
kind: theorem
field: mathematical-biology
msc: ["92D25", "34D20", "34D23"]
level: undergrad
proof: full
summary: "두 종의 경쟁 방정식에서 두 종이 모두 있는 해가 어느 평형점으로 가는지를, 서로를 누르는 세기가 1 보다 큰지 작은지로 나누어 정한다. 한 종만 남는 두 경우, 두 종이 함께 남는 경우, 처음 수에 따라 갈리는 경우가 있고, 두 세기가 모두 1 인 경계 경우에는 수렴하는 점이 처음 수로 정해진다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, derivative, derivative-and-monotonicity, limit-at-infinity, natural-logarithm, exponential-function, laws-of-logarithm, real-power, continuity-of-maps-into-rn, partial-derivative, equilibrium-and-stability, linearization-at-an-equilibrium, asymptotic-stability-by-linearization, instability-by-linearization, stability-of-planar-linear-systems, lotka-volterra-system, population-equation-in-product-form, competitive-planar-system-converges]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "7.1절 Theorem 7.4 뒤의 문장 (p.214), Problem 7.6 (p.215)"
    checked: original
    note: "Problem 7.6 은 같은 방정식에 대하여 알아낼 수 있는 만큼 알아내라는 문제이다. 출처의 λ, µ 는 이 항목의 1/b, 1/a 이다. 모든 해가 평형점으로 수렴한다는 것은 출처의 Theorem 7.4 뒤의 문장과 같다. 어느 평형점인지를 정하는 경우 나누기와 그 증명은 이 사이트가 썼다."
  - ref: hong-pego-lotka-volterra
    loc: "2.2절 식 (3), (5) (p.5), Example 5.1 (pp.16–17)"
    checked: original
    note: "종이 N 개인 로트카–볼테라 계의 평형점 조건과 평형점에서의 선형화를 블록 행렬로 적는다. (1)에서 쓰는 행렬은 N = 2 인 경우이다. Example 5.1 은 종끼리의 계수가 모두 α, 자기 계수가 모두 β 인 대칭 방정식으로, α 가 크면 한 종만 있는 평형점들이 안정하고 β 가 크면 모든 종이 있는 평형점 하나가 안정하다고 한다. N = 2 이면 이 항목의 a = b, ρ = 1 인 경우의 (4), (5)에 해당한다."
  - ref: hofbauer-schreiber-invasion-graphs
    loc: "4.2절의 먹이 두 종의 부분계 (p.10)"
    checked: original
    note: "포식자가 없을 때의 두 먹이는 rx₁(1 − x₁ − αx₂), rx₂(1 − x₂ − αx₁) 을 따르고, 이 항목에서 a = b = α, ρ = 1 이고 시간의 단위를 바꾼 경우이다. 출처는 α < 1 이면 두 종이 함께 있는 평형점이 전역 안정이고 α > 1 이면 그 평형점이 안장점이며 처음 수에 따라 결말이 갈린다고 적는다. (4)와 (5)에 해당한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장과 빠진 유계 가정, 출처 메모 한 문장을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$a$, $b$, $\rho$는 양수이고
$$
\begin{aligned}
f_1(x) &= x_1(1 - x_1 - ax_2), \\
f_2(x) &= \rho x_2(1 - x_2 - bx_1)
\end{aligned}
$$
인 [[competitive-planar-system-converges|두 종의 경쟁 방정식]] $x' = f(x)$를 생각한다. $\varphi_x = (u, v)$, $D = \{x : 0 < x_1,\ 0 < x_2\}$, $Q = \{x : 0 \le x_1,\ 0 \le x_2\}$는 그 항목의 것이고, 평형점, 점근 안정, 불안정, 수렴은 [[equilibrium-and-stability|평형점과 점근 안정]]의 것이다. 아래에서 "$p$로 수렴한다"는 "$t$가 $\infty$로 갈 때 $p$로 수렴한다"를 줄인 것이다. $ab \ne 1$이면
$$
x^* = \Bigl(\frac{1 - a}{1 - ab},\ \frac{1 - b}{1 - ab}\Bigr)
$$
라 하자. 다음이 성립한다.

1. (평형점과 안정성)
   - (i) $D$에 들지 않는 $Q$의 평형점은 정확히 $(0, 0)$, $(1, 0)$, $(0, 1)$이다.
   - (ii) $a < 1$이고 $b < 1$이거나 $1 < a$이고 $1 < b$이면, $ab \ne 1$이고 $D$의 평형점은 $x^*$ 하나이다. $a = b = 1$이면 $D$의 평형점은 정확히 $x_1 + x_2 = 1$인 $D$의 점이다. 나머지 경우, 곧 $a \le 1 \le b$이거나 $b \le 1 \le a$이고 $(a, b) \ne (1, 1)$이면 $D$에는 평형점이 없다.
   - (iii) $(0, 0)$은 불안정이다. $(1, 0)$은 $1 < b$이면 점근 안정이고 $b < 1$이면 불안정이다. $(0, 1)$은 $1 < a$이면 점근 안정이고 $a < 1$이면 불안정이다.
2. (첫째 종만 남는다) $a \le 1 \le b$이고 $(a, b) \ne (1, 1)$이면, 모든 $x \in D$에서 $\varphi_x(t)$는 $(1, 0)$으로 수렴한다.
3. (둘째 종만 남는다) $b \le 1 \le a$이고 $(a, b) \ne (1, 1)$이면, 모든 $x \in D$에서 $\varphi_x(t)$는 $(0, 1)$로 수렴한다.
4. (함께 남는다) $a < 1$이고 $b < 1$이면 $x^*$는 점근 안정이고, 모든 $x \in D$에서 $\varphi_x(t)$는 $x^*$로 수렴한다.
5. (처음 수에 따라 갈린다) $1 < a$이고 $1 < b$이면 $(1, 0)$과 $(0, 1)$은 모두 점근 안정이고 $x^*$는 불안정이며, 모든 $x \in D$에서 $\varphi_x(t)$는 $(1, 0)$, $(0, 1)$, $x^*$ 가운데 하나로 수렴한다. 점근 안정인 평형점이 둘인 이 경우를 **쌍안정**(bistable)이라 한다.
6. (경계 경우) $a = b = 1$이고 $x \in D$라 하자. $k = x_2/x_1^{\rho}$라 하면 모든 $t \in I_x$에서 $v(t) = k\,u(t)^{\rho}$이고, $0 < s$이고
   $$
   s + ks^{\rho} = 1
   $$
   인 $s$가 정확히 하나 있으며, $\varphi_x(t)$는 $(s, 1 - s)$로 수렴한다.
:::

:::english
Let $a$, $b$, $\rho$ be positive, and consider the two-species competition equations $x' = f(x)$ with
$$
\begin{aligned}
f_1(x) &= x_1(1 - x_1 - ax_2), \\
f_2(x) &= \rho x_2(1 - x_2 - bx_1).
\end{aligned}
$$
$\varphi_x = (u, v)$, $D = \{x : 0 < x_1,\ 0 < x_2\}$ and $Q = \{x : 0 \le x_1,\ 0 \le x_2\}$ are those of the entry on those equations, and equilibrium points, asymptotic stability, instability and convergence are those of the entry on equilibrium points and asymptotic stability. Below, "converges to $p$" is short for "converges to $p$ as $t$ tends to $\infty$". If $ab \ne 1$, put
$$
x^* = \Bigl(\frac{1 - a}{1 - ab},\ \frac{1 - b}{1 - ab}\Bigr).
$$
Then the following hold.

1. (Equilibrium points and their stability)
   - (i) The equilibrium points in $Q$ that are not in $D$ are exactly $(0, 0)$, $(1, 0)$ and $(0, 1)$.
   - (ii) If $a < 1$ and $b < 1$, or $1 < a$ and $1 < b$, then $ab \ne 1$ and $x^*$ is the only equilibrium point in $D$. If $a = b = 1$, the equilibrium points in $D$ are exactly the points of $D$ with $x_1 + x_2 = 1$. In the remaining cases, that is, if $a \le 1 \le b$ or $b \le 1 \le a$, and $(a, b) \ne (1, 1)$, there is no equilibrium point in $D$.
   - (iii) $(0, 0)$ is unstable. $(1, 0)$ is asymptotically stable if $1 < b$ and unstable if $b < 1$. $(0, 1)$ is asymptotically stable if $1 < a$ and unstable if $a < 1$.
2. (Only the first species remains) If $a \le 1 \le b$ and $(a, b) \ne (1, 1)$, then $\varphi_x(t)$ converges to $(1, 0)$ for every $x \in D$.
3. (Only the second species remains) If $b \le 1 \le a$ and $(a, b) \ne (1, 1)$, then $\varphi_x(t)$ converges to $(0, 1)$ for every $x \in D$.
4. (Both remain) If $a < 1$ and $b < 1$, then $x^*$ is asymptotically stable, and $\varphi_x(t)$ converges to $x^*$ for every $x \in D$.
5. (The initial numbers decide) If $1 < a$ and $1 < b$, then $(1, 0)$ and $(0, 1)$ are both asymptotically stable, $x^*$ is unstable, and for every $x \in D$, $\varphi_x(t)$ converges to one of $(1, 0)$, $(0, 1)$, $x^*$. This case, in which there are two asymptotically stable equilibrium points, is called **bistable**.
6. (The boundary case) Let $a = b = 1$ and $x \in D$. If $k = x_2/x_1^{\rho}$, then $v(t) = k\,u(t)^{\rho}$ for every $t \in I_x$, there is exactly one $s$ with $0 < s$ and
   $$
   s + ks^{\rho} = 1,
   $$
   and $\varphi_x(t)$ converges to $(s, 1 - s)$.
:::

## 직관

첫째 종만 $1$만큼 있는 곳에 둘째 종이 아주 조금 들어왔다고 합시다. 둘째 종의 성장률은 $\rho(1 - b)$입니다. $b < 1$이면 들어온 종이 늘어나고, $1 < b$이면 줄어듭니다. 곧 $b$는 "자리를 잡은 첫째 종이 들어오는 둘째 종을 막아 내는가"를, $a$는 그 반대를 정합니다.

물음이 둘이고 답이 각각 둘이므로 결말은 네 가지입니다. 한쪽만 상대를 막아 내면 그 종만 남습니다. 둘 다 막지 못하면 두 종이 함께 남습니다. 둘 다 막아 내면 어느 쪽이 남는지가 처음 수에 따라 갈립니다. $a$와 $b$가 모두 $1$이면 어느 쪽도 막지도 밀리지도 않아, 평형점이 점이 아니라 선분을 이루고 처음의 수가 끝까지 흔적을 남깁니다.

해가 평형점으로 간다는 것은 이미 압니다. 그래서 증명은 후보를 지우는 일입니다. 들어온 종이 늘어나는 평형점은 수렴하는 곳이 될 수 없습니다. 이것으로 지워지지 않는 후보는 두 종의 수를 견주는 양 $\rho\ln u - \ln v$로 지웁니다. 이 양의 변화율에서는 상수항이 사라지고 $\rho[(b - 1)u + (1 - a)v]$만 남아, $a$와 $b$가 $1$의 서로 다른 쪽에 있으면 부호가 정해집니다.

## 증명

:::idea
$Q$의 모든 해가 평형점으로 수렴한다는 것은 이미 안다. 평형점의 목록을 만들고, 경계에서 성장률이 양수인 것을 지우고, 남은 것은 $\rho\ln u - \ln v$의 단조성으로 지운다.
:::

:::hint
$(0, 1)$로 수렴하는 해에서 $\ln u$와 $\ln v$는 각각 어떻게 되는가? $\rho\ln u - \ln v$가 단조증가라면 그것이 가능한가?
:::

:::hint
$x^*$에서 $1 - x_1 - ax_2 = 0$이고 $1 - x_2 - bx_1 = 0$이다. 이것을 쓰면 $x^*$에서의 편도함수가 간단해진다.
:::

:::proof
**(공통)** 두 식은 [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 곱 꼴이고 한 개체당 성장률은 $g_1(x) = 1 - x_1 - ax_2$, $g_2(x) = \rho(1 - x_2 - bx_1)$이다. 이 항목의 (1)–(4)를 "곱 꼴의 (1)"처럼 가리킨다. $x \in D$이면 곱 꼴의 (1)에 의해 $u$와 $v$는 $I_x$에서 양수이고
$$
\begin{aligned}
&(\rho\ln u - \ln v)' \\
&\quad = \rho(1 - u - av) \\
&\qquad - \rho(1 - v - bu) \\
&\quad = \rho[(b - 1)u + (1 - a)v]
\end{aligned}
$$
이다. 이 식을 (가)라 하자.

**(1)** (i), (ii) 곱 꼴의 (4)에 의해, $x_2 = 0$인 평형점은 $x_1 = 0$이거나 $x_1 = 1$인 것이고 $x_1 = 0$인 평형점은 $x_2 = 0$이거나 $x_2 = 1$인 것이다. $x \in D$가 평형점인 것은 정확히
$$
x_1 + ax_2 = 1, \qquad bx_1 + x_2 = 1
$$
일 때이다. 이 두 식에서
$$
\begin{aligned}
(1 - ab)x_1 &= 1 - a, \\
(1 - ab)x_2 &= 1 - b, \\
(b - 1)x_1 + (1 - a)x_2 &= 0
\end{aligned}
$$
을 얻는다. $a$, $b$가 모두 $1$보다 작으면 $ab < 1$이고, 모두 $1$보다 크면 $1 < ab$이다. 두 경우에 $x^*$의 좌표는 양수이고, 앞의 두 식에 의해 평형점은 $x^*$뿐이다. 또 $(1 - a) + a(1 - b) = 1 - ab$이고 $b(1 - a) + (1 - b) = 1 - ab$이므로 $x^*$는 실제로 평형점이다. $a = b = 1$이면 두 식은 모두 $x_1 + x_2 = 1$이다. 나머지 경우에는 $b - 1$과 $1 - a$가 모두 $0$ 이상이거나 모두 $0$ 이하이고 적어도 하나가 $0$이 아니므로, $x \in D$에서 셋째 식의 왼쪽은 $0$이 아니다.

(iii) $g_1(0, 0) = 1$은 양수이므로 곱 꼴의 (3)의 (iii)에 의해 $(0, 0)$은 불안정이다. $g_2(1, 0) = \rho(1 - b)$이므로 $b < 1$이면 같은 이유로 $(1, 0)$은 불안정이고, $g_1(0, 1) = 1 - a$이므로 $a < 1$이면 $(0, 1)$은 불안정이다. $f$의 편도함수의 행렬은
$$
\begin{pmatrix}
1 - 2x_1 - ax_2 & -ax_1 \\
-\rho bx_2 & \rho(1 - 2x_2 - bx_1)
\end{pmatrix}
$$
이고, $(1, 0)$과 $(0, 1)$에서는 차례로
$$
\begin{aligned}
&\begin{pmatrix} -1 & -a \\ 0 & \rho(1 - b) \end{pmatrix}, \\
&\begin{pmatrix} 1 - a & 0 \\ -\rho b & -\rho \end{pmatrix}
\end{aligned}
$$
이다. $1 < b$이면 첫 행렬의 대각합은 음수이고 행렬식 $\rho(b - 1)$은 양수이다. $1 < a$이면 둘째 행렬의 대각합은 음수이고 행렬식 $\rho(a - 1)$은 양수이다. [[stability-of-planar-linear-systems|평면 선형 연립 방정식의 점근 안정 판정]]의 (1)과 [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 (1)에 의해 각각 점근 안정이다.

**(수렴하는 점의 후보)** $x \in D$라 하자. [[competitive-planar-system-converges|경쟁하는 두 종의 해의 수렴]]의 (3)에 의해 $\varphi_x(t)$는 어떤 평형점 $p \in Q$로 수렴한다. 곱 꼴의 (3)의 (ii)에 의해 $p \ne (0, 0)$이고, $b < 1$이면 $p \ne (1, 0)$, $a < 1$이면 $p \ne (0, 1)$이다. 또 $p_1 = 0$이면 $\ln u(t)$는 $t$가 커질 때 모든 실수보다 작아지고([[laws-of-logarithm|로그의 성질]]의 (5)), $p_2 = 1$이면 $\ln v(t)$는 $0$으로 수렴한다. 따라서 $p = (0, 1)$이면 $\rho\ln u - \ln v$는 아래로 유계가 아니고, 같은 까닭으로 $p = (1, 0)$이면 위로 유계가 아니다. 여기서 유계는 $0 \le t$에서의 값에 대한 말이다. 이것을 (나)라 하자.

**(2)** (가)의 오른쪽은 양수이므로 $0 \le t$에서 $\rho\ln u - \ln v$는 처음 값 이상이다. (나)에 의해 $p \ne (0, 1)$이다. (1)의 (ii)에 의해 $D$에는 평형점이 없으므로 $p = (1, 0)$이다.

**(3)** (가)의 오른쪽은 음수이므로 $0 \le t$에서 $\rho\ln u - \ln v$는 처음 값 이하이다. (나)에 의해 $p \ne (1, 0)$이고, $D$에는 평형점이 없으므로 $p = (0, 1)$이다.

**(4)** 위에서 $(0, 0)$, $(1, 0)$, $(0, 1)$이 모두 지워지므로 $p = x^*$이다. $x^*$에서는 $1 - x_1 - ax_2 = 0$이고 $1 - x_2 - bx_1 = 0$이므로 편도함수의 행렬은
$$
\begin{pmatrix}
-x^*_1 & -ax^*_1 \\
-\rho bx^*_2 & -\rho x^*_2
\end{pmatrix}
$$
이다. 대각합 $-(x^*_1 + \rho x^*_2)$는 음수이고 행렬식은 $\rho x^*_1x^*_2(1 - ab)$이다. $ab < 1$이므로 행렬식은 양수이고, (1)에서와 같이 $x^*$는 점근 안정이다.

**(5)** $(1, 0)$과 $(0, 1)$의 점근 안정은 (1)이다. $1 < ab$이므로 (4)의 행렬식은 음수이고, 평면 선형 연립 방정식의 점근 안정 판정의 (2)에 의해 그 행렬은 양수인 고윳값을 갖는다. [[instability-by-linearization|선형화에 의한 불안정 판정]]의 (1)에 의해 $x^*$는 불안정이다. 수렴하는 점 $p$는 $(0, 0)$이 아닌 $Q$의 평형점이므로 (1)의 (i), (ii)에 의해 셋 가운데 하나이다.

**(6)** (가)의 오른쪽이 $0$이므로 $\rho\ln u - \ln v$는 상수 $\rho\ln x_1 - \ln x_2 = -\ln k$이다. 곧 $v = k\,u^{\rho}$이다([[real-power|양수의 실수 거듭제곱]]의 (4)의 (i)). (나)에 의해 $p$는 $(0, 1)$도 $(1, 0)$도 아니고 $(0, 0)$도 아니므로 $D$의 평형점이고, (1)의 (ii)에 의해 $p_1 + p_2 = 1$이다. $0 < p_1$이고 $s^{\rho}$은 $0 < s$에서 연속이므로 $v = k\,u^{\rho}$에서 $p_2 = k\,p_1^{\rho}$이다. 따라서 $s = p_1$은 $s + ks^{\rho} = 1$을 만족하고 $p = (s, 1 - s)$이다. 양수의 실수 거듭제곱의 (6)의 (ii)에 의해 $s + ks^{\rho}$은 $0 < s$에서 순증가이므로 이런 $s$는 하나뿐이다.
:::

## 예시와 반례

:::example[함께 남는 두 종]
아래의 수는 모두 계산을 보이려고 만든 것입니다. $a = 1/2$, $b = 2/3$이면 $1 - ab = 2/3$이고
$$
x^* = \Bigl(\frac{1/2}{2/3},\ \frac{1/3}{2/3}\Bigr) = \Bigl(\frac{3}{4},\ \frac{1}{2}\Bigr)
$$
입니다. $D$의 어느 점에서 출발하든, $\rho$가 얼마이든 이 점으로 갑니다. 두 수의 합은 $5/4$로, 한 종만 있을 때의 $1$보다 큽니다. 각 종의 수는 혼자 있을 때보다 작습니다.
:::

:::example[처음 수가 정하는 승자]
$a = 2$, $b = 3$이면 $x^* = (1/5, 2/5)$입니다. $x = (9/10, 1/20)$에서는 $u'(0) = \frac{9}{10}\bigl(1 - \frac{9}{10} - \frac{1}{10}\bigr) = 0$이고 $v'(0) = \frac{\rho}{20}\bigl(1 - \frac{1}{20} - \frac{27}{10}\bigr)$은 음수입니다. 경쟁하는 두 종의 해의 수렴의 (2)의 (i)에 의해 $u$는 그 뒤로 늘기만 하므로 수렴하는 점의 첫 좌표는 $9/10$보다 크고, 세 후보 가운데 $(1, 0)$뿐입니다. $x = (1/20, 4/5)$에서는 $u'(0) = \frac{1}{20}\bigl(1 - \frac{1}{20} - \frac{8}{5}\bigr)$은 음수이고 $v'(0) = \frac{4\rho}{5}\bigl(1 - \frac{4}{5} - \frac{3}{20}\bigr)$은 양수이므로, 같은 까닭으로 $(0, 1)$로 갑니다. 같은 방정식인데 처음 수에 따라 남는 종이 다릅니다.
:::

:::example[세기가 모두 $1$일 때의 기억]
$a = b = 1$, $\rho = 2$이고 $x = (1, 2)$이면 $k = 2$이고 $s + 2s^2 = 1$의 양수인 해는 $s = 1/2$입니다. 해는 $(1/2, 1/2)$로 갑니다. $x = (1, 6)$이면 $s + 6s^2 = 1$에서 $s = 1/3$이므로 $(1/3, 2/3)$으로 갑니다. $\rho = 1$이면 $k = x_2/x_1$이고 $s = x_1/(x_1 + x_2)$이므로, 처음의 비율이 그대로 남습니다.
:::

:::counterexample[축에서 출발한 해]
(4)의 $D$를 $Q$로 바꿀 수 없습니다. $a < 1$, $b < 1$이어도 $x = (1/2, 0)$에서 출발한 해는 축 $x_2 = 0$에 머물므로 $x^*$로 가지 않습니다. 경쟁하는 두 종의 해의 수렴의 (3)에 의해 이 해도 평형점으로 수렴하고, 축 위의 평형점 $(0, 0)$과 $(1, 0)$ 가운데 첫째 종의 성장률이 양수인 $(0, 0)$은 아니므로 $(1, 0)$으로 갑니다.
:::

## 확인 질문

:::check[$b = 1$이고 $a < 1$이면 $(1, 0)$에서의 선형화만으로 해가 가는 곳을 알 수 있는가?]
알 수 없습니다. 이때 $(1, 0)$에서의 행렬은 고윳값 $0$을 가져서 선형화의 두 판정을 모두 쓸 수 없습니다. (2)의 증명은 선형화를 쓰지 않고 $\rho\ln u - \ln v$가 줄지 않는다는 것으로 $(0, 1)$을 지우므로, 이 경우에도 모든 $x \in D$에서 해가 $(1, 0)$으로 간다는 결론을 얻습니다.
:::

:::check[$\rho$가 결말에 영향을 주지 않는 경우는 어느 것인가?]
(2), (3), (4)에서는 $D$의 모든 해가 가는 점이 $a$와 $b$만으로 정해집니다. (6)에서는 $k$와 $s$의 식에 $\rho$가 들어 있습니다. 예를 들어 $x = (1, 2)$에서 출발하면 $\rho = 1$일 때는 $(1/3, 2/3)$으로, $\rho = 2$일 때는 $(1/2, 1/2)$로 갑니다. (5)에서는 어느 점으로 가는지를 이 정리가 말해 주지 않습니다.
:::
