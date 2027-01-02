---
title: 다양체 위의 미분형식
title_en: "Differential Forms on a Manifold"
aliases: ["추상 다양체 위의 미분형식", "다양체 위의 k-형식", "다양체 위의 형식의 당김", "텐서 판정", "(0, k)-텐서장", "differential form on a manifold", "pullback of a differential form", "tensor characterization lemma"]
kind: definition
field: differential-geometry
msc: ["58A10", "58A05"]
level: grad
summary: "점마다 접공간 위의 교대형식을 매끄럽게 주는 것을 다양체 위의 미분형식으로 정의한다. 쐐기곱과 당김을 정하고, 차트로 옮기면 유클리드 공간의 미분형식과 같다는 것, 작은 열린집합에서 만들어 붙일 수 있다는 것, 벡터장을 넣어 함수를 얻는 사상 가운데 어떤 것이 형식에서 오는지를 증명한다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, tangent-space-as-derivations, differential-and-curves, tangent-bundle-of-an-abstract-manifold, vector-field-as-derivation, dual-space, alternating-form, basis-of-alternating-forms, wedge-product, wedge-product-properties, wedge-of-linear-forms, pullback-of-an-alternating-form, differential-form, pullback-of-a-form, smooth-map-on-a-subset]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Differential forms; The exterior product; Differential forms on manifolds, 8-differentialforms.tex:10–375; Tensor bundles, 7-tensors.tex:334–419; Integrals on manifolds, 10-integration.tex:546–564"
    checked: original
    note: "교대형식의 정의 12–25행, 쐐기곱 181–187행, 형식의 정의 266–274행, 당김 295–309행, 좌표 바꾸기의 행렬식 337–343행이다. 출처의 쐐기곱은 (k+h)!/(k!h!) 를 곱한 교대화이고, 1-형식의 곱이 행렬식이 되는 약속이므로 이 사이트의 쐐기곱과 계수가 같다. 출처는 다발 ΛᵏM 의 단면으로 형식을 정의하고, 이 항목은 차트의 계수로 매끄러움을 정한다. 다발의 단면으로 텐서장을 정의하고 당기는 것은 7-tensors.tex 의 340–347, 368–371, 395–405행이다. 예시 '구면 위의 2-형식'은 10-integration.tex:546–564행의 구면의 부피형식에서 n = 2 인 것과 같은 대상이다."
  - ref: chua-differential-geometry
    loc: "Differential forms, dg.tex:2091–2161, 2341–2385"
    checked: original
    note: "정의 2096–2107행, 좌표 2108–2117행, 가장 높은 차수의 좌표 바꾸기 2146–2161행, 당김 2341–2350행, 당김의 성질 2352–2385행이다."
  - ref: sadun-differential-forms
    loc: "1장 Forms on Rn, 6절, Exercise 11, p.11; 2장 Stokes' Theorem, Exercise 8, p.16"
    checked: original
    note: "예시 '구면 위의 2-형식'의 형식을 구면에서 적분하는 연습문제와, 그것을 거리의 세제곱으로 나누어 원점을 뺀 공간의 닫힌 형식으로 만든 연습문제이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$M$, $N$, $L$은 차원이 $m$, $n$, $\ell$인 [[abstract-smooth-manifold|매끄러운 다양체]]이고, 접공간과 좌표 접벡터는 [[tangent-space-as-derivations|도함수로 정의한 접공간]], 미분 $d_pF$는 [[differential-and-curves|사상의 미분과 곡선의 속도]], 벡터장과 $\mathfrak{X}(M)$은 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 것이다. $k$, $l$은 $0$ 이상인 정수이고, $\mathscr{P}_k(A)$와 크기순으로 고른 열 $v_I$는 [[basis-of-alternating-forms|교대형식의 기저]]의 것이다.

**벡터공간 위의 교대형식.** $V$가 유한차원 실벡터공간이라 하자. $k \ge 1$이면, 자리마다 선형이고 서로 다른 두 자리의 벡터가 같을 때 $0$인 함수 $\alpha : V^k \to \mathbb{R}$를 $V$ 위의 **$k$-교대형식**이라 하고 그 전체의 벡터공간을 $\operatorname{Alt}^k(V)$로 쓴다. $\operatorname{Alt}^0(V) = \mathbb{R}$로 둔다. $\alpha \in \operatorname{Alt}^k(V)$와 $\beta \in \operatorname{Alt}^l(V)$의 쐐기곱 $\alpha \wedge \beta$는 [[wedge-product|쐐기곱]]과 같은 식
$$
\begin{aligned}
&(\alpha \wedge \beta)(v_1, \dots, v_{k+l}) \\
&\ = \sum_{J \in \mathscr{P}_k(\{1, \dots, k+l\})} (-1)^{\operatorname{inv}(J, J^c)} \\
&\qquad\qquad \cdot \alpha(v_J)\,\beta(v_{J^c})
\end{aligned}
$$
으로 정하고, $k = l = 0$이면 실수의 곱이다. 선형사상 $T : V \to W$와 $\alpha \in \operatorname{Alt}^k(W)$의 당김은 $(T^*\alpha)(v_1, \dots, v_k) = \alpha(Tv_1, \dots, Tv_k)$이고, $k = 0$이면 $T^*\alpha = \alpha$이다.

