---
title: 추상 다양체의 방향과 부피형식
title_en: "Orientation and Volume Forms on a Smooth Manifold"
aliases: ["추상 다양체의 방향", "부피형식", "부피 형식", "양의 차트", "차트의 부호", "방향을 줄 수 있는 다양체", "volume form", "orientation form", "orientable manifold", "positively oriented chart"]
kind: theorem
field: differential-geometry
msc: ["58A10", "57R99"]
level: grad
summary: "점마다 접공간의 방향을 고르되 차트에서 부호가 갑자기 바뀌지 않게 한 것을 다양체의 방향으로 정의한다. 방향은 어디서도 사라지지 않는 최고차 형식과 같은 자료이고 연결이면 없거나 둘뿐임을 증명하며, 경계와 곱의 방향을 정하고 바깥쪽 벡터장을 끼운 부피형식이 경계의 부피형식임을 보인다."
requires: [abstract-manifold-with-boundary, smooth-map-between-abstract-manifolds, smooth-partition-of-unity-on-a-manifold, tangent-space-as-derivations, tangent-bundle-of-an-abstract-manifold, constant-rank-theorem, submanifold-of-an-abstract-manifold, embedded-and-abstract-manifolds-agree, quotient-by-a-free-action, differential-form-on-a-manifold, interior-product-and-lie-derivative-of-forms, lie-group, orientation-of-a-vector-space, oriented-manifold, boundary-orientation, locally-constant-function, connected-space, unit-sphere-in-rn, intermediate-value-theorem, jacobian-matrix, manifold-with-boundary]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Orientation on manifolds; Integrals on manifolds, 10-integration.tex:77–366, 527–533, 546–564"
    checked: original
    note: "부피형식과 방향을 줄 수 있다는 것의 정의 82–85행, 부피형식이 있는 것과 야코비 행렬식이 양수인 아틀라스가 있는 것의 동치 96–163행, 연결 다양체의 방향이 둘이라는 것 172행, 방향을 지키는 미분동형 181–190행, 바깥쪽 벡터장을 끼운 부피형식 315–332행이다. 출처는 동치를 연결 다양체에서 적고 방향을 아틀라스의 동치류로 정의한다. 여기서는 점마다의 방향과 차트의 부호로 정의하고 경계가 있는 경우를 함께 다룬다. 출처의 반공간은 마지막 좌표가 0 이상인 쪽이어서 343–351행의 경계의 부호에 차원에 따른 인수가 붙고, 여기서는 첫 좌표이므로 늘 −1이다. 곱의 방향 (5)는 527–533행의 연습문제에도 쓰인다. (7)의 (ii)는 265–269행의 연습문제를 일반의 정칙값으로 적은 것이다. 예시 '구면의 부피형식'은 546–564행의 형식과, 예시 '실수 구간의 차트의 부호'는 353–356행의 구간과 같은 대상이다. 반례 '열린 뫼비우스 띠'는 254–263행의 연습문제와 같은 대상이고 같은 방법이다."
  - ref: chua-differential-geometry
    loc: "Orientation; Stokes Theorem, dg.tex:2788–2841, 3075–3099"
    checked: original
    note: "방향을 부피형식의 동치류로 정의하고 양의 차트를 다룬다. 연결 다양체의 방향이 둘이라는 것은 2816행이다. 바깥쪽 벡터를 앞에 두는 경계의 방향과 반공간의 부호는 3075–3099행이고, 구간의 두 끝점의 부호가 3097–3099행에 있다."
  - ref: benedetti-differential-topology
    loc: "2.9, Proposition 2.18, p. 59; 2.10, p. 62"
    checked: original
    note: "유클리드 공간에 놓인 다양체에서 방향을 줄 수 있다는 것을 아틀라스로 적은 명제와, 바깥쪽 법벡터를 앞에 두는 경계의 방향이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
경계가 있는 다양체, 경계, 바깥쪽 벡터는 [[abstract-manifold-with-boundary|차트로 정의한 경계가 있는 다양체]]의 것이고, 형식은 [[differential-form-on-a-manifold|다양체 위의 미분형식]], 벡터공간의 방향 $o$, $-o$, 양의 기저, 동형사상의 부호 $\operatorname{sgn}$은 [[orientation-of-a-vector-space|벡터공간의 방향]]의 것이다. $M$은 경계가 있는 $m$차원 다양체이고 $\operatorname{bdry} M = \emptyset$이어도 된다.

