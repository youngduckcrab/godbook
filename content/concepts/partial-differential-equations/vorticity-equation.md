---
title: 소용돌이도 방정식
title_en: The Vorticity Equation
aliases: [소용돌이도, 와도, 와도 방정식, 소용돌이 늘이기, 헬름홀츠 소용돌이도 방정식, 2차원 흐름의 최대 원리, vorticity, vorticity transport equation, vortex stretching, enstrophy]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D05", "76D17"]
level: grad
summary: 운동 방정식의 회전을 취하면 압력이 사라지고 소용돌이도의 방정식이 남는다. 2차원에서 소용돌이도는 흐름에 실려 가며 퍼질 뿐이어서 주기해에서 최댓값이 늘지 않는다. 3차원에는 소용돌이를 늘이는 항이 더 있다. 별 모양 영역에서는 거꾸로 소용돌이도 방정식에서 압력을 되찾는다.
requires: [incompressible-navier-stokes-equations, vector-fields-and-forms, cross-product, symmetry-of-mixed-partial-derivatives, leibniz-integral-rule, fundamental-theorem-of-calculus-first-form, extreme-value-theorem-for-compact-spaces, parameter-integrals-over-open-sets, fubini-theorem-on-a-box, poincare-lemma, curl-free-vector-field, star-shaped-open-set-in-rn, second-derivative-test, interior-extremum]
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§10, 소용돌이도의 방정식 (p.45)과 2차원의 경우 (p.46); §8, 점성이 없는 방정식 (p.26), 소용돌이도와 회전 (p.27, pp.29–30), 늘어남 (pp.31–32); §14 (p.74)"
    checked: original
    note: "출처는 밀도가 일정하고 힘이 없는 방정식의 회전을 취해 3차원의 방정식을 curl[v × curl v] 의 꼴과 (ω·grad)v 의 꼴로 적고, 2차원에서는 dω/dt = νΔω 가 된다고 적는다. 소용돌이도가 경계에서 생긴다는 설명도 있다. 이 항목의 (1)에 해당한다. §8 에는 점성이 없는 경우의 방정식, 소용돌이도를 흐름에 띄운 작은 나뭇잎이 스스로 도는 정도로 읽는 설명(p.30), 소용돌이선이 늘어나면 소용돌이도가 커지고 2차원에는 그 항이 없다는 설명이 있다. 예시 '회전과 어긋나기의 소용돌이도'와 '늘어나며 빨라지는 소용돌이'의 발상과 같다. §14 는 2차원에서 소용돌이도의 𝐋² 크기가 시각에 대하여 유계라는 것을 말한다. 이 항목의 (2)는 최댓값에 대한 것이다. 나머지 번호의 증명은 이 사이트에서 썼다."
  - ref: maekawa-mazzucato-inviscid-limit
    loc: "1절, 식 (1.2), (1.3) (p.2)"
    checked: original
    note: "출처는 n = 2, 3 의 소용돌이도를 이 항목과 같이 정하고, 3차원에 있는 마지막 항을 'vorticity stretching term' 이라 부르며 2차원에는 없다고 적는다. 식 (1.3)에 적힌 그 항의 부호는 이 항목의 것과 반대이다. 이 항목은 (ω·∇)u 를 오른쪽에 더하는 꼴로 증명했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $2$나 $3$이고, $\Omega \subseteq \mathbb{R}^n$, 구간 $I$, $\nu > 0$, 힘 $f$, 나비에–스토크스 방정식과 고전적 해, 주기해, $(u \cdot \nabla)w$, $Du$는 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 것이다. $\operatorname{curl}$은 [[vector-fields-and-forms|벡터장과 형식]]의 것이다.

