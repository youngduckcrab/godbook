---
title: 0 이 아닌 경계값
title_en: Nonzero Boundary Values for Weak Solutions
aliases: [비동차 디리클레 문제, 경계값이 있는 약한 해, 비동차 경계 조건, inhomogeneous Dirichlet problem, nonhomogeneous boundary conditions]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "35D30"]
level: undergrad
summary: "경계에서 주어진 원소 g 와 같다는 것을 차가 경계에서 0 이라는 것으로 정하고, 그런 약한 해가 정확히 하나 있다는 것을 증명한다. 해는 g 의 경계 근처의 모습에만 의존하고, 계수가 대칭이면 경계값이 같은 원소 가운데 에너지가 가장 작다."
requires: [weak-solution-of-the-dirichlet-problem, multiplication-operators-on-l2-of-an-open-set, l2-space-of-an-open-set, sobolev-space-h1, sobolev-space-h1-zero, weak-derivatives-of-classical-functions, vanishing-boundary-values-criterion, poincare-friedrichs-inequality, interior-and-closure, boundary, logarithmic-cutoffs-at-a-point, sobolev-functions-on-an-interval, transpose, restriction-and-zero-extension-in-l2]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절, Definition 1.9 (p.11), Theorem 1.10 과 증명 (pp.12–13), Remark 1.11 (p.13)"
    checked: original
    note: "출처는 경계가 립시츠인 영역에서 경계 자취로 경계값을 정하고, 그 자취를 갖는 원소가 있을 때 약한 해가 정확히 하나 있다는 것과 그것이 에너지를 최소로 한다는 것을 증명한다. 이 항목은 자취 대신 원소 g 를 주고, 차가 경계에서 0 이라는 조건을 쓴다. Remark 1.11 은 어떤 경계 함수가 자취로 나오는지를 증명 없이 적는다."
  - ref: dionne-partial-differential-equations
    loc: "Existence and Uniqueness of Solutions 절, 비동차 경계 조건에 관한 주의 (elliptic.tex:2071–2110), 경계값이 g 인 보기 (elliptic.tex:2362–2478)"
    checked: original
    note: "주의는 경계값을 갖는 함수 g 를 빼서 경계값이 0 인 문제로 고치는 방법이고, 이 항목의 (1)의 증명과 같다. 보기는 g 와의 차가 경계에서 0 인 원소 전체의 볼록집합에서 해를 찾으며, 그 집합이 g 의 경계에서의 값에만 의존한다고 적는다. 이것은 (2)의 (iii)에 해당한다. 해가 그 집합에서 에너지를 최소로 한다고 적은 것은 (3)에 해당한다."
  - ref: clason-finite-element-methods
    loc: "2.2 Weak solution of elliptic PDEs, Dirichlet conditions (p.19), Theorem 2.8 의 a) (p.22)"
    checked: original
    note: "출처도 경계값이 g 인 함수를 더해 경계값이 0 인 문제로 고친다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 유계 열린집합이다. $(A, c_0)$은 $\Omega$에서 상수 $c$, $C$로 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 계수의 조건을 만족하고, 형식 $a$와 "방정식을 약한 꼴로 만족한다"는 그 항목의 것이다. $f \in \mathbf{L}^2(\Omega)$, $F \in \mathbf{L}^2(\Omega)^n$이고, 방정식은
$$
-\operatorname{div}(A\operatorname{grad} u) + c_0u = f - \operatorname{div} F
$$
이다. $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\mathsf{M}_A$와 $\mathsf{M}_{c_0}$은 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 것이다. $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]]이고, $g : \overline{\Omega} \to \mathbb{R}$를 $\Omega$로 제한한 함수가 주는 원소도 $J_\Omega g$로 쓴다.

