---
title: 점성 충격파
title_en: Viscous Shock Profiles
aliases: [점성 충격파의 옆모습, 점성 이동파, 진행파 해, viscous shock profile, viscous shock wave, travelling wave]
kind: theorem
field: partial-differential-equations
msc: ["35L67", "35K55", "34C37"]
level: grad
summary: 작은 점성을 넣은 보존법칙에서 모양을 바꾸지 않고 일정한 빠르기로 움직이며 두 상수를 잇는 매끄러운 해를 찾는다. 그런 해는 충격파의 빠르기 조건이 성립하고 유량함수의 그래프가 두 점 사이에서 현의 한쪽에 떨어져 있을 때에만 있고, 평행이동을 빼면 하나이다. 점성을 없애면 충격파가 된다.
requires: [entropy-condition-for-shocks, autonomous-scalar-equation, equilibrium-and-stability, mean-value-theorem, intermediate-value-theorem, continuously-differentiable, hyperbolic-tangent-and-inverses, cole-hopf-transformation]
proof: full
sources:
  - ref: bressan-conservation-laws-past-and-future
    loc: "2절의 Definition 2.4 와 식 (2.20), 2항 Vanishing viscosity limits 와 식 (2.21) (p.8)"
    checked: original
    note: "출처는 연립 보존법칙의 충격파가 점성 해의 극한인 것과 리우의 조건이 같다는 것을 증명 없이 적고 문헌을 가리킨다. 방정식이 하나이면 (1)의 (ii)는 리우의 조건 (2.20)에서 사이의 값마다 등호를 뺀 것이다. 이 항목은 방정식이 하나일 때 모양을 바꾸지 않는 해만 다루고, 증명은 이 사이트에서 썼다."
  - ref: bec-khanin-burgers-turbulence
    loc: "7.3절, 식 (7.20), (7.21)과 그 앞 (p.42)"
    checked: original
    note: "버거스 방정식의 충격파 안쪽을 점성으로 나눈 변수로 확대하여 가장 큰 항의 방정식 (7.20)에서 쌍곡탄젠트의 모양을 얻는다. (3)의 식과 견주었고 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F : \mathbb{R} \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능]]하고 $\nu > 0$이며 $a$, $b$, $s$는 실수이고 $a \ne b$이다. 방정식
$$
\partial_2u + \partial_1(F(u)) = \nu\,\partial_1\partial_1u
$$
를 생각한다.

**점성 충격파.** 두 번 연속미분가능한 함수 $U : \mathbb{R} \to \mathbb{R}$가 다음 둘을 만족하면 $U$를 $a$에서 $b$로 가는, 빠르기 $s$의 ($F$와 $\nu$의) **점성 충격파**라 한다.

- $u(x, t) = U(x - st)$가 $\mathbb{R}^2$의 모든 점에서 위의 방정식을 만족한다.
- $\xi \to -\infty$일 때 $U(\xi) \to a$이고 $\xi \to \infty$일 때 $U(\xi) \to b$이다.

$a$와 $b$ 사이의 수란 두 수를 끝점으로 하는 열린구간의 원소이다. $(a, F(a))$와 $(b, F(b))$를 잇는 현을
$$
L(k) = F(a) + \frac{F(b) - F(a)}{b - a}(k - a)
$$
로 쓴다.

다음이 성립한다.

1. (**있을 조건**) $a$에서 $b$로 가는 빠르기 $s$의 점성 충격파가 있는 것은 정확히 다음 둘이 모두 성립할 때이다.
   - (i) $s(b - a) = F(b) - F(a)$
   - (ii) $a < b$이면 $a$와 $b$ 사이의 모든 $k$에서 $F(k) > L(k)$이고, $a > b$이면 그 모든 $k$에서 $F(k) < L(k)$이다.

   이 조건은 $\nu$에 따르지 않는다. $F$가 $a$와 $b$를 끝점으로 하는 닫힌구간에서 순볼록이면 (ii)는 $a > b$와 같은 말이다.
