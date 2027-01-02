---
title: 방법이 안 되는 예
title_en: Where Methods for First-Order Equations Fail
aliases: [1계 방정식 풀이법의 한계, 보존법칙에서 방법이 통하지 않는 예, 해밀턴–야코비 방정식의 반례 모음, failure of methods for first-order equations]
kind: proposition
field: partial-differential-equations
msc: ["35F25", "35L65", "35L67", "35D40"]
level: grad
summary: 해를 더하기, 특성곡선을 끝까지 따라가기, 랙스–올레이닉 공식과 호프–랙스 공식을 볼록이 아닌 함수에 쓰기, 콜–호프 변환을 다른 유량에 쓰기, 도약의 빠르기만 확인하기가 저마다 어디서 틀린 답을 주는지를 여섯 가지 예로 증명한다. 예마다 깨진 가정과 대신 쓸 방법을 적는다.
requires: [integrable-functions-continuous-in-time, entropy-solution, weak-solution-of-a-conservation-law, conservation-law, open-set-in-metric-space, viscosity-solution, k-times-continuously-differentiable, rankine-hugoniot-condition, entropy-condition-for-shocks, riemann-problem-with-general-flux, comparison-principle-for-viscosity-solutions, equal-area-rule, front-tracking, viscous-shock-profile, lax-oleinik-formula]
sources:
  - ref: bec-khanin-burgers-turbulence
    loc: "3.1.2절 The velocity Lagrangian manifold (p.8–9)"
    checked: original
    note: "특성곡선이 접힌 뒤에 여러 값을 갖는 형식적인 해가 생기고 그 가운데에서 가지를 골라야 한다는 것과, 접힌 데가 하나이면 넓이가 같은 자리에서 자른다는 것을 말한다. (2)는 자를 자리를 마음대로 고른 함수들을 견준 것이고 진술과 증명은 이 사이트에서 썼다."
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Nonconvex_scalar.ipynb 칸 1–2, 17, Burgers.ipynb 칸 10–12, 22"
    checked: original
    note: "볼록이 아닌 유량에서는 충격파와 희박파가 섞인 해가 나온다는 것과 그 해를 주는 오셔의 식이다. (3)의 참인 해는 이 식으로 구한 것이고, 랙스–올레이닉 꼴의 식과 견주는 부분은 이 사이트에서 썼다. 칸 17은 희박파에 붙은 충격파의 빠르기가 그 끝의 특성속도와 같다는 설명이고, (3)의 참인 해도 그런 꼴이다. Burgers 칸 10–12는 여러 값이 된 그래프에서 도약의 자리를 옮겨 보며 없어지는 넓이와 더해지는 넓이가 같아야 한다고 설명하고, (2)와 같은 생각이다. 칸 22는 왼쪽 값이 더 작은 도약을 충격파로 그대로 옮긴 함수도 약한 해라는 것을 보이고, 두 값이 0 과 1 이면 (6)의 v_0 이다."
  - ref: dionne-partial-differential-equations
    loc: "shock_waves.tex, Rankine-Hugoniot Formula 절의 첫 예 (413–495행), Existence, Uniqueness and Asymptotic Behaviour of Solutions 절의 첫 예 (548–607행), Shock Waves 소절 (716–724행)"
    checked: original
    note: "413–495행은 (2)와 같은 초깃값에서 시각 1 전의 해를 특성곡선으로, 그 뒤의 충격파의 자리를 랭킨–위고니오 식으로 구한다. 얻은 해는 (2)의 u_θ 에서 θ 가 1/2 인 것이다. 548–607행은 (6)과 같은 초깃값에서 0 과 1 사이를 희박파와 충격파로 이은 해의 족 u_r(0 ≤ r ≤ 1)을 보인다. (6)의 v_m 은 희박파 대신 충격파 둘로 이은 것이고, v_0 과 v_1 이 출처의 u_0(값이 반직선 x = t/2 에서 0 에서 1 로 뛰는 함수)이다. 716–724행은 도약이 있는 u_r 가 모두 랙스 조건을 어긴다고 적는다. (2)에서 다른 θ 를 견준 부분과 (6)의 증명은 이 사이트에서 썼다."