**경계값.** $u, g \in \mathbf{H}^1(\Omega)$라 하자. $u - g \in \mathbf{H}^1_0(\Omega)$일 때 **$u$의 경계값이 $g$이다**라고 한다. 이것은 경계의 점에서 $u$와 $g$의 값을 비교한다는 뜻이 아니다. 방정식을 약한 꼴로 만족하고 경계값이 $g$인 $u \in \mathbf{H}^1(\Omega)$를 경계값이 $g$인 **디리클레 문제의 약한 해**라 한다. $g = 0$이면 앞의 뜻과 같다.

다음이 성립한다. $g \in \mathbf{H}^1(\Omega)$이고, (1)에서 $\alpha$와 $d > 0$은 어떤 $j$에 대하여 $\Omega$의 모든 점에서 $\alpha < x_j < \alpha + d$인 실수이다.

1. (존재와 유일성) 경계값이 $g$인 디리클레 문제의 약한 해 $u$는 정확히 하나 있다. $u - g$는 $f$를 $f - \mathsf{M}_{c_0}g$로, $F$를 $F - \mathsf{M}_A\mathsf{D}g$로 바꾼 방정식의, 경계값이 $0$인 약한 해이고
   $$
   \begin{aligned}
   \lVert \mathsf{D}(u - g) \rVert &\le \frac{d}{c\pi}\lVert f - \mathsf{M}_{c_0}g \rVert \\
   &\quad + \frac{1}{c}\lVert F - \mathsf{M}_A\mathsf{D}g \rVert
   \end{aligned}
   $$
   이다. $f = 0$, $F = 0$, $c_0 = 0$이면
   $$
   \begin{gathered}
   \lVert \mathsf{D}(u - g) \rVert \le \frac{C}{c}\lVert \mathsf{D}g \rVert, \\
   \lVert \mathsf{D}u \rVert \le \Bigl(1 + \frac{C}{c}\Bigr)\lVert \mathsf{D}g \rVert
   \end{gathered}
   $$
   이다.
2. (경계값에 대한 의존)
   - (i) $(f, F, g)$를 약한 해로 보내는 사상은 $\mathbf{L}^2(\Omega) \times \mathbf{L}^2(\Omega)^n \times \mathbf{H}^1(\Omega)$에서 $\mathbf{H}^1(\Omega)$로의 연속인 선형사상이다.
   - (ii) $g' \in \mathbf{H}^1(\Omega)$라 하자. 경계값이 $g$인 약한 해와 경계값이 $g'$인 약한 해가 같은 것은 정확히 $g - g' \in \mathbf{H}^1_0(\Omega)$일 때이다.
   - (iii) $g, g' : \overline{\Omega} \to \mathbb{R}$가 연속이고 $J_\Omega g, J_\Omega g' \in \mathbf{H}^1(\Omega)$이며 $\partial\Omega$의 모든 점에서 $g = g'$이면, 경계값이 $J_\Omega g$인 약한 해와 경계값이 $J_\Omega g'$인 약한 해는 같다. $\overline{\Omega}$를 포함하는 열린집합에서 연속미분가능한 함수를 $\overline{\Omega}$로 제한한 것은 이런 $g$이다.
3. (에너지) 무시할 수 있는 집합 밖의 모든 $x$에서 $A(x)$가 대칭행렬, 곧 [[transpose|전치행렬]] $A(x)^T$와 같은 행렬이라 하고, $v \in \mathbf{H}^1(\Omega)$에 대하여
   $$
   \begin{aligned}
   Q(v) &= \tfrac{1}{2}\,a(v, v) - \langle v, f \rangle \\
   &\quad - \langle \mathsf{D}v, F \rangle
   \end{aligned}
   $$
   로 두자. $u$가 경계값이 $g$인 약한 해이면, 경계값이 $g$인 모든 $v$에서
   $$
   \begin{aligned}
   &Q(v) - Q(u) \\
   &\quad = \tfrac{1}{2}\,a(v - u, v - u) \\
   &\quad \ge \tfrac{c}{2}\lVert \mathsf{D}(v - u) \rVert^2
   \end{aligned}
   $$
   이다. 따라서 $u$는 경계값이 $g$인 원소 가운데 $Q$의 값이 가장 작은 하나뿐인 것이다.
