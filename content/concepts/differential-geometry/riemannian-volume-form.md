---
title: 리만 부피형식과 발산 정리
title_en: "Riemannian Volume Form and the Divergence Theorem"
aliases: ["리만 부피형식", "추상 다양체의 리만 계량", "다양체 위의 발산", "벡터장의 발산(다양체)", "발산 정리(다양체)", "Riemannian volume form", "divergence on a manifold", "divergence theorem on manifolds"]
kind: theorem
field: differential-geometry
msc: ["53B20", "58C35", "58A10"]
level: grad
summary: "추상 다양체에 리만 계량을 정의하고, 방향과 계량이 함께 정하는 부피형식을 만들어 차트의 식으로 적는다. 벡터장이 부피를 얼마나 늘리는지를 재는 발산을 정의하고 발산 정리를 스토크스 정리에서 얻으며, 콤팩트 다양체의 부피를 매개화로 계산하는 공식을 증명한다."
requires: [integral-of-a-form-on-a-manifold, stokes-theorem-on-a-manifold, abstract-manifold-with-boundary, abstract-oriented-manifold, differential-form-on-a-manifold, interior-product-and-lie-derivative-of-forms, cartan-formula, flow-on-an-abstract-manifold, smooth-partition-of-unity-on-a-manifold, embedded-and-abstract-manifolds-agree, riemannian-metric, inner-product-space, positive-definite-matrix, gram-schmidt-process, area-of-a-parametrized-surface, orthogonal-complement]
proof: full
sources:
  - ref: chua-differential-geometry
    loc: "Integration, dg.tex:2955–2985"
    checked: original
    note: "방향과 계량이 정하는 부피형식의 정의와 존재, 유일성이다. 출처는 직교화한 벡터장을 국소적으로 만들어 붙이고, 여기서는 차트의 식으로 바로 정한다."
  - ref: seri-analysis-on-manifolds
    loc: "Divergence with respect to a volume form; Stokes' Theorem, 10-integration.tex:621–658, 706–726"
    checked: original
    note: "부피형식에 대한 발산의 정의와 차트의 식, 흐름이 부피형식을 보존하는 조건이 621–658행, 발산 정리와 단위법벡터로 쓴 꼴이 706–726행이다. 출처는 발산을 리 미분으로 정의하고 법벡터의 꼴은 유클리드 공간의 영역에서 적는다. 여기서는 경계에서도 뜻이 있게 끼워 넣기의 외미분으로 정의하고 모든 리만 계량에서 적는다."
  - ref: rossetti-differentiable-manifolds
    loc: "Riemannian Metric and the Hodge-⋆ Operator, Differentiable Manifolds.tex:3691–3696, 3726–3766"
    checked: original
    note: "계량의 존재가 (1)에, 정규직교기저에 1을 주는 형식과 그것을 일반의 기저에서 그람 행렬식의 제곱근으로 적은 식이 (2)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
경계가 있는 다양체, 벡터장, 바깥쪽 벡터는 [[abstract-manifold-with-boundary|차트로 정의한 경계가 있는 다양체]], 방향, 차트의 부호 $s_x$, 부피형식은 [[abstract-oriented-manifold|추상 다양체의 방향과 부피형식]], 적분은 [[integral-of-a-form-on-a-manifold|다양체 위의 적분]]의 것이다. $M$은 $m$차원 다양체이고 경계가 있어도 된다.

**리만 계량.** $p \in M$마다 $T_pM$의 [[inner-product-space|내적]] $g_p$를 주고, 모든 차트 $(U, x)$에서
$$
g_{ij}(p) = g_p\Bigl(\frac{\partial}{\partial x_i}\Big|_p, \frac{\partial}{\partial x_j}\Big|_p\Bigr)
$$
가 $U$ 위의 매끄러운 함수일 때 $g$를 $M$의 **리만 계량**이라 한다. 행렬 $[g_{ij}]$를 $G_x$로 쓴다. $G_x(p)$는 [[positive-definite-matrix|양의 정부호 행렬]]이므로 $\det G_x > 0$이다. $F : N \to M$이 매끄럽고 모든 $d_qF$가 단사이면 $(F^*g)_q(v, w) = g_{F(q)}(d_qF(v), d_qF(w))$는 $N$의 리만 계량이다. 특히 $\operatorname{bdry} M$에 $j^*g$를 준다.

다음이 성립한다. (2)–(6)에서 $g$는 $M$의 리만 계량이다.

