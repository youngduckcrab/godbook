---
title: 최솟값이 있는 디리클레 원리
title_en: The Dirichlet Principle with Existence of a Minimiser
aliases: [약한 해의 에너지 최소, 약한 꼴의 디리클레 원리, Dirichlet principle for weak solutions]
kind: theorem
field: partial-differential-equations
msc: ["35J20", "49J10", "35J25"]
level: undergrad
summary: "계수가 대칭이면 경계값이 정해진 원소 가운데 에너지가 가장 작은 것이 늘 있고, 그것이 약한 해라는 것을 증명한다. 두 번 미분가능한 함수만 놓고 찾으면 같은 하한을 얻지만 그 값을 주는 함수는 없을 수 있다."
requires: [weak-solution-of-the-dirichlet-problem, inhomogeneous-boundary-values-in-h1, dirichlet-principle, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, integral-over-a-jordan-measurable-set, sobolev-space-h1, sobolev-space-h1-zero, poincare-friedrichs-inequality, vanishing-boundary-values-criterion, weak-derivatives-of-classical-functions, weak-derivative, interior-and-closure, open-ball, transpose, vector-fields-and-forms, jordan-measurable-set]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "3 Galerkin approach for elliptic problems, Theorem 3.3 과 증명 (pp.26–27)"
    checked: original
    note: "출처는 대칭이고 강압적인 쌍선형 형식에서 방정식의 해와 이차식을 최소로 하는 벡터가 같다는 것을 증명한다. 이 항목의 (1)은 그것을 디리클레 문제의 형식에 쓰고 경계값 g 를 더한 것이다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절, Theorem 1.10 과 증명, 그 뒤의 문단 (pp.12–13)"
    checked: original
    note: "출처는 라플라스 방정식에서 에너지를 작게 하는 수열의 수렴하는 부분수열로 최소인 원소를 찾고, 그것이 약한 해라는 것과 거꾸로 약한 해가 에너지를 최소로 한다는 것을 증명한다. 이 항목은 랙스–밀그램 정리로 얻은 약한 해에서 시작하므로 부분수열을 고르지 않는다."
  - ref: dionne-partial-differential-equations
    loc: "Introduction to Variational Methods 절, 구간의 보기의 존재와 유일성 (elliptic.tex:163–213), 스텀–리우빌 방정식의 보기 (elliptic.tex:348–355), Existence and Uniqueness of Solutions 절, 경계값이 g 인 보기 (elliptic.tex:2453–2463)"
    checked: original
    note: "구간의 방정식에서 약한 해가 에너지의 최솟값을 준다는 것을 디리클레 원리라고 부른다. 뒤의 두 보기는 계수가 변하는 구간의 방정식과 경계값이 g 인 문제에서 약한 해가 에너지의 최솟값을 준다고 적으며, (1)의 특별한 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 유계 열린집합이다. $(A, c_0)$은 $\Omega$에서 상수 $c$, $C$로 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 계수의 조건을 만족하고, 무시할 수 있는 집합 밖의 모든 $x$에서 $A(x)$가 대칭행렬, 곧 [[transpose|전치행렬]] $A(x)^T$와 같은 행렬이라 하자. 형식 $a$는 그 항목의 것이고, 경계값이 $g$라는 말은 [[inhomogeneous-boundary-values-in-h1|0 이 아닌 경계값]]의 것이다. $f \in \mathbf{L}^2(\Omega)$, $F \in \mathbf{L}^2(\Omega)^n$, $g \in \mathbf{H}^1(\Omega)$이고, $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $C_c^\infty(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이다. 경계값이 $g$인 원소 전체의 집합을
$$
\mathcal{K}_g = \{v \in \mathbf{H}^1(\Omega) : v - g \in \mathbf{H}^1_0(\Omega)\}
$$
로 쓰고, $v \in \mathbf{H}^1(\Omega)$의 에너지를
$$
Q(v) = \tfrac{1}{2}\,a(v, v) - \langle v, f \rangle - \langle \mathsf{D}v, F \rangle
$$
로 둔다. 다음이 성립한다.

