---
title: 계수가 변하는 1차원 파동방정식
title_en: The One-Dimensional Wave Equation with Variable Coefficients
aliases: [변수 계수 파동방정식, 불균질한 줄의 진동, 주행 시간, 변하는 속도의 파동방정식, wave equation with variable coefficients, variable wave speed, travel time]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L15", "35B30"]
level: grad
summary: 밀도와 탄성이 자리마다 다른 줄의 파동방정식에서 특성곡선을 주행 시간으로 적고, 특성곡선으로 둘러싸인 곳의 에너지를 어림해 해의 유일성과 의존 영역을 증명한다. 속도가 자리마다 다른 n차원 파동방정식에서도 파동이 속도의 상한보다 빨리 퍼지지 않는다는 것을 보인다.
requires: [partial-differential-equation, symmetry-of-mixed-partial-derivatives, derivative-of-inverse-function, inverse-of-strictly-monotone-function, derivative-and-monotonicity, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, leibniz-integral-rule, chain-rule-for-total-derivative, continuous-partials-imply-differentiable, continuous-on-compact-is-uniformly-continuous, gronwall-inequality, iterated-integrals-on-a-box, cauchy-schwarz-inequality, laws-of-exponential-function, natural-logarithm]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.7.1절 The model PDE with a variable coefficient, 식 (2.42) (p.161); 2.7.7절 A more general PDE model with variable coefficients, 식 (2.58) (p.166); 2.14.1절 Waves on a string, 식 (2.124) (p.219)"
    checked: original
    note: "방정식의 꼴은 두 식에서 왔다. 출처는 q(x) = c(x)² 로 두고 차분법을 세우며, 밀도 ϱ(x) 를 곱한 꼴은 밀도가 변하는 막대의 탄성파에서 나온다고 적는다. (2.124)는 밀도가 자리마다 다르고 장력이 상수인 줄의 방정식이다. 이 항목은 0차항 −qu 를 더했고(출처의 q 가 아니다), 진술 (1)–(5)와 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Uniqueness of the Solution 절, wave_equ_Rn.tex:85–245"
    checked: original
    note: "상수 속도에서 거꾸로 선 원뿔의 단면 위의 에너지를 미분해 유일성을 보이는 길이다. 증명 (2), (3)은 이 생각을 특성곡선 사이의 구간에 옮긴 것이고, (4)는 원뿔 대신 원뿔 밖에서 0 인 함수를 곱해 적분한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J$는 공집합이 아닌 열린구간이고 $x_0 \in J$이다. $\rho, q : J \to \mathbb{R}$는 연속, $p : J \to \mathbb{R}$는 연속미분가능하며 $J$에서 $\rho > 0$, $p > 0$이다. $0 < T \le \infty$이고
$$
\begin{aligned}
E &= \{(x, t) : x \in J,\ 0 \le t < T\}, \\
E^\circ &= \{(x, t) : x \in J,\ 0 < t < T\}
\end{aligned}
$$
라 하자. $\partial_t$는 마지막 변수인 시각에 대한 편도함수 $\partial_2$의 다른 이름이다. 함수 $h : E \to \mathbb{R}$에 대하여 방정식
$$
\begin{aligned}
\rho\,\partial_t\partial_t u &= \partial_1(p\,\partial_1 u) \\
&\quad - qu + h
\end{aligned} \qquad (\ast)
$$
을 생각한다. $\rho$는 밀도, $p$는 탄성에 해당하고, $c(x) = \sqrt{p(x)/\rho(x)}$를 $x$에서의 **전파 속도**라 한다. 이 항목의 해는 **처음까지 연속미분가능한 해**이다. 곧 $u : E \to \mathbb{R}$가 연속이고, $E^\circ$에서 두 번 연속미분가능하며 $(\ast)$를 만족하고, $\partial_1 u$와 $\partial_t u$가 $E$의 연속함수로 늘어난다. 늘인 함수도 $\partial_1 u$, $\partial_t u$로 쓴다.

**주행 시간.** $J$에서
$$
\tau(x) = \int_{x_0}^{x} \frac{ds}{c(s)}
$$
로 정한 $\tau$를 ($x_0$에서 잰) **주행 시간**(travel time)이라 한다. $\tau$는 순증가이고 연속미분가능하다. $Y = \tau(J)$는 열린구간이고, $\tau : J \to Y$의 역함수를 $X : Y \to J$라 하면 $X$는 연속미분가능하며 $X' = c \circ X$이다.

다음이 성립한다.