**미분형식.** $p \in M$마다 $\omega_p \in \operatorname{Alt}^k(T_pM)$을 주는 함수 $\omega$가 있다고 하자. 차트 $(U, x)$와 $I = \{i_1 < \dots < i_k\} \in \mathscr{P}_k(\{1, \dots, m\})$에 대하여 $p \in U$에서의 값이
$$
\omega_I(p) = \omega_p\Bigl(\frac{\partial}{\partial x_{i_1}}\Big|_p, \dots, \frac{\partial}{\partial x_{i_k}}\Big|_p\Bigr)
$$
인 함수를 $x$에 관한 $\omega$의 **계수**라 한다. $k = 0$이면 $\omega_\emptyset = \omega$이다. 모든 차트에서 모든 계수가 매끄러울 때 $\omega$를 $M$ 위의 **$k$-형식** 또는 **미분형식**(differential form)이라 하고, 그 전체를 $\Omega^k(M)$으로 쓴다. $\Omega^0(M) = C^\infty(M)$이다.

**연산.** 합 $\omega + \omega'$, 함수배 $f\omega$, 쐐기곱 $\omega \wedge \eta$, 열린집합으로의 제한 $\omega|_O$는 점마다 정한다. $X_1, \dots, X_k \in \mathfrak{X}(M)$이면 $p$에서의 값이 $\omega_p((X_1)_p, \dots, (X_k)_p)$인 함수를 $\omega(X_1, \dots, X_k)$로 쓴다. $f \in C^\infty(M)$이면 $df$는 $p$에서의 값이 $d_pf$인 $1$-형식이다. 차트 $(U, x)$에서는 $dx_I = dx_{i_1} \wedge \dots \wedge dx_{i_k}$이고 $dx_\emptyset = 1$이다. $F : M \to N$이 매끄럽고 $\omega \in \Omega^k(N)$이면
$$
(F^*\omega)_p = (d_pF)^*\bigl(\omega_{F(p)}\bigr)
$$
를 $F$에 의한 $\omega$의 **당김**(pullback)이라 한다. $k = 0$이면 $F^*\omega = \omega \circ F$이다.

**텐서장.** $k \ge 1$이고 $p \in M$마다 자리마다 선형인 $\tau_p : (T_pM)^k \to \mathbb{R}$를 주는 함수 $\tau$가 있다고 하자. 모든 차트와 모든 $i_1, \dots, i_k \in \{1, \dots, m\}$에서 $\tau_p\bigl(\frac{\partial}{\partial x_{i_1}}\big|_p, \dots, \frac{\partial}{\partial x_{i_k}}\big|_p\bigr)$가 $p$의 매끄러운 함수일 때 $\tau$를 $M$ 위의 **$(0, k)$-텐서장**(tensor field)이라 한다. $\tau(X_1, \dots, X_k)$와 $F^*\tau$는 형식에서와 같은 식으로 정한다.

다음이 성립한다.

1. (벡터공간 위의 교대형식) $b_1, \dots, b_m$이 $V$의 기저이고 $b_1^\vee, \dots, b_m^\vee$가 그 [[dual-space|쌍대기저]]라 하자($m = 0$이어도 된다). $b_I^\vee = b_{i_1}^\vee \wedge \dots \wedge b_{i_k}^\vee$, $b_\emptyset^\vee = 1$로 쓴다.
   - (i) $\alpha \in \operatorname{Alt}^k(V)$이면 $\alpha = \sum_I \alpha(b_I)\,b_I^\vee$이고, $I \in \mathscr{P}_k(\{1, \dots, m\})$마다 실수 $a_I$를 주면 $\alpha(b_I) = a_I$인 $\alpha$가 꼭 하나 있다. 특히 $k > m$이면 $\operatorname{Alt}^k(V) = \{0\}$이다.
   - (ii) 쐐기곱은 결합법칙을 만족하고 각각에 대해 선형이며 $\alpha \wedge \beta = (-1)^{kl}\,\beta \wedge \alpha$이다. $\xi_1, \dots, \xi_k \in V^\vee$이면 $(\xi_1 \wedge \dots \wedge \xi_k)(v_1, \dots, v_k) = \det[\xi_p(v_q)]$이다.
   - (iii) $T^*(\alpha \wedge \beta) = T^*\alpha \wedge T^*\beta$이고 $(S \circ T)^*\alpha = T^*(S^*\alpha)$이다.
   - (iv) $V = \mathbb{R}^m$, $m \ge 1$이면 교대형식, 쐐기곱, 당김은 [[alternating-form|교대형식]], 쐐기곱, [[pullback-of-an-alternating-form|교대형식의 당김]]의 것과 같다.