1. (존재) 모든 $M$에 리만 계량이 있다. $M \subseteq \mathbb{R}^N$이 [[embedded-and-abstract-manifolds-agree|ℝᴺ 안의 다양체와의 일치]]의 다양체이면, 그 명제의 $\kappa_p$로 옮길 때 이것은 [[riemannian-metric|ℝᴺ 안의 다양체의 리만 계량]]과 같은 것이다.
2. (**리만 부피형식**) $M$에 방향이 있으면, 모든 $p \in M$에서 $T_pM$의 양의 정규직교기저에 $1$을 주는 $dV_g \in \Omega^m(M)$이 꼭 하나 있다. $m = 0$이면 $dV_g(p) = o_p$로 읽는다. $dV_g$는 양의 부피형식이고, 차트 $(U, x)$에서
   $$
   \begin{aligned}
   dV_g &= s_x\sqrt{\det G_x} \\
   &\quad dx_1 \wedge \dots \wedge dx_m
   \end{aligned}
   $$
   이며, 모든 $v_1, \dots, v_m \in T_pM$에서 $|dV_g(v_1, \dots, v_m)| = \sqrt{\det[g_p(v_i, v_j)]}$이다. 방향을 반대로 바꾸면 $dV_g$의 부호가 바뀐다.
3. (**발산**) $m \ge 1$이고 $X \in \mathfrak{X}(M)$이라 하자. 모든 차트 $(U, x)$에서, $X$의 성분을 $X_1, \dots, X_m$, $h = \sqrt{\det G_x}$라 할 때
   $$
   \operatorname{div} X = \frac{1}{h}\sum_{i=1}^{m} \frac{\partial(hX_i)}{\partial x_i}
   $$
   인 $\operatorname{div} X \in C^\infty(M)$이 꼭 하나 있다. $M$에 방향이 있으면 $d(X \lrcorner dV_g) = (\operatorname{div} X)\,dV_g$이다. $f \in C^\infty(M)$이면 $\operatorname{div}(fX) = f\operatorname{div} X + Xf$이다.
4. (**발산 정리**) $m \ge 1$이고 $M$에 방향이 있다고 하자. $p \in \operatorname{bdry} M$마다 $T_p\operatorname{bdry} M$과 수직이고 $g_p(\nu_p, \nu_p) = 1$인 바깥쪽 벡터 $\nu_p$가 꼭 하나 있다. $\operatorname{bdry} M$의 계량 $j^*g$와 경계의 방향이 정하는 리만 부피형식을 $dS$라 하면 $dS_p = (\nu_p \lrcorner (dV_g)_p)|_{T_p\operatorname{bdry} M}$이고, $X \in \mathfrak{X}(M)$의 받침이 콤팩트하면
   $$
   \begin{aligned}
   &\int_M (\operatorname{div} X)\,dV_g \\
   &\quad = \int_{\operatorname{bdry} M} g(X, \nu)\,dS
   \end{aligned}
   $$
   이다.
5. (부피를 보존하는 흐름) $m \ge 1$이고 $M$에 방향이 있으며 경계가 없다고 하자. $X$의 [[flow-on-an-abstract-manifold|흐름]] $\theta_t : M_t \to M_{-t}$가 모든 $t$에서 $\theta_t^*dV_g = dV_g$를 만족하는 것은 정확히 $\operatorname{div} X = 0$일 때이다. 이때 $X$가 완비이고 $f \in C^\infty(M)$의 받침이 콤팩트하면 모든 $t$에서 $\int_M (f \circ \theta_t)\,dV_g = \int_M f\,dV_g$이다.
6. (부피) $M$이 콤팩트하고 방향이 있을 때
   $$
   \operatorname{Vol}_g(M) = \int_M dV_g
   $$
   을 $M$의 **부피**라 한다. 이 값은 방향에 따르지 않고, $M \ne \emptyset$이면 양수이다. $m \ge 1$이고 $c_i : T_i \to M$, $1 \le i \le q$가 $\omega = dV_g$에 대하여 [[integral-of-a-form-on-a-manifold|다양체 위의 적분]]의 (4)의 조건을 만족하면
   $$
   \begin{aligned}
   &\operatorname{Vol}_g(M) \\
   &\ = \sum_{i=1}^{q} \int_{T_i} \sqrt{\det\bigl[g(\partial_kc_i, \partial_lc_i)\bigr]}
   \end{aligned}
   $$
   이다. $\partial_kc_i(u) = d_uc_i(e_k)$이고, 피적분함수는 $\operatorname{Int} T_i$에서 이 식으로 정하고 $T_i$로 연속으로 늘린 것이다.
