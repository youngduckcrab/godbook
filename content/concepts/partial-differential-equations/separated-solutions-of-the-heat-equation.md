---
title: 열방정식의 변수분리해
title_en: Separated Solutions of the Heat Equation
aliases: [변수분리, 열방정식의 변수 분리, separation of variables, separated solution, product solution]
kind: proposition
field: partial-differential-equations
msc: ["35K05", "35A25", "34B05"]
level: undergrad
summary: "X(x)Θ(t) 꼴인 열방정식의 해를 모두 구한다. 이런 해는 실수 λ 가 있어 X″ = −λX, Θ′ = −λΘ 인 것이다. 구간의 끝값이 0 이라는 조건을 더하면 exp(−n²t) sin nx 의 상수배, 끝에서 기울기가 0 이라는 조건을 더하면 exp(−n²t) cos nx 의 상수배, 2π-주기라는 조건을 더하면 같은 n 의 두 함수의 일차결합만 남는다."
requires: [partial-differential-equation, interval, higher-derivative, exponential-function, cosine-and-sine, definition-of-pi, derivative, partial-derivative, second-partial-derivatives, first-order-linear-equation, general-solution-of-constant-coefficient-equation, periodicity-of-trigonometric-functions, linear-independence, linear-change-of-variables-in-pde]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "4.6절 PDEs, separation of variables, and the heat equation, 4.6.2 소절 Separation of variables (p.233–235), 4.6.3 소절 Insulated ends (p.238–239)"
    checked: original
    note: "길이 L 과 계수 k 에서 X(x)T(t) 를 넣고 변수를 나누어 X″ + λX = 0, T′ + λkT = 0 을 얻으며, 끝값이 0 이면 n ≥ 1 의 사인, 끝에서 u_x = 0 이면 n ≥ 0 의 코사인을 고른다. 이 항목의 (1)–(3)이 같은 계산이다. 출처는 T(t)와 X(x)로 나눈 등식에서 상수 −λ 를 얻고, 이 항목은 0 이 되는 점이 있어도 되게 X 와 Θ 가 0 이 아닌 점을 하나씩 잡아 λ 를 정한다. 고윳값과 고유함수는 출처의 앞 절에서 구한 것을 쓴다. p.235 의 building-block solutions 는 확인 질문 '계수가 k 인 방정식과 길이가 ℓ 인 구간에서는 어떤 함수가 되는가?'의 함수이다. p.239 는 n = 0 일 때 T₀ 이 상수여서 u₀ = 1 을 얻는다. 확인 질문 '끝값이 0 인 해에는 n = 0 이 없고 기울기가 0 인 해에는 있는 까닭은 무엇인가?'의 상수함수가 이것이다."
  - ref: trench-differential-equations-bvp
    loc: "12.1절 The Heat Equation, book/chapters/12/12.1.tex:52–109, 496 (Exercise 12.1.1)"
    checked: original
    note: "길이 L, 계수 a² 에서 v = X(x)T(t) 를 넣어 X″ + λX = 0, T′ = −a²λT 를 얻고 λ 를 separation constant 라 부른다. 끝값 0 의 경계값 문제의 고윳값 n²π²/L² 은 앞 장의 정리에서 가져온다. 노이만 조건에 대한 같은 계산은 연습문제 12.1.1 로 남긴다. 106–109행의 v_n 은 확인 질문 '계수가 k 인 방정식과 길이가 ℓ 인 구간에서는 어떤 함수가 되는가?'의 함수에서 k = a², ℓ = L 인 것이다."
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Separation of Variables 절, Cartesian Coordinates 소절, heat.tex:1080–1186, heat.tex:1509–1524 (Remark)"
    checked: original
    note: "계수 4, 구간 0 < x < π, 끝값 0 에서 같은 계산을 하고, 특성방정식의 근으로 k > 0, k = 0, k < 0 을 나누어 앞의 두 경우에는 0 인 해만 있음을 보인다. 이 항목의 (2)의 증명도 같은 세 경우로 나눈다. 출처의 k 는 이 항목의 −λ 이다. 뒤의 Remark 는 이런 해들이 e^{−c²k²t}(A cos kx + B sin kx) 꼴이라고 적는다. 이 꼴은 (4)의 꼴이기도 하다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$의 점을 $(x, t)$로 쓴다. 열방정식 $\partial_2 u = \partial_1\partial_1 u$의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (5)의 (i)의 것이다. 구간은 [[interval]], $k$번 미분가능과 $X''$은 [[higher-derivative|고계 도함수]], 지수함수 $\exp$는 [[exponential-function]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이다.