1. (최소인 원소가 있다) $\mathcal{K}_g$에서 $Q$의 값이 가장 작은 원소는 정확히 하나 있고, 그것은 경계값이 $g$인 $-\operatorname{div}(A\operatorname{grad} u) + c_0u = f - \operatorname{div} F$의 약한 해 $u$이다. $g = 0$이면 최솟값은 $-\frac{1}{2}\,a(u, u)$이다.
2. (최솟값에 가까우면 해에 가깝다) 모든 $v \in \mathcal{K}_g$에서
   $$
   \lVert \mathsf{D}(v - u) \rVert^2 \le \frac{2}{c}\bigl(Q(v) - Q(u)\bigr)
   $$
   이다. 따라서 $\mathcal{K}_g$의 원소의 열 $(v_m)$에서 $Q(v_m)$이 최솟값 $Q(u)$로 수렴하면 $(v_m)$은 $\mathbf{H}^1(\Omega)$에서 $u$로 수렴한다.
3. (시험함수만 더할 때) $\varphi$가 $C_c^\infty(\Omega)$에서 움직일 때 $Q(g + J_\Omega\varphi)$의 하한은 $Q(u)$이다. 그 값을 주는 $\varphi$가 있는 것은 정확히 $u - g = J_\Omega\varphi$인 $\varphi \in C_c^\infty(\Omega)$가 있을 때이다.
4. (함수의 디리클레 원리와의 관계) $n = 2$이고 $D$는 [[dirichlet-principle|디리클레 원리]]의 닫힌 원판이거나 정사각형이며 $\Omega = \operatorname{Int} D$라 하자. $w : D \to \mathbb{R}$는 $D$까지 두 번 연속미분가능하고 $r : D \to \mathbb{R}$는 연속이며, $\mathcal{C}_w$와 $\mathfrak{J}_r$은 그 항목의 것이다. $A$를 단위행렬, $c_0 = 0$, $F = 0$, $f = -J_\Omega r$, $g = J_\Omega w$로 두자. $v \in \mathcal{C}_w$이면 $J_\Omega v \in \mathcal{K}_g$이고 $Q(J_\Omega v) = \mathfrak{J}_r(v)$이며
   $$
   \inf\{\mathfrak{J}_r(v) : v \in \mathcal{C}_w\} = Q(u)
   $$
   이다. $v \in \mathcal{C}_w$가 $\mathcal{C}_w$에서 $\mathfrak{J}_r$을 최소로 하는 것은 정확히 $J_\Omega v = u$일 때이다. 그런 $v$가 없는 $w$와 $r$이 있다.
:::

:::english
Let $\Omega$ be a bounded open subset of $\mathbb{R}^n$. Let $(A, c_0)$ satisfy the condition on the coefficients of the entry on weak solutions of the Dirichlet problem in $\Omega$ with constants $c$, $C$, and let $A(x)$ be a symmetric matrix, that is, equal to its transpose $A(x)^T$, for all $x$ outside a negligible set. The form $a$ is that of the same entry, and having boundary value $g$ is as in the entry on nonzero boundary values. Let $f \in \mathbf{L}^2(\Omega)$, $F \in \mathbf{L}^2(\Omega)^n$ and $g \in \mathbf{H}^1(\Omega)$; the spaces $\mathbf{H}^1(\Omega)$, $\mathbf{H}^1_0(\Omega)$, the map $J_\Omega$ and the set $C_c^\infty(\Omega)$ are as in their entries. Write
$$
\mathcal{K}_g = \{v \in \mathbf{H}^1(\Omega) : v - g \in \mathbf{H}^1_0(\Omega)\}
$$
for the set of all elements with boundary value $g$, and for $v \in \mathbf{H}^1(\Omega)$ define the energy
$$
Q(v) = \tfrac{1}{2}\,a(v, v) - \langle v, f \rangle - \langle \mathsf{D}v, F \rangle .
$$
The following hold.