4. (가장 작은 기울기) $A$가 단위행렬이고 $c_0 = 0$, $f = 0$, $F = 0$이면, 경계값이 $g$인 약한 해 $u$에 대하여
   $$
   \lVert \mathsf{D}g \rVert^2 = \lVert \mathsf{D}u \rVert^2 + \lVert \mathsf{D}(g - u) \rVert^2
   $$
   이다.
:::

:::english
Let $\Omega$ be a bounded open subset of $\mathbb{R}^n$. Let $(A, c_0)$ satisfy the condition on the coefficients of the entry on weak solutions of the Dirichlet problem in $\Omega$ with constants $c$, $C$; the form $a$ and the phrase "satisfies the equation in the weak form" are those of that entry. Let $f \in \mathbf{L}^2(\Omega)$ and $F \in \mathbf{L}^2(\Omega)^n$. The equation is
$$
-\operatorname{div}(A\operatorname{grad} u) + c_0u = f - \operatorname{div} F .
$$
The map $J_\Omega$, the spaces $\mathbf{H}^1(\Omega)$, $\mathbf{H}^1_0(\Omega)$ and the operators $\mathsf{M}_A$, $\mathsf{M}_{c_0}$ are as in their entries. $\overline{\Omega}$ is the closure and $\partial\Omega$ the boundary, and for $g : \overline{\Omega} \to \mathbb{R}$ the element given by the restriction of $g$ to $\Omega$ is also written $J_\Omega g$.

**Boundary values.** Let $u, g \in \mathbf{H}^1(\Omega)$. If $u - g \in \mathbf{H}^1_0(\Omega)$ we say that **$u$ has boundary value $g$**. This does not mean that values of $u$ and $g$ are compared at points of the boundary. An element $u \in \mathbf{H}^1(\Omega)$ that satisfies the equation in the weak form and has boundary value $g$ is called a **weak solution of the Dirichlet problem** with boundary value $g$. For $g = 0$ this agrees with the earlier meaning.

The following hold. Here $g \in \mathbf{H}^1(\Omega)$, and in (1) $\alpha$ and $d > 0$ are real numbers such that, for some $j$, $\alpha < x_j < \alpha + d$ at every point of $\Omega$.

1. (Existence and uniqueness) There is exactly one weak solution $u$ of the Dirichlet problem with boundary value $g$. The element $u - g$ is the weak solution with boundary value $0$ of the equation in which $f$ is replaced by $f - \mathsf{M}_{c_0}g$ and $F$ by $F - \mathsf{M}_A\mathsf{D}g$, and
   $$
   \begin{aligned}
   \lVert \mathsf{D}(u - g) \rVert &\le \frac{d}{c\pi}\lVert f - \mathsf{M}_{c_0}g \rVert \\
   &\quad + \frac{1}{c}\lVert F - \mathsf{M}_A\mathsf{D}g \rVert .
   \end{aligned}
   $$
   If $f = 0$, $F = 0$ and $c_0 = 0$, then
   $$
   \begin{gathered}
   \lVert \mathsf{D}(u - g) \rVert \le \frac{C}{c}\lVert \mathsf{D}g \rVert, \\
   \lVert \mathsf{D}u \rVert \le \Bigl(1 + \frac{C}{c}\Bigr)\lVert \mathsf{D}g \rVert .
   \end{gathered}
   $$
2. (Dependence on the boundary value)
   - (i) The map sending $(f, F, g)$ to the weak solution is a continuous linear map from $\mathbf{L}^2(\Omega) \times \mathbf{L}^2(\Omega)^n \times \mathbf{H}^1(\Omega)$ to $\mathbf{H}^1(\Omega)$.
   - (ii) Let $g' \in \mathbf{H}^1(\Omega)$. The weak solutions with boundary values $g$ and $g'$ are equal exactly when $g - g' \in \mathbf{H}^1_0(\Omega)$.
   - (iii) If $g, g' : \overline{\Omega} \to \mathbb{R}$ are continuous, $J_\Omega g, J_\Omega g' \in \mathbf{H}^1(\Omega)$ and $g = g'$ at every point of $\partial\Omega$, then the weak solutions with boundary values $J_\Omega g$ and $J_\Omega g'$ are equal. The restriction to $\overline{\Omega}$ of a function that is continuously differentiable on an open set containing $\overline{\Omega}$ is such a $g$.