**소용돌이도.** $v : \Omega \to \mathbb{R}^n$이 연속미분가능할 때 $v$의 **소용돌이도**(vorticity)를 $n = 2$이면 함수
$$
\omega = \partial_1v_2 - \partial_2v_1,
$$
$n = 3$이면 벡터장 $\omega = \operatorname{curl} v$로 정한다. $n = 2$일 때 $\partial_1f_2 - \partial_2f_1$도 이 항목에서는 $\operatorname{curl} f$로 쓴다.

**매끄러움의 가정.** $u : \Omega \times I \to \mathbb{R}^n$이 가정 (S)를 만족한다는 것은 $u$가 연속이고, $x$에 대한 삼계까지의 편도함수와 $\partial_tu$, $\partial_j\partial_tu$가 모두 있고 $\Omega \times I$에서 연속이라는 뜻이다. 이 항목의 $u$는 모두 (S)를 만족하고, $f$와 $\partial_jf$는 연속이라 하자. $\omega$는 시각마다 $u(\cdot, t)$의 소용돌이도이다.

다음이 성립한다.

1. (**소용돌이도 방정식**) $(u, p)$가 힘이 $f$인 나비에–스토크스 방정식의 고전적 해이면, $\partial_t\omega$가 있고 연속이며 $n = 2$에서
   $$
   \partial_t\omega + u \cdot \nabla\omega = \nu\operatorname{lap} \omega + \operatorname{curl} f,
   $$
   $n = 3$에서
   $$
   \begin{aligned}
   &\partial_t\omega + (u \cdot \nabla)\omega \\
   &\ = (\omega \cdot \nabla)u + \nu\operatorname{lap} \omega + \operatorname{curl} f
   \end{aligned}
   $$
   이다. $\nu = 0$인 오일러 방정식에서도 $\nu$의 항을 뺀 식이 성립한다.
2. (**2차원 주기해의 최대 원리**) $n = 2$이고 $(u, p)$가 $f = 0$인 주기해라 하자. $s < t$가 $I$의 원소이면 모든 $x \in \mathbb{R}^2$에서
   $$
   \begin{aligned}
   \min_{y} \omega(y, s) &\le \omega(x, t) \\
   &\le \max_{y} \omega(y, s)
   \end{aligned}
   $$
   이다. 또 $Q = [0, 2\pi]^2$으로 쓰면 $\int_Q \omega(x, t)^2\,dx$는 $t$에 대하여 미분가능하고
   $$
   \begin{aligned}
   &\frac{d}{dt}\,\frac12\int_Q \omega^2\,dx \\
   &\quad = -\nu\int_Q |\operatorname{grad} \omega|^2\,dx \le 0
   \end{aligned}
   $$
   이다.
3. (**소용돌이도와 기울기의 크기**) $v : \mathbb{R}^n \to \mathbb{R}^n$이 두 번 연속미분가능하고 $\operatorname{div} v = 0$이며, 다음 두 경우 가운데 하나라 하자. (가) $v$가 모든 좌표에 대하여 주기가 $2\pi$이고 $Q = [0, 2\pi]^n$이다. (나) $Q$가 닫힌 상자이고 $v$는 $Q$의 내부에 포함되는 어떤 콤팩트 집합 밖에서 $0$이다. 그러면 $v$의 소용돌이도 $\omega$에 대하여
   $$
   \int_Q |\omega|^2 = \sum_{i=1}^{n}\sum_{j=1}^{n} \int_Q (\partial_jv_i)^2
   $$
   이다.
4. (**압력을 되찾기**) $\Omega$가 [[star-shaped-open-set-in-rn|별 모양 열린집합]]이고, $\operatorname{div} u = 0$이며 $\omega$가 (1)의 방정식을 만족한다고 하자. 그러면 $(u, p)$가 힘이 $f$인 나비에–스토크스 방정식의 고전적 해가 되게 하는 $p : \Omega \times I \to \mathbb{R}$가 있다.
:::