proof: full
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$E_T$, $G_T$와 거의 같다는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이고, 엔트로피 해는 [[entropy-solution|엔트로피 짝과 엔트로피 해]], 약한 해는 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]의 것이다. 버거스 방정식은 유량함수가 $\frac12s^2$인 [[conservation-law|보존법칙]]이다. 항마다 괄호 안에 통하지 않는 방법을 적는다.

1. (**해를 더하기**) $G \subseteq \mathbb{R}^2$가 [[open-set-in-metric-space|열린집합]]이고 $u$, $v$가 $G$에서 버거스 방정식의 고전적 해라 하자. $u + v$가 고전적 해인 것은 정확히 $G$의 모든 점에서 $\partial_1(uv) = 0$일 때이다. 특히 $G_\infty$에서 $u(x, t) = \frac{x}{1 + t}$와 상수 $v = 1$은 고전적 해이지만 $u + v$는 어느 점에서도 방정식을 만족하지 않는다.
2. (**특성곡선이 접힌 뒤에 가지를 마음대로 고르기**) $f$가 $x \le 0$에서 $1$, $0 < x < 1$에서 $1 - x$, $x \ge 1$에서 $0$이라 하자. $0 \le \theta \le 1$마다 $u_\theta : E_\infty \to \mathbb{R}$를 다음과 같이 정한다. $0 \le t < 1$이면
   $$
   u_\theta(x, t) = \begin{cases} 1 & (x \le t) \\ \dfrac{1 - x}{1 - t} & (t < x < 1) \\ 0 & (x \ge 1) \end{cases}
   $$
   이고, $t \ge 1$이면 $x < 1 + \theta(t - 1)$에서 $1$, 나머지에서 $0$이다.
   - (i) $E_\infty$의 모든 점 $(x, t)$에서, $y + tf(y) = x$이고 $u_\theta(x, t) = f(y)$인 실수 $y$가 있다. 곧 값은 모두 버거스 방정식의 특성직선이 실어 온 것이다.
   - (ii) $u_\theta$가 버거스 방정식의 약한 해인 것은 정확히 $\theta = \frac12$일 때이고, $u_{1/2}$은 엔트로피 해이다. $t \ge 1$이면
     $$
     \begin{aligned}
     &\int_{\mathbb{R}} \bigl(u_\theta(x, t) - u_{1/2}(x, t)\bigr)\,dx \\
     &\quad = \bigl(\theta - \tfrac12\bigr)(t - 1)
     \end{aligned}
     $$
     이다.
3. (**랙스–올레이닉 꼴의 식을 볼록이 아닌 유량에 쓰기**) $F(s) = s^3$이고 $f$가 $x < 0$에서 $1$, $x \ge 0$에서 $-1$이라 하자. $h(y) = \int_0^y f$이고 $\mathsf{L}(k) = \max_{|p| \le 1} (pk - p^3)$으로 둔다. $t > 0$에서
   $$
   \begin{aligned}
   &\min_{y \in \mathbb{R}} \Bigl\{t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) + h(y)\Bigr\} \\
   &\quad = -|x - t|
   \end{aligned}
   $$
   이다. 이것을 $x$로 미분해 얻는 함수, 곧 $x < t$에서 $1$, $x \ge t$에서 $-1$인 $\tilde u : E_\infty \to \mathbb{R}$는 초깃값이 $f$인 $F$의 약한 해이지만 엔트로피 해가 아니다. $u$가 초깃값이 $f$인 $E_\infty$ 위의 $F$의 엔트로피 해이면 모든 $t \ge 0$에서
   $$
   \int_{\mathbb{R}} |\tilde u(x, t) - u(x, t)|\,dx = \frac{4t}{3\sqrt3}
   $$
   이다.
