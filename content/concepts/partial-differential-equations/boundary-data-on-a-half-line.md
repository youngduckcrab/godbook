---
title: 반직선의 경계에서 보낸 신호
title_en: Signals Sent from the End of a Half-Line
aliases: [반직선의 비동차 경계조건, 끝을 흔드는 줄, 끝에 추를 단 줄, 로뱅 끝의 파동, signalling problem, wave equation on a half-line, boundary forcing]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L20"]
level: grad
summary: 가만히 있던 반직선 모양의 줄의 끝을 흔들면 끝의 움직임이 일정한 속력으로 그대로 퍼져 나간다. 끝의 값, 끝의 기울기, 둘을 섞은 로뱅 조건, 끝에 단 추의 운동방정식이 주어졌을 때의 해를 적고, 두 번 연속미분가능한 해가 있을 자료의 조건을 정확히 구한다. 끝에서 한 일은 파동의 에너지와 같다.
requires: [general-solution-of-the-wave-equation, dalembert-formula, vibrating-string, wave-equation-in-several-dimensions, first-order-linear-equation, fundamental-theorem-of-calculus-second-form, continuously-differentiable]
proof: full
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "11.3.1절 The wave equation on a half interval, 식 (722)–(731), pp.206–207"
    checked: original
    note: "출처는 (1)의 (ii)의 해를 라플라스 변환으로 구한다. 경계 자료의 매끄러움은 따지지 않고, 답을 헤비사이드 함수를 곱한 꼴로 적는다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, Over a Finite Interval 소절의 맞음 조건, wave_equ.tex:375–387"
    checked: original
    note: "출처는 유한 구간에서 경계 자료와 초깃값이 구석에서 만족해야 하는 세 등식을 적고 그러면 해가 C² 라고 말한다. (2)는 그 조건을 반직선의 한 끝에서 적고 필요충분임을 증명한 것이다. (3)–(6)은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이고 $E = \{(x, t) : x \ge 0,\ t \ge 0\}$, $E^\circ = \{(x, t) : x > 0,\ t > 0\}$이다. 공간의 차원은 $1$이고 점 $(x, t)$, $\partial_t$는 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이며 $x$에 대한 편도함수는 $\partial_x$로 쓴다. 연속함수 $u : E \to \mathbb{R}$가 $E^\circ$에서 $\partial_t\partial_tu = c^2\,\partial_x\partial_xu$의 해이고 이계 이하의 편도함수가 모두 $E$의 연속함수로 넓혀질 때, 이 항목에서는 $u$를 **반직선의 해**라 한다. 넓힌 함수는 같은 기호로 쓴다. 그 초깃값은 $u(x, 0)$과 $\partial_tu(x, 0)$이다($x \ge 0$). $[0, \infty)$에서 정한 함수의 $0$에서의 미분계수는 오른쪽 미분계수이고, $k$번 [[continuously-differentiable|연속미분가능]]은 이 뜻으로 읽는다.

다음이 성립한다.

1. (**경계에서 보낸 신호**)
   - (i) 반직선의 해 가운데 초깃값이 둘 다 $0$인 것은 정확히, 두 번 연속미분가능하고 $\tau \le 0$에서 $\Psi(\tau) = 0$인 $\Psi : \mathbb{R} \to \mathbb{R}$에 대한
     $$
     u(x, t) = \Psi\Bigl(t - \frac{x}{c}\Bigr)
     $$
     이다.
   - (ii) $p : [0, \infty) \to \mathbb{R}$라 하자. 초깃값이 $0$이고 모든 $t \ge 0$에서 $u(0, t) = p(t)$인 반직선의 해가 있는 것은 정확히 $p$가 두 번 연속미분가능하고 $p(0) = p'(0) = p''(0) = 0$일 때이다. 그 해는 하나뿐이고, (i)에서 $\Psi$는 $\tau \ge 0$에서 $p(\tau)$, $\tau < 0$에서 $0$인 함수이다.