1. (**특성곡선**) $y \in Y$이고 $A$가 점을 둘 이상 갖고 $0$을 원소로 갖는 구간이며 $x : A \to J$가 $x(0) = X(y)$인 미분가능한 함수라 하자. 모든 $t \in A$에서 $x'(t) = c(x(t))$인 것은 정확히 모든 $t \in A$에서 $\tau(x(t)) = y + t$일 때, 곧 $x(t) = X(y + t)$일 때이다. 모든 $t$에서 $x'(t) = -c(x(t))$인 것은 정확히 모든 $t$에서 $x(t) = X(y - t)$일 때이다.
2. (**특성곡선 사이의 에너지**) $y_1 < y_2$가 $Y$의 원소이고 $t_0 = (y_2 - y_1)/2$라 하자. $0 \le t < \min\{t_0, T\}$에서
   $$
   \begin{aligned}
   N_t &= [X(y_1 + t),\ X(y_2 - t)], \\
   e &= \tfrac12\rho\,(\partial_t u)^2 + \tfrac12 p\,(\partial_1 u)^2
   \end{aligned}
   $$
   로 두자. $u$가 $(\ast)$의 해이고 $h$가 연속이라 하자.
   - (i) $q = 0$, $h = 0$이면 $\int_{N_t} e(x, t)\,dx$는 $t$의 단조감소함수이다.
   - (ii) $N_0$에서 $|q| \le M$, $\rho \ge \rho_0 > 0$인 실수 $M$, $\rho_0$을 잡고 $K = (2 + M)\max\{1, 1/\rho_0\}$, $\Psi(t) = \int_{N_t}\bigl(e + \frac12u^2\bigr)(x, t)\,dx$라 하면
     $$
     \begin{aligned}
     &\Psi(t) \le e^{Kt}\Bigl(\Psi(0) \\
     &\ + \tfrac12\int_0^t\Bigl(\int_{N_s} h^2\,dx\Bigr)ds\Bigr)
     \end{aligned}
     $$
     이다.
3. (**의존 영역과 유일성**) $h : E \to \mathbb{R}$는 아무 함수이고 $u$, $\tilde{u}$가 $(\ast)$의 해라 하자.
   - (i) $x_* \in J$, $0 < t_* < T$이고 $\tau(x_*) - t_*$와 $\tau(x_*) + t_*$가 모두 $Y$의 원소라 하자. $|\tau(y) - \tau(x_*)| \le t_*$인 모든 $y \in J$에서 $u(y, 0) = \tilde{u}(y, 0)$, $\partial_t u(y, 0) = \partial_t\tilde{u}(y, 0)$이면, $0 \le t \le t_*$이고 $|\tau(x) - \tau(x_*)| \le t_* - t$인 모든 $(x, t)$에서 $u(x, t) = \tilde{u}(x, t)$이다. 특히 $u(x_*, t_*) = \tilde{u}(x_*, t_*)$이다.
   - (ii) $Y = \mathbb{R}$이고 $J$의 모든 점에서 $u(\cdot, 0) = \tilde{u}(\cdot, 0)$, $\partial_t u(\cdot, 0) = \partial_t\tilde{u}(\cdot, 0)$이면 $E$에서 $u = \tilde{u}$이다.
4. (**여러 차원에서의 속도의 상한**) $n$이 자연수, $c : \mathbb{R}^n \to \mathbb{R}$가 연속이고 모든 $x$에서 $0 < c(x) \le c_1$이라 하자. $u$는 $\{(x, t) : x \in \mathbb{R}^n,\ 0 \le t < T\}$에서 연속이고 $0 < t < T$에서 두 번 연속미분가능하며 $\partial_t\partial_t u = c(x)^2\operatorname{lap} u$를 만족하고, 일계 편도함수가 모두 $t = 0$까지 연속으로 늘어난다고 하자. 여기서 $\partial_t = \partial_{n+1}$이고 $\operatorname{lap}$은 공간 변수 $n$개에 대한 것이다.
   - (i) $z \in \mathbb{R}^n$, $0 < t_0 < T$이고 $\lVert x - z \rVert \le c_1t_0$인 모든 $x$에서 $u(x, 0) = \partial_t u(x, 0) = 0$이면, $0 \le t \le t_0$이고 $\lVert x - z \rVert \le c_1(t_0 - t)$인 모든 $(x, t)$에서 $u(x, t) = 0$이다.
   - (ii) $r_0 \ge 0$이고 $\lVert x \rVert > r_0$인 모든 $x$에서 $u(x, 0) = \partial_t u(x, 0) = 0$이면, $\lVert x \rVert > r_0 + c_1t$인 곳에서 $u(x, t) = 0$이다.
5. (**끝이 있는 구간의 에너지**) $a < b$가 $J$의 원소이고, $v : [a, b] \times [0, T) \to \mathbb{R}$가 연속이며 $(a, b) \times (0, T)$에서 두 번 연속미분가능하고 $h = 0$인 $(\ast)$를 만족하며, $\partial_1 v$와 $\partial_t v$가 $[a, b] \times [0, T)$의 연속함수로 늘어난다고 하자. 두 끝 $x = a$, $x = b$ 각각에서, 모든 $t$에 대하여 $v(x, t) = 0$이거나 모든 $t$에 대하여 $p(x)\,\partial_1 v(x, t) = 0$이면
   $$
   \begin{aligned}
   \int_a^b \Bigl(&\tfrac12\rho\,(\partial_t v)^2 + \tfrac12p\,(\partial_1 v)^2 \\
   &+ \tfrac12q\,v^2\Bigr)(x, t)\,dx
   \end{aligned}
   $$
   는 $t \in [0, T)$에 따라 변하지 않는다.