**변수분리해.** $J$가 구간이고 $u : J \times (0, \infty) \to \mathbb{R}$가 함수라 하자. 함수 $X : J \to \mathbb{R}$와 $\Theta : (0, \infty) \to \mathbb{R}$가 있어 모든 $x \in J$, $t > 0$에서
$$
u(x, t) = X(x)\,\Theta(t)
$$
일 때 $u$가 **변수분리된 꼴**이라 한다. $J$가 열린구간이고 $u$가 영함수가 아니며 변수분리된 꼴이고 $J \times (0, \infty)$에서 열방정식의 해이면, $u$를 열방정식의 **변수분리해**(separated solution)라 한다. $X$와 $\Theta$에는 미분가능을 미리 가정하지 않는다.

1. (변수를 나누기) $J$가 열린구간이고 $u : J \times (0, \infty) \to \mathbb{R}$가 영함수가 아닌 함수라 하자. $u$가 변수분리해인 것은 정확히, 실수 $\lambda$와 영함수가 아닌 $2$번 미분가능한 함수 $Y : J \to \mathbb{R}$가 있어 $J$에서 $Y'' = -\lambda Y$이고 모든 $x \in J$, $t > 0$에서
   $$
   u(x, t) = \exp(-\lambda t)\,Y(x)
   $$
   일 때이다. 이때 $\lambda$와 $Y$는 $u$로 하나씩 정해진다. 또 실수 $A$, $B$가 있어 모든 $x \in J$에서 다음과 같고, $A$와 $B$가 모두 $0$이지는 않다.
   - (i) $\lambda > 0$이면 $Y(x) = A\cos(\sqrt{\lambda}\,x) + B\sin(\sqrt{\lambda}\,x)$이다.
   - (ii) $\lambda = 0$이면 $Y(x) = A + Bx$이다.
   - (iii) $\lambda < 0$이면 $\mu = \sqrt{-\lambda}$에 대하여 $Y(x) = A\exp(\mu x) + B\exp(-\mu x)$이다.
2. (끝값이 $0$일 때) $u : [0, \pi] \times (0, \infty) \to \mathbb{R}$가 연속이고 영함수가 아니라 하자. $u$가 변수분리된 꼴이고 $(0, \pi) \times (0, \infty)$에서 열방정식의 해이며 모든 $t > 0$에서 $u(0, t) = u(\pi, t) = 0$인 것은 정확히, 자연수 $n$과 $0$이 아닌 실수 $C$가 있어 모든 점에서
   $$
   u(x, t) = C\exp(-n^2t)\sin(nx)
   $$
   일 때이다.
3. (끝에서 기울기가 $0$일 때) $u : [0, \pi] \times (0, \infty) \to \mathbb{R}$가 연속이고 영함수가 아니라 하자. $u$가 변수분리된 꼴이고 $(0, \pi) \times (0, \infty)$에서 열방정식의 해이며, 모든 $t > 0$에서 $x$에서의 값이 $u(x, t)$인 함수 $[0, \pi] \to \mathbb{R}$가 $0$과 $\pi$에서 [[derivative|미분가능]]하고 그 미분계수가 $0$인 것은 정확히, $0$ 이상인 정수 $n$과 $0$이 아닌 실수 $C$가 있어 모든 점에서
   $$
   u(x, t) = C\exp(-n^2t)\cos(nx)
   $$
   일 때이다. $n = 0$이면 $u$는 상수함수이다.
4. ($2\pi$-주기일 때) $u : \mathbb{R} \times (0, \infty) \to \mathbb{R}$가 영함수가 아니라 하자. $u$가 변수분리해이고 모든 $x$와 모든 $t > 0$에서 $u(x + 2\pi, t) = u(x, t)$인 것은 정확히, $0$ 이상인 정수 $n$과 실수 $A$, $B$가 있어 모든 점에서
   $$
   \begin{aligned}
   u(x, t) &= \exp(-n^2t)\bigl(A\cos(nx) \\
   &\qquad + B\sin(nx)\bigr)
   \end{aligned}
   $$
   일 때이다. $n = 0$이면 $u$는 값이 $A$인 상수함수이고, 이때 $A \ne 0$이다.
:::