**차트의 부호.** $m \ge 1$이고 $p \in M$마다 $T_pM$의 방향 $o_p$를 주는 함수 $o$가 있다고 하자. 차트 $(U, x)$와 $p \in U$에 대하여 좌표 접벡터의 기저 $\bigl(\frac{\partial}{\partial x_1}\big|_p, \dots, \frac{\partial}{\partial x_m}\big|_p\bigr)$이 $o_p$의 양의 기저이면 $s_x(p) = 1$, 아니면 $s_x(p) = -1$로 두고 $s_x : U \to \{1, -1\}$을 $o$에 관한 $x$의 **부호**라 한다.

**방향.** $m \ge 1$이면, 모든 $p \in M$에 대하여 $p$를 품고 부호가 상수인 차트가 있을 때 $o$를 $M$의 **방향**(orientation)이라 한다. $m = 0$이면 점마다 $1$이나 $-1$을 주는 모든 함수가 방향이다. 방향을 하나 정한 $M$을 **방향이 있는 다양체**라 하고, 방향이 있으면 $M$에 **방향을 줄 수 있다**(orientable)고 한다. 부호가 모든 점에서 $1$인 차트를 **양의 차트**라 한다. 점마다 $-o_p$를 주는 함수를 $-o$로 쓴다.

**부피형식.** 모든 $p \in M$에서 $\mu_p \ne 0$인 $\mu \in \Omega^m(M)$을 $M$의 **부피형식**(volume form)이라 한다. $\mu$가 부피형식이면 $m \ge 1$일 때 $\mu_p(v_1, \dots, v_m) > 0$인 기저가 양의 기저인 $T_pM$의 방향을, $m = 0$일 때 $\mu(p)$의 부호를 $o^\mu_p$라 한다. 방향 $o$가 있을 때 $o^\mu = o$인 부피형식 $\mu$를 $o$의 **양의 부피형식**이라 한다.

다음이 성립한다.

1. (차트의 부호) $o$가 $M$의 방향이고 $m \ge 1$이라 하자.
   - (i) 모든 차트 $(U, x)$에서 $s_x$는 [[locally-constant-function|국소 상수 함수]]이다. 두 차트 $(U, x)$, $(V, y)$에 대하여 $U \cap V$에서
     $$
     s_x = s_y \cdot \operatorname{sgn} \det\Bigl[\frac{\partial y_i}{\partial x_j}\Bigr]
     $$
     이다.
   - (ii) $m \ge 2$이거나 $p \notin \operatorname{bdry} M$이면 $p$를 품는 양의 차트가 있다. $m = 1$이고 $p \in \operatorname{bdry} M$이면 $p$를 품는 모든 차트의 $p$에서의 부호가 같다.
2. (부피형식)
   - (i) $\mu$가 부피형식이면 $o^\mu$는 $M$의 방향이고, 모든 $\omega \in \Omega^m(M)$은 $f \in C^\infty(M)$ 하나에 대하여 $\omega = f\mu$이다. 부피형식 $\mu$, $f\mu$가 같은 방향을 정하는 것은 정확히 $f$가 모든 점에서 양수일 때이다.
   - (ii) 모든 방향 $o$에 양의 부피형식이 있다. 따라서 $M$에 방향을 줄 수 있는 것은 정확히 $M$에 부피형식이 있을 때이다.
   - (iii) $m \ge 1$이고 $M$의 어떤 아틀라스에서 모든 좌표 바꾸기의 [[jacobian-matrix|야코비 행렬]]의 행렬식이 모든 점에서 양수이면, 그 차트가 모두 양의 차트인 방향이 꼭 하나 있다.
