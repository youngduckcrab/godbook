---
title: 여러 차원의 파동방정식
title_en: The Wave Equation in Several Space Dimensions
aliases: [n차원 파동방정식, 비동차 파동방정식, 파동방정식의 초깃값, 평면파, 정상파, 차원 올리기, wave equation in several variables, plane wave, standing wave, inhomogeneous wave equation]
kind: definition
field: partial-differential-equations
msc: ["35L05", "35B06"]
level: grad
summary: 공간 변수가 n 개인 파동방정식과 그 해를 정하고, 시각 0 에서 처음 모양과 처음 속도를 읽을 수 있는 해의 뜻을 정한다. 해는 옮김, 회전, 시각 뒤집기, 공간과 시각을 같은 비율로 늘이는 변환으로 해가 된다. 평면파와 정상파가 해가 되는 조건을 구한다.
requires: [partial-differential-equation, linear-change-of-variables-in-pde, orthogonal-matrix, second-partial-derivatives, partial-derivative, symmetry-of-mixed-partial-derivatives, k-times-continuously-differentiable, vector-fields-and-forms, euclidean-metric-on-rn, open-set-in-metric-space, continuous-map, interval, derivative, derivative-rules, standard-inner-product, norm-in-inner-product-space, rn-identifications-and-concatenation, finite-sum-of-reals, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, continuous-on-compact-is-uniformly-continuous, cosine-and-sine, derivatives-of-cosine-and-sine, general-solution-of-the-wave-equation, energy-of-the-wave-equation]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, The Cauchy Problem 절, wave_equ_Rn.tex:3–83; Separation of Variables 절의 Cartesian Coordinates, 1228–1297"
    checked: original
    note: "출처는 ℝⁿ × ℝ 에서 방정식과 초깃값을 적고, 시각을 뒤집는 사상과 연산자가 교환되므로 t ≥ 0 만 보면 된다고 적는다. 이 항목은 정의역을 열린집합으로 두고 오른쪽에 h 를 허락하며, 시각 구간의 끝에서 요구하는 것을 따로 정한다. 1228–1297행은 직사각형에서 변수를 분리해 사인과 코사인의 곱과 cos(ckt), sin(ckt) 를 곱한 해를 적으며, (4)의 꼴의 해이다. 번호 붙은 성질의 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.10.5절 (p.194); 2.14.3절 Waves on a membrane (p.221)"
    checked: original
    note: "p.194 는 2차원에서 g(k_x x + k_y y − kct) 꼴의 함수를 적는다. (3)은 이것을 n 차원의 평면파로 적고, 해가 되는 정확한 조건을 더한 것이다. p.221 은 막의 진동에서 2차원 방정식을 얻는다."
  - ref: jakobsen-introduction-to-pdes
    loc: "7.5절의 평면파 (p.94); 10.2.1절 (pp.134–137)"
    checked: original
    note: "p.94 는 3차원 파동방정식에서 ω² = k₁² + k₂² + k₃² 인 평면파를 적는다. (3)의 조건과 견주었다. 10.2.1절은 양 끝을 묶은 줄의 정상파를 적고, p.137 에서 그것을 왼쪽과 오른쪽으로 가는 파동의 합으로 고쳐 쓴다."
  - ref: miao-zheng-nonlinear-wave-dynamics
    loc: "1절, 식 (1.1)과 대칭의 목록, 식 (1.3) (p.2)"
    checked: original
    note: "출처는 비선형 항이 있는 방정식의 대칭으로 시간과 공간의 평행이동과 두 변수를 같은 비율로 늘이는 크기 바꾸기를 적는다. 비선형 항이 없을 때의 그 둘이 (1)의 (ii)의 평행이동과 (iii)이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$는 양의 실수이다. $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓴다. $x \in \mathbb{R}^n$은 처음 $n$개의 좌표이고 $t$는 마지막 좌표이다. $x$를 **자리**, $t$를 **시각**이라 한다. $\mathbb{R}^n$과 $\mathbb{R}^{n+1}$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린집합은 [[open-set-in-metric-space|거리공간의 열린집합]], 연속은 [[continuous-map|위상공간 사이의 연속함수]], 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]], 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]]의 것이다.