:::

:::english
A **Riemannian metric** on a manifold $M$, possibly with boundary, is an inner product $g_p$ on each $T_pM$ whose chart components $g_{ij}$ are smooth; write $G_x = [g_{ij}]$.

1. (Existence) Every $M$ has a Riemannian metric, and for submanifolds of $\mathbb{R}^N$ the notion agrees with the earlier one.
2. (**Riemannian volume form**) On an oriented $M$ there is a unique $dV_g \in \Omega^m(M)$ with value $1$ on positive orthonormal bases, and $dV_g = s_x\sqrt{\det G_x}\,dx_1 \wedge \dots \wedge dx_m$ in a chart.
3. (**Divergence**) There is a unique function $\operatorname{div} X$ given in every chart by $\frac{1}{h}\sum_i \partial(hX_i)/\partial x_i$ with $h = \sqrt{\det G_x}$. If $M$ is oriented, $d(X \lrcorner dV_g) = (\operatorname{div} X)\,dV_g$. Moreover $\operatorname{div}(fX) = f\operatorname{div} X + Xf$.
4. (**Divergence theorem**) With $\nu$ the outward unit normal and $dS$ the Riemannian volume form of the boundary, $\int_M (\operatorname{div} X)\,dV_g = \int_{\operatorname{bdry} M} g(X, \nu)\,dS$ for $X$ with compact support.
5. (Volume-preserving flows) On an oriented manifold without boundary the flow of $X$ preserves $dV_g$ exactly when $\operatorname{div} X = 0$.
6. (Volume) For compact oriented $M$ the number $\operatorname{Vol}_g(M) = \int_M dV_g$ does not depend on the orientation, is positive if $M \ne \emptyset$, and is the sum of the integrals of $\sqrt{\det[g(\partial_kc_i, \partial_lc_i)]}$ over boxes that parametrize $M$.
:::

## 직관

최고차 형식은 적분할 수 있지만 함수는 그냥 적분할 수 없습니다. 함수를 적분하려면 기준이 되는 부피형식이 하나 있어야 합니다. 리만 계량이 있으면 기준이 저절로 정해집니다. 서로 수직이고 길이가 $1$인 벡터들이 만드는 상자의 부피를 $1$로 하면 됩니다. 방향은 그 부호를 정할 때만 쓰입니다.

좌표 접벡터들이 만드는 평행육면체의 부피는 $\sqrt{\det G_x}$입니다. 좌표로 적은 식의 이 인수가 차트의 일그러짐을 바로잡습니다.

발산은 벡터장을 따라 흐를 때 부피가 늘어나는 비율입니다. 어느 곳에서 부피가 늘어난 만큼이 경계를 넘어 나간다는 것이 발산 정리이고, 경계를 수직으로 넘는 성분 $g(X, \nu)$만 셉니다. 스토크스 정리를 형식 $X \lrcorner dV_g$에 쓴 것입니다.

## 증명

:::idea
정규직교기저로 좌표 접벡터를 적은 행렬을 $A$라 하면 $G_x = A^TA$이므로 $\det A = \pm\sqrt{\det G_x}$이다. 나머지는 이 식과 스토크스 정리에서 나온다.
:::

:::hint
$X$를 $g(X, \nu)\nu$와 경계에 접하는 벡터의 합으로 나누라. 접하는 쪽은 $j^*(X \lrcorner dV_g)$에 얼마를 보태는가?
:::

:::proof
$(F^*g)_q$는 $d_qF$가 단사이므로 내적이고, 그 성분은 $g$의 성분과 $F$의 편도함수의 곱의 합이므로 매끄럽다. 한 아틀라스에서 성분이 매끄러우면 모든 차트에서 그렇다는 것도 같은 계산이다.

**(1).** $m = 0$이면 분명하다. 아니면 번호를 붙인 아틀라스 $(U_k, x_k)$, $k \in \kappa \subseteq \mathbb{N}$을 잡고, [[smooth-partition-of-unity-on-a-manifold|다양체의 매끄러운 단위분할]]의 (2)의 (ii)로 $\operatorname{supp} \rho_k \subseteq U_k$인 단위분할 $(\rho_k)_{k \in \kappa}$를 잡는다.
$$
\begin{aligned}
g_p(v, w) = \sum_k \rho_k(p) \sum_{i=1}^{m} &d_p(x_k)_i(v) \\
&\cdot d_p(x_k)_i(w)
\end{aligned}
$$
는 국소 유한한 합이고, $v \ne 0$이면 $\rho_k(p) > 0$인 $k$의 항이 양수이므로 $g_p(v, v) > 0$이다. $\mathbb{R}^N$ 안의 다양체에서는 일치 명제의 (2)의 (ii)와 (3)에 의해 $\psi = x^{-1}$에 대한 앞 항목의 성분이 $g_{ij} \circ x^{-1}$이므로 두 뜻이 같다.

