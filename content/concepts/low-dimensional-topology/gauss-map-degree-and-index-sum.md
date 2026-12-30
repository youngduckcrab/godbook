---
title: 가우스 사상의 차수와 지표의 합
title_en: "The Degree of the Gauss Map and the Index Sum"
aliases: ["초곡면의 가우스 사상", "가우스 사상의 차수", "degree of the Gauss map", "Gauss map of a hypersurface"]
kind: theorem
field: low-dimensional-topology
msc: ["57R25", "55M25", "53A07"]
level: undergrad
summary: "ℝⁿ 안의 콤팩트 초곡면의 점을 그 점의 단위 법벡터로 보내는 사상을 가우스 사상이라 한다. 초곡면의 차원이 짝수이면 지표합은 가우스 사상의 차수의 두 배이고, 홀수이면 0 이다. 한 방향 a 를 접공간에 사영한 접벡터장의 영점이 법벡터가 a 이거나 −a 인 점이라는 것에서 나온다."
requires: [oriented-manifold, brouwer-degree, poincare-hopf-theorem, tangent-vector-field-on-a-manifold, compact-space, unit-sphere-in-rn, boundary-orientation, sphere-is-simply-connected, smooth-manifold-examples, determinant-and-trace-of-linear-map, orientation-of-a-vector-space, differentiation-rules-in-rn, sard-theorem-for-manifolds, regular-value-of-a-smooth-map, brouwer-degree-examples, components-of-a-manifold, jordan-brouwer-separation-theorem]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§14.7, Corollary 14.9 와 14.10, p. 244–245"
    checked: original
    note: "출처의 Corollary 14.10 은 'Let X be an oriented hypersurface of' ℝᵏ 로 시작하고 χ(X) = 2 deg(g_X) 라고 적으며, 관 근방의 경계가 방향이 반대인 X 두 벌이라는 것에서 얻는다. 14장은 다양체가 콤팩트이고 연결이며 방향이 있다고 가정하지만 차원에 대한 조건은 적지 않는다. X 의 차원이 홀수이면 χ(X) = 0 이지만 가우스 사상의 차수는 0 이 아닐 수 있다. 반례 '평면의 원에서는 두 배의 식이 틀린다'가 그런 경우이다. (3)은 두 경우를 함께 적은 식이다. 이 항목의 증명은 관 근방의 경계 대신 한 방향 a 의 사영으로 얻은 접벡터장의 영점을 센다."
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, F Normal vector and orientation, p.88, first-order.tex:311–321; 10 Curvatures, D Shape operator, p.94, surfaces-curvature.tex:185–216"
    checked: original
    note: "공간 안의 방향이 있는 곡면의 단위 법벡터장을 구면으로 가는 사상으로 보아 가우스 사상이라 하고(p.88), 곡면의 접평면과 그 상에서의 구면의 접평면이 같은 부분공간이므로 그 미분을 접평면에서 자기 자신으로 가는 선형사상으로 본다(p.94). (1)의 앞부분과 같은 내용이다."
  - ref: martelli-geometric-topology
    loc: "9.2.4 Alexander theorem, Exercise 9.2.8, Lemma 9.2.9, p.275"
    checked: original
    note: "공간 안의 닫힌 곡면 위의 높이 함수의 임계점이 비퇴화인 것은 정확히 가우스 사상의 정칙점일 때임을 보이라는 연습문제이다. 이어지는 증명은 높이의 방향 v 에 대해 가우스 사상의 v 의 역상을 임계점의 집합으로 쓴다. (2)는 높이 함수 대신 그 방향의 사영으로 얻은 접벡터장의 영점으로 같은 것을 말하고, a 와 −a 의 역상을 모두 센다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