4. (**호프–랙스 꼴의 식을 볼록이 아닌 해밀토니안에 쓰기**) $H(p) = (p^2 - 1)^2$이고 초깃값이 $0$인 $\partial_tw + H(\partial_1w) = 0$을 생각한다. $\mathsf{L}(k) = \max_{p \in \mathbb{R}} (pk - H(p))$는 모든 실수 $k$에서 정해지고, 모든 $x$와 $t > 0$에서
   $$
   \min_{y \in \mathbb{R}} t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) = 0
   $$
   이다. 그러나 영함수는 $G_\infty$의 어느 점에서도 방정식을 만족하지 않는다. $(x, t)$에서의 값이 $-t$인 함수는 초깃값이 $0$인 $E_\infty$ 위의 [[viscosity-solution|점성해]]이고, 초깃값이 $0$인 $E_\infty$ 위의 점성해 가운데 모든 $T' > 0$에 대하여 $\mathbb{R} \times [0, T']$에서 유계인 것은 이것뿐이다.
5. (**콜–호프 변환을 다른 유량에 쓰기**) $\nu > 0$이고 $F : \mathbb{R} \to \mathbb{R}$는 함수이며, $\Psi : (0, \infty) \to \mathbb{R}$는 [[k-times-continuously-differentiable|두 번 연속미분가능]]하고 상수함수가 아니라고 하자. 모든 열린집합 $O \subseteq \mathbb{R}^2$와, $O$에서 두 번 연속미분가능하고 양수 값을 가지며 $\partial_2\varphi = \nu\,\partial_1\partial_1\varphi$인 모든 $\varphi$에 대하여 $\psi = \Psi(\varphi)$가 $O$에서
   $$
   \partial_2\psi + F(\partial_1\psi) = \nu\,\partial_1\partial_1\psi
   $$
   를 만족하면, 실수 $A$가 있어 모든 $s$에서 $F(s) = As^2$이다.
6. (**도약의 빠르기만 확인하기**) $f$가 $x < 0$에서 $0$, $x \ge 0$에서 $1$이라 하자. $0 \le m \le 1$마다 $x < \frac m2t$에서 $0$, $\frac m2t \le x < \frac{1 + m}{2}t$에서 $m$, $x \ge \frac{1 + m}{2}t$에서 $1$인 함수 $v_m : E_\infty \to \mathbb{R}$는 초깃값이 $f$인 버거스 방정식의 약한 해이고, 그 가운데 엔트로피 해는 하나도 없다.
:::

:::english
The sets $E_T$, $G_T$ and almost equality are those of the entry on bounded functions continuous in time; entropy solutions and weak solutions are those of their entries. Burgers' equation is the conservation law with flux $\frac12s^2$. In each item the method that fails is named in parentheses.

1. (Adding solutions) Let $G \subseteq \mathbb{R}^2$ be open and let $u$, $v$ be classical solutions of Burgers' equation on $G$. Then $u + v$ is a classical solution if and only if $\partial_1(uv) = 0$ everywhere on $G$. In particular $u(x, t) = \frac{x}{1 + t}$ and the constant $v = 1$ are classical solutions on $G_\infty$, but $u + v$ satisfies the equation at no point.
2. (Choosing a branch at will after the characteristics fold) Let $f$ be $1$ for $x \le 0$, $1 - x$ for $0 < x < 1$ and $0$ for $x \ge 1$. For $0 \le \theta \le 1$ define $u_\theta : E_\infty \to \mathbb{R}$ as follows. For $0 \le t < 1$ it is $1$ for $x \le t$, $\frac{1 - x}{1 - t}$ for $t < x < 1$ and $0$ for $x \ge 1$; for $t \ge 1$ it is $1$ for $x < 1 + \theta(t - 1)$ and $0$ elsewhere.
   - (i) At every point $(x, t)$ of $E_\infty$ there is a real $y$ with $y + tf(y) = x$ and $u_\theta(x, t) = f(y)$: every value is carried by a characteristic line of Burgers' equation.
   - (ii) $u_\theta$ is a weak solution of Burgers' equation if and only if $\theta = \frac12$, and $u_{1/2}$ is an entropy solution. For $t \ge 1$, $\int_{\mathbb{R}} (u_\theta(x, t) - u_{1/2}(x, t))\,dx = (\theta - \frac12)(t - 1)$.
