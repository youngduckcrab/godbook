---
title: 선형화에 의한 불안정 판정
title_en: Instability by Linearization
aliases: [선형화로 보는 불안정, 불안정 판정, linearized instability, instability theorem]
kind: theorem
field: ordinary-differential-equations
msc: ["34D20", "34D05"]
level: undergrad
proof: full
summary: "자율 연립 방정식 x′ = f(x)의 평형점 p 에서 f 가 전미분가능하고 야코비 행렬의 특성다항식의 복소수 근 가운데 실수부가 양수인 것이 있으면 p 는 불안정이다. 더 정확히, 한 방향으로 p 에 얼마든지 가까이에서 출발해도 정해진 공을 벗어나는 해가 있다. 실수부가 가장 큰 근들의 방향에서 잰 크기에서 나머지 방향의 크기를 뺀 이차식이 지수함수보다 느리지 않게 자란다는 것으로 증명한다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, finite-sum-of-reals, linearity-and-order-of-finite-sums, maximum-of-finite-set, interval, derivative, derivative-rules, derivative-and-monotonicity, exponential-function, laws-of-exponential-function, real-function-space, standard-inner-product, norm-in-inner-product-space, open-ball, heine-borel-in-rn, total-derivative, jacobian-matrix, curves-and-mean-value-inequality, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-finite-sum, complex-roots-of-characteristic-polynomial, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, eigenvalue-over-a-field, eigenvalues-of-complexified-real-matrix, jordan-block-over-a-ring, complex-jordan-normal-form, standard-complex-inner-product, norm-in-complex-inner-product-space, complex-cauchy-schwarz-inequality, characteristic-polynomial-2x2, matrix-exponential, equilibrium-and-stability, stability-of-linear-systems, stability-examples, flow-of-an-autonomous-system, linearization-at-an-equilibrium, asymptotic-stability-by-linearization]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "9.2절 Stable and unstable manifolds, Theorem 9.5 뒤의 문단 (p.260), Problem 9.4, 9.5, 9.7, 9.8 (p.261); 6.5절 Stability of fixed points, Problem 6.15 (p.200)"
    checked: original
    note: "출처는 p.260 에서 'if the fixed point x0 of f is hyperbolic and A has at least one eigenvalue with positive real part, then x0 is unstable (why?)'라고 적는다. hyperbolic 은 실수부가 0 인 고윳값이 없다는 뜻이고, 출처는 이것을 안정 다양체와 불안정 다양체에 관한 앞의 정리들에서 따라오는 것으로 적으며 까닭은 독자에게 묻는다. 이 항목의 진술 (1)은 실수부가 0 인 근이 함께 있어도 된다는 점에서 가정이 더 약하고, 증명은 그 정리들을 쓰지 않고 이차식 하나의 크기를 따라가는 다른 길이다. 진술 (4)의 한 변수 경우는 Problem 6.15 의 뒷부분(f′(x₀) > 0 이면 unstable)과 같은 내용이다. 예시 '실수부가 음수인 근도 있는 평면의 방정식'은 Problem 9.4, 9.5, 9.7 처럼 평형점마다 야코비 행렬로 안정성을 읽는 같은 종류의 계산이다."
  - ref: lebl-diffyqs
    loc: "8.2.2 소절 Stability and classification of isolated critical points, Table 8.1 (p.358), Example 8.2.1 (p.358), Example 8.2.2 (p.359); 8.2.5 소절 Exercises, Exercise 8.2.1 (p.362), 8.2.104 (p.363)"
    checked: original
    note: "출처의 Table 8.1 은 평면의 방정식에서 야코비 행렬의 고윳값의 부호로 평형점의 종류와 안정성을 읽는 표이고 증명은 싣지 않는다. 고윳값이 모두 양수인 줄, 부호가 다른 줄, 실수부가 양수인 복소수인 줄이 진술 (1)에 해당한다. 예시 '실수부가 음수인 근도 있는 평면의 방정식'은 Example 8.2.1, 8.2.2 에서 saddle point 를 가려내는 계산과 같은 종류이다. Exercise 8.2.104 는 한 변수 방정식에서 도함수의 값으로 안정성을 읽는 문제이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이며, $f : U \to \mathbb{R}^n$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 자율 연립 방정식 $x' = f(x)$, $x \in U$에서 출발한 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$, 평형점, 불안정은 그 항목의 것이다. $p \in U$는 $x' = f(x)$의 평형점이고 $f$는 $p$에서 [[total-derivative|전미분가능]]하며, $A = [Df(p)]$는 [[linearization-at-an-equilibrium|평형점에서의 선형화]]의 $n \times n$ 실행렬이다. "$A$의 특성다항식의 복소수 근"은 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 것이고, 닫힌 공 $C(p, r)$는 [[open-ball]]의 것이다.