**공간만의 미분.** $G$가 $\mathbb{R}^{n+1}$의 열린집합이고 $u : G \to \mathbb{R}$, $X : G \to \mathbb{R}^n$일 때, 마지막 변수에 대한 편도함수를 $\partial_tu$로 쓰고
$$
\begin{aligned}
\operatorname{grad} u &= (\partial_1u, \dots, \partial_nu), \\
\operatorname{div} X &= \sum_{j=1}^{n} \partial_jX_j, \\
\operatorname{lap} u &= \sum_{j=1}^{n} \partial_j\partial_ju
\end{aligned}
$$
로 쓴다. 곧 $t$를 고정하고 $x$만의 함수로 보아 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것을 취한다.

**파동방정식.** $h : G \to \mathbb{R}$가 함수라 하자. $u : G \to \mathbb{R}$가 $G$에서 방정식
$$
\partial_t\partial_tu = c^2\operatorname{lap} u + h
$$
의 **해**라는 것은 정확히, $u$가 $G$에서 두 번 연속미분가능하고 이 등식이 $G$의 모든 점에서 성립할 때이다. 곧 $\mathcal{A}^{\le 2}$를 목록으로 하는 [[partial-differential-equation|고전적 해]]이다. $c$를 **전파 속도**(propagation speed), $h$를 **외력**(forcing term)이라 한다. $h = 0$일 때 이 방정식을 속도 $c$의 **파동방정식**(wave equation)이라 하고, $h$가 있는 것을 **비동차 파동방정식**이라 한다.

**끝 시각이 있을 때의 해.** $\Omega$가 공집합이 아닌 $\mathbb{R}^n$의 열린집합이고 $I$가 점을 둘 이상 갖는 [[interval|구간]]이라 하자. $I$에서 끝점을 뺀 열린구간을 $I^\circ$로 쓴다. $h : \Omega \times I^\circ \to \mathbb{R}$가 함수일 때, $u : \Omega \times I \to \mathbb{R}$가 $\Omega \times I$에서 위의 방정식의 **해**라는 것은 정확히 다음 둘이 성립할 때이다.

- (가) $u$는 $\Omega \times I$에서 연속이고, $\Omega \times I^\circ$에서 위의 뜻으로 해이다.
- (나) $\Omega \times I^\circ$에서 편도함수 $\partial_1u, \dots, \partial_nu, \partial_tu$와 같은 연속함수 $\Omega \times I \to \mathbb{R}$가 저마다 있다.

(나)의 함수는 하나씩뿐이고 그것도 $\partial_ju$, $\partial_tu$로 쓴다. $I$가 열린구간이면 (나)는 (가)에서 나오고 이 뜻은 앞의 것과 같다. $h$가 $\Omega \times I$에서 정해진 함수이면 $\Omega \times I^\circ$로 제한한 것을 쓴다. $0 \in I$일 때
$$
f(x) = u(x, 0), \quad g(x) = \partial_tu(x, 0)
$$
으로 정한 $f, g : \Omega \to \mathbb{R}$를 $u$의 **초깃값**(initial data)이라 한다. $f$는 처음 모양, $g$는 처음 속도이다.

다음이 성립한다.

1. (**대칭**) $u$, $u_1$, $u_2$가 $G$에서 외력이 차례로 $h$, $h_1$, $h_2$인 방정식의 해라 하자. (ii)–(iv)의 함수는 $(x, t)$를 보낸 점이 $G$에 드는 $(x, t)$ 전체의 열린집합에서 해이다.
   - (i) $\alpha, \beta \in \mathbb{R}$이면 $\alpha u_1 + \beta u_2$는 $G$에서 외력이 $\alpha h_1 + \beta h_2$인 방정식의 해이다.
   - (ii) $P$가 $n \times n$ [[orthogonal-matrix|직교행렬]]이고 $a \in \mathbb{R}^n$, $b \in \mathbb{R}$, $\varepsilon \in \{1, -1\}$이면, $u(Px + a, \varepsilon t + b)$는 외력이 $h(Px + a, \varepsilon t + b)$인 방정식의 해이다.
   - (iii) $0 \ne \lambda \in \mathbb{R}$이면 $u(\lambda x, \lambda t)$는 외력이 $\lambda^2h(\lambda x, \lambda t)$인 방정식의 해이다.
   - (iv) $u(x, t/c)$는 속도가 $1$이고 외력이 $c^{-2}h(x, t/c)$인 방정식의 해이다.
   - (v) $G$를 $\Omega \times I$로 바꾸어도 (i)–(iv)가 성립한다. 이때 해의 정의역은 $(x, t)$를 보낸 점이 $\Omega \times I$에 드는 $(x, t)$ 전체의 집합이고, 그것은 다시 열린집합과 구간의 곱이다.
