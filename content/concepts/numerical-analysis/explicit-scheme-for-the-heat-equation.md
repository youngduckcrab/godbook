---
title: 열방정식의 양함수 차분법
title_en: An Explicit Difference Scheme for the Heat Equation
aliases: [양함수 차분법, 열방정식의 유한차분법, 격자비, 이산 최대 원리, explicit finite difference scheme, forward-time centered-space scheme, FTCS, mesh ratio, discrete maximum principle]
kind: theorem
field: numerical-analysis
msc: ["65M06", "65M12", "65M15"]
level: undergrad
summary: "양 끝의 값이 0 인 막대의 열방정식을 시각과 자리의 격자 위의 점화식으로 바꾼다. 격자비 r = k/h² 이 1/2 이하이면 격자 위의 최대 원리가 성립하고, 해의 도함수가 유계라는 가정 아래 오차가 k 와 h² 의 상수배의 합 이하임을 증명한다. 사인함수에서 시작한 값의 정확한 식을 구하고, 격자비를 1/2 보다 큰 수로 고정하면 0 으로 줄어드는 초깃값에서 시작해도 격자를 잘게 나눌 때 값이 한없이 커지는 것을 보인다."
requires: [set, function, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, mathematical-induction, power-of-a-real-number, archimedean-property, bernoulli-inequality, limit-of-sequence, derivative, higher-derivative, taylor-polynomial, taylor-theorem, exponential-function, definition-of-pi, cosine-and-sine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, one-step-method, heat-equation-on-an-interval, maximum-principle-for-the-heat-equation]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Second Order Derivatives, finite_diff.tex:198-249; An Explicit Scheme, finite_diff.tex:271-338; Stability Analysis with Fourier Transforms (von Neumann's Method), finite_diff.tex:2320-2338; Heat Equation, finite_diff.tex:3281-3719; Exercises, finite_diff.tex:5541-5609"
    checked: original
    note: "오른쪽 변이 f(x, t) 이고 계수가 c² 인 열방정식에서 같은 차분식을 만들고(329-338 행), 계수가 c² = 1 이고 오른쪽 변이 0 이면 출처의 α 가 이 항목의 r 이다. α ≤ 1/2 에서 값이 처음과 경계의 값, 오른쪽 변의 크기로 눌린다는 것(3354-3418 행)은 (2)의 (i)과, 오차가 ((H/2)Δt + (c²H/12)(Δx)²)t_j 이하라는 것(3445-3507 행)은 (3)과 같은 논법이다. 출처는 4계까지의 편도함수가 닫힌 직사각형에서 연속이라고 가정하고, 이 항목은 (3)에 적은 유계만 가정한다. 출처의 마지막 줄은 t_j 를 T 가 아니라 막대의 길이 L 로 누르는데, T 의 오식으로 보인다. α > 1/2 에서 오차가 0 으로 가지 않는 예(3512-3719 행)는 직선 전체에서 주기함수인 급수를 초깃값으로 쓴다. (5)는 막대 위에서 사인함수 하나를 쓴다. 2320-2338 행은 푸리에 변환으로 한 걸음의 인수 1 − 2α(1 − cos x) 를 얻는데, x 에 νh 를 넣으면 (4)에서 한 걸음마다 곱하는 수와 같다. 5541-5609 행의 연습문제는 α ≤ 1/2 에서 이 차분법의 ℓ²-안정을 행렬의 고윳값으로 보이게 한다."
  - ref: vaes-numerical-analysis
    loc: "Absolute stability, notes/mainmatter/odes.typ:1106-1123"
    checked: original
    note: "자리만 격자로 바꾼 포물형 방정식이 연립 상미분방정식 x′ = Ax 가 되고, 격자를 잘게 하면 A 의 스펙트럼 반지름이 대개 한없이 커진다고 설명한다. 직관의 둘째 문단에 적은 걸음 수의 제한이 여기서 나온다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$J \ge 2$인 정수와 양수 $k$를 정하고
$$
h = \frac{\pi}{J}, \qquad r = \frac{k}{h^2}
$$
로 둔다. $\pi$는 [[definition-of-pi|원주율]]이다. $r$을 **격자비**(mesh ratio)라 한다. $0 \le j \le J$인 정수 $j$와 $0$ 이상인 정수 $m$에 대하여 $x_j = jh$, $t_m = mk$로 두고, 점 $(x_j, t_m)$을 **격자점**이라 한다. $x_0 = 0$, $x_J = \pi$이다. 이 항목에서 $h$는 자리의 간격, $k$는 시각의 간격이다. "$n$번 미분가능"과 $s^{(n)}$은 [[higher-derivative|고계 도함수]]의 것이다.

**양함수 차분법.** $f : [0, \pi] \to \mathbb{R}$가 $f(0) = f(\pi) = 0$인 함수라 하자. 실수 $U_{j,m}$을 $U_{j,0} = f(x_j)$로 시작해, $0$ 이상인 정수 $m$마다 차례로 $U_{0,m+1} = U_{J,m+1} = 0$, $1 \le j \le J - 1$에서
$$
\begin{aligned}
&\frac{U_{j,m+1} - U_{j,m}}{k} \\
&\quad = \frac{U_{j+1,m} - 2U_{j,m} + U_{j-1,m}}{h^2}
\end{aligned}
$$
로 정한다. 이 식은
$$
\begin{aligned}
U_{j,m+1} &= (1 - 2r)U_{j,m} \\
&\quad + r(U_{j+1,m} + U_{j-1,m})
\end{aligned}
$$
과 같으므로 새 시각의 값이 앞 시각의 값에서 바로 정해진다. 이것을 $f$에서 시작하는 열방정식의 **양함수 차분법**(explicit difference scheme)이라 한다.

**격자함수.** $m_1$이 자연수이고 $0 \le j \le J$, $0 \le m \le m_1$인 정수 $j$, $m$마다 실수 $W_{j,m}$이 정해져 있을 때 $W$를 $m_1$까지의 **격자함수**라 한다. $1 \le j \le J - 1$, $0 \le m < m_1$에서
$$
\begin{aligned}
&(\mathsf{L}W)_{j,m} = \frac{W_{j,m+1} - W_{j,m}}{k} \\
&\ - \frac{W_{j+1,m} - 2W_{j,m} + W_{j-1,m}}{h^2}
\end{aligned}
$$
로 둔다. $m = 0$이거나 $j = 0$이거나 $j = J$인 $(j, m)$에서의 값 $W_{j,m}$을 $W$의 **가장자리 값**이라 한다. 양함수 차분법의 $U$에서는 $\mathsf{L}U = 0$이다.

다음이 성립한다.

1. (차분 몫의 오차)
   - (i) $p$가 실수, $\delta > 0$이고 $s : [p - \delta, p + \delta] \to \mathbb{R}$가 $4$번 미분가능하며 $|s^{(4)}| \le M$이면
     $$
     \begin{aligned}
     &\Bigl| \tfrac{1}{\delta^2}\bigl( s(p + \delta) - 2s(p) \\
     &\quad + s(p - \delta) \bigr) - s''(p) \Bigr| \\
     &\le \frac{M\delta^2}{12}
     \end{aligned}
     $$
     이다.
   - (ii) $s$가 구간 위에서 $2$번 미분가능하고 $|s''| \le M$이며 $t$, $t'$이 그 구간의 서로 다른 두 점이면
     $$
     \begin{aligned}
     &\Bigl| \frac{s(t') - s(t)}{t' - t} - s'(t) \Bigr| \\
     &\quad \le \frac{M|t' - t|}{2}
     \end{aligned}
     $$
     이다.
2. (**이산 최대 원리**, discrete maximum principle) $W$가 $m_1$까지의 격자함수라 하자.
   - (i) $r \le \tfrac{1}{2}$이고, $0$ 이상인 실수 $\beta$, $G$가 모든 가장자리 값에서 $|W_{j,m}| \le \beta$, $1 \le j \le J - 1$과 $0 \le m < m_1$에서 $|(\mathsf{L}W)_{j,m}| \le G$를 만족하면, 모든 $j$, $m$에서 $|W_{j,m}| \le \beta + t_mG$이다.
   - (ii) $r \le \tfrac{1}{2}$이고 $\mathsf{L}W = 0$이며 모든 가장자리 값이 $\mu_1$ 이상 $\mu_2$ 이하이면, 모든 $j$, $m$에서 $\mu_1 \le W_{j,m} \le \mu_2$이다.
   - (iii) $r > \tfrac{1}{2}$이면 (ii)의 결론은 $J$가 무엇이든 성립하지 않는다. $f(x_1) = 1$이고 $j \ne 1$에서 $f(x_j) = 0$이면, 양함수 차분법의 가장자리 값은 모두 $0$ 이상 $1$ 이하인데 $U_{1,1} = 1 - 2r < 0$이다.
3. (오차) $T > 0$이고 함수 $u : [0, \pi] \times [0, T] \to \mathbb{R}$와 실수 $M_2$, $M_4$가 다음을 만족한다고 하자.
   - (가) $0 \le t \le T$인 모든 $t$에서 $x$에서의 값이 $u(x, t)$인 함수는 $[0, \pi]$에서 $4$번 미분가능하고, 그 $4$계 도함수의 절댓값은 $M_4$ 이하이다.
   - (나) $0 < x < \pi$인 모든 $x$에서 $t$에서의 값이 $u(x, t)$인 함수는 $[0, T]$에서 $2$번 미분가능하고, 그 $2$계 도함수의 절댓값은 $M_2$ 이하이다.
   - (다) $0 < x < \pi$, $0 \le t \le T$인 모든 점에서 (나)의 함수의 $t$에서의 미분계수는 (가)의 함수의 $x$에서의 $2$계 도함수의 값과 같다.
   - (라) $0 \le t \le T$에서 $u(0, t) = u(\pi, t) = 0$이다.

   $r \le \tfrac{1}{2}$이고 $U$가 $f(x) = u(x, 0)$에서 시작하는 양함수 차분법의 값이면, $0 \le j \le J$이고 $t_m \le T$인 모든 $j$, $m$에서
   $$
   \begin{aligned}
   &|U_{j,m} - u(x_j, t_m)| \\
   &\quad \le t_m\Bigl( \frac{M_2k}{2} + \frac{M_4h^2}{12} \Bigr)
   \end{aligned}
   $$
   이다.
4. (사인함수에서 시작할 때) $\nu$가 자연수이고 $f(x) = \sin(\nu x)$이면, $r$이 무엇이든 모든 $j$, $m$에서
   $$
   \begin{aligned}
   U_{j,m} &= \Bigl( 1 - 4r\bigl( \sin\tfrac{\nu h}{2} \bigr)^2 \Bigr)^m \\
   &\qquad \cdot \sin(\nu x_j)
   \end{aligned}
   $$
   이다. $u(x, t) = \exp(-\nu^2t)\sin(\nu x)$는 모든 $T > 0$에서 $M_2 = M_4 = \nu^4$으로 (3)의 (가)–(라)를 만족한다.
5. (격자비가 $\tfrac{1}{2}$보다 클 때) $r > \tfrac{1}{2}$과 $T > 0$을 정하고, 짝수인 자연수 $J$마다 $h = \pi/J$, $k = rh^2$으로 두어
   $$
   f_J(x) = \frac{1}{J}\sin\bigl( (J - 1)x \bigr)
   $$
   에서 시작하는 양함수 차분법의 값 $U$를 생각하자. $|f_J| \le 1/J$이다. 모든 실수 $M$에 대하여 자연수 $J_0$이 있어, $J_0$ 이상인 모든 짝수 $J$에서 $t_m \le T$이고 $|U_{J/2,m}| \ge M$인 $m$이 있다. 한편 $f_J$를 초깃값으로 하고 (3)의 (가)–(라)를 만족하는 함수 $\tfrac{1}{J}\exp(-(J - 1)^2t)\sin((J - 1)x)$의 절댓값은 어디서나 $1/J$ 이하이다.
:::

:::english
Fix an integer $J \ge 2$ and a positive number $k$, and put
$$
h = \frac{\pi}{J}, \qquad r = \frac{k}{h^2}.
$$
We call $r$ the **mesh ratio**. For integers $0 \le j \le J$ and $m \ge 0$ put $x_j = jh$ and $t_m = mk$, and call the points $(x_j, t_m)$ **grid points**. We have $x_0 = 0$ and $x_J = \pi$. In this entry $h$ is the spacing in space and $k$ the spacing in time. "$n$ times differentiable" and $s^{(n)}$ are as in the entry on higher derivatives.

**The explicit scheme.** Let $f : [0, \pi] \to \mathbb{R}$ be a function with $f(0) = f(\pi) = 0$. Starting from $U_{j,0} = f(x_j)$, define real numbers $U_{j,m}$ successively for integers $m \ge 0$ by $U_{0,m+1} = U_{J,m+1} = 0$ and, for $1 \le j \le J - 1$,
$$
\begin{aligned}
&\frac{U_{j,m+1} - U_{j,m}}{k} \\
&\quad = \frac{U_{j+1,m} - 2U_{j,m} + U_{j-1,m}}{h^2}.
\end{aligned}
$$
This is the same as
$$
\begin{aligned}
U_{j,m+1} &= (1 - 2r)U_{j,m} \\
&\quad + r(U_{j+1,m} + U_{j-1,m}),
\end{aligned}
$$
so the values at the new time are determined directly by those at the previous time. This is called the **explicit difference scheme** for the heat equation starting from $f$.

**Grid functions.** Let $m_1$ be a natural number. If a real number $W_{j,m}$ is given for all integers $0 \le j \le J$ and $0 \le m \le m_1$, we call $W$ a **grid function** up to $m_1$. For $1 \le j \le J - 1$ and $0 \le m < m_1$ put
$$
\begin{aligned}
&(\mathsf{L}W)_{j,m} = \frac{W_{j,m+1} - W_{j,m}}{k} \\
&\ - \frac{W_{j+1,m} - 2W_{j,m} + W_{j-1,m}}{h^2}.
\end{aligned}
$$
The values $W_{j,m}$ with $m = 0$, $j = 0$ or $j = J$ are called the **edge values** of $W$. For the values $U$ of the explicit scheme, $\mathsf{L}U = 0$.

The following hold.

1. (Errors of difference quotients)
   - (i) If $p$ is real, $\delta > 0$, and $s : [p - \delta, p + \delta] \to \mathbb{R}$ is four times differentiable with $|s^{(4)}| \le M$, then
     $$
     \begin{aligned}
     &\Bigl| \tfrac{1}{\delta^2}\bigl( s(p + \delta) - 2s(p) \\
     &\quad + s(p - \delta) \bigr) - s''(p) \Bigr| \\
     &\le \frac{M\delta^2}{12}.
     \end{aligned}
     $$
   - (ii) If $s$ is twice differentiable on an interval with $|s''| \le M$, and $t$, $t'$ are two distinct points of the interval, then
     $$
     \begin{aligned}
     &\Bigl| \frac{s(t') - s(t)}{t' - t} - s'(t) \Bigr| \\
     &\quad \le \frac{M|t' - t|}{2}
     \end{aligned}
     $$
2. (**Discrete maximum principle**) Let $W$ be a grid function up to $m_1$.
   - (i) Let $r \le \tfrac{1}{2}$, and let the nonnegative numbers $\beta$, $G$ satisfy $|W_{j,m}| \le \beta$ for all edge values and $|(\mathsf{L}W)_{j,m}| \le G$ for $1 \le j \le J - 1$, $0 \le m < m_1$. Then $|W_{j,m}| \le \beta + t_mG$ for all $j$, $m$.
   - (ii) If $r \le \tfrac{1}{2}$, $\mathsf{L}W = 0$ and all edge values are at least $\mu_1$ and at most $\mu_2$, then $\mu_1 \le W_{j,m} \le \mu_2$ for all $j$, $m$.
   - (iii) If $r > \tfrac{1}{2}$, the conclusion of (ii) fails for every $J$. If $f(x_1) = 1$ and $f(x_j) = 0$ for $j \ne 1$, then all edge values of the explicit scheme lie between $0$ and $1$, but $U_{1,1} = 1 - 2r < 0$.
3. (Error) Let $T > 0$, and suppose that a function $u : [0, \pi] \times [0, T] \to \mathbb{R}$ and real numbers $M_2$, $M_4$ satisfy the following.
   - (a) For every $0 \le t \le T$, the function with value $u(x, t)$ at $x$ is four times differentiable on $[0, \pi]$, and its fourth derivative is at most $M_4$ in absolute value.
   - (b) For every $0 < x < \pi$, the function with value $u(x, t)$ at $t$ is twice differentiable on $[0, T]$, and its second derivative is at most $M_2$ in absolute value.
   - (c) At every point with $0 < x < \pi$ and $0 \le t \le T$, the derivative at $t$ of the function in (b) equals the value at $x$ of the second derivative of the function in (a).
   - (d) $u(0, t) = u(\pi, t) = 0$ for $0 \le t \le T$.

   If $r \le \tfrac{1}{2}$ and $U$ denotes the values of the explicit scheme starting from $f(x) = u(x, 0)$, then for all $0 \le j \le J$ and all $m$ with $t_m \le T$,
   $$
   \begin{aligned}
   &|U_{j,m} - u(x_j, t_m)| \\
   &\quad \le t_m\Bigl( \frac{M_2k}{2} + \frac{M_4h^2}{12} \Bigr).
   \end{aligned}
   $$
4. (Starting from a sine function) If $\nu$ is a natural number and $f(x) = \sin(\nu x)$, then, whatever $r$ is, for all $j$, $m$
   $$
   \begin{aligned}
   U_{j,m} &= \Bigl( 1 - 4r\bigl( \sin\tfrac{\nu h}{2} \bigr)^2 \Bigr)^m \\
   &\qquad \cdot \sin(\nu x_j).
   \end{aligned}
   $$
   The function $u(x, t) = \exp(-\nu^2t)\sin(\nu x)$ satisfies (a)–(d) of (3) with $M_2 = M_4 = \nu^4$ for every $T > 0$.
5. (Mesh ratio larger than $\tfrac{1}{2}$) Fix $r > \tfrac{1}{2}$ and $T > 0$. For every even natural number $J$ put $h = \pi/J$ and $k = rh^2$, and consider the values $U$ of the explicit scheme starting from
   $$
   f_J(x) = \frac{1}{J}\sin\bigl( (J - 1)x \bigr).
   $$
   We have $|f_J| \le 1/J$. For every real number $M$ there is a natural number $J_0$ such that for every even $J \ge J_0$ there is $m$ with $t_m \le T$ and $|U_{J/2,m}| \ge M$. On the other hand, the function $\tfrac{1}{J}\exp(-(J - 1)^2t)\sin((J - 1)x)$, which has initial value $f_J$ and satisfies (a)–(d) of (3), is at most $1/J$ in absolute value everywhere.
:::

## 직관

[[heat-equation-on-an-interval|구간 위의 열방정식]] $\partial_2 u = \partial_1\partial_1 u$는 한 점의 온도가 변하는 빠르기가 그 자리에서 온도 그래프가 굽은 정도와 같다고 말합니다. 격자 위에서는 두 이웃의 값의 평균과 자기 값의 차이가 굽은 정도를 대신합니다. $r \le \tfrac{1}{2}$이면 새 값은 세 값 $U_{j-1,m}$, $U_{j,m}$, $U_{j+1,m}$에 무게 $r$, $1 - 2r$, $r$을 준 가중평균입니다. 평균은 세 값의 최댓값을 넘지 않으므로 열방정식의 [[maximum-principle-for-the-heat-equation|최대 원리]]와 같은 일이 격자에서도 일어납니다. $r > \tfrac{1}{2}$이면 가운데 무게가 음수가 되어 평균이 아니게 됩니다.

$r \le \tfrac{1}{2}$은 $k \le \tfrac{1}{2}h^2$이라는 뜻입니다. 자리의 간격을 반으로 줄이면 시각의 간격은 넷으로 나눠야 합니다. 시각 $T$까지 가려면 걸음이 적어도 $2T/h^2$번 필요합니다. 한 걸음은 간단한 셈이지만 걸음 수가 $J$의 제곱에 비례해 늘어납니다.

(3)의 증명은 두 부분입니다. 참해를 차분식에 넣으면 등호가 꼭 맞지는 않고 조금 어긋나는데, 그 크기를 (1)이 어림합니다. 이 어긋남이 걸음마다 $k$배로 더해지고 (2)에 의해 더 커지지 않으므로, 시각 $t_m$까지 쌓인 오차는 어긋남의 $t_m$배 이하입니다. [[one-step-method|한 단계 방법]]에서 국소 절단오차와 대역 오차를 나눈 것과 같은 생각입니다.

(3)은 해의 도함수가 $t = 0$에서도 유계라는 것을 **가정**합니다. 초깃값이 꺾인 그래프이면 (가)가 $t = 0$에서 성립하지 않으므로 (3)은 그런 해에 대해 아무 말도 하지 않습니다.

(5)에서 문제를 일으키는 것은 격자가 겨우 나타낼 수 있는, 이웃한 점마다 부호가 바뀌는 사인함수입니다. 참해에서는 격자가 나타내는 성분 가운데 이것이 가장 빨리 사라집니다. 양함수 차분법에서는 걸음마다 $1 - 4r\bigl( \sin\tfrac{\nu h}{2} \bigr)^2$을 곱하는데, $\nu = J - 1$이면 이 수가 $1 - 4r$에 가깝습니다. $r > \tfrac{1}{2}$이면 이것이 $-1$보다 작아서 부호를 바꾸며 자라납니다.

## 증명

:::idea
(1)은 테일러 정리로, (2)는 새 값이 앞 값들의 가중평균이라는 것으로 보인다. (3)은 참해와 $U$의 차이를 격자함수로 보고 (2)의 (i)을 쓴다. (5)는 (4)의 식에서 곱하는 수의 크기를 아래로 어림한다.
:::

:::hint
$r \le \tfrac{1}{2}$일 때 $1 - 2r$과 $r$의 부호를 보고, $|W_{j,m+1}|$을 앞 시각의 최댓값으로 어림해 보세요.
:::

:::hint
$E_{j,m} = U_{j,m} - u(x_j, t_m)$의 가장자리 값은 모두 $0$입니다. $\mathsf{L}E$는 무엇입니까?
:::

:::hint
(5)에서 $\sin\bigl( \tfrac{(J - 1)\pi}{2J} \bigr) = \cos\tfrac{\pi}{2J}$입니다.
:::

:::proof
**(1).** (i) [[taylor-theorem|테일러 정리]]의 (4)를 $n = 3$, $x_0 = p$에 쓰면 $x = p \pm \delta$에서
$$
\begin{aligned}
&\Bigl| s(p \pm \delta) - \Bigl( s(p) \pm \delta s'(p) \\
&\ + \tfrac{\delta^2}{2}s''(p) \pm \tfrac{\delta^3}{6}s^{(3)}(p) \Bigr) \Bigr| \\
&\le \frac{M\delta^4}{24}
\end{aligned}
$$
이다(복호동순). 두 식을 더하면 $\delta$와 $\delta^3$의 항이 없어지고
$$
\begin{aligned}
&\bigl| s(p + \delta) + s(p - \delta) \\
&\quad - 2s(p) - \delta^2s''(p) \bigr| \le \frac{M\delta^4}{12}
\end{aligned}
$$
이다. $\delta^2$으로 나눈다.

(ii) 같은 (4)를 $n = 1$에 쓰면 $|s(t') - s(t) - s'(t)(t' - t)| \le \tfrac{M}{2}|t' - t|^2$이다. $|t' - t|$로 나눈다.

**(2).** $\mathsf{L}W$의 정의를 풀어 쓰면 $1 \le j \le J - 1$, $0 \le m < m_1$에서
$$
\begin{aligned}
W_{j,m+1} &= (1 - 2r)W_{j,m} \\
&\quad + r(W_{j+1,m} + W_{j-1,m}) \\
&\quad + k(\mathsf{L}W)_{j,m}
\end{aligned}
$$
이다. $r \le \tfrac{1}{2}$이면 $1 - 2r$과 $r$은 $0$ 이상이고 $(1 - 2r) + 2r = 1$이다.

(i) $m$에 대한 귀납이다. $m = 0$이면 모두 가장자리 값이다. 어떤 $m < m_1$에서 모든 $j$에 대하여 $|W_{j,m}| \le \beta + t_mG$이면, $1 \le j \le J - 1$에서
$$
\begin{aligned}
|W_{j,m+1}| &\le \beta + t_mG + kG \\
&= \beta + t_{m+1}G
\end{aligned}
$$
이고, $j = 0$, $J$에서는 가장자리 값이라 $\beta$ 이하이다.

(ii) 같은 귀납이다. 모든 $j$에서 $\mu_1 \le W_{j,m} \le \mu_2$이면 $1 \le j \le J - 1$에서 $W_{j,m+1}$은 무게의 합이 $1$인 세 값의 가중평균이므로 $\mu_1$ 이상 $\mu_2$ 이하이다.

(iii) $U_{0,0} = U_{2,0} = 0$이므로 $U_{1,1} = (1 - 2r) \cdot 1$이다. $J = 2$이면 $U_{2,0}$은 오른쪽 끝의 값이고 역시 $0$이다.

**(3).** $t_m \le T$인 $m$을 하나 정한다. $m = 0$이면 양쪽이 $0$이므로 $m \ge 1$이라 하고 $m_1 = m$으로 둔다. $0 \le l \le m_1$에서 $v_{j,l} = u(x_j, t_l)$, $E = U - v$로 두면 $E$는 $m_1$까지의 격자함수이고, $f(x_j) = u(x_j, 0)$과 (라)에 의해 가장자리 값이 모두 $0$이다. $\mathsf{L}U = 0$이므로 $\mathsf{L}E = -\mathsf{L}v$이다. $1 \le j \le J - 1$, $0 \le l < m_1$에서 (다)의 등식을 빼면 $(\mathsf{L}v)_{j,l}$은 다음 두 차이의 차와 같다. 하나는 시각의 차분 몫과 $t_l$에서의 미분계수의 차이이고, (나)와 (1)의 (ii)에 의해 절댓값이 $\tfrac{1}{2}M_2k$ 이하이다. 다른 하나는 자리의 이계 차분 몫과 $x_j$에서의 $2$계 도함수의 값의 차이이고, $x_j - h$와 $x_j + h$가 $[0, \pi]$에 들므로 (가)와 (1)의 (i)에 의해 절댓값이 $\tfrac{1}{12}M_4h^2$ 이하이다. 따라서 (2)의 (i)을 $\beta = 0$, $G = \tfrac{1}{2}M_2k + \tfrac{1}{12}M_4h^2$으로 $E$에 쓰면 결론을 얻는다.

**(4).** [[trigonometric-addition-formulas|덧셈정리]]의 (1), (2)에 의해
$$
\begin{aligned}
&\sin(\nu x_{j+1}) + \sin(\nu x_{j-1}) \\
&\quad = 2\cos(\nu h)\sin(\nu x_j)
\end{aligned}
$$
이고, 같은 항목의 (3)에 의해 $1 - 2r + 2r\cos(\nu h) = 1 - 4r\bigl( \sin\tfrac{\nu h}{2} \bigr)^2$이다. 이 수를 $q$라 하자. $U_{j,m} = q^m\sin(\nu x_j)$가 모든 $j$에서 성립하면 $1 \le j \le J - 1$에서 $U_{j,m+1} = q^{m+1}\sin(\nu x_j)$이고, $\sin 0 = \sin(\nu\pi) = 0$이므로 $j = 0$, $J$에서도 그렇다. $m = 0$에서는 $U$의 정의이므로 귀납으로 식이 성립한다.

$u(x, t) = \exp(-\nu^2t)\sin(\nu x)$의 $x$에 대한 $2$계, $4$계 도함수는 $-\nu^2u$, $\nu^4u$이고 $t$에 대한 $1$계, $2$계 도함수는 $-\nu^2u$, $\nu^4u$이다. $t \ge 0$에서 $|u| \le 1$이므로 (가)–(라)가 $M_2 = M_4 = \nu^4$으로 성립한다.

**(5).** $\delta = 2r - 1 > 0$으로 두고 $J$를 짝수, $\nu = J - 1$이라 하자. $\tfrac{\nu h}{2} = \tfrac{\pi}{2} - \tfrac{\pi}{2J}$이므로 $\sin\tfrac{\nu h}{2} = \cos\tfrac{\pi}{2J}$이다. $\rho = 4r\bigl( \cos\tfrac{\pi}{2J} \bigr)^2 - 1$로 두면, $|\sin y| \le |y|$([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (3))에 의해 $\bigl( \cos\tfrac{\pi}{2J} \bigr)^2 \ge 1 - \tfrac{\pi^2}{4J^2}$이고
$$
\rho \ge 4r - 1 - \frac{r\pi^2}{J^2}
$$
이다. $J^2 \ge r\pi^2/\delta$이면 오른쪽은 $4r - 1 - \delta = 2r = 1 + \delta$ 이상이므로 $\rho \ge 1 + \delta$이다.

$\nu$가 홀수이므로 $x_{J/2} = \tfrac{\pi}{2}$에서 $|\sin(\nu x_{J/2})| = 1$이다. (4)의 식은 초깃값에 $1/J$을 곱해도 같은 귀납으로 성립하므로 $0$ 이상인 모든 정수 $m$에서 $|U_{J/2,m}| = \rho^m/J$이다.

$k = r\pi^2/J^2$이다. $J^2 \ge 4r\pi^2/T$라 하고, $l$을 $2lk \le T$인 정수 가운데 가장 큰 것이라 하자([[archimedean-property|아르키메데스 성질]]의 (4)). $T/(4k) \ge 1$이므로
$$
\begin{aligned}
l &> \frac{T}{2k} - 1 \ge \frac{T}{4k} \\
&= \frac{TJ^2}{4r\pi^2} \ge 1
\end{aligned}
$$
이다. $m = 2l$로 두면 $t_m = 2lk \le T$이고, [[bernoulli-inequality|베르누이 부등식]]에 의해 $\rho^l \ge (1 + \delta)^l \ge 1 + l\delta > l\delta$이므로
$$
\begin{aligned}
|U_{J/2,m}| &= \frac{(\rho^l)^2}{J} \ge \frac{l^2\delta^2}{J} \\
&\ge \frac{\delta^2T^2}{16r^2\pi^4}\,J^3
\end{aligned}
$$
이다. 마지막 식은 $J \ge 1$에서 $J$의 양의 상수배 이상이므로, 주어진 $M$에 대하여 [[archimedean-property|아르키메데스 성질]]의 (1), (2)로 $J_0$을 잡아 $J \ge J_0$이면 $J^2$에 대한 두 조건이 성립하고 이 값이 $M$ 이상이게 할 수 있다. 끝 문장은 (4)의 함수에 $1/J$을 곱한 것이 (가)–(라)를 만족하고 $t \ge 0$에서 $\exp(-\nu^2t) \le 1$이라는 데에서 나온다.
:::

## 예시와 반례

:::example[자리를 열로 나눈 격자의 두 격자비]
$J = 10$, $f(x) = \sin x$이면 $h \approx 0.3142$, $h^2 \approx 0.0987$입니다. 시각 $t = 10h^2 \approx 0.98696$에서 막대 가운데 $x_5 = \tfrac{\pi}{2}$의 참값은 $\exp(-0.98696) \approx 0.372708$입니다.

- $r = \tfrac{1}{2}$, $m = 20$: $U_{5,m} \approx 0.366544$이고 오차는 약 $-0.0062$입니다. (3)의 어림은 $0.0325$입니다.
- $r = \tfrac{1}{6}$, $m = 60$: $U_{5,m} \approx 0.372715$이고 오차는 약 $0.000007$입니다. (3)의 어림은 $0.0162$입니다.

첫째 값은 (4)에 의해 $(\cos h)^{20}$과 같습니다. 둘째 오차가 눈에 띄게 작은 까닭이 있습니다. 이 해에서는 $t$에 대한 $2$계 도함수와 $x$에 대한 $4$계 도함수가 같은 함수여서 두 어긋남의 앞자리 항 $\tfrac{k}{2}$와 $\tfrac{h^2}{12}$이 서로 빼집니다. $r = \tfrac{1}{6}$이면 이 둘이 같습니다. (3)의 어림은 두 어긋남의 절댓값을 더하므로 이런 상쇄를 보지 못합니다.
:::

:::example[아주 작은 성분이 자라는 격자]
$J = 10$, $f(x) = \sin x + 10^{-3}\sin(9x)$라 하고 $r = 0.6$으로 두면, 둘째 성분에 곱하는 수는 $1 - 2.4\bigl( \cos\tfrac{\pi}{20} \bigr)^2 \approx -1.341$입니다. 가운데 점의 값 $U_{5,m}$은 $m = 20$에서 약 $0.653$(첫 성분의 참값은 약 $0.306$), $m = 30$에서 약 $6.85$(약 $0.169$)입니다. 같은 초깃값에 $r = 0.5$를 쓰면 $m = 20$과 같은 시각인 $24$걸음 뒤의 값이 약 $0.300$입니다.
:::

:::counterexample[격자비가 1/2 보다 크지만 값이 줄어드는 격자]
$J = 2$이면 안쪽 점이 $x_1$ 하나이고 $U_{1,m} = (1 - 2r)^mf(x_1)$입니다. $f(x_1) \ne 0$이고 $\tfrac{1}{2} < r < 1$이면 이 값은 부호를 바꾸며 $0$으로 갑니다. $J$를 정해 놓고 보면 $r > \tfrac{1}{2}$에서 값이 언제나 커지는 것은 아닙니다. (2)의 (iii)이 말하는 것은 부호가 바뀐다는 것이고, (5)가 말하는 것은 $r$을 그대로 두고 $J$를 키울 때의 일입니다.
:::

## 확인 질문

:::check[자리의 간격 $h$를 반으로 줄이면서 $r = \tfrac{1}{2}$을 지키면 같은 시각 $T$까지의 걸음 수와 (3)의 어림은 어떻게 변하는가?]
$k = \tfrac{1}{2}h^2$이 $\tfrac{1}{4}$이 되므로 걸음 수는 $4$배가 됩니다. (3)의 괄호 안은 $h^2\bigl( \tfrac{1}{4}M_2 + \tfrac{1}{12}M_4 \bigr)$이므로 $\tfrac{1}{4}$이 됩니다. 한 걸음에 셈하는 안쪽 점의 수도 약 $2$배로 늘어나므로 곱셈의 횟수는 약 $8$배입니다.
:::

:::check[$J = 100$이고 $r \le \tfrac{1}{2}$이면 시각 $1$까지 적어도 몇 걸음이 필요한가?]
$k \le \tfrac{1}{2}h^2 = \tfrac{\pi^2}{20000} \approx 0.000493$이므로 $mk \ge 1$이려면 $m \ge 20000/\pi^2 \approx 2026.4$, 곧 $2027$걸음 이상이 필요합니다.
:::