2. (**움직이던 줄**) $f, g, p : [0, \infty) \to \mathbb{R}$라 하자. 초깃값이 $f$, $g$이고 모든 $t \ge 0$에서 $u(0, t) = p(t)$인 반직선의 해가 있는 것은 정확히 $f$, $p$가 두 번, $g$가 한 번 연속미분가능하고
   $$
   \begin{gathered}
   p(0) = f(0), \quad p'(0) = g(0), \\
   p''(0) = c^2f''(0)
   \end{gathered}
   $$
   일 때이다. 그 해는 하나뿐이고, $x \ge ct$이면 $f$, $g$의 [[dalembert-formula|달랑베르 식]]의 값이며, $0 \le x \le ct$이면
   $$
   \begin{aligned}
   &u(x, t) = p\Bigl(t - \frac{x}{c}\Bigr) \\
   &\quad + \frac{f(ct + x) - f(ct - x)}{2} \\
   &\quad + \frac{1}{2c}\int_{ct - x}^{ct + x} g
   \end{aligned}
   $$
   이다.
3. (**끝의 기울기**) $q : [0, \infty) \to \mathbb{R}$라 하자. 초깃값이 $0$이고 모든 $t \ge 0$에서 $\partial_xu(0, t) = -q(t)$인 반직선의 해가 있는 것은 정확히 $q$가 연속미분가능하고 $q(0) = q'(0) = 0$일 때이다. 그 해는 하나뿐이고 $\tau \ge 0$에서
   $$
   \Psi(\tau) = c\int_0^\tau q(s)\,ds
   $$
   이다.
4. (**로뱅 조건**) $\beta$가 실수라 하자. (3)에서 경계조건을 $\partial_xu(0, t) = \beta\,u(0, t) - q(t)$로 바꾸어도 해가 있을 조건은 같고, 해는 하나뿐이며 $\tau \ge 0$에서
   $$
   \Psi(\tau) = c\int_0^\tau e^{-\beta c(\tau - s)}q(s)\,ds
   $$
   이다.
5. (**끝에 단 추**) $m_0$과 $\mathcal{T}$가 양의 실수라 하자. 초깃값이 $0$이고 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   &m_0\,\partial_t\partial_tu(0, t) \\
   &\quad = \mathcal{T}\,\partial_xu(0, t) + q(t)
   \end{aligned}
   $$
   인 반직선의 해가 있는 것은 정확히 $q$가 연속이고 $q(0) = 0$일 때이다. 그 해는 하나뿐이고, $\lambda = \dfrac{\mathcal{T}}{cm_0}$으로 두면 $\tau \ge 0$에서
   $$
   \begin{aligned}
   &\Psi(\tau) = \frac{c}{\mathcal{T}} \\
   &\ \cdot \int_0^\tau \bigl(1 - e^{-\lambda(\tau - s)}\bigr)q(s)\,ds
   \end{aligned}
   $$
   이다.
6. (**끝에서 한 일**) $u$가 (1)의 (i)의 해이면 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   \mathfrak{E}(t) &= \frac12\int_0^\infty \bigl((\partial_tu)^2 \\
   &\qquad + c^2(\partial_xu)^2\bigr)(x, t)\,dx
   \end{aligned}
   $$
   는 유한하고
   $$
   \begin{aligned}
   \mathfrak{E}(t) &= c\int_0^t \Psi'(s)^2\,ds \\
   &= -c^2\int_0^t (\partial_tu\,\partial_xu)(0, s)\,ds
   \end{aligned}
   $$
   이다.
:::

:::english
Let $c > 0$, $E = \{(x, t) : x \ge 0,\ t \ge 0\}$ and $E^\circ = \{(x, t) : x > 0,\ t > 0\}$. A continuous $u : E \to \mathbb{R}$ that solves $\partial_t\partial_tu = c^2\,\partial_x\partial_xu$ in $E^\circ$, and all of whose partial derivatives of order at most two extend continuously to $E$, is called a **solution on the half-line**. Its initial data are $u(x, 0)$ and $\partial_tu(x, 0)$, $x \ge 0$. Derivatives at $0$ of functions on $[0, \infty)$ are right derivatives.

1. (**Signals sent from the end**)
   - (i) The solutions on the half-line whose initial data are both $0$ are exactly the functions $u(x, t) = \Psi(t - \frac{x}{c})$ with $\Psi : \mathbb{R} \to \mathbb{R}$ twice continuously differentiable and $\Psi(\tau) = 0$ for $\tau \le 0$.
   - (ii) Let $p : [0, \infty) \to \mathbb{R}$. A solution on the half-line with initial data $0$ and $u(0, t) = p(t)$ for all $t \ge 0$ exists exactly when $p$ is twice continuously differentiable and $p(0) = p'(0) = p''(0) = 0$. It is unique, and in (i) $\Psi$ is $p(\tau)$ for $\tau \ge 0$ and $0$ for $\tau < 0$.