2. (모양과 유일성) (1)의 조건이 성립한다고 하자. 점성 충격파 $U$는 순증가($a < b$)이거나 순감소($a > b$)이고, 값 전체는 $a$와 $b$ 사이의 수 전체이다. $a$와 $b$ 사이의 수 $c$마다 $U(0) = c$인 점성 충격파가 정확히 하나 있다. 두 점성 충격파는 서로 평행이동한 것이다.
3. (**버거스 방정식**) $F(s) = \tfrac12s^2$이면 $a > b$일 때에만 점성 충격파가 있고, 빠르기는 $s = \tfrac{a + b}{2}$이며 $U(0) = \tfrac{a + b}{2}$인 것은
   $$
   \begin{aligned}
   U(\xi) &= \frac{a + b}{2} \\
   &\quad - \frac{a - b}{2}\tanh\Bigl(\frac{(a - b)\xi}{4\nu}\Bigr)
   \end{aligned}
   $$
   이다.
4. (점성이 사라지는 극한) (1)의 조건이 성립하고 $U_1$이 $\nu = 1$일 때의 점성 충격파라 하자. 점성이 $\nu$일 때 $U_1(\xi/\nu)$는 점성 충격파이다. $u_\nu(x, t) = U_1((x - st)/\nu)$라 하고, $S(x, t)$를 $x < st$에서 $a$, $x \ge st$에서 $b$라 하자.
   - (i) $x \ne st$이면 $\nu \to 0$일 때 $u_\nu(x, t) \to S(x, t)$이고, 모든 $R > 0$에서
     $$
     \begin{aligned}
     &\sup_{t \in \mathbb{R}} \int_{-R}^{R} |u_\nu(x, t) \\
     &\qquad - S(x, t)|\,dx \to 0
     \end{aligned}
     $$
     이다.
   - (ii) $F'(a) \ne s$이고 $F'(b) \ne s$이면 $C = \int_{-\infty}^{\infty} |U_1(\xi) - S(\xi, 0)|\,d\xi$는 유한하고, 모든 $t$에서 $\int_{-\infty}^{\infty} |u_\nu(x, t) - S(x, t)|\,dx = C\nu$이다. (3)의 $U$에서는 $C = 4\ln 2$이다.
:::

:::english
Let $F : \mathbb{R} \to \mathbb{R}$ be continuously differentiable, $\nu > 0$, and let $a$, $b$, $s$ be real with $a \ne b$. Consider $\partial_2u + \partial_1(F(u)) = \nu\,\partial_1\partial_1u$.

**Viscous shock profile.** A twice continuously differentiable $U : \mathbb{R} \to \mathbb{R}$ is called a **viscous shock profile** (of $F$ and $\nu$) from $a$ to $b$ with speed $s$ if $u(x, t) = U(x - st)$ satisfies the equation at every point of $\mathbb{R}^2$, and $U(\xi) \to a$ as $\xi \to -\infty$ and $U(\xi) \to b$ as $\xi \to \infty$.

A number between $a$ and $b$ means an element of the open interval with these endpoints. Write $L(k) = F(a) + \frac{F(b) - F(a)}{b - a}(k - a)$ for the chord joining $(a, F(a))$ and $(b, F(b))$. The following hold.