:::english
Write the points of $\mathbb{R}^2$ as $(x, t)$. Let $J$ be an interval. A function $u : J \times (0, \infty) \to \mathbb{R}$ is **of separated form** if there are functions $X : J \to \mathbb{R}$ and $\Theta : (0, \infty) \to \mathbb{R}$ with $u(x, t) = X(x)\,\Theta(t)$ everywhere. If $J$ is open and $u$ is not the zero function, is of separated form and solves the heat equation $\partial_2 u = \partial_1\partial_1 u$ on $J \times (0, \infty)$, we call $u$ a **separated solution** of the heat equation. No differentiability of $X$ and $\Theta$ is assumed in advance.

1. (Separating the variables) Let $J$ be open and $u$ not the zero function. Then $u$ is a separated solution exactly when there are a real number $\lambda$ and a twice differentiable function $Y : J \to \mathbb{R}$, not the zero function, with $Y'' = -\lambda Y$ on $J$ and $u(x, t) = \exp(-\lambda t)\,Y(x)$ everywhere. Both $\lambda$ and $Y$ are determined by $u$. Moreover there are real numbers $A$, $B$, not both $0$, such that on $J$: (i) $Y(x) = A\cos(\sqrt{\lambda}\,x) + B\sin(\sqrt{\lambda}\,x)$ if $\lambda > 0$; (ii) $Y(x) = A + Bx$ if $\lambda = 0$; (iii) $Y(x) = A\exp(\mu x) + B\exp(-\mu x)$ with $\mu = \sqrt{-\lambda}$ if $\lambda < 0$.
2. (End values $0$) Let $u : [0, \pi] \times (0, \infty) \to \mathbb{R}$ be continuous and not the zero function. Then $u$ is of separated form, solves the heat equation on $(0, \pi) \times (0, \infty)$ and satisfies $u(0, t) = u(\pi, t) = 0$ for all $t > 0$ exactly when $u(x, t) = C\exp(-n^2t)\sin(nx)$ for some natural number $n$ and some real $C \ne 0$.
3. (End slopes $0$) Let $u : [0, \pi] \times (0, \infty) \to \mathbb{R}$ be continuous and not the zero function. Then $u$ is of separated form, solves the heat equation on $(0, \pi) \times (0, \infty)$ and, for every $t > 0$, the function on $[0, \pi]$ whose value at $x$ is $u(x, t)$ is differentiable at $0$ and $\pi$ with derivative $0$, exactly when $u(x, t) = C\exp(-n^2t)\cos(nx)$ for some integer $n \ge 0$ and some real $C \ne 0$. For $n = 0$ this is a constant function.
4. (Period $2\pi$) Let $u : \mathbb{R} \times (0, \infty) \to \mathbb{R}$ not be the zero function. Then $u$ is a separated solution with $u(x + 2\pi, t) = u(x, t)$ for all $x$ and all $t > 0$ exactly when $u(x, t) = \exp(-n^2t)\bigl(A\cos(nx) + B\sin(nx)\bigr)$ for some integer $n \ge 0$ and real $A$, $B$. For $n = 0$ this is the constant function with value $A$, and then $A \ne 0$.
:::

## 직관

변수가 둘인 방정식을 풀 때 처음 해 볼 만한 일은 자리만의 함수와 시각만의 함수의 곱을 찾는 것입니다. 이런 함수는 시간이 흘러도 그래프의 모양이 그대로이고 높이만 함께 커지거나 작아집니다. 열방정식에 넣으면 $X(x)\,\Theta'(t) = X''(x)\,\Theta(t)$가 되고, 양쪽을 $X(x)\,\Theta(t)$로 나누면 왼쪽은 시각만의 식, 오른쪽은 자리만의 식입니다. 둘이 언제나 같으려면 하나의 상수여야 합니다. 그 상수를 $-\lambda$라 하면 편미분방정식 하나가 상미분방정식 둘로 나뉩니다.

나누는 계산에는 $X$나 $\Theta$가 $0$이 되는 점이 걸립니다. 그래서 증명에서는 나누는 대신, $X$가 $0$이 아닌 자리와 $\Theta$가 $0$이 아닌 시각을 하나씩 정해 놓고 그 자리와 시각에서 방정식을 읽습니다.

끝의 조건은 $\lambda$를 띄엄띄엄 있는 값으로 제한합니다. 양 끝에서 $0$인 사인 곡선은 구간의 길이에 반 바퀴가 꼭 $n$번 들어가야 하므로 $\sqrt{\lambda}$가 자연수입니다. $n$이 크면 물결이 촘촘하고, 그만큼 빨리 고르게 되어 $\exp(-n^2t)$로 줄어듭니다. 진동수가 두 배이면 지수의 계수가 네 배입니다.

