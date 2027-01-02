---
title: 푸아송 방정식의 유한요소 오차
title_en: Finite Element Error for the Poisson Equation
aliases: [유한요소법의 수렴, 오뱅–니체 방법, 쌍대 논법, convergence of the finite element method, Aubin–Nitsche trick, duality argument]
kind: theorem
field: partial-differential-equations
msc: ["65N30", "65N15", "35J25"]
level: grad
summary: "정사각형에서 오른쪽이 제곱적분가능하기만 하면 약한 해의 둘째 약한 도함수가 모두 있고, 일차 유한요소의 오차는 기울기에서 간격에, 값에서 간격의 제곱에 비례하는 양으로 눌린다. 일반 다각형에서는 삼각형의 각만 지켜 주면 오차가 0 으로 간다."
requires: [linear-finite-elements-on-triangles, interpolation-error-on-triangles, weak-solution-of-the-dirichlet-problem, galerkin-method-and-cea-lemma, poincare-friedrichs-inequality, sobolev-space-h1, sobolev-space-h1-zero, higher-sobolev-spaces-and-continuity, weak-derivative, classical-and-weak-solutions, dirichlet-eigenvalues-of-a-bounded-open-set, orthonormal-basis-of-a-hilbert-space, orthonormal-family, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, square-integrable-functions-on-an-open-set, trigonometric-addition-formulas, uniform-limit-of-continuous-maps, cauchy-schwarz-inequality, p-series, complete-metric-space, vector-fields-and-forms]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "6 Error estimates for the finite element approximation, Theorem 6.1 (p.46), Theorem 6.2 (p.47); 3 Galerkin approach for elliptic problems, Lemma 3.4 와 증명 (pp.27–28); 2 Variational theory of elliptic PDEs, Theorem 2.10 (p.23); 1 Overview of the finite element method, 1.2–1.3 (pp.5–8)"
    checked: original
    note: "출처는 해가 높은 차수의 소볼레프 공간에 든다고 가정하고 세아의 보조정리와 보간 오차로 H¹ 노름의 어림을 얻으며, 수반 문제의 해로 더 약한 노름의 오차를 어림하는 일반의 보조정리에서 L² 노름의 어림을 얻는다. 이 항목은 정사각형에서 해가 H² 에 든다는 것을 사인 급수로 먼저 증명하고, 상수를 적는다. 출처의 Theorem 2.10 은 볼록 다각형에서 해가 H² 에 든다는 것을 다른 책을 가리키며 진술한다. 출처의 1장은 구간에서 같은 두 단계, 곧 가장 좋은 근사로 얻는 기울기의 오차와 쌍대 문제로 얻는 값의 오차를 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\mathbf{H}^2(\Omega)$는 [[higher-sobolev-spaces-and-continuity|더 높은 차수의 소볼레프 공간과 연속성]], $\mathsf{D}u$는 [[weak-derivative|약한 도함수]]의 것이다. $\lVert \mathsf{D}u \rVert^2 = \lVert \mathsf{D}_1u \rVert^2 + \lVert \mathsf{D}_2u \rVert^2$이다. 삼각형 분할 $\mathcal{T}$와 공간 $V_{\mathcal{T}}$는 [[linear-finite-elements-on-triangles|삼각형의 일차 유한요소]]의 것이다.

(1)–(4)에서 $Q = (0, 1)^2$이고 $f \in \mathbf{L}^2(Q)$이며 $u \in \mathbf{H}^1_0(Q)$는 $-\operatorname{lap} u = f$의 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]이다. $N$은 자연수, $h = 1/N$이고 $u_h$는 간격 $h$의 격자 삼각형 분할에서 얻은 유한요소의 답이다($N = 1$이면 $u_h = 0$이다). $C = \bigl(\frac{1}{\pi^2} + \frac{1}{6}\bigr)^{1/2} \approx 0.5177$이다.

1. (해의 매끄러움) $u \in \mathbf{H}^2(Q)$이고
   $$
   \sum_{i,j=1}^{2}\lVert \mathsf{D}_i\mathsf{D}_ju \rVert^2 = \lVert f \rVert^2
   $$
   이다.