:::english
Let $n$ be $2$ or $3$. The set $\Omega \subseteq \mathbb{R}^n$, the interval $I$, $\nu > 0$, the force $f$, the Navier–Stokes equations, classical and periodic solutions, $(u \cdot \nabla)w$ and $Du$ are those of the entry on the incompressible Navier–Stokes equations, and $\operatorname{curl}$ is that of the entry on vector fields and forms.

**Vorticity.** For a continuously differentiable $v : \Omega \to \mathbb{R}^n$ the **vorticity** of $v$ is the function $\omega = \partial_1v_2 - \partial_2v_1$ if $n = 2$ and the vector field $\omega = \operatorname{curl} v$ if $n = 3$. For $n = 2$ this entry also writes $\operatorname{curl} f$ for $\partial_1f_2 - \partial_2f_1$.

**The smoothness assumption.** We say that $u : \Omega \times I \to \mathbb{R}^n$ satisfies (S) if $u$ is continuous and its partial derivatives in $x$ up to order three, $\partial_tu$ and $\partial_j\partial_tu$ all exist and are continuous on $\Omega \times I$. Every $u$ in this entry satisfies (S), and $f$ and $\partial_jf$ are continuous. At each time $\omega$ is the vorticity of $u(\cdot, t)$.

The following hold.

1. (The vorticity equation) If $(u, p)$ is a classical solution of the Navier–Stokes equations with force $f$, then $\partial_t\omega$ exists and is continuous, and $\partial_t\omega + u \cdot \nabla\omega = \nu\operatorname{lap} \omega + \operatorname{curl} f$ for $n = 2$, while $\partial_t\omega + (u \cdot \nabla)\omega = (\omega \cdot \nabla)u + \nu\operatorname{lap} \omega + \operatorname{curl} f$ for $n = 3$. For the Euler equations, $\nu = 0$, the same holds without the term in $\nu$.
2. (The maximum principle for periodic solutions in two dimensions) Let $n = 2$ and let $(u, p)$ be a periodic solution with $f = 0$. If $s < t$ are in $I$, then $\min_{y} \omega(y, s) \le \omega(x, t) \le \max_{y} \omega(y, s)$ for every $x \in \mathbb{R}^2$. With $Q = [0, 2\pi]^2$, the integral $\int_Q \omega(x, t)^2\,dx$ is differentiable in $t$ and $\frac{d}{dt}\,\frac12\int_Q \omega^2\,dx = -\nu\int_Q |\operatorname{grad} \omega|^2\,dx \le 0$.
3. (The size of the vorticity and of the gradient) Let $v : \mathbb{R}^n \to \mathbb{R}^n$ be twice continuously differentiable with $\operatorname{div} v = 0$, in one of the following two cases. (a) $v$ has period $2\pi$ in every coordinate and $Q = [0, 2\pi]^n$. (b) $Q$ is a closed box and $v$ vanishes outside a compact set contained in the interior of $Q$. Then the vorticity $\omega$ of $v$ satisfies $\int_Q |\omega|^2 = \sum_{i=1}^{n}\sum_{j=1}^{n} \int_Q (\partial_jv_i)^2$.
4. (Recovering the pressure) Let $\Omega$ be a star-shaped open set, let $\operatorname{div} u = 0$ and let $\omega$ satisfy the equation in (1). Then there is $p : \Omega \times I \to \mathbb{R}$ such that $(u, p)$ is a classical solution of the Navier–Stokes equations with force $f$.
:::

## 직관

작은 나뭇잎을 물에 띄우면 떠내려가면서 빙글빙글 돕니다. 소용돌이도는 그 도는 빠르기의 두 배입니다. 압력은 기울기로만 방정식에 들어오고 기울기의 회전은 $0$이므로, 회전을 취하면 모르는 압력이 사라집니다.

2차원의 방정식은 흐름에 실려 가는 열방정식과 같은 꼴입니다. 소용돌이도는 물에 푼 물감처럼 떠내려가며 옅어지고, 새로 짙어지는 곳은 없습니다. (2)가 그 말입니다. 2차원 흐름의 속도가 큰 기울기를 만들지 못하게 막는 힘이 여기에서 나옵니다.