3. (방향의 개수) $o$가 방향이면 $-o$도 방향이다. $M$이 [[connected-space|연결]]이고 두 방향이 한 점에서 같으면 모든 점에서 같다. 따라서 공집합이 아닌 연결 다양체의 방향은 없거나 정확히 둘이다.
4. (경계의 방향) $m \ge 1$이고 $o$가 $M$의 방향이라 하자. $p \in \operatorname{bdry} M$에서 바깥쪽 벡터 $\nu \in T_pM$을 잡고, $m \ge 2$이면 $(\nu, w_1, \dots, w_{m-1})$이 $T_pM$의 양의 기저인 $(w_1, \dots, w_{m-1})$을 양의 기저로 하는 $T_p\operatorname{bdry} M$의 방향을, $m = 1$이면 $\nu$가 양의 기저일 때 $1$, 아닐 때 $-1$을 $o^\partial_p$라 한다.
   - (i) $o^\partial$는 $\nu$에 따르지 않고 $\operatorname{bdry} M$의 방향이다. 따로 말하지 않으면 경계에는 이 방향을 준다. $M$의 차트 $(U, x)$의 부호가 $s_x$이면 $p \in U \cap \operatorname{bdry} M$에서 $x^\partial$의 부호는 $-s_x(p)$이다. $m = 1$이면 $o^\partial_p = -s_x(p)$라는 뜻이다.
   - (ii) $X \in \mathfrak{X}(M)$이 모든 경계점에서 바깥쪽이고 $\mu$가 $M$의 양의 부피형식이면 $j^*(X \lrcorner \mu)$는 $\operatorname{bdry} M$의 양의 부피형식이다. $j : \operatorname{bdry} M \to M$은 포함사상이다.
5. (곱) $K$가 경계가 없는 $k$차원 다양체이고 $M$과 $K$에 방향이 있다고 하자. 사영을 $\pi : M \times K \to M$, $\rho : M \times K \to K$라 하고, $\mu$, $\nu$가 양의 부피형식이면 $\pi^*\mu \wedge \rho^*\nu$는 $M \times K$의 부피형식이며, 그것이 정하는 방향은 $\mu$, $\nu$에 따르지 않는다. 이것을 **곱의 방향**이라 한다. $s_{x \times y}(p, q) = s_x(p)s_y(q)$이고, $\operatorname{bdry}(M \times K) = \operatorname{bdry} M \times K$의 경계의 방향은 곱의 방향이다. 특히 $[0, 1]$에 표준 방향을 주면 $[0, 1] \times K$의 경계의 방향은 $\{1\} \times K$에서 $K$의 방향, $\{0\} \times K$에서 그 반대 방향이다.
6. (미분의 부호) $M$, $N$이 방향이 있는 $m$차원 다양체이고 $F : M \to N$이 [[smooth-map-between-abstract-manifolds|국소 미분동형]]이라 하자. $p$를 $\operatorname{sgn} d_pF$로 보내는 함수는 국소 상수 함수이다. 늘 $1$이면 $F$가 **방향을 지킨다**, 늘 $-1$이면 **방향을 뒤집는다**고 한다. $F$가 방향을 지키는 것은 정확히 $N$의 어떤(따라서 모든) 양의 부피형식 $\mu$에 대하여 $F^*\mu$가 $M$의 양의 부피형식일 때이다. $M$에 방향이 주어지지 않았으면 $F$가 방향을 지키는 $M$의 방향이 꼭 하나 있다. $F$가 방향을 지키는 미분동형이면 $F$를 줄인 $\operatorname{bdry} M \to \operatorname{bdry} N$도 방향을 지킨다.
7. (방향을 줄 수 있는 것)
   - (i) 경계가 없고 [[tangent-bundle-of-an-abstract-manifold|평행화 가능]]한 다양체에는 방향을 줄 수 있다. 특히 모든 [[lie-group|리 군]]에 방향을 줄 수 있다.
   - (ii) $M$, $N$이 경계가 없는 다양체이고 $F : M \to N$이 매끄러우며 $c \in N$이 [[submanifold-of-an-abstract-manifold|정칙값]]이라 하자. $M$에 방향을 줄 수 있으면 부분다양체 $F^{-1}(\{c\})$에도 줄 수 있다.
8. (ℝᴺ 안의 다양체와의 일치) $M \subseteq \mathbb{R}^N$이 [[embedded-and-abstract-manifolds-agree|ℝᴺ 안의 다양체와의 일치]]의 다양체이면, 그 명제의 동형사상 $\kappa_p$로 옮길 때 위의 방향은 [[oriented-manifold|방향이 있는 다양체]]의 방향과 같다. $n \ge 0$일 때 [[unit-sphere-in-rn|단위구면]] $\mathbb{S}^n$의 **표준 방향**은 $\mathbb{R}^{n+1}$의 표준 방향을 준 닫힌 공의 경계의 방향이고, [[boundary-orientation|경계의 방향]]의 것과 같다.
:::