1. (**Existence**) A viscous shock profile from $a$ to $b$ with speed $s$ exists exactly when both of the following hold: (i) $s(b - a) = F(b) - F(a)$; (ii) for all $k$ between $a$ and $b$, $F(k) > L(k)$ if $a < b$, and $F(k) < L(k)$ if $a > b$. The condition does not depend on $\nu$. If $F$ is strictly convex on the closed interval with endpoints $a$ and $b$, (ii) is equivalent to $a > b$.
2. (Shape and uniqueness) Assume the conditions of (1). A viscous shock profile $U$ is strictly increasing (if $a < b$) or strictly decreasing (if $a > b$), and its values are exactly the numbers between $a$ and $b$. For every $c$ between $a$ and $b$ there is exactly one viscous shock profile with $U(0) = c$. Any two viscous shock profiles are translates of each other.
3. (**Burgers' equation**) If $F(s) = \tfrac12s^2$, a viscous shock profile exists only for $a > b$, its speed is $s = \tfrac{a + b}{2}$, and the one with $U(0) = \tfrac{a + b}{2}$ is $U(\xi) = \frac{a + b}{2} - \frac{a - b}{2}\tanh\bigl(\frac{(a - b)\xi}{4\nu}\bigr)$.
4. (Vanishing viscosity) Assume the conditions of (1) and let $U_1$ be a viscous shock profile for $\nu = 1$. For viscosity $\nu$, $U_1(\xi/\nu)$ is a viscous shock profile. Put $u_\nu(x, t) = U_1((x - st)/\nu)$, and let $S(x, t)$ be $a$ for $x < st$ and $b$ for $x \ge st$. (i) If $x \ne st$, then $u_\nu(x, t) \to S(x, t)$ as $\nu \to 0$, and $\sup_{t \in \mathbb{R}} \int_{-R}^R |u_\nu(x, t) - S(x, t)|\,dx \to 0$ for every $R > 0$. (ii) If $F'(a) \ne s$ and $F'(b) \ne s$, then $C = \int_{-\infty}^{\infty} |U_1(\xi) - S(\xi, 0)|\,d\xi$ is finite and $\int_{-\infty}^{\infty} |u_\nu(x, t) - S(x, t)|\,dx = C\nu$ for all $t$. For the $U$ of (3), $C = 4\ln 2$.
:::

## 직관

충격파는 값이 한 점에서 뛰는 해입니다. 실제의 물이나 공기에는 작은 점성이 있어 정말로 뛰지는 않고, 아주 좁은 곳에서 급하게 변합니다. 그 좁은 곳을 확대해서 보면 무엇이 보일까요? 두 힘이 맞섭니다. 비선형 항은 그래프를 가파르게 하고 점성은 눕힙니다. 둘이 균형을 이루면 모양이 변하지 않은 채 움직입니다.

모양이 변하지 않는다는 조건을 넣으면 편미분방정식이 상미분방정식이 되고, 한 번 적분되어
$$
\nu U' = F(U) - L(U)
$$
라는 일계 방정식이 남습니다. 오른쪽은 유량함수의 그래프가 현보다 얼마나 위에 있는가입니다. $U$가 $a$에서 $b$로 올라가려면 그 사이에서 오른쪽이 늘 양수여야 합니다. 한 점이라도 $0$이면 $U$는 거기서 멈추고 더 나아가지 못합니다.

이것은 [[entropy-condition-for-shocks|충격파의 엔트로피 조건]]의 올레이닉 조건과 거의 같습니다. 다른 점은 등호뿐입니다. 올레이닉 조건은 현에 닿는 것을 허락하지만 점성 충격파는 허락하지 않습니다.

:::figure{name="viscous-shock-profile" alt="위 그림은 포물선 모양의 유량함수와 a = 1, b = −1을 잇는 현이고 그 사이의 틈을 세로선으로 표시했다. 아래 그림은 1에서 −1로 매끄럽게 내려가는 점성 충격파와 점선으로 그린 계단이며 둘 사이를 칠했다."}
버거스 방정식의 점성 충격파 (3)입니다. 위 그림에서 세로선은 그래프가 현보다 얼마나 아래에 있는지를 나타내고, 아래 그림의 $U$는 높이 $k$를 지날 때 기울기 $\frac{1}{\nu}(F(k) - L(k))$로 내려갑니다. 점성 $\nu$를 줄이면 $U$가 점선의 계단에 다가가고 그림 밖까지 합친 둘 사이의 넓이 $4\nu\ln 2$도 줄어듭니다. $a$와 $b$는 기울기를 바꾸지만 이 넓이는 바꾸지 않습니다. $a < b$로 두면 점성 충격파가 없습니다.
:::

## 증명

:::idea
방정식을 한 번 적분해 자율 방정식 $U' = g(U)$로 바꾼다. $a$와 $b$는 $g$의 근이고, 그 사이에 다른 근이 없을 때에만 $a$에서 $b$로 가는 해가 있다. $g$의 식이 현과의 차이므로 조건이 그대로 읽힌다.
:::

:::hint
$U$가 수렴하고 $U'$도 수렴하면 $U'$의 극한은 $0$입니다. 이것으로 적분상수를 정하세요.
:::

:::proof
$U$가 두 번 연속미분가능하면 $u(x, t) = U(x - st)$가 방정식을 만족하는 것은 $-sU' + (F \circ U)' = \nu U''$과 같은 말이고, 그것은 $\nu U' - F(U) + sU$가 상수라는 것과 같은 말이다.
$$
g(y) = \frac{F(y) - F(a) - s(y - a)}{\nu}
$$
로 둔다. $g$는 연속미분가능하고 $g(a) = 0$이다. 그러므로 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)와 [[autonomous-scalar-equation|한 변수 자율 방정식]]을 $J = \mathbb{R}$에서 쓸 수 있다.