$A$의 특성다항식의 복소수 근 $c$ 가운데 $0 < \operatorname{Re} c$인 것이 있다고 하자. 다른 근의 실수부는 음수여도, $0$이어도, 양수여도 된다. 그러면 다음이 성립한다.

1. (불안정) $p$는 $x' = f(x)$의 불안정인 평형점이다.
2. (벗어나는 해의 방향) $C(p, r) \subseteq U$인 양수 $r$과 $v \ne 0$인 $v \in \mathbb{R}^n$이 있어 다음이 성립한다: $s \ne 0$이고 $p + sv \in C(p, r)$인 모든 실수 $s$에 대하여, $x = p + sv$라 하면 $0 \le t$이고 $\lVert \varphi_x(t) - p \rVert > r$인 $t \in I_x$가 있다.

또 다음이 성립한다.

3. (선형 방정식) $B$가 $n \times n$ 실행렬이고 $B$의 특성다항식의 복소수 근 가운데 실수부가 양수인 것이 있으면, $0$은 $x' = Bx$의 불안정인 평형점이다.
4. ($n = 1$) $J$와 $g : J \to \mathbb{R}$가 평형점과 점근 안정의 (4)의 것이고, $c \in J$, $g(c) = 0$이며 $g$가 $c$에서 [[derivative|미분가능]]하다고 하자. $0 < g'(c)$이면 $c$는 $y' = g(y)$의 불안정인 평형점이다.
:::

:::english
$n$ is a natural number, $U$ is an open subset of $\mathbb{R}^n$, and $f : U \to \mathbb{R}^n$ satisfies the assumption of the entry on equilibrium points and asymptotic stability; the system $x' = f(x)$, the maximal solution $\varphi_x : I_x \to \mathbb{R}^n$ starting at $x \in U$, equilibrium points and instability are those of that entry. Let $p \in U$ be an equilibrium point of $x' = f(x)$ at which $f$ is totally differentiable, let $A = [Df(p)]$ be the real $n \times n$ matrix of the entry on linearization, and let $C(p, r)$ be the closed ball.

Suppose that the characteristic polynomial of $A$ has a complex root $c$ with $\operatorname{Re} c > 0$. The real parts of the other roots may be negative, zero or positive. Then the following hold.

1. (Instability) $p$ is an unstable equilibrium point of $x' = f(x)$.
2. (Directions of escape) There are $r > 0$ with $C(p, r) \subseteq U$ and $v \in \mathbb{R}^n$, $v \ne 0$, such that for every real $s \ne 0$ with $p + sv \in C(p, r)$, putting $x = p + sv$, there is $t \in I_x$ with $t \ge 0$ and $\lVert \varphi_x(t) - p \rVert > r$.

Moreover:

3. (Linear systems) If $B$ is a real $n \times n$ matrix whose characteristic polynomial has a complex root with positive real part, then $0$ is an unstable equilibrium point of $x' = Bx$.
4. ($n = 1$) Let $J$ and $g : J \to \mathbb{R}$ be as in (4) of the entry on equilibrium points and asymptotic stability, let $c \in J$, $g(c) = 0$, and let $g$ be differentiable at $c$. If $g'(c) > 0$, then $c$ is an unstable equilibrium point of $y' = g(y)$.
:::

## 직관

$y_1' = y_1$, $y_2' = -y_2$를 생각합시다. 첫째 방향은 늘고 둘째 방향은 줄어듭니다. $h(y) = y_1^2 - y_2^2$이라 하면 해를 따라 $h' = 2y_1^2 + 2y_2^2 \ge 2h$입니다. 그래서 $h$가 양수인 곳에서 출발하면 $h$가 지수함수보다 느리지 않게 자라고, $h(y) \le \lVert y \rVert^2$이므로 해는 언젠가 멀어집니다. 여기에 작은 나머지 $q(y)$를 더해도 $h' \ge kh$인 양수 $k$는 남습니다. 해가 $0$ 가까이에 있는 동안에는 말입니다. 그러니 해는 $0$ 가까이에 계속 있을 수 없습니다.