:::english
An **orientation** of a manifold $M$ with (possibly empty) boundary assigns to each $p$ an orientation of $T_pM$ such that each point lies in a chart whose **sign** $s_x$ is constant; here $s_x(p) = 1$ if the coordinate basis is positive at $p$ and $-1$ otherwise. In dimension $0$ any assignment of signs is an orientation. A **volume form** is a nowhere vanishing $m$-form.

1. (Signs of charts) Signs are locally constant and change by the sign of the Jacobian determinant. Positive charts exist around $p$ if $m \ge 2$ or $p \notin \operatorname{bdry} M$; for $m = 1$ all charts have the same sign at a boundary point.
2. (Volume forms) A volume form determines an orientation, every orientation arises this way, and every $m$-form is $f\mu$ for a unique smooth $f$. An atlas with positive Jacobian determinants determines an orientation.
3. (Number) A nonempty connected manifold has no orientation or exactly two.
4. (Boundary) Putting an outward vector first defines an orientation of $\operatorname{bdry} M$, for which $x^\partial$ has sign $-s_x$. If $X$ is outward along the boundary and $\mu$ is a positive volume form, then $j^*(X \lrcorner \mu)$ is a positive volume form.
5. (Products) $\pi^*\mu \wedge \rho^*\nu$ defines the product orientation, and $\operatorname{bdry}(M \times K) = \operatorname{bdry} M \times K$ as oriented manifolds.
6. (Local diffeomorphisms) The sign of $d_pF$ is locally constant. $F$ preserves orientation exactly when it pulls positive volume forms back to positive volume forms, and then, if $F$ is a diffeomorphism, it does so on the boundary.
7. (Examples) Parallelizable manifolds, in particular Lie groups, and preimages of regular values in orientable manifolds are orientable.
8. (Agreement) For submanifolds of $\mathbb{R}^N$ this is the earlier notion, and the standard orientation of $\mathbb{S}^n$ is the boundary orientation of the ball.
:::

## 직관

접공간마다 방향은 둘입니다. 점마다 아무렇게나 고르면 쓸모가 없으므로, 가까운 점들의 방향이 서로 맞아야 합니다. 맞는지는 차트 하나로 봅니다. 차트의 좌표 방향들을 기준으로 재어 부호가 갑자기 바뀌지 않으면 됩니다.

부피형식은 같은 일을 수 하나로 합니다. $m$차원 벡터공간 위의 $0$이 아닌 $m$-교대형식은 기저마다 양수이거나 음수를 주므로 방향을 정합니다. 거꾸로 방향이 있으면 차트마다 부호를 맞춘 $\pm dx_1 \wedge \dots \wedge dx_m$을 단위분할로 섞습니다. 부호가 맞아 있으므로 섞어도 지워지지 않습니다. 이 걸음에서 방향이 쓰입니다.

양의 차트들로 덮는 것을 방향의 정의로 삼기도 합니다. 그러면 $1$차원에서 경계가 있을 때 조심해야 합니다. $[0, 1]$의 두 끝점에서 차트는 모두 안쪽으로 커지는 좌표이므로 하나는 부호가 $1$이고 다른 하나는 $-1$입니다. 그래서 여기서는 부호가 $-1$인 차트도 버리지 않고 부호를 적어 둡니다.

## 증명

:::idea
두 차트의 부호의 비는 야코비 행렬식의 부호이고, 이것은 $0$이 되지 않는 연속함수의 부호이므로 국소 상수이다. 나머지는 차트 하나에서 좌표 접벡터의 기저로 부호를 읽는다.
:::

:::hint
반공간의 경계에서 바깥쪽은 $-\frac{\partial}{\partial x_1}$이다. $(-e_1, e_2, \dots, e_m)$은 $\mathbb{R}^m$의 양의 기저인가?
:::

:::proof
**(1).** (i) [[tangent-space-as-derivations|도함수로 정의한 접공간]]의 (4)에 의해 $\frac{\partial}{\partial x_j} = \sum_i \frac{\partial y_i}{\partial x_j}\frac{\partial}{\partial y_i}$이므로 벡터공간의 방향의 (1)에 의해 진술의 식이 성립한다. 야코비 행렬식은 $0$이 되지 않는 연속함수이므로 그 부호는 국소 상수이다. $p \in U$마다 부호가 상수인 차트 $(V, y)$가 있으므로 $s_x$는 $p$의 근방에서 상수이다.