**1의 필요성과 2의 모양.** $U$가 점성 충격파이고 $\nu U' - F(U) + sU$의 상수 값이 $C_0$이라 하자. $\xi \to \pm\infty$일 때 $U$가 수렴하므로 $U'$도 수렴한다. 그 극한은 $0$이다. $0$이 아니면 [[mean-value-theorem|평균값 정리]]에 의해 $|U(\xi + 1) - U(\xi)|$가 $0$으로 가지 않기 때문이다. 따라서 $C_0 = sa - F(a) = sb - F(b)$이다. 이것이 (i)이고, $U' = g(U)$이며 $g(b) = 0$이다.

$U$는 상수함수가 아니다. $g(k) = 0$인 $k$의 값을 $U$가 어느 점에서 가지면, 상수함수 $k$도 같은 초깃값의 해이므로 그 항목의 (1)의 (ii)를 점을 옮겨 쓰면($U$를 평행이동해도 해이다) $U$는 상수 $k$이다. 그러므로 $U$는 $g$의 근을 값으로 갖지 않는다. $U$는 $a$와 $b$로 가므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $a$와 $b$ 사이의 모든 수를 값으로 갖고, 따라서 $a$와 $b$ 사이에는 $g$의 근이 없다. $U$의 값에는 $a$와 $b$가 없으므로 같은 정리에 의해 $U$의 값 전체는 $a$와 $b$ 사이의 수 전체이다. $g$는 그 사이에서 부호가 일정하므로 $U' = g(U)$의 부호도 일정하고, $U$가 $a$에서 $b$로 가므로 $a < b$이면 양수, $a > b$이면 음수이다. (i)에 의해 $\nu g(k) = F(k) - L(k)$이므로 이것이 (ii)이다.

**1의 충분성과 2의 나머지.** (i), (ii)가 성립하고 $c$가 $a$와 $b$ 사이의 수라 하자. $a < b$라 하자. $a$와 $b$ 사이에서 $g > 0$이고 $g(a) = g(b) = 0$이다. 자율 방정식의 (2)에 의해 $y' = g(y)$, $y(0) = c$의 최대 해 $U$는 $[0, \infty)$에서 정해지고 $\infty$에서 $b$로 수렴한다. $y' = -g(y)$에 (4)의 (i)을 쓰고 변수의 부호를 바꾸면 $U$는 $(-\infty, 0]$에서도 정해지고 $-\infty$에서 $a$로 수렴한다. $U' = g(U)$는 연속미분가능하므로 $U$는 두 번 연속미분가능하고, 점성 충격파이다. $a > b$인 경우는 (2)와 (4)의 역할을 바꾸면 된다.

