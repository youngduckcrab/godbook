---
title: 유한 에너지 해
title_en: Finite Energy Solutions of the Wave Equation
aliases: [파동방정식의 유한 에너지 해, 에너지 공간의 해, 파동의 군, finite energy solution, energy space, wave group]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L20", "35D30"]
level: grad
summary: "경계에 아무 가정이 없는 유계 열린집합에서, 처음 모양이 𝐇¹₀ 의 원소이고 처음 속도가 𝐋² 의 원소이면 파동방정식의 유한 에너지 해가 모든 시각에서 정확히 하나 있다. 해는 고유함수마다의 진동의 합이고 에너지가 보존되며, 고전적 해와 달랑베르 식으로 준 해를 포함하고, 시간이 흘러도 더 매끄러워지지 않는다."
requires: [open-set-in-metric-space, l2-space-of-an-open-set, sobolev-space-h1-zero, poincare-friedrichs-inequality, dirichlet-eigenvalues-of-a-bounded-open-set, eigenvalues-of-a-compactly-embedded-form, orthonormal-basis-of-a-hilbert-space, interval, derivative, interior-and-closure, boundary, vector-fields-and-forms, vibrating-string, dalembert-formula, weak-solutions-of-the-wave-equation-on-the-line, derivative-and-monotonicity, integral-of-a-banach-valued-function, termwise-partial-differentiation-of-series, continuous-on-compact-is-uniformly-continuous, square-integrable-functions-on-an-open-set, vanishing-boundary-values-criterion, classical-and-weak-solutions, sobolev-functions-on-an-interval, mean-value-theorem]
proof: full
sources:
  - ref: zuazua-exact-controllability-wave-equation
    loc: "5.1절의 식 (5.2), (5.3) (p.69), 5.2절 The Initial Value Problem, Theorem 5.1 (p.70–71)"
    checked: original
    note: "출처는 경계가 C² 인 유계 영역에서 감쇠항 g(y′) 이 있는 파동방정식을 다루고, 해의 부류로 C([0, ∞); H¹₀(Ω)) ∩ C¹([0, ∞); L²(Ω)) 를 쓴다. 존재와 유일성은 문헌 [36] 을 인용하여 적는다. 이 항목의 해의 부류는 같은 꼴이고 감쇠항이 없다. 진술과 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Separation of Variables 절, Cartesian Coordinates 소절의 예, wave_equ_Rn.tex:1246–1380"
    checked: original
    note: "가로 4, 세로 2 인 직사각형 막의 처음 모양을 (4x − x²)(2y − y²) 으로 두고 이중 사인 급수를 구한다. 예시 '모서리의 조건이 맞지 않는 자료'의 영역과 처음 모양이 이것이다. 출처의 처음 속도는 0 이 아니다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이고 $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이다. 연결이 아니어도 되고, 경계에 관한 가정은 없다. $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\langle \mathsf{D}v, \mathsf{D}u \rangle$와 $\lVert \mathsf{D}u \rVert$는 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 것이다. $(\lambda_k)$와 $(e_k)$는 $W = \mathbf{H}^1_0(\Omega)$일 때의 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (1)의 것이다. 곧 $(\lambda_k)$는 디리클레 고윳값의 목록이고 $(e_k)$는 그 고유벡터로 된 $\mathbf{L}^2(\Omega)$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이다.
$$
\omega_k = c\sqrt{\lambda_k}
$$
로 둔다. $I$는 $0$을 원소로 갖고 점을 둘 이상 갖는 [[interval|구간]]이고, $h : I \to \mathbf{L}^2(\Omega)$는 연속이다. $I$의 끝점이 $I$에 들면 그 점에서의 극한과 미분계수는 $I$의 점만으로 만든 한쪽의 것이다.

**유한 에너지 해.** 사상 $u : I \to \mathbf{H}^1_0(\Omega)$가 방정식
$$
\partial_t\partial_tu = c^2\operatorname{lap}u + h
$$
의 **유한 에너지 해**(finite energy solution)라는 것은 정확히 다음이 모두 성립할 때이다.

- (가) $u$는 $\mathbf{H}^1$의 노름에 대하여 연속이다.
- (나) 연속 사상 $\dot{u} : I \to \mathbf{L}^2(\Omega)$가 있어, 모든 $t \in I$에서 $s \in I$가 $t$로 갈 때 $(s - t)^{-1}(u(s) - u(t))$가 $\mathbf{L}^2(\Omega)$에서 $\dot{u}(t)$로 수렴한다.
- (다) 모든 $v \in \mathbf{H}^1_0(\Omega)$에서, $t$에서의 값이 $\langle v, \dot{u}(t) \rangle$인 함수 $I \to \mathbb{R}$는 [[derivative|미분가능]]하고 그 도함수의 $t$에서의 값은
  $$
  -c^2\langle \mathsf{D}v, \mathsf{D}u(t) \rangle + \langle v, h(t) \rangle
  $$
  이다.

$\dot{u}$는 $u$로 정해진다. $(u(0), \dot{u}(0))$을 $u$의 **초깃값**이라 하고
$$
\mathfrak{E}(t) = \frac{1}{2}\lVert \dot{u}(t) \rVert^2 + \frac{c^2}{2}\lVert \mathsf{D}u(t) \rVert^2
$$
를 $u$의 **에너지**라 한다.

다음이 성립한다.

