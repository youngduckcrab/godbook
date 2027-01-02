---
title: 주행 시간 좌표
title_en: Travel-Time Coordinates
aliases: [주행 시간 변수, 파동 임피던스, 리우빌 꼴의 파동방정식, travel-time coordinate, wave impedance, acoustic impedance]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L10", "35A22"]
level: grad
summary: 자리를 파동의 주행 시간으로 재고 미지함수에 파동 임피던스의 제곱근을 곱하면, 계수가 변하는 1차원 파동방정식이 속도가 1이고 0차항만 더 있는 방정식으로 바뀐다. 임피던스가 상수이면 두 파동의 합으로 풀린다.
requires: [wave-equation-with-variable-coefficients, general-solution-of-the-wave-equation, derivative-of-inverse-function, rules-for-k-times-continuously-differentiable-maps, chain-rule-for-total-derivative, natural-logarithm, exponential-function, laws-of-exponential-function]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.7.7절 A more general PDE model with variable coefficients, 식 (2.58) (p.166)"
    checked: original
    note: "바꾸려는 방정식(0차항이 없는 꼴)이 이 식이다. 주행 시간으로 좌표를 바꾸는 진술의 틀과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J$, $x_0$, $\rho$, $p$, $q$, 전파 속도 $c = \sqrt{p/\rho}$, 주행 시간 $\tau$, $Y = \tau(J)$, $\tau$의 역함수 $X : Y \to J$는 [[wave-equation-with-variable-coefficients|계수가 변하는 1차원 파동방정식]]의 것이고($\partial_t$가 시각에 대한 편도함수라는 것도 그 항목과 같다), 여기서는 $\rho$와 $p$가 두 번 연속미분가능하다고 한다($q$는 연속). $I$는 공집합이 아닌 열린구간이고 $h : J \times I \to \mathbb{R}$는 함수이다.

양수 $\sqrt{\rho(x)p(x)} = \rho(x)c(x)$를 $x$에서의 **파동 임피던스**(wave impedance)라 한다. 이것을 $y$의 함수로 적은 것을 $\sigma$, 그 제곱근을 $s$라 하자. 곧 $y \in Y$에서
$$
\begin{aligned}
\sigma(y) &= \sqrt{\rho(X(y))\,p(X(y))}, \\
s(y) &= \sqrt{\sigma(y)}
\end{aligned}
$$
이다. $X$와 $s$는 두 번 연속미분가능하다. 함수 $u : J \times I \to \mathbb{R}$에
$$
v(y, t) = s(y)\,u(X(y), t) \qquad (\ast)
$$
로 정한 $v : Y \times I \to \mathbb{R}$를 짝짓는다. $u(x, t) = v(\tau(x), t)/s(\tau(x))$이므로 이것은 전단사이고, $u$가 두 번 연속미분가능한 것은 정확히 $v$가 그럴 때이다. 또 $y \in Y$에서
$$
Q(y) = \frac{s''(y)}{s(y)} + \frac{q(X(y))}{\rho(X(y))}
$$
로 둔다. 다음이 성립한다.

1. (**표준꼴**) $u$가 두 번 연속미분가능하다고 하자. $J \times I$에서
   $$
   \begin{aligned}
   \rho\,\partial_t\partial_t u &= \partial_1(p\,\partial_1 u) \\
   &\quad - qu + h
   \end{aligned}
   $$
   인 것은 정확히 $Y \times I$의 모든 $(y, t)$에서
   $$
   \begin{aligned}
   \partial_t\partial_t v &= \partial_1\partial_1 v - Qv \\
   &\quad + \frac{s(y)}{\rho(X(y))}\,h(X(y), t)
   \end{aligned}
   $$
   일 때이다. 이것은 점마다의 대응이다. $u$가 $J \times I$의 열린부분집합에서만 정의되고 거기서 두 번 연속미분가능해도, $(x, t)$에서 첫 식이 성립하는 것은 정확히 $(\tau(x), t)$에서 둘째 식이 성립할 때이다.