3. (Using the Lax–Oleinik expression for a nonconvex flux) Let $F(s) = s^3$ and let $f$ be $1$ for $x < 0$ and $-1$ for $x \ge 0$. Put $h(y) = \int_0^y f$ and $\mathsf{L}(k) = \max_{|p| \le 1} (pk - p^3)$. For $t > 0$,
   $$
   \begin{aligned}
   &\min_{y \in \mathbb{R}} \Bigl\{t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) + h(y)\Bigr\} \\
   &\quad = -|x - t|.
   \end{aligned}
   $$
   The function obtained by differentiating this in $x$, namely $\tilde u : E_\infty \to \mathbb{R}$ equal to $1$ for $x < t$ and $-1$ for $x \ge t$, is a weak solution for $F$ with initial value $f$ but not an entropy solution. If $u$ is an entropy solution for $F$ on $E_\infty$ with initial value $f$, then $\int_{\mathbb{R}} |\tilde u(x, t) - u(x, t)|\,dx = \frac{4t}{3\sqrt3}$ for all $t \ge 0$.
4. (Using the Hopf–Lax expression for a nonconvex Hamiltonian) Let $H(p) = (p^2 - 1)^2$ and consider $\partial_tw + H(\partial_1w) = 0$ with initial value $0$. The number $\mathsf{L}(k) = \max_{p \in \mathbb{R}} (pk - H(p))$ is defined for every real $k$, and $\min_{y \in \mathbb{R}} t\,\mathsf{L}(\frac{x - y}{t}) = 0$ for all $x$ and $t > 0$. But the zero function satisfies the equation at no point of $G_\infty$. The function with value $-t$ at $(x, t)$ is a viscosity solution on $E_\infty$ with initial value $0$, and it is the only viscosity solution on $E_\infty$ with initial value $0$ that is bounded on $\mathbb{R} \times [0, T']$ for every $T' > 0$.
5. (Using the Cole–Hopf transformation for another flux) Let $\nu > 0$, let $F : \mathbb{R} \to \mathbb{R}$ be a function, and let $\Psi : (0, \infty) \to \mathbb{R}$ be twice continuously differentiable and not constant. Suppose that for every open $O \subseteq \mathbb{R}^2$ and every positive, twice continuously differentiable $\varphi$ on $O$ with $\partial_2\varphi = \nu\,\partial_1\partial_1\varphi$, the function $\psi = \Psi(\varphi)$ satisfies $\partial_2\psi + F(\partial_1\psi) = \nu\,\partial_1\partial_1\psi$ on $O$. Then there is a real $A$ with $F(s) = As^2$ for all $s$.
6. (Checking only the speed of the jumps) Let $f$ be $0$ for $x < 0$ and $1$ for $x \ge 0$. For $0 \le m \le 1$ the function $v_m : E_\infty \to \mathbb{R}$ equal to $0$ for $x < \frac m2t$, to $m$ for $\frac m2t \le x < \frac{1 + m}{2}t$ and to $1$ for $x \ge \frac{1 + m}{2}t$ is a weak solution of Burgers' equation with initial value $f$, and none of them is an entropy solution.
:::

## 직관

여섯 예는 겉으로 다르지만 같은 모양을 하고 있습니다. 계산은 끝까지 아무 탈 없이 되고, 나온 함수도 그럴듯합니다. 어디에도 경고가 없습니다. 그래서 방법을 쓰기 전에 가정을 보고, 쓴 뒤에 답을 확인해야 합니다.

(2)와 (6)은 정보가 모자라는 경우입니다. 특성직선은 값을 실어 나르지만 여러 값 가운데 어느 것을 쓸지는 말해 주지 않습니다. 그것을 정하는 것은 보존입니다. 도약을 한쪽으로 치우쳐 놓으면 (2)의 식만큼 양이 늘거나 줄어듭니다. 그런데 보존만으로도 모자랍니다. (6)의 함수들은 모두 양을 보존하지만 없던 계단을 만들어 냅니다. 이것을 막는 것이 엔트로피 조건입니다.

(3)과 (4)는 볼록이 아닌 함수를 볼록한 것처럼 다룬 경우입니다. 켤레함수는 $H$의 그래프에서 아래쪽 볼록 껍질만 기억합니다. $H(p) = (p^2 - 1)^2$의 가운데 봉우리 $H(0) = 1$은 지워지고, 식은 $H$의 볼록 껍질, 곧 $|p| \le 1$에서 $0$인 함수의 해를 줍니다. 그래서 답이 $-t$가 아니라 $0$입니다. (3)에서도 $s^3$의 그래프 가운데 충격파가 가로지르면 안 되는 부분이 지워집니다.

(5)는 콜–호프 변환이 얼마나 운이 좋은 것인지 보여 줍니다. 열방정식의 해를 한 변수 함수에 넣으면 기울기의 제곱이 꼭 하나 남습니다. 그것과 상쇄될 수 있는 유량은 이차식뿐입니다.

## 증명

:::idea
(1)과 (5)는 식에 넣어 계산합니다. (2), (3), (6)은 직선 몇 개로 나뉜 조각마다 매끄러운 함수이므로 도약의 빠르기와 올레이닉 조건을 따로 봅니다. (3)과 (4)의 식은 켤레함수를 정확히 구하지 않고, $p$에 알맞은 값을 넣은 아래 어림과 그것을 이루는 $y$로 정합니다.
:::

:::hint
(3)에서 $p = 1$과 $p = -1$을 넣으면 $\mathsf{L}(k) \ge |k - 1|$입니다. 언제 등호인지 $p^3$의 도함수로 찾아보십시오.
:::

:::hint
(5)에서 $\varphi(x, t) = r + sx$는 $\nu$가 무엇이든 열방정식의 해입니다. 이것만 넣어도 됩니다.
:::

:::proof
도약이 있는 함수에는 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]과 [[entropy-condition-for-shocks|충격파의 엔트로피 조건]]을 쓴다. 아래에 나오는 함수는 모두 유한 개의 선분이나 반직선 밖에서 연속이고 $t > 0$에서 연속미분가능하며, 만나는 점과 끝점을 뺀 점에서는 양쪽에서 선까지 연속으로 늘어난다. 따라서 랭킨–위고니오 조건의 (1)의 (ii)에 의해 조각마다 매끄럽다.

