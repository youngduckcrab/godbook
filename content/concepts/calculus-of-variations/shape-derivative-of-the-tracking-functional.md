---
title: 목표 추적 범함수의 모양 미분
title_en: Shape Derivative of a Tracking Functional
aliases: [추적 범함수의 모양 미분, 목표와의 차의 모양 미분, tracking functional, tracking-type cost, shape derivative of the tracking functional]
kind: theorem
field: calculus-of-variations
msc: ["49Q10", "35J25", "49K20"]
level: undergrad
summary: 푸아송 방정식의 해가 정해 둔 목표 함수와 얼마나 다른지를 제곱의 적분으로 재는 모양 범함수의 모양 미분을, 해와 수반 상태 하나로 쓴다. 원판, 두 동심원 사이, 직사각형에서 해와 수반 상태가 경계까지 매끄러우면 그 값은 경계 적분이 된다.
requires: [integral-on-an-open-set, domain-perturbation, weak-solution-of-the-dirichlet-problem, derivatives-of-the-perturbation-coefficients, pulled-back-poisson-problem, vector-fields-and-forms, hadamard-formula, material-derivative, multiplication-operators-on-l2-of-an-open-set, adjoint-state, poincare-friedrichs-inequality, derivative-of-a-domain-integral, square-integrable-functions-on-an-open-set, classical-and-weak-solutions, weak-derivatives-of-classical-functions, l2-space-of-an-open-set, symmetry-of-mixed-partial-derivatives]
proof: full
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "§3.2 Examples of tensor representations, Non-homogeneous Dirichlet problem, 식 (3.17)–(3.20)과 마지막 경계 적분 공식 (pp.11–12); Elliptic problem: first order tensor representation, 식 (3.21)–(3.27) (pp.12–13)"
    checked: original
    note: "출처의 (3.17)은 ½ 이 없는 제곱의 적분이고 경계값 g 를 허용한다. 이 항목은 g = 0 인 경우이고 ½ 을 붙인다. 출처의 수반 상태는 그 경계 공식에서 읽으면 이 항목의 q 의 −2배이므로, 출처의 경계 공식을 2로 나누고 그렇게 바꾸면 (3)의 식이 된다. 출처의 식 (3.20)의 마지막 항은 제곱을 직접 미분한 것과 견주면 인수 2 가 없다. 같은 범함수를 영차항이 있는 방정식에서 다루는 pp.12–13 에서는 수반 방정식 (3.24)와 텐서 (3.26)에 인수 2 가 있고, (2)의 u_d 의 그래디언트가 든 항은 (3.26)의 첫 항을 2로 나눈 것과 같다. 출처는 평균한 수반 방정식을 쓰고, 이 항목은 이차 범함수의 도함수를 수반 상태로 쓰는 정리를 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $f, u_{\mathrm{d}} : \mathbb{R}^n \to \mathbb{R}$는 연속미분가능한 함수이다. $\mathcal{A}$는 $\mathbb{R}^n$의 유계 열린집합 전체의 집합이고, $\Omega \in \mathcal{A}$마다 $u_\Omega \in \mathbf{H}^1_0(\Omega)$는 $-\operatorname{lap} u = J_\Omega f$의 디리클레 문제의 [[weak-solution-of-the-dirichlet-problem|약한 해]]이다. 변형장과 모양 미분은 [[domain-perturbation|영역의 섭동]], $A'(0) = \operatorname{div} V\,I_n - [DV] - [DV]^T$는 [[derivatives-of-the-perturbation-coefficients|섭동의 행렬식과 계수행렬]]의 것이고, $J_\Omega$, $\mathsf{M}_{A'(0)}$, $\mathsf{D}$의 뜻은 [[pulled-back-poisson-problem|고정한 영역으로 당긴 푸아송 문제]]에서와 같다. $\operatorname{grad}$와 $\operatorname{div}$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이다.
$$
J(\Omega) = \tfrac12\lVert u_\Omega - J_\Omega u_{\mathrm{d}} \rVert^2
$$
으로 정한 모양 범함수 $J : \mathcal{A} \to \mathbb{R}$를 $u_{\mathrm{d}}$를 목표로 하는 **목표 추적 범함수**(tracking functional)라 한다. $f$와 $u_{\mathrm{d}}$는 영역과 함께 움직이지 않는다. 아래에서 $\Omega \in \mathcal{A}$, $u = u_\Omega$이고 $e = u - J_\Omega u_{\mathrm{d}} \in \mathbf{L}^2(\Omega)$이다.