1. (**존재와 유일성**)
   - (i) (계수의 방정식) $u$가 유한 에너지 해이고 $y_k(t) = \langle u(t), e_k \rangle$, $h_k(t) = \langle h(t), e_k \rangle$이면, $y_k : I \to \mathbb{R}$는 두 번 미분가능하고 $y_k'(t) = \langle \dot{u}(t), e_k \rangle$이며
     $$
     y_k'' + \omega_k^2\,y_k = h_k
     $$
     이다.
   - (ii) (유일성) 같은 $I$와 $h$에 대한 두 유한 에너지 해의 초깃값이 같으면 두 해는 같다.
   - (iii) (존재) $h = 0$이고 $I = \mathbb{R}$라 하자. $f \in \mathbf{H}^1_0(\Omega)$, $g \in \mathbf{L}^2(\Omega)$이면 초깃값이 $(f, g)$인 유한 에너지 해 $u$가 정확히 하나 있다. $a_k = \langle f, e_k \rangle$, $b_k = \langle g, e_k \rangle$로 쓰면
     $$
     \begin{aligned}
     &u(t) = \sum_{k=1}^{\infty}\Bigl(a_k\cos(\omega_kt) \\
     &\qquad + \frac{b_k}{\omega_k}\sin(\omega_kt)\Bigr)e_k, \\
     &\dot{u}(t) = \sum_{k=1}^{\infty}\bigl(b_k\cos(\omega_kt) \\
     &\qquad - \omega_ka_k\sin(\omega_kt)\bigr)e_k
     \end{aligned}
     $$
     이다. 앞의 합은 $\mathbf{H}^1$의 노름으로, 뒤의 합은 $\mathbf{L}^2$의 노름으로 수렴한다.
2. (**에너지 보존**) $h = 0$이면 $\mathfrak{E}$는 상수함수이고, (iii)의 기호로
   $$
   \mathfrak{E}(t) = \frac{1}{2}\sum_{k=1}^{\infty}\bigl(\omega_k^2a_k^2 + b_k^2\bigr)
   $$
   이다.
3. (**초깃값에 대한 연속과 군**) $h = 0$, $I = \mathbb{R}$라 하자.
   - (i) 초깃값이 $(f, g)$와 $(f_1, g_1)$인 두 해의 차는 초깃값이 $(f - f_1, g - g_1)$인 해이고, 그 에너지는 모든 시각에서 $\frac{1}{2}\lVert g - g_1 \rVert^2 + \frac{c^2}{2}\lVert \mathsf{D}(f - f_1) \rVert^2$이다.
   - (ii) $\mathbf{H}^1_0(\Omega) \times \mathbf{L}^2(\Omega)$에 내적
     $$
     \begin{aligned}
     &\langle (f, g), (f_1, g_1) \rangle_{\mathfrak{E}} \\
     &\quad = c^2\langle \mathsf{D}f, \mathsf{D}f_1 \rangle + \langle g, g_1 \rangle
     \end{aligned}
     $$
     을 주고, 초깃값이 $(f, g)$인 해 $u$에 대하여 $\mathsf{W}(t)(f, g) = (u(t), \dot{u}(t))$로 둔다. 모든 $\mathsf{W}(t)$는 이 내적을 보존하는 선형 전단사이고, $\mathsf{W}(0)$은 항등사상이며, 모든 실수 $s$, $t$에서 $\mathsf{W}(t + s) = \mathsf{W}(t)\mathsf{W}(s)$이다.
4. (**고전적 해는 유한 에너지 해이다**) $I^\circ$를 $I$의 안쪽 점, 곧 $\alpha < t < \beta$인 $\alpha, \beta \in I$가 있는 $t$ 전체의 집합이라 하고, $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]]라 하자. 연속함수 $w, H, p_1, \dots, p_n, q : \overline{\Omega} \times I \to \mathbb{R}$가 다음을 만족한다고 하자. $w$는 $\Omega \times I^\circ$에서 두 번 연속미분가능하고, 거기서 $\partial_jw = p_j$($1 \le j \le n$), $\partial_tw = q$이며
   $$
   \partial_t\partial_tw = c^2\operatorname{lap}w + H
   $$
   이다. $\operatorname{lap}$은 앞의 $n$개의 변수에 대한 [[vector-fields-and-forms|라플라시안]]이다. 또 $\partial\Omega \times I$에서 $w = 0$이다. 그러면 $u(t) = J_\Omega(w(\cdot, t))$는 $h(t) = J_\Omega(H(\cdot, t))$인 방정식의 유한 에너지 해이고 $\dot{u}(t) = J_\Omega(q(\cdot, t))$이다. $\partial_t\partial_tw$와 $\operatorname{lap}w$가 유계일 필요는 없다.