3차원에는 항 $(\omega \cdot \nabla)u$가 더 있습니다. 소용돌이의 축이 놓인 방향으로 속도가 빨라지면 소용돌이가 길게 늘어나며 가늘어지고 더 빨리 돕니다. 팔을 오므린 피겨 선수가 빨리 도는 것과 비슷합니다. 2차원에서는 축이 평면과 수직이고 속도가 그 방향으로 변하지 않으므로 이 항이 없습니다. 이 항을 다스리는 방법을 모르는 것이 3차원 방정식의 큰 어려움입니다.

벽이 있으면 (2)의 최대 원리를 쓸 수 없습니다. 주기해에서는 최댓값이 언제나 안쪽의 점에서 나오지만, 벽이 있으면 벽에서 나올 수 있고 벽에서의 $\omega$의 값은 미리 알 수 없습니다. 점착 조건은 속도의 조건이지 소용돌이도의 조건이 아니기 때문입니다. 실제로 벽 가까이에서 소용돌이도가 새로 생깁니다.

## 증명

:::idea
대류항을 회전의 꼴로 바꾸면 한쪽은 기울기라서 회전이 $0$이고, 남은 외적의 회전을 성분으로 계산한다. 압력을 되찾을 때는 거꾸로, 회전이 $0$인 벡터장이 별 모양 집합에서 기울기라는 푸앵카레 보조정리를 쓴다.
:::

:::hint
(2)에서 $\omega$ 대신 $\omega - \varepsilon(\tau - s)$의 최댓값을 보라. 그 최댓값이 $\tau > s$에서 나온다면 그 점에서 $\operatorname{grad} \omega$, $\operatorname{lap} \omega$, $\partial_\tau\omega$의 부호는 어떠한가?
:::

:::hint
(3)에서 $|\omega|^2$은 $i < j$인 쌍마다 $(\partial_iv_j - \partial_jv_i)^2$을 더한 것이다. 전개하면 $\sum_{i,j} \partial_iv_j\,\partial_jv_i$가 나온다. 이것은 어떤 벡터장의 발산인가?
:::

:::proof
**1의 증명.** $s < t$가 $I$의 원소이면 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $u(x, t) - u(x, s) = \int_s^t \partial_tu(x, \tau)\,d\tau$이고, [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)로 $x_j$에 대하여 미분하면 $\partial_ju(x, t) - \partial_ju(x, s) = \int_s^t \partial_j\partial_tu(x, \tau)\,d\tau$이다. $\partial_j\partial_tu$가 연속이므로 $\partial_t\partial_ju = \partial_j\partial_tu$이다. 그래서 $\partial_t\omega$는 있고 연속이며 $\partial_tu$의 회전이다. 비슷하게 $x$에 대한 삼계 편도함수가 연속이므로 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $\operatorname{lap} u$의 회전은 $\operatorname{lap} \omega$이다. 나비에–스토크스 방정식의 항목의 (4)에 의해 $p$는 $x$에 대하여 두 번 연속미분가능하므로 $\operatorname{grad} p$의 회전은 $0$이다. 오일러 방정식에서도 같은 까닭으로 그렇다.