이 항목은 변수분리된 꼴의 해만 다룹니다. 다른 해도 있습니다. 변수분리해를 더해서 얼마나 많은 해를 얻는지가 다음에 따질 문제입니다.

## 증명

:::idea
$X(x_0) \ne 0$, $\Theta(t_0) \ne 0$인 점에서 방정식을 읽으면 $X$와 $\Theta$가 각각 상미분방정식을 만족합니다. 그 해는 앞 강의의 일반해로 모두 알고 있고, 끝의 조건을 넣으면 $\lambda$가 정해집니다.
:::

:::hint
$X(x) = u(x, t_0)/\Theta(t_0)$입니다. 오른쪽은 $x$로 두 번 미분할 수 있습니다.
:::

:::hint
(4)에서 $\lambda > 0$이면 $\omega = \sqrt{\lambda}$에 대하여 $Y$와 $Y'$이 모두 $2\pi$-주기입니다. $Y(2\pi) = Y(0)$과 $Y'(2\pi) = Y'(0)$을 $A$, $B$의 식으로 쓰고, 두 식에 $A$와 $B$를 곱해 더해 보세요.
:::

:::proof
**1의 증명.** $u = X\Theta$가 변수분리해라 하자. $u$는 영함수가 아니므로 $X(x_0)\,\Theta(t_0) \ne 0$인 $x_0 \in J$와 $t_0 > 0$이 있다. 모든 $x \in J$에서 $X(x) = u(x, t_0)/\Theta(t_0)$이므로, [[partial-derivative|편도함수와 방향 미분계수]]의 (2)와 [[second-partial-derivatives|이계 편도함수]]의 (2)에 의해 $X$는 $2$번 미분가능하고
$$
X''(x) = \frac{\partial_1\partial_1 u(x, t_0)}{\Theta(t_0)}
$$
이다. 같은 까닭으로 모든 $t > 0$에서 $\Theta(t) = u(x_0, t)/X(x_0)$이므로 $\Theta$는 미분가능하다. 이제 방정식은 모든 $x \in J$, $t > 0$에서
$$
X(x)\,\Theta'(t) = X''(x)\,\Theta(t)
$$
라는 것이다. $\lambda = -\Theta'(t_0)/\Theta(t_0)$으로 두자. $t = t_0$에서 읽으면 모든 $x \in J$에서 $X''(x) = -\lambda X(x)$이다. 이것을 $x = x_0$에서 쓰고 방정식을 $x = x_0$에서 읽으면 $X(x_0)\,\Theta'(t) = -\lambda X(x_0)\,\Theta(t)$이므로 모든 $t > 0$에서 $\Theta'(t) = -\lambda\Theta(t)$이다. [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (5)에 의해 실수 $C$가 있어 $\Theta(t) = C\exp(-\lambda t)$이다. $Y = CX$로 두면 $u(x, t) = \exp(-\lambda t)\,Y(x)$이고 $Y'' = -\lambda Y$이며, $u$가 영함수가 아니므로 $Y$도 아니다.

거꾸로 $u(x, t) = \exp(-\lambda t)\,Y(x)$가 말한 꼴이라 하자. $Y$, $Y'$과 $Y'' = -\lambda Y$는 연속함수이므로 $u$, $\partial_1 u = \exp(-\lambda t)\,Y'(x)$, $\partial_1\partial_1 u = -\lambda\exp(-\lambda t)\,Y(x)$, $\partial_2 u = -\lambda\exp(-\lambda t)\,Y(x)$는 $J \times (0, \infty)$에서 있고(편도함수의 정의에 따라 한 변수를 고정하고 미분한다) 연속이며, 뒤의 둘이 같으므로 $u$는 해이다. $u$는 변수분리된 꼴이고 영함수가 아니다.

$\lambda$와 $Y$가 하나뿐임을 보이자. $\exp(-\lambda t)\,Y(x) = \exp(-\lambda' t)\,Z(x)$가 언제나 성립하고 $Y(x_0) \ne 0$이면, 모든 $t > 0$에서 $\exp((\lambda' - \lambda)t) = Z(x_0)/Y(x_0)$이다. 왼쪽이 $t$에 무관하므로 $\lambda' = \lambda$이고([[exponential-function|지수함수]]의 (2)), 그러면 $Y = Z$이다.