일반적인 $A$에서도 같은 일을 합니다. 실수부가 가장 큰 근들에 딸린 방향의 크기를 더하고, 나머지 방향의 크기를 빼서 $h$를 만듭니다. "늘어나는 방향"과 "줄어드는 방향"으로 나누지 않고 "가장 빨리 늘어나는 방향"과 "그 밖"으로 나누는 것이 요점입니다. 둘의 빠르기 사이에 틈이 있어서, 작은 방해를 그 틈으로 흡수할 수 있습니다. 실수부가 $0$인 근이 있어도 문제가 되지 않는 까닭입니다.

실수부가 양수라는 가정은 $k > 0$이라는 곳에서 쓰입니다. 이 가정이 없으면 $h$가 자란다고 말할 수 없습니다. 결론은 "$p$ 가까이에서 출발한 모든 해가 멀어진다"가 아니라 "얼마든지 가까이에 멀어지는 해가 있다"입니다.

## 증명

:::idea
$\iota(A)$를 조르당 표준형과 비슷한 꼴 $QNQ^{-1}$로 쓰되 대각선 바로 위의 $1$을 작은 수 $\delta$로 바꾼다. 좌표 $z = Q^{-1}\iota(y)$에서, 실수부가 가장 큰 대각성분의 자리에는 $+$, 다른 자리에는 $-$를 붙여 $|z_w|^2$을 더한 것을 $h(y)$라 한다. 해가 $p$ 가까이에 머무는 동안 $h' \ge kh$임을 보이고, $h(v) > 0$인 실벡터 $v$를 찾는다.
:::

:::hint
$\iota(A)$ 대신 $\delta^{-1}A$의 복소 조르당 표준형을 구하고 $\delta$를 곱하면 대각선 바로 위의 성분이 $\delta$나 $0$이 된다.
:::

:::hint
$2|z_w||z_{w+1}| \le |z_w|^2 + |z_{w+1}|^2$을 써서, 대각성분이 아닌 데서 오는 항과 나머지 $q$에서 오는 항을 모두 $\lVert z \rVert^2$의 작은 배수로 어림한다.
:::

:::hint
복소 고유벡터 $\zeta$를 $\iota(v_1) + i\iota(v_2)$로 쓰고, $\zeta$와 $\overline{\zeta}$에서의 값의 합을 $h(v_1) + h(v_2)$로 나타내 본다.
:::

:::proof
실수 $x$를 복소수 자리에 쓰면 $\iota(x)$를 뜻한다([[complex-field]]의 약속). $\mathbb{C}^n$에는 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]과 그 노름([[norm-in-complex-inner-product-space|복소 내적공간의 노름]])을 준다. 그 항목의 (8)에 의해 $z \in \mathbb{C}^n$이면 $\lVert z \rVert^2 = \sum_{w=1}^{n}|z_w|^2$이고, $y \in \mathbb{R}^n$이면 $\lVert \iota(y) \rVert = \lVert y \rVert$이다.