대류항은 같은 항목의 (3)에 의해 $n = 2$이면 $\operatorname{grad}\tfrac12|u|^2 + \omega\,(-u_2, u_1)$이고, 그 회전은
$$
\begin{aligned}
&\partial_1(\omega u_1) + \partial_2(\omega u_2) \\
&\ = u \cdot \nabla\omega + \omega\operatorname{div} u = u \cdot \nabla\omega
\end{aligned}
$$
이다. $n = 3$이면 $\operatorname{grad}\tfrac12|u|^2 - u \times \omega$이다. [[cross-product|외적]]과 회전의 정의에서 $\operatorname{curl}(u \times \omega)$의 $i$번째 성분은
$$
\begin{aligned}
&\sum_{j=1}^{3} \partial_j(u_i\omega_j - u_j\omega_i) \\
&\ = \omega \cdot \nabla u_i + u_i\operatorname{div} \omega \\
&\quad - u \cdot \nabla\omega_i - \omega_i\operatorname{div} u
\end{aligned}
$$
이다. 예를 들어 $i = 1$이면 첫 줄은 $\partial_2(u_1\omega_2 - u_2\omega_1) - \partial_3(u_3\omega_1 - u_1\omega_3)$이다. $\operatorname{div} u = 0$이고 $\operatorname{div} \operatorname{curl} u = 0$이므로([[vector-fields-and-forms|벡터장과 형식]]의 (6)) 대류항의 회전은 $(u \cdot \nabla)\omega - (\omega \cdot \nabla)u$이다. 운동 방정식의 모든 항의 회전을 모으면 된다.

**2의 증명.** $\varepsilon > 0$이라 하고 $x \in \mathbb{R}^2$, $s \le \tau \le t$에서 $g(x, \tau) = \omega(x, \tau) - \varepsilon(\tau - s)$로 두자. $g$는 연속이고 $x$에 대하여 주기적이므로 콤팩트 집합 $Q \times [s, t]$ 위의 최댓값([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]])이 $\mathbb{R}^2 \times [s, t]$ 위의 최댓값이다. 그 값이 점 $(x_0, \tau_0)$에서 나온다고 하자.

$\tau_0 > s$라 하면, $\tau < \tau_0$에서 $g(x_0, \tau) \le g(x_0, \tau_0)$이므로 $\partial_\tau g(x_0, \tau_0) \ge 0$, 곧 $\partial_\tau\omega(x_0, \tau_0) \ge \varepsilon$이다. $x$에 대해서는 $\mathbb{R}^2$ 전체의 최댓값이므로 $\operatorname{grad} \omega(x_0, \tau_0) = 0$이고([[interior-extremum|극값에서 미분계수는 0 이다]]), $\partial_j\partial_j\omega(x_0, \tau_0) \le 0$이다. 양수이면 [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 그 방향으로 엄격한 극소가 되기 때문이다. 그러면 (1)의 방정식에서 $\partial_\tau\omega(x_0, \tau_0) = \nu\operatorname{lap} \omega(x_0, \tau_0) \le 0$이 되어 모순이다.

그러므로 $\tau_0 = s$이고, 모든 $x$에서 $\omega(x, t) \le \max_y \omega(y, s) + \varepsilon(t - s)$이다. $\varepsilon$은 아무 양수이므로 위쪽 부등식이 나온다. $-\omega$도 같은 꼴의 방정식을 만족하므로 같은 논법으로 아래쪽 부등식이 나온다.

적분의 등식. 연속미분가능하고 모든 좌표에 대하여 주기가 $2\pi$인 $h$에서는
$$
\int_Q \partial_jh = 0 \qquad (*)
$$
이다. [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]로 $x_j$에 대하여 먼저 적분하면 안쪽 적분이 $h$의 두 끝의 값의 차이인 $0$이기 때문이다. $\omega^2$과 $\partial_t(\omega^2) = 2\omega\,\partial_t\omega$는 연속이고, 시각의 구간을 유계인 닫힌구간으로 줄이면 $Q$ 위에서 유계이므로 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (4)에 의해 적분 안에서 미분할 수 있다. (1)의 방정식에 의해
$$
\begin{aligned}
&\frac{d}{dt}\,\frac12\int_Q \omega^2 = \int_Q \omega\,\partial_t\omega \\
&\ = -\int_Q \omega\,u \cdot \nabla\omega + \nu\int_Q \omega\operatorname{lap} \omega
\end{aligned}
$$
이다. $\operatorname{div} u = 0$이므로 $\omega\,u \cdot \nabla\omega = \operatorname{div}(\tfrac12\omega^2u)$이고, $\omega\operatorname{lap} \omega = \operatorname{div}(\omega\operatorname{grad} \omega) - |\operatorname{grad} \omega|^2$이다. $(*)$에 의해 두 발산의 적분은 $0$이다.

**3의 증명.** $|\omega|^2 = \sum_{i<j} (\partial_iv_j - \partial_jv_i)^2$이므로
$$
\begin{aligned}
|\omega|^2 &= \sum_{i=1}^{n}\sum_{j=1}^{n} (\partial_jv_i)^2 \\
&\quad - \sum_{i=1}^{n}\sum_{j=1}^{n} \partial_iv_j\,\partial_jv_i
\end{aligned}
$$
이다. $\operatorname{div} v = 0$이므로 $z = (v \cdot \nabla)v$의 발산은
$$
\begin{aligned}
\operatorname{div} z &= \sum_{i=1}^{n}\sum_{j=1}^{n} \partial_iv_j\,\partial_jv_i \\
&\quad + v \cdot \nabla(\operatorname{div} v) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n} \partial_iv_j\,\partial_jv_i
\end{aligned}
$$
이다. (가)에서는 $z$가 주기적이므로 $(*)$에 의해, (나)에서는 $z$가 $Q$의 면에서 $0$이므로 $x_j$에 대하여 먼저 적분하는 같은 계산에 의해 $\int_Q \operatorname{div} z = 0$이다.