5. (**구간에서는 달랑베르 식이다**) $n = 1$, $\Omega = (0, \ell)$이고 $f, g : [0, \ell] \to \mathbb{R}$가 연속이며 $f(0) = f(\ell) = 0$, $J_\Omega f \in \mathbf{H}^1(\Omega)$라 하자. $\widetilde{f}$는 [[vibrating-string|양 끝을 붙잡은 줄]]의 홀인 $2\ell$-주기 연장이고, $\widetilde{g}$는 $0 < x < \ell$에서 $g$와 같고 $0$에서 $0$인 홀인 $2\ell$-주기함수라 하자. $g(0)$이나 $g(\ell)$이 $0$이 아니어도 된다. $w$가 [[weak-solutions-of-the-wave-equation-on-the-line|연속함수의 약한 해와 평행사변형 등식]]의 (5)의 $\widetilde{f}$, $\widetilde{g}$의 달랑베르 식이면, 초깃값이 $(J_\Omega f, J_\Omega g)$이고 $h = 0$인 유한 에너지 해는 모든 실수 $t$에서 $u(t) = J_\Omega(w(\cdot, t))$이다.
6. (**더 매끄러워지지 않는다**) $h = 0$, $I = \mathbb{R}$이고 $s \ge 0$이라 하자. $y_k$가 (1)과 같을 때, $[0, \infty]$에서의 합
   $$
   \sum_{k=1}^{\infty}\lambda_k^s\bigl(\omega_k^2\,y_k(t)^2 + y_k'(t)^2\bigr)
   $$
   의 값은 $t$에 따르지 않는다. 특히 이 합이 유한하다는 것은 한 시각에서 성립하면 모든 시각에서 성립하고, $t = 0$에서 성립하지 않으면 어느 시각에서도 성립하지 않는다.
:::

:::english
Let $c > 0$ and let $\Omega$ be a non-empty bounded open subset of $\mathbb{R}^n$; it need not be connected and nothing is assumed about its boundary. Let $(\lambda_k)$ be the list of Dirichlet eigenvalues of $\Omega$ and $(e_k)$ an orthonormal basis of $\mathbf{L}^2(\Omega)$ formed by corresponding eigenvectors, and put
$$
\omega_k = c\sqrt{\lambda_k}.
$$
Let $I$ be an interval with at least two points that contains $0$, and let $h : I \to \mathbf{L}^2(\Omega)$ be continuous. At an endpoint of $I$ belonging to $I$, limits and derivatives are one-sided.

**Finite energy solutions.** A map $u : I \to \mathbf{H}^1_0(\Omega)$ is a **finite energy solution** of
$$
\partial_t\partial_tu = c^2\operatorname{lap}u + h
$$
exactly when all of the following hold.

- (A) $u$ is continuous for the norm of $\mathbf{H}^1$.
- (B) There is a continuous $\dot{u} : I \to \mathbf{L}^2(\Omega)$ such that, for every $t \in I$, $(s - t)^{-1}(u(s) - u(t))$ converges to $\dot{u}(t)$ in $\mathbf{L}^2(\Omega)$ as $s \in I$ tends to $t$.
- (C) For every $v \in \mathbf{H}^1_0(\Omega)$ the function $I \to \mathbb{R}$ with value $\langle v, \dot{u}(t) \rangle$ at $t$ is differentiable, and its derivative at $t$ is
  $$
  -c^2\langle \mathsf{D}v, \mathsf{D}u(t) \rangle + \langle v, h(t) \rangle.
  $$

The map $\dot{u}$ is determined by $u$. The pair $(u(0), \dot{u}(0))$ is the **initial value** of $u$, and
$$
\mathfrak{E}(t) = \frac{1}{2}\lVert \dot{u}(t) \rVert^2 + \frac{c^2}{2}\lVert \mathsf{D}u(t) \rVert^2
$$
is its **energy**.

1. (**Existence and uniqueness**)
   - (i) (Equation for the coefficients) If $u$ is a finite energy solution, $y_k(t) = \langle u(t), e_k \rangle$ and $h_k(t) = \langle h(t), e_k \rangle$, then $y_k : I \to \mathbb{R}$ is twice differentiable, $y_k'(t) = \langle \dot{u}(t), e_k \rangle$ and
     $$
     y_k'' + \omega_k^2\,y_k = h_k.
     $$
   - (ii) (Uniqueness) Two finite energy solutions for the same $I$ and $h$ with the same initial value are equal.
   - (iii) (Existence) Let $h = 0$ and $I = \mathbb{R}$. For $f \in \mathbf{H}^1_0(\Omega)$ and $g \in \mathbf{L}^2(\Omega)$ there is exactly one finite energy solution $u$ with initial value $(f, g)$. With $a_k = \langle f, e_k \rangle$ and $b_k = \langle g, e_k \rangle$,
     $$
     \begin{aligned}
     &u(t) = \sum_{k=1}^{\infty}\Bigl(a_k\cos(\omega_kt) \\
     &\qquad + \frac{b_k}{\omega_k}\sin(\omega_kt)\Bigr)e_k, \\
     &\dot{u}(t) = \sum_{k=1}^{\infty}\bigl(b_k\cos(\omega_kt) \\
     &\qquad - \omega_ka_k\sin(\omega_kt)\bigr)e_k.
     \end{aligned}
     $$
     The first sum converges in the norm of $\mathbf{H}^1$, the second in the norm of $\mathbf{L}^2$.
2. (**Conservation of energy**) If $h = 0$, then $\mathfrak{E}$ is constant and, in the notation of (iii),
   $$
   \mathfrak{E}(t) = \frac{1}{2}\sum_{k=1}^{\infty}\bigl(\omega_k^2a_k^2 + b_k^2\bigr).
   $$
3. (**Continuity in the initial value, and the group**) Let $h = 0$ and $I = \mathbb{R}$.
   - (i) The difference of the solutions with initial values $(f, g)$ and $(f_1, g_1)$ is the solution with initial value $(f - f_1, g - g_1)$, and its energy is $\frac{1}{2}\lVert g - g_1 \rVert^2 + \frac{c^2}{2}\lVert \mathsf{D}(f - f_1) \rVert^2$ at every time.
   - (ii) Give $\mathbf{H}^1_0(\Omega) \times \mathbf{L}^2(\Omega)$ the inner product
     $$
     \begin{aligned}
     &\langle (f, g), (f_1, g_1) \rangle_{\mathfrak{E}} \\
     &\quad = c^2\langle \mathsf{D}f, \mathsf{D}f_1 \rangle + \langle g, g_1 \rangle
     \end{aligned}
     $$
     and put $\mathsf{W}(t)(f, g) = (u(t), \dot{u}(t))$, where $u$ is the solution with initial value $(f, g)$. Every $\mathsf{W}(t)$ is a linear bijection preserving this inner product, $\mathsf{W}(0)$ is the identity, and $\mathsf{W}(t + s) = \mathsf{W}(t)\mathsf{W}(s)$ for all real $s$, $t$.
4. (**Classical solutions are finite energy solutions**) Let $I^\circ$ be the set of interior points of $I$, that is, of those $t$ with $\alpha < t < \beta$ for some $\alpha, \beta \in I$. Let $w, H, p_1, \dots, p_n, q : \overline{\Omega} \times I \to \mathbb{R}$ be continuous. Suppose that on $\Omega \times I^\circ$ the function $w$ is twice continuously differentiable with $\partial_jw = p_j$ for $1 \le j \le n$, $\partial_tw = q$ and
   $$
   \partial_t\partial_tw = c^2\operatorname{lap}w + H,
   $$
   where $\operatorname{lap}$ is the Laplacian in the first $n$ variables, and that $w = 0$ on $\partial\Omega \times I$. Then $u(t) = J_\Omega(w(\cdot, t))$ is a finite energy solution of the equation with $h(t) = J_\Omega(H(\cdot, t))$, and $\dot{u}(t) = J_\Omega(q(\cdot, t))$. Neither $\partial_t\partial_tw$ nor $\operatorname{lap}w$ has to be bounded.
5. (**On an interval it is d'Alembert's formula**) Let $n = 1$, $\Omega = (0, \ell)$, and let $f, g : [0, \ell] \to \mathbb{R}$ be continuous with $f(0) = f(\ell) = 0$ and $J_\Omega f \in \mathbf{H}^1(\Omega)$. Let $\widetilde{f}$ be the odd $2\ell$-periodic extension of $f$, and let $\widetilde{g}$ be the odd $2\ell$-periodic function that equals $g$ for $0 < x < \ell$ and $0$ at $0$; $g(0)$ and $g(\ell)$ need not be $0$. If $w$ is the d'Alembert formula of $\widetilde{f}$ and $\widetilde{g}$ in the sense of (5) of the theorem on continuous weak solutions, then the finite energy solution with $h = 0$ and initial value $(J_\Omega f, J_\Omega g)$ is $u(t) = J_\Omega(w(\cdot, t))$ for every real $t$.
6. (**No gain of smoothness**) Let $h = 0$, $I = \mathbb{R}$ and $s \ge 0$. With $y_k$ as in (1), the value of the sum
   $$
   \sum_{k=1}^{\infty}\lambda_k^s\bigl(\omega_k^2\,y_k(t)^2 + y_k'(t)^2\bigr)
   $$
   in $[0, \infty]$ does not depend on $t$. In particular, if it is finite at one time it is finite at all times, and if it is infinite at $t = 0$ it is infinite at every time.
:::

## 직관

북의 가죽을 생각합시다. 가장자리를 붙잡은 가죽은 고유한 모양 $e_1, e_2, \dots$마다 정해진 빠르기 $\omega_k$로 오르내립니다. 처음 모양과 처음 속도를 이 모양들로 나누고, 저마다 따로 진동하게 둔 뒤 다시 더하면 해가 됩니다. 이것이 (1)의 급수입니다.

문제는 이 급수를 두 번 미분할 수 있는지입니다. 일반적인 영역과 자료에서는 그럴 수 없는 일이 많습니다. 그래서 점마다 미분하는 대신 에너지만 셉니다. 에너지에는 속도의 제곱과 기울기의 제곱만 들어가므로, 모양은 $\mathbf{H}^1_0$에, 속도는 $\mathbf{L}^2$에 있으면 충분합니다. 이계도함수는 시험함수 $v$와 곱해 적분한 꼴에서만 나타나고, 거기서 공간 쪽의 미분 하나를 $v$로 넘깁니다.

앞 항목의 "연속인 약한 해"와 이 항목의 "유한 에너지 해"는 서로 다른 정의입니다. 앞의 것은 직선 위의 연속함수에 대한 것이고 경계가 없습니다. 이 항목의 것은 영역의 경계에서 $0$이라는 조건이 공간 $\mathbf{H}^1_0$에 들어 있고, 공간의 차원이 몇이든 됩니다. 둘이 만나는 곳이 (5)입니다.

열방정식에서는 $k$번째 계수에 $\exp(-\lambda_kt)$ 꼴의 수가 곱해져 높은 진동이 빨리 사라집니다. 여기서는 $\omega_k^2y_k^2 + y_k'^2$이 시간에 따라 변하지 않으므로, 처음에 거친 것은 계속 거칩니다. 이것이 (6)입니다.

## 증명

:::idea
시험함수로 $e_k$를 쓰면 방정식은 수 하나의 진동 방정식이 되고, 여기서 유일성이 나옵니다. 존재는 급수를 바로 적고, 꼬리가 시각에 대하여 고르게 작다는 것만 확인하면 됩니다. 한 계수의 진동에서 $\omega_k^2y_k^2 + y_k'^2$이 상수라는 사실이 (2), (3), (6)을 모두 줍니다.
:::

:::hint
$y'' + \omega^2y = 0$이면 $y'^2 + \omega^2y^2$의 도함수는 얼마입니까?
:::

:::hint
(4)에서는 먼저 $v = J_\Omega\varphi$, $\varphi \in C_c^\infty(\Omega)$일 때를 보이고, 식을 시간으로 적분한 꼴로 바꾼 다음 $v$를 넓히십시오. 적분한 꼴은 $v$에 대하여 연속입니다.
:::

:::proof
$a(v, u) = \langle \mathsf{D}v, \mathsf{D}u \rangle$로 쓴다. 유계 열린집합의 디리클레 고윳값의 (1)에 의해 [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 진술을 $V = \mathbf{H}^1_0(\Omega)$, $H = \mathbf{L}^2(\Omega)$와 이 $a$에 쓸 수 있다. 이것을 "고윳값 정리"라 부른다. $\lambda_k > 0$이므로 $\omega_k > 0$이다. 푸앵카레–프리드릭스 부등식의 (3)에 의해 $\mathbf{H}^1_0(\Omega)$에서 $\lVert \mathsf{D}v \rVert$와 $\mathbf{H}^1$의 노름은 서로 상수배로 눌리므로, 연속과 수렴은 $\lVert \mathsf{D}v \rVert$로 따져도 된다.

**1의 증명.** (i) $\mathbf{L}^2(\Omega)$의 내적은 연속이므로 (나)에서 $y_k'(t) = \langle \dot{u}(t), e_k \rangle$이다. $v = e_k$로 (다)를 쓰면 $y_k'$은 미분가능하고
$$
\begin{aligned}
y_k''(t) &= -c^2\langle \mathsf{D}e_k, \mathsf{D}u(t) \rangle + h_k(t) \\
&= -c^2\lambda_k\,y_k(t) + h_k(t)
\end{aligned}
$$
이다. 둘째 등호는 $e_k$가 $\lambda_k$의 고유벡터라는 것이다.

(ii) 두 해의 차는 $h = 0$이고 초깃값이 $(0, 0)$인 유한 에너지 해이다. 그 계수를 $y_k$라 하면 (i)에 의해
$$
\begin{aligned}
&(y_k'^2 + \omega_k^2y_k^2)' \\
&\quad = 2y_k'(y_k'' + \omega_k^2y_k) = 0
\end{aligned}
$$
이므로 [[derivative-and-monotonicity|도함수의 부호와 단조성]]의 (1)에 의해 $y_k'^2 + \omega_k^2y_k^2$은 $I$에서 상수이고, $0$에서의 값이 $0$이다. $\omega_k > 0$이므로 $y_k = 0$이다. $\{e_k\}$가 정규직교 기저이고 모든 계수가 $0$이므로 차는 $0$이다.

(iii) 유일성은 (ii)이다. $y_k(t) = a_k\cos(\omega_kt) + \omega_k^{-1}b_k\sin(\omega_kt)$로 두면 $y_k'' = -\omega_k^2y_k$이고, $(p + q)^2 \le 2p^2 + 2q^2$에 의해 모든 실수 $t$에서
$$
\begin{aligned}
\lambda_k\,y_k(t)^2 &\le 2A_k, \\
y_k'(t)^2 &\le 2c^2A_k, \\
A_k &= \lambda_ka_k^2 + c^{-2}b_k^2
\end{aligned}
\qquad (\ast)
$$
이다. 고윳값 정리의 (3)과 정규직교 기저의 (1)에 의해 $\sum_k A_k = \lVert \mathsf{D}f \rVert^2 + c^{-2}\lVert g \rVert^2 < \infty$이다.

$(\ast)$와 고윳값 정리의 (4)의 (i)에 의해 $u(t) = \sum_ky_k(t)e_k$가 $\mathbf{H}^1_0(\Omega)$에 있고 계수는 $y_k(t)$이다. 정규직교 기저의 (3)에 의해 $p(t) = \sum_ky_k'(t)e_k$가 $\mathbf{L}^2(\Omega)$에 있다. $N$번째까지의 부분합을 $u_N(t)$, $p_N(t)$라 하면 모든 $t$에서
$$
\begin{gathered}
\lVert \mathsf{D}(u(t) - u_N(t)) \rVert^2 \le 2\sum_{k>N}A_k, \\
\lVert p(t) - p_N(t) \rVert^2 \le 2c^2\sum_{k>N}A_k
\end{gathered}
$$
이고 오른쪽은 $t$에 따르지 않으며 $N$이 커지면 $0$으로 수렴한다. $u_N$과 $p_N$은 연속이므로 그 고른 극한인 $u$와 $p$도 연속이다. 이것이 (가)이다.

(나). $s < t$이면 $u_N$의 도함수가 $p_N$이므로 [[integral-of-a-banach-valued-function|바나흐 공간 값 함수의 적분]]의 (3)의 (ii)에 의해 $u_N(t) - u_N(s) = \int_s^tp_N$이다. 같은 항목의 (2)의 (ii)에 의해 $\int_s^tp_N$은 $\int_s^tp$로 수렴하므로 $\mathbf{L}^2(\Omega)$에서 $u(t) - u(s) = \int_s^tp$이다. $t$를 안쪽 점으로 갖는 닫힌구간에서 그 항목의 (3)의 (i)을 쓰면 (나)가 $\dot{u} = p$로 성립한다.

(다). $v \in \mathbf{H}^1_0(\Omega)$이고 $v_k = \langle v, e_k \rangle$라 하자. 파스발 항등식에 의해 $\langle v, p(t) \rangle = \sum_kv_ky_k'(t)$이고 $k$번째 항의 도함수는 $-\omega_k^2v_ky_k(t)$이다. $(\ast)$에 의해
$$
\begin{aligned}
&|\omega_k^2v_ky_k(t)| \\
&\quad = c^2\,\lambda_k^{1/2}|v_k|\cdot\lambda_k^{1/2}|y_k(t)| \\
&\quad \le \sqrt{2}\,c^2\,\lambda_k^{1/2}|v_k|\,A_k^{1/2}
\end{aligned}
$$
이고 오른쪽의 합은 코시–슈바르츠 부등식에 의해 $\sqrt{2}\,c^2\lVert \mathsf{D}v \rVert(\sum_kA_k)^{1/2}$ 이하이다. 따라서 [[termwise-partial-differentiation-of-series|함수항 급수의 항별 편미분]]의 (3)을 변수가 $t$ 하나일 때 쓸 수 있고, $\langle v, p(t) \rangle$의 도함수는 고윳값 정리의 (3)에 의해
$$
-c^2\sum_k\lambda_kv_ky_k(t) = -c^2\langle \mathsf{D}v, \mathsf{D}u(t) \rangle
$$
이다. 끝으로 $u(0) = \sum_ka_ke_k = f$, $p(0) = \sum_kb_ke_k = g$이다.

**2의 증명.** 정규직교 기저의 (1)과 고윳값 정리의 (3)에 의해
$$
\mathfrak{E}(t) = \frac{1}{2}\sum_{k=1}^{\infty}\bigl(y_k'(t)^2 + \omega_k^2y_k(t)^2\bigr)
$$
이다. (1)의 (i)과 (ii)의 계산에 의해 각 항은 $I$에서 상수이고, $0$에서의 값은 $b_k^2 + \omega_k^2a_k^2$이다.

**3의 증명.** (i) 유한 에너지 해의 조건은 $h = 0$일 때 $u$에 대하여 선형이므로 차도 유한 에너지 해이고, 에너지는 (2)이다.

(ii) $\langle \cdot, \cdot \rangle_{\mathfrak{E}}$가 내적인 것은 푸앵카레–프리드릭스 부등식의 (3)에서 나온다. $\mathsf{W}(t)$가 선형인 것은 유한 에너지 해의 선형결합이 $h = 0$일 때 다시 유한 에너지 해라는 것과 (1)의 (ii)에서 나온다. $\lVert (f, g) \rVert_{\mathfrak{E}}^2$은 에너지의 두 배이므로 (2)에 의해 $\mathsf{W}(t)$는 이 노름을 보존하고, $4\langle X, Y \rangle_{\mathfrak{E}} = \lVert X + Y \rVert_{\mathfrak{E}}^2 - \lVert X - Y \rVert_{\mathfrak{E}}^2$이므로 내적을 보존한다. $u$가 해이면 $t$에서의 값이 $u(t + s)$인 사상도 해이고 그 초깃값은 $(u(s), \dot{u}(s))$이다. (1)의 (ii)에 의해 $\mathsf{W}(t)\mathsf{W}(s)(f, g) = \mathsf{W}(t + s)(f, g)$이다. $\mathsf{W}(0)$은 항등사상이므로 $\mathsf{W}(-t)$가 $\mathsf{W}(t)$의 역사상이다.

**4의 증명.** $\Omega$를 포함하는 닫힌 상자 $Q$를 정하고 $\beta = \operatorname{vol}(Q)^{1/2}$으로 둔다. [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (i)에 의해, 연속함수 $z : \overline{\Omega} \to \mathbb{R}$에 대하여 $\lVert J_\Omega z \rVert \le \beta\max_{\overline{\Omega}}|z|$이다. 또 $z$가 $\overline{\Omega} \times I$에서 연속이고 $t \in I$이면 $s \in I$가 $t$로 갈 때
$$
\max_{x \in \overline{\Omega}}|z(x, s) - z(x, t)| \to 0 \qquad (\ast\ast)
$$
이다. $\overline{\Omega} \times \{t\}$가 콤팩트이므로 [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속함수는 고르게 연속이다]]의 (2)에서 나온다. 특히 $t$를 $J_\Omega(q(\cdot, t))$, $J_\Omega(p_j(\cdot, t))$, $J_\Omega(H(\cdot, t))$로 보내는 사상은 모두 $\mathbf{L}^2(\Omega)$로 가는 연속 사상이다.

*(가).* $t \in I^\circ$이면 $w(\cdot, t)$는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$이며 $\Omega$에서 유계인 편도함수 $p_j(\cdot, t)$를 가지므로, [[vanishing-boundary-values-criterion|경계값이 0 인 함수의 판정]]의 (2)의 (i)에 의해 $u(t) \in \mathbf{H}^1_0(\Omega)$이고 $\mathsf{D}_ju(t) = J_\Omega(p_j(\cdot, t))$이다. $t$가 $I$의 끝점이면 $s \in I^\circ$가 $t$로 갈 때 $(\ast\ast)$에 의해 $u(s)$는 $\mathbf{H}^1_0(\Omega)$에서 코시 조건을 만족하므로 $\mathbf{H}^1$의 노름으로 수렴하고, 그 극한은 $\mathbf{L}^2(\Omega)$에서의 극한인 $u(t)$와 같으며 $\mathsf{D}_ju(t) = J_\Omega(p_j(\cdot, t))$이다. 그러므로 $(\ast\ast)$에 의해 $u : I \to \mathbf{H}^1_0(\Omega)$는 연속이다.

*(나).* $x \in \Omega$이고 $s, t \in I$이면 $w(x, \cdot)$은 $I$에서 연속이고 $I^\circ$에서 도함수가 $q(x, \cdot)$이므로, [[mean-value-theorem|평균값 정리]]에 의해 $s \ne t$일 때 $(s - t)^{-1}(w(x, s) - w(x, t)) = q(x, \tau)$인 $\tau$가 $s$와 $t$ 사이에 있다. 따라서 이 차분몫과 $q(x, t)$의 차의 절댓값은 $s$와 $t$ 사이의 $\tau$에서의 $\max_{\overline{\Omega}}|q(\cdot, \tau) - q(\cdot, t)|$의 상한을 넘지 않고, $(\ast\ast)$에 의해 그 상한은 $s$가 $t$로 갈 때 $0$으로 수렴한다. 그러므로 (나)가 $\dot{u}(t) = J_\Omega(q(\cdot, t))$로 성립한다.

*(다).* $\varphi \in C_c^\infty(\Omega)$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하고 $N(t) = \int_\Omega \varphi\,q(\cdot, t)$로 둔다. $t \in I^\circ$라 하자. $\partial_tq = \partial_t\partial_tw$는 $\Omega \times I^\circ$에서 연속이므로, 평균값 정리와 콤팩트 집합 $K \times \{t\}$에서의 고른 연속에 의해 $s$가 $t$로 갈 때 $(s - t)^{-1}(q(\cdot, s) - q(\cdot, t))$는 $K$ 위에서 $\partial_t\partial_tw(\cdot, t)$로 고르게 수렴한다. 따라서
$$
\begin{aligned}
N'(t) &= \int_\Omega \varphi\,\partial_t\partial_tw(\cdot, t) \\
&= c^2\int_\Omega \varphi\operatorname{lap}w(\cdot, t) \\
&\quad + \int_\Omega \varphi H(\cdot, t)
\end{aligned}
$$
이다. $w(\cdot, t)$의 그래디언트는 연속미분가능하므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)에 의해 첫 적분은 $-\int_\Omega \langle \operatorname{grad}\varphi, \operatorname{grad}w(\cdot, t) \rangle$이다. $v = J_\Omega\varphi$로 쓰고
$$
\begin{aligned}
&\Theta_v(t) = -c^2\langle \mathsf{D}v, \mathsf{D}u(t) \rangle \\
&\qquad\quad + \langle v, h(t) \rangle
\end{aligned}
$$
로 두면 $I^\circ$에서 $N' = \Theta_v$이고, $N(t) = \langle v, \dot{u}(t) \rangle$와 $\Theta_v$는 $I$에서 연속이다. 그러므로 $s, t \in I$에서
$$
\begin{aligned}
&\langle v, \dot{u}(t) \rangle - \langle v, \dot{u}(s) \rangle \\
&\quad = \int_s^t\Theta_v(\tau)\,d\tau
\end{aligned}
\qquad (\ast{\ast}\ast)
$$
이다. 이제 $v$가 $\mathbf{H}^1_0(\Omega)$의 아무 원소라 하자. $s$와 $t$를 고정하면 $(\ast{\ast}\ast)$의 두 쪽은 $v$에 대하여 선형이고, $s$와 $t$ 사이에서 $\lVert \mathsf{D}u \rVert$와 $\lVert h \rVert$가 유계이므로 $\mathbf{H}^1$의 노름에 대하여 연속이다. $\mathbf{H}^1_0(\Omega)$의 정의에 의해 $J_\Omega\varphi$($\varphi \in C_c^\infty(\Omega)$) 전체는 조밀하므로 $(\ast{\ast}\ast)$는 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 성립한다. $\Theta_v$가 연속이므로 $\langle v, \dot{u}(t) \rangle$는 $I$에서 미분가능하고 도함수는 $\Theta_v$이다.

**5의 증명.** $s_k(x) = \sqrt{2/\ell}\,\sin(\pi kx/\ell)$로 둔다. 경계값이 $0$인 함수의 판정의 (2)의 (i)에 의해 $J_\Omega s_k \in \mathbf{H}^1_0(\Omega)$이고, $v \in \mathbf{H}^1_0(\Omega)$이면 [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (4)와 경계값이 $0$인 함수의 판정의 (3)에 의해
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}J_\Omega s_k \rangle = -\langle v, J_\Omega s_k'' \rangle \\
&\quad = \frac{\pi^2k^2}{\ell^2}\langle v, J_\Omega s_k \rangle
\end{aligned}
$$
이다. 유계 열린집합의 디리클레 고윳값의 (5)에 의해 $\lambda_k = \pi^2k^2/\ell^2$이고 $J_\Omega s_k$는 둘씩 직교하며 노름이 $1$이다. 따라서 $e_k = J_\Omega s_k$로 잡아도 된다. (1)에 의해 해는 $(e_k)$를 어떻게 잡든 같다. 이때 $\omega_k = \pi ck/\ell$이다.

$J_\Omega f \in \mathbf{H}^1_0(\Omega)$는 경계값이 $0$인 함수의 판정의 (3)이다. $f_N = \sum_{k \le N}a_ks_k$, $g_N = \sum_{k \le N}b_ks_k$를 $\mathbb{R}$ 위의 함수로 보고
$$
\begin{aligned}
&w_N(x, t) = \sum_{k \le N}\Bigl(a_k\cos(\omega_kt) \\
&\qquad + \frac{b_k}{\omega_k}\sin(\omega_kt)\Bigr)s_k(x)
\end{aligned}
$$
로 두자. $w_N$은 $\mathbb{R}^2$에서 파동방정식의 해이고 $w_N(x, 0) = f_N(x)$, $\partial_tw_N(x, 0) = g_N(x)$이므로 [[dalembert-formula|달랑베르 공식]]의 (1)에 의해 $f_N$, $g_N$의 달랑베르 식이다. $t$를 고정한다. $w_N(\cdot, t)$가 주는 원소는 $u(t)$의 부분합이므로 $N$이 커지면 $\mathbf{L}^2(\Omega)$에서 $u(t)$로 수렴한다. 한편 $J_\Omega f_N$은 $\mathbf{H}^1$의 노름으로 $J_\Omega f$로 수렴하므로 구간 위의 소볼레프 공간의 (2)에 의해 $f_N$은 $[0, \ell]$에서 $f$로 고르게 수렴하고, $f_N$과 $\widetilde{f}$가 모두 홀인 $2\ell$-주기함수이므로 $\mathbb{R}$에서 $\widetilde{f}$로 고르게 수렴한다. 또 $g_N$과 $\widetilde{g}$도 홀인 $2\ell$-주기함수이므로, 정수 $j$마다 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
&\int_{j\ell}^{(j+1)\ell}|g_N - \widetilde{g}| \\
&\quad \le \ell^{1/2}\lVert J_\Omega g_N - J_\Omega g \rVert
\end{aligned}
$$
이다. $x - ct$와 $x + ct$ 사이의 구간은 이런 구간 $2c|t|/\ell + 2$개 이하로 덮이므로
$$
\begin{aligned}
&\Bigl|\int_{x - ct}^{x + ct}(g_N - \widetilde{g})\Bigr| \\
&\quad \le \Bigl(\frac{2c|t|}{\ell} + 2\Bigr)\ell^{1/2} \\
&\qquad \cdot \lVert J_\Omega g_N - J_\Omega g \rVert
\end{aligned}
$$
이다. 그러므로 $w_N(\cdot, t)$는 $[0, \ell]$에서 $w(\cdot, t)$로 고르게 수렴하고, 그것이 주는 원소는 $\mathbf{L}^2(\Omega)$에서 $J_\Omega(w(\cdot, t))$로 수렴한다. 두 극한이 같으므로 $u(t) = J_\Omega(w(\cdot, t))$이다.

**6의 증명.** (2)의 증명에서 모든 $k$에 대하여 $\omega_k^2y_k(t)^2 + y_k'(t)^2$은 $t$에 따르지 않는다. 음이 아닌 수 $\lambda_k^s$를 곱해 더한 합도 그렇다.
:::

## 예시와 반례

:::example[속도를 고르게 준 줄]
$\Omega = (0, \pi)$, $f = 0$, $g = 1$이라 합시다. $g$는 끝에서 $0$이 아니지만 처음 속도는 $\mathbf{L}^2$의 원소이기만 하면 됩니다. (5)의 식을 계산하면 $0 \le ct \le \frac{\pi}{2}$에서
$$
w(x, t) = \frac{1}{c}\min\{x,\ ct,\ \pi - x\}
$$
입니다. 가운데는 속도 $1$로 올라가고, 붙잡힌 양 끝의 영향이 속도 $c$로 안쪽으로 들어옵니다. 에너지를 확인합시다. $0 < ct < \frac{\pi}{2}$이면 속도는 길이가 $\pi - 2ct$인 가운데에서 $1$, 나머지에서 $0$이고, 기울기는 양쪽의 길이 $ct$인 두 구간에서 $\pm\frac{1}{c}$입니다. 따라서
$$
\begin{aligned}
\mathfrak{E}(t) &= \frac{1}{2}(\pi - 2ct) + \frac{c^2}{2}\cdot\frac{2ct}{c^2} \\
&= \frac{\pi}{2}
\end{aligned}
$$
이고 처음 에너지 $\frac{1}{2}\lVert g \rVert^2$과 같습니다.
:::

:::example[모서리의 조건이 맞지 않는 자료]
$n = 2$, $\Omega = (0, 4) \times (0, 2)$이고 $f(x, y) = (4x - x^2)(2y - y^2)$, $g = 0$이라 합시다. $f$는 경계에서 $0$이고 편도함수가 유계이므로 $J_\Omega f \in \mathbf{H}^1_0(\Omega)$이고, (1)에 의해 유한 에너지 해가 하나 있습니다. 그런데 $\operatorname{lap}f = -2(2y - y^2) - 2(4x - x^2)$은 경계의 점 $(2, 0)$에서 $-8$입니다. 경계에서는 $u$가 늘 $0$이므로, 이계도함수까지 경계와 $t = 0$으로 연속으로 이어지는 해라면 거기서 $0 = c^2\operatorname{lap}f$여야 합니다. 따라서 그런 고전적 해는 없지만, 유한 에너지 해를 찾는 데에는 이 조건이 필요하지 않습니다.
:::

:::counterexample[처음 모양이 경계에서 0 이 아닐 때]
$\Omega = (0, \pi)$이고 처음 모양이 상수 $1$이라 합시다. $J_\Omega 1$은 $\mathbf{H}^1(\Omega)$의 원소이지만 $\mathbf{H}^1_0(\Omega)$의 원소가 아니므로 (1)을 쓸 수 없습니다. 계수로도 보입니다. $e_k$를 (5)의 증명의 것으로 잡으면 $k$가 홀수일 때 $a_k = \sqrt{2/\pi}\cdot\frac{2}{k}$이고 $\lambda_ka_k^2 = \frac{8}{\pi}$이므로 $\sum_k\lambda_ka_k^2$은 발산합니다. 급수로 만든 것이 있다 해도 기울기의 에너지가 유한하지 않습니다.
:::

## 확인 질문

:::check[고윳값이 겹치면 $(e_k)$를 여러 가지로 잡을 수 있습니다. 해도 달라집니까?]
달라지지 않습니다. 유한 에너지 해의 정의에는 $(e_k)$가 나오지 않고, (1)의 (ii)에 의해 초깃값이 같은 해는 하나뿐입니다. $(e_k)$를 바꾸면 급수의 항은 달라져도 합은 같습니다.
:::

:::check[시간을 거꾸로 돌릴 수 있습니까?]
있습니다. $u$가 초깃값이 $(f, g)$이고 $h = 0$인 해이면 $t$에서의 값이 $u(-t)$인 사상은 초깃값이 $(f, -g)$인 해입니다. (3)의 $\mathsf{W}(t)$에 역사상 $\mathsf{W}(-t)$가 있다는 것도 같은 사실입니다. 어느 시각의 모양과 속도만 알면 지나간 모든 시각의 것을 알 수 있습니다.
:::