**1단계 (상수 $a$, $b$, $\delta$, $k$).** [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 (2)에 의해 $A$의 특성다항식의 복소수 근은 길이 $n$인 열의 항들이므로, 그 실수부 전체의 집합 $R$은 공집합이 아닌 유한집합이다. [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]에 의해 $a = \max R$이 있고, 가정에 의해 $0 < a$이다. $b$를 $0$과, $a$보다 작은 $R$의 원소 전체로 된 유한집합의 최댓값이라 하자. $R$에 $a$보다 작은 원소가 없으면 $b = 0$이다. 어느 경우이든
$$
0 \le b < a
$$
이고, 근의 실수부가 $a$가 아니면 그 실수부는 $b$ 이하이다.
$$
\delta = \frac{a - b}{8}, \qquad k = 2a - 4\delta
$$
라 하자. $0 < \delta$이고, $4\delta = (a - b)/2$이므로 $k = (3a + b)/2 > 0$이다. 또
$$
\begin{aligned}
&(2a - 4\delta) - (2b + 4\delta) \\
&\quad = 2(a - b) - 8\delta = a - b > 0
\end{aligned}
$$
이므로 $2b + 4\delta < k$이다.

**2단계 (좌표).** 실행렬 $\delta^{-1}A$에 [[complex-jordan-normal-form|복소 조르당 표준형]]의 (4)의 (i)을 쓰면, 가역인 복소 행렬 $Q$와 복소수 $\lambda_1, \dots, \lambda_\nu$와 자연수 $m_1, \dots, m_\nu$로 정한, 블록이 차례로 $J_{m_1}(\lambda_1), \dots, J_{m_\nu}(\lambda_\nu)$인 조르당 행렬 $M$이 있어 $\iota(\delta^{-1}A) = QMQ^{-1}$이다. $N = \delta M$이라 하면
$$
\iota(A) = QNQ^{-1}
$$
이다. $\{1, \dots, n\}$의 원소 $w$는 [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 (1)의 (i)에 의해 블록의 번호 $l$과 그 블록 안의 자리 $j$로 하나씩 나타나고, 이때 "$w$는 $l$번째 블록의 $j$번째 자리"라 하자. 그런 $w$에 대하여 $d_w = \delta\lambda_l$이라 하고, $j < m_l$이면 $\varepsilon_w = 1$, $j = m_l$이면 $\varepsilon_w = 0$이라 한다. 같은 항목의 (3)의 (iii)에 의해 $z \in \mathbb{C}^n$이면 $Nz$의 $w$번째 값은
$$
(Nz)_w = d_w z_w + \delta\varepsilon_w z_{w+1}
$$
이다. $\varepsilon_w = 0$이면 둘째 항은 $0$으로 읽는다. 마지막 블록의 끝자리가 $n$이므로 $\varepsilon_n = 0$이다. $\varepsilon_w = 1$이면 $w$와 $w + 1$은 같은 블록의 자리이고 $d_{w+1} = d_w$이다.

모든 $d_w$는 $A$의 특성다항식의 복소수 근이다. $w$가 든 블록의 첫째 자리를 $w_0$이라 하면 $d_{w_0} = d_w$이고, 같은 항목의 (3)의 (ii)에 의해 $Ne_{w_0} = d_w e_{w_0}$이므로 $\iota(A)(Qe_{w_0}) = QNe_{w_0} = d_w(Qe_{w_0})$이다. $Q$가 가역이므로 $Qe_{w_0} \ne 0$이고, $d_w$는 $\iota(A)$의 고윳값이다. [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (2)에 의해 $d_w$는 $A$의 특성다항식의 복소수 근이다.

다음 사실을 두 번 쓴다.

> (★) $c \in \mathbb{C}$, $z \in \mathbb{C}^n$이고 $Nz = cz$이면, $z_w \ne 0$인 모든 $w$에서 $d_w = c$이다.

$z_w \ne 0$이라 하고, $w$가 든 블록의 자리 가운데 $z_{w'} \ne 0$인 가장 큰 $w'$을 잡자. $\varepsilon_{w'} = 0$이거나, $w' + 1$이 같은 블록의 자리여서 $z_{w'+1} = 0$이다. 그래서 $Nz = cz$의 $w'$번째 값은 $d_{w'}z_{w'} = cz_{w'}$이고, $z_{w'} \ne 0$이므로 $d_{w'} = c$이다. $w$와 $w'$이 같은 블록에 있으므로 $d_w = d_{w'} = c$이다.

$P = \{w \in \{1, \dots, n\} : \operatorname{Re} d_w = a\}$라 하고, $w \in P$이면 $\sigma_w = 1$, $w \notin P$이면 $\sigma_w = -1$이라 하자. $d_w$는 근이므로 1단계에 의해 $w \notin P$이면 $\operatorname{Re} d_w \le b$이다. $z \in \mathbb{C}^n$과 $y \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
H(z) &= \sum_{w=1}^{n} \sigma_w|z_w|^2, \\
h(y) &= H\bigl(Q^{-1}\iota(y)\bigr)
\end{aligned}
$$
라 하자. $H(z)$와 $h(y)$는 실수이고 $H(z) \le \lVert z \rVert^2$이다. 또 실수 $s$에서 $h(sy) = s^2h(y)$이다.

**3단계 (두 노름의 비교).** $S$가 $n \times n$ 복소 행렬이면, 양수 $C_S$가 있어 모든 $z \in \mathbb{C}^n$에서 $\lVert Sz \rVert \le C_S\lVert z \rVert$이다. $S$의 $(j, l)$ 성분을 $s_{j,l}$이라 하면 $j$마다 [[complex-cauchy-schwarz-inequality|복소 내적공간의 코시–슈바르츠 부등식]]의 (4)에 의해
$$
\Bigl|\sum_{l=1}^{n} s_{j,l}z_l\Bigr|^2 \le \Bigl(\sum_{l=1}^{n}|s_{j,l}|^2\Bigr)\lVert z \rVert^2
$$
이다($w_l = \overline{s_{j,l}}$로 둔다. $|\overline{s_{j,l}}| = |s_{j,l}|$이다). $j$에 대하여 더하고, 괄호 안의 수를 $j$에 대하여 더한 것을 $G$라 하면 $\lVert Sz \rVert^2 \le G\lVert z \rVert^2 \le (1 + G)^2\lVert z \rVert^2$이므로 $C_S = 1 + G$로 잡으면 된다.

이것을 $S = Q$와 $S = Q^{-1}$에 써서 나온 양수를 $c_1$, $c_2$라 하자. $y \in \mathbb{R}^n$이면 $\iota(y) = Q(Q^{-1}\iota(y))$이므로
$$
\begin{aligned}
\lVert y \rVert &\le c_1\lVert Q^{-1}\iota(y) \rVert, \\
\lVert Q^{-1}\iota(y) \rVert &\le c_2\lVert y \rVert
\end{aligned}
$$
이다. 둘째 식에서 $h(y) \le c_2^2\lVert y \rVert^2$이다.

**4단계 (공에 머무는 동안 $h' \ge kh$).** $q$를 $p$에서의 선형화의 나머지라 하자. 평형점에서의 선형화의 (1)의 (iii)을 $\eta = \delta/(c_1c_2)$에 쓰면, $C(p, r) \subseteq U$이고 $\lVert y \rVert \le r$인 모든 $y$에서 $\lVert q(y) \rVert \le \eta\lVert y \rVert$인 양수 $r$이 있다.

$x \in U$이고 $t \in I_x$에서 $y(t) = \varphi_x(t) - p$라 하자. 평형점에서의 선형화의 (2)에 의해 $y'(t) = Ay(t) + q(y(t))$이다. $t$에서의 값이 $h(y(t))$인 실함수가 $I_x$에서 미분가능하고, $\lVert y(t) \rVert \le r$인 모든 $t \in I_x$에서
$$
(h \circ y)'(t) \ge k\,h(y(t))
$$
임을 보인다.

(미분) $z(t) = Q^{-1}\iota(y(t))$, $\zeta(t) = Q^{-1}\iota(y'(t))$라 하자. $Q^{-1}$의 $(w, l)$ 성분을 $s_{w,l}$이라 하고, $l$에서의 값이 각각 $\operatorname{Re} s_{w,l}$, $\operatorname{Im} s_{w,l}$인 $\mathbb{R}^n$의 원소를 $\alpha_w$, $\beta_w$라 하자. $y(t)$의 성분은 실수이므로
$$
\begin{aligned}
\operatorname{Re} z_w(t) &= \langle \alpha_w, y(t) \rangle, \\
\operatorname{Im} z_w(t) &= \langle \beta_w, y(t) \rangle
\end{aligned}
$$
이고, 같은 까닭으로 $\operatorname{Re} \zeta_w(t) = \langle \alpha_w, y'(t) \rangle$, $\operatorname{Im} \zeta_w(t) = \langle \beta_w, y'(t) \rangle$이다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3), (4)에 의해 $\operatorname{Re} z_w$와 $\operatorname{Im} z_w$는 미분가능한 실함수이고 미분계수는 $\operatorname{Re} \zeta_w(t)$, $\operatorname{Im} \zeta_w(t)$이다. $|z_w|^2 = (\operatorname{Re} z_w)^2 + (\operatorname{Im} z_w)^2$이므로 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (2), (4)에 의해 $|z_w|^2$은 미분가능하고 그 미분계수는
$$
\begin{aligned}
&2\operatorname{Re} z_w\operatorname{Re} \zeta_w + 2\operatorname{Im} z_w\operatorname{Im} \zeta_w \\
&\quad = 2\operatorname{Re}(\overline{z_w}\,\zeta_w)
\end{aligned}
$$
이다. $h(y(t)) = \sum_{w=1}^{n}\sigma_w|z_w(t)|^2$이므로 $h \circ y$는 미분가능하고
$$
(h \circ y)'(t) = \sum_{w=1}^{n} 2\sigma_w\operatorname{Re}\bigl(\overline{z_w(t)}\,\zeta_w(t)\bigr)
$$
이다.

(어림) 이제 $\lVert y(t) \rVert \le r$인 $t$ 하나를 잡고 $t$를 적지 않는다. $\iota(Ay) = \iota(A)\iota(y) = QNQ^{-1}\iota(y) = QNz$이므로, $\rho = Q^{-1}\iota(q(y))$라 하면 $\zeta = Nz + \rho$이고
$$
\begin{aligned}
\lVert \rho \rVert &\le c_2\lVert q(y) \rVert \le c_2\eta\lVert y \rVert \\
&\le c_2\eta c_1\lVert z \rVert = \delta\lVert z \rVert
\end{aligned}
$$
이다. $\zeta_w = d_wz_w + \delta\varepsilon_wz_{w+1} + \rho_w$이므로 $(h \circ y)'$은 다음 세 합의 합이다.
$$
\begin{aligned}
D &= \sum_{w=1}^{n} 2\sigma_w(\operatorname{Re} d_w)|z_w|^2, \\
E &= \sum_{w=1}^{n} 2\sigma_w\delta\varepsilon_w\operatorname{Re}(\overline{z_w}\,z_{w+1}), \\
F &= \sum_{w=1}^{n} 2\sigma_w\operatorname{Re}(\overline{z_w}\,\rho_w).
\end{aligned}
$$
$D$에서는 $\overline{z_w}d_wz_w = d_w|z_w|^2$의 실수부가 $(\operatorname{Re} d_w)|z_w|^2$임을 썼다. $w \in P$에 대한 $|z_w|^2$의 합을 $u$, $w \notin P$에 대한 $|z_w|^2$의 합을 $u'$이라 하자. 그런 $w$가 없으면 그 합은 $0$이다. $u + u' = \lVert z \rVert^2$이고 $u - u' = H(z) = h(y)$이다.

- $D$: $w \in P$인 항은 $2a|z_w|^2$이다. $w \notin P$인 항은 $-2(\operatorname{Re} d_w)|z_w|^2$이고, $\operatorname{Re} d_w \le b$이므로 $-2b|z_w|^2$ 이상이다. 따라서 $D \ge 2au - 2bu'$이다.
- $E$: $\varepsilon_w = 1$인 항의 절댓값은 $2\delta|z_w||z_{w+1}|$ 이하이고, 이것은 $\delta(|z_w|^2 + |z_{w+1}|^2)$ 이하이다. $\varepsilon_w = 0$인 항은 $0$이다. $\varepsilon_w = 1$인 $w$에 대하여 $|z_w|^2$을 더한 것과 $|z_{w+1}|^2$을 더한 것은 각각 $\lVert z \rVert^2$ 이하이므로 $E \ge -2\delta\lVert z \rVert^2$이다.
- $F$: $0 \le (\delta|z_w| - |\rho_w|)^2$에서 $2|z_w||\rho_w| \le \delta|z_w|^2 + \delta^{-1}|\rho_w|^2$이다. 항마다 더하면 $F \ge -\delta\lVert z \rVert^2 - \delta^{-1}\lVert \rho \rVert^2$이고, $\lVert \rho \rVert \le \delta\lVert z \rVert$이므로 $F \ge -2\delta\lVert z \rVert^2$이다.

셋을 더하고 $\lVert z \rVert^2 = u + u'$을 넣으면
$$
\begin{aligned}
(h \circ y)' &\ge 2au - 2bu' - 4\delta(u + u') \\
&= (2a - 4\delta)u - (2b + 4\delta)u' \\
&\ge ku - ku' = k\,h(y)
\end{aligned}
$$
이다. 마지막 부등식은 $0 \le u'$과 1단계의 $2b + 4\delta < k$에서 나온다.

**5단계 ($h$가 양수인 점에서 출발한 해).** $x \in C(p, r)$이고 $h(x - p) > 0$이라 하자. $0 \le t$이고 $\lVert \varphi_x(t) - p \rVert > r$인 $t \in I_x$가 있음을 보인다. 없다고 하자. 그러면 $0 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in C(p, r)$이다. $C(p, r)$는 $U$에 드는 콤팩트 집합이므로([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)) [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (i)에 의해 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다. $0 \le t$인 $t$에서의 값이 $h(y(t))\exp(-kt)$인 함수는 4단계에 의해 미분가능하고 미분계수가
$$
\begin{aligned}
&\bigl((h \circ y)'(t) - k\,h(y(t))\bigr) \\
&\quad \cdot \exp(-kt) \ge 0
\end{aligned}
$$
이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 단조증가이다. $h_0 = h(y(0)) = h(x - p) > 0$이라 하면 $0 \le t$인 모든 $t$에서 $h(y(t)) \ge h_0\exp(kt)$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해
$$
h(y(t)) \ge h_0(1 + kt)
$$
이다. 한편 3단계에 의해 $h(y(t)) \le c_2^2\lVert y(t) \rVert^2 \le c_2^2r^2$이다. $t = c_2^2r^2/(kh_0)$을 넣으면 $h_0 + c_2^2r^2 \le c_2^2r^2$이 되어 $0 < h_0$에 어긋난다.

**6단계 ($h$가 양수인 실벡터).** $h(v) > 0$인 $v \in \mathbb{R}^n$이 있음을 보인다. 먼저 $P$는 공집합이 아니다. $\operatorname{Re} c = a$인 근 $c$는 $\iota(A)$의 고윳값이므로(실행렬을 옮긴 복소 행렬의 고윳값의 (2)) 그 고유벡터 $\xi \ne 0$이 있고, $z = Q^{-1}\xi \ne 0$은 $Nz = Q^{-1}\iota(A)\xi = cz$를 만족한다. $z_w \ne 0$인 $w$에서 (★)에 의해 $d_w = c$이고 $w \in P$이다. 그 블록의 첫째 자리도 같은 $d_w$를 가지므로, 처음부터 $w$가 블록의 첫째 자리라 하자. 그러면 $Ne_w = d_we_w$이다.

$\zeta = Qe_w$라 하면 $\iota(A)\zeta = d_w\zeta$이고
$$
H(Q^{-1}\zeta) = H(e_w) = \sigma_w = 1
$$
이다. 실행렬을 옮긴 복소 행렬의 고윳값의 (4)에 의해 $\iota(A)\overline{\zeta} = \overline{d_w}\,\overline{\zeta}$이다. $z' = Q^{-1}\overline{\zeta}$라 하면 $Nz' = \overline{d_w}z'$이므로, (★)에 의해 $z'_j \ne 0$인 모든 $j$에서 $d_j = \overline{d_w}$이고 $\operatorname{Re} d_j = \operatorname{Re} d_w = a$, 곧 $j \in P$이다. 따라서
$$
H(Q^{-1}\overline{\zeta}) = H(z') = \lVert z' \rVert^2 \ge 0
$$
이다.

$j$에서의 값이 $\operatorname{Re} \zeta_j$, $\operatorname{Im} \zeta_j$인 $\mathbb{R}^n$의 원소를 $v_1$, $v_2$라 하고 $z^{(1)} = Q^{-1}\iota(v_1)$, $z^{(2)} = Q^{-1}\iota(v_2)$라 하자. $\zeta = \iota(v_1) + i\iota(v_2)$이고 $\overline{\zeta} = \iota(v_1) - i\iota(v_2)$이므로 $Q^{-1}\zeta = z^{(1)} + iz^{(2)}$, $Q^{-1}\overline{\zeta} = z^{(1)} - iz^{(2)}$이다. 복소수 $\alpha$, $\beta$에서 $|\alpha + i\beta|^2 + |\alpha - i\beta|^2 = 2|\alpha|^2 + 2|\beta|^2$이므로, 이것을 성분마다 쓰고 $\sigma_j$를 곱해 더하면
$$
\begin{aligned}
&H(Q^{-1}\zeta) + H(Q^{-1}\overline{\zeta}) \\
&\quad = 2h(v_1) + 2h(v_2)
\end{aligned}
$$
이다. 왼쪽은 $1$ 이상이므로 $h(v_1)$과 $h(v_2)$ 가운데 적어도 하나는 양수이다. 그 벡터를 $v$라 하자. $h(0) = 0$이므로 $v \ne 0$이다.

**(2)의 증명.** 4단계의 $r$과 6단계의 $v$를 쓴다. $s \ne 0$이고 $x = p + sv \in C(p, r)$이면 $h(x - p) = h(sv) = s^2h(v) > 0$이므로 5단계에 의해 원하는 $t$가 있다.

**(1)의 증명.** (2)의 $r$, $v$를 쓴다. $p$가 안정이라 하고, 안정의 정의를 $\varepsilon = r$에 써서 나온 양수를 $\delta'$이라 하자. $s = \min\{\delta', r\}/(2\lVert v \rVert)$라 하면 $0 < s$이고 $x = p + sv$는 $\lVert x - p \rVert < \delta'$과 $\lVert x - p \rVert < r$을 만족한다. 그러면 $0 \le t$인 모든 $t$에서 $\lVert \varphi_x(t) - p \rVert < r$이어야 하는데, 이것은 (2)에 어긋난다. 따라서 $p$는 불안정이다.

**(3)의 증명.** 평형점에서의 선형화의 (4)에 의해 $f(x) = Bx$로 정한 $x' = f(x)$의 평형점 $0$에서 $[Df(0)] = B$이다. (1)을 쓴다.

**(4)의 증명.** 평형점에서의 선형화의 (3)에 의해 $f_g$는 $ce_1$에서 전미분가능하고 $[Df_g(ce_1)]$은 $(1, 1)$ 성분이 $g'(c)$인 $1 \times 1$ 행렬이다. 특성다항식의 복소수 근의 (2), (3)에 의해 그 복소수 근은 $\iota(g'(c))$ 하나이고 실수부는 $g'(c) > 0$이다. (1)에 의해 $ce_1$은 $x' = f_g(x)$의 불안정인 평형점이고, 이것이 $c$가 불안정이라는 말의 뜻이다(평형점과 점근 안정의 (4)의 (iii)).
:::

## 예시와 반례

:::example[실수부가 음수인 근도 있는 평면의 방정식]
$n = 2$이고 $f(x) = (x_2,\ -x_1 - x_2 + x_1^2)$라 합시다. $p = (1, 0)$은 평형점이고 $[Df(p)]$의 성분은 차례로 $0$, $1$, $1$, $-1$입니다. [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]에 의해 특성다항식은 $t^2 + t - 1$이고 근은 $(-1 + \sqrt{5})/2 > 0$과 $(-1 - \sqrt{5})/2 < 0$입니다. 양수인 근이 하나 있으므로 (1)에 의해 $(1, 0)$은 불안정입니다. 같은 방정식의 평형점 $(0, 0)$은 [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 예시에서 본 대로 점근 안정입니다. 안정성은 방정식이 아니라 평형점의 성질입니다.
:::

:::example[증명의 $h$를 세 변수에서 직접 보기]
$y_1' = y_1 - 2y_2$, $y_2' = 2y_1 + y_2$, $y_3' = -3y_3 + y_1^2$이라 합시다. $0$에서의 선형화의 근은 $1 \pm 2i$와 $-3$입니다. $h(y) = y_1^2 + y_2^2 - y_3^2$이라 하면 해를 따라
$$
\begin{aligned}
h' &= 2y_1^2 + 2y_2^2 + 6y_3^2 \\
&\quad - 2y_1^2y_3
\end{aligned}
$$
입니다. $|y_3| \le 1/2$이면 마지막 항의 크기가 $y_1^2$ 이하이므로 $h' \ge y_1^2 + 2y_2^2 + 6y_3^2 \ge h$입니다. 그래서 $y_3 = 0$이고 $(y_1, y_2) \ne (0, 0)$인 점에서 출발한 해는 $\lVert y \rVert \le 1/2$에 계속 머물 수 없습니다. 회전하는 부분에서 오는 $-4y_1y_2$와 $4y_1y_2$는 $h'$에서 서로 지워집니다.
:::

:::counterexample[불안정인데 0 으로 다가가는 해가 있는 방정식]
$y_1' = y_1$, $y_2' = -y_2$의 평형점 $0$은 근이 $1$과 $-1$이므로 (3)에 의해 불안정입니다. 그러나 $(0, 1)$에서 출발한 해 $(0, \exp(-t))$는 $0$으로 수렴합니다. (2)의 방향 $v$를 아무 방향으로나 바꿀 수는 없습니다.
:::

:::counterexample[실수부가 0 인 근만 있는 선형 방정식 둘]
$2 \times 2$ 행렬의 성분이 차례로 $0$, $0$, $1$, $0$이면 특성다항식의 복소수 근은 $0$뿐이고 평형점 $0$은 불안정입니다([[stability-examples|안정성의 예]]의 (4)). 영행렬이면 복소수 근은 역시 $0$뿐이지만 모든 해가 상수여서 $0$은 안정입니다. 앞의 예는 (3)의 역이 거짓임을 보여 주고, 둘을 함께 보면 실수부가 양수라는 가정을 $0$ 이상으로 늦출 수 없다는 것을 알 수 있습니다.
:::

## 확인 질문

:::check[증명의 1단계에서 $b$를 "$a$보다 작은 실수부의 최댓값" 대신 늘 $0$으로 잡으면 어디가 잘못되는가?]
$w \notin P$이면 $\operatorname{Re} d_w \le b$라는 어림이 잘못됩니다. 근이 $1$과 $3$이면 $a = 3$이고 $P$에 들지 않는 자리의 실수부는 $1 > 0$입니다. $0$을 함께 넣어 최댓값을 잡은 것은 $a$보다 작은 실수부가 없을 때에도 $b$를 정하고, $k$가 양수임을 $0 \le b$에서 바로 읽기 위해서입니다.
:::

:::check[$y' = y^2$의 평형점 $0$은 (4)로 판정할 수 있는가?]
$g'(0) = 0$이므로 (4)의 가정을 만족하지 않아 (4)로는 알 수 없습니다. 그래도 $0$은 불안정입니다. $0 < y$이면 $0 < g(y)$여서 $0$의 오른쪽 가까이에서 출발한 해가 $0$에서 멀어지기 때문입니다. (4)는 불안정의 충분조건입니다.
:::