2. (**A string already moving**) Let $f, g, p : [0, \infty) \to \mathbb{R}$. A solution on the half-line with initial data $f$, $g$ and $u(0, t) = p(t)$ for all $t \ge 0$ exists exactly when $f$, $p$ are twice and $g$ once continuously differentiable and $p(0) = f(0)$, $p'(0) = g(0)$, $p''(0) = c^2f''(0)$. It is unique. For $x \ge ct$ it is given by d'Alembert's expression for $f$, $g$, and for $0 \le x \le ct$ by $u(x, t) = p(t - \frac{x}{c}) + \frac{f(ct + x) - f(ct - x)}{2} + \frac{1}{2c}\int_{ct - x}^{ct + x} g$.
3. (**Slope at the end**) Let $q : [0, \infty) \to \mathbb{R}$. A solution on the half-line with initial data $0$ and $\partial_xu(0, t) = -q(t)$ for all $t \ge 0$ exists exactly when $q$ is continuously differentiable and $q(0) = q'(0) = 0$. It is unique, and $\Psi(\tau) = c\int_0^\tau q(s)\,ds$ for $\tau \ge 0$.
4. (**Robin condition**) Let $\beta$ be real. If the boundary condition in (3) is replaced by $\partial_xu(0, t) = \beta\,u(0, t) - q(t)$, the condition for existence is the same, the solution is unique, and $\Psi(\tau) = c\int_0^\tau e^{-\beta c(\tau - s)}q(s)\,ds$ for $\tau \ge 0$.
5. (**A mass at the end**) Let $m_0, \mathcal{T} > 0$. A solution on the half-line with initial data $0$ and $m_0\,\partial_t\partial_tu(0, t) = \mathcal{T}\,\partial_xu(0, t) + q(t)$ for all $t \ge 0$ exists exactly when $q$ is continuous and $q(0) = 0$. It is unique, and with $\lambda = \frac{\mathcal{T}}{cm_0}$ we have $\Psi(\tau) = \frac{c}{\mathcal{T}}\int_0^\tau (1 - e^{-\lambda(\tau - s)})q(s)\,ds$ for $\tau \ge 0$.
6. (**Work done at the end**) If $u$ is a solution as in (1)(i), then for all $t \ge 0$ the energy $\mathfrak{E}(t) = \frac12\int_0^\infty ((\partial_tu)^2 + c^2(\partial_xu)^2)(x, t)\,dx$ is finite and $\mathfrak{E}(t) = c\int_0^t \Psi'(s)^2\,ds = -c^2\int_0^t \partial_tu(0, s)\,\partial_xu(0, s)\,ds$.
:::

## 직관

긴 밧줄의 끝을 잡고 손을 위아래로 흔들면 손의 움직임이 밧줄을 따라 달려갑니다. 거리가 $x$인 곳의 밧줄은 손이 했던 일을 $x/c$만큼 늦게 그대로 따라 합니다. (1)이 말하는 것이 이것뿐입니다. 반대쪽에서 돌아오는 파동이 없으므로 끝의 움직임 $\Psi$ 하나가 모든 것을 정합니다.

손으로 높이를 정하는 대신 힘을 줄 수도 있습니다. 밧줄의 끝을 위로 $q$의 세기로 밀면 끝의 속도가 $cq$가 됩니다. 힘이 가속도가 아니라 속도를 정하는 것이 이상해 보이지만, 밀린 밧줄이 계속 앞으로 퍼져 나가며 새로 움직이는 부분이 늘어나기 때문입니다. 밧줄은 끝에서 보면 점성이 있는 완충 장치와 같습니다.

이 눈으로 보면 끝에 추를 단 문제가 쉬워집니다. 추는 밧줄이라는 완충 장치에 걸려 속도에 비례하는 저항을 받습니다. 한 번 세게 치면 움직이기 시작하지만 속도는 지수로 줄고, 얼마쯤 올라간 자리에서 멈춥니다.

## 증명