$Y$는 상수계수 방정식 $y'' + \lambda y = 0$의 $J$ 위의 해이다. [[general-solution-of-constant-coefficient-equation|상수계수 방정식의 일반해]]의 (4)에서 $p = 0$, $q = \lambda$로 두면 $p^2 - 4q = -4\lambda$이므로, $\lambda > 0$, $\lambda = 0$, $\lambda < 0$에 따라 해가 차례로 (i), (ii), (iii)의 꼴이다. $Y$가 영함수가 아니므로 $A$와 $B$가 모두 $0$이지는 않다.

**2와 3의 앞부분.** $u$가 (2)나 (3)의 왼쪽 조건을 만족한다고 하자. $u$가 $(0, \pi) \times (0, \infty)$에서 $0$이면 연속이므로 $[0, \pi] \times (0, \infty)$에서도 $0$이 되어 가정과 어긋난다. 그래서 $J = (0, \pi)$에 (1)을 쓸 수 있고, $0 < x < \pi$에서 $u(x, t) = \exp(-\lambda t)\,Y(x)$이다. (i)–(iii)의 식은 모든 실수 $x$에서 정해지는 연속함수이고, 이것도 $Y : \mathbb{R} \to \mathbb{R}$로 쓴다. $u$가 $[0, \pi] \times (0, \infty)$에서 연속이므로 $x = 0$과 $x = \pi$에서도 $u(x, t) = \exp(-\lambda t)\,Y(x)$이다.

**2의 증명.** 끝의 조건은 $Y(0) = Y(\pi) = 0$이다. $\lambda < 0$이면 $A + B = 0$이고 $A\bigl(\exp(\mu\pi) - \exp(-\mu\pi)\bigr) = 0$이다. $\mu > 0$이므로 $\exp(\mu\pi) > \exp(-\mu\pi)$이고, 따라서 $A = B = 0$이 되어 어긋난다. $\lambda = 0$이면 $A = 0$이고 $B\pi = 0$이어서 역시 어긋난다. 그러므로 $\lambda > 0$이고, $A = Y(0) = 0$이며 $B\sin(\sqrt{\lambda}\,\pi) = 0$이다. $B \ne 0$이므로 $\sin(\sqrt{\lambda}\,\pi) = 0$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $\sqrt{\lambda}$는 정수이다. $\sqrt{\lambda} > 0$이므로 $n = \sqrt{\lambda}$는 자연수이고, $C = B$로 두면 원하는 식이다. 거꾸로 그 식의 함수는 (1)에 의해 해이고, 연속이며 끝값이 $0$이다.

**3의 증명.** 끝의 조건은 $Y'(0) = Y'(\pi) = 0$이다([[derivative|미분계수와 도함수]]의 (2)). $\lambda < 0$이면 $\mu(A - B) = 0$이고 $\mu\bigl(A\exp(\mu\pi) - B\exp(-\mu\pi)\bigr) = 0$이므로 $A = B$이고 $A = 0$이 되어 어긋난다. $\lambda = 0$이면 $B = 0$이고 $u$는 값이 $A \ne 0$인 상수함수이다. 이것은 $n = 0$, $C = A$인 경우이다. $\lambda > 0$이면 $Y'(0) = \sqrt{\lambda}\,B = 0$이므로 $B = 0$, $A \ne 0$이고, $Y'(\pi) = -\sqrt{\lambda}\,A\sin(\sqrt{\lambda}\,\pi) = 0$이므로 (2)에서처럼 $n = \sqrt{\lambda}$는 자연수이다. $C = A$로 둔다. 거꾸로 그 식의 함수는 (1)에 의해 해이고, 연속이며, $\sin 0 = \sin(n\pi) = 0$이므로 끝에서 미분계수가 $0$이다.

**4의 증명.** $J = \mathbb{R}$에 (1)을 쓴다. $u$가 $2\pi$-주기인 것은 정확히 $Y$가 $2\pi$-주기일 때이다. $\lambda < 0$이면 모든 $x$에서
$$
\begin{aligned}
0 &= Y(x + 2\pi) - Y(x) \\
&= A\bigl(\exp(2\pi\mu) - 1\bigr)\exp(\mu x) \\
&\quad + B\bigl(\exp(-2\pi\mu) - 1\bigr)\exp(-\mu x)
\end{aligned}
$$
이다. $x$에서의 값이 $\exp(\mu x)$, $\exp(-\mu x)$인 두 함수는 해 공간의 기저이므로 [[linear-independence|일차독립]]이고(상수계수 방정식의 일반해의 (4)의 (i)), 괄호 안의 두 수는 $0$이 아니므로 $A = B = 0$이 되어 어긋난다. $\lambda = 0$이면 $2\pi B = 0$이므로 $B = 0$이고 $u$는 값이 $A$인 상수함수이다. $n = 0$인 경우이다.