(ii) $(U, x)$가 $p$를 품는 차트이고 $s_x$가 $U$에서 상수이게 줄였다고 하자. $s_x = -1$일 때, $m \ge 2$이면 $x_m$의 부호를 바꾼다. 이것은 $\mathbb{H}^m$을 $\mathbb{H}^m$으로 보내므로 차트이고 부호는 $1$이다. $m = 1$이고 $p \notin \operatorname{bdry} M$이면 $U$를 $M - \operatorname{bdry} M$으로 줄이고 $x_1$의 부호를 바꾼다. $m = 1$이고 $p \in \operatorname{bdry} M$이면 $p$를 품는 모든 차트에서 $\frac{\partial}{\partial x_1}\big|_p$는 안쪽 벡터이므로 서로 양수배이다.

**(2).** (i) $m = 0$이면 분명하다. $m \ge 1$이고 차트에서 $\mu = a\,dx_1 \wedge \dots \wedge dx_m$이면 $a$는 $0$이 되지 않는 연속함수이고 $x$의 부호는 $a$의 부호이다. 그래서 $o^\mu$는 방향이다. 다양체 위의 미분형식의 (1)의 (i)에 의해 $\operatorname{Alt}^m(T_pM)$은 $1$차원이므로 $\omega_p = f(p)\mu_p$인 수 $f(p)$가 하나 있고, $f$는 차트에서 계수의 비이므로 매끄럽다. 마지막 문장은 분명하다.

(ii) $m = 0$이면 $\mu = o$로 둔다. $m \ge 1$이라 하자. $M = \emptyset$이면 분명하다. 아니면 번호를 붙인 아틀라스 $(U_k, x_k)$, $k \in \kappa \subseteq \mathbb{N}$을 잡고, [[smooth-partition-of-unity-on-a-manifold|단위분할]]의 (2)의 (ii)로 $\operatorname{supp} \rho_k \subseteq U_k$인 단위분할 $(\rho_k)_{k \in \kappa}$를 잡는다. $s_{x_k}$는 (1)에 의해 매끄러운 함수이므로
$$
\mu = \sum_{k \in \kappa} \rho_k\,s_{x_k}\,d(x_k)_1 \wedge \dots \wedge d(x_k)_m
$$
은 국소 유한한 합이고 $\Omega^m(M)$의 원소이다. $(v_1, \dots, v_m)$이 $o_p$의 양의 기저이면 $p \in U_k$인 모든 $k$에서 $s_{x_k}(p)\,(d(x_k)_1 \wedge \dots \wedge d(x_k)_m)(v_1, \dots, v_m) > 0$이다. $\rho_k(p) \ge 0$이고 합이 $1$이므로 $\mu_p(v_1, \dots, v_m) > 0$이다.

(iii) $p$를 품는 그 아틀라스의 차트로 $T_pM$의 방향을 정하면 (1)의 (i)의 식에 의해 차트에 따르지 않고, 그 차트들의 부호는 $1$이다.

**(3).** 첫 문장은 정의에서 나온다. 두 방향이 같은 점 전체와 다른 점 전체는, $m \ge 1$이면 (1)에 의해 모두 열린집합이다. $m = 0$이고 연결이면 $M$은 한 점 이하이다.

**(4).** (i) $(U, x)$가 $p$를 품는 차트이면 $\nu = -c\frac{\partial}{\partial x_1}\big|_p + w$이고 $c > 0$, $w \in T_p\operatorname{bdry} M$이다. 벡터공간의 방향의 (2)에 의해 $\nu$를 $-\frac{\partial}{\partial x_1}\big|_p$로 바꾸어도 기저의 방향은 같다. 그래서 $o^\partial_p$는 $\nu$에 따르지 않는다. $\bigl(-\frac{\partial}{\partial x_1}, \frac{\partial}{\partial x_2}, \dots, \frac{\partial}{\partial x_m}\bigr)$은 부호가 $-s_x(p)$인 기저이고, $T_p\operatorname{bdry} M$에서 $\frac{\partial}{\partial x_2}, \dots, \frac{\partial}{\partial x_m}$은 $x^\partial$의 좌표 접벡터이므로 $x^\partial$의 부호는 $-s_x$를 제한한 것이다. 이것은 국소 상수이므로 $o^\partial$는 방향이다. $m = 1$일 때도 $\nu$와 $-\frac{\partial}{\partial x_1}$은 양수배이므로 같다.