**4의 증명.** 시각마다
$$
\begin{aligned}
G &= f + \nu\operatorname{lap} u - \partial_tu \\
&\quad - (u \cdot \nabla)u
\end{aligned}
$$
로 두면 $G$는 $x$에 대하여 연속미분가능하고 $G$와 $\partial_jG$는 $\Omega \times I$에서 연속이다. (1)의 증명의 계산은 압력을 쓰지 않는 부분에서 그대로 성립하므로, $G$의 회전은 $\omega$의 방정식의 오른쪽에서 왼쪽을 뺀 것이고 $0$이다. 곧 $G$는 시각마다 [[curl-free-vector-field|회전이 없는 벡터장]]이다. $\Omega$가 점 $c$에 대해 별 모양이라 하자. [[poincare-lemma|푸앵카레 보조정리]]의 (1)에 의해
$$
\begin{aligned}
&p(x, t) \\
&\ = \int_0^1 \langle G(c + \theta(x - c), t), \\
&\qquad\qquad x - c \rangle\,d\theta
\end{aligned}
$$
는 시각마다 $\operatorname{grad} p = G$를 만족한다. $G$가 연속이므로 $\partial_jp$는 $\Omega \times I$에서 연속이고, $G$의 정의가 바로 운동 방정식이다.
:::

## 예시와 반례

:::example[회전과 어긋나기의 소용돌이도]
각속도 $1$로 통째로 도는 흐름 $u = (-x_2, x_1)$의 소용돌이도는 $\omega = 1 + 1 = 2$입니다. 곧게 흐르는 $u = (\gamma x_2, 0)$에서는 $\omega = -\gamma$입니다. 흐름의 줄기가 휘어 있지 않아도 소용돌이도는 $0$이 아닙니다. 위쪽이 더 빠르므로 띄워 둔 나뭇잎은 시계 방향으로 돕니다. 거꾸로 원점 둘레를 도는 $u = (-x_2, x_1)/|x|^2$은 원점을 뺀 곳에서 소용돌이도가 $0$입니다. 나뭇잎은 원점 둘레를 돌면서도 스스로 돌지는 않습니다.
:::