2. (**임피던스가 상수일 때**) $q = 0$, $h = 0$이고 $\rho p$가 상수함수라 하자. 두 번 연속미분가능한 $u : J \times I \to \mathbb{R}$가 (1)의 첫 방정식의 해인 것은 정확히, 두 열린구간 $\{y + t\}$, $\{y - t\}$($y \in Y$, $t \in I$)에서 각각 정의된 두 번 연속미분가능한 함수 $F$, $H$가 있어
   $$
   \begin{aligned}
   u(x, t) &= F(\tau(x) + t) \\
   &\quad + H(\tau(x) - t)
   \end{aligned}
   $$
   일 때이다.
3. (**임피던스의 제곱근이 일차식일 때**) $q = 0$이면, $Q$가 영함수인 것은 정확히 실수 $\alpha$, $\beta$가 있어 모든 $y \in Y$에서 $s(y) = \alpha y + \beta$일 때이다. 이때 $h = 0$인 방정식의 두 번 연속미분가능한 해는 정확히 (2)와 같은 $F$, $H$로
   $$
   \begin{aligned}
   u(x, t) &= \frac{1}{s(\tau(x))}\bigl(F(\tau(x) + t) \\
   &\qquad + H(\tau(x) - t)\bigr)
   \end{aligned}
   $$
   로 적히는 함수이다.
4. (**처음 값의 대응**) $0 < T \le \infty$이고 $u : J \times [0, T) \to \mathbb{R}$와 $v : Y \times [0, T) \to \mathbb{R}$가 $(\ast)$로 대응한다고 하자. $u$가 연속이고 $0 < t < T$에서 두 번 연속미분가능하며 $\partial_1 u$, $\partial_t u$가 $t = 0$까지 연속으로 늘어나는 것은 정확히 $v$가 그럴 때이다. 이때
   $$
   \begin{aligned}
   v(y, 0) &= s(y)\,u(X(y), 0), \\
   \partial_t v(y, 0) &= s(y)\,\partial_t u(X(y), 0)
   \end{aligned}
   $$
   이다. $y$의 함수 $v(\cdot, 0)$이 두 번 연속미분가능한 것은 정확히 $u(\cdot, 0)$이 그럴 때이고, $\partial_t v(\cdot, 0)$이 연속미분가능한 것은 정확히 $\partial_t u(\cdot, 0)$이 그럴 때이다.
:::

:::english
Let $J$, $x_0$, $\rho$, $p$, $q$, the speed of propagation $c = \sqrt{p/\rho}$, the travel time $\tau$, $Y = \tau(J)$ and the inverse $X : Y \to J$ of $\tau$ be as in the entry on the one-dimensional wave equation with variable coefficients, and assume here that $\rho$ and $p$ are twice continuously differentiable ($q$ is continuous). Let $I$ be a nonempty open interval and $h : J \times I \to \mathbb{R}$ a function.

The positive number $\sqrt{\rho(x)p(x)} = \rho(x)c(x)$ is called the **wave impedance** at $x$. Let $\sigma$ be the impedance as a function of $y$ and $s$ its square root: for $y \in Y$,
$$
\begin{aligned}
\sigma(y) &= \sqrt{\rho(X(y))\,p(X(y))}, \\
s(y) &= \sqrt{\sigma(y)}.
\end{aligned}
$$
The functions $X$ and $s$ are twice continuously differentiable. To a function $u : J \times I \to \mathbb{R}$ we associate $v : Y \times I \to \mathbb{R}$,
$$
v(y, t) = s(y)\,u(X(y), t). \qquad (\ast)
$$
Since $u(x, t) = v(\tau(x), t)/s(\tau(x))$, this is a bijection, and $u$ is twice continuously differentiable if and only if $v$ is. For $y \in Y$ put
$$
Q(y) = \frac{s''(y)}{s(y)} + \frac{q(X(y))}{\rho(X(y))}.
$$
The following hold.

1. (**Normal form**) Let $u$ be twice continuously differentiable. Then
   $$
   \begin{aligned}
   \rho\,\partial_t\partial_t u &= \partial_1(p\,\partial_1 u) \\
   &\quad - qu + h
   \end{aligned}
   $$
   on $J \times I$ if and only if, at every $(y, t)$ in $Y \times I$,
   $$
   \begin{aligned}
   \partial_t\partial_t v &= \partial_1\partial_1 v - Qv \\
   &\quad + \frac{s(y)}{\rho(X(y))}\,h(X(y), t).
   \end{aligned}
   $$
   This is a correspondence point by point: even if $u$ is only defined and twice continuously differentiable on an open subset of $J \times I$, the first equation holds at $(x, t)$ if and only if the second holds at $(\tau(x), t)$.