$U(0) = c$인 다른 점성 충격파도 $U' = g(U)$를 만족하므로 해의 유일성에 의해 같다. $V$가 점성 충격파이면 $V(\xi_0) = c$인 $\xi_0$이 있고, $V$를 $\xi_0$만큼 옮긴 것은 $0$에서 값 $c$를 가지므로 $U$와 같다. (1)의 마지막 문장은, 순볼록이면 $a$와 $b$ 사이에서 $F < L$이기 때문이다.

**3의 증명.** $F$는 순볼록이므로 (1)에 의해 $a > b$일 때에만 있고 $s = \tfrac{a + b}{2}$이다. $\delta = \tfrac{a - b}{2}$, $\tau = \tanh\bigl(\tfrac{\delta\xi}{2\nu}\bigr)$라 하면 식의 $U$는 $\tfrac{a + b}{2} - \delta\tau$이다. [[hyperbolic-tangent-and-inverses|쌍곡탄젠트]]의 (3)에 의해
$$
\begin{aligned}
\nu U' &= -\frac{\delta^2}{2}(1 - \tau^2), \\
\nu g(U) &= \tfrac12(U - a)(U - b) \\
&= \tfrac12\bigl(-\delta(1 + \tau)\bigr)\bigl(\delta(1 - \tau)\bigr)
\end{aligned}
$$
로 같다. $\xi \to \mp\infty$일 때 $\tau \to \mp1$이므로 극한은 $a$, $b$이다.

**4의 증명.** $U_\nu(\xi) = U_1(\xi/\nu)$이면 $\nu U_\nu'(\xi) = U_1'(\xi/\nu)$이므로 $\nu U_\nu' = F(U_\nu) - L(U_\nu)$이다. 따라서 점성이 $\nu$일 때의 점성 충격파이다.

(i) $x < st$이면 $\tfrac{x - st}{\nu} \to -\infty$이므로 $u_\nu(x, t) \to a$이고, $x > st$이면 $b$로 간다. $\varepsilon > 0$이라 하자. $|\xi| \ge \xi_0$에서 $|U_1(\xi) - S(\xi, 0)| \le \varepsilon$인 $\xi_0$을 잡는다. $|x - st| \ge \nu\xi_0$인 $x$에서 $|u_\nu - S| \le \varepsilon$이고 나머지 $x$의 구간은 길이가 $2\nu\xi_0$이므로, 적분은 $t$에 상관없이 $2R\varepsilon + 2\nu\xi_0|a - b|$ 이하이다.

(ii) $g_1$을 $\nu = 1$일 때의 $g$라 하자. $g_1(a) = 0$이고 $g_1'(a) = F'(a) - s \ne 0$이므로, $a$ 가까이의 $y$에서 $|g_1(y)| \ge \tfrac12|g_1'(a)||y - a|$이다. 따라서 어떤 $\xi_1$에 대하여 $\xi \le \xi_1$이면 $|U_1(\xi) - a| \le \tfrac{2}{|g_1'(a)|}|U_1'(\xi)|$이다. $U_1$은 단조이므로 $\int_{-\infty}^{\xi_1} |U_1'| = |U_1(\xi_1) - a|$이고, $(-\infty, \xi_1]$에서의 적분은 유한하다. $b$ 쪽도 같다. $x = st + \nu\xi$로 바꾸면 적분은 $C\nu$이다.