2. (기울기의 오차)
   $$
   \lVert \mathsf{D}(u - u_h) \rVert \le Ch\,\lVert f \rVert
   $$
   이다.
3. (값의 오차)
   $$
   \begin{aligned}
   \lVert u - u_h \rVert &\le Ch\,\lVert \mathsf{D}(u - u_h) \rVert \\
   &\le C^2h^2\lVert f \rVert
   \end{aligned}
   $$
   이다.
4. (에너지로 재는 오차)
   $$
   \begin{aligned}
   &\lVert \mathsf{D}(u - u_h) \rVert^2 \\
   &\quad = \lVert \mathsf{D}u \rVert^2 - \lVert \mathsf{D}u_h \rVert^2
   \end{aligned}
   $$
   이다.
5. (일반 다각형의 수렴) $\Omega$가 평면의 공집합이 아닌 유계 열린집합이고 $f \in \mathbf{L}^2(\Omega)$이며 $u$가 그 디리클레 문제의 약한 해라 하자. $(\mathcal{T}_m)$이 $\Omega$의 삼각형 분할의 열이고, $\mathcal{T}_m$의 변의 길이 가운데 가장 큰 것 $\delta_m$이 $0$으로 수렴하며, 양수 $\kappa$가 있어 모든 $m$과 $\mathcal{T}_m$의 모든 삼각형이 사인이 $\kappa$ 이상인 각을 적어도 하나 가진다고 하자. $\mathcal{T}_m$에서 얻은 유한요소의 답을 $u_m$이라 하면 $\lVert \mathsf{D}(u - u_m) \rVert$과 $\lVert u - u_m \rVert$은 $0$으로 수렴한다. 얼마나 빨리 줄어드는지는 말하지 않는다.
:::

:::english
The map $J_\Omega$, the spaces $\mathbf{H}^1_0(\Omega)$, $\mathbf{H}^2(\Omega)$ and the weak derivatives $\mathsf{D}u$ are as in their entries, with $\lVert \mathsf{D}u \rVert^2 = \lVert \mathsf{D}_1u \rVert^2 + \lVert \mathsf{D}_2u \rVert^2$. Triangulations $\mathcal{T}$ and the spaces $V_{\mathcal{T}}$ are those of the entry on linear finite elements on triangles.

In (1)–(4) let $Q = (0, 1)^2$, $f \in \mathbf{L}^2(Q)$, and let $u \in \mathbf{H}^1_0(Q)$ be the weak solution of the Dirichlet problem for $-\operatorname{lap} u = f$. Let $N$ be a natural number, $h = 1/N$, and let $u_h$ be the finite element answer on the uniform triangulation of spacing $h$ (so $u_h = 0$ if $N = 1$). Put $C = \bigl(\frac{1}{\pi^2} + \frac{1}{6}\bigr)^{1/2} \approx 0.5177$.

1. (Regularity of the solution) $u \in \mathbf{H}^2(Q)$ and
   $$
   \sum_{i,j=1}^{2}\lVert \mathsf{D}_i\mathsf{D}_ju \rVert^2 = \lVert f \rVert^2 .
   $$
2. (Error of the gradient)
   $$
   \lVert \mathsf{D}(u - u_h) \rVert \le Ch\,\lVert f \rVert .
   $$
3. (Error of the values)
   $$
   \begin{aligned}
   \lVert u - u_h \rVert &\le Ch\,\lVert \mathsf{D}(u - u_h) \rVert \\
   &\le C^2h^2\lVert f \rVert .
   \end{aligned}
   $$
4. (Error measured by energy)
   $$
   \begin{aligned}
   &\lVert \mathsf{D}(u - u_h) \rVert^2 \\
   &\quad = \lVert \mathsf{D}u \rVert^2 - \lVert \mathsf{D}u_h \rVert^2 .
   \end{aligned}
   $$