연속 단위 법벡터장 $\nu$와 그것이 정하는 방향 $o^\nu$는 [[oriented-manifold|방향이 있는 다양체]]의 (6)의 것이고, 브라우어 차수 $\deg$는 [[brouwer-degree|브라우어 차수]], 지표합 $I(M)$은 [[poincare-hopf-theorem|지표의 합은 벡터장에 따르지 않는다]], 비퇴화 영점과 지표 $\operatorname{ind}_p$, 접벡터장 $v_a(p) = \operatorname{proj}_{T_pM}a$는 [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 것이다. $n \ge 2$는 정수이고, $M \subseteq \mathbb{R}^n$은 [[compact-space|콤팩트]] $n - 1$차원 다양체이며, $\nu$는 $M$의 연속 단위 법벡터장이다. $M$은 연결이 아니어도 되고 공집합이어도 된다. 방향이 있는 다양체의 (6)에 의해 $\nu$는 매끄럽다. $\nu$를 [[unit-sphere-in-rn|단위구면]]으로 가는 매끄러운 사상 $\nu : M \to \mathbb{S}^{n-1}$로 본 것을 초곡면 $M$의 **가우스 사상**이라 한다. $M$에는 $o^\nu$를, $\mathbb{S}^{n-1}$에는 [[boundary-orientation|경계의 방향]]의 (5)의 표준 방향을 준다. 다음이 성립한다.

1. (같은 접공간) $p \in M$이면 $T_pM$과 $T_{\nu(p)}\mathbb{S}^{n-1}$은 방향까지 같은 부분공간이다. 따라서 $d_p\nu$를 $T_pM$에서 자기 자신으로 가는 선형사상으로 보면, $p$가 $\nu$의 정칙점인 것은 정확히 $\det d_p\nu \ne 0$일 때이고, 이때 $\operatorname{sgn} d_p\nu$는 $\det d_p\nu$의 부호이다.
2. (한 방향의 사영의 영점) $a \in \mathbb{S}^{n-1}$이라 하자. 모든 $p \in M$에서 $v_a(p) = a - \langle a, \nu(p) \rangle\,\nu(p)$이다. $p$가 $v_a$의 영점인 것은 정확히 $\nu(p) = a$이거나 $\nu(p) = -a$일 때이다. $p$가 영점이면 모든 $h \in T_pM$에서
   $$
   d_pv_a(h) = -\langle a, \nu(p) \rangle\,d_p\nu(h)
   $$
   이다. 영점 $p$가 비퇴화 영점인 것은 정확히 $p$가 $\nu$의 정칙점일 때이고, 이때
   - (i) $\nu(p) = a$이면 $\operatorname{ind}_p(v_a) = (-1)^{n-1} \operatorname{sgn} d_p\nu$,
   - (ii) $\nu(p) = -a$이면 $\operatorname{ind}_p(v_a) = \operatorname{sgn} d_p\nu$

   이다.
3. (가우스 사상의 차수) $I(M) = \bigl(1 + (-1)^{n-1}\bigr)\deg \nu$이다. 곧 $M$의 차원 $n - 1$이 짝수이면 $I(M) = 2\deg \nu$이고, 홀수이면 $I(M) = 0$이다.
4. (따름) $n$이 홀수라 하자.
   - (i) $I(M)$은 짝수이고, $\deg \nu = \tfrac{1}{2}I(M)$은 $M$의 연속 단위 법벡터장 $\nu$를 고르는 데 따르지 않는다.
   - (ii) $M' \subseteq \mathbb{R}^n$도 콤팩트 $n - 1$차원 다양체이고 $\nu'$이 $M'$의 연속 단위 법벡터장이며 매끄러운 미분동형 $M \to M'$이 있으면 $\deg \nu' = \deg \nu$이다.
   - (iii) $\deg \nu \ne 0$이면 $M$ 위의 모든 연속 접벡터장에 영점이 있다.
:::

:::english
Let $n \ge 2$, let $M \subseteq \mathbb{R}^n$ be a compact $(n-1)$-manifold with a continuous unit normal field $\nu$, oriented by $\nu$, and regard $\nu$ as the Gauss map $M \to \mathbb{S}^{n-1}$.

1. $T_pM$ and $T_{\nu(p)}\mathbb{S}^{n-1}$ are the same oriented subspace, so $\operatorname{sgn} d_p\nu$ is the sign of $\det d_p\nu$ at regular points.
2. For $a \in \mathbb{S}^{n-1}$ the zeros of $v_a$ are the points with $\nu(p) = \pm a$, and there $d_pv_a = -\langle a, \nu(p) \rangle\,d_p\nu$. A zero is nondegenerate if and only if $p$ is a regular point of $\nu$; its index is $(-1)^{n-1}\operatorname{sgn} d_p\nu$ if $\nu(p) = a$ and $\operatorname{sgn} d_p\nu$ if $\nu(p) = -a$.
3. $I(M) = (1 + (-1)^{n-1})\deg \nu$: this is $2\deg \nu$ if $\dim M$ is even and $0$ if it is odd.
4. If $n$ is odd, $I(M)$ is even, $\deg \nu$ does not depend on the choice of $\nu$ or on the embedding, and $\deg \nu \ne 0$ forces every continuous tangent field on $M$ to have a zero.
:::

## 직관

곡면의 점마다 서서 바깥쪽으로 곧게 세운 막대가 하늘의 어느 쪽을 가리키는지 적는다고 합시다. 막대의 방향은 단위구면의 점이므로, 곡면에서 구면으로 가는 사상이 생깁니다. 이것이 가우스 사상입니다. 둥근 공이라면 모든 방향이 꼭 한 번씩 나옵니다. 도넛이라면 바깥쪽 둘레의 점과 안쪽 구멍의 점이 같은 방향을 가리켜 똑바로 위와 아래를 뺀 방향마다 두 번씩 나오고, 구멍 쪽에서는 부호가 반대여서 서로 지워집니다.

이제 똑바로 위 방향 $a$로 부는 바람을 곡면에 사영합니다. 바람개비가 멎는 곳은 막대가 $a$나 $-a$를 가리키는 점입니다. 그러니 이 접벡터장의 영점의 지표를 더하는 일은, 가우스 사상에서 $a$ 위의 점과 $-a$ 위의 점을 부호를 붙여 세는 일과 거의 같습니다. 양쪽이 각각 가우스 사상의 차수를 주므로 합은 차수의 두 배입니다. 다만 $a$ 위의 점에서는 접벡터장의 미분에 $-1$이 붙어, 차원이 홀수이면 두 몫의 부호가 반대가 되고 합이 $0$입니다.

구부리고 부풀려도 변하지 않는 수 $I(M)$과, 공간 안에 놓인 모양에서 읽는 막대의 방향이 이 식으로 이어집니다. 짝수 차원의 초곡면을 공간 안에 아무리 다르게 놓아도 가우스 사상의 차수는 같습니다.

## 증명

:::idea
$v_a(p) = a - \langle a, \nu(p) \rangle\,\nu(p)$를 영점에서 미분하면 $-\langle a, \nu(p) \rangle\,d_p\nu$만 남는다. $\nu$와 $-\nu$ 모두의 정칙값 $a$를 잡아 영점을 $\nu(p) = a$인 것과 $\nu(p) = -a$인 것으로 나누어 센다.
:::

:::hint
영점 $p$에서 $\langle a, d_p\nu(h) \rangle$는 왜 $0$인가? $a$는 $\nu(p)$의 배수이다.
:::

:::hint
$-a$가 $\nu$의 정칙값이라는 것을 $-\nu$로 바꾸어 말하면 어떻게 되는가?
:::

:::proof
$n \ge 2$이므로 $\mathbb{S}^{n-1}$은 공집합이 아닌 연결 다양체이고([[sphere-is-simply-connected|구면의 단일연결]]의 (1)) $\deg \nu$가 정해진다. $M = \emptyset$이면 $\deg \nu = 0 = I(M)$이고 모든 주장이 분명하다.

**(1).** $\nu(p)$는 $T_pM$의 모든 벡터와 직교하고 두 공간의 차원은 모두 $n - 1$이므로
$$
\begin{aligned}
&T_pM = \{h \in \mathbb{R}^n : \langle \nu(p), h \rangle = 0\} \\
&\quad = T_{\nu(p)}\mathbb{S}^{n-1}
\end{aligned}
$$
이다([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)). $o^\nu$의 정의에 의해 $(w_1, \dots, w_{n-1})$이 $T_pM$의 양의 기저인 것은 정확히 $\det[\nu(p) \; w_1 \; \cdots \; w_{n-1}] > 0$일 때이고, 이것은 $\mathbb{S}^{n-1}$의 표준 방향의 조건이기도 하다. $d_p\nu$는 이 공간에서 자기 자신으로 가는 선형사상이므로 전사인 것은 정확히 $\det d_p\nu \ne 0$일 때이고([[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 (4)), 두 쪽의 방향이 같으므로 부호는 행렬식의 부호이다([[orientation-of-a-vector-space|벡터공간의 방향]]의 (5)의 (iii)).

**(2).** $a - \langle a, \nu(p) \rangle\,\nu(p)$는 (1)에 의해 $T_pM$에 들고, $a$에서 이것을 뺀 $\langle a, \nu(p) \rangle\,\nu(p)$는 $T_pM$과 직교한다. 따라서 $v_a(p) = \operatorname{proj}_{T_pM}a$는 이 벡터이다. $v_a(p) = 0$이면 $a = \langle a, \nu(p) \rangle\,\nu(p)$이고 $a$와 $\nu(p)$의 노름이 모두 $1$이므로 $\nu(p) = a$이거나 $\nu(p) = -a$이다. 거꾸로 이때 $v_a(p) = 0$이다.

$h \in T_pM$이면 곱의 미분([[differentiation-rules-in-rn|전미분의 규칙]]의 (4))에 의해
$$
\begin{aligned}
d_pv_a(h) = {}&-\langle a, d_p\nu(h) \rangle\,\nu(p) \\
&- \langle a, \nu(p) \rangle\,d_p\nu(h)
\end{aligned}
$$
이다. $p$가 영점이면 $a$는 $\nu(p)$이거나 $-\nu(p)$이고 $d_p\nu(h) \in T_pM$은 $\nu(p)$와 직교하므로 첫 항은 $0$이다. 이것이 미분의 식이다.

$\nu(p) = a$이면 $d_pv_a = -d_p\nu$이고 $\det d_pv_a = (-1)^{n-1}\det d_p\nu$이다. $\nu(p) = -a$이면 $d_pv_a = d_p\nu$이다. 어느 쪽에서나 $\det d_pv_a \ne 0$인 것은 정확히 $\det d_p\nu \ne 0$일 때이다. [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (3)의 (iii)과 (1)이 나머지를 준다.

**(3).** [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (5)에 의해 $\nu$와 $-\nu : M \to \mathbb{S}^{n-1}$ 모두의 정칙값 $a \in \mathbb{S}^{n-1}$이 있다. $x$를 $-x$로 보내는 사상은 $\mathbb{S}^{n-1}$의 매끄러운 미분동형이므로 $-a$는 $\nu$의 정칙값이다([[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 (7)). (2)에 의해 $v_a$의 영점은 모두 비퇴화이고, $M$이 콤팩트이므로 유한 개이다. [[poincare-hopf-theorem|지표의 합은 벡터장에 따르지 않는다]]의 (2)에 의해
$$
\begin{aligned}
I(M) = {}&\sum_{\nu(p) = a} (-1)^{n-1}\operatorname{sgn} d_p\nu \\
&+ \sum_{\nu(p) = -a} \operatorname{sgn} d_p\nu \\
= {}&(-1)^{n-1}\deg \nu + \deg \nu
\end{aligned}
$$
이다. $a$와 $-a$가 모두 $\nu$의 정칙값이므로 두 합은 모두 $\deg \nu$이다.

**(4).** $n$이 홀수이면 $n - 1$은 짝수이고 $I(M) = 2\deg \nu$이다. $\deg \nu$는 정수이므로 $I(M)$은 짝수이고, $\deg \nu$는 $\nu$가 들어 있지 않은 수 $\tfrac{1}{2}I(M)$이다. (ii)는 $I(M') = I(M)$(지표의 합은 벡터장에 따르지 않는다의 (3))에서, (iii)은 $I(M) \ne 0$과 같은 항목의 (4)에서 나온다.
:::

## 예시와 반례

:::example[구면과 원환면]
$\mathbb{S}^2$에서 바깥쪽 법벡터는 $\nu(x) = x$이고 가우스 사상은 항등사상이므로 차수는 $1$, 지표합은 $2$입니다. 안쪽 법벡터 $-x$를 쓰면 가우스 사상은 대척 사상이 되고 $M$의 방향도 뒤집힙니다. 대척 사상의 차수 $-1$에 방향이 바뀐 $-1$이 곱해져 차수는 다시 $1$입니다.

원환면 $T$의 바깥쪽 법벡터가 주는 가우스 사상의 차수는 $0$입니다([[brouwer-degree-examples|브라우어 차수와 방향의 예]]의 (3)). 축 둘레로 도는 접벡터장에서 얻은 $I(T) = 0$과 맞습니다.
:::

:::example[동심 구면 두 개]
반지름이 $1$과 $2$인 구면을 합한 $M \subseteq \mathbb{R}^3$에서는 법벡터를 구면마다 따로 고를 수 있어 $\nu$가 네 가지입니다. 어느 것이든 구면 하나의 몫이 $1$이므로 $\deg \nu = 2$이고, $I(M) = 4$입니다.
:::

:::counterexample[평면의 원에서는 두 배의 식이 틀린다]
$n = 2$이고 $M = \mathbb{S}^1$이라 합시다. 바깥쪽 법벡터 $\nu(x) = x$의 차수는 $1$이지만 $I(\mathbb{S}^1) = 0$이므로 $I(M) = 2\deg \nu$가 아닙니다. 안쪽 법벡터를 쓰면 대척 사상의 차수 $1$에 방향이 바뀐 $-1$이 곱해져 차수가 $-1$입니다. 차원이 홀수이면 차수가 $\nu$를 고르는 데 따라 달라진다는 것도 여기서 보입니다.
:::

## 확인 질문

:::check[$a = e_3$이고 $M$이 $\mathbb{R}^3$ 안의 곡면일 때, $\nu(p) = e_3$이고 $\det d_p\nu < 0$인 점의 근방은 어떤 모양인가?]
접평면은 가로이고, 이 점은 $v_a$의 지표가 $-1$인 영점입니다. 높이 $\langle a, x \rangle$의 헤세 행렬의 행렬식이 음수라는 것과 같으므로, 한 방향으로는 올라가고 다른 방향으로는 내려가는 고개입니다.
:::

:::check[$\mathbb{R}^3$ 안의 콤팩트 곡면 $M$의 지표합이 $3$일 수 있는가?]
없습니다. (4)의 (i)에 의해 $I(M)$은 짝수입니다. 이 결론에는 $\nu$가 주어졌다는 가정이 필요하지 않습니다. $M$의 연결 성분은 유한 개이고 각각 $M$에서 열린집합인 콤팩트 연결 곡면이며([[components-of-a-manifold|다양체의 연결 성분]]의 (2)와 (3)), 성분마다 바깥쪽 단위 법벡터가 매끄럽게 정해지므로([[jordan-brouwer-separation-theorem|매끄러운 초곡면의 조르당–브라우어 분리 정리]]의 (4)) 이것들을 합치면 $M$의 연속 단위 법벡터장이 됩니다.
:::
