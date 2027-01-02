---
title: 에너지의 모양 미분
title_en: Shape Derivative of the Dirichlet Energy
aliases: [디리클레 에너지의 모양 미분, 컴플라이언스의 모양 미분, shape derivative of the Dirichlet energy, shape derivative of the compliance]
kind: theorem
field: calculus-of-variations
msc: ["49Q10", "35J25", "49J20"]
level: undergrad
summary: 유계 열린집합마다 푸아송 방정식의 약한 해가 갖는 에너지를 대응시킨 모양 범함수는 어느 유계 열린집합에서나 모든 변형장의 방향으로 모양 미분을 갖는다. 그 값은 처음 영역의 해만으로 적은 영역 적분이고, 물질 미분이나 다른 방정식의 해가 들지 않는다.
requires: [domain-perturbation, open-set-in-metric-space, derivatives-of-the-perturbation-coefficients, pulled-back-poisson-problem, vector-fields-and-forms, weak-solution-of-the-dirichlet-problem, material-derivative, dirichlet-principle-with-existence, adjoint-state]
proof: full
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "§3.2 Examples of tensor representations, Non-homogeneous Dirichlet problem, 식 (3.17)–(3.20)과 그 뒤의 A′(0) (pp.11–12), Introduction 의 둘째와 셋째 문단 (pp.1–2)"
    checked: original
    note: "출처의 범함수 (3.17)은 해와 목표의 차의 제곱의 적분이고 이 항목의 범함수는 에너지이다. 당긴 문제, A′(0) = (div θ)I − Dθᵀ − Dθ, 경계의 정칙성 없이 영역 적분으로 모양 미분을 적는다는 점은 같다. 출처는 평균한 수반 방정식을 쓴다. 에너지에서는 해 자신이 수반 상태이므로 이 항목은 매개변수를 갖는 에너지의 미분을 그대로 쓴다. 증명은 이 사이트가 새로 쓴 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $f : \mathbb{R}^n \to \mathbb{R}$는 연속미분가능한 함수이며, $\mathcal{A}$는 $\mathbb{R}^n$의 유계 [[open-set-in-metric-space|열린집합]] 전체의 집합이다. 변형장, 모양 범함수와 모양 미분 $\mathrm{d}J(\Omega)[V]$는 [[domain-perturbation|영역의 섭동]], $A'(0) = \operatorname{div} V\,I_n - [DV] - [DV]^T$는 [[derivatives-of-the-perturbation-coefficients|섭동의 행렬식과 계수행렬]]의 것이다. $J_\Omega$, $\mathsf{M}_{A'(0)}$, $\mathsf{D}$, $\mathbf{H}^1_0(\Omega)$의 뜻은 [[pulled-back-poisson-problem|고정한 영역으로 당긴 푸아송 문제]]에서와 같고, $\operatorname{div}$와 $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이다.

$\Omega \in \mathcal{A}$마다 $u_\Omega \in \mathbf{H}^1_0(\Omega)$를 $-\operatorname{lap} u = J_\Omega f$의 디리클레 문제의 [[weak-solution-of-the-dirichlet-problem|약한 해]]라 하고
$$
\begin{aligned}
E(\Omega) &= \tfrac12\lVert \mathsf{D}u_\Omega \rVert^2 - \langle J_\Omega f, u_\Omega \rangle, \\
C(\Omega) &= \langle J_\Omega f, u_\Omega \rangle
\end{aligned}
$$
로 둔다. $E(\Omega)$를 $\Omega$의 **에너지**, $C(\Omega)$를 **컴플라이언스**라 한다. $f$는 $\mathbb{R}^n$에 고정되어 있고 영역과 함께 움직이지 않는다. 아래에서 $\Omega \in \mathcal{A}$이고 $u = u_\Omega$이며 $V$는 변형장이다.

1. (에너지의 값) $E(\Omega)$는 $v \in \mathbf{H}^1_0(\Omega)$에서 $\frac12\lVert \mathsf{D}v \rVert^2 - \langle J_\Omega f, v \rangle$가 갖는 가장 작은 값이고
   $$
   \begin{aligned}
   E(\Omega) &= -\tfrac12\lVert \mathsf{D}u \rVert^2 \\
   &= -\tfrac12C(\Omega) \le 0
   \end{aligned}
   $$
   이다.