2. (**Constant impedance**) Let $q = 0$, $h = 0$, and let $\rho p$ be constant. A twice continuously differentiable $u : J \times I \to \mathbb{R}$ solves the first equation in (1) if and only if there are twice continuously differentiable functions $F$, $H$, defined on the open intervals $\{y + t\}$, $\{y - t\}$ ($y \in Y$, $t \in I$) respectively, with
   $$
   \begin{aligned}
   u(x, t) &= F(\tau(x) + t) \\
   &\quad + H(\tau(x) - t).
   \end{aligned}
   $$
3. (**Affine square root of the impedance**) If $q = 0$, then $Q$ is the zero function if and only if there are real numbers $\alpha$, $\beta$ with $s(y) = \alpha y + \beta$ for all $y \in Y$. In that case the twice continuously differentiable solutions of the equation with $h = 0$ are exactly the functions
   $$
   \begin{aligned}
   u(x, t) &= \frac{1}{s(\tau(x))}\bigl(F(\tau(x) + t) \\
   &\qquad + H(\tau(x) - t)\bigr)
   \end{aligned}
   $$
   with $F$, $H$ as in (2).
4. (**Correspondence of initial values**) Let $0 < T \le \infty$ and let $u : J \times [0, T) \to \mathbb{R}$ and $v : Y \times [0, T) \to \mathbb{R}$ correspond by $(\ast)$. Then $u$ is continuous, twice continuously differentiable for $0 < t < T$, with $\partial_1 u$, $\partial_t u$ extending continuously to $t = 0$, if and only if the same is true of $v$. In that case
   $$
   \begin{aligned}
   v(y, 0) &= s(y)\,u(X(y), 0), \\
   \partial_t v(y, 0) &= s(y)\,\partial_t u(X(y), 0).
   \end{aligned}
   $$
   As functions of $y$, $v(\cdot, 0)$ is twice continuously differentiable if and only if $u(\cdot, 0)$ is, and $\partial_t v(\cdot, 0)$ is continuously differentiable if and only if $\partial_t u(\cdot, 0)$ is.
:::

## 직관

자리를 주행 시간으로 재면 속도는 어디서나 $1$이 됩니다. 그래도 방정식이 보통의 파동방정식이 되지는 않습니다. 좌표를 바꾼 방정식은 $\sigma\,\partial_t\partial_t U = \partial_1(\sigma\,\partial_1 U)$이고, 속도와는 다른 성질인 임피던스 $\sigma$가 남습니다. 속도가 같아도 무거운 줄과 가벼운 줄은 같은 힘에 다르게 움직입니다. 임피던스는 그 차이를 재는 양입니다. 전기 회로의 임피던스와 이름이 같지만, 여기서는 밀도와 속도의 곱을 뜻합니다.

주행 시간으로 잰 모양이 같은 파동이 나르는 에너지는 진폭의 제곱과 $\sigma$의 곱에 비례합니다. $\sigma$가 천천히 변하면 에너지가 거의 그대로 나아가므로 진폭은 $1/\sqrt{\sigma}$에 비례해야 합니다. 그래서 $\sqrt{\sigma}$를 곱한 $v$를 쓰면 이 변화가 사라지고, 남는 것은 $Q$라는 0차항뿐입니다. $Q$가 영함수가 아니면 나아가는 파동의 일부가 흩어지거나 되돌아올 수 있고, $Q = 0$이면 $v$는 모양을 바꾸지 않는 두 파동의 합입니다.

## 증명

:::idea
먼저 자리만 $y = \tau(x)$로 바꾸어 계수를 $\sigma$ 하나로 모은다. 그다음 $U = v/s$를 넣으면 일계 도함수의 항이 서로 지워진다.
:::

:::hint
$U(y, t) = u(X(y), t)$의 $y$에 대한 편도함수를 $c$와 $\partial_1 u$로 적고, $p/c = \rho c = \sqrt{\rho p}$를 쓴다.
:::