2. (계수)
   - (i) $\omega$가 형식인 것은 정확히 $M$의 어떤 아틀라스의 모든 차트에서 계수가 매끄러울 때이다.
   - (ii) 차트 $(U, x)$에서 $\omega|_U = \sum_I \omega_I\,dx_I$이다. 거꾸로 매끄러운 함수 $a_I : U \to \mathbb{R}$를 주면 $\sum_I a_I\,dx_I$는 $\Omega^k(U)$의 원소이고 그 계수는 $a_I$이다.
   - (iii) $k > m$이면 $\Omega^k(M) = \{0\}$이다.
   - (iv) $m \ge 1$이고 $(U, x)$, $(V, y)$가 차트이면 $U \cap V$에서
     $$
     \begin{aligned}
     &dy_1 \wedge \dots \wedge dy_m \\
     &\ = \det\Bigl[\frac{\partial y_i}{\partial x_j}\Bigr] \\
     &\qquad \cdot dx_1 \wedge \dots \wedge dx_m
     \end{aligned}
     $$
     이다.
3. (연산) $\omega, \omega' \in \Omega^k(M)$, $\eta \in \Omega^l(M)$, $f \in C^\infty(M)$이면 $\omega + \omega'$, $f\omega \in \Omega^k(M)$, $\omega \wedge \eta \in \Omega^{k+l}(M)$, $\omega(X_1, \dots, X_k) \in C^\infty(M)$, $df \in \Omega^1(M)$이고, $df(X) = Xf$이며 $d(fg) = f\,dg + g\,df$이다. 쐐기곱은 결합법칙을 만족하고 각각에 대해 $C^\infty(M)$ 위에서 선형이며 $\omega \wedge \eta = (-1)^{kl}\,\eta \wedge \omega$이다. $f \wedge \omega = f\omega$이다.
4. (당김) $F : M \to N$이 매끄럽고 $\omega \in \Omega^k(N)$, $\eta \in \Omega^l(N)$, $f \in C^\infty(N)$이라 하자.
   - (i) $F^*\omega \in \Omega^k(M)$이고 $F^*$는 선형이다. $F^*(f\omega) = (f \circ F)\,F^*\omega$, $F^*(\omega \wedge \eta) = F^*\omega \wedge F^*\eta$, $F^*(df) = d(f \circ F)$이다.
   - (ii) $G : L \to M$이 매끄러우면 $(F \circ G)^*\omega = G^*(F^*\omega)$이다. 항등사상에 의한 당김은 $\omega$이고, 열린집합의 포함사상에 의한 당김은 제한이다. $F$가 미분동형이면 $F^* : \Omega^k(N) \to \Omega^k(M)$은 전단사이고 역은 $(F^{-1})^*$이다.
5. (유클리드 공간과의 일치) $m \ge 1$이라 하자.
   - (i) $O \subseteq \mathbb{R}^m$이 열린집합이고 $T_pO$를 $\mathbb{R}^m$과 같은 것으로 보면, $\Omega^k(O)$의 원소는 정확히 모든 $r$에서 $r$번 연속미분가능한 [[differential-form|미분형식]]이다. 계수, 합, 함수배, 쐐기곱과, 유클리드 공간의 열린집합 사이의 매끄러운 사상에 의한 [[pullback-of-a-form|형식의 당김]]은 앞의 것과 같다.
   - (ii) $(U, x)$가 $M$의 차트이면 $(x^{-1})^* : \Omega^k(U) \to \Omega^k(x(U))$는 전단사이고, $(x^{-1})^*\omega$의 계수는 $\omega_I \circ x^{-1}$이다.