1. (There is a minimiser) Exactly one element of $\mathcal{K}_g$ has the least value of $Q$ on $\mathcal{K}_g$, and it is the weak solution $u$ of $-\operatorname{div}(A\operatorname{grad} u) + c_0u = f - \operatorname{div} F$ with boundary value $g$. If $g = 0$, the least value is $-\frac{1}{2}\,a(u, u)$.
2. (Near the minimum means near the solution) For all $v \in \mathcal{K}_g$
   $$
   \lVert \mathsf{D}(v - u) \rVert^2 \le \frac{2}{c}\bigl(Q(v) - Q(u)\bigr).
   $$
   Hence if $(v_m)$ is a sequence in $\mathcal{K}_g$ and $Q(v_m)$ converges to the minimum $Q(u)$, then $(v_m)$ converges to $u$ in $\mathbf{H}^1(\Omega)$.
3. (Adding only test functions) The infimum of $Q(g + J_\Omega\varphi)$ over $\varphi \in C_c^\infty(\Omega)$ is $Q(u)$. It is attained exactly when $u - g = J_\Omega\varphi$ for some $\varphi \in C_c^\infty(\Omega)$.
4. (Relation to the Dirichlet principle for functions) Let $n = 2$, let $D$ be the closed disc or the square of the entry on the Dirichlet principle, and let $\Omega = \operatorname{Int} D$. Let $w : D \to \mathbb{R}$ be twice continuously differentiable up to $D$ and $r : D \to \mathbb{R}$ continuous, and let $\mathcal{C}_w$ and $\mathfrak{J}_r$ be as in that entry. Take $A$ to be the identity matrix, $c_0 = 0$, $F = 0$, $f = -J_\Omega r$ and $g = J_\Omega w$. If $v \in \mathcal{C}_w$, then $J_\Omega v \in \mathcal{K}_g$ and $Q(J_\Omega v) = \mathfrak{J}_r(v)$, and
   $$
   \inf\{\mathfrak{J}_r(v) : v \in \mathcal{C}_w\} = Q(u).
   $$
   An element $v \in \mathcal{C}_w$ minimises $\mathfrak{J}_r$ on $\mathcal{C}_w$ exactly when $J_\Omega v = u$. There are $w$ and $r$ for which no such $v$ exists.
:::

## 직관

디리클레 원리의 약점은 "가장 작은 것이 있다면"이라는 단서였습니다. 에너지가 점점 작아지는 함수를 늘어놓아도, 그 끝에 두 번 미분가능한 함수가 있다는 보장이 없습니다. 이 항목에서는 단서가 사라집니다. 놀이터를 $\mathbf{H}^1(\Omega)$로 넓혔기 때문입니다.

(2)는 까닭을 수로 보여 줍니다. 에너지가 최솟값에 가까운 원소는 해에도 가깝습니다. 에너지가 만드는 그릇의 바닥이 뾰족하게 하나이고, 그릇 안에 빈 곳이 없습니다.

넓은 곳에서 찾았다고 해서 최솟값이 더 작아지지는 않습니다. (4)는 두 번 미분가능한 함수만으로도 같은 값에 얼마든지 가까이 갈 수 있다고 말합니다. 달라지는 것은 그 값에 닿는 원소가 있느냐입니다.

## 증명

:::idea
$Q(v) - Q(u)$를 $\frac{1}{2}a(v - u, v - u)$로 계산한 결과를 쓴다. 하한에 관한 두 진술은 시험함수가 주는 원소가 $\mathbf{H}^1_0(\Omega)$에서 조밀하고 $Q$가 연속이라는 것에서 나온다.
:::

:::hint
$\mathcal{K}_g$는 $g$에 $\mathbf{H}^1_0(\Omega)$의 원소를 더한 것 전체이다. 그 안에서 $g + J_\Omega\varphi$ 꼴의 원소는 얼마나 많은가?
:::

:::hint
(4)의 마지막 문장에서는 두 번 미분한 것이 한 점에서 아주 천천히 커지는 함수를 찾아라.
:::