2. (모양 미분) $\mathrm{d}E(\Omega)[V]$가 있고
   $$
   \begin{aligned}
   &\mathrm{d}E(\Omega)[V] \\
   &\quad = \tfrac12\langle \mathsf{M}_{A'(0)}\mathsf{D}u, \mathsf{D}u \rangle \\
   &\qquad - \langle J_\Omega \operatorname{div}(fV), u \rangle
   \end{aligned}
   $$
   이다. 이 값은 $V$에 대하여 선형이고, $\partial\Omega$의 모든 점에서 $V$가 영벡터이면 $0$이다.
3. (컴플라이언스) $\mathrm{d}C(\Omega)[V]$가 있고 그 값은 $-2\,\mathrm{d}E(\Omega)[V]$이다.
4. (평행이동과 늘리기)
   - (i) $b \in \mathbb{R}^n$이고 $\Omega$의 모든 점에서 $V(x) = b$이면
     $$
     \begin{aligned}
     &\mathrm{d}E(\Omega)[V] \\
     &\quad = -\langle J_\Omega\langle \operatorname{grad} f, b \rangle, u \rangle
     \end{aligned}
     $$
     이다. $f$가 상수함수이면 이 값은 $0$이다.
   - (ii) $f$가 상수함수이고 $\Omega$의 모든 점에서 $V(x) = x$이면 $\mathrm{d}E(\Omega)[V] = (n + 2)\,E(\Omega)$이다.
:::

:::english
Let $n$ be a natural number, $f : \mathbb{R}^n \to \mathbb{R}$ a continuously differentiable function and $\mathcal{A}$ the set of all bounded open subsets of $\mathbb{R}^n$. Deformation fields, shape functionals and shape derivatives $\mathrm{d}J(\Omega)[V]$ are those of the entry on perturbations of a domain, and $A'(0) = \operatorname{div} V\,I_n - [DV] - [DV]^T$ is that of the entry on the coefficients of a perturbation. The symbols $J_\Omega$, $\mathsf{M}_{A'(0)}$, $\mathsf{D}$ and $\mathbf{H}^1_0(\Omega)$ are used as in the entry on the pulled-back Poisson problem.

For $\Omega \in \mathcal{A}$ let $u_\Omega \in \mathbf{H}^1_0(\Omega)$ be the weak solution of the Dirichlet problem for $-\operatorname{lap} u = J_\Omega f$, and put
$$
\begin{aligned}
E(\Omega) &= \tfrac12\lVert \mathsf{D}u_\Omega \rVert^2 - \langle J_\Omega f, u_\Omega \rangle, \\
C(\Omega) &= \langle J_\Omega f, u_\Omega \rangle .
\end{aligned}
$$
$E(\Omega)$ is called the **energy** and $C(\Omega)$ the **compliance** of $\Omega$. The function $f$ is fixed on $\mathbb{R}^n$ and does not move with the domain. Below $\Omega \in \mathcal{A}$, $u = u_\Omega$ and $V$ is a deformation field.

1. (Value of the energy) $E(\Omega)$ is the smallest value of $\frac12\lVert \mathsf{D}v \rVert^2 - \langle J_\Omega f, v \rangle$ for $v \in \mathbf{H}^1_0(\Omega)$, and
   $$
   \begin{aligned}
   E(\Omega) &= -\tfrac12\lVert \mathsf{D}u \rVert^2 \\
   &= -\tfrac12C(\Omega) \le 0 .
   \end{aligned}
   $$