:::hint
$\sigma = s^2$이므로 $\sigma\,\partial_1(v/s) = s\,\partial_1 v - s'v$이다.
:::

:::proof
**매끄러움.** $\rho$, $p$가 양수이고 두 번 연속미분가능하므로 $c$와 $\sqrt{\rho p}$도 그렇다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]). $\tau' = 1/c$가 두 번 연속미분가능하고 $X' = c \circ X$이므로, $X$는 연속미분가능하고, 따라서 $X'$이 연속미분가능하여 $X$는 두 번 연속미분가능하다. 그래서 $\sigma$와 $s$도 두 번 연속미분가능하고 $s > 0$이다. 곱과 합성의 규칙에 의해 $u$가 두 번 연속미분가능하면 $v$도 그렇고, $u(x, t) = v(\tau(x), t)/s(\tau(x))$이므로 거꾸로도 그렇다.

**(1).** $U(y, t) = u(X(y), t)$라 하자. $x = X(y)$에서 $\partial_1 U(y, t) = c(x)\,\partial_1 u(x, t)$이고 $p/c = \sqrt{\rho p}$이므로
$$
p(x)\,\partial_1 u(x, t) = \sigma(y)\,\partial_1 U(y, t)
$$
이다. 왼쪽을 $x$로 미분한 것은 $\tau'(x) = 1/c(x)$에 의해 오른쪽을 $y$로 미분한 것의 $1/c(x)$배이다. 그래서 첫 방정식에 양수 $c(x)$를 곱하면, $c\rho = \sqrt{\rho p}$이므로
$$
\begin{aligned}
\sigma\,\partial_t\partial_t U &= \partial_1(\sigma\,\partial_1 U) \\
&\quad - cqU + ch
\end{aligned} \qquad (1)
$$
와 같은 말이 된다. 여기서 $c$, $q$는 $X(y)$에서의 값이고 $h$는 $(X(y), t)$에서의 값이다. $U = v/s$, $\sigma = s^2$을 넣으면
$$
\begin{aligned}
\sigma\,\partial_1 U &= s\,\partial_1 v - s'v, \\
\partial_1(\sigma\,\partial_1 U) &= s\,\partial_1\partial_1 v - s''v
\end{aligned}
$$
이고 $\sigma\,\partial_t\partial_t U = s\,\partial_t\partial_t v$이다. (1)을 $s$로 나누면
$$
\begin{aligned}
\partial_t\partial_t v &= \partial_1\partial_1 v - \frac{s''}{s}\,v \\
&\quad - \frac{cq}{s^2}\,v + \frac{c}{s}\,h
\end{aligned}
$$
이다. $s^2 = \sigma = \rho c$이므로 $cq/s^2 = q/\rho$이고 $c/s = s/\rho$이다. 모든 단계가 한 점과 그 근처의 미분 계산이고 거꾸로도 성립하므로, 정의역이 열린부분집합이어도 같다.

**(2), (3).** $q = 0$이면 $Q = s''/s$이므로 $Q = 0$은 $s'' = 0$과 같고, 이것은 구간 $Y$에서 $s$가 $\alpha y + \beta$ 꼴이라는 것과 같다. 이때 $h = 0$이면 (1)에 의해 $u$가 해인 것은 정확히 $v$가 $\partial_t\partial_t v = \partial_1\partial_1 v$의 해일 때이다. $Y \times I$는 공집합이 아닌 볼록한 열린집합이므로 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (1), (2)를 $c = 1$로 쓰면 $v(y, t) = F(y + t) + H(y - t)$인 것과 같다. $s(\tau(x))$로 나누면 (3)이다. $\rho p$가 상수이면 $s$도 상수이므로 (3)에서 $s$를 $F$와 $H$에 넣으면 (2)이다.