2. (**차원 올리기**) $m$이 자연수이고 $u : G \to \mathbb{R}$, $h : G \to \mathbb{R}$가 함수라 하자. $x \frown y$는 [[rn-identifications-and-concatenation|이어 붙인 벡터]]이다. $G' = \{(x \frown y, t) : (x, t) \in G,\ y \in \mathbb{R}^m\}$에서 $U(x \frown y, t) = u(x, t)$, $H(x \frown y, t) = h(x, t)$로 두자. $U$가 $G'$에서 공간 변수가 $n + m$개이고 외력이 $H$인 방정식의 해인 것은 정확히 $u$가 $G$에서 외력이 $h$인 방정식의 해일 때이다.
3. (**평면파**) $F : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하다고 하자.
   - (i) $\omega \in \mathbb{R}^n$이고 $\lVert \omega \rVert = 1$이면 $u(x, t) = F(\langle x, \omega \rangle - ct)$는 $\mathbb{R}^{n+1}$에서 파동방정식의 해이다. 이런 함수를 $\omega$ 방향의 **평면파**(plane wave)라 한다.
   - (ii) $0 \ne \xi \in \mathbb{R}^n$이고 $\sigma \in \mathbb{R}$이며 $F''$이 영함수가 아니라 하자. $F(\langle x, \xi \rangle - \sigma t)$가 $\mathbb{R}^{n+1}$에서 파동방정식의 해인 것은 정확히 $\sigma^2 = c^2\lVert \xi \rVert^2$일 때이다.
4. (**정상파**) $\Omega \subseteq \mathbb{R}^n$이 공집합이 아닌 열린집합, $J$가 열린구간, $\mu$가 실수이고, 두 번 연속미분가능한 $\Phi : \Omega \to \mathbb{R}$와 $T : J \to \mathbb{R}$가
   $$
   -\operatorname{lap} \Phi = \mu\Phi, \quad T'' = -c^2\mu T
   $$
   를 만족한다고 하자. 그러면 $u(x, t) = T(t)\Phi(x)$는 $\Omega \times J$에서 파동방정식의 해이다. 이런 해를 **정상파**(standing wave)라 한다. $\alpha, \beta \in \mathbb{R}$일 때 $\mu > 0$이면 $T(t) = \alpha\cos(c\sqrt{\mu}\,t) + \beta\sin(c\sqrt{\mu}\,t)$를, $\mu = 0$이면 $T(t) = \alpha + \beta t$를 쓸 수 있다.
5. (**해의 미분**) $u$가 $G$에서 파동방정식의 해이고 [[k-times-continuously-differentiable|세 번 연속미분가능]]하면 $\partial_1u, \dots, \partial_nu, \partial_tu$도 해이다.
6. (**끝 시각에서의 미분계수**) $u$가 $\Omega \times I$에서 방정식의 해이면, 모든 $x \in \Omega$에서 $t$를 $u(x, t)$로 보내는 함수 $I \to \mathbb{R}$는 [[derivative|미분가능]]하고 그 도함수의 $t$에서의 값은 $\partial_tu(x, t)$이다. 모든 $t \in I$에서 $x$를 $u(x, t)$로 보내는 함수 $\Omega \to \mathbb{R}$는 연속미분가능하고 그 $j$번째 편도함수의 $x$에서의 값은 $\partial_ju(x, t)$이다. $t$가 $I$의 끝점이어도 된다. 특히 초깃값 $f$는 연속미분가능하고 $\partial_jf(x) = \partial_ju(x, 0)$이며, $g$는 연속이다.
:::

:::english
Let $n$ be a natural number and $c$ a positive real number. Points of $\mathbb{R}^{n+1}$ are written $(x, t)$, where the **position** $x \in \mathbb{R}^n$ consists of the first $n$ coordinates and the **time** $t$ is the last one. Both spaces carry the Euclidean metric. Open sets, continuity, partial derivatives and twice continuously differentiable functions are those of their entries.

**Differentiation in space only.** For $G$ open in $\mathbb{R}^{n+1}$, $u : G \to \mathbb{R}$ and $X : G \to \mathbb{R}^n$ we write $\partial_tu$ for the partial derivative in the last variable, and $\operatorname{grad} u = (\partial_1u, \dots, \partial_nu)$, $\operatorname{div} X = \sum_{j=1}^{n} \partial_jX_j$, $\operatorname{lap} u = \sum_{j=1}^{n} \partial_j\partial_ju$. That is, $t$ is held fixed and the operators of the entry on vector fields and forms are applied in $x$.