(3)의 $U$에서 $\nu = 1$이면 $\xi > 0$에서 $|U - b| = \delta(1 - \tanh\tfrac{\delta\xi}{2})$이고 왼쪽은 대칭이므로, $z = \tfrac{\delta\xi}{2}$로 바꾸면
$$
\begin{aligned}
C &= 2\int_0^\infty \delta\Bigl(1 - \tanh\frac{\delta\xi}{2}\Bigr)d\xi \\
&= 4\int_0^\infty (1 - \tanh z)\,dz
\end{aligned}
$$
이다. $z - \ln\cosh z$는 $1 - \tanh z$의 원시함수이고 $0$에서 $0$, $z \to \infty$일 때 $\ln 2$로 가므로 $C = 4\ln 2$이다.
:::

## 예시와 반례

:::example[버거스 충격파의 너비]
$a = 1$, $b = -1$이면 $s = 0$이고 $U(\xi) = -\tanh\tfrac{\xi}{2\nu}$입니다. [[cole-hopf-transformation|콜–호프 변환]]의 예에서 지수함수 둘의 합으로 얻은 해와 같습니다. $\nu = 0.01$이면 $|x| \ge 0.06$에서 이미 $|U|$가 $\tanh 3 \approx 0.995$보다 큽니다. 도약의 크기 $a - b$가 클수록 너비 $\tfrac{4\nu}{a - b}$는 좁습니다. 큰 충격파가 더 날카롭습니다. 그런데도 계단과의 사이의 넓이 $4\nu\ln 2$는 도약의 크기와 상관없습니다.
:::

:::example[빠르기가 끝의 특성속도와 같은 충격파]
$F(s) = s^3 - s^2$, $a = 1$, $b = 0$이라 합시다. $F(1) = F(0) = 0$이므로 $s = 0$이고 $L = 0$입니다. $0 < k < 1$에서 $F(k) = -k^2(1 - k) < 0$이므로 점성 충격파가 있습니다. 그런데 $F'(0) = 0 = s$라서 (4)의 (ii)의 가정이 깨집니다. $U$가 $0$에 가까우면 $\nu U' \approx -U^2$이므로 $U$는 $\tfrac{\nu}{\xi}$쯤으로만 줄고, 계단과의 사이의 넓이는 무한합니다. (i)은 이 경우에도 성립합니다.
:::

:::counterexample[엔트로피 조건은 맞지만 점성 충격파가 없는 경우]
$F(s) = -s^2(1 - s^2)$, $a = 1$, $b = -1$이라 합시다. $F(\pm1) = 0$이므로 빠르기는 $0$이고 $L = 0$입니다. 사이의 모든 $k$에서 $F(k) \le 0$이므로 올레이닉 조건이 성립하고, 계단은 엔트로피 해입니다. 그러나 $F(0) = 0$으로 등호가 되는 $k = 0$이 있어 점성 충격파는 없습니다. $1$에서 내려오는 해는 $0$에 가까워질 뿐 지나가지 못합니다. $1$에서 $0$으로 가는 것과 $0$에서 $-1$로 가는 것은 따로 있습니다.
:::

## 확인 질문

:::check[버거스 방정식에서 올라가는 계단 a < b를 매끄럽게 한 이동파가 없는 까닭을 그래프로 말하면 무엇인가?]
$\tfrac12s^2$의 그래프는 현보다 아래에 있으므로 $\nu U' = F(U) - L(U) < 0$입니다. $a$와 $b$ 사이에서 $U$는 내려가기만 하므로 작은 $a$에서 큰 $b$로 올라갈 수 없습니다. 올라가는 계단의 해는 희박파이고, 희박파는 시간이 지나며 넓어지므로 모양이 그대로인 해가 아닙니다.
:::

:::check[ν를 반으로 줄이면 점성 충격파의 그래프는 어떻게 변하는가?]
(4)에 의해 $U_1(\xi/\nu)$이므로 가로로만 반으로 줄어듭니다. 높이는 그대로이고, 가장 가파른 곳의 기울기는 두 배가 됩니다. 버거스 방정식이면 그 기울기의 크기는 $\tfrac{(a - b)^2}{8\nu}$입니다.
:::