:::proof
**(1).** 경계값이 $g$인 약한 해 $u$는 [[inhomogeneous-boundary-values-in-h1|0 이 아닌 경계값]]의 (1)에 의해 정확히 하나 있고, 그 항목의 (3)에 의해 모든 $v \in \mathcal{K}_g$에서
$$
\begin{aligned}
Q(v) - Q(u) &= \tfrac{1}{2}\,a(v - u, v - u) \\
&\ge \tfrac{c}{2}\lVert \mathsf{D}(v - u) \rVert^2
\end{aligned}
$$
이며 $u$는 $Q$의 값이 가장 작은 하나뿐인 원소이다. $g = 0$이면 $u \in \mathbf{H}^1_0(\Omega)$이므로 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (1)의 등식에 $v = u$를 넣어 $a(u, u) = \langle u, f \rangle + \langle \mathsf{D}u, F \rangle$이고 $Q(u) = -\frac{1}{2}a(u, u)$이다.

**(2).** 부등식은 위의 식이다. $Q(v_m) \to Q(u)$이면 $\lVert \mathsf{D}(v_m - u) \rVert \to 0$이고, $v_m - u \in \mathbf{H}^1_0(\Omega)$이므로 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 $\lVert v_m - u \rVert_{\mathbf{H}^1} \to 0$이다.

**(3).** $a$와 오른쪽의 두 항이 $\mathbf{H}^1(\Omega)$에서 연속이므로 $Q$는 $\mathbf{H}^1(\Omega)$에서 연속이다. $u - g \in \mathbf{H}^1_0(\Omega)$는 $J_\Omega\varphi$($\varphi \in C_c^\infty(\Omega)$) 꼴의 원소로 얼마든지 가까이 어림할 수 있으므로, $Q(g + J_\Omega\varphi)$는 $Q(u)$에 얼마든지 가까워질 수 있다. (1)에 의해 이 값들은 $Q(u)$ 이상이고, 같은 것은 정확히 $g + J_\Omega\varphi = u$일 때이다.