3. (Energy) Suppose that $A(x)$ is a symmetric matrix, that is, equal to its transpose $A(x)^T$, for all $x$ outside a negligible set, and for $v \in \mathbf{H}^1(\Omega)$ put
   $$
   \begin{aligned}
   Q(v) &= \tfrac{1}{2}\,a(v, v) - \langle v, f \rangle \\
   &\quad - \langle \mathsf{D}v, F \rangle .
   \end{aligned}
   $$
   If $u$ is the weak solution with boundary value $g$, then for every $v$ with boundary value $g$
   $$
   \begin{aligned}
   &Q(v) - Q(u) \\
   &\quad = \tfrac{1}{2}\,a(v - u, v - u) \\
   &\quad \ge \tfrac{c}{2}\lVert \mathsf{D}(v - u) \rVert^2 .
   \end{aligned}
   $$
   Hence $u$ is the only element with the least value of $Q$ among those with boundary value $g$.
4. (Least gradient) If $A$ is the identity matrix and $c_0 = 0$, $f = 0$, $F = 0$, then the weak solution $u$ with boundary value $g$ satisfies
   $$
   \lVert \mathsf{D}g \rVert^2 = \lVert \mathsf{D}u \rVert^2 + \lVert \mathsf{D}(g - u) \rVert^2 .
   $$
:::

## 직관

경계의 점에서 값을 읽을 수 없는데 "경계에서 $g$와 같다"를 어떻게 말할까요? $g$를 경계 위의 함수가 아니라 영역 전체의 원소로 주면 됩니다. 그리고 $u$와 $g$의 차가 경계에서 $0$이라고 요구합니다. 경계에서 $0$이라는 말의 뜻은 이미 정해 두었습니다.

$g$는 영역 안쪽의 모습까지 갖고 있지만 해는 그것을 대부분 잊습니다. 경계에서 $0$인 원소를 $g$에 아무리 더해도 문제는 그대로입니다. 그래서 (2)는 해가 $g$ 자체가 아니라 $g$가 속한 무리 $g + \mathbf{H}^1_0(\Omega)$에만 의존한다고 말합니다.

(4)는 수선의 발의 그림입니다. 기울기의 내적으로 보면 $u$의 기울기는 경계에서 $0$인 모든 원소의 기울기와 직교하고, $g$의 기울기는 $u$의 기울기와 그에 직교하는 조각의 합입니다.

## 증명

:::idea
$w = u - g$를 미지의 원소로 삼으면 $u$의 방정식은 경계값이 $0$인 $w$의 방정식이 된다. 에너지의 등식은 $a(w, u)$와 오른쪽이 상쇄되는 전개이다.
:::

:::hint
$a(v, g)$를 $f$의 자리와 $F$의 자리에 나누어 넣어라.
:::

:::hint
(3)에서는 $v = u + w$, $w \in \mathbf{H}^1_0(\Omega)$로 쓰고 $Q(u + w)$를 전개하라.
:::

:::proof
$\ell(v) = \langle v, f \rangle + \langle \mathsf{D}v, F \rangle$로 쓴다.