1. (수반 상태) 모든 $w \in \mathbf{H}^1_0(\Omega)$에서
   $$
   \langle \mathsf{D}w, \mathsf{D}q \rangle = \langle w, e \rangle
   $$
   인 $q \in \mathbf{H}^1_0(\Omega)$가 정확히 하나 있다. $q$는 $-\operatorname{lap} q = e$의 디리클레 문제의 약한 해이다.
2. (모양 미분) 모든 변형장 $V$에서 $\mathrm{d}J(\Omega)[V]$가 있고
   $$
   \begin{aligned}
   &\mathrm{d}J(\Omega)[V] \\
   &\ = \tfrac12\langle \mathsf{M}_{\operatorname{div} V}\,e, e \rangle \\
   &\quad - \langle J_\Omega\langle \operatorname{grad} u_{\mathrm{d}}, V \rangle, e \rangle \\
   &\quad + \langle J_\Omega \operatorname{div}(fV), q \rangle \\
   &\quad - \langle \mathsf{M}_{A'(0)}\mathsf{D}u, \mathsf{D}q \rangle
   \end{aligned}
   $$
   이다. 이 값은 $V$에 대하여 선형이고, $\partial\Omega$의 모든 점에서 $V$가 영벡터이면 $0$이다.
3. (경계의 꼴) $n = 2$이고 $\Omega$는 [[hadamard-formula|아다마르 공식]]의 세 영역, 곧 원판, 두 원 사이, 직사각형 가운데 하나라 하자. $\overline{\Omega}$를 포함하는 어떤 열린집합에서 두 번 연속미분가능한 함수 $u$와 $q$가 $\partial\Omega$에서 $0$이고 $\Omega$에서 $-\operatorname{lap} u = f$, $-\operatorname{lap} q = u - u_{\mathrm{d}}$를 만족한다고 하자. 그러면 $J_\Omega u$가 $u_\Omega$이고 $J_\Omega q$가 (1)의 수반 상태이며, 그 항목의 $\nu$, $\partial_\nu$와 경계 적분으로
   $$
   \begin{aligned}
   &\mathrm{d}J(\Omega)[V] \\
   &\ = \int_{\partial\Omega} \bigl( \tfrac12u_{\mathrm{d}}^2 + \partial_\nu u\,\partial_\nu q \bigr) \langle V, \nu \rangle
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number and let $f, u_{\mathrm{d}} : \mathbb{R}^n \to \mathbb{R}$ be continuously differentiable. Let $\mathcal{A}$ be the set of all bounded open subsets of $\mathbb{R}^n$ and, for $\Omega \in \mathcal{A}$, let $u_\Omega \in \mathbf{H}^1_0(\Omega)$ be the weak solution of the Dirichlet problem for $-\operatorname{lap} u = J_\Omega f$. Deformation fields and shape derivatives are those of the entry on perturbations of a domain, $A'(0) = \operatorname{div} V\,I_n - [DV] - [DV]^T$, and $J_\Omega$, $\mathsf{M}_{A'(0)}$, $\mathsf{D}$ are used as in the entry on the pulled-back Poisson problem. The shape functional $J : \mathcal{A} \to \mathbb{R}$,
$$
J(\Omega) = \tfrac12\lVert u_\Omega - J_\Omega u_{\mathrm{d}} \rVert^2 ,
$$
is called the **tracking functional** with target $u_{\mathrm{d}}$. The functions $f$ and $u_{\mathrm{d}}$ do not move with the domain. Below $\Omega \in \mathcal{A}$, $u = u_\Omega$ and $e = u - J_\Omega u_{\mathrm{d}} \in \mathbf{L}^2(\Omega)$.

1. (Adjoint state) There is exactly one $q \in \mathbf{H}^1_0(\Omega)$ such that
   $$
   \langle \mathsf{D}w, \mathsf{D}q \rangle = \langle w, e \rangle
   $$
   for every $w \in \mathbf{H}^1_0(\Omega)$. It is the weak solution of the Dirichlet problem for $-\operatorname{lap} q = e$.