**The wave equation.** Let $h : G \to \mathbb{R}$ be a function. A function $u : G \to \mathbb{R}$ is a **solution** of $\partial_t\partial_tu = c^2\operatorname{lap} u + h$ on $G$ exactly when $u$ is twice continuously differentiable on $G$ and the equation holds at every point of $G$; that is, $u$ is a classical solution with the list $\mathcal{A}^{\le 2}$. We call $c$ the **propagation speed** and $h$ the **forcing term**. For $h = 0$ this is the **wave equation** with speed $c$; with $h$ it is the **inhomogeneous wave equation**.

**Solutions when the time interval has end points.** Let $\Omega \subseteq \mathbb{R}^n$ be open and nonempty and let $I$ be an interval with at least two points. Write $I^\circ$ for the open interval obtained by removing the end points. For a function $h : \Omega \times I^\circ \to \mathbb{R}$, a function $u : \Omega \times I \to \mathbb{R}$ is a **solution** on $\Omega \times I$ exactly when (a) $u$ is continuous on $\Omega \times I$ and is a solution on $\Omega \times I^\circ$ in the above sense, and (b) for each of $\partial_1u, \dots, \partial_nu, \partial_tu$ there is a continuous function on $\Omega \times I$ that equals it on $\Omega \times I^\circ$. The functions in (b) are unique and are again written $\partial_ju$, $\partial_tu$. If $I$ is open, (b) follows from (a) and the two meanings agree. If $h$ is given on $\Omega \times I$, its restriction to $\Omega \times I^\circ$ is used. When $0 \in I$, the functions $f(x) = u(x, 0)$ and $g(x) = \partial_tu(x, 0)$ on $\Omega$ are the **initial data** of $u$: the initial shape and the initial velocity.

The following hold.

1. (Symmetries) Let $u$, $u_1$, $u_2$ be solutions on $G$ with forcing terms $h$, $h_1$, $h_2$. The functions in (ii)–(iv) are solutions on the open set of all $(x, t)$ that are sent into $G$.
   - (i) For $\alpha, \beta \in \mathbb{R}$, $\alpha u_1 + \beta u_2$ is a solution on $G$ with forcing term $\alpha h_1 + \beta h_2$.
   - (ii) If $P$ is an orthogonal $n \times n$ matrix, $a \in \mathbb{R}^n$, $b \in \mathbb{R}$ and $\varepsilon \in \{1, -1\}$, then $u(Px + a, \varepsilon t + b)$ is a solution with forcing term $h(Px + a, \varepsilon t + b)$.
   - (iii) If $0 \ne \lambda \in \mathbb{R}$, then $u(\lambda x, \lambda t)$ is a solution with forcing term $\lambda^2h(\lambda x, \lambda t)$.
   - (iv) $u(x, t/c)$ is a solution of the equation with speed $1$ and forcing term $c^{-2}h(x, t/c)$.
   - (v) Statements (i)–(iv) remain true with $\Omega \times I$ in place of $G$. The domain is then the set of all $(x, t)$ sent into $\Omega \times I$, which is again a product of an open set and an interval.
2. (Raising the dimension) Let $m$ be a natural number and let $u, h : G \to \mathbb{R}$ be functions. Here $x \frown y$ is the concatenated vector. On $G' = \{(x \frown y, t) : (x, t) \in G,\ y \in \mathbb{R}^m\}$ put $U(x \frown y, t) = u(x, t)$ and $H(x \frown y, t) = h(x, t)$. Then $U$ is a solution on $G'$ of the equation in $n + m$ space variables with forcing term $H$ exactly when $u$ is a solution on $G$ with forcing term $h$.
3. (Plane waves) Let $F : \mathbb{R} \to \mathbb{R}$ be twice continuously differentiable.
   - (i) If $\omega \in \mathbb{R}^n$ and $\lVert \omega \rVert = 1$, then $u(x, t) = F(\langle x, \omega \rangle - ct)$ is a solution of the wave equation on $\mathbb{R}^{n+1}$. Such a function is a **plane wave** in the direction $\omega$.
   - (ii) Let $0 \ne \xi \in \mathbb{R}^n$, $\sigma \in \mathbb{R}$, and suppose $F''$ is not the zero function. Then $F(\langle x, \xi \rangle - \sigma t)$ is a solution of the wave equation on $\mathbb{R}^{n+1}$ exactly when $\sigma^2 = c^2\lVert \xi \rVert^2$.