$\lambda > 0$이라 하고 $\omega = \sqrt{\lambda}$, $c = \cos(2\pi\omega)$, $s = \sin(2\pi\omega)$라 하자. $Y$가 $2\pi$-주기이면 $Y'$도 그렇다. $Y(0) = A$, $Y'(0) = \omega B$이므로 $Y(2\pi) = Y(0)$, $Y'(2\pi) = Y'(0)$은
$$
\begin{aligned}
A(c - 1) + Bs &= 0, \\
B(c - 1) - As &= 0
\end{aligned}
$$
이다. 첫 식의 $A$배와 둘째 식의 $B$배를 더하면 $(A^2 + B^2)(c - 1) = 0$이고, $A^2 + B^2 > 0$이므로 $c = 1$이다. 삼각함수의 주기성의 (3)에 의해 $\omega$는 정수이고 양수이므로 $n = \omega$로 두면 원하는 식이다. 거꾸로 그 식의 함수는 영함수가 아니면 (1)에 의해 변수분리해이고, 삼각함수의 주기성의 (2)에 의해 $2\pi$-주기이다.
:::

## 예시와 반례

:::example[한 구간에서 끝의 조건만 다른 두 해]
$\exp(-9t)\sin(3x)$와 $\exp(-9t)\cos(3x)$는 모두 $\lambda = 9$인 변수분리해입니다. 앞의 것은 $x = 0$과 $x = \pi$에서 값이 $0$이고, 뒤의 것은 두 끝에서 값이 $\exp(-9t)$, $-\exp(-9t)$이지만 기울기가 $0$입니다. 상미분방정식은 같고 끝의 조건이 둘을 가릅니다.
:::

:::example[한쪽 끝에서만 0 인 변수분리해]
$u(x, t) = \exp(t)\bigl(\exp(x) - \exp(-x)\bigr)$는 $\lambda = -1$인 변수분리해이고 모든 $t$에서 $u(0, t) = 0$입니다. 시간이 흐르면 점점 커집니다. $u(\pi, t) = \exp(t)\bigl(\exp(\pi) - \exp(-\pi)\bigr)$는 $0$이 아닙니다. 양쪽 끝을 모두 $0$으로 두는 조건이 커지는 해를 없앱니다.
:::

:::counterexample[변수분리해 둘을 더한 함수]
$u(x, t) = \exp(-t)\sin x + \exp(-4t)\sin(2x)$는 열방정식의 해이지만 변수분리된 꼴이 아닙니다. $u = X\Theta$라면 모든 $x$, $y$와 모든 $t, s > 0$에서 $u(x, s)\,u(y, t) = u(x, t)\,u(y, s)$입니다. $x = \pi/2$에서 $u = \exp(-t)$이고, $y$에서 $\sin(2y) \ne 0$이면 이 등식은
$$
\begin{aligned}
&\exp(-s - 4t)\sin(2y) \\
&\quad = \exp(-t - 4s)\sin(2y)
\end{aligned}
$$
가 되어 $s = t$일 때만 성립합니다. 변수분리해의 합은 해이지만 다시 변수분리해라는 법은 없습니다.
:::

## 확인 질문

:::check[끝값이 0 인 해에는 n = 0 이 없고 기울기가 0 인 해에는 있는 까닭은 무엇인가?]
$n = 0$이면 $\lambda = 0$이고 $Y(x) = A + Bx$입니다. 두 끝에서 $0$인 일차함수는 영함수뿐입니다. 두 끝에서 기울기가 $0$인 일차함수는 상수함수이고, $0$이 아닌 상수함수는 영함수가 아닌 해입니다. 양 끝이 막힌 막대의 온도가 처음부터 고르면 그대로 있다는 뜻입니다.
:::

:::check[계수가 k 인 방정식과 길이가 ℓ 인 구간에서는 어떤 함수가 되는가?]
[[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (3)에서 $x_0 = t_0 = 0$, $\lambda = \pi/\ell$로 두면(이 $\lambda$는 그 항목의 배율입니다) (2)의 함수는
$$
C\exp\Bigl(-\frac{kn^2\pi^2t}{\ell^2}\Bigr)\sin\frac{n\pi x}{\ell}
$$
로 옮겨집니다. $\ell$이 커지면 지수의 계수가 작아져 더 천천히 줄어듭니다.
:::