:::

:::english
Let $J$ be a nonempty open interval and $x_0 \in J$. Let $\rho, q : J \to \mathbb{R}$ be continuous and $p : J \to \mathbb{R}$ continuously differentiable, with $\rho > 0$ and $p > 0$ on $J$. Let $0 < T \le \infty$ and
$$
\begin{aligned}
E &= \{(x, t) : x \in J,\ 0 \le t < T\}, \\
E^\circ &= \{(x, t) : x \in J,\ 0 < t < T\}.
\end{aligned}
$$
We write $\partial_t$ for the partial derivative $\partial_2$ in the last variable, time. For a function $h : E \to \mathbb{R}$ consider
$$
\begin{aligned}
\rho\,\partial_t\partial_t u &= \partial_1(p\,\partial_1 u) \\
&\quad - qu + h.
\end{aligned} \qquad (\ast)
$$
Here $\rho$ plays the role of a density and $p$ of an elastic modulus, and $c(x) = \sqrt{p(x)/\rho(x)}$ is called the **speed of propagation** at $x$. Solutions in this entry are **continuously differentiable up to the initial time**: $u : E \to \mathbb{R}$ is continuous, is twice continuously differentiable and satisfies $(\ast)$ on $E^\circ$, and $\partial_1 u$, $\partial_t u$ extend to continuous functions on $E$, denoted by the same symbols.

**Travel time.** The function
$$
\tau(x) = \int_{x_0}^{x} \frac{ds}{c(s)}
$$
on $J$ is called the **travel time** (measured from $x_0$). It is strictly increasing and continuously differentiable. $Y = \tau(J)$ is an open interval, and the inverse $X : Y \to J$ of $\tau : J \to Y$ is continuously differentiable with $X' = c \circ X$.

The following hold.

1. (**Characteristic curves**) Let $y \in Y$, let $A$ be an interval with at least two points containing $0$, and let $x : A \to J$ be a differentiable function with $x(0) = X(y)$. Then $x'(t) = c(x(t))$ for all $t \in A$ if and only if $\tau(x(t)) = y + t$ for all $t \in A$, that is, $x(t) = X(y + t)$. And $x'(t) = -c(x(t))$ for all $t$ if and only if $x(t) = X(y - t)$ for all $t$.
2. (**Energy between characteristics**) Let $y_1 < y_2$ be elements of $Y$ and $t_0 = (y_2 - y_1)/2$. For $0 \le t < \min\{t_0, T\}$ put
   $$
   \begin{aligned}
   N_t &= [X(y_1 + t),\ X(y_2 - t)], \\
   e &= \tfrac12\rho\,(\partial_t u)^2 + \tfrac12 p\,(\partial_1 u)^2.
   \end{aligned}
   $$
   Let $u$ be a solution of $(\ast)$ with $h$ continuous.
   - (i) If $q = 0$ and $h = 0$, then $\int_{N_t} e(x, t)\,dx$ is a decreasing function of $t$.
   - (ii) Let $M$, $\rho_0$ be real numbers with $|q| \le M$ and $\rho \ge \rho_0 > 0$ on $N_0$, and put $K = (2 + M)\max\{1, 1/\rho_0\}$ and $\Psi(t) = \int_{N_t}\bigl(e + \frac12u^2\bigr)(x, t)\,dx$. Then
     $$
     \begin{aligned}
     &\Psi(t) \le e^{Kt}\Bigl(\Psi(0) \\
     &\ + \tfrac12\int_0^t\Bigl(\int_{N_s} h^2\,dx\Bigr)ds\Bigr).
     \end{aligned}
     $$
3. (**Domain of dependence and uniqueness**) Let $h : E \to \mathbb{R}$ be any function and let $u$, $\tilde{u}$ be solutions of $(\ast)$.
   - (i) Let $x_* \in J$ and $0 < t_* < T$, and suppose that $\tau(x_*) - t_*$ and $\tau(x_*) + t_*$ both belong to $Y$. If $u(y, 0) = \tilde{u}(y, 0)$ and $\partial_t u(y, 0) = \partial_t\tilde{u}(y, 0)$ for all $y \in J$ with $|\tau(y) - \tau(x_*)| \le t_*$, then $u(x, t) = \tilde{u}(x, t)$ for all $(x, t)$ with $0 \le t \le t_*$ and $|\tau(x) - \tau(x_*)| \le t_* - t$. In particular $u(x_*, t_*) = \tilde{u}(x_*, t_*)$.
   - (ii) If $Y = \mathbb{R}$ and $u(\cdot, 0) = \tilde{u}(\cdot, 0)$, $\partial_t u(\cdot, 0) = \partial_t\tilde{u}(\cdot, 0)$ on all of $J$, then $u = \tilde{u}$ on $E$.