5. (Convergence on general polygons) Let $\Omega$ be a nonempty bounded open set in the plane, $f \in \mathbf{L}^2(\Omega)$, and let $u$ be the weak solution of its Dirichlet problem. Let $(\mathcal{T}_m)$ be a sequence of triangulations of $\Omega$ such that the largest side length $\delta_m$ of $\mathcal{T}_m$ tends to $0$ and, for some positive $\kappa$, every triangle of every $\mathcal{T}_m$ has at least one angle whose sine is at least $\kappa$. If $u_m$ is the finite element answer on $\mathcal{T}_m$, then $\lVert \mathsf{D}(u - u_m) \rVert$ and $\lVert u - u_m \rVert$ tend to $0$. Nothing is said about the speed.
:::

## 직관

유한요소의 답은 $V_{\mathcal{T}}$의 원소 가운데 기울기의 노름으로 $u$에 가장 가깝습니다. 그러므로 $V_{\mathcal{T}}$ 안에서 $u$에 가까운 원소를 아무거나 하나 보이면 오차가 그만큼 아래로 눌립니다. 꼭짓점에서 $u$와 값이 같은 함수, 곧 일차 보간이 그 후보입니다. 보간의 오차는 둘째 도함수로 눌리므로 남는 일은 둘째 도함수를 $f$로 누르는 것이고, 정사각형에서는 사인 급수가 그것을 등식으로 해 줍니다.

(3)에서 지수가 하나 늘어나는 것은 오차를 다시 오른쪽에 놓은 문제를 풀기 때문입니다. 값의 오차 $e$의 크기를 $-\operatorname{lap} z = e$의 해 $z$로 바꾸어 적으면 두 번의 직교성에서 $h$가 한 번씩 나옵니다.

(5)에서는 둘째 도함수를 쓸 수 없습니다. 들어간 꼭짓점이 있으면 $f$가 아무리 매끄러워도 $u$가 $\mathbf{H}^2$에 들지 않을 수 있습니다. 그래도 $u$는 시험함수로 어림되고 시험함수는 매끄러우므로 수렴은 합니다. 얼마나 빠른지는 $u$가 시험함수로 얼마나 잘 어림되는지에 달려 있어 이 방법으로는 나오지 않습니다.

## 증명

:::idea
$f$를 유한 사인 합 $f_m$으로 어림하면 해도 유한 사인 합 $u_m$이다. 이것에는 보간 오차의 정리를 그대로 쓸 수 있다. $u_m$이 $u$로 기울기에서도 수렴하고 고르게도 수렴한다는 것을 보여 부등식을 극한으로 옮긴다.
:::

:::hint
$\partial_1\partial_2$는 사인의 곱을 코사인의 곱으로 바꾼다. 코사인의 곱들도 둘씩 직교한다.
:::

:::hint
(3)에서는 $-\operatorname{lap} z = u - u_h$인 $z$를 생각하고 $\lVert u - u_h \rVert^2$을 기울기의 내적으로 적어라.
:::

