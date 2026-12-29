---
title: 뇌터 정리
title_en: Noether's Theorem
aliases: [변분법의 뇌터 정리, 뇌터의 보존량, 대칭과 보존량, 무한소 대칭, Noether's theorem, symmetries and conserved quantities]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "70H33"]
level: undergrad
summary: 독립 변수와 미지함수를 함께 옮기는 한 매개변수 변환족이 범함수의 값을 일차까지 바꾸지 않으면, 극값곡선을 따라 일정한 양이 하나 나온다. 그런 변환족인지는 곡선이 들어 있지 않은 점마다의 항등식으로 확인할 수 있다. 에너지, 운동량, 각운동량의 보존이 모두 이 정리의 경우이다.
requires: [euler-lagrange-for-several-functions, open-set-in-metric-space, continuously-differentiable-map, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, k-times-continuously-differentiable-curve, regularity-of-extremals, rules-for-higher-derivatives-of-real-functions, chain-rule-along-a-curve, product-of-compact-spaces, closed-interval-is-compact, leibniz-integral-rule, change-of-variables, monotonicity-of-the-integral, derivative-rules, derivative-and-monotonicity, standard-basis]
proof: full
sources:
  - ref: chua-variational-principles
    loc: "대칭과 뇌터 정리 소절 (원고 1144–1287행)"
    checked: original
    note: "출처는 독립 변수와 미지함수를 함께 옮기는 변환에서 범함수의 값이 모든 구간에서 같다는 것을 대칭의 정의로 삼고, 미지함수만 옮기는 경우에 일차 항을 계산해 보존량을 얻는다. 시각의 이동은 미지함수의 변환으로 바꿔 적는다. 이 항목은 독립 변수를 옮기는 경우도 바로 계산하고, 매개변수가 0인 곳의 미분계수만 가정하며, 끝점의 값으로 정해지는 차이 g 를 허용한다. (1), (2), (3)의 계산은 이 항목에서 했다. (4)의 세 경우는 이 자리의 예와 같은 대상이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.3절 Hamiltonian mechanics, Theorem 8.9와 증명, 그 아래의 예 (pp.240–241)"
    checked: original
    note: "출처는 벡터장 f 의 흐름이 라그랑지언을 그대로 두면 L_v 와 f 의 곱이 일정하다는 것을 오일러–라그랑주 방정식으로 증명한다. 독립 변수를 옮기지 않고 g = 0 인 (3)이다. 아래의 예는 (4) 가운데 좌표 하나가 라그랑지언에 들어 있지 않은 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고, $\Omega \subseteq \mathbb{R}^{1+2n}$, $\Omega$의 원소 $(x, y, p)$, $L_x$, $L_{y_j}$, $L_{p_j}$와 극값곡선은 [[euler-lagrange-for-several-functions|미지함수가 여럿일 때의 오일러–라그랑주 방정식]]의 것이다. $\Omega$는 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이고 $L : \Omega \to \mathbb{R}$는 [[continuously-differentiable-map|연속미분가능]]하다. $W$는 $\mathbb{R}^{1+n}$의 공집합이 아닌 열린집합이고 그 원소를 $(x, y)$로 쓴다. 닫힌구간 $[\alpha, \beta]$ 위의 곡선 $y : [\alpha, \beta] \to \mathbb{R}^n$이 [[k-times-continuously-differentiable-curve|2번 연속미분가능]]하고 모든 $x$에서 $(x, y(x)) \in W$, $(x, y(x), y'(x)) \in \Omega$이면 $y$를 이 항목에서 **시험 곡선**이라 한다.

**변환족.** $\varepsilon_0 > 0$이고
$$
\begin{aligned}
X &: (-\varepsilon_0, \varepsilon_0) \times W \to \mathbb{R}, \\
Y &: (-\varepsilon_0, \varepsilon_0) \times W \to \mathbb{R}^n
\end{aligned}
$$
가 $(s, x, y)$의 함수로 [[second-partial-derivatives|두 번 연속미분가능]]하며 $W$의 모든 점에서 $X(0, x, y) = x$, $Y(0, x, y) = y$라 하자. $W$에서
$$
\begin{aligned}
\xi(x, y) &= \frac{\partial X}{\partial s}(0, x, y), \\
\phi_j(x, y) &= \frac{\partial Y_j}{\partial s}(0, x, y)
\end{aligned}
$$
로 정한다($1 \le j \le n$). $W$ 위의 연속미분가능한 함수 $h$에 대하여
$$
\begin{aligned}
&\dot{h}(x, y, p) \\
&\quad = \frac{\partial h}{\partial x}(x, y) + \sum_{k=1}^{n} p_k\,\frac{\partial h}{\partial y_k}(x, y)
\end{aligned}
$$
로 쓴다. 곡선 $y$가 미분가능하면 $\dot{h}(x, y(x), y'(x))$는 $h(x, y(x))$의 $x$에 대한 도함수이다.

**옮긴 곡선.** $y : [\alpha, \beta] \to \mathbb{R}^n$이 시험 곡선일 때 $X_s(x) = X(s, x, y(x))$, $Y_s(x) = Y(s, x, y(x))$로 쓴다. 아래 (1)에 의해 $s$가 $0$에 가까우면 $X_s$의 역함수가 있고, $\hat{y}_s = Y_s \circ X_s^{-1}$을 $y$를 **옮긴 곡선**이라 하며
$$
\begin{aligned}
&J_y(s) \\
&\quad = \int_{X_s(\alpha)}^{X_s(\beta)} L(x, \hat{y}_s(x), \hat{y}_s'(x))\,dx
\end{aligned}
$$
로 정한다.

**무한소 대칭.** $g : W \to \mathbb{R}$가 연속미분가능하다고 하자. 모든 닫힌구간 $[\alpha, \beta]$와 그 위의 모든 시험 곡선 $y$에서
$$
\begin{aligned}
J_y'(0) &= g(\beta, y(\beta)) \\
&\quad - g(\alpha, y(\alpha))
\end{aligned}
$$
일 때 $(X, Y)$를 $L$의 **$g$까지의 무한소 대칭**(infinitesimal symmetry up to $g$)이라 한다. $g = 0$이면 그냥 무한소 대칭이라 한다.

다음이 성립한다.

1. (일차 항) $y : [\alpha, \beta] \to \mathbb{R}^n$이 시험 곡선이면 $s_1 > 0$이 있어, $|s| \le s_1$인 모든 $s$에서 $X_s$는 순증가하고 $\hat{y}_s$는 2번 연속미분가능하며 그 정의역의 모든 $x$에서 $(x, \hat{y}_s(x), \hat{y}_s'(x)) \in \Omega$이다. $J_y$는 $[-s_1, s_1]$에서 미분가능하고
   $$
   \begin{aligned}
   &J_y'(0) = \int_\alpha^\beta \Bigl( \xi L_x + \sum_{j=1}^{n} \phi_j L_{y_j} \\
   &\qquad + \sum_{j=1}^{n} (\dot{\phi}_j - p_j\dot{\xi})\,L_{p_j} \\
   &\qquad + \dot{\xi}\,L \Bigr)\,dx
   \end{aligned}
   $$
   이다. 피적분함수는 $(x, y(x), y'(x))$에서의 값이다.
2. (점마다의 판정) $(X, Y)$가 $L$의 $g$까지의 무한소 대칭인 것은 정확히, $(x, y) \in W$인 $\Omega$의 모든 점 $(x, y, p)$에서
   $$
   \begin{aligned}
   &\xi L_x + \sum_{j=1}^{n} \phi_j L_{y_j} \\
   &\quad + \sum_{j=1}^{n} (\dot{\phi}_j - p_j\dot{\xi})\,L_{p_j} \\
   &\quad + \dot{\xi}\,L = \dot{g}
   \end{aligned}
   $$
   일 때이다.
3. (**뇌터 정리**) $(X, Y)$가 $L$의 $g$까지의 무한소 대칭이고, $a < b$이며, $y : [a, b] \to \mathbb{R}^n$이 $L$의 극값곡선이고 시험 곡선이라 하자. 그러면
   $$
   \begin{aligned}
   Q(x) &= \sum_{j=1}^{n} \phi_j\,L_{p_j} \\
   &\quad + \xi\,\Bigl(L - \sum_{j=1}^{n} y_j'\,L_{p_j}\Bigr) \\
   &\quad - g
   \end{aligned}
   $$
   는 $[a, b]$에서 상수이다. $\xi$, $\phi_j$, $g$는 $(x, y(x))$에서, $L$과 $L_{p_j}$는 $(x, y(x), y'(x))$에서의 값이다. $Q$를 이 대칭의 **보존량**(conserved quantity)이라 한다.
4. (세 경우) $W = \mathbb{R}^{1+n}$이라 하자. 아래의 양은 시험 곡선인 모든 극값곡선을 따라 상수이다.
   - (i) (독립 변수의 이동) $\Omega$에서 $L_x = 0$이면 $X = x + s$, $Y = y$는 무한소 대칭이고 보존량은 $L - \sum_{j=1}^{n} y_j'\,L_{p_j}$이다.
   - (ii) (평행이동) $j$를 고정하고 $e_j$를 $\mathbb{R}^n$의 [[standard-basis|표준기저]]의 원소라 하자. $\Omega$에서 $L_{y_j} = 0$이면 $X = x$, $Y = y + se_j$는 무한소 대칭이고 보존량은 $L_{p_j}$이다.
   - (iii) (회전) $n = 2$이고 $\Omega$에서 $y_1L_{y_2} - y_2L_{y_1} + p_1L_{p_2} - p_2L_{p_1} = 0$이면 $X = x$,
     $$
     \begin{aligned}
     Y = (&y_1\cos s - y_2\sin s, \\
     &y_1\sin s + y_2\cos s)
     \end{aligned}
     $$
     는 무한소 대칭이고 보존량은 $y_1L_{p_2} - y_2L_{p_1}$이다.
:::

:::english
Let $n$ be a natural number, let $\Omega \subseteq \mathbb{R}^{1+2n}$ be a nonempty open set with elements $(x, y, p)$, and let $L : \Omega \to \mathbb{R}$ be continuously differentiable. Let $W$ be a nonempty open subset of $\mathbb{R}^{1+n}$ with elements $(x, y)$. A curve $y : [\alpha, \beta] \to \mathbb{R}^n$ on a closed interval is called a *test curve* in this entry if it is twice continuously differentiable and $(x, y(x)) \in W$, $(x, y(x), y'(x)) \in \Omega$ for all $x$.

**Family of transformations.** Let $\varepsilon_0 > 0$ and let $X : (-\varepsilon_0, \varepsilon_0) \times W \to \mathbb{R}$ and $Y : (-\varepsilon_0, \varepsilon_0) \times W \to \mathbb{R}^n$ be twice continuously differentiable in $(s, x, y)$, with $X(0, x, y) = x$ and $Y(0, x, y) = y$ on $W$. On $W$ put $\xi = \partial X / \partial s$ and $\phi_j = \partial Y_j / \partial s$ at $s = 0$. For a continuously differentiable function $h$ on $W$ write $\dot{h}(x, y, p) = \partial h / \partial x + \sum_{k=1}^{n} p_k\,\partial h / \partial y_k$. If the curve $y$ is differentiable, $\dot{h}(x, y(x), y'(x))$ is the derivative of $h(x, y(x))$ with respect to $x$.

**Transformed curve.** For a test curve $y : [\alpha, \beta] \to \mathbb{R}^n$ write $X_s(x) = X(s, x, y(x))$ and $Y_s(x) = Y(s, x, y(x))$. By (1) below $X_s$ has an inverse for $s$ near $0$. We call $\hat{y}_s = Y_s \circ X_s^{-1}$ the *transformed curve*, and put $J_y(s) = \int_{X_s(\alpha)}^{X_s(\beta)} L(x, \hat{y}_s(x), \hat{y}_s'(x))\,dx$.

**Infinitesimal symmetry.** Let $g : W \to \mathbb{R}$ be continuously differentiable. If $J_y'(0) = g(\beta, y(\beta)) - g(\alpha, y(\alpha))$ for every closed interval $[\alpha, \beta]$ and every test curve $y$ on it, then $(X, Y)$ is called an *infinitesimal symmetry of $L$ up to $g$*. If $g = 0$ we just say infinitesimal symmetry.

The following hold.

1. (First-order term) If $y : [\alpha, \beta] \to \mathbb{R}^n$ is a test curve, there is $s_1 > 0$ such that for all $s$ with $|s| \le s_1$ the function $X_s$ is strictly increasing, $\hat{y}_s$ is twice continuously differentiable, and $(x, \hat{y}_s(x), \hat{y}_s'(x)) \in \Omega$ for all $x$ in its domain. $J_y$ is differentiable on $[-s_1, s_1]$, and $J_y'(0) = \int_\alpha^\beta \bigl( \xi L_x + \sum_j \phi_j L_{y_j} + \sum_j (\dot{\phi}_j - p_j\dot{\xi})\,L_{p_j} + \dot{\xi}\,L \bigr)\,dx$, the integrand being evaluated at $(x, y(x), y'(x))$.
2. (Pointwise criterion) $(X, Y)$ is an infinitesimal symmetry of $L$ up to $g$ exactly when $\xi L_x + \sum_j \phi_j L_{y_j} + \sum_j (\dot{\phi}_j - p_j\dot{\xi})\,L_{p_j} + \dot{\xi}\,L = \dot{g}$ at every point $(x, y, p)$ of $\Omega$ with $(x, y) \in W$.
3. (**Noether's theorem**) Let $(X, Y)$ be an infinitesimal symmetry of $L$ up to $g$, let $a < b$, and let $y : [a, b] \to \mathbb{R}^n$ be an extremal of $L$ that is a test curve. Then $Q = \sum_j \phi_j L_{p_j} + \xi\,\bigl(L - \sum_j y_j' L_{p_j}\bigr) - g$ is constant on $[a, b]$. Here $\xi$, $\phi_j$, $g$ are evaluated at $(x, y(x))$, and $L$, $L_{p_j}$ at $(x, y(x), y'(x))$. We call $Q$ the *conserved quantity* of this symmetry.
4. (Three cases) Let $W = \mathbb{R}^{1+n}$. The quantities below are constant along every extremal that is a test curve.
   - (i) (Shift of the independent variable) If $L_x = 0$ on $\Omega$, then $X = x + s$, $Y = y$ is an infinitesimal symmetry with conserved quantity $L - \sum_j y_j' L_{p_j}$.
   - (ii) (Translation) Fix $j$ and let $e_j$ be the element of the standard basis of $\mathbb{R}^n$. If $L_{y_j} = 0$ on $\Omega$, then $X = x$, $Y = y + se_j$ is an infinitesimal symmetry with conserved quantity $L_{p_j}$.
   - (iii) (Rotation) If $n = 2$ and $y_1L_{y_2} - y_2L_{y_1} + p_1L_{p_2} - p_2L_{p_1} = 0$ on $\Omega$, then $X = x$, $Y = (y_1\cos s - y_2\sin s,\ y_1\sin s + y_2\cos s)$ is an infinitesimal symmetry with conserved quantity $y_1L_{p_2} - y_2L_{p_1}$.
:::

## 직관

$L$에 $x$가 없으면 벨트라미 항등식이, $y$가 없으면 $L_p$가 일정하다는 것이 나왔습니다. 두 경우 모두 "무엇을 옮겨도 $L$이 그대로"라는 사정이 있습니다. 뇌터 정리는 이 둘을 한 가지 계산으로 묶고, 회전처럼 여러 변수를 섞는 변환까지 넓힙니다.

핵심은 같은 양을 두 번 계산하는 것입니다. 극값곡선 $y$를 변환으로 조금 옮기면 범함수의 값이 변하는 정도를 두 가지로 말할 수 있습니다. 대칭이라는 가정은 그 변화가 $g$의 차뿐이라고 합니다. 한편 극값곡선에서는 안쪽의 기여가 모두 지워지고 양 끝의 기여만 남습니다. 두 값이 같으므로 왼쪽 끝과 오른쪽 끝에서 같은 양이 나옵니다. 구간을 어떻게 잘라도 그렇습니다.

가정은 $s = 0$에서의 미분계수에만 걸려 있습니다. $J_y(s)$가 $s$에 전혀 무관하면 물론 $J_y'(0) = 0$이지만, 정리에는 그만큼이 필요하지 않습니다. 그래서 (2)처럼 변환을 끝까지 계산하지 않고 식 하나로 확인할 수 있습니다.

대수의 뇌터 환과는 다른 대상입니다.

## 증명

:::idea
옮긴 곡선의 적분을 $[\alpha, \beta]$ 위의 적분으로 치환하고 $s$로 미분한다. 극값곡선에서는 그 피적분함수가 $\sum \phi_jL_{p_j} + \xi(L - \sum y_j'L_{p_j})$의 도함수이다.
:::

:::hint
$x = X_s(u)$로 치환하면 $\hat{y}_s'(X_s(u)) = Y_s'(u)/X_s'(u)$이다. $s = 0$에서 $X_s' = 1$이다.
:::

:::hint
(2)에서 점마다의 식을 얻으려면, 주어진 점 $(x_0, y_0, p_0)$을 지나는 직선을 시험 곡선으로 쓰고 구간을 줄여 보라.
:::

:::proof
**(1).** $s_0 = \varepsilon_0/2$라 하고 $R = [-s_0, s_0] \times [\alpha, \beta]$에서
$$
\begin{aligned}
m(s, x) &= X_s'(x) \\
&= \frac{\partial X}{\partial x} + \sum_{k=1}^{n} \frac{\partial X}{\partial y_k}\,y_k'(x), \\
q_j(s, x) &= (Y_j)_s'(x) \\
&= \frac{\partial Y_j}{\partial x} + \sum_{k=1}^{n} \frac{\partial Y_j}{\partial y_k}\,y_k'(x)
\end{aligned}
$$
로 둔다. 편도함수는 $(s, x, y(x))$에서의 값이고, 등식은 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)이다. $m$과 $q_j$는 연속이다. $X$와 $Y$가 두 번 연속미분가능하므로 $m$과 $q_j$는 $s$에 대해 편미분가능하고 그 편도함수도 연속이다. $X_0(x) = x$, $Y_0(x) = y(x)$이므로 $m(0, x) = 1$, $q_j(0, x) = y_j'(x)$이다. $q = (q_1, \dots, q_n)$으로 쓴다.

$R$에서 $m(s, x) > \tfrac{1}{2}$이고 $(X_s(x), Y_s(x), q(s, x)/m(s, x)) \in \Omega$인 점 전체는 $R$의 열린집합이고 $\{0\} \times [\alpha, \beta]$를 포함한다. [[closed-interval-is-compact|닫힌구간은 콤팩트]]하므로 [[product-of-compact-spaces|콤팩트 공간의 곱]]의 (1)의 (i)에 의해 $s_1 > 0$이 있어 $[-s_1, s_1] \times [\alpha, \beta]$가 이 집합에 포함된다.

$|s| \le s_1$이라 하자. [[regularity-of-extremals|극값곡선의 정칙성]]의 (4)에 의해 $X_s$와 $Y_s$는 2번 연속미분가능하다. $X_s' > 0$이므로 $X_s$는 순증가하고, [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (8)에 의해 $X_s^{-1} : [X_s(\alpha), X_s(\beta)] \to [\alpha, \beta]$도 2번 연속미분가능하다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (3)에 의해 $\hat{y}_s$는 2번 연속미분가능하고 $\hat{y}_s'(X_s(u)) = q(s, u)/m(s, u)$이다. 따라서 $\hat{y}_s$에 관한 앞의 주장이 모두 성립한다. [[change-of-variables|치환적분]]의 (1)에 의해
$$
\begin{aligned}
J_y(s) &= \int_\alpha^\beta \Lambda(s, u)\,du, \\
\Lambda &= L\Bigl(X_s, Y_s, \frac{q}{m}\Bigr)\,m
\end{aligned}
$$
이다. $L$이 연속미분가능하므로 $\Lambda$와 $\dfrac{\partial \Lambda}{\partial s}$는 $[-s_1, s_1] \times [\alpha, \beta]$에서 연속이고, [[leibniz-integral-rule|적분 기호 안의 미분]]의 (1)에 의해 $J_y$는 미분가능하며 $J_y'(s) = \int_\alpha^\beta \dfrac{\partial \Lambda}{\partial s}(s, u)\,du$이다.

$s = 0$에서 $X_s$와 $(Y_j)_s$의 $s$에 대한 미분계수는 $\xi$와 $\phi_j$이다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭성]]의 (2)에 의해
$$
\begin{aligned}
\frac{\partial m}{\partial s}(0, x) &= \frac{\partial \xi}{\partial x} + \sum_{k=1}^{n} \frac{\partial \xi}{\partial y_k}\,y_k' \\
&= \dot{\xi}
\end{aligned}
$$
이고 같은 까닭으로 $\dfrac{\partial q_j}{\partial s}(0, x) = \dot{\phi}_j$이다. $m(0, x) = 1$이므로 $q_j/m$의 $s = 0$에서의 미분계수는 $\dot{\phi}_j - y_j'\dot{\xi}$이다. 연쇄법칙과 곱의 법칙에 의해
$$
\begin{aligned}
\frac{\partial \Lambda}{\partial s}(0, x) = {} &\xi L_x + \sum_{j=1}^{n} \phi_j L_{y_j} \\
&+ \sum_{j=1}^{n} (\dot{\phi}_j - y_j'\dot{\xi})\,L_{p_j} \\
&+ L\,\dot{\xi}
\end{aligned}
$$
이다.

**(2).** 왼쪽에서 오른쪽을 뺀 함수를 $e(x, y, p)$라 하자. $e$는 연속이다. $y$가 $[\alpha, \beta]$ 위의 시험 곡선이면 $\dot{g}(x, y(x), y'(x))$는 $g(x, y(x))$의 도함수이므로, (1)과 미적분의 기본정리에 의해
$$
\begin{aligned}
&J_y'(0) - g(\beta, y(\beta)) + g(\alpha, y(\alpha)) \\
&\quad = \int_\alpha^\beta e(x, y(x), y'(x))\,dx
\end{aligned}
$$
이다. 모든 점에서 $e = 0$이면 $(X, Y)$는 $g$까지의 무한소 대칭이다.

거꾸로 $(X, Y)$가 $g$까지의 무한소 대칭이고, $(x_0, y_0, p_0) \in \Omega$, $(x_0, y_0) \in W$라 하자. $y(x) = y_0 + (x - x_0)p_0$으로 두면 $r > 0$이 있어, $[\alpha, \beta] \subseteq [x_0 - r, x_0 + r]$인 모든 $[\alpha, \beta]$에서 $y$는 시험 곡선이다. $x$의 연속함수 $e(x, y(x), p_0)$의 적분은 이런 모든 $[\alpha, \beta]$에서 $0$이다. $e(x_0, y_0, p_0) > 0$이면 $x_0$을 원소로 갖는 어떤 $[\alpha, \beta]$에서 이 함수가 어떤 양수 $c$ 이상이고, [[monotonicity-of-the-integral|적분의 단조성]]에 의해 적분은 $c(\beta - \alpha) > 0$ 이상이다. 이것은 모순이다. 음수일 때도 같다. 따라서 $e(x_0, y_0, p_0) = 0$이다.

**(3).** $y$는 2번 연속미분가능한 극값곡선이다. 미지함수가 여럿일 때의 오일러–라그랑주 방정식의 (2)에 의해 $L_{p_j}$는 $x$의 함수로 미분가능하고 $\frac{d}{dx}L_{p_j} = L_{y_j}$이다. 같은 항목의 (6)에 의해 $h = L - \sum_{j=1}^{n} y_j'L_{p_j}$는 미분가능하고 $h' = L_x$이다. [[derivative-rules|미분의 계산 규칙]]의 (4)에 의해
$$
\begin{aligned}
&\frac{d}{dx}\Bigl(\sum_{j=1}^{n} \phi_j L_{p_j} + \xi h\Bigr) \\
&= \sum_{j=1}^{n} \bigl(\dot{\phi}_j L_{p_j} + \phi_j L_{y_j}\bigr) \\
&\quad + \dot{\xi}\Bigl(L - \sum_{j=1}^{n} y_j'L_{p_j}\Bigr) \\
&\quad + \xi L_x
\end{aligned}
$$
이다. 이것은 (2)의 식의 왼쪽을 $(x, y(x), y'(x))$에서 계산한 것이므로 $\dot{g}$와 같고, $\dot{g}$는 $g(x, y(x))$의 도함수이다. 따라서 $Q' = 0$이고 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $Q$는 상수이다.

**(4).** (2)의 식에 넣는다. (i)에서 $\xi = 1$, $\phi_j = 0$이고 $\dot{\xi} = 0$이므로 왼쪽은 $L_x = 0$이다. (ii)에서 $\xi = 0$이고 $\phi_j = 1$, 나머지 $\phi_k$는 $0$이므로 왼쪽은 $L_{y_j} = 0$이다. (iii)에서 $\xi = 0$, $\phi = (-y_2, y_1)$이고 $\dot{\phi} = (-p_2, p_1)$이므로 왼쪽은
$$
\begin{aligned}
&-y_2L_{y_1} + y_1L_{y_2} \\
&\quad - p_2L_{p_1} + p_1L_{p_2} = 0
\end{aligned}
$$
이다. 세 경우 모두 $g = 0$인 무한소 대칭이고, 보존량은 (3)의 식에 $\xi$와 $\phi$를 넣은 것이다.
:::

## 예시와 반례

:::example[독립 변수를 늘이는 변환]
$n = 1$, $\Omega = \{(x, y, p) : x > 0\}$, $L = xp^2$이고 $W = \{(x, y) : x > 0\}$이라 합시다. $X = e^s x$, $Y = y$이면 $\xi = x$, $\phi = 0$, $\dot{\xi} = 1$입니다. (2)의 왼쪽은 $xp^2 - p \cdot 2xp + xp^2 = 0$이므로 무한소 대칭입니다. 보존량은 $x(xp^2 - 2xp^2) = -(xp)^2$이고 $p = y'$입니다. 오일러–라그랑주 방정식이 $(2xy')' = 0$이므로 $xy'$이 일정하다는 것과 맞습니다.
:::

:::example[$g$가 필요한 대칭]
$n = 1$, $\Omega = \mathbb{R}^3$, $L = \tfrac{1}{2}p^2 - y$라 합시다. $L$에 $y$가 들어 있지만 $X = x$, $Y = y + s$에서 $\phi = 1$이고 (2)의 왼쪽은 $L_y = -1$입니다. $g(x, y) = -x$로 두면 $\dot{g} = -1$이므로 $g$까지의 무한소 대칭입니다. 보존량은 $y' + x$입니다. 오일러–라그랑주 방정식 $y'' = -1$과 맞습니다.
:::

:::counterexample[극값곡선이 아닌 곡선에서]
$L = \tfrac{1}{2}p^2$은 $x$에 무관하므로 (4)의 (i)의 보존량은 $-\tfrac{1}{2}(y')^2$입니다. 극값곡선이 아닌 $y = x^2$에서는 이 값이 $-2x^2$으로 변합니다. 보존은 대칭만으로 나오지 않고 방정식을 함께 써야 나옵니다.
:::

:::counterexample[방정식의 해를 해로 옮기지만 대칭이 아닌 변환]
$L = \tfrac{1}{2}p^2$과 $X = x$, $Y = e^s y$를 봅시다. 극값곡선은 일차함수이고, 이 변환은 일차함수를 일차함수로 옮깁니다. 그러나 (2)의 왼쪽은 $\dot{\phi}L_p = p^2$이고, $\dot{g}$는 $p$의 일차식이므로 어떤 $g$로도 같아지지 않습니다. 실제로 $\phi L_p = yy'$은 극값곡선 $y = x$에서 $x$로 변합니다.
:::

## 확인 질문

:::check[(4)의 (iii)의 가정은 $L$이 어떤 꼴이면 바로 확인되는가?]
$L$이 $y$와 $p$를 $\lVert y \rVert$, $\lVert p \rVert$, $\langle y, p \rangle$를 통해서만 쓰면 $y$와 $p$를 같은 각만큼 돌려도 $L$의 값이 같습니다. 이 등식을 각으로 미분해 각이 $0$인 곳의 값을 쓰면 (iii)의 가정이 나옵니다. $L = \tfrac{1}{2}\lVert p \rVert^2 - V(\lVert y \rVert)$가 그런 예입니다.
:::

:::check[$g$에 상수를 더하면 무엇이 바뀌는가?]
$\dot{g}$가 그대로이므로 $g$까지의 무한소 대칭이라는 것은 바뀌지 않습니다. 보존량 $Q$는 그 상수만큼 줄어들 뿐이고, 상수라는 사실은 같습니다.
:::