:::idea
일반해 $F(x + ct) + H(x - ct)$에서 초깃값이 $0$이면 $F$가 상수여서 나가는 파동만 남는다. 그러면 $\partial_tu(0, t) = \Psi'(t)$, $\partial_xu(0, t) = -\Psi'(t)/c$이므로 어떤 경계조건이든 $\Psi$ 하나의 상미분방정식이 된다. 처음 값이 있는 문제는 자료를 왼쪽으로 아무렇게나 매끄럽게 넓힌 달랑베르 식을 빼서 이 경우로 돌린다.
:::

:::hint[1]
$t \to 0$일 때 $F(x) + H(x) = 0$과 $F'(x) - H'(x) = 0$이 모든 $x > 0$에서 성립한다. $F$는 어떤 함수인가?
:::

:::hint[2]
(3), (4), (5)의 경계조건을 $\Psi$로 적으면 각각 몇 계의 방정식인가? $\Psi$가 두 번 연속미분가능하다는 것이 $q$에 무엇을 요구하는가?
:::

:::proof
**1의 증명.** (i) 적은 꼴의 $u$가 초깃값이 $0$인 반직선의 해인 것은 곧바로 미분하면 나온다. $x \ge 0$이고 $t = 0$이면 $-x/c \le 0$이기 때문이다. 거꾸로 $u$가 그런 해라 하자. $E^\circ$는 볼록이고, 그 위에서 $x + ct$의 값 전체는 $(0, \infty)$, $x - ct$의 값 전체는 $\mathbb{R}$이다. [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (2)에 의해 두 번 연속미분가능한 $F : (0, \infty) \to \mathbb{R}$와 $H : \mathbb{R} \to \mathbb{R}$가 있어 $u(x, t) = F(x + ct) + H(x - ct)$이다. $x > 0$을 고정하고 $t \to 0$으로 보내면 $F(x) + H(x) = 0$, $c(F'(x) - H'(x)) = 0$이다. 첫 식을 미분하면 $F' + H' = 0$이므로 $(0, \infty)$에서 $F' = 0$이고 $F$는 상수 $K$이다. $\Psi(\tau) = H(-c\tau) + K$로 두면 $\Psi$는 $\mathbb{R}$에서 두 번 연속미분가능하고 $u(x, t) = \Psi(t - x/c)$이다. $\tau < 0$이면 $\Psi(\tau) = H(-c\tau) + K = -F(-c\tau) + K = 0$이고 연속성에 의해 $\Psi(0) = 0$이다. $E^\circ$에서 얻은 등식은 연속성에 의해 $E$에서도 성립한다.

(ii) 해가 있으면 (i)에 의해 $t \ge 0$에서 $p(t) = \Psi(t)$이므로 $p$는 두 번 연속미분가능하다. $\Psi$, $\Psi'$, $\Psi''$은 연속이고 $\tau < 0$에서 $0$이므로 $p(0) = p'(0) = p''(0) = 0$이다. 거꾸로 이 조건이 있으면 적은 $\Psi$의 두 도함수가 $0$의 양쪽에서 이어지므로 $\Psi$는 두 번 연속미분가능하고 (i)의 해를 준다. $\Psi$가 $p$로 정해지므로 해는 하나뿐이다.

**2의 증명.** 해가 있다고 하자. 편도함수가 $E$까지 이어지므로 $f = u(\cdot, 0)$과 $p = u(0, \cdot)$은 두 번, $g = \partial_tu(\cdot, 0)$은 한 번 연속미분가능하고 그 도함수는 넓힌 편도함수의 값이다. 이를테면 $x > 0$, $0 < a < b$이면 $u(x, b) - u(x, a) = \int_a^b \partial_tu(x, s)\,ds$이고([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]), 넓힌 함수는 콤팩트 집합에서 고르게 연속이므로 $x \to 0$으로 보내면 $p(b) - p(a) = \int_a^b \partial_tu(0, s)\,ds$이다. 구석에서 $p(0) = u(0, 0) = f(0)$, $p'(0) = \partial_tu(0, 0) = g(0)$, $p''(0) = \partial_t\partial_tu(0, 0) = c^2\,\partial_x\partial_xu(0, 0) = c^2f''(0)$이다.

거꾸로 조건이 성립한다고 하자. $x < 0$에서 $f(x) = f(0) + f'(0)x + \frac12f''(0)x^2$, $g(x) = g(0) + g'(0)x$로 두어 $f$를 두 번, $g$를 한 번 연속미분가능하게 $\mathbb{R}$로 넓히고, 그 달랑베르 식을 $U$라 하자. $U$는 $\mathbb{R}^2$에서 해이다. $p_1(t) = p(t) - U(0, t)$는 $[0, \infty)$에서 두 번 연속미분가능하고 $p_1(0) = p(0) - f(0) = 0$, $p_1'(0) = p'(0) - g(0) = 0$, $p_1''(0) = p''(0) - c^2f''(0) = 0$이다. (1)의 (ii)의 해 $u_1$을 $p_1$에 대해 잡으면 $u = U + u_1$이 구하는 해이다. 두 해의 차는 초깃값과 끝의 값이 $0$이므로 (1)의 (ii)에 의해 $0$이다.

$x \ge ct$이면 $u_1 = 0$이므로 $u = U$이고, 그 값에는 $x - ct \ge 0$ 오른쪽의 자료만 들어간다. $0 \le x \le ct$이면 $u_1(x, t) = p(\tau) - U(0, \tau)$, $\tau = t - x/c$이고 $c\tau = ct - x$이므로
$$
\begin{aligned}
&U(x, t) - U(0, \tau) \\
&\ = \tfrac12\bigl(f(x + ct) + f(x - ct)\bigr) \\
&\quad - \tfrac12\bigl(f(ct - x) + f(x - ct)\bigr) \\
&\quad + \frac{1}{2c}\Bigl(\int_{x - ct}^{x + ct} g - \int_{x - ct}^{ct - x} g\Bigr)
\end{aligned}
$$
이다. 왼쪽으로 넓힌 값은 모두 지워지고 적은 식이 남는다.

**3, 4의 증명.** (3)은 (4)에서 $\beta = 0$인 경우이다. (1)의 (i)의 해에서 $\partial_xu(0, t) = -\Psi'(t)/c$이므로 경계조건은 $t \ge 0$에서
$$
\Psi'(t) + \beta c\,\Psi(t) = c\,q(t)
$$
와 같다. 해가 있으면 왼쪽은 연속미분가능하므로 $q$도 그렇고, $\Psi(0) = \Psi'(0) = \Psi''(0) = 0$에서 $q(0) = q'(0) = 0$이다. 거꾸로 $q$가 조건을 만족하면 [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (3)에 의해 $\Psi(0) = 0$인 이 방정식의 해는 $[0, \infty)$에서 정확히 하나이고 적은 식이다. $\Psi' = cq - \beta c\Psi$는 연속미분가능하고 $\Psi'(0) = 0$, $\Psi''(0) = cq'(0) - \beta c\Psi'(0) = 0$이다. 따라서 $\tau < 0$에서 $0$으로 넓힌 $\Psi$는 두 번 연속미분가능하다.

**5의 증명.** (1)의 (i)의 해에서 경계조건은
$$
\Psi''(t) + \lambda\,\Psi'(t) = \frac{q(t)}{m_0} \quad (t \ge 0)
$$
와 같다. 해가 있으면 왼쪽이 연속이고 $0$에서 $0$이므로 $q$는 연속이고 $q(0) = 0$이다. 거꾸로 $q$가 그러하면 $\Psi'$에 대한 1계 선형 방정식을 처음 값 $0$으로 풀어 $\Psi'(\tau) = \frac{1}{m_0}\int_0^\tau e^{-\lambda(\tau - s)}q(s)\,ds$이고, 이것은 하나뿐이다. $\Psi'' = q/m_0 - \lambda\Psi'$은 연속이고 $0$에서 $0$이다. 적은 $\Psi$를 미분하면 적분의 끝에서 나오는 항은 $1 - e^0 = 0$이므로 $\Psi'(\tau) = \frac{c\lambda}{\mathcal{T}}\int_0^\tau e^{-\lambda(\tau - s)}q(s)\,ds$이고 $c\lambda/\mathcal{T} = 1/m_0$이다. $\Psi(0) = 0$이므로 적은 식이 답이다.

**6의 증명.** $\partial_tu = \Psi'(t - x/c)$, $\partial_xu = -\Psi'(t - x/c)/c$이므로 적분할 함수는 $2\Psi'(t - x/c)^2$이고 $x \ge ct$에서 $0$이다. 그러므로
$$
\begin{aligned}
\mathfrak{E}(t) &= \int_0^{ct} \Psi'\Bigl(t - \frac{x}{c}\Bigr)^2\,dx \\
&= c\int_0^t \Psi'(s)^2\,ds
\end{aligned}
$$
이다. $x = 0$에서 $\partial_tu\,\partial_xu = -\Psi'(s)^2/c$이므로 둘째 등식이 나온다.
:::

## 예시와 반례

:::example[천천히 들어 올리는 끝]
$p(t) = t^3$은 $p(0) = p'(0) = p''(0) = 0$을 만족합니다. 해는 $x \le ct$에서 $u(x, t) = (t - x/c)^3$이고 $x \ge ct$에서 $0$입니다. $\partial_xu(0, t) = -3t^2/c$이므로 같은 해를 (3)에서 $q(t) = 3t^2/c$로 얻을 수도 있습니다. (6)의 에너지는 $c\int_0^t 9s^4\,ds = \frac{9c}{5}t^5$입니다.
:::

:::example[한 번 친 추]
(5)에서 연속함수 $q \ge 0$이 $0 < s < \varepsilon$에서만 $0$이 아니고 $J = \int_0^\varepsilon q$라 합시다. 짧게 한 번 친 것입니다. $t \ge \varepsilon$이면
$$
\begin{aligned}
&u(0, t) = \frac{c}{\mathcal{T}}J \\
&\quad - \frac{c}{\mathcal{T}}e^{-\lambda t}\int_0^\varepsilon e^{\lambda s}q(s)\,ds
\end{aligned}
$$
이므로 추는 높이 $\frac{c}{\mathcal{T}}J$로 다가갑니다. 이 높이에는 추의 질량 $m_0$이 들어 있지 않습니다. 질량은 얼마나 빨리 다가가는지만 정합니다. 질량이 없는 끝을 같은 세기로 친 문제는 경계조건이 $\mathcal{T}\,\partial_xu(0, t) = -q(t)$이고, $q$가 연속미분가능하면 (3)에 의해 친 뒤의 높이가 똑같이 $\frac{c}{\mathcal{T}}J$입니다.
:::

:::counterexample[갑자기 움직이기 시작한 끝]
$f = g = 0$이고 $p(t) = \sin t$라 합시다. $p(0) = 0$이지만 $p'(0) = 1 \ne g(0)$입니다. 식대로 쓰면 $x < ct$에서 $u = \sin(t - x/c)$, $x \ge ct$에서 $0$입니다. 연속이지만 $x = ct$에서 $\partial_tu$가 $0$에서 $1$로 뛰므로 해가 아닙니다.

$p(t) = t^2$이면 $p(0) = p'(0) = 0$이어서 $u$는 연속미분가능합니다. 그러나 $p''(0) = 2 \ne c^2f''(0)$이고, $\partial_t\partial_tu$가 $x = ct$를 넘을 때 $0$에서 $2$로 뜁니다. 구석에서 어긋난 것은 사라지지 않고 특성선 $x = ct$를 따라 달려갑니다.
:::

:::counterexample[로뱅 상수의 부호가 반대일 때]
(4)에서 $\beta < 0$이어도 해는 있고 하나뿐입니다. 그런데 $q \ge 0$이 잠깐 동안만 $0$이 아니어도 그 뒤 $u(0, t)$는 $e^{|\beta|ct}$의 양의 상수배로 커집니다. 끝에 에너지를 넣어 주는 장치가 달린 셈입니다. $\beta > 0$이면 같은 $q$에 대해 $e^{-\beta ct}$의 상수배로 작아집니다.
:::

## 확인 질문

:::check[(2)에서 $p = 0$으로 두면 무엇이 됩니까?]
조건은 $f(0) = g(0) = f''(0) = 0$이고 $x \le ct$에서의 식은 첫 항이 없어집니다. 끝을 붙잡은 반직선의 식, 곧 [[vibrating-string|양 끝을 붙잡은 줄]]의 (6)입니다.
:::

:::check[(3)은 $q$가 연속미분가능할 것을 요구하는데 (5)는 연속이기만 하면 됩니다. 왜입니까?]
(3)에서는 $q$가 $\Psi'$과 비례하므로 $\Psi''$이 있으려면 $q$를 미분할 수 있어야 합니다. (5)에서는 $q$가 $\Psi''$과 같은 자리에 있습니다. 추의 관성이 힘의 급한 변화를 한 번 더 적분해 부드럽게 만듭니다.
:::