**(4).** $v(y, t) = s(y)u(X(y), t)$에서 $0 < t < T$일 때
$$
\begin{aligned}
&\partial_1 v(y, t) = s'(y)\,u(X(y), t) \\
&\quad + s(y)\,c(X(y))\,\partial_1 u(X(y), t), \\
&\partial_t v(y, t) = s(y)\,\partial_t u(X(y), t)
\end{aligned}
$$
이다. $u$, $\partial_1 u$, $\partial_t u$가 $t = 0$까지 연속으로 늘어나면 오른쪽이 그러하므로 왼쪽도 그렇고, 둘째 식은 $t = 0$에서도 성립한다. 거꾸로는 $u(x, t) = v(\tau(x), t)/s(\tau(x))$로 같은 계산을 한다. 마지막 문장은 $s$, $1/s$, $X$, $\tau$가 두 번 연속미분가능한 것에서 나온다.
:::

## 예시와 반례

:::example[속도는 변하지만 되돌아오지 않는 줄]
$J = (-1, \infty)$에서 $\rho(x) = 1/(1 + x)$, $p(x) = 1 + x$이면 $\rho p = 1$이고 $c(x) = 1 + x$, $x_0 = 0$으로 재면 $\tau(x) = \ln(1 + x)$입니다. (2)에 의해 모든 해는
$$
\begin{aligned}
u(x, t) &= F(\ln(1 + x) + t) \\
&\quad + H(\ln(1 + x) - t)
\end{aligned}
$$
입니다. 오른쪽으로 가는 파동 $H$는 앞으로 갈수록 빨라지고 넓게 퍼지지만 높이는 그대로이고 왼쪽으로 돌아오는 부분이 없습니다. 속도가 변한다고 반드시 반사가 생기는 것은 아닙니다.
:::

:::example[구면파]
$J = (0, \infty)$, $\rho(x) = p(x) = x^2$이면 $c = 1$이고 $x_0 = 1$로 재면 $\tau(x) = x - 1$, $s(y) = y + 1$입니다. (3)에 의해 해는 $\bigl(F(x - 1 + t) + H(x - 1 - t)\bigr)/x$입니다. 이 방정식은 $\partial_t\partial_t u = \partial_1\partial_1 u + \frac2x\,\partial_1 u$이고, 3차원 공간에서 원점까지의 거리 $x$에만 따르는 파동의 방정식입니다. 멀어질수록 높이가 $1/x$로 줄어드는 것은 임피던스 $x^2$의 제곱근으로 나눈 결과입니다.
:::

:::counterexample[속도가 상수인데 두 파동의 합이 아닌 줄]
$J = \mathbb{R}$, $\rho(x) = p(x) = e^{2x}$이면 $c = 1$이고 $x_0 = 0$으로 재면 $\tau(x) = x$, $s(y) = e^y$, $Q = 1$입니다. $v = e^xu$는 $\partial_t\partial_t v = \partial_1\partial_1 v - v$를 만족합니다. $v = \cos t$가 해이므로 $u(x, t) = e^{-x}\cos t$는 처음 방정식의 해입니다. 만일 $u(x, t) = F(x + t) + H(x - t)$였다면 $\partial_t\partial_t u = \partial_1\partial_1 u$여야 하는데, 왼쪽은 $-u$이고 오른쪽은 $u$입니다. 속도가 상수여도 임피던스가 변하면 (2)의 꼴이 되지 않습니다.
:::

## 확인 질문

:::check[$\rho = 1$이고 $p(x) = c(x)^2$인 방정식에서 임피던스가 상수인 것은 언제입니까?]
임피던스는 $\sqrt{\rho p} = c(x)$이므로 정확히 속도가 상수일 때입니다. 밀도를 $1$로 둔 모형에서는 속도의 변화와 임피던스의 변화가 나누어지지 않습니다. 앞의 첫 예에서 속도가 변해도 반사가 없었던 것은 밀도가 속도의 역수로 함께 변했기 때문입니다.
:::

:::check[앞의 예 $\rho = p = x^2$에서 기준점 $x_0$을 $1$ 대신 $2$로 잡으면 $Q$와 해의 모임이 달라집니까?]
달라지지 않습니다. 주행 시간은 $x - 2$가 되고 $s(y) = y + 2$이므로 여전히 $s'' = 0$입니다. 기준점을 바꾸면 $y$가 상수만큼 옮겨질 뿐이고, 그만큼 옮긴 $F$와 $H$가 같은 해를 줍니다.
:::