4. (Standing waves) Let $\Omega \subseteq \mathbb{R}^n$ be open and nonempty, $J$ an open interval and $\mu$ a real number, and let the twice continuously differentiable functions $\Phi : \Omega \to \mathbb{R}$ and $T : J \to \mathbb{R}$ satisfy $-\operatorname{lap} \Phi = \mu\Phi$ and $T'' = -c^2\mu T$. Then $u(x, t) = T(t)\Phi(x)$ is a solution of the wave equation on $\Omega \times J$. Such a solution is a **standing wave**. For $\alpha, \beta \in \mathbb{R}$ one may take $T(t) = \alpha\cos(c\sqrt{\mu}\,t) + \beta\sin(c\sqrt{\mu}\,t)$ if $\mu > 0$, and $T(t) = \alpha + \beta t$ if $\mu = 0$.
5. (Derivatives of solutions) If $u$ is a solution of the wave equation on $G$ and is three times continuously differentiable, then $\partial_1u, \dots, \partial_nu, \partial_tu$ are solutions too.
6. (Derivatives at the end times) If $u$ is a solution on $\Omega \times I$, then for every $x \in \Omega$ the function $I \to \mathbb{R}$ sending $t$ to $u(x, t)$ is differentiable, and its derivative at $t$ is $\partial_tu(x, t)$. For every $t \in I$ the function $\Omega \to \mathbb{R}$ sending $x$ to $u(x, t)$ is continuously differentiable, and its $j$-th partial derivative at $x$ is $\partial_ju(x, t)$. Here $t$ may be an end point of $I$. In particular the initial datum $f$ is continuously differentiable with $\partial_jf(x) = \partial_ju(x, 0)$, and $g$ is continuous.
:::

## 직관

$\operatorname{lap} u$는 한 점의 값이 둘레의 평균보다 얼마나 낮은지를 잽니다. 파동방정식은 둘레보다 낮은 점이 위로 **가속된다**고 말합니다. 열방정식에서는 둘레보다 낮은 점이 곧바로 올라가기 시작하지만, 여기서는 속도가 바뀔 뿐이므로 이미 내려가고 있던 점은 한동안 더 내려갑니다. 그래서 둘레와 같은 높이가 되어도 멈추지 않고 지나치며, 그것이 흔들림입니다. 처음 모양만으로는 앞일이 정해지지 않고 처음 속도까지 알아야 하는 까닭도 여기에 있습니다.

시각과 공간을 모두 두 번 미분하므로 둘을 같은 비율로 늘이면 방정식이 그대로입니다((1)의 (iii)). 거리가 두 배면 시간도 두 배 걸린다는 것이고, 이것이 "속도"라는 말이 어울리는 까닭입니다. 시각을 뒤집어도 방정식이 그대로이므로 파동의 영화는 거꾸로 돌려도 파동의 영화입니다.

평면파는 한 방향으로만 변하는 파동입니다. $\langle x, \omega \rangle$가 같은 점들의 평면 위에서는 값이 같고, 그 평면이 모양을 지킨 채 속력 $c$로 나아갑니다. 정상파는 반대로 나아가지 않습니다. 모양 $\Phi$는 그대로이고 높이만 시각에 따라 오르내립니다.

$\Omega \times I$에서의 해를 따로 정한 까닭은 시각 $0$에서 시작하는 문제를 다루기 위해서입니다. 방정식은 $t > 0$에서만 요구하고, 시각 $0$에서는 처음 모양과 처음 속도를 읽을 수 있을 만큼만 요구합니다. [[energy-of-the-wave-equation|구간 위의 파동방정식의 에너지]]에서 쓴 "$E$까지 연속미분가능한 해"를 여러 차원으로 옮긴 것이되, 공간의 경계에서는 아무것도 요구하지 않습니다.

## 증명

:::idea
(1)–(3)은 일차 사상과 합성한 함수의 이계 편도함수를 적는 식 하나에서 나온다. (6)은 안쪽 시각에서 미적분의 기본정리로 적은 등식을 연속으로 끝 시각까지 넓힌다.
:::

:::hint
직교행렬과 합성할 때 $\sum_j P_{ij}P_{lj}$가 $i = l$일 때만 $1$이라는 것이 $\operatorname{lap}$을 지킨다.
:::