4. (**Bound for the speed in several dimensions**) Let $n$ be a natural number and let $c : \mathbb{R}^n \to \mathbb{R}$ be continuous with $0 < c(x) \le c_1$ for all $x$. Let $u$ be continuous on $\{(x, t) : x \in \mathbb{R}^n,\ 0 \le t < T\}$, twice continuously differentiable with $\partial_t\partial_t u = c(x)^2\operatorname{lap} u$ for $0 < t < T$, and such that all first partial derivatives extend continuously to $t = 0$. Here $\partial_t = \partial_{n+1}$, and $\operatorname{lap}$ is taken in the $n$ space variables.
   - (i) Let $z \in \mathbb{R}^n$ and $0 < t_0 < T$. If $u(x, 0) = \partial_t u(x, 0) = 0$ for all $x$ with $\lVert x - z \rVert \le c_1t_0$, then $u(x, t) = 0$ for all $(x, t)$ with $0 \le t \le t_0$ and $\lVert x - z \rVert \le c_1(t_0 - t)$.
   - (ii) If $r_0 \ge 0$ and $u(x, 0) = \partial_t u(x, 0) = 0$ for all $x$ with $\lVert x \rVert > r_0$, then $u(x, t) = 0$ wherever $\lVert x \rVert > r_0 + c_1t$.
5. (**Energy on an interval with ends**) Let $a < b$ be elements of $J$. Let $v : [a, b] \times [0, T) \to \mathbb{R}$ be continuous, twice continuously differentiable on $(a, b) \times (0, T)$ and satisfy $(\ast)$ with $h = 0$ there, and suppose that $\partial_1 v$ and $\partial_t v$ extend to continuous functions on $[a, b] \times [0, T)$. Suppose that at each of the two ends $x = a$, $x = b$ either $v(x, t) = 0$ for all $t$ or $p(x)\,\partial_1 v(x, t) = 0$ for all $t$. Then
   $$
   \begin{aligned}
   \int_a^b \Bigl(&\tfrac12\rho\,(\partial_t v)^2 + \tfrac12p\,(\partial_1 v)^2 \\
   &+ \tfrac12q\,v^2\Bigr)(x, t)\,dx
   \end{aligned}
   $$
   does not depend on $t \in [0, T)$.
:::

## 직관

굵기가 자리마다 다른 줄을 생각합니다. 무거운 곳에서는 파동이 느리고 팽팽한 곳에서는 빠릅니다. 이런 줄에서 두 점이 얼마나 떨어져 있는지를 길이로 재면 파동이 언제 닿는지 알기 어렵습니다. 도로의 구간마다 제한 속도가 다를 때 거리보다 걸리는 시간을 보는 것과 같습니다. $\tau(x)$는 $x_0$에서 $x$까지 파동이 가는 데 걸리는 시간이고($x < x_0$이면 음수입니다), 이것으로 자리를 재면 특성곡선은 기울기가 $\pm1$인 직선이 됩니다.

상수 계수일 때는 달랑베르 공식이 의존 영역을 바로 보여 주었습니다. 여기에는 공식이 없으므로 에너지를 씁니다. 안쪽으로 좁혀 오는 두 특성곡선 사이의 에너지는 늘지 않습니다. 경계를 지나 들어올 수 있는 에너지의 빠르기 $|p\,\partial_1 u\,\partial_t u|$가, 경계가 속도 $c$로 에너지를 쓸어 내는 빠르기 $ce$를 넘지 못하기 때문입니다. 처음에 에너지가 없던 곳에는 끝까지 에너지가 없고, 이것이 유일성입니다.

(3)의 (ii)에 $Y = \mathbb{R}$이라는 조건이 붙는 까닭은 구간 $J$의 끝에 있습니다. $Y$가 위로 유계이면 파동이 유한한 시간에 $J$의 오른쪽 끝에 닿고, 거꾸로 그 끝에서 들어오는 파동도 있을 수 있습니다. 그러면 처음 값만으로 해가 정해지지 않습니다. $Y = \mathbb{R}$이면 $J$가 유계여도 끝에 닿는 데 무한한 시간이 걸리므로 경계 조건이 필요 없습니다.

## 증명

:::idea
에너지를 미분하면 안쪽의 항은 방정식에 의해 경계의 값으로 바뀌고, 그것을 특성곡선을 따라 줄어드는 구간의 몫이 누른다. 여러 차원에서는 줄어드는 공 대신 원뿔 밖에서 $0$인 함수를 곱해 상자 위에서 적분한다.
:::

:::hint
$\rho c = p/c = \sqrt{\rho p}$이다. $ce$와 $p\,|\partial_1 u\,\partial_t u|$를 산술평균과 기하평균으로 견준다.
:::

:::hint
(4)에서 $\partial_t\bigl(\frac12c^{-2}(\partial_t u)^2 + \frac12\lVert \operatorname{grad} u \rVert^2\bigr)$은 어떤 벡터장의 발산인가?
:::