(ii) $(w_1, \dots, w_{m-1})$이 $T_p\operatorname{bdry} M$의 양의 기저이면 $(X \lrcorner \mu)_p(w_1, \dots, w_{m-1}) = \mu_p(X_p, w_1, \dots, w_{m-1}) > 0$이다. $m = 1$이면 $\mu_p(X_p)$의 부호가 $o^\partial_p$이다.

**(5).** $m, k \ge 1$이라 하자. $\pi^*\mu \wedge \rho^*\nu$의 $x \times y$에 관한 계수는 $\mu$와 $\nu$의 계수의 곱이므로 부피형식이고, 그 부호가 $s_xs_y$이므로 방향은 $\mu$, $\nu$에 따르지 않는다. $m = 0$이거나 $k = 0$이면 한쪽이 부호만 있는 함수이고 같은 말이 성립한다. 경계에서 $\pi$의 미분이 바깥쪽 벡터인 벡터는 바깥쪽이다. $m \ge 1$이면 (4)의 (i)에 의해 $(x \times y)^\partial$의 부호는 $-s_xs_y$이고, 이것은 $x^\partial \times y$의 곱의 방향에 관한 부호이다. 마지막 문장은 $[0, 1]$의 차트 $1 - t$와 $t$의 부호가 $-1$과 $1$인 데서 나온다.

**(6).** $m = 0$이면 모든 함수가 국소 상수이다. $m \ge 1$이면 $\operatorname{sgn} d_pF$는 $s_x(p)\,s_y(F(p))$에 $y \circ F \circ x^{-1}$의 야코비 행렬식의 부호를 곱한 것이므로 국소 상수이다. $(F^*\mu)_p(v_1, \dots, v_m) = \mu_{F(p)}(d_pF(v_1), \dots, d_pF(v_m))$이므로 부피형식에 관한 말이 나온다. $M$에 방향이 없으면 $F^*\mu$가 정하는 방향을 준다. 방향을 지킨다는 것은 점마다의 조건이므로 이것뿐이다. $F$가 미분동형이면 경계점에서 바깥쪽 벡터를 바깥쪽 벡터로 보낸다. $N$의 차트 $y$에 대하여 $y \circ F$가 $M$의 차트이고 $v(y_1 \circ F) = d_pF(v)(y_1)$이기 때문이다. 그래서 경계의 방향도 지킨다.

**(7).** (i) 접다발의 (5)에 의해 모든 점에서 기저를 이루는 벡터장 $E_1, \dots, E_m$이 있다. 이 기저가 양의 기저인 방향을 주면 차트의 부호는 성분의 행렬식의 부호이므로 국소 상수이다. 리 군은 차원이 $1$ 이상이면 리 군과 그 리 대수의 (1)에 의해 평행화 가능하고, $0$차원이면 언제나 방향이 있다.

(ii) $S = F^{-1}(\{c\})$라 하고 $M$의 방향 $o$와 $T_cN$의 방향 하나를 정한다. $S = \emptyset$이거나 $S$의 차원이 $0$이면 분명하고, $N$의 차원 $n$이 $0$이면 $S$는 $M$의 열린 부분집합이다. $m > n \ge 1$이라 하자. 벡터공간의 방향의 (6)은 $T_pS = \ker d_pF$의 방향을 정한다. $p \in S$에서 [[constant-rank-theorem|계수 정리]]의 (1)과 (2)에 의해 $F$를 $u \to (u_1, \dots, u_n)$으로 읽는 차트 $(U, x)$, $(V, y)$가 있고, $U$를 줄여 $s_x$가 상수라 해도 된다. $U \cap S$의 점에서 $\frac{\partial}{\partial x_{n+1}}, \dots, \frac{\partial}{\partial x_m}$은 $T_pS$의 기저이고, 뒤에 $\frac{\partial}{\partial x_1}, \dots, \frac{\partial}{\partial x_n}$을 붙인 기저의 부호는 $(-1)^{n(m-n)}s_x$이다. 뒤의 $n$개의 상은 늘 $T_cN$의 같은 기저이다. 그래서 $(x_{n+1}, \dots, x_m)$을 $S$의 차트로 본 것의 부호는 $U \cap S$에서 상수이고, 이 방향들은 $S$의 방향이다.