:::proof
(나)의 함수가 하나뿐인 것은 $\Omega \times I$의 점마다 $\Omega \times I^\circ$의 점이 얼마든지 가까이 있고 함수들이 연속이기 때문이다. $I$가 열린구간이면 $\Omega \times I = \Omega \times I^\circ$는 $\mathbb{R}^{n+1}$의 열린집합이고, 두 번 연속미분가능한 함수의 일계 편도함수는 연속이므로 (나)가 성립한다.

$A = (a_{il})$가 $(n+1) \times (k+1)$ 행렬이고 $\psi(z) = Az + d$일 때 $u \circ \psi$의 편도함수를 적는 [[linear-change-of-variables-in-pde|일차 변수 바꾸기]]의 (1)의 식을 $(\dagger)$라 하자.

**1의 증명.** (i)은 편도함수의 선형성이다. (ii)에서 $\psi(x, t) = (Px + a, \varepsilon t + b)$의 행렬은 $P$와 $\varepsilon$을 대각선에 놓은 것이다. $(\dagger)$에 의해 $u \circ \psi$는 두 번 연속미분가능하고 $\partial_t\partial_t(u \circ \psi) = \varepsilon^2(\partial_t\partial_tu) \circ \psi = (\partial_t\partial_tu) \circ \psi$이며
$$
\begin{aligned}
&\operatorname{lap}(u \circ \psi) \\
&= \sum_{i=1}^{n}\sum_{l=1}^{n} \Bigl(\sum_{j=1}^{n} P_{ij}P_{lj}\Bigr) \\
&\qquad\qquad \cdot (\partial_l\partial_iu) \circ \psi
\end{aligned}
$$
이다. 괄호 안은 $PP^T = I_n$([[orthogonal-matrix|직교행렬]]의 (2))의 성분이므로 $i = l$이면 $1$, 아니면 $0$이다. 따라서 오른쪽은 $(\operatorname{lap} u) \circ \psi$이고 주장이 나온다. (iii)에서는 모든 이계 편도함수에 $\lambda^2$이 곱해진다. (iv)에서는 $\partial_t\partial_t$에만 $c^{-2}$이 곱해지므로 $w(x, t) = u(x, t/c)$는 $\partial_t\partial_tw = c^{-2}(c^2\operatorname{lap} u + h)(x, t/c)$를 만족한다.

(v) 네 사상은 모두 $\psi(x, t) = (\psi_1(x), \psi_2(t))$의 꼴이고 $\psi_1$, $\psi_2$는 일대일인 일차 사상이다((i)에서는 항등사상). 따라서 $(x, t)$를 보낸 점이 $\Omega \times I$에 드는 것은 $\psi_1(x) \in \Omega$이고 $\psi_2(t) \in I$인 것과 같고, 이런 $x$ 전체는 열린집합, 이런 $t$ 전체는 점이 둘 이상인 구간이며 안쪽 시각은 안쪽 시각과 대응한다. 안쪽 시각에서는 앞에서 보였다. $(\dagger)$에 의해 합성한 함수의 일계 편도함수는 $(\partial_ju) \circ \psi$, $(\partial_tu) \circ \psi$의 일차결합이므로 (나)도 성립한다. (i)에서 (나)는 분명하다.

**2의 증명.** $\psi(x \frown y, t) = (x, t)$는 일차 사상이고 $U = u \circ \psi$이다. $u$가 두 번 연속미분가능하면 $(\dagger)$에 의해 $U$도 그렇고, $\partial_t\partial_tU = (\partial_t\partial_tu) \circ \psi$이며, 처음 $n$개의 공간 변수로 두 번 미분한 것은 $(\partial_j\partial_ju) \circ \psi$이고 나머지 $m$개의 변수로 미분한 것은 $0$이다. 거꾸로 $\theta(x, t) = (x \frown 0, t)$도 일차 사상이고 $u = U \circ \theta$이므로 $U$가 두 번 연속미분가능하면 $u$도 그렇다. 어느 쪽에서든 $G'$의 점 $z$에서 $(\partial_t\partial_t - c^2\operatorname{lap})U(z)$는 $(\partial_t\partial_t - c^2\operatorname{lap})u(\psi(z))$와 같고 $\psi$는 $G'$을 $G$ 위로 보내므로 주장이 나온다.