**(1)의 증명.** $\frac12(u + v)^2 = \frac12u^2 + \frac12v^2 + uv$이므로
$$
\begin{aligned}
&\partial_2(u + v) + \partial_1\bigl(\tfrac12(u + v)^2\bigr) \\
&\quad = \partial_1(uv)
\end{aligned}
$$
이다. $u$, $v$가 연속미분가능하므로 $u + v$와 그 제곱도 그렇고, 첫 주장을 얻는다. $u = \frac{x}{1 + t}$이면 $\partial_2u + u\,\partial_1u = -\frac{x}{(1 + t)^2} + \frac{x}{(1 + t)^2} = 0$이고 $\partial_1(u \cdot 1) = \frac{1}{1 + t} \ne 0$이다.

**(2)의 증명.** (i) 버거스 방정식에서 $(y, 0)$에서 나온 특성직선의 시각 $t$에서의 자리는 $y + tf(y)$이다. $t < 1$이라 하자. $x \le t$이면 $y = x - t \le 0$이고 $f(y) = 1$이다. $t < x < 1$이면 $y = \frac{x - t}{1 - t} \in (0, 1)$이고 $f(y) = 1 - y = \frac{1 - x}{1 - t}$이며 $y + t(1 - y) = x$이다. $x \ge 1$이면 $y = x$이고 $f(y) = 0$이다. $t \ge 1$이라 하자. $x < 1 + \theta(t - 1)$이면 $x < t$이므로 $y = x - t < 0$이고 $f(y) = 1$이다. 아니면 $x \ge 1$이므로 $y = x$이고 $f(y) = 0$이다.