**(1).** $w \in \mathbf{H}^1_0(\Omega)$이고 $u = g + w$라 하자. 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
$$
\begin{aligned}
&\ell(v) - a(v, g) \\
&\quad = \langle v, f - \mathsf{M}_{c_0}g \rangle \\
&\qquad + \langle \mathsf{D}v, F - \mathsf{M}_A\mathsf{D}g \rangle
\end{aligned}
$$
이므로, $a(v, u) = \ell(v)$인 것은 정확히 $a(v, w)$가 오른쪽과 같을 때이다. [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (1)에 의해 $u$가 경계값이 $g$인 약한 해인 것은 정확히 $w$가 바꾼 방정식의 약한 해일 때이다. 그 항목의 (2)에 의해 이런 $w$는 정확히 하나 있고 첫째 부등식이 성립한다. $f = 0$, $F = 0$, $c_0 = 0$이면 오른쪽은 $\frac{1}{c}\lVert \mathsf{M}_A\mathsf{D}g \rVert \le \frac{C}{c}\lVert \mathsf{D}g \rVert$이고, 마지막 부등식은 $\mathsf{D}u = \mathsf{D}g + \mathsf{D}(u - g)$에서 나온다.

**(2).** (i) $(f, F, g)$를 $(f - \mathsf{M}_{c_0}g, F - \mathsf{M}_A\mathsf{D}g)$로 보내는 사상은 연속인 선형사상이고, 그것을 $w$로 보내는 사상은 디리클레 문제의 약한 해의 (3)의 (i)에 의해 연속인 선형사상이다. $u = g + w$이다.

(ii) 두 약한 해를 $u$, $u'$이라 하자. $u = u'$이면 $g - g' = (u' - g') - (u - g) \in \mathbf{H}^1_0(\Omega)$이다. 거꾸로 $g - g' \in \mathbf{H}^1_0(\Omega)$이면 $u - g' = (u - g) + (g - g') \in \mathbf{H}^1_0(\Omega)$이므로 $u$는 경계값이 $g'$인 약한 해이고, 유일성에 의해 $u = u'$이다.