6. (붙이기와 늘리기)
   - (i) $\mathcal{U}$가 $M$의 열린 덮개이고 $O \in \mathcal{U}$마다 $\omega_O \in \Omega^k(O)$가 있어 모든 $O, O' \in \mathcal{U}$에서 $\omega_O$와 $\omega_{O'}$이 $O \cap O'$에서 같으면, 모든 $O$에서 $\omega|_O = \omega_O$인 $\omega \in \Omega^k(M)$이 꼭 하나 있다.
   - (ii) $O \subseteq M$이 열린집합이고 $\eta \in \Omega^k(O)$, $f \in C^\infty(M)$, $\operatorname{supp} f \subseteq O$이면, $O$에서 $f\eta$이고 $M - O$에서 $0$인 것은 $\Omega^k(M)$의 원소이다.
   - (iii) 모든 $\omega \in \Omega^k(M)$과 $p \in M$에 대하여, 유한 개의 $f_I, g_1, \dots, g_m \in C^\infty(M)$이 있어 $p$의 어떤 근방에서
     $$
     \omega = \sum_I f_I\,dg_{i_1} \wedge \dots \wedge dg_{i_k}
     $$
     이다. 합은 $I = \{i_1 < \dots < i_k\} \in \mathscr{P}_k(\{1, \dots, m\})$ 위의 것이다.
7. (텐서 판정) $k \ge 1$이고 $\mathcal{T} : \mathfrak{X}(M)^k \to C^\infty(M)$이 자리마다 $C^\infty(M)$ 위에서 선형이라 하자.
   - (i) $\mathcal{T}(X_1, \dots, X_k)(p)$는 $(X_1)_p, \dots, (X_k)_p$로 정해진다. 모든 $X_i$에서 $\mathcal{T}(X_1, \dots, X_k) = \tau(X_1, \dots, X_k)$인 $(0, k)$-텐서장 $\tau$가 꼭 하나 있다.
   - (ii) 여기에 더해 서로 다른 두 자리의 벡터장이 같을 때마다 $\mathcal{T}$의 값이 $0$이면 $\tau \in \Omega^k(M)$이다.
   - (iii) $p \in M$마다 $\omega_p \in \operatorname{Alt}^k(T_pM)$을 주는 함수 $\omega$가 형식인 것은 정확히 모든 $X_1, \dots, X_k \in \mathfrak{X}(M)$에서 $\omega(X_1, \dots, X_k)$가 매끄러울 때이다.
:::

:::english
For a finite-dimensional real vector space $V$ let $\operatorname{Alt}^k(V)$ be the space of **alternating $k$-forms**, $\operatorname{Alt}^0(V) = \mathbb{R}$, with the wedge product and pullback given by the same formulas as on $\mathbb{R}^n$. A **differential $k$-form** on a manifold $M$ assigns to each $p$ an $\omega_p \in \operatorname{Alt}^k(T_pM)$ whose coefficients $\omega_I = \omega(\frac{\partial}{\partial x_{i_1}}, \dots, \frac{\partial}{\partial x_{i_k}})$ are smooth in every chart; $\Omega^k(M)$ is the set of them and $\Omega^0(M) = C^\infty(M)$. Sums, multiples by functions, wedge products and restrictions are pointwise, $df$ has the value $d_pf$ at $p$, and the **pullback** is $(F^*\omega)_p = (d_pF)^*(\omega_{F(p)})$. A **$(0, k)$-tensor field** assigns to each $p$ a multilinear map $(T_pM)^k \to \mathbb{R}$ with smooth components.