2. (Shape derivative) For every deformation field $V$ the shape derivative $\mathrm{d}J(\Omega)[V]$ exists and
   $$
   \begin{aligned}
   &\mathrm{d}J(\Omega)[V] \\
   &\ = \tfrac12\langle \mathsf{M}_{\operatorname{div} V}\,e, e \rangle \\
   &\quad - \langle J_\Omega\langle \operatorname{grad} u_{\mathrm{d}}, V \rangle, e \rangle \\
   &\quad + \langle J_\Omega \operatorname{div}(fV), q \rangle \\
   &\quad - \langle \mathsf{M}_{A'(0)}\mathsf{D}u, \mathsf{D}q \rangle .
   \end{aligned}
   $$
   This value is linear in $V$, and it is $0$ if $V$ is the zero vector at every point of $\partial\Omega$.
3. (Boundary form) Let $n = 2$ and let $\Omega$ be one of the three domains of the entry on Hadamard's formula: a disc, an annulus or a rectangle. Suppose that $u$ and $q$ are twice continuously differentiable on some open set containing $\overline{\Omega}$, vanish on $\partial\Omega$ and satisfy $-\operatorname{lap} u = f$ and $-\operatorname{lap} q = u - u_{\mathrm{d}}$ in $\Omega$. Then $J_\Omega u$ is $u_\Omega$, $J_\Omega q$ is the adjoint state of (1), and with $\nu$, $\partial_\nu$ and the boundary integral of that entry
   $$
   \begin{aligned}
   &\mathrm{d}J(\Omega)[V] \\
   &\ = \int_{\partial\Omega} \bigl( \tfrac12u_{\mathrm{d}}^2 + \partial_\nu u\,\partial_\nu q \bigr) \langle V, \nu \rangle .
   \end{aligned}
   $$
:::

## 직관

과녁이 그려진 판 위에 막을 치고, 막의 높이 $u$가 과녁의 높이 $u_{\mathrm{d}}$에 가까워지도록 테두리를 조절한다고 합시다. 얼마나 빗나갔는지를 재는 수가 $J$입니다. 테두리를 조금 옮기면 $J$는 두 갈래로 바뀝니다. 빗나간 정도를 재는 자리 자체가 늘거나 줄고, 막의 높이도 안쪽까지 모두 달라집니다.

둘째 갈래를 그대로 셈하려면 옮기는 방향마다 막이 어떻게 달라지는지를 새로 풀어야 합니다. 수반 상태 $q$는 그 일을 한 번에 줄입니다. $q$는 빗나간 정도 $e$를 하중으로 놓고 같은 방정식을 푼 것이고, 한 자리에서 하중이 조금 바뀔 때 $J$가 얼마나 바뀌는지를 그 자리에 적어 둔 표와 같습니다. 그래서 방향이 백 개여도 방정식은 $u$와 $q$의 두 개만 풉니다.

에너지의 모양 미분에는 이런 두 번째 방정식이 없었습니다. 에너지에서는 해 자신이 수반 상태의 구실을 하기 때문입니다.

## 증명

:::idea
움직인 영역에서의 값을 처음의 영역으로 당기면, 매개변수에 따라 바뀌는 이차 범함수를 당긴 해에서 읽은 값이 된다. 이차 범함수의 값을 수반 상태로 미분하는 정리를 쓰고, 경계의 꼴은 피적분함수를 발산으로 써서 얻는다.
:::

:::hint
당긴 범함수를 $\frac12b_t(v, v) + m_t(v) + d_t$로 펼치고 세 모임의 도함수를 따로 구하십시오. $m_t$와 $d_t$에는 함수 $u_{\mathrm{d}}$와 $u_{\mathrm{d}}^2$에 대한 점마다의 어림을 쓰십시오.
:::

:::hint
경계의 꼴에서는 $\langle V, \operatorname{grad} u \rangle\operatorname{grad} q$와 $\langle V, \operatorname{grad} q \rangle\operatorname{grad} u$의 발산을 먼저 셈하십시오.
:::

:::proof
$a_t$, $\ell_t$, $\hat{u}_t$는 고정한 영역으로 당긴 푸아송 문제의 것이고, $a'$, $\ell'$은 [[material-derivative|물질 미분]]의 것이다. $H = \mathbf{H}^1_0(\Omega)$에는 내적 $\langle \mathsf{D}v, \mathsf{D}w \rangle$를 준다. "곱 ($k$)"는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 번호이다.

**1의 증명.** 디리클레 문제의 약한 해의 (1)과 (2)를 하중 $e$에 쓴 것이다. $a_0(w, q) = \langle \mathsf{D}w, \mathsf{D}q \rangle$이므로 $q$는 $a_0$과, $w$에서의 값이 $\langle e, w \rangle$인 범함수의 [[adjoint-state|수반 상태]]이다.

**2의 증명.** $\delta(t)$는 섭동의 행렬식이다. $|t|\,M_V < 1$일 때 $v, w \in H$에 대하여
$$
\begin{aligned}
b_t(v, w) &= \langle \mathsf{M}_{\delta(t)}v, w \rangle, \\
m_t(w) &= -\langle J_\Omega\bigl((u_{\mathrm{d}} \circ T_t)\,\delta(t)\bigr), w \rangle, \\
d_t &= \tfrac12\int_\Omega (u_{\mathrm{d}} \circ T_t)^2\,\delta(t)
\end{aligned}
$$
로 두자. 고정한 영역으로 당긴 푸아송 문제의 (3)의 (ii)를 $g = u_{\mathrm{d}}$에 쓰고 내적을 펼치면 $J_t(v) = \frac12b_t(v, v) + m_t(v) + d_t$에 대하여
$$
J(T_t(\Omega)) = J_t(\hat{u}_t)
$$
이다. $\Omega$가 조르당 가측이 아닐 수도 있으므로 $\int_\Omega$는 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. 피적분함수가 연속이고 유계이며 $\Omega$가 유계이므로 정해진다.

세 모임의 도함수를 구한다. $\lVert w \rVert \le \frac{d}{\pi}\lVert \mathsf{D}w \rVert$이다([[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1), $d$는 그곳의 너비). 섭동의 행렬식과 계수행렬의 (3)에 의해 $|t| \le t_0$이면 $|\delta(t) - 1 - t\operatorname{div} V| \le Ct^2$이므로, 곱 (1)에 의해 $(b_t)$는 $0$에서 고르게 미분가능하고 도함수는 $b'(v, w) = \langle \mathsf{M}_{\operatorname{div} V}v, w \rangle$이다. [[derivative-of-a-domain-integral|영역 적분의 미분]]의 (1)을 콤팩트 집합 $\overline{\Omega}$와 함수 $u_{\mathrm{d}}$에 쓰면, 물질 미분의 (1)에서 $\ell_t$를 다룬 것과 글자만 다른 셈으로 $(m_t)$가 고르게 미분가능하고 도함수가 $m'(w) = -\langle J_\Omega\operatorname{div}(u_{\mathrm{d}}V), w \rangle$임을 얻는다. 같은 정리를 연속미분가능한 함수 $u_{\mathrm{d}}^2$에 쓰면, 양수 $\varepsilon$마다 $0$에 가까운 모든 $t$에서
$$
\begin{aligned}
&\Bigl| d_t - d_0 - \tfrac{t}{2}\int_\Omega \operatorname{div}(u_{\mathrm{d}}^2V) \Bigr| \\
&\quad \le \tfrac12\varepsilon|t|\operatorname{vol}(Q)
\end{aligned}
$$
이다. $Q$는 $\Omega$를 포함하는 닫힌 상자이고, [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (1)과 (4)의 (i)을 피적분함수와 상수함수 $1$에 썼다. 그래서 $d_t$는 $0$에서 미분가능하고 미분계수는 $d' = \frac12\int_\Omega \operatorname{div}(u_{\mathrm{d}}^2V)$이다.

$b_0(v, w) = \langle v, w \rangle$는 대칭이다. 수반 상태의 (4)에 의해 그 항목의 (3)을 쓸 수 있고, 그곳의 $J'$은
$$
\begin{aligned}
J'(h) &= b_0(u, h) + m_0(h) \\
&= \langle e, h \rangle
\end{aligned}
$$
이다. (1)에 의해 그 수반 상태는 $q$이다. 따라서 $\mathrm{d}J(\Omega)[V]$가 있고 그 값은
$$
\dot{J} + \ell'(q) - a'(u, q)
$$
이다. 여기서 $\dot{J} = \frac12b'(u, u) + m'(u) + d'$이다. $\operatorname{div}(u_{\mathrm{d}}V) = u_{\mathrm{d}}\operatorname{div} V + \langle \operatorname{grad} u_{\mathrm{d}}, V \rangle$이고 $\frac12\operatorname{div}(u_{\mathrm{d}}^2V) = \frac12u_{\mathrm{d}}^2\operatorname{div} V + u_{\mathrm{d}}\langle \operatorname{grad} u_{\mathrm{d}}, V \rangle$이므로(벡터장과 형식의 (7)) $\operatorname{div} V$가 든 항끼리, $\operatorname{grad} u_{\mathrm{d}}$가 든 항끼리 모으면
$$
\begin{aligned}
\dot{J} = {}&\tfrac12\langle \mathsf{M}_{\operatorname{div} V}\,e, e \rangle \\
&- \langle J_\Omega\langle \operatorname{grad} u_{\mathrm{d}}, V \rangle, e \rangle
\end{aligned}
$$
이다. 이것으로 식이 나온다. $q$는 $V$에 따르지 않고 네 항은 각각 $V$에 대하여 선형이다. 마지막 주장은 영역의 섭동의 (4)이다.

**3의 증명.** [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega u$와 $J_\Omega q$는 하중이 각각 $J_\Omega f$와 $J_\Omega(u - u_{\mathrm{d}})$인 디리클레 문제의 약한 해이다. 그래서 $J_\Omega u = u_\Omega$이고 $J_\Omega q$는 (1)의 수반 상태이다. 아다마르 공식의 (4)의 증명에서와 같이 (2)의 네 내적은 $\Omega$ 위의 적분이고([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i), [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (1), 열린집합에서 제곱적분가능한 함수의 (4)의 (iv)), 피적분함수의 합은
$$
\begin{aligned}
\Phi = {}&\tfrac12(u - u_{\mathrm{d}})^2\operatorname{div} V \\
&- (u - u_{\mathrm{d}})\langle \operatorname{grad} u_{\mathrm{d}}, V \rangle \\
&+ \operatorname{div}(fV)\,q \\
&- \langle A'(0)\operatorname{grad} u, \operatorname{grad} q \rangle
\end{aligned}
$$
이다. $g = \operatorname{grad} u$, $k = \operatorname{grad} q$로 쓰고
$$
\begin{aligned}
W = {}&\tfrac12(u - u_{\mathrm{d}})^2V - \langle g, k \rangle V \\
&+ \langle V, g \rangle k + \langle V, k \rangle g \\
&+ fq\,V
\end{aligned}
$$
로 두자. $W$는 $\overline{\Omega}$를 포함하는 열린집합에서 연속미분가능하다. $\Omega$에서 $\operatorname{div} W = \Phi$임을 보인다.

$K$와 $L$을 $(i, j)$ 성분이 각각 $\partial_i\partial_ju$, $\partial_i\partial_jq$인 행렬값 함수라 하면 이들의 값은 대칭행렬이다([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)). 곱의 규칙에 의해 $\operatorname{grad}\langle g, k \rangle = Kk + Lg$이고 $\operatorname{grad}\langle V, g \rangle = [DV]^Tg + KV$, $\operatorname{grad}\langle V, k \rangle = [DV]^Tk + LV$이다. $\operatorname{lap} q = -(u - u_{\mathrm{d}})$, $\operatorname{lap} u = -f$를 넣으면 벡터장과 형식의 (7)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{div}\bigl(\tfrac12(u - u_{\mathrm{d}})^2V\bigr) \\
&\ = \tfrac12(u - u_{\mathrm{d}})^2\operatorname{div} V \\
&\quad + (u - u_{\mathrm{d}})\langle g - \operatorname{grad} u_{\mathrm{d}}, V \rangle, \\
&\operatorname{div}(\langle g, k \rangle V) \\
&\ = \langle g, k \rangle\operatorname{div} V \\
&\quad + \langle Kk, V \rangle + \langle Lg, V \rangle, \\
&\operatorname{div}(\langle V, g \rangle k) \\
&\ = -(u - u_{\mathrm{d}})\langle V, g \rangle \\
&\quad + \langle [DV]^Tg, k \rangle + \langle KV, k \rangle, \\
&\operatorname{div}(\langle V, k \rangle g) \\
&\ = -f\langle V, k \rangle \\
&\quad + \langle [DV]^Tk, g \rangle + \langle LV, g \rangle, \\
&\operatorname{div}(q\,fV) \\
&\ = q\operatorname{div}(fV) + f\langle k, V \rangle
\end{aligned}
$$
이다. 첫 식에서 둘째 식을 빼고 나머지를 더한다. $K$, $L$이 대칭이므로 이계 편도함수가 든 항이 지워지고, $(u - u_{\mathrm{d}})\langle g, V \rangle$의 항과 $f\langle V, k \rangle$의 항도 지워진다. $\langle [DV]^Tk, g \rangle = \langle [DV]g, k \rangle$이므로 남는 것은
$$
\begin{aligned}
&\tfrac12(u - u_{\mathrm{d}})^2\operatorname{div} V \\
&\quad - (u - u_{\mathrm{d}})\langle \operatorname{grad} u_{\mathrm{d}}, V \rangle \\
&\quad + q\operatorname{div}(fV) - \langle g, k \rangle\operatorname{div} V \\
&\quad + \langle ([DV] + [DV]^T)g, k \rangle
\end{aligned}
$$
이고 이것은 $\Phi$이다.

아다마르 공식의 (1)에 의해 $\mathrm{d}J(\Omega)[V] = \int_{\partial\Omega} \langle W, \nu \rangle$이다. $\partial\Omega$에서 $u = q = 0$이고 아다마르 공식의 (2)에 의해 $g = (\partial_\nu u)\nu$, $k = (\partial_\nu q)\nu$이므로
$$
\begin{aligned}
\langle W, \nu \rangle = {}&\tfrac12u_{\mathrm{d}}^2\langle V, \nu \rangle \\
&+ (-1 + 1 + 1) \\
&\quad \cdot \partial_\nu u\,\partial_\nu q\,\langle V, \nu \rangle
\end{aligned}
$$
이다. 이것이 진술의 식이다.
:::

## 예시와 반례

:::example[목표가 0 일 때의 원판]
$n = 2$, $\Omega = B(0, R)$, $f = 1$, $u_{\mathrm{d}} = 0$이라 하고 $\rho = \lVert x \rVert$로 씁시다. $u = \frac14(R^2 - \rho^2)$이고
$$
q = \tfrac{1}{64}(3R^4 - 4R^2\rho^2 + \rho^4)
$$
입니다. 평면에서 $\operatorname{lap}\rho^2 = 4$, $\operatorname{lap}\rho^4 = 16\rho^2$이므로 $-\operatorname{lap} q = u$이고, $\rho = R$에서 $q = 0$입니다.

반지름을 늘리는 방향, 곧 경계에서 $\langle V, \nu \rangle = 1$인 방향을 봅시다. 경계에서 $\partial_\nu u = -\frac12R$, $\partial_\nu q = -\frac{1}{16}R^3$이므로 (3)의 값은 $\frac{1}{32}R^4 \cdot 2\pi R = \frac{1}{16}\pi R^5$입니다. 바로 셈해도 $J(\Omega) = \frac12 \cdot 2\pi\int_0^R \frac{1}{16}(R^2 - \rho^2)^2\rho\,d\rho = \frac{1}{96}\pi R^6$이고 $R$로 미분하면 같은 값입니다.
:::

:::counterexample[수반 상태 자리에 해를 넣은 경우]
앞의 예에서 에너지를 흉내 내어 수반 상태 자리에 $u$를 넣으면 경계의 적분은 $\frac14R^2 \cdot 2\pi R = \frac12\pi R^3$입니다. $R = 1$일 때 실제 값 $\frac{1}{16}\pi$의 여덟 배입니다. 범함수가 바뀌면 수반 방정식의 하중이 바뀌므로 $q$를 다시 풀어야 합니다.
:::

## 확인 질문

:::check[하중 f 가 0 이면 (2)는 무엇이 되는가?]
$u_{\mathrm{d}}^2$의 적분을 미분하는 식이 됩니다. $u = 0$이므로 $J(\Omega)$는 $\frac12u_{\mathrm{d}}^2$의 적분이고 $e = -J_\Omega u_{\mathrm{d}}$입니다. (2)의 뒤의 두 항은 $0$이고 앞의 두 항의 합은 $\frac12\operatorname{div}(u_{\mathrm{d}}^2V)$의 적분입니다. 수반 상태는 $0$이 아닐 수 있지만 값에 들어오지 않습니다.
:::

:::check[어떤 Ω 에서 해가 목표와 꼭 같으면 모양 미분은 얼마인가?]
모든 방향에서 $0$입니다. $u_\Omega = J_\Omega u_{\mathrm{d}}$이면 $e = 0$이고 (1)에 의해 $q = 0$이므로 (2)의 네 항이 모두 $0$입니다. $J$는 음수가 되지 않으므로 이 $\Omega$에서 가장 작은 값 $0$을 갖고, 미분계수가 $0$이라는 것과 맞습니다.
:::