**(8).** $m = 0$이면 분명하다. $m \ge 1$이면 일치 명제의 (2)의 (ii)와 (3)에 의해 $M$의 차트 $x$는 국소 매개화 $\psi = x^{-1}$의 역이고 $\frac{\partial}{\partial x_i}\big|_p$는 $\kappa_p$로 $D\psi(x(p))e_i$에 대응한다. 부호가 상수인 차트로 덮인다는 것은 방향이 있는 다양체의 (2)의 (i)과 (iii)에 의해 그 항목의 방향이라는 것과 같다. 경계의 방향은 두 곳에서 모두 바깥쪽 벡터를 맨 앞에 두어 정하고, 차트로 정의한 경계가 있는 다양체의 (6)과 [[manifold-with-boundary|경계가 있는 다양체]]의 (8)에 의해 닫힌 공의 바깥쪽 벡터가 같다.
:::

## 예시와 반례

:::example[구면의 부피형식]
$n \ge 1$이고 닫힌 공 $C(0, 1) \subseteq \mathbb{R}^{n+1}$에 표준 방향과 $\mu = dx_1 \wedge \dots \wedge dx_{n+1}$을 줍니다. $X_x = \sum_i x_i\frac{\partial}{\partial x_i}$는 경계에서 바깥쪽이므로 (4)에 의해 $j^*(X \lrcorner \mu)$는 $\mathbb{S}^n$의 양의 부피형식입니다. 점 $x$에서 $w_1, \dots, w_n$에 주는 값은 $\det[x\ w_1\ \cdots\ w_n]$입니다. $n = 1$이면 $x\,dy - y\,dx$를 원에 제한한 것이고, 양의 방향은 시계 반대 방향입니다.
:::

:::example[실수 구간의 차트의 부호]
$[0, 1]$에 표준 방향을 주면 $t$가 커지는 쪽이 양의 기저입니다. $0$ 근방의 차트 $t$의 부호는 $1$, $1$ 근방의 차트 $1 - t$의 부호는 $-1$입니다. (4)에 의해 경계의 방향은 $0$에서 $-1$, $1$에서 $1$입니다. $1$을 품는 양의 차트는 없습니다.
:::

:::counterexample[열린 뫼비우스 띠]
$\mathbb{Z}$가 $\mathbb{R}^2$에 $n \cdot (x, y) = (x + n, (-1)^ny)$로 작용하면 $n \ne 0$일 때 점은 $1$ 이상 움직이므로 [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 (5)에 의해 몫 $B$는 $2$차원 다양체이고 몫사상 $q$는 국소 미분동형입니다. $B$에는 방향을 줄 수 없습니다.

부피형식 $\mu \in \Omega^2(B)$가 있다고 하고 $q^*\mu = f\,dx \wedge dy$라 합시다. $f$는 $0$이 되지 않습니다. $\sigma(x, y) = (x + 1, -y)$는 $q \circ \sigma = q$를 만족하므로 $\sigma^*(q^*\mu) = q^*\mu$이고, $\sigma^*(dx \wedge dy) = -dx \wedge dy$이므로 $f(x + 1, -y) = -f(x, y)$입니다. 그러면 $f(0, 0)$과 $f(1, 0)$의 부호가 반대이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 그 사이에서 $f$가 $0$이 되어 모순입니다.
:::

## 확인 질문

:::check[연결 성분이 세 개인 다양체의 모든 성분에 방향을 줄 수 있으면 방향은 모두 몇 개인가?]
$2^3 = 8$개입니다. 성분은 열린집합이므로 성분마다 방향을 따로 고를 수 있고, 성분마다 (3)에 의해 둘씩입니다.
:::

:::check[$M$의 방향을 반대로 바꾸면 경계의 방향은 어떻게 되는가? $M$을 경계가 있는 다른 차트로 덮으면 달라지는가?]
경계의 방향도 반대가 됩니다. $x^\partial$의 부호가 $-s_x$인데 $s_x$의 부호가 모두 바뀌기 때문입니다. 차트를 바꾸는 것은 영향이 없습니다. 정의에 쓰인 것은 바깥쪽 벡터와 $T_pM$의 방향뿐입니다.
:::