:::example[주기해에서 옅어지는 소용돌이]
$u(x, t) = e^{-2\nu t}(\sin x_1\cos x_2,\ -\cos x_1\sin x_2)$는 발산이 $0$이고 $\omega(x, t) = 2e^{-2\nu t}\sin x_1\sin x_2$입니다. $u \cdot \nabla\omega = 2e^{-4\nu t}(\sin x_1\cos x_1\sin x_2\cos x_2 - \cos x_1\sin x_1\sin x_2\cos x_2) = 0$이고 $\operatorname{lap} \omega = -2\omega$이므로 $\omega$는 2차원 방정식을 만족합니다. $\mathbb{R}^2$은 별 모양이므로 (4)에 의해 압력이 있습니다. $\omega$의 최댓값 $2e^{-2\nu t}$은 (2)의 말대로 줄어듭니다.
:::

:::example[늘어나며 빨라지는 소용돌이]
$n = 3$에서 $u = (-\tfrac12x_1 - \tfrac12w(t)x_2,\ -\tfrac12x_2 + \tfrac12w(t)x_1,\ x_3)$이라 합시다. 옆에서 모여들어 위아래로 빠져나가면서 도는 흐름입니다. 발산은 $0$이고 $\omega = (0, 0, w(t))$입니다. $(u \cdot \nabla)\omega = 0$, $\operatorname{lap} \omega = 0$이고 $(\omega \cdot \nabla)u = w\,\partial_3u = (0, 0, w)$이므로 방정식은 $w' = w$입니다. $w(t) = e^tw(0)$이므로 $w(0) \ne 0$이면 소용돌이도의 크기가 끝없이 자랍니다. 늘이는 속도가 멀리서 끝없이 커지는 흐름이라서 에너지가 유한한 해의 예는 아닙니다.
:::

:::counterexample[별 모양이 아닌 영역에서 압력을 되찾기]
$\Omega = \mathbb{R}^2 - \{0\}$에서 $u(x, t) = t\,(-x_2, x_1)/|x|^2$은 발산과 소용돌이도가 모두 $0$이므로 $f = 0$인 소용돌이도 방정식을 만족합니다. 그러나 $\partial_tu = (-x_2, x_1)/|x|^2$은 이 영역에서 기울기가 아닙니다. 원을 따라 한 바퀴 선적분하면 $2\pi$이기 때문입니다. $(u \cdot \nabla)u$는 (나비에–스토크스 방정식 항목의 (3)에 의해) 기울기이고 $\operatorname{lap} u = 0$이므로, 이 $u$에는 압력이 없습니다. 구멍이 있는 영역에서는 소용돌이도 방정식만으로 모자라고, 구멍을 도는 선적분에 대한 조건이 더 필요합니다.
:::

:::counterexample[발산이 0이 아닌 벡터장의 기울기와 회전]
(3)에서 $\operatorname{div} v = 0$을 빼면 등식이 깨집니다. $v = (\sin x_1, 0)$은 소용돌이도가 $0$이지만 $\int_Q (\partial_1v_1)^2 = \int_Q \cos^2x_1 = 2\pi^2$입니다. 발산이 $0$이라고 하지 않으면 (3)의 왼쪽에 $\int_Q (\operatorname{div} v)^2$을 더해야 두 변이 같습니다. 이 예에서 더할 값이 바로 $2\pi^2$입니다.
:::

## 확인 질문

:::check[2차원 방정식에 늘이는 항이 없는 까닭은 무엇인가?]
평면의 흐름을 3차원으로 보면 소용돌이도는 셋째 방향을 가리키고 속도는 셋째 좌표에 따르지 않습니다. 그래서 $(\omega \cdot \nabla)u = \omega\,\partial_3u = 0$입니다.
:::

:::check[오일러 방정식의 2차원 주기해에서 소용돌이도의 적분은 어떻게 변하는가?]
$\int_Q \omega^2$은 변하지 않습니다. (2)의 계산에서 $\nu = 0$으로 두면 오른쪽이 $0$입니다. 점성이 있을 때만 소용돌이도가 옅어집니다.
:::