1. (Alternating forms on $V$) For a basis $b_1, \dots, b_m$ with dual basis $b_i^\vee$: $\alpha = \sum_I \alpha(b_I)b_I^\vee$ with arbitrary coefficients, so $\operatorname{Alt}^k(V) = \{0\}$ for $k > m$. The wedge product is bilinear, associative and graded commutative, $(\xi_1 \wedge \dots \wedge \xi_k)(v_1, \dots, v_k) = \det[\xi_p(v_q)]$, and pullback is functorial and multiplicative. For $V = \mathbb{R}^m$, $m \ge 1$, these are the earlier notions.
2. (Coefficients) Smoothness may be checked in one atlas. In a chart $\omega = \sum_I \omega_I\,dx_I$, and arbitrary smooth $a_I$ occur. $\Omega^k(M) = \{0\}$ for $k > m$. For $m \ge 1$, $dy_1 \wedge \dots \wedge dy_m = \det[\frac{\partial y_i}{\partial x_j}]\,dx_1 \wedge \dots \wedge dx_m$.
3. (Operations) The operations give smooth forms, $\omega(X_1, \dots, X_k)$ is smooth, $df(X) = Xf$ and $d(fg) = f\,dg + g\,df$. The wedge product is associative, $C^\infty(M)$-bilinear and graded commutative, and $f \wedge \omega = f\omega$.
4. (Pullback) $F^*\omega$ is a smooth form; $F^*$ is linear, $F^*(f\omega) = (f \circ F)F^*\omega$, $F^*(\omega \wedge \eta) = F^*\omega \wedge F^*\eta$, $F^*(df) = d(f \circ F)$, and $(F \circ G)^* = G^*F^*$. Pullback along the identity is the identity, along the inclusion of an open set it is restriction, and along a diffeomorphism it is bijective with inverse $(F^{-1})^*$.
5. (Agreement) For $m \ge 1$ and $O \subseteq \mathbb{R}^m$ open, $\Omega^k(O)$ consists of the earlier differential forms that are $r$ times continuously differentiable for all $r$, with the same coefficients, operations and pullbacks. For a chart, $(x^{-1})^* : \Omega^k(U) \to \Omega^k(x(U))$ is a bijection and the coefficients of $(x^{-1})^*\omega$ are $\omega_I \circ x^{-1}$.
6. (Gluing and extension) Forms on the members of an open cover that agree on overlaps glue to a unique form. If $\operatorname{supp} f \subseteq O$ and $\eta \in \Omega^k(O)$, then $f\eta$ extended by $0$ is a form on $M$. Near any given point every $\omega \in \Omega^k(M)$ equals $\sum_I f_I\,dg_{i_1} \wedge \dots \wedge dg_{i_k}$ with $f_I, g_i \in C^\infty(M)$.
7. (Tensor criterion) Let $k \ge 1$ and let $\mathcal{T} : \mathfrak{X}(M)^k \to C^\infty(M)$ be $C^\infty(M)$-linear in each slot. Its value at $p$ depends only on the values of the fields at $p$, and it comes from a unique $(0, k)$-tensor field, which is a $k$-form if $\mathcal{T}$ vanishes whenever two fields are equal. A choice of $\omega_p \in \operatorname{Alt}^k(T_pM)$ is a smooth form exactly when $\omega(X_1, \dots, X_k)$ is smooth for all fields $X_i$.
:::

## 직관

$\mathbb{R}^n$의 열린집합 위의 미분형식은 점마다 $\mathbb{R}^n$ 위의 교대형식을 주는 함수였습니다. 다양체에서는 점마다 접공간이 다르므로, $p$에서는 $T_pM$ 위의 교대형식을 줍니다. 쐐기곱과 당김의 식은 벡터공간이면 어디서나 뜻이 있으므로 그대로 씁니다. 바뀌는 것은 매끄러움을 재는 방법뿐입니다. 차트를 하나 잡으면 좌표 접벡터가 기저가 되고, 형식은 그 기저에서의 값인 계수 함수 몇 개로 적힙니다.

접벡터는 사상을 따라 앞으로 가고 형식은 뒤로 옵니다. 벡터장은 사상이 단사가 아니면 옮기지 못할 수 있지만, 형식은 아무 매끄러운 사상으로나 당길 수 있습니다. $p$에서 형식에 넣을 벡터를 $d_pF$로 보내서 재면 되기 때문입니다.

(7)은 형식을 알아보는 방법입니다. 벡터장 몇 개로 함수를 만드는 식이 있을 때, 벡터장에 함수를 곱한 것이 밖으로 그대로 나오는지만 보면 됩니다. 그러면 그 식은 벡터장의 도함수를 쓰지 않고 점에서의 값만 씁니다. 벡터장의 편도함수가 들어간 식이라도 모두 지워지면 형식이 된다는 것을 계산 없이 알 수 있습니다.

## 증명

:::idea
교대형식의 성질은 기저가 주는 동형 $\mathbb{R}^m \to V$로 앞 강의의 것을 옮긴다. 매끄러움은 계수로 본다. (7)은 차트 안의 벡터장 $X = \sum_i \xi_i\frac{\partial}{\partial x_i}$에 범프 함수의 제곱을 곱해 $M$ 전체의 함수와 벡터장의 합으로 바꾼다.
:::

:::hint
$b$가 받침이 $U$에 드는 범프 함수이면 $b^2X = \sum_i (b\xi_i)\bigl(b\frac{\partial}{\partial x_i}\bigr)$의 각 인수는 $M$ 전체에서 매끄럽다. $X_p = 0$일 때 여기에 $\mathcal{T}$를 쓰면 어떻게 되는가?
:::