**(2).** $m \ge 1$이라 하자. $E_1, \dots, E_m$이 $T_pM$의 양의 정규직교기저이고 $v_j = \sum_i a_{ij}E_i$, $A = [a_{ij}]$라 하자. $[g_p(v_i, v_j)] = A^TA$이고, $\alpha \in \operatorname{Alt}^m(T_pM)$이면 $\alpha(v_1, \dots, v_m) = \det A \cdot \alpha(E_1, \dots, E_m)$이다. $\alpha(E_1, \dots, E_m) = 1$인 $\alpha$는 하나이고, $(v_j)$가 다른 양의 정규직교기저이면 $\det A > 0$이고 $(\det A)^2 = 1$이므로 $\alpha$의 값은 역시 $1$이다. 이 $\alpha$를 $(dV_g)_p$라 하면 $|dV_g(v_1, \dots, v_m)| = |\det A| = \sqrt{\det[g_p(v_i, v_j)]}$이다. $v_j = \frac{\partial}{\partial x_j}\big|_p$로 두면 $\det A$의 부호는 $s_x(p)$이므로 차트의 식이 나오고, $s_x$가 국소 상수이므로 $dV_g$는 매끄럽다. 마지막 문장은 분명하다. 정규직교기저는 [[gram-schmidt-process|그람–슈미트 과정]]으로 있다.

**(3).** 차트의 정의역 $U$에 $x$의 부호가 $1$인 방향을 주자. $U$에서 $dV_g = h\,dx_1 \wedge \dots \wedge dx_m$이고
$$
\begin{aligned}
&X \lrcorner dV_g = \sum_{i=1}^{m} (-1)^{i-1} hX_i \\
&\qquad dx_1 \wedge \dots \wedge \widehat{dx_i} \wedge \dots \wedge dx_m
\end{aligned}
$$
이므로 $d(X \lrcorner dV_g) = \bigl(\sum_i \partial(hX_i)/\partial x_i\bigr)\,dx_1 \wedge \dots \wedge dx_m$이다. 곧 진술의 식으로 정한 $U$ 위의 함수는 $d(X \lrcorner dV_g) = (\operatorname{div} X)\,dV_g$로 정해진다. 방향을 반대로 바꾸면 양변의 부호가 함께 바뀌므로 이 함수는 방향에 따르지 않는다. 두 차트의 교집합에서는 점마다 그 근방에 방향 하나를 주어 견주면 두 함수가 같다. 그래서 $\operatorname{div} X$가 $M$ 전체에서 정해진다. $fX$의 식은 차트에서 곱의 미분법을 쓴 것이다.

**(4).** $T_p\operatorname{bdry} M$은 $T_pM$의 $m - 1$차원 부분공간이므로 [[orthogonal-complement|직교여공간]]은 $1$차원이고, 그 단위벡터 둘 가운데 하나가 바깥쪽, 다른 하나가 안쪽이다. $m \ge 2$이고 $(w_1, \dots, w_{m-1})$이 $T_p\operatorname{bdry} M$의 양의 정규직교기저이면 $(\nu_p, w_1, \dots, w_{m-1})$은 $T_pM$의 양의 정규직교기저이므로 $dV_g(\nu_p, w_1, \dots, w_{m-1}) = 1$이다. (2)의 유일성에 의해 $dS$의 식이 나온다. $m = 1$이면 $dV_g(\nu_p)$가 $\nu_p$의 부호이다. $p \in \operatorname{bdry} M$에서 $X_p = g(X_p, \nu_p)\nu_p + Y$이고 $Y \in T_p\operatorname{bdry} M$이다. $m - 1$차원 공간의 벡터 $m$개는 일차종속이므로 $(Y \lrcorner dV_g)|_{T_p\operatorname{bdry} M} = 0$이고
$$
j^*(X \lrcorner dV_g) = g(X, \nu)\,dS
$$
이다. 왼쪽이 매끄럽고 $dS$가 부피형식이므로 $g(X, \nu)$는 매끄럽다. $\operatorname{supp}(X \lrcorner dV_g) \subseteq \operatorname{supp} X$이므로 이 형식에 [[stokes-theorem-on-a-manifold|다양체 위의 스토크스 정리]]의 (1)을 쓰고, $d(X \lrcorner dV_g) = (\operatorname{div} X)\,dV_g$를 넣는다.