**(4).** $D$는 $\Omega$의 [[interior-and-closure|폐포]]이고, $\Omega$와 $D$는 [[jordan-measurable-set|조르당 가측]]이며 $\partial D = D - \Omega$는 부피가 $0$이다. $v \in \mathcal{C}_w$라 하자. $v$와 $w$는 $D$를 포함하는 열린집합에서 두 번 연속미분가능한 함수의 제한이므로 $J_\Omega v, J_\Omega w \in \mathbf{H}^1(\Omega)$이고 $\mathsf{D}_j(J_\Omega v) = J_\Omega(\partial_jv)$이다(0 이 아닌 경계값의 (2)의 (iii)과 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)). $v - w$는 $D$에서 연속이고 $\partial D$에서 $0$이므로 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (1)에 의해 $J_\Omega(v - w) \in \mathbf{H}^1_0(\Omega)$이다. 곧 $J_\Omega v \in \mathcal{K}_g$이다. 또
$$
\begin{aligned}
Q(J_\Omega v) &= \tfrac{1}{2}\int_\Omega \lVert \operatorname{grad} v \rVert^2 + \int_\Omega rv \\
&= \mathfrak{J}_r(v)
\end{aligned}
$$
이다. 적분하는 함수가 유계이고 연속이므로 $\Omega$ 위의 적분은 조르당 가측 집합 위의 적분과 같고([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (iv)), $\partial D$ 위의 적분은 $0$이므로([[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (3)과 (6)) $D$ 위의 적분과 같다.

(1)에 의해 $\mathfrak{J}_r(v) \ge Q(u)$이고 등호는 정확히 $J_\Omega v = u$일 때 성립한다. $\varphi \in C_c^\infty(\Omega)$이면 $0$으로 늘인 $\varphi$를 더한 $w + \varphi$는 $\mathcal{C}_w$의 원소이므로, (3)에 의해 $\mathfrak{J}_r$의 하한은 $Q(u)$이다. 따라서 $v$가 $\mathcal{C}_w$에서 $\mathfrak{J}_r$을 최소로 하는 것은 정확히 $\mathfrak{J}_r(v) = Q(u)$일 때, 곧 $J_\Omega v = u$일 때이다.

마지막 문장을 보이자. $D = C(0, \frac{1}{2})$라 하고, $\rho = \lVert x \rVert$, $\eta(\rho) = (-\ln\rho)^{1/2}$로 쓰자. $0 < \rho \le \frac{1}{2}$에서
$$
U(x) = (x_1^2 - x_2^2)\,\eta(\rho)
$$
이고 $U(0) = 0$이라 하자. $w(x) = (\ln 2)^{1/2}(x_1^2 - x_2^2)$은 $\partial D$에서 $U$와 같다. $x \ne 0$에서 계산하면
$$
\begin{aligned}
&\operatorname{lap} U(x) \\
&\ = (x_1^2 - x_2^2)\Bigl(\eta''(\rho) + \frac{5}{\rho}\eta'(\rho)\Bigr) \\
&\ = -\frac{x_1^2 - x_2^2}{\rho^2}\Bigl(\frac{2}{\eta(\rho)} + \frac{1}{4\eta(\rho)^3}\Bigr)
\end{aligned}
$$
이다. $|x_1^2 - x_2^2| \le \rho^2$이고 $\rho \to 0$일 때 $\eta(\rho) \to \infty$이므로, $0$에서 $0$으로 정하면 $r = \operatorname{lap} U$는 $D$에서 연속이다.

$x \ne 0$에서 $U$의 일계 편도함수의 크기는 $\rho\,\eta(\rho)$와 $\rho/\eta(\rho)$의 상수배의 합 이하이고, 이계 편도함수의 크기는 $\eta(\rho)$의 상수배와 어떤 상수의 합 이하이다. 따라서 $U$는 $D$에서 연속이고, $U$와 모든 $\partial_jU$, $\partial_i\partial_jU$는 $\Omega - \{0\}$에서 제곱적분가능하다($\int_0^{1/2} \rho\,(-\ln\rho)\,d\rho$가 수렴한다). 이미 아는 함수의 약한 도함수의 (3)의 (ii)를 $U$와 $\partial_jU$에 쓰면 $\mathsf{D}_j(J_\Omega U) = J_\Omega(\partial_jU)$이고 $\mathsf{D}_j(J_\Omega(\partial_jU)) = J_\Omega(\partial_j\partial_jU)$이다. 그러므로 모든 $\varphi \in C_c^1(\Omega)$에서 $v = J_\Omega\varphi$는
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}(J_\Omega U) \rangle \\
&\quad = -\sum_{j=1}^{2} \langle v, J_\Omega(\partial_j\partial_jU) \rangle \\
&\quad = \langle v, -J_\Omega r \rangle
\end{aligned}
$$
를 만족한다. 경계에서 0 인 연속함수의 (1)에 의해 $J_\Omega(U - w) \in \mathbf{H}^1_0(\Omega)$이므로 $u = J_\Omega U$이다. $J_\Omega v = u$인 $v \in \mathcal{C}_w$가 있다면, 두 함수가 연속이므로 $\Omega$에서 $v = U$이다([[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)의 (iii)). 그러나 $0 < t < \frac{1}{2}$에서 $U(t, 0) = t^2\eta(t)$이고
$$
\begin{aligned}
&\partial_1\partial_1U(t, 0) \\
&\quad = 2\eta(t) - \frac{3}{2\eta(t)} - \frac{1}{4\eta(t)^3}
\end{aligned}
$$
은 $t \to 0$일 때 위로 유계가 아니다. $v$의 이계 편도함수는 콤팩트 집합 $D$에서 유계이므로 모순이다.
:::

## 예시와 반례

:::example[최솟값의 크기]
$\Omega = (0, 1)$이고 $A$가 단위행렬, $c_0 = 0$, $F = 0$, $g = 0$, $f = J_\Omega1$이라 합시다. 약한 해는 $u(x) = \frac{1}{2}x(1 - x)$가 주고, $u'(x) = \frac{1}{2} - x$이므로 $a(u, u) = \int_0^1 (\frac{1}{2} - x)^2\,dx = \frac{1}{12}$입니다. 최솟값은 $Q(u) = -\frac{1}{24}$입니다.

사인으로 흉내 내 봅시다. $v(x) = s\sin(\pi x)$이면 $Q = \frac{\pi^2}{4}s^2 - \frac{2}{\pi}s$이고, $s = \frac{4}{\pi^3}$일 때 가장 작은 값 $-\frac{4}{\pi^4} \approx -0.04106$을 얻습니다. $-\frac{1}{24} \approx -0.04167$보다 조금 큽니다.
:::

:::example[하한에 닿지 않는 시험함수]
앞의 예에서 $\varphi \in C_c^\infty(\Omega)$이면 $Q(J_\Omega\varphi) > -\frac{1}{24}$입니다. $J_\Omega\varphi = u$이면 $\varphi(x) = \frac{1}{2}x(1 - x)$이어야 하는데, 이 함수는 $(0, 1)$에 포함되는 어떤 콤팩트 집합 밖에서도 $0$이 아닙니다. (3)의 하한은 $-\frac{1}{24}$이지만 최솟값은 없습니다.
:::

:::counterexample[대칭이 아닌 계수]
$n = 2$이고 $\Omega$가 공집합이 아닌 유계 열린집합,
$$
A(x) = \begin{pmatrix} 1 & x_1 \\ -x_1 & 1 \end{pmatrix}
$$
이며 $c_0 = 0$, $F = 0$, $g = 0$이라 합시다. $\langle A(x)\xi, \xi \rangle = \lVert \xi \rVert^2$이므로 계수의 조건은 성립하고, $Q(v) = \frac{1}{2}\lVert \mathsf{D}v \rVert^2 - \langle v, f \rangle$입니다. $Q$는 $A$를 단위행렬로 바꾸어도 그대로이므로, $Q$를 최소로 하는 원소는 $-\operatorname{lap} u = f$의 약한 해입니다.

영함수가 아닌 $\varphi \in C_c^\infty(\Omega)$를 잡고 $f = -J_\Omega(\operatorname{lap} \varphi)$라 합시다. $Q$를 최소로 하는 원소는 $J_\Omega\varphi$입니다. 그런데 $\operatorname{div}(A\operatorname{grad} \varphi) = \operatorname{lap} \varphi + \partial_2\varphi$이고 $\partial_2\varphi$는 영함수가 아니므로, $J_\Omega\varphi$는 $-\operatorname{div}(A\operatorname{grad} u) = f$의 약한 해가 아닙니다. 에너지는 $A$의 대칭인 부분만 봅니다.
:::

## 확인 질문

:::check[$\mathcal{K}_g$에서 $Q$가 아래로 유계라는 것은 어디에서 나오는가?]
(1)의 등식에서 나옵니다. $Q(v) \ge Q(u)$이고 $Q(u)$는 실수입니다. 그 바탕은 $a(w, w) \ge c\lVert \mathsf{D}w \rVert^2$과 푸앵카레–프리드릭스 부등식입니다.
:::

:::check[(4)에서 $r$이 $D$까지 연속인데도 최소로 하는 함수가 $\mathcal{C}_w$에 없을 수 있다는 것은 디리클레 원리와 어긋나는가?]
어긋나지 않습니다. 디리클레 원리의 (3)은 $\operatorname{lap} u = r$인 $u \in \mathcal{C}_w$가 없으면 최솟값이 없다고 말합니다. (4)의 마지막 문장은 그런 일이 실제로 일어난다는 것입니다.
:::

:::check[$f$와 $F$를 바꾸지 않고 $g$만 $g + J_\Omega\varphi$($\varphi \in C_c^1(\Omega)$)로 바꾸면 최솟값은 어떻게 되는가?]
그대로입니다. $J_\Omega\varphi \in \mathbf{H}^1_0(\Omega)$이므로 $\mathcal{K}_g$가 바뀌지 않습니다.
:::