2. (Shape derivative) $\mathrm{d}E(\Omega)[V]$ exists and
   $$
   \begin{aligned}
   &\mathrm{d}E(\Omega)[V] \\
   &\quad = \tfrac12\langle \mathsf{M}_{A'(0)}\mathsf{D}u, \mathsf{D}u \rangle \\
   &\qquad - \langle J_\Omega \operatorname{div}(fV), u \rangle .
   \end{aligned}
   $$
   This value is linear in $V$, and it is $0$ if $V$ is the zero vector at every point of $\partial\Omega$.
3. (Compliance) $\mathrm{d}C(\Omega)[V]$ exists and equals $-2\,\mathrm{d}E(\Omega)[V]$.
4. (Translation and dilation)
   - (i) If $b \in \mathbb{R}^n$ and $V(x) = b$ at every point of $\Omega$, then
     $$
     \begin{aligned}
     &\mathrm{d}E(\Omega)[V] \\
     &\quad = -\langle J_\Omega\langle \operatorname{grad} f, b \rangle, u \rangle .
     \end{aligned}
     $$
     If $f$ is constant, this value is $0$.
   - (ii) If $f$ is constant and $V(x) = x$ at every point of $\Omega$, then $\mathrm{d}E(\Omega)[V] = (n + 2)\,E(\Omega)$.
:::

## 직관

테두리를 고정한 얇은 막에 누르는 힘 $f$를 준다고 합시다. 막은 늘어나는 데 드는 에너지와 힘이 해 주는 일을 견주어 둘의 차가 가장 작은 모양으로 멈춥니다. 그 차가 $E(\Omega)$이고, 힘이 해 준 일이 컴플라이언스입니다. 이제 테두리를 조금 옮깁니다. 막은 새 테두리에 맞추어 다시 자리를 잡으므로 변한 값을 구하려면 막이 어떻게 달라졌는지도 알아야 할 것 같습니다.

(2)에는 막의 변화가 나오지 않습니다. 최솟값의 자리에서는 막을 조금 바꾸어도 에너지가 일차로는 변하지 않기 때문입니다. 그래서 막의 점들을 테두리와 함께 그대로 끌고 간 것처럼 셈해도 일차항은 맞습니다. 점들을 끌고 갈 때 바뀌는 것은 두 가지입니다. 기울기와 넓이가 달라져 $\frac12A'(0)$의 항이 생기고, 점이 힘이 다른 자리로 옮겨 가며 넓이도 달라져 $\operatorname{div}(fV)$의 항이 생깁니다.

## 증명

:::idea
움직인 영역의 에너지를 처음의 영역으로 당기면 매개변수를 갖는 이차 범함수의 값이 된다. 형식이 대칭이므로 상태 자신이 수반 상태이고, 에너지를 매개변수로 미분하는 공식에 형식과 하중의 도함수를 넣는다.
:::

:::hint
$E(T_t(\Omega))$를 $a_t$, $\ell_t$와 당긴 해 $\hat{u}_t$로 쓰십시오.
:::

:::hint
(4)의 (ii)에서는 $\lVert \mathsf{D}u \rVert^2$과 $\langle J_\Omega f, u \rangle$를 모두 $E(\Omega)$로 바꾸십시오.
:::

:::proof
$a_t$, $\ell_t$, $\hat{u}_t$는 고정한 영역으로 당긴 푸아송 문제의 것이고, $a'$, $\ell'$은 [[material-derivative|물질 미분]]의 것이다. $\mathbf{H}^1_0(\Omega)$에는 내적 $\langle \mathsf{D}v, \mathsf{D}w \rangle$를 준다.

**1의 증명.** [[dirichlet-principle-with-existence|최솟값이 있는 디리클레 원리]]의 (1)을 단위행렬과 $c_0 = 0$, $F = 0$, $g = 0$에 쓰면 $E(\Omega)$가 최솟값이고 그 값이 $-\frac12\lVert \mathsf{D}u \rVert^2$이라는 것이 나온다. 디리클레 문제의 약한 해의 (1)에서 시험하는 원소를 $u$로 두면 $\lVert \mathsf{D}u \rVert^2 = \langle u, J_\Omega f \rangle = C(\Omega)$이다.

**2의 증명.** $|t|\,M_V < 1$이면 영역의 섭동의 (2)에 의해 $T_t(\Omega) \in \mathcal{A}$이다. 고정한 영역으로 당긴 푸아송 문제의 (3)의 (i)에 의해
$$
\begin{aligned}
&E(T_t(\Omega)) \\
&\quad = \tfrac12a_t(\hat{u}_t, \hat{u}_t) - \ell_t(\hat{u}_t)
\end{aligned}
$$
이고, 같은 항목의 (2)에 의해 $\hat{u}_t$는 모든 $w$에서 $a_t(\hat{u}_t, w) = \ell_t(w)$인 하나뿐인 원소이다. 물질 미분의 (1)에 의해 $(a_t)$와 $(\ell_t)$는 $0$에서 고르게 미분가능하고 도함수는 $a'$, $\ell'$이다. $a_0$은 내적이므로 대칭이고 강압적이다. 따라서 [[adjoint-state|수반 상태]]의 (5)에 의해 $E(T_t(\Omega))$는 $t$의 함수로서 $0$에서 미분가능하고 그 미분계수는 $\frac12a'(u, u) - \ell'(u)$이다. 이것이 진술의 식이다.

$A'(0)$과 $\operatorname{div}(fV)$는 $V$에 대하여 선형이므로 이 값도 그렇다. 마지막 주장은 영역의 섭동의 (4)이다.

**3의 증명.** (1)에 의해 $\mathcal{A}$에서 $C = -2E$이다.

**4의 증명.** (i) $\Omega$는 열린집합이므로 $\Omega$의 모든 점에서 $[DV(x)] = 0$이다. 그래서 $A'(0) = 0$이고 $\operatorname{div}(fV) = \langle \operatorname{grad} f, b \rangle$이다. $f$가 상수함수이면 $\operatorname{grad} f = 0$이다.

(ii) $\Omega$에서 $[DV(x)] = I_n$이므로 $A'(0) = (n - 2)I_n$이고, $f$가 상수함수이므로 $\operatorname{div}(fV) = nf$이다. (1)에 의해 $\lVert \mathsf{D}u \rVert^2 = \langle J_\Omega f, u \rangle = -2E(\Omega)$이므로
$$
\begin{aligned}
&\mathrm{d}E(\Omega)[V] \\
&\quad = \frac{n - 2}{2}\lVert \mathsf{D}u \rVert^2 - n\langle J_\Omega f, u \rangle \\
&\quad = -(n - 2)E(\Omega) + 2nE(\Omega) \\
&\quad = (n + 2)E(\Omega)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[구간의 길이를 바꿀 때]
$n = 1$, $f = 1$이고 $\Omega$는 $0 < x_1 < L$인 점의 집합이라 합시다($L > 0$). $u$는 $\frac12x_1(L - x_1)$이 주는 원소이고, $u$의 적분이 $\frac{1}{12}L^3$이므로 (1)에 의해 $E(\Omega) = -\frac{1}{24}L^3$입니다. $L$로 미분하면 $-\frac18L^2$입니다.

(2)로도 셈해 봅시다. $\Omega$에서 $V(x) = L^{-1}x$인 변형장을 쓰면 $T_t(\Omega)$의 길이는 $L + t$입니다. $\operatorname{div} V = L^{-1}$이고 $A'(0) = L^{-1} - 2L^{-1} = -L^{-1}$입니다. $\lVert \mathsf{D}u \rVert^2 = \frac{1}{12}L^3$이므로 모양 미분은 $-\frac12 \cdot \frac{1}{12}L^2 - \frac{1}{12}L^2 = -\frac18L^2$입니다.
:::

:::counterexample[기울기의 항을 빼면 틀린 값이 된다]
앞의 예에서 계수행렬의 몫을 잊고 하중의 항만 남기면 $-\frac{1}{12}L^2$이 됩니다. 실제 값 $-\frac18L^2$의 $\frac23$입니다. 구간이 길어지면 넓이의 몫만 커지는 것이 아니라 같은 높이의 그래프가 더 완만해지기도 하는데, 그 둘째 몫을 빠뜨린 것입니다.
:::

:::remark[힘이 영역과 함께 움직이는 경우]
이 항목의 $f$는 공간의 자리에 붙어 있습니다. 힘이 막의 점에 붙어 함께 움직인다면, 곧 $T_t(\Omega)$에서의 하중이 $x$에서 $f(T_t^{-1}(x))$의 값을 갖는 함수라면 다른 범함수가 됩니다. 이때 하중을 당긴 것은 $f\,\delta(t)$이므로 (2)의 $\operatorname{div}(fV)$ 자리에 $f\operatorname{div} V$가 들어갑니다. 평행이동에서는 그 값이 늘 $0$입니다. (4)의 (i)에서 $0$이 아닐 수 있었던 것은 영역만 움직이고 힘은 제자리에 남았기 때문입니다.
:::

## 확인 질문

:::check[Ω 가 서로소인 두 열린집합의 합집합이고 V 가 그중 하나에서 영벡터이면, 모양 미분의 식에서 그 부분은 얼마를 보태는가?]
$0$을 보탭니다. $V$가 영벡터인 열린집합에서는 $[DV(x)] = 0$이므로 $A'(0) = 0$이고 $\operatorname{div}(fV) = 0$입니다. (2)의 두 내적에서 그 부분은 사라집니다. $\Omega$가 연결이라는 가정은 어디에도 쓰지 않았습니다.
:::

:::check[공간의 유계 열린집합을 f 가 상수함수일 때 s 배로 늘리면 에너지는 몇 배가 되는가? (4)와 맞는가?]
$s^5$배입니다. $\Omega$의 해를 주는 원소 $u$에서 $x$ 자리에 $s^{-1}x$를 넣고 $s^2$을 곱한 것이 늘린 영역의 해이고, 그것을 적분하면 부피에서 $s^3$이 더 나옵니다. $s = 1 + t$로 두고 $0$에서 미분하면 $5E(\Omega)$이고, $n = 3$일 때 (4)의 (ii)의 $(n + 2)E(\Omega)$와 같습니다.
:::