(ii) 선은 $x = t$와 $x = 1$($0 \le t \le 1$), $x = 1 + \theta(t - 1)$($t \ge 1$)이고 $(1, 1)$에서만 만난다. 앞의 두 선에서는 양쪽 값이 차례로 $1$, $0$으로 같다. $t < x < 1$에서
$$
\begin{aligned}
&\partial_2\frac{1 - x}{1 - t} + \frac{1 - x}{1 - t}\,\partial_1\frac{1 - x}{1 - t} \\
&\quad = \frac{1 - x}{(1 - t)^2} - \frac{1 - x}{(1 - t)^2} = 0
\end{aligned}
$$
이고 나머지에서는 상수이다. 셋째 선에서는 왼쪽 값이 $1$, 오른쪽 값이 $0$이고 현의 기울기는 $\frac12$, 선의 빠르기는 $\theta$이다. 랭킨–위고니오 조건의 (2)에 의해 $u_\theta$가 약한 해인 것은 정확히 $\theta = \frac12$일 때이다. $1 > 0$이므로 충격파의 엔트로피 조건의 (4)와 (1)에 의해 $u_{1/2}$은 엔트로피 해이다. 적분은 두 도약의 자리의 차 $(\theta - \frac12)(t - 1)$이다.

**(3)의 증명.** $h(y) = -|y|$이다. $p = 1$과 $p = -1$을 넣으면 $\mathsf{L}(k) \ge \max(k - 1, 1 - k) = |k - 1|$이다. $pk - p^3$의 $p$에 대한 도함수는 $k - 3p^2$이다. $k \ge 3$이면 $[-1, 1]$에서 $0$ 이상이므로 최댓값은 $p = 1$에서 $k - 1$이고, $k \le 0$이면 $0$ 이하이므로 최댓값은 $p = -1$에서 $1 - k$이다. 두 경우에 등호이다. 그러므로 모든 $y$에서
$$
\begin{aligned}
&t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) - |y| \\
&\quad \ge |x - t - y| - |y| \ge -|x - t|
\end{aligned}
$$
이다. $x \ge t$이면 $y = x$에서 $k = 0$이고 값은 $t - x$이다. $x < t$이면 $y = x - 3t < 0$에서 $k = 3$이고 값은 $2t + x - 3t = x - t$이다. 어느 쪽이든 $-|x - t|$이므로 최솟값은 이것이다.

$\tilde u$의 도약은 직선 $x = t$에 있고 현의 기울기는 $\frac{1 - (-1)}{1 - (-1)} = 1$이므로 $\tilde u$는 약한 해이다. 현은 $L(k) = k$이고 $k = -\frac12$에서 $F(k) = -\frac18 > -\frac12 = L(k)$이다. 왼쪽 값이 더 크므로 올레이닉 조건이 깨지고 $\tilde u$는 엔트로피 해가 아니다.

$t = 0$이면 두 함수가 같다. $t > 0$이면 [[riemann-problem-with-general-flux|볼록이 아닌 유량의 리만 문제]]의 (2)와 (5)에 의해 $u(\cdot, t)$는 $x$에서의 값이 $\Upsilon(x/t)$인 함수와 거의 같다. $\xi = x/t$로 두면 $\Upsilon$과 $\tilde u$는 $\frac34 \le \xi < 3$에서만 다르고, 적분은 $t$에
$$
\begin{aligned}
&\int_{3/4}^{1} \Bigl(1 + \sqrt{\tfrac{\xi}{3}}\Bigr)d\xi + \int_{1}^{3} \Bigl(1 - \sqrt{\tfrac{\xi}{3}}\Bigr)d\xi \\
&= \frac94 + \frac{2}{3\sqrt3}\Bigl(2 - \frac{3\sqrt3}{8} - 3\sqrt3\Bigr) \\
&= \frac{4}{3\sqrt3}
\end{aligned}
$$
를 곱한 것이다.