:::proof
**주행 시간의 성질과 (1).** $1/c$는 양수인 연속함수이므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $\tau$는 연속미분가능하고 $\tau' = 1/c > 0$이다. 따라서 순증가이고([[derivative-and-monotonicity|도함수와 증가·감소]]), $Y$는 구간이다([[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (4)). $J$에 가장 큰 원소나 가장 작은 원소가 없으므로 $Y$에도 없고 $Y$는 열린구간이다. [[derivative-of-inverse-function|역함수의 미분]]의 (2)에 의해 $X$는 연속미분가능하고 $X'(y) = 1/\tau'(X(y)) = c(X(y))$이다.

(1)의 $x$에 대하여 $t$의 함수 $\tau(x(t))$의 미분계수는 $x'(t)/c(x(t))$이고 $\tau(x(0)) = y$이다. $x' = c(x)$이면 이 미분계수가 늘 $1$이므로 $\tau(x(t)) = y + t$이다. 거꾸로 $\tau(x(t)) = y + t$이면 미분해서 $x'(t) = c(x(t))$를 얻는다. 부호가 음수인 경우도 미분계수를 $-1$로 바꾸면 같다.

**$t = 0$에서의 값.** $u$가 처음까지 연속미분가능하다고 하자. $x, x' \in J$와 $0 < s < T$에서 $u(x, s) - u(x', s) = \int_{x'}^{x}\partial_1 u(r, s)\,dr$이다. $\partial_1 u$는 $x$와 $x'$ 사이의 닫힌구간과 작은 $[0, \delta]$의 곱에서 고르게 연속이므로([[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 위의 고른 연속]]의 (1)) $s \to 0^+$으로 보내면 $s = 0$에서도 이 식이 성립한다. 따라서 $u(\cdot, 0)$은 연속미분가능하고 그 도함수는 늘인 $\partial_1 u(\cdot, 0)$이다. 같은 방법으로 $u(x, t) - u(x, 0) = \int_0^t\partial_t u(x, s)\,ds$이다. 이 두 사실을 (가)라 부른다. (4)와 (5)의 함수에도, 끝점 $x = a$, $x = b$까지 포함해 같은 까닭으로 성립한다.

**(2).** $a_0 = X(y_1)$로 두고 $A(t) = X(y_1 + t)$, $B(t) = X(y_2 - t)$라 하자. $A' = c \circ A$, $B' = -c \circ B$이고 $t < t_0$이면 $A(t) < B(t)$이다.

*움직이는 구간의 적분.* $F : E \to \mathbb{R}$가 연속이면 $W(x, t) = \int_{a_0}^{x}F(r, t)\,dr$은 $E$에서 연속이다. 실제로 $(x', t')$이 $(x, t)$로 갈 때
$$
\begin{aligned}
&|W(x', t') - W(x, t)| \\
&\le \Bigl|\int_x^{x'} F(r, t')\,dr\Bigr| \\
&\quad + \Bigl|\int_{a_0}^{x}\bigl(F(r, t') - F(r, t)\bigr)dr\Bigr|
\end{aligned}
$$
이고, 첫 항은 $F$가 콤팩트 집합에서 유계이므로, 둘째 항은 고른 연속에 의해 $0$으로 간다. 그래서 $\int_{N_t}F(x, t)\,dx = W(B(t), t) - W(A(t), t)$는 $[0, \min\{t_0, T\})$에서 연속이다. 여기에 더해 $\partial_t F$가 $E^\circ$에서 있고 연속이면, [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)에 의해 $E^\circ$에서 $\partial_t W(x, t) = \int_{a_0}^{x}\partial_t F(r, t)\,dr$이고 이것도 연속이며, $\partial_1 W = F$이다. 편도함수가 연속이므로 $W$는 미분가능하고([[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 (3)), [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]에 의해 $0 < t < \min\{t_0, T\}$에서
$$
\begin{aligned}
&\frac{d}{dt}\int_{N_t} F(x, t)\,dx \\
&= \int_{N_t}\partial_t F(x, t)\,dx \\
&\quad - c(B(t))\,F(B(t), t) \\
&\quad - c(A(t))\,F(A(t), t)
\end{aligned} \qquad (1)
$$
이다.

*안쪽의 항.* $E^\circ$에서 $u$는 두 번 연속미분가능하므로 $\partial_t\partial_1 u = \partial_1\partial_t u$이고([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)), $(\ast)$에 의해
$$
\begin{aligned}
\partial_t e &= \rho\,\partial_t u\,\partial_t\partial_t u \\
&\quad + p\,\partial_1 u\,\partial_1\partial_t u \\
&= \partial_1(p\,\partial_1 u)\,\partial_t u \\
&\quad + p\,\partial_1 u\,\partial_1\partial_t u \\
&\quad + (h - qu)\,\partial_t u \\
&= \partial_1(p\,\partial_1 u\,\partial_t u) \\
&\quad + (h - qu)\,\partial_t u
\end{aligned} \qquad (2)
$$
이다.

*경계의 항.* $\sqrt{\rho p}\,c = p$이므로
$$
\begin{aligned}
ce &= \tfrac12c\bigl(\rho\,(\partial_t u)^2 + p\,(\partial_1 u)^2\bigr) \\
&\ge c\sqrt{\rho p}\,|\partial_t u\,\partial_1 u| \\
&= |p\,\partial_1 u\,\partial_t u|
\end{aligned} \qquad (3)
$$
이다.

*(i).* $\Phi(t) = \int_{N_t}e$라 하자. (1)과 (2)에 의해 $\Phi'(t)$는 $(p\,\partial_1 u\,\partial_t u - ce)$의 $(B(t), t)$에서의 값과 $(-p\,\partial_1 u\,\partial_t u - ce)$의 $(A(t), t)$에서의 값의 합이고, (3)에 의해 $0$ 이하이다. $\Phi$는 $t = 0$까지 연속이므로 단조감소이다.

*(ii).* $F = e + \frac12u^2$에 (1)을 쓴다. $\partial_t(\frac12u^2) = u\,\partial_t u$이고 경계에서 $-\frac12cu^2 \le 0$이 더해질 뿐이므로 $0 < t < \min\{t_0, T\}$에서
$$
\begin{aligned}
&\Psi'(t) \\
&\le \int_{N_t}\bigl((1 - q)u + h\bigr)\partial_t u\,dx \\
&\le \int_{N_t}\Bigl(\frac{1 + M}{2}u^2 \\
&\qquad + \frac{2 + M}{2}(\partial_t u)^2 + \frac12h^2\Bigr)dx
\end{aligned}
$$
이다. $N_t \subseteq N_0$이므로 $(\partial_t u)^2 \le \rho_0^{-1}\rho\,(\partial_t u)^2$이고, 따라서 $\Psi'(t) \le K\Psi(t) + \frac12\int_{N_t}h^2$이다. $0 < \varepsilon < t$에서 $\varepsilon$부터 $t$까지 적분하고 $\varepsilon \to 0$으로 보내면, 양쪽의 연속에 의해
$$
\begin{aligned}
\Psi(t) &\le \Psi(0) + \frac12\int_0^t\Bigl(\int_{N_s}h^2\,dx\Bigr)ds \\
&\quad + K\int_0^t\Psi(s)\,ds
\end{aligned}
$$
이다. 처음 두 항의 합은 $t$에 대해 단조증가이므로 [[gronwall-inequality|그론월 부등식]]의 (1)이 (ii)를 준다.

**(3).** *(i).* $w = u - \tilde{u}$는 $h = 0$인 $(\ast)$의 해이다. $y_1 = \tau(x_*) - t_*$, $y_2 = \tau(x_*) + t_*$로 두면 $t_0 = t_* < T$이고 $N_0$에서 $w(\cdot, 0) = 0$, $\partial_t w(\cdot, 0) = 0$이다. (가)에 의해 $\partial_1 w(\cdot, 0) = 0$이기도 하므로 $w$의 $\Psi$는 $\Psi(0) = 0$이고, (2)의 (ii)에 의해 $0 \le t < t_*$에서 $\Psi(t) = 0$이다. 피적분함수는 $0$ 이상인 연속함수이므로 $N_t$에서 $w(\cdot, t) = 0$이다. $|\tau(x) - \tau(x_*)| \le t_* - t$인 것은 정확히 $x \in N_t$일 때이므로 $t < t_*$인 경우가 증명되었다. $t = t_*$이면 점은 $(x_*, t_*)$ 하나이고 $w$의 연속에서 나온다.

*(ii).* $Y = \mathbb{R}$이면 $0 < t_* < T$인 모든 $(x_*, t_*)$가 (i)의 가정을 만족한다.

**(4).** *(i).* $0 < 2\delta < c_1t_0$인 $\delta$를 잡고 $t_1 = t_0 - 2\delta/c_1$이라 하자. $s \le -\delta$에서 $1$, $s \ge 0$에서 $0$, $-\delta \le s \le 0$에서 $(s/\delta)^2(3 + 2s/\delta)$인 함수를 $\eta$라 하자. $-\delta$와 $0$에서 값이 이어지고, 사이의 도함수 $6s(s + \delta)/\delta^3$은 양 끝에서 $0$이며 $0$ 이하이므로 $\eta$는 연속미분가능하고 단조감소이다. $-\delta < s < 0$에서 $\eta(s) > 0$이다.
$$
\psi(x, t) = \eta\bigl(\lVert x - z \rVert - c_1(t_0 - t)\bigr)
$$
라 하자. $0 \le t \le t_1$이고 $\lVert x - z \rVert \le \delta$이면 $\eta$의 인수가 $-\delta$ 이하여서 $\psi = 1$이므로, $\psi$는 $x = z$ 근처에서도 연속미분가능하다. $\psi(x, t) > 0$인 것은 정확히 $\lVert x - z \rVert < c_1(t_0 - t)$일 때이다.

$e = \frac12c^{-2}(\partial_t u)^2 + \frac12\lVert \operatorname{grad} u \rVert^2$이라 하자. $\operatorname{grad}$는 공간 변수의 것이다. $0 < t < T$에서 방정식과 혼합 편도함수의 대칭에 의해
$$
\begin{aligned}
\partial_t e &= \partial_t u\operatorname{lap} u + \sum_{i=1}^{n}\partial_i u\,\partial_i\partial_t u \\
&= \sum_{i=1}^{n}\partial_i(\partial_t u\,\partial_i u)
\end{aligned}
$$
이다. $x \ne z$에서 $\omega = (x - z)/\lVert x - z \rVert$라 하고 $\eta'$의 인수를 생략하면 $\partial_t\psi = c_1\eta'$, $\operatorname{grad}\psi = \eta'\omega$이므로
$$
\begin{aligned}
&\partial_t(\psi e) - \sum_{i=1}^{n}\partial_i(\psi\,\partial_t u\,\partial_i u) \\
&= \eta'\bigl(c_1e - \partial_t u\,\langle \operatorname{grad} u, \omega \rangle\bigr)
\end{aligned} \qquad (4)
$$
이다. $|\partial_t u\,\langle \operatorname{grad} u, \omega \rangle| \le |\partial_t u|\,\lVert \operatorname{grad} u \rVert \le ce \le c_1e$이고 $\eta' \le 0$이므로 (4)는 $0$ 이하이다. $x$가 $z$ 근처이면 $\psi$가 상수여서 (4)의 왼쪽은 $0$이다.

$R$을 $\lVert x - z \rVert \le c_1t_0$인 점을 모두 안쪽에 갖는 닫힌 상자라 하자. $0 < s < t \le t_1$일 때 (4)의 왼쪽은 $R$과 $[s, t]$를 이어 붙인 상자에서 연속이다. 이것을 적분한다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (2)–(4)에 의해 적분은 어느 좌표부터 해도 된다. $\partial_i(\psi\,\partial_t u\,\partial_i u)$의 적분은 $x_i$부터 하면 $R$의 면에서 $\psi = 0$이므로 $0$이고, $\partial_t(\psi e)$의 적분은 $t$부터 한다. 그래서
$$
\int_R (\psi e)(x, t)\,dx \le \int_R (\psi e)(x, s)\,dx
$$
이다. $\psi e$는 $R \times [0, t]$에서 고르게 연속이므로 $s \to 0^+$으로 보내면 $s = 0$에서도 성립한다. 가정과 (가)에 의해 $\lVert x - z \rVert < c_1t_0$에서 $\partial_t u(x, 0) = 0$, $\operatorname{grad} u(x, 0) = 0$이고 그 밖에서는 $\psi(x, 0) = 0$이므로 오른쪽은 $0$이다. $\psi e$는 $0$ 이상이고 연속이므로 $0 \le t \le t_1$, $\lVert x - z \rVert < c_1(t_0 - t)$에서 $e = 0$이고, 특히 $\partial_t u = 0$이다.

$t < t_0$인 모든 $t$에 대하여 $t \le t_1$이 되는 $\delta$가 있으므로 $\lVert x - z \rVert < c_1(t_0 - t)$인 모든 곳에서 $\partial_t u = 0$이다. 이런 $(x, t)$에서 선분 $\{(x, s) : 0 \le s \le t\}$는 같은 부등식을 만족하므로 (가)에 의해 $u(x, t) = u(x, 0) = 0$이다. 등호인 점과 $(z, t_0)$에서는 $u$의 연속에서 나온다.

*(ii).* $t = 0$이면 가정이다. $0 < t < T$이고 $\lVert x \rVert > r_0 + c_1t$이면, $\lVert y - x \rVert \le c_1t$인 $y$는 $\lVert y \rVert > r_0$을 만족한다. $z = x$, $t_0 = t$로 (i)을 쓰면 $u(x, t) = 0$이다.

**(5).** $(a, b) \times (0, T)$에서 (2)와 같은 계산으로, $e_q = \frac12\rho(\partial_t v)^2 + \frac12p(\partial_1 v)^2 + \frac12qv^2$은 $\partial_t e_q = \partial_1(p\,\partial_1 v\,\partial_t v)$를 만족한다. $a < \alpha < \beta < b$, $0 < s < t < T$라 하자. $[\alpha, \beta] \times [s, t]$에서 적분하면
$$
\begin{aligned}
&\int_\alpha^\beta e_q(x, t)\,dx - \int_\alpha^\beta e_q(x, s)\,dx \\
&= \int_s^t (p\,\partial_1 v\,\partial_t v)(\beta, r)\,dr \\
&\quad - \int_s^t (p\,\partial_1 v\,\partial_t v)(\alpha, r)\,dr
\end{aligned}
$$
이다. $e_q$와 $p\,\partial_1 v\,\partial_t v$는 콤팩트 집합 $[a, b] \times [0, t]$에서 고르게 연속이므로 $\alpha \to a$, $\beta \to b$, $s \to 0$으로 보내도 식이 성립한다. 끝에서 모든 $t$에 대하여 $v = 0$이면 (가)에 의해 그 끝에서 $\partial_t v = 0$이고, 다른 경우에는 $p\,\partial_1 v = 0$이다. 어느 쪽이든 오른쪽의 적분은 $0$이다.
:::

## 예시와 반례

:::example[끝에 닿지 않는 파동]
$J = (0, \infty)$에서 $\rho(x) = 1/x$, $p(x) = x$라 합시다. $c(x) = x$이고, $x_0 = 1$로 재면 $\tau(x) = \ln x$, $Y = \mathbb{R}$입니다. 왼쪽으로 가는 특성곡선은 $x(t) = e^{y - t}$이므로 $0$에 가까워질수록 느려져 $0$에 닿지 않습니다. 처음 값이 $[1, 2]$ 밖에서 $0$이면 시각 $t$의 해는 $[e^{-t}, 2e^t]$ 밖에서 $0$입니다. (3)의 (ii)에 의해 $x = 0$에서 아무 조건을 주지 않아도 해는 하나뿐입니다.
:::

:::example[두 지점 사이의 시간]
$J = (-1, \infty)$에서 $c(x) = 1 + x$이면 $x_0 = 0$으로 잰 주행 시간은 $\tau(x) = \ln(1 + x)$입니다. $x = 0$ 근처의 처음 값은 $x = 3$에 시각 $\ln 4$, 약 $1.386$이 되어야 영향을 줍니다. 속도의 평균 $5/2$로 거리 $3$을 나눈 $1.2$보다 늦습니다. 속도가 아니라 속도의 역수를 평균해야 하기 때문입니다.
:::

:::counterexample[끝에 닿는 구간에서 초깃값만 준 문제]
$J = (0, \infty)$, $\rho = p = 1$이면 $\tau(x) = x - x_0$이고 $Y \ne \mathbb{R}$입니다. $F(s)$를 $s > 0$에서 $s^3$, $s \le 0$에서 $0$이라 하면 $u(x, t) = F(t - x)$는 두 번 연속미분가능하고 $\partial_t\partial_t u = \partial_1\partial_1 u$를 만족하며, $x > 0$에서 $u(x, 0) = \partial_t u(x, 0) = 0$입니다. 그런데 $t > x$이면 $u(x, t) > 0$입니다. 끝 $x = 0$에서 들어온 파동이므로 처음 값으로는 막을 수 없습니다. (3)의 (i)은 이것과 어긋나지 않습니다. $t > x$인 점에서는 $\tau(x) - t$가 $Y$의 원소가 아닙니다.
:::

## 확인 질문

:::check[$J = (-1, \infty)$, $\rho(x) = (1 + x)^{-2}$, $p(x) = (1 + x)^2$일 때 $x = 0$에서 출발한 신호가 오른쪽으로 얼마든지 멀리 가는 데 걸리는 시간은 유한합니까? 처음 값만으로 해가 하나로 정해집니까?]
$c(x) = (1 + x)^2$이고 $\tau(x) = \int_0^x (1 + s)^{-2}\,ds = 1 - \frac{1}{1 + x}$입니다. $x$가 커질 때 $\tau(x)$는 $1$로 가므로 시각 $1$이 되기 전에 어떤 $x$라도 지나갑니다. $Y = (-\infty, 1)$이 $\mathbb{R}$이 아니므로 (3)의 (ii)를 쓸 수 없고, 실제로 하나로 정해지지 않습니다. 앞의 반례의 $F$로 $u(x, t) = F(\tau(x) + t - 1)$을 만들어 봅시다. $\rho = 1/c$, $p = c$이므로 $\rho\,\partial_t\partial_t u = F''/c$이고, $p\,\partial_1 u = F'$이므로 $\partial_1(p\,\partial_1 u) = F''/c$입니다($F'$, $F''$은 $\tau(x) + t - 1$에서의 값). $u$는 해이고 처음 값은 $0$이지만 $t > 1 - \tau(x)$에서 $u > 0$입니다.
:::

:::check[$q < 0$인 상수이면 (5)의 보존되는 양으로 해의 크기를 누를 수 있습니까?]
일반으로는 그렇지 않습니다. $\rho = p = 1$, $q = -2$, $[a, b] = [0, \pi]$에서 $v(x, t) = e^t\sin x$는 $\partial_t\partial_t v = v = \partial_1\partial_1 v + 2v$를 만족하고 양 끝에서 $0$입니다. 보존되는 양은 $\frac12e^{2t}\int_0^\pi(\sin^2x + \cos^2x - 2\sin^2x)\,dx = 0$이지만 해는 얼마든지 커집니다. $q \ge 0$이면 세 항이 모두 $0$ 이상이므로 기울기와 속도의 제곱의 적분이 처음의 양으로 눌립니다.
:::