:::proof
**(1).** 자연수 $m$, $k$에 대하여 $Q$에서
$$
\begin{aligned}
S_{m,k}(x, y) &= 2\sin(\pi mx)\sin(\pi ky), \\
T_{m,k}(x, y) &= 2\cos(\pi mx)\cos(\pi ky)
\end{aligned}
$$
로 둔다. [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (i)에 의해 $J_QS_{m,k}$ 전체는 $\mathbf{L}^2(Q)$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이다. 같은 (5)의 (ii)에 의해 $J_QT_{m,k}$들은 둘씩 직교하고, $\int_0^1\cos^2(\pi mt)\,dt = \frac{1}{2}$이므로 노름은 $1$이다.

$c_{m,k} = \langle f, J_QS_{m,k} \rangle$, $b_{m,k} = \frac{c_{m,k}}{\pi^2(m^2 + k^2)}$라 하고, 자연수 $r$마다
$$
\begin{aligned}
f_r &= \sum_{m=1}^{r}\sum_{k=1}^{r}c_{m,k}S_{m,k}, \\
u_r &= \sum_{m=1}^{r}\sum_{k=1}^{r}b_{m,k}S_{m,k}
\end{aligned}
$$
로 둔다. 정규직교 기저의 판정에 의해 $J_Qf_r$은 $f$로 수렴하고 $\sum c_{m,k}^2 = \lVert f \rVert^2$이다. $u_r$은 평면 전체에서 매끄럽고 $\partial Q$에서 $0$이며 $-\operatorname{lap} u_r = f_r$이므로, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_Qu_r$은 오른쪽이 $J_Qf_r$인 약한 해이다. 약한 해는 자료에 연속으로 의존하므로(디리클레 문제의 약한 해의 (3)의 (i)) $J_Qu_r$은 $\mathbf{H}^1(Q)$에서 $u$로 수렴한다.

$\partial_1\partial_1S_{m,k} = -\pi^2m^2S_{m,k}$, $\partial_2\partial_2S_{m,k} = -\pi^2k^2S_{m,k}$이고 $\partial_1\partial_2S_{m,k} = \pi^2mkT_{m,k}$이다. 정규직교인 두 집합에서 계수의 제곱을 더하면
$$
\begin{aligned}
&\sum_{i,j=1}^{2}\lVert \partial_i\partial_ju_r \rVert_Q^2 \\
&\ = \sum_{m,k \le r}\pi^4(m^4 + k^4 + 2m^2k^2)\,b_{m,k}^2 \\
&\ = \sum_{m,k \le r}c_{m,k}^2
\end{aligned}
$$
이다. 이 식을 (가)라 하자. $r < r'$일 때 $u_{r'} - u_r$에도 같은 계산이 성립하여 왼쪽은 $r < \max\{m, k\} \le r'$인 $(m, k)$에 대한 $c_{m,k}^2$의 합이다. 따라서 모든 $i$, $j$에서 $(J_Q\partial_i\partial_ju_r)_r$은 코시 수열이고 수렴한다. [[weak-derivative|약한 도함수]]의 (4)의 (ii)를 $\mathsf{D}_j(J_Qu_r) \to \mathsf{D}_ju$에 쓰면 그 극한은 $\mathsf{D}_i\mathsf{D}_ju$이다. 그러므로 $u \in \mathbf{H}^2(Q)$이고, (가)에서 $r \to \infty$로 보내면 (1)이다.