**(4)의 증명.** $|p| \to \infty$일 때 $pk - H(p) \to -\infty$이므로 연속함수 $pk - H(p)$는 최댓값을 갖는다. $p = 1$과 $p = -1$을 넣으면 $H(\pm1) = 0$이므로 $\mathsf{L}(k) \ge |k| \ge 0$이고, $H \ge 0$이므로 $\mathsf{L}(0) = 0$이다. 따라서 최솟값은 $y = x$에서 $0$이다. 영함수를 방정식에 넣으면 $0 + H(0) = 1$이다.

$w(x, t) = -t$는 연속미분가능하고 $\partial_tw + H(\partial_1w) = -1 + H(0) = 0$이므로 점성해의 (2)에 의해 점성해이다. $v$가 초깃값이 $0$이고 모든 $\mathbb{R} \times [0, T']$에서 유계인 점성해라 하자. $H$는 $p$에만 기대는 연속함수이고, $w$는 $x$에 따르지 않으며, $|v - w|$는 $\mathbb{R} \times [0, T']$에서 유계이다. [[comparison-principle-for-viscosity-solutions|점성해의 비교 원리]]의 (3)에 의해 $v = w$이다.

**(5)의 증명.** $\Psi$가 구간에서 상수가 아니므로 $\Psi'(r) \ne 0$인 $r > 0$이 있다. 실수 $s$를 정하고 $O = \{(x, t) : r + sx > 0\}$, $\varphi(x, t) = r + sx$로 둔다. $\varphi$는 가정의 조건을 만족하고, $\psi = \Psi(\varphi)$의 편도함수는 $x = 0$에서 $\partial_2\psi = 0$, $\partial_1\psi = s\Psi'(r)$, $\partial_1\partial_1\psi = s^2\Psi''(r)$이다. 그러므로 모든 $s$에서 $F(s\Psi'(r)) = \nu s^2\Psi''(r)$이다. $s$를 $s/\Psi'(r)$로 바꾸면 $A = \nu\Psi''(r)/\Psi'(r)^2$으로 $F(s) = As^2$이다.

**(6)의 증명.** 두 직선은 $(0, 0)$에서만 만난다. 첫 직선의 양쪽 값은 $0$과 $m$이고 현의 기울기는 $\frac m2$, 둘째 직선의 양쪽 값은 $m$과 $1$이고 현의 기울기는 $\frac{m + 1}{2}$이다. 어느 것이든 직선의 빠르기와 같고, $m = 0$이나 $m = 1$이어서 도약이 $0$인 직선에서는 조건이 저절로 성립한다. 따라서 $v_m$은 약한 해이다. $0 < m$이거나 $m < 1$이므로 적어도 한 직선에서 왼쪽 값이 오른쪽 값보다 작고, $\frac12s^2$은 순볼록이므로 그 직선에서 올레이닉 조건이 깨진다. 충격파의 엔트로피 조건의 (1)에 의해 $v_m$은 엔트로피 해가 아니다.
:::

## 예시와 반례

:::example[증상에서 깨진 가정을 찾기]
답이 이상할 때 먼저 볼 것을 모았습니다.

| 보이는 증상 | 깨진 것 | 대신 할 일 |
|---|---|---|
| 전체 양이 시각에 따라 변한다 | 도약의 자리를 잘못 골랐다((2)) | [[equal-area-rule\|등면적 법칙]]이나 도약의 빠르기로 자리를 다시 정한다 |
| 볼록 유량인데 해가 위로 뛴다 | 엔트로피 조건((6)) | 그 도약을 희박파로 바꾼다 |
| 공식의 해가 오셔의 공식과 다르다 | 유량의 볼록성((3)) | [[front-tracking\|파면 추적]]이나 볼록 껍질 |
| 공식의 함수가 매끄러운데 방정식이 안 맞는다 | 해밀토니안의 볼록성((4)) | 후보를 점성해의 정의로 확인하고 비교 원리를 쓴다 |
| 변환한 뒤에도 비선형 항이 남는다 | 유량이 이차식이 아니다((5)) | [[viscous-shock-profile\|점성 충격파]]로 모양을 보거나 수치로 푼다 |
:::

:::example[도약을 어디에 놓느냐에 따라 달라지는 양]
(2)에서 $t = 3$일 때 $1 \le x < 3$인 점에는 특성직선이 셋 지나갑니다. $x = 2$라면 $y = -1$, $\frac12$, $2$에서 나온 직선이고 실어 온 값은 $1$, $\frac12$, $0$입니다. 도약을 접힌 곳의 오른쪽 끝 $x = 3$에 놓으면($\theta = 1$) 참인 해보다 양이 $1$ 많고, 왼쪽 끝 $x = 1$에 놓으면($\theta = 0$) $1$ 적습니다. 가운데인 $x = 2$에서만 양이 맞습니다.

여기서 꼭 가운데인 것은 접힌 부분이 직선이기 때문입니다. 다른 모양의 초깃값에서는 [[equal-area-rule|등면적 법칙]]의 세 식을 풀어야 합니다.
:::

:::counterexample[양이 맞으면 옳은 해라는 생각]
(3)의 $\tilde u$는 약한 해이므로 양이 정확히 보존됩니다. 시각 $1$에 구간 $[-4, 4]$에서 적분하면 $5 - 3 = 2$이고, 오셔의 공식으로 구한 참인 해의 적분도
$$
\begin{aligned}
&\frac{19}{4} - \int_{3/4}^{3} \sqrt{\tfrac{\xi}{3}}\,d\xi - 1 \\
&\quad = \frac{19}{4} - \frac74 - 1 = 2
\end{aligned}
$$
로 같습니다. 그런데도 두 함수의 차의 적분은 $\frac{4}{3\sqrt3} \approx 0.77$입니다. 전체 양은 틀린 답을 골라낼 수는 있어도 옳은 답을 보증하지 못합니다.
:::

## 확인 질문

:::check[(3)에서 초깃값을 $x < 0$에서 $2$, $x \ge 0$에서 $1$로 바꾸면 랙스–올레이닉 공식을 써도 되는가?]
됩니다. 초깃값이 $[1, 2]$에 들고 이 구간에서 $F''(s) = 6s \ge 6$이므로, [[lax-oleinik-formula|랙스–올레이닉 공식]]의 (7)에 의해 이 구간 밖의 유량을 볼록하게 바꾸어도 해가 같습니다. 답은 빠르기 $\frac{8 - 1}{2 - 1} = 7$인 충격파입니다. 볼록한지는 실수 전체가 아니라 초깃값의 범위에서 보면 됩니다.
:::

:::check[(4)에서 초깃값을 $g(x) = x$로 바꾸면 호프–랙스 꼴의 식은 옳은 답을 주는가?]
줍니다. 매끄러운 해는 $w(x, t) = x - tH(1) = x$입니다. 식의 값은 $y = x$에서 $t\,\mathsf{L}(0) + x = x$이고, $\mathsf{L}(k) \ge k$이므로 모든 $y$에서 $t\,\mathsf{L}(\frac{x - y}{t}) + y \ge x$입니다. 기울기 $1$에서는 $H$가 그 볼록 껍질과 같은 값 $0$을 가지기 때문에 탈이 드러나지 않습니다. 한 예에서 맞았다고 가정이 필요 없어지는 것은 아닙니다.
:::