**(5).** $d(dV_g) = 0$이므로 [[cartan-formula|카르탕의 공식]]의 (1)에 의해 $L_XdV_g = d(X \lrcorner dV_g) = (\operatorname{div} X)\,dV_g$이다. [[interior-product-and-lie-derivative-of-forms|벡터장 끼워 넣기와 형식의 리 미분]]의 (5)에 의해 첫 문장이 나온다. $X$가 완비이면 $\theta_t$는 $M$의 미분동형이고 $\theta_t^*dV_g = dV_g$이므로 방향을 지키며 $\theta_t^*(f\,dV_g) = (f \circ \theta_t)\,dV_g$이다. 적분의 (2)의 (ii)를 쓴다.

**(6).** 방향을 바꾸면 $dV_g$와 적분의 부호가 함께 바뀐다. 양수라는 것은 적분의 (2)의 (iv)이다. 마지막 식은 적분의 (4)에서 (2)에 의해 $\operatorname{Int} T_i$에서 $\varepsilon_ih_i = |h_i| = \sqrt{\det[g(\partial_kc_i, \partial_lc_i)]}$이기 때문이다.
:::

## 예시와 반례

:::example[곡면의 넓이]
$M \subseteq \mathbb{R}^3$이 콤팩트하고 방향이 있는 $2$차원 다양체이고 $g$가 $\mathbb{R}^3$의 표준내적을 제한한 것이라 합시다. [[area-of-a-parametrized-surface|정칙 매개 곡면]] $\mathbf{x}$와 그 정의역 안의 상자 $T$가 (6)의 조건을 만족하면 피적분함수는 $\sqrt{E_{\mathbf{x}}G_{\mathbf{x}} - F_{\mathbf{x}}^2}$이고 $\operatorname{Vol}_g(M)$은 그 항목의 $\operatorname{Area}(\mathbf{x}; T)$입니다. 회전 원환면은 $T = [0, 2\pi]^2$ 하나로 덮이고 넓이는 $4\pi^2Rr$입니다.
:::

:::example[극좌표의 발산]
$\mathbb{R}^2 - \{0\}$의 표준 계량은 극좌표 차트 $(r, t)$에서 $G = \begin{pmatrix} 1 & 0 \\ 0 & r^2 \end{pmatrix}$이고 $h = r$입니다. $X = a\frac{\partial}{\partial r} + b\frac{\partial}{\partial t}$이면
$$
\operatorname{div} X = \frac{\partial a}{\partial r} + \frac{a}{r} + \frac{\partial b}{\partial t}
$$
입니다. $a = \frac{1}{r}$, $b = 0$이면 발산은 $0$입니다. 원점에서 나가는 흐름의 세기가 거리에 반비례하면 부피가 보존됩니다.
:::

:::counterexample[발산이 모든 점에서 양수인 벡터장은 콤팩트 다양체에 없다]
$M$이 공집합이 아니고 콤팩트하며 방향이 있고 경계가 없으면 (4)에 의해 $\int_M (\operatorname{div} X)\,dV_g = 0$이므로 $\operatorname{div} X$가 모든 점에서 양수일 수 없습니다. $\mathbb{R}^m$에서는 $X_u = u$의 발산이 $m$으로 어디서나 양수입니다. 이 $X$의 받침은 콤팩트하지 않고, 흐름 $e^tu$는 부피를 $e^{mt}$배로 늘립니다.
:::

## 확인 질문

:::check[계량을 $c > 0$에 대하여 $c^2g$로 바꾸면 $dV_g$와 $\operatorname{div} X$는 어떻게 되는가?]
$\det(c^2G_x) = c^{2m}\det G_x$이므로 $dV_{c^2g} = c^m\,dV_g$입니다. $h$가 상수배로 바뀌므로 $\operatorname{div} X$는 그대로입니다.
:::

:::check[닫힌 공 $C(0, 1) \subseteq \mathbb{R}^m$에서 $X_u = u$에 발산 정리를 쓰면 무엇이 나오는가?]
$\operatorname{div} X = m$이고 경계에서 $\nu_u = u$, $g(X, \nu) = 1$이므로 $m \cdot \operatorname{vol}(C(0, 1)) = \operatorname{Vol}(\mathbb{S}^{m-1})$입니다. $m = 1$이면 $2 = 2$이고 $m = 2$이면 $2\pi = 2\pi$입니다.
:::