**(2).** *$u_r$은 고르게 수렴한다.* $|S_{m,k}| \le 2$이므로 $r < r'$이면 $\overline{Q}$의 모든 점에서
$$
\begin{aligned}
&|u_{r'} - u_r| \le 2\sum\frac{|c_{m,k}|}{\pi^2(m^2 + k^2)} \\
&\ \le \frac{2\lVert f \rVert}{\pi^2}\Bigl(\sum\frac{1}{(m^2 + k^2)^2}\Bigr)^{1/2}
\end{aligned}
$$
이다. 합은 $r < \max\{m, k\} \le r'$인 $(m, k)$에 걸친다. $(m^2 + k^2)^2 \ge 4m^2k^2$이고 $\sum\frac{1}{m^2}$은 수렴하므로([[p-series|p-급수]]) $\frac{1}{(m^2 + k^2)^2}$의 합은 유한하고, 위의 오른쪽은 $r$이 커지면 $0$으로 간다. 따라서 $(u_r)$은 $\overline{Q}$에서 어떤 함수 $u_\infty$로 고르게 수렴하고, $u_\infty$는 [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]에 의해 연속이며 $\partial Q$에서 $0$이다. 고른 수렴에서 $J_Qu_r$은 $J_Qu_\infty$로 수렴하므로 $J_Qu_\infty = u$이다.

*보간.* $\mathcal{T}$를 간격 $h$의 격자 삼각형 분할이라 하자. $\overline{Q}$에서 연속이고 $\partial Q$에서 $0$인 $w$에 대하여, 모든 꼭짓점에서 $w$와 값이 같고 삼각형마다 일차식인 연속함수를 $Iw$라 하면 $Iw \in W_{\mathcal{T}}$이다. 삼각형마다 [[interpolation-error-on-triangles|삼각형의 일차 보간 오차]]의 (2)를 $u_r$에 쓰고 더하면 (가)에 의해
$$
\begin{aligned}
&\lVert \mathsf{D}J_Q(u_r - Iu_r) \rVert \\
&\quad \le Ch\,\lVert J_Qf_r \rVert \le Ch\,\lVert f \rVert
\end{aligned}
$$
이다. 삼각형의 변들은 뺄 수 있는 집합이므로 삼각형마다의 적분을 더한 것이 $Q$의 노름의 제곱이다([[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)). $r \to \infty$이면 꼭짓점에서의 값이 수렴하고 $Iu_r - Iu_\infty$는 모자 함수의 유한 합이므로 $\mathsf{D}J_QIu_r$은 $\mathsf{D}J_QIu_\infty$로 수렴한다. 따라서
$$
\lVert \mathsf{D}(u - J_QIu_\infty) \rVert \le Ch\,\lVert f \rVert
$$
이다. 내적 $\langle \mathsf{D}v, \mathsf{D}w \rangle$에 [[galerkin-method-and-cea-lemma|갤러킨 방법과 세아의 보조정리]]의 (3)의 (i)을 쓰면 $u_h$는 $V_{\mathcal{T}}$에서 $u$에 가장 가까우므로 (2)를 얻는다. $N = 1$이면 $V_{\mathcal{T}} = \{0\}$이고 $u_h = 0$이며 같은 논법이 성립한다.

**(3).** $e = u - u_h \in \mathbf{H}^1_0(Q)$라 하고 $z$를 $-\operatorname{lap} z = e$의 디리클레 문제의 약한 해, $z_h$를 그 유한요소의 답이라 하자. 약한 해의 등식에 $e$를 시험원소로 넣으면 $\langle \mathsf{D}e, \mathsf{D}z \rangle = \langle e, e \rangle$이다. $z_h \in V_{\mathcal{T}}$이므로 갤러킨 직교성에 의해 $\langle \mathsf{D}e, \mathsf{D}z_h \rangle = 0$이다. (2)를 $z$에 쓰면
$$
\begin{aligned}
\lVert e \rVert^2 &= \langle \mathsf{D}e, \mathsf{D}(z - z_h) \rangle \\
&\le \lVert \mathsf{D}e \rVert \cdot Ch\,\lVert e \rVert
\end{aligned}
$$
이다. $e = 0$이면 보일 것이 없고, 아니면 $\lVert e \rVert$로 나누고 (2)를 쓴다.

**(4).** 갤러킨 방법과 세아의 보조정리의 (3)의 (ii)의 둘째 식이다.

**(5).** $\varepsilon > 0$이라 하자. $\mathbf{H}^1_0(\Omega)$의 정의에 의해 $\lVert \mathsf{D}(u - J_\Omega\psi) \rVert < \varepsilon$인 $\psi \in C_c^\infty(\Omega)$가 있다. $\psi$를 $0$으로 늘이면 $\mathbb{R}^2$에서 매끄럽고([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (5)) 둘째 도함수가 연속이며 콤팩트 집합 밖에서 $0$이므로, 평면 전체에서 $|D^2\psi| \le M$인 $M$이 있다. $\mathcal{T}_m$의 꼭짓점에서 $\psi$와 값이 같고 삼각형마다 일차식인 연속함수를 $I_m\psi$라 하면 $\partial\Omega$의 꼭짓점에서 $0$이므로 $J_\Omega I_m\psi \in V_{\mathcal{T}_m}$이다. 삼각형의 일차 보간 오차의 (4)에 의해 삼각형의 내부의 모든 점에서 $\lVert \operatorname{grad}(\psi - I_m\psi) \rVert \le \frac{2M\delta_m}{\kappa}$이다. $|\overline{\Omega}|$를 삼각형의 넓이의 합이라 하면, 이 합은 $m$에 관계없이 같고
$$
\begin{aligned}
&\lVert \mathsf{D}(u - u_m) \rVert \\
&\ \le \lVert \mathsf{D}(u - J_\Omega I_m\psi) \rVert \\
&\ \le \varepsilon + \frac{2M\delta_m}{\kappa}|\overline{\Omega}|^{1/2}
\end{aligned}
$$
이다. $m$이 크면 오른쪽은 $2\varepsilon$보다 작다. $\lVert u - u_m \rVert$은 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에 의해 $\lVert \mathsf{D}(u - u_m) \rVert$의 상수배로 눌린다.
:::

## 예시와 반례

:::example[사인의 곱에서 두 어림과 실제의 오차]
$f$가 $2\pi^2\sin(\pi x)\sin(\pi y)$가 주는 원소이면 $u$는 $\sin(\pi x)\sin(\pi y)$가 주는 원소이고 $\lVert f \rVert = \pi^2$입니다. 하중벡터의 적분은 삼각형마다 점 일곱 개의 구적으로 셈했습니다.

| $N$ | $\lVert \mathsf{D}(u - u_h) \rVert$ | $Ch\lVert f \rVert$ | $\lVert u - u_h \rVert$ | $C^2h^2\lVert f \rVert$ |
|---|---|---|---|---|
| $4$ | $0.8386$ | $1.2773$ | $0.0791$ | $0.1653$ |
| $8$ | $0.4318$ | $0.6387$ | $0.0211$ | $0.0413$ |
| $16$ | $0.2175$ | $0.3193$ | $0.00538$ | $0.01033$ |
| $32$ | $0.1090$ | $0.1597$ | $0.00135$ | $0.00258$ |
| $64$ | $0.0545$ | $0.0798$ | $0.000338$ | $0.000646$ |

간격이 반이 되면 기울기의 오차는 약 반, 값의 오차는 약 $4$분의 $1$이 됩니다. 두 한계는 실제 오차의 약 $1.5$배와 약 $2$배입니다.
:::

:::example[$N = 1$과 $N = 2$를 손으로]
$f = J_Q1$이라 합시다. $N = 1$이면 $u_h = 0$이고 (2)는 $\lVert \mathsf{D}u \rVert \le C \approx 0.518$이라는 말이 됩니다. 실제로 $\lVert \mathsf{D}u \rVert^2 \approx 0.03514$이므로 $\lVert \mathsf{D}u \rVert \approx 0.187$입니다.

$N = 2$이면 안쪽 꼭짓점이 하나이고 $4z = \frac{1}{4}$에서 $z = \frac{1}{16}$입니다. $\lVert \mathsf{D}u_h \rVert^2 = \frac{1}{4} \cdot \frac{1}{16} = \frac{1}{64}$이고, (4)에 의해 $\lVert \mathsf{D}(u - u_h) \rVert^2 \approx 0.03514 - 0.01563 = 0.01952$입니다. 오차는 약 $0.140$이고 (2)의 한계는 $\frac{C}{2} \approx 0.259$입니다.
:::

:::counterexample[오른쪽이 제곱적분가능할 뿐이면 점의 값으로 만든 식을 쓸 수 없는 예]
$Q$에서 $|x - \frac{1}{2}| + |y - \frac{1}{2}| < \frac{1}{4}$이면 $1$, 아니면 $0$인 함수가 주는 $f$에는 (1)–(4)를 그대로 쓸 수 있습니다. 그런데 이 $f$를 주는 함수는 여럿입니다. 가운데 점 하나에서 값을 $1000$으로 바꾸어도 같은 원소입니다. 유한요소의 하중벡터는 적분이므로 변하지 않지만, 격자점의 값을 그대로 쓰는 차분법의 오른쪽은 가운데 점에서 $1000$이 됩니다. $f$가 연속이 아닐 때 차분법을 쓰려면 오른쪽에 점의 값 대신 둘레의 평균을 넣는 방법이 있습니다.
:::

## 확인 질문

:::check[(4)는 계산에서 어떻게 쓰이는가?]
$\lVert \mathsf{D}u_h \rVert^2$은 하중벡터와 답의 내적으로 바로 셈할 수 있습니다. $\lVert \mathsf{D}u \rVert^2$의 값을 다른 방법으로 알면 오차의 기울기를 적분하지 않고도 오차의 노름을 얻습니다. 분할을 잘게 나누어 공간이 커지면 $\lVert \mathsf{D}u_h \rVert^2$은 줄지 않습니다.
:::

:::check[(3)의 증명에서 영역이 정사각형이라는 것은 어디에 쓰였는가?]
$z$에 (2)를 쓸 때입니다. (2)는 오른쪽이 $\mathbf{L}^2(Q)$의 아무 원소일 때 성립하는 어림이고, 그 바탕은 (1)입니다. 들어간 꼭짓점이 있는 영역에서는 $z$가 $\mathbf{H}^2$에 들지 않을 수 있어 이 걸음이 막힙니다.
:::