**3의 증명.** $\xi \in \mathbb{R}^n$, $\sigma \in \mathbb{R}$에서 $s(x, t) = \langle x, \xi \rangle - \sigma t$로 쓰면, $(\dagger)$를 $\mathbb{R}^1$ 위의 함수로 본 $F$에 써서
$$
\begin{aligned}
&(\partial_t\partial_t - c^2\operatorname{lap})(F \circ s) \\
&\quad = (\sigma^2 - c^2\lVert \xi \rVert^2)\,F'' \circ s
\end{aligned}
$$
이다. $\xi = \omega$, $\sigma = c$이면 오른쪽은 $0$이므로 (i)을 얻는다. $\xi \ne 0$이면 $s$는 $\mathbb{R}^{n+1}$을 $\mathbb{R}$ 위로 보낸다. $F''(r) \ne 0$인 $r$을 잡고 $s(x, t) = r$인 점에서 값을 보면 오른쪽이 영함수인 것은 정확히 $\sigma^2 = c^2\lVert \xi \rVert^2$일 때이다.

**4의 증명.** $u$는 두 번 연속미분가능한 두 함수의 곱이므로 그러하고, $\partial_t\partial_tu = T''(t)\Phi(x) = -c^2\mu T(t)\Phi(x) = c^2T(t)\operatorname{lap} \Phi(x) = c^2\operatorname{lap} u$이다. 적은 $T$가 식을 만족하는 것은 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]에서 나온다.

**5의 증명.** $v$가 $\partial_1u, \dots, \partial_nu, \partial_tu$ 가운데 하나이고 $\partial$가 그 미분이라 하자. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)에 의해 $v$는 두 번 연속미분가능하고 $u$의 일계, 이계 편도함수는 연속미분가능하다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)를 $u$와 그 일계 편도함수에 차례로 쓰면 $\partial_k\partial_k\partial u = \partial_k\partial\partial_ku = \partial\partial_k\partial_ku$이다($\partial_k$가 $\partial_t$여도 같다). 따라서 $\partial_t\partial_tv - c^2\operatorname{lap} v = \partial(\partial_t\partial_tu - c^2\operatorname{lap} u) = 0$이다.

**6의 증명.** $x \in \Omega$라 하자. $s, t \in I^\circ$이면 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (2)에 의해
$$
\begin{aligned}
&u(x, t) - u(x, s) \\
&\quad = \int_s^t \partial_tu(x, \tau)\,d\tau
\end{aligned}
$$
이다. $u(x, \cdot)$과 $\partial_tu(x, \cdot)$은 $I$에서 연속이므로 양쪽은 $s, t \in I$의 연속함수이고, 등식은 모든 $s, t \in I$에서 성립한다. $s$를 고정하고 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 (4)를 쓰면 첫째 주장을 얻는다.