:::proof
**(1).** $m = 0$이면 $V = \{0\}$이고, $k \ge 1$일 때 자리마다 선형인 함수는 $0$뿐이다. 그래서 (i)–(iii)은 실수의 곱에 대한 말이거나 양변이 $0$이다. $m \ge 1$이라 하고 $\varphi : \mathbb{R}^m \to V$를 $\varphi(e_i) = b_i$인 동형사상이라 하자. $\varphi^* : \operatorname{Alt}^k(V) \to \operatorname{Alt}^k(\mathbb{R}^m)$은 역이 $(\varphi^{-1})^*$인 동형사상이고, 쐐기곱의 식이 같으므로 $\varphi^*(\alpha \wedge \beta) = \varphi^*\alpha \wedge \varphi^*\beta$이다. 오른쪽은 앞 강의의 쐐기곱이다. $b_i^\vee(\varphi(v)) = v_i$이므로 $\varphi^*b_i^\vee = dx_i$이고, [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (2)에 의해 $\varphi^*b_I^\vee = dx_I$이다. 또 $(\varphi^*\alpha)(e_I) = \alpha(b_I)$이다. 따라서 (i)은 교대형식의 기저의 (4)이고, (ii)는 쐐기곱의 (4), [[wedge-product-properties|쐐기곱의 성질]]의 (1), (2)와 1-교대형식의 쐐기곱과 행렬식의 (1)이다.

(iii)의 둘째 식은 정의에서 바로 나온다. 첫째 식에서 $V$나 $W$가 $\{0\}$이면 $k = l = 0$일 때 실수의 곱이고, 아니면 $W = \{0\}$일 때는 $\alpha \wedge \beta$와 두 인수 가운데 하나가, $V = \{0\}$일 때는 두 당김 가운데 하나와 왼쪽이 $0$이다. 둘 다 아니면 $W$의 기저로 만든 동형 $\psi : \mathbb{R}^n \to W$와 $S = \psi^{-1} \circ T \circ \varphi$에 대하여 $\varphi^*(T^*\alpha) = S^*(\psi^*\alpha)$이므로 교대형식의 당김의 (2)에서 나온다. (iv)는 정의의 식이 같다는 것이다.

**(2).** 두 차트 $(U, x)$, $(V, y)$와 $p \in U \cap V$에서 도함수로 정의한 접공간의 (4)의 좌표 바꾸기를 넣고 자리마다 펼치면 $x$에 관한 계수는
$$
\begin{aligned}
&\omega_p\Bigl(\frac{\partial}{\partial x_{j_1}}\Big|_p, \dots, \frac{\partial}{\partial x_{j_k}}\Big|_p\Bigr) \\
&\ = \sum_{i_1, \dots, i_k = 1}^{m} \frac{\partial y_{i_1}}{\partial x_{j_1}}(p) \cdots \frac{\partial y_{i_k}}{\partial x_{j_k}}(p) \\
&\qquad \cdot \omega_p\Bigl(\frac{\partial}{\partial y_{i_1}}\Big|_p, \dots, \frac{\partial}{\partial y_{i_k}}\Big|_p\Bigr)
\end{aligned}
$$
이다. 마지막 인수는 $0$이거나 $y$에 관한 계수에 부호를 붙인 것이다. 그래서 한 아틀라스에서 계수가 매끄러우면 모든 차트에서 그렇다. 이것이 (i)이다. $d_px_i\bigl(\frac{\partial}{\partial x_j}\big|_p\bigr)$는 $i = j$이면 $1$, 아니면 $0$이므로 $d_px_1, \dots, d_px_m$은 좌표 접벡터의 쌍대기저이고, (1)의 (i)에서 (ii)와 (iii)이 나온다. 계수가 $a_I$인 것은 차트 $(U, x)$ 하나가 $U$의 아틀라스이므로 형식이다. (iv)에서 왼쪽의 $x$에 관한 계수는 (1)의 (ii)에 의해 $\det\bigl[\frac{\partial y_i}{\partial x_j}\bigr]$이다.

**(3).** 대수 법칙은 점마다 (1)의 (ii)이다. 합과 함수배의 계수는 계수의 합과 함수배이고, $\omega \wedge \eta$의 계수는 쐐기곱의 식에 좌표 접벡터를 넣은 것이므로 $\omega$와 $\eta$의 계수의 곱에 부호를 붙인 합이다. $X_a$의 성분이 $\xi_{a,i}$이면 $U$에서
$$
\begin{aligned}
&\omega(X_1, \dots, X_k) \\
&\ = \sum_{i_1, \dots, i_k = 1}^{m} \xi_{1,i_1} \cdots \xi_{k,i_k} \\
&\qquad \cdot \omega\Bigl(\frac{\partial}{\partial x_{i_1}}, \dots, \frac{\partial}{\partial x_{i_k}}\Bigr)
\end{aligned}
$$
이므로 매끄럽다. $df$의 계수는 $\frac{\partial f}{\partial x_i}$이고, $d_pf(v) = v(f)$이므로 $df(X) = Xf$이며 곱의 미분법은 접벡터의 정의이다.

**(4).** $p$마다 $(d_pF)^*$에 (1)의 (iii)을 쓰면 $F^*$가 선형이고 함수배와 쐐기곱의 식을 만족한다는 것을 얻고, 연쇄법칙 $d_p(f \circ F) = d_{F(p)}f \circ d_pF$가 마지막 식이다. 매끄러움을 보자. $F(p)$를 품는 $N$의 차트 $(V, y)$를 잡으면 $F^{-1}(V)$에서
$$
\begin{aligned}
&F^*\omega = \sum_I (\omega_I \circ F) \\
&\qquad \cdot d(y_{i_1} \circ F) \wedge \dots \wedge d(y_{i_k} \circ F)
\end{aligned}
$$
이고, 오른쪽은 (3)에 의해 형식이다. (ii)는 $d_r(F \circ G) = d_{G(r)}F \circ d_rG$와 (1)의 (iii)에서 나온다. 마지막 문장은 $F \circ F^{-1}$과 $F^{-1} \circ F$에 이것을 쓴 것이다.

**(5).** (i) 항등사상이 $O$의 차트이고 그 좌표 접벡터는 $\mathbb{R}^m$의 $e_i$이므로 계수는 $\omega(p)(e_I)$이다. 이것은 미분형식의 계수함수이고, 매끄럽다는 것은 모든 $r$에서 $r$번 연속미분가능하다는 것이다. 연산은 (1)의 (iv)에 의해 같고, 매끄러운 $\varphi$의 미분은 사상의 미분과 곡선의 속도의 (2)에 의해 $D\varphi(y)$이므로 당김도 같다. (ii) $x : U \to x(U)$는 미분동형이므로 (4)의 (ii)에 의해 전단사이고, $d_u(x^{-1})(e_i) = \frac{\partial}{\partial x_i}\big|_{x^{-1}(u)}$이므로 계수는 $\omega_I(x^{-1}(u))$이다.

**(6).** (i) $p \in O$에서 $\omega_p = (\omega_O)_p$로 두는 것은 $O$의 선택에 따르지 않는다. 정의역이 어떤 $O \in \mathcal{U}$에 포함되는 차트 전체가 아틀라스이므로 (2)의 (i)에 의해 $\omega$는 형식이다. (ii) $O$와 $M - \operatorname{supp} f$에서 (i)을 쓴다. (iii) $p$를 품는 차트 $(U, x)$와, $p$의 근방에서 $1$이고 $\operatorname{supp} b \subseteq U$인 $b \in C^\infty(M)$을 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (6)으로 잡는다. $f_I = b\,\omega_I$, $g_i = b\,x_i$를 $U$ 밖에서 $0$으로 늘리면 된다.

**(7).** (i) 한 자리의 벡터장 $X$가 $X_p = 0$을 만족하면 $\mathcal{T}(\dots, X, \dots)(p) = 0$임을 보이면 된다. 두 벡터장의 $p$에서의 값이 같을 때 그 차에 이것을 쓰고 자리를 하나씩 바꾸면 첫 문장이 나오기 때문이다. $m = 0$이면 $X = 0$이므로 그렇다. $m \ge 1$이면 (6)의 (iii)의 $(U, x)$와 $b$를 잡고, $U$에서 $X = \sum_i \xi_i\frac{\partial}{\partial x_i}$라 하자. $b\xi_i$와 $b\frac{\partial}{\partial x_i}$를 $0$으로 늘린 것은 $M$ 위의 매끄러운 함수와 벡터장이고 $b^2X = \sum_i (b\xi_i)\bigl(b\frac{\partial}{\partial x_i}\bigr)$이므로
$$
\begin{aligned}
&\mathcal{T}(\dots, X, \dots)(p) \\
&\ = b(p)^2\,\mathcal{T}(\dots, X, \dots)(p) \\
&\ = \sum_{i=1}^{m} b(p)\xi_i(p)\,\mathcal{T}\bigl(\dots, b\tfrac{\partial}{\partial x_i}, \dots\bigr)(p)
\end{aligned}
$$
이고 $\xi_i(p) = 0$이므로 $0$이다.

도함수로 본 벡터장과 리 괄호의 (5)에 의해 모든 $v \in T_pM$은 어떤 $X \in \mathfrak{X}(M)$의 $p$에서의 값이다. 그래서 $X_a$의 $p$에서의 값이 $v_a$일 때 $\tau_p(v_1, \dots, v_k) = \mathcal{T}(X_1, \dots, X_k)(p)$로 두면 $\tau_p$가 하나로 정해지고 자리마다 선형이며, 다른 선택은 없다. 위의 $b$가 $1$인 $p$의 근방에서 $\tau$에 좌표 접벡터를 넣은 값은 $\mathcal{T}\bigl(b\frac{\partial}{\partial x_{i_1}}, \dots, b\frac{\partial}{\partial x_{i_k}}\bigr)$이므로 매끄럽다.

(ii) $v_a = v_c$이면 $X_a = X_c$로 잡는다. (iii) 형식이면 (3)에 의해 매끄럽다. 거꾸로 $\omega(X_1, \dots, X_k)$가 모두 매끄러우면 이것은 자리마다 $C^\infty(M)$ 위에서 선형이므로 (i)의 $\tau$가 있고, $\tau = \omega$이므로 계수가 매끄럽다.
:::

## 예시와 반례

:::example[구면 위의 2-형식]
$\iota : \mathbb{S}^2 \to \mathbb{R}^3$이 포함사상이고
$$
\begin{aligned}
\sigma &= x_1\,dx_2 \wedge dx_3 + x_2\,dx_3 \wedge dx_1 \\
&\quad + x_3\,dx_1 \wedge dx_2
\end{aligned}
$$
라 합시다. $x_3 > 0$인 곳에서는 $x_1$과 $x_2$를 차트로 쓸 수 있고, $\mathbb{S}^2$에서 $x_1^2 + x_2^2 + x_3^2 = 1$을 당겨 미분하면 $dx_3 = -(x_1\,dx_1 + x_2\,dx_2)/x_3$입니다. 이것을 넣으면
$$
\begin{aligned}
\iota^*\sigma &= \frac{x_1^2 + x_2^2 + x_3^2}{x_3}\,dx_1 \wedge dx_2 \\
&= \frac{1}{x_3}\,dx_1 \wedge dx_2
\end{aligned}
$$
입니다. 계수가 $x_3 \to 0$일 때 커지는 것은 형식이 아니라 이 차트의 사정입니다. 적도의 점에서는 다른 좌표 둘을 차트로 쓰면 됩니다.
:::

:::example[차원이 낮을 때]
$m = 0$이면 $0$-형식은 아무 함수이고 $k \ge 1$인 $k$-형식은 $0$뿐입니다. $m = 1$이면 차트에서 $1$-형식은 $a\,dx_1$ 꼴이고 $2$-형식은 $0$뿐입니다. $M = \emptyset$이면 모든 $k$에서 $\Omega^k(M)$의 원소는 하나이고, 그것이 $0$입니다.
:::

:::counterexample[함수를 곱한 것이 나오지 않으면]
$\mathbb{R}$에서 $X = \xi\frac{d}{dt}$를 $\xi'$으로 보내는 사상 $\mathfrak{X}(\mathbb{R}) \to C^\infty(\mathbb{R})$는 실수 위에서 선형이지만, $fX$를 $f\xi' + f'\xi$로 보내므로 $C^\infty(\mathbb{R})$ 위에서 선형이 아닙니다. 이 사상은 $1$-형식에서 오지 않습니다. $\xi = t$이면 $0$에서 벡터장의 값이 $0$인데 $\xi'(0) = 1$입니다.
:::

## 확인 질문

:::check[$F : M \to N$이 상수 사상이면 $F^*\omega$는 무엇인가?]
모든 $p$에서 $d_pF = 0$이므로 $k \ge 1$이면 $F^*\omega = 0$입니다. $k = 0$이면 $F^*\omega = \omega \circ F$는 상수함수이고, $0$이 아닐 수 있습니다.
:::

:::check[$\omega \in \Omega^1(M)$이 모든 점에서 $0$이 아니면 $\omega = df$인 $f \in C^\infty(M)$이 있을 수 있는가? $M$이 콤팩트하고 공집합이 아니면 어떤가?]
$M = \mathbb{R}$이면 $\omega = dt$처럼 있을 수 있습니다. $M$이 콤팩트하고 공집합이 아니면 없습니다. $f$가 최댓값을 갖는 점 $p$에서는 차트로 읽은 편미분계수가 모두 $0$이어서 $d_pf = 0$이기 때문입니다.
:::