(iii) $g - g'$은 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$이며 $J_\Omega(g - g') \in \mathbf{H}^1(\Omega)$이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (1)에 의해 $J_\Omega(g - g') \in \mathbf{H}^1_0(\Omega)$이므로 (ii)를 쓴다. $g$가 $\overline{\Omega}$를 포함하는 열린집합에서 연속미분가능하면, $\overline{\Omega}$가 콤팩트이므로 $g$와 $\partial_jg$는 $\Omega$에서 유계이고 $\Omega$가 유계이므로 모두 제곱적분가능하다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해 $J_\Omega g \in \mathbf{H}^1(\Omega)$이다.

**(3).** 디리클레 문제의 약한 해의 (4)의 증명에서처럼 $a$는 대칭이다. $v$의 경계값이 $g$이면 $w = v - u = (v - g) - (u - g) \in \mathbf{H}^1_0(\Omega)$이고
$$
\begin{aligned}
&Q(u + w) = Q(u) \\
&\quad + \bigl(a(w, u) - \ell(w)\bigr) + \tfrac{1}{2}\,a(w, w)
\end{aligned}
$$
이다. 괄호 안은 $0$이고, $a(w, w) \ge c\lVert \mathsf{D}w \rVert^2$이다. $Q(v) = Q(u)$이면 $\mathsf{D}w = 0$이므로 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 $w = 0$이다.

**(4).** $w = g - u \in \mathbf{H}^1_0(\Omega)$이고 $\langle \mathsf{D}w, \mathsf{D}u \rangle = 0$이므로, $\mathsf{D}g = \mathsf{D}u + \mathsf{D}w$의 노름의 제곱을 전개하면 된다.
:::

## 예시와 반례

:::example[원판에서 제곱을 경계값으로 줄 때]
$\Omega = B(0, 1) \subseteq \mathbb{R}^2$이고 $g(x) = x_1^2$이라 합시다. $h(x) = \frac{1}{2}(1 + x_1^2 - x_2^2)$은 $\operatorname{lap} h = 0$이고, 단위원에서 $1 - x_2^2 = x_1^2$이므로 $h = g$입니다. $\varphi \in C_c^1(\Omega)$이면 약한 도함수의 정의에 의해 $\langle \mathsf{D}(J_\Omega\varphi), \mathsf{D}(J_\Omega h) \rangle = -\int_\Omega \varphi\operatorname{lap} h = 0$이므로, $J_\Omega h$가 경계값이 $J_\Omega g$인 $-\operatorname{lap} u = 0$의 약한 해입니다.

(4)를 확인해 봅시다. $\lVert \mathsf{D}J_\Omega g \rVert^2 = \int_\Omega 4x_1^2 = \pi$, $\lVert \mathsf{D}J_\Omega h \rVert^2 = \int_\Omega \lVert x \rVert^2 = \frac{\pi}{2}$이고, $g - h = \frac{1}{2}(\lVert x \rVert^2 - 1)$의 기울기는 $x$이므로 $\lVert \mathsf{D}J_\Omega(g - h) \rVert^2 = \frac{\pi}{2}$입니다.
:::

:::example[구간의 두 끝값]
$\Omega = (0, 1)$이고 $g \in \mathbf{H}^1(\Omega)$를 주는 연속함수를 $f_g : [0, 1] \to \mathbb{R}$라 합시다([[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2)). 경계에서 0 인 연속함수의 (3)에 의해 $u$의 경계값이 $g$라는 것은 $u$를 주는 연속함수가 $0$과 $1$에서 $f_g$와 같은 값을 갖는다는 것과 같습니다. 이때에는 경계값이 수 두 개입니다. $-\operatorname{lap} u = 0$의 약한 해는 그 두 값을 잇는 일차함수가 줍니다.
:::

:::counterexample[한 점에서 준 경계값]
$n \ge 2$이고 $B = B(0, 1) \subseteq \mathbb{R}^n$, $\Omega = B - \{0\}$이라 합시다. $\partial\Omega$는 단위구면과 점 $0$입니다. $g(x) = 1 - \lVert x \rVert$는 구면에서 $0$이고 $0$에서 $1$입니다. 그런데 경계값이 $J_\Omega g$인 $-\operatorname{lap} u = 0$의 약한 해는 $u = 0$입니다.

$J_Bg$는 $\mathbf{H}^1_0(B)$의 원소입니다(경계에서 0 인 연속함수의 (2)의 (ii)에서 $N = \{0\}$). [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)에 의해 $J_Bg$는 $\mathbf{H}^1_0(\Omega)$의 원소를 $0$으로 늘인 것이고, 제한하면 $J_\Omega g \in \mathbf{H}^1_0(\Omega)$입니다. 그래서 (2)의 (ii)에 의해 경계값이 $0$인 문제와 같습니다. 점 $0$에서 요구한 값 $1$은 해에 아무 흔적도 남기지 않습니다.
:::

## 확인 질문

:::check[(2)의 (iii)에서 $g$가 $\overline{\Omega}$에서 연속이라는 것만으로 충분한가?]
아닙니다. $J_\Omega g \in \mathbf{H}^1(\Omega)$가 따로 필요합니다. 예컨대 $\Omega = (0, 1)$이고 $g(x) = \sqrt{x}$이면 $g$는 $[0, 1]$에서 연속이지만 $g'(x)^2 = \frac{1}{4x}$의 적분이 수렴하지 않으므로 $J_\Omega g$는 $\mathbf{H}^1(\Omega)$의 원소가 아닙니다(이미 아는 함수의 약한 도함수의 (1)의 (ii)). 이 경우에는 두 끝값이 같은 $x$를 대신 쓰면 됩니다.
:::

:::check[$f = 0$, $F = 0$, $c_0 = 0$이고 $g$가 상수함수가 주는 원소이면 약한 해는 무엇인가?]
$g$ 자신입니다. $\mathsf{D}g = 0$이므로 $g$가 방정식을 약한 꼴로 만족하고 $g - g = 0$입니다. (1)의 둘째 부등식에서도 $\mathsf{D}u = 0$이 나옵니다.
:::

:::check[$A$가 대칭이 아니어도 (3)의 부등식이 성립하는가?]
일반적으로는 아닙니다. 전개하면 $a(w, u)$ 대신 $\frac{1}{2}(a(w, u) + a(u, w))$가 나오고, 이것은 $\ell(w)$와 같을 필요가 없습니다. 존재와 유일성인 (1)은 대칭을 쓰지 않습니다.
:::