$t \in I$이고 $x \in \Omega$라 하자. $r > 0$을 $|s| \le r$인 모든 $s$에서 $x + se_j \in \Omega$이도록 잡는다. $t' \in I^\circ$이면
$$
\begin{aligned}
&u(x + se_j, t') - u(x, t') \\
&\quad = \int_0^s \partial_ju(x + \rho e_j, t')\,d\rho
\end{aligned}
$$
이다. $t$가 $I$의 끝점이면 $t$를 품는 닫힌구간 $I_0 \subseteq I$를 잡는다. $(\rho, t')$에서의 값이 $\partial_ju(x + \rho e_j, t')$인 함수는 콤팩트 집합 $[-r, r] \times I_0$에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로, $I_0$ 안에서 $t' \to t$일 때 오른쪽은 $t$에서의 적분으로 수렴한다. $u$도 연속이므로 등식은 $t$에서도 성립한다. 기본정리의 둘째 꼴에 의해 $u(\cdot, t)$의 $x$에서의 $j$번째 편미분계수는 $\partial_ju(x, t)$이고, 이것은 $x$의 연속함수이다. 마지막 문장은 $t = 0$인 경우와 $\partial_tu$의 연속이다.
:::

## 예시와 반례

:::example[평면파 둘의 합으로 적을 수 없는 해]
$n = 1$이고 정의역이 $\mathbb{R}^2$이면 모든 해가 $F(x + ct) + H(x - ct)$의 꼴입니다([[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (2)). $n \ge 2$에서는 그렇지 않습니다. $n = 2$에서
$$
u(x, t) = \sin x_1 \sin x_2 \cos(\sqrt{2}\,ct)
$$
를 봅니다. $\Phi(x) = \sin x_1 \sin x_2$는 $-\operatorname{lap} \Phi = 2\Phi$를 만족하므로 (4)에 의해 해입니다.

이것이 단위벡터 $\omega$, $\theta$ 방향의 평면파의 합 $F(\langle x, \omega \rangle - ct) + H(\langle x, \theta \rangle - ct)$라고 해 봅시다. $t = 0$에서 $t$로 미분하면 $\partial_tu(x, 0) = 0$이므로 모든 $x$에서 $F'(\langle x, \omega \rangle) + H'(\langle x, \theta \rangle) = 0$입니다.

- $\omega \ne \pm\theta$이면 $\langle x, \omega \rangle$와 $\langle x, \theta \rangle$는 서로 상관없이 모든 실수를 값으로 가지므로 $F'$과 $H'$이 상수입니다. 그러면 $\Phi(x) = u(x, 0)$은 일차 이하의 다항식이 되어 맞지 않습니다.
- $\omega = \pm\theta$이면 $\Phi$는 $\omega$와 수직인 단위벡터 $\omega'$의 방향으로 변하지 않습니다. 모든 실수 $a$에서 $\sin(a\omega'_1)\sin(a\omega'_2) = \Phi(a\omega') = \Phi(0) = 0$이므로 $\omega'$은 $\pm e_1$이거나 $\pm e_2$입니다. 그러나 $\Phi$는 $x_1$에도 $x_2$에도 따릅니다.

삼각함수의 곱을 합으로 고치면 이 해는 평면파 **넷**의 합입니다. 방향은 $(\pm 1, \pm 1)/\sqrt{2}$입니다.
:::

:::example[끝없이 커지는 해]
$u(x, t) = \lVert x \rVert^2 + nc^2t^2$은 $\mathbb{R}^{n+1}$에서 파동방정식의 해입니다. $\partial_t\partial_tu = 2nc^2$이고 $\operatorname{lap} u = 2n$이기 때문입니다. 초깃값은 $f(x) = \lVert x \rVert^2$, $g = 0$입니다. 모든 점의 둘레가 그 점보다 평균해서 높고 그 차이가 어디에서나 같으므로, 그릇 모양이 똑같은 가속도로 올라갑니다. 흔들리는 것만 파동방정식의 해인 것은 아닙니다.
:::

:::counterexample[처음 모양만으로는 해가 정해지지 않는다]
$u_1(x, t) = 0$과 $u_2(x, t) = t$는 모두 파동방정식의 해이고 $u_1(x, 0) = u_2(x, 0) = 0$입니다. 처음 속도가 $0$과 $1$로 다릅니다. 시각으로 한 번 미분하는 열방정식에서는 처음 온도만 주었지만 여기서는 둘을 주어야 합니다.
:::

:::counterexample[시각만 λ² 배로 늘이기]
$n = 1$이고 $u(x, t) = (x - ct)^2$이면 $u$는 해입니다. 열방정식에서처럼 $w(x, t) = u(2x, 4t) = (2x - 4ct)^2$으로 두면 $\partial_t\partial_tw = 32c^2$이고 $c^2\operatorname{lap} w = 8c^2$이므로 해가 아닙니다. 두 변수를 같은 비율로 늘인 $u(2x, 2t) = (2x - 2ct)^2$은 해입니다.
:::

## 확인 질문

:::check[$F(x_1 + 2x_2 - 3t)$ 꼴의 해가 있으려면 $c$는 얼마여야 합니까?]
$F''$이 영함수가 아니라면 (3)의 (ii)에서 $\xi = (1, 2)$, $\sigma = 3$이므로 $9 = 5c^2$, 곧 $c = 3/\sqrt{5}$여야 합니다. 봉우리가 늘어선 직선은 속력 $\sigma/\lVert \xi \rVert = 3/\sqrt{5}$로 움직입니다. $F$가 일차 이하의 다항식이면 $c$가 무엇이든 해입니다.
:::

:::check[$\mu < 0$인 (4)의 해는 어떤 모습입니까?]
$n = 1$, $\mu = -1$이고 $\Phi(x) = e^x$, $T(t) = e^{-ct}$이면 $u(x, t) = e^{x - ct}$입니다. 식은 $T(t)\Phi(x)$의 꼴이지만 평면파이기도 합니다. $T'' = c^2T$의 해는 $e^{ct}$와 $e^{-ct}$의 일차결합이므로, 영함수가 아니면 $\mu > 0$일 때처럼 시각에 따라 되풀이되는 모양은 아닙니다.
:::
