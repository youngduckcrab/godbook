---
title: 모양 연산자
title_en: Shape Operator
aliases: [모양 연산자, 형태 연산자, 바인가르텐 사상, shape operator, Weingarten map]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 𝐱 의 점 p 에서 접평면 위의 선형사상 Shape_𝐱(p) 를, 접평면의 기저 ∂ⱼ𝐱(p) 를 단위 법벡터의 편도함수에 −1 을 곱한 −∂ⱼν_𝐱(p) 로 보내는 것으로 정의하고 모양 연산자라 한다. 곡선을 따라 바늘이 기우는 속도가 모양 연산자의 값이라는 것, 모양 연산자와 접벡터의 내적이 제2 기본 형식이라는 것, 제한·강체 운동·수배에서의 꼴, 평면·구면·원기둥의 모양 연산자를 진술한다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, interval, vector-space, subspace, linear-combination-and-span, basis, linear-map, linear-map-determined-by-basis, linear-map-examples, inner-product-space, matrix, matrix-vector-product, determinant, orthogonal-matrix, rigid-motion-of-rn, cosine-and-sine, derivatives-of-cosine-and-sine, square-root-exists, partial-derivative, total-derivative, curves-and-mean-value-inequality, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, second-fundamental-form, derivatives-of-unit-normal]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Proposition 2.1, p.45; Proposition 2.2, Example 2, 둘째 기본 형식 II_P, p.46; 2.2 Exercises, 연습문제 3(a), 3(c), p.53"
    checked: original
    note: "출처는 Proposition 2.1(p.45)에서 곡면 위의 점 P 의 접벡터 V 에 대하여 S_P(V) = −D_V n(P) 로 정하고, S_P 가 접평면 위의 대칭인 선형사상이라고 진술하며 'S_P is called the shape operator at P' 라고 적는다. 출처는 D_V n 을 V 를 속도로 갖는 곡면 위의 곡선을 따라 n 을 미분한 것으로 정의한다. 이 항목은 기저 ∂ⱼ𝐱(p) 에서의 값으로 정의하고, 출처의 정의와 같은 것은 (2)로 진술한다. 출처는 선형성을 부록의 Proposition 2.3 의 즉각적인 결과라고 적는다. 대칭은 다음 항목이 다룬다. 출처는 둘째 기본 형식을 II_P(U, V) = S_P(U)·V 로 정의한다(p.46). (3)이 이 식이고, 이 사이트는 제2 기본 형식을 먼저 정의했으므로 (3)은 정리이다. Proposition 2.2(p.46)는 모든 점에서 S_P = O 이면 연결인 곡면이 평면의 일부라고 진술한다. (3)의 마지막 문장은 한 점에서 모양 연산자가 영사상인 것과 제2 기본 형식이 영행렬인 것이 같다는 것만 진술한다. Example 2(p.46)는 반지름 a 인 원점 중심의 구면에서 n = (1/a)x 로 두고 S_P 가 접평면 위의 항등사상의 −1/a 배라고 계산한다. (5)의 (ii)가 반지름 r 인 위반구에서의 같은 계산이다. 2.2 Exercises 의 연습문제 3(p.53)은 원기둥 (a cos u, a sin u, v)(3(a))와 나선면 (u cos v, u sin v, bv)(3(c))의 모양 연산자의 행렬을 구하라고 한다. 예시 '원기둥에서 지나가는 방향에 따라'와 '나선면의 모양 연산자'가 같은 곡면에서 하는 같은 계산이다(원기둥은 매개변수의 순서가 바뀌어 있다). 출처는 매개화를 C³ 이고 단사로 가정하고(2.1 Definition, p.35), 이 항목은 두 번 연속미분가능만 가정하고 단사를 요구하지 않는다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, D Shape operator, p.94, surfaces-curvature.tex:185–216; 10.9 Advanced exercise, p.96, surfaces-curvature.tex:378–382; 10.4 Theorem, p.94–95, surfaces-curvature.tex:218–280"
    checked: original
    note: "출처는 D 절(p.94)에서 매끄러운 곡면 Σ 의 점 p 와 접벡터 w 에 대하여 Shape_p w = −D_w ν 로 정의하고 shape operator 라 부른다. 기호 Shape 는 출처의 것이다. 출처의 각주는 II(v, w) = ⟨Shape v, w⟩ 를 second fundamental form 이라 부른다. 10.4 Theorem(p.94–95)은 매끄러운 매개화 s 에서 ⟨Shape(s_u), s_u⟩ = ⟨s_uu, ν⟩, ⟨Shape(s_v), s_u⟩ = ⟨Shape(s_u), s_v⟩ = ⟨s_uv, ν⟩, ⟨Shape(s_v), s_v⟩ = ⟨s_vv, ν⟩ 를 진술하고, 증명에서 Shape(s_u) = −ν_u, Shape(s_v) = −ν_v 를 쓴다. (1)의 Shape_𝐱(p)(∂ⱼ𝐱(p)) = −∂ⱼν_𝐱(p) 와 (3)의 둘째 식이 이것이다. 10.9 Advanced exercise(p.96)는 모양 연산자가 사라지는 연결 집합이 한 평면 안에 있음을 보이라고 한다(Shifrin 의 Proposition 2.2 와 같은 사실)."
  - ref: teo-brioschi-formula
    loc: "2 Classical Theory of Surfaces, 가우스 사상과 바인가르텐 사상, p.3, Brioschi_Formula_for_Gaussian_Curvature.tex:100–119"
    checked: original
    note: "출처는 가우스 사상 𝒢 의 미분에 −1 을 곱한 것 𝒲 = −D𝒢 를 Weingarten map(바인가르텐 사상)이라 부르고, 𝒲(σ_u) = −N_u, 𝒲(σ_v) = −N_v 를 적은 뒤 ⟨𝒲(w), w⟩ 를 펼쳐 둘째 기본 형식의 이차형식이 됨을 보인다. 이 항목의 모양 연산자가 출처의 바인가르텐 사상이고, (3)의 마지막 식이 그 계산이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$, 전미분 $D\mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 제2 기본 형식 $\mathbf{II}_{\mathbf{x}}(p)$와 그 성분 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 [[second-fundamental-form|제2 기본 형식]], 단위 법벡터의 편도함수 $\partial_j \nu_{\mathbf{x}}(p)$와 전미분 $D\nu_{\mathbf{x}}(p)$는 [[derivatives-of-unit-normal|단위 법벡터의 편도함수]]의 것이다. 선형사상과 항등사상, 영사상은 [[linear-map|선형사상]]과 [[linear-map-examples|선형사상의 예]]의 것이고, 접평면은 $\mathbb{R}^3$의 부분공간으로서 벡터공간이다. 구간과 곡선, 곡선의 미분계수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이다.

**모양 연산자.** $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고 $p \in U$라 하자. [[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]의 (2)에 의해 $j = 1, 2$에서
$$
\operatorname{Shape}_{\mathbf{x}}(p)\bigl(\partial_j \mathbf{x}(p)\bigr) = -\partial_j \nu_{\mathbf{x}}(p)
$$
인 선형사상 $\operatorname{Shape}_{\mathbf{x}}(p) : T_p\mathbf{x} \to T_p\mathbf{x}$가 정확히 하나 있다. 여기서 $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$는 접평면의 (1)에 의해 $T_p\mathbf{x}$의 기저이고, $-\partial_j \nu_{\mathbf{x}}(p)$는 단위 법벡터의 편도함수의 (1)에 의해 $T_p\mathbf{x}$의 원소이다. 이 선형사상을 $\mathbf{x}$의 $p$에서의 **모양 연산자**(shape operator)라 하고, $v \in T_p\mathbf{x}$에서의 값을 $\operatorname{Shape}_{\mathbf{x}}(p)(v)$로 쓴다. 곧 $v = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$이면
$$
\begin{aligned}
&\operatorname{Shape}_{\mathbf{x}}(p)(v) \\
&\quad = -\bigl(h_1 \partial_1 \nu_{\mathbf{x}}(p) + h_2 \partial_2 \nu_{\mathbf{x}}(p)\bigr)
\end{aligned}
$$
이다. 모양 연산자는 매개변수 영역의 점 $p$에 붙는다.

다음이 성립한다. 아래에서 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이고 $p \in U$이다.

1. (전미분으로 쓴 꼴) 모든 $h \in \mathbb{R}^2$에서 $\operatorname{Shape}_{\mathbf{x}}(p)\bigl(D\mathbf{x}(p)h\bigr) = -D\nu_{\mathbf{x}}(p)h$이다. 또 선형사상 $S : T_p\mathbf{x} \to T_p\mathbf{x}$가 $j = 1, 2$에서 $S(\partial_j \mathbf{x}(p)) = -\partial_j \nu_{\mathbf{x}}(p)$를 만족하면 $S = \operatorname{Shape}_{\mathbf{x}}(p)$이다.
2. (곡선을 따라 바늘이 기우는 속도) $J$가 구간이고 곡선 $c : J \to \mathbb{R}^2$이 모든 $s \in J$에서 $c(s) \in U$를 만족하며 $t \in J$에서 미분가능하다고 하자. $\gamma = \mathbf{x} \circ c$로 두면 $\gamma$와 $\nu_{\mathbf{x}} \circ c$는 $t$에서 미분가능하고 $\gamma'(t) \in T_{c(t)}\mathbf{x}$이며
   $$
   \begin{aligned}
   &(\nu_{\mathbf{x}} \circ c)'(t) \\
   &\quad = -\operatorname{Shape}_{\mathbf{x}}(c(t))\bigl(\gamma'(t)\bigr)
   \end{aligned}
   $$
   이다. $t$가 $J$의 끝점이어도 된다.
3. (제2 기본 형식) $h, k \in \mathbb{R}^2$이고 $v = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$, $w = k_1 \partial_1 \mathbf{x}(p) + k_2 \partial_2 \mathbf{x}(p)$라 하자. $L$, $M$, $N$을 $L_{\mathbf{x}}(p)$, $M_{\mathbf{x}}(p)$, $N_{\mathbf{x}}(p)$로 두면
   $$
   \begin{aligned}
   &\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), w \rangle \\
   &= \langle \mathbf{II}_{\mathbf{x}}(p)h, k \rangle \\
   &= L h_1 k_1 + M(h_1 k_2 + h_2 k_1) \\
   &\quad + N h_2 k_2
   \end{aligned}
   $$
   이다. 특히 $i, j \in \{1, 2\}$에서 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(\partial_i \mathbf{x}(p)), \partial_j \mathbf{x}(p) \rangle$는 $\mathbf{II}_{\mathbf{x}}(p)$의 $(i, j)$ 성분이고, $\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), v \rangle = L h_1^2 + 2M h_1 h_2 + N h_2^2$이다. 또 $\operatorname{Shape}_{\mathbf{x}}(p)$가 영사상인 것은 정확히 $\mathbf{II}_{\mathbf{x}}(p)$가 영행렬일 때이다.
4. (제한, 강체 운동, 수배) $\mathbf{x}|_V$, $f \circ \mathbf{x}$, $a\mathbf{x} + b$는 정칙 매개 곡면의 (3)의 사상이다.
   - (i) $V \subseteq U$가 열린집합이고 $q \in V$이면 $T_q(\mathbf{x}|_V) = T_q\mathbf{x}$이고 $\operatorname{Shape}_{\mathbf{x}|_V}(q) = \operatorname{Shape}_{\mathbf{x}}(q)$이다.
   - (ii) $f$가 $\mathbb{R}^3$의 강체 운동이고 모든 $y$에서 $f(y) = Qy + c$이면, 모든 $v \in T_p\mathbf{x}$에서 $Qv \in T_p(f \circ \mathbf{x})$이고
     $$
     \begin{aligned}
     &\operatorname{Shape}_{f \circ \mathbf{x}}(p)(Qv) \\
     &= (\det Q)\,Q\operatorname{Shape}_{\mathbf{x}}(p)(v)
     \end{aligned}
     $$
     이다.
   - (iii) $a$가 $0$이 아닌 실수이고 $b \in \mathbb{R}^3$이면 $T_p(a\mathbf{x} + b) = T_p\mathbf{x}$이고 모든 $v \in T_p\mathbf{x}$에서 $\operatorname{Shape}_{a\mathbf{x} + b}(p)(v) = a^{-1}\operatorname{Shape}_{\mathbf{x}}(p)(v)$이다.
5. (예) [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 사상들에 대하여($r$, $S$는 그 항목의 것이다) 모든 $p$와 $v$에서 다음이 성립한다.
   - (i) (2)의 평면에서 $\operatorname{Shape}_{\mathbf{x}}(p)$는 영사상이다.
   - (ii) (3)의 위반구에서 $\operatorname{Shape}_{\mathbf{x}}(p)(v) = -r^{-1}v$이다.
   - (iii) (4)의 구면 좌표를 띠 $S$로 제한한 $\mathbf{x}|_S$에서 $\operatorname{Shape}_{\mathbf{x}|_S}(p)(v) = r^{-1}v$이다.
   - (iv) (5)의 원기둥에서 $\operatorname{Shape}_{\mathbf{x}}(p)(\partial_1 \mathbf{x}(p)) = 0_{\mathbb{R}^3}$이고 $\operatorname{Shape}_{\mathbf{x}}(p)(\partial_2 \mathbf{x}(p)) = r^{-1}\partial_2 \mathbf{x}(p)$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open, $\mathbf{x} : U \to \mathbb{R}^3$ a $2$ times continuously differentiable regular parametrized surface and $p \in U$. The **shape operator** $\operatorname{Shape}_{\mathbf{x}}(p) : T_p\mathbf{x} \to T_p\mathbf{x}$ is the unique linear map with $\operatorname{Shape}_{\mathbf{x}}(p)(\partial_j \mathbf{x}(p)) = -\partial_j \nu_{\mathbf{x}}(p)$ for $j = 1, 2$; thus $\operatorname{Shape}_{\mathbf{x}}(p)(h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)) = -(h_1 \partial_1 \nu_{\mathbf{x}}(p) + h_2 \partial_2 \nu_{\mathbf{x}}(p))$.

1. (Via total derivatives) $\operatorname{Shape}_{\mathbf{x}}(p)(D\mathbf{x}(p)h) = -D\nu_{\mathbf{x}}(p)h$ for all $h \in \mathbb{R}^2$, and any linear map $S : T_p\mathbf{x} \to T_p\mathbf{x}$ with $S(\partial_j \mathbf{x}(p)) = -\partial_j \nu_{\mathbf{x}}(p)$ equals $\operatorname{Shape}_{\mathbf{x}}(p)$.
2. (Along curves) If $c : J \to \mathbb{R}^2$ takes values in $U$ and is differentiable at $t$ (possibly an endpoint) and $\gamma = \mathbf{x} \circ c$, then $\gamma'(t) \in T_{c(t)}\mathbf{x}$ and $(\nu_{\mathbf{x}} \circ c)'(t) = -\operatorname{Shape}_{\mathbf{x}}(c(t))(\gamma'(t))$.
3. (Second fundamental form) For $v = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$ and $w = k_1 \partial_1 \mathbf{x}(p) + k_2 \partial_2 \mathbf{x}(p)$, $\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), w \rangle = \langle \mathbf{II}_{\mathbf{x}}(p)h, k \rangle = L h_1 k_1 + M(h_1 k_2 + h_2 k_1) + N h_2 k_2$. In particular $\langle \operatorname{Shape}_{\mathbf{x}}(p)(\partial_i \mathbf{x}(p)), \partial_j \mathbf{x}(p) \rangle$ is the $(i, j)$ entry of $\mathbf{II}_{\mathbf{x}}(p)$, $\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), v \rangle = L h_1^2 + 2M h_1 h_2 + N h_2^2$, and $\operatorname{Shape}_{\mathbf{x}}(p)$ is the zero map exactly when $\mathbf{II}_{\mathbf{x}}(p)$ is the zero matrix.
4. (Restriction, rigid motions, multiples) $\operatorname{Shape}_{\mathbf{x}|_V}(q) = \operatorname{Shape}_{\mathbf{x}}(q)$; $\operatorname{Shape}_{f \circ \mathbf{x}}(p)(Qv) = (\det Q)\,Q\operatorname{Shape}_{\mathbf{x}}(p)(v)$ for a rigid motion $f(y) = Qy + c$; $\operatorname{Shape}_{a\mathbf{x} + b}(p) = a^{-1}\operatorname{Shape}_{\mathbf{x}}(p)$ on $T_p\mathbf{x}$ for real $a \ne 0$.
5. (Examples) The shape operator of the plane is zero; of the upper hemisphere of radius $r$ it is $-r^{-1}$ times the identity; of the spherical coordinates restricted to the strip $S$ it is $r^{-1}$ times the identity; for the cylinder it sends $\partial_1 \mathbf{x}(p)$ to $0$ and $\partial_2 \mathbf{x}(p)$ to $r^{-1}\partial_2 \mathbf{x}(p)$.
:::

## 직관

곡면 위를 지나가면서 바늘(단위 법벡터)을 지켜봅시다. 바늘이 기우는 속도는 지나가는 속도에 따라 달라지는데, (2)에 의해 그것은 지나가는 속도 $\gamma'(t)$에 모양 연산자를 쓰고 $-1$을 곱한 것입니다. 곧 모양 연산자는 "이 방향으로 지나가면 바늘이 어느 쪽으로 얼마나 기우는가"를 모든 방향에 대해 한꺼번에 담은 선형사상입니다. 바늘의 변화가 늘 접평면 안에 있으므로([[derivatives-of-unit-normal|단위 법벡터의 편도함수]]의 (1)) 모양 연산자는 접평면에서 접평면으로 가는 사상입니다.

$-1$을 곱하는 것은 약속입니다. 구면에서 바늘이 바깥을 향하면 지나가는 방향으로 바늘도 기울고, 모양 연산자는 $-r^{-1}$배가 됩니다((5)의 (ii)). 바늘이 안쪽을 향하는 매개화에서는 $r^{-1}$배입니다((5)의 (iii)). 매개화가 바늘의 방향을 고르므로 부호는 매개화에 딸린 것입니다.

정의는 매개화의 기저 $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p)$에서의 값으로 하지만, (2)가 말하듯 값은 지나가는 속도만으로 정해집니다. 매개변수 영역의 같은 점을 지날 때 $\gamma'(t)$가 같은 두 곡선에서 바늘이 기우는 속도는 같습니다.

## 증명

:::idea
정의는 기저 위의 값으로 선형사상을 정하는 것이다. (1)과 (2)는 전미분과 곡선의 속도를 접평면의 기저로 쓴 식([[tangent-plane-of-parametrized-surface|접평면]]의 (1), (2)의 (i))과 단위 법벡터의 편도함수의 (3)을 정의에 넣은 것이고, (3)은 [[second-fundamental-form|제2 기본 형식]]의 (5)이다.
:::

:::proof
아래에서 $\nu = \nu_{\mathbf{x}}$, $S = \operatorname{Shape}_{\mathbf{x}}(p)$로 줄여 쓴다. 정의의 마지막 식은 기저 위의 값으로 정해지는 선형사상의 (2)의 식에서 좌표를 $h_1$, $h_2$로, 값을 $-\partial_1 \nu(p)$, $-\partial_2 \nu(p)$로 둔 것이다. 접평면의 (1)에 의해 $T_p\mathbf{x}$의 모든 원소는 $h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$ 꼴이고 $h$는 하나뿐이다.

**(1)** 접평면의 (1)에 의해 $D\mathbf{x}(p)h = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$이므로 정의의 식에 의해 $S(D\mathbf{x}(p)h) = -(h_1 \partial_1 \nu(p) + h_2 \partial_2 \nu(p))$이고, 단위 법벡터의 편도함수의 (3)에 의해 이것은 $-D\nu(p)h$이다. 둘째 문장은 기저 위의 값으로 정해지는 선형사상의 (1)이다.

**(2)** 접평면의 (2)의 (i)에 의해 $\gamma$는 $t$에서 미분가능하고 $\gamma'(t) = c_1'(t)\partial_1 \mathbf{x}(c(t)) + c_2'(t)\partial_2 \mathbf{x}(c(t)) \in T_{c(t)}\mathbf{x}$이다. 정의의 식을 점 $c(t)$에서 쓰면
$$
\begin{aligned}
&\operatorname{Shape}_{\mathbf{x}}(c(t))\bigl(\gamma'(t)\bigr) \\
&= -\bigl(c_1'(t)\partial_1 \nu(c(t)) \\
&\qquad + c_2'(t)\partial_2 \nu(c(t))\bigr)
\end{aligned}
$$
이고, 단위 법벡터의 편도함수의 (3)에 의해 $\nu \circ c$는 $t$에서 미분가능하며 괄호 안은 $(\nu \circ c)'(t)$이다.

**(3)** 정의의 식과 [[inner-product-space|내적공간]]의 (2)에 의해 $\langle S(v), w \rangle = -\langle h_1 \partial_1 \nu(p) + h_2 \partial_2 \nu(p), w \rangle$이고, 제2 기본 형식의 (5)에 의해 이것은 $\langle \mathbf{II}_{\mathbf{x}}(p)h, k \rangle$이며 셋째 줄과 같다. $h = e_i$, $k = e_j$로 두면($e_1 = (1, 0)$, $e_2 = (0, 1)$) $v = \partial_i \mathbf{x}(p)$, $w = \partial_j \mathbf{x}(p)$이고 셋째 줄은 $(i, j)$가 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$일 때 차례로 $L$, $M$, $M$, $N$, 곧 $(i, j)$ 성분이다. $k = h$로 두면 $\langle S(v), v \rangle$의 식이다.

$S$가 영사상이면 모든 $i$, $j$에서 $(i, j)$ 성분이 $\langle 0_{\mathbb{R}^3}, \partial_j \mathbf{x}(p) \rangle = 0$이므로 $\mathbf{II}_{\mathbf{x}}(p)$는 영행렬이다. 거꾸로 $\mathbf{II}_{\mathbf{x}}(p)$가 영행렬이면 $L = M = N = 0$이므로 모든 $v, w \in T_p\mathbf{x}$에서 $\langle S(v), w \rangle = 0$이다. 내적공간의 (4)에 의해 $T_p\mathbf{x}$는 제한한 내적으로 내적공간이고 $S(v) \in T_p\mathbf{x}$이므로, 내적공간의 (5)를 내적공간 $T_p\mathbf{x}$에 쓰면 $S(v) = 0_{\mathbb{R}^3}$이다. 따라서 $S$는 영사상이다.

**(4)** 세 경우 모두 정칙 매개 곡면의 (3)에 의해 새 사상이 $2$번 연속미분가능한 정칙 매개 곡면이므로 모양 연산자가 정의된다. 접평면이 같거나 옮겨진다는 것은 접평면의 (4)이다.

(i) 정칙 매개 곡면의 (3)의 (i)과 단위 법벡터의 편도함수의 (5)의 (i)에 의해 $\partial_j(\mathbf{x}|_V)(q) = \partial_j \mathbf{x}(q)$, $\partial_j \nu_{\mathbf{x}|_V}(q) = \partial_j \nu(q)$이다. 따라서 $\operatorname{Shape}_{\mathbf{x}}(q)$는 같은 벡터공간 $T_q(\mathbf{x}|_V) = T_q\mathbf{x}$ 위에서 $\operatorname{Shape}_{\mathbf{x}|_V}(q)$를 정하는 조건을 만족하고, (1)의 둘째 문장에 의해 둘은 같다.

(ii) $v = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$이면 행렬과 벡터의 곱의 선형성과 정칙 매개 곡면의 (3)의 (ii)에 의해 $Qv = h_1 \partial_1(f \circ \mathbf{x})(p) + h_2 \partial_2(f \circ \mathbf{x})(p) \in T_p(f \circ \mathbf{x})$이다. 정의의 식과 단위 법벡터의 편도함수의 (5)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{Shape}_{f \circ \mathbf{x}}(p)(Qv) \\
&= -(\det Q)\bigl(h_1 Q\,\partial_1 \nu(p) \\
&\qquad + h_2 Q\,\partial_2 \nu(p)\bigr) \\
&= (\det Q)\,Q\bigl(-(h_1 \partial_1 \nu(p) \\
&\qquad + h_2 \partial_2 \nu(p))\bigr)
\end{aligned}
$$
이고, 마지막 괄호는 $S(v)$이다.

(iii) $v = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$이면 정칙 매개 곡면의 (3)의 (iii)에 의해 $v = (a^{-1}h_1)\partial_1(a\mathbf{x} + b)(p) + (a^{-1}h_2)\partial_2(a\mathbf{x} + b)(p)$이다. 정의의 식과 단위 법벡터의 편도함수의 (5)의 (iii)에 의해 $\operatorname{Shape}_{a\mathbf{x} + b}(p)(v) = -a^{-1}(h_1 \partial_1 \nu(p) + h_2 \partial_2 \nu(p)) = a^{-1}S(v)$이다.

**(5)** 단위 법벡터의 편도함수의 (6)을 정의의 식에 넣는다. (i)에서는 $\partial_j \nu(p) = 0_{\mathbb{R}^3}$이므로 $S(v) = 0_{\mathbb{R}^3}$이다. (ii)에서는 $S(v) = -r^{-1}(h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)) = -r^{-1}v$이고, (iii)에서는 같은 계산으로 $r^{-1}v$이다. 여기서 $\mathbf{x}|_S$의 편도함수는 정칙 매개 곡면의 (3)의 (i)이 아니라 [[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (iii)에 의해 $\mathbf{x}$의 것과 같다. (iv)에서는 $S(\partial_1 \mathbf{x}(p)) = -\partial_1 \nu(p) = 0_{\mathbb{R}^3}$, $S(\partial_2 \mathbf{x}(p)) = -\partial_2 \nu(p) = r^{-1}\partial_2 \mathbf{x}(p)$이다.
:::

## 예시와 반례

:::example[나선면의 모양 연산자]
$b \ne 0$인 나선면 $\mathbf{x}(p) = (p_1 \cos p_2,\ p_1 \sin p_2,\ b p_2)$을 보자. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)로 성분마다 편미분하면 $\partial_1 \mathbf{x}(p) = (\cos p_2,\ \sin p_2,\ 0)$, $\partial_2 \mathbf{x}(p) = (-p_1 \sin p_2,\ p_1 \cos p_2,\ b)$이고, [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (7)에 의해 두 벡터의 외적은 $(b \sin p_2,\ -b \cos p_2,\ p_1)$, 그 노름은 $w = \sqrt{b^2 + p_1^2}$이므로 $\nu_{\mathbf{x}}(p) = w^{-1}(b \sin p_2,\ -b \cos p_2,\ p_1)$이다. $w$는 $p_2$에 무관하므로 $\partial_2 \nu_{\mathbf{x}}(p) = w^{-1}(b \cos p_2,\ b \sin p_2,\ 0) = (b/w)\,\partial_1 \mathbf{x}(p)$이고, 정의에 의해
$$
\operatorname{Shape}_{\mathbf{x}}(p)\bigl(\partial_2 \mathbf{x}(p)\bigr) = -\frac{b}{w}\,\partial_1 \mathbf{x}(p)
$$
이다. (3)으로 맞춰 보면 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(\partial_2 \mathbf{x}(p)), \partial_1 \mathbf{x}(p) \rangle = -b/w$는 $\mathbf{II}_{\mathbf{x}}(p)$의 $(2, 1)$ 성분 $M_{\mathbf{x}}(p)$이어야 하고, $\partial_1 \mathbf{x}(p)$와 $\partial_2 \mathbf{x}(p)$가 수직이므로 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(\partial_2 \mathbf{x}(p)), \partial_2 \mathbf{x}(p) \rangle = 0$은 $N_{\mathbf{x}}(p)$이어야 한다. [[second-fundamental-form|제2 기본 형식]]의 예시 '나선면의 제2 기본 형식'에서 이계 편도함수로 직접 계산한 값 $M_{\mathbf{x}}(p) = -b/w$, $N_{\mathbf{x}}(p) = 0$과 같다. $p_1 = 0$인 점, 곧 나선면의 축 위에서 $\partial_2 \mathbf{x}(p) = (0, 0, b)$를 따라가면 바늘은 $\partial_1 \mathbf{x}(p)$의 $b/w$배로 변하므로, $b > 0$이면 $\partial_1 \mathbf{x}(p)$ 쪽으로, $b < 0$이면 그 반대쪽으로 기운다.
:::

:::example[원기둥에서 지나가는 방향에 따라]
반지름 $r$인 원기둥에서 $v = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$이면 (5)의 (iv)와 선형성에 의해 $\operatorname{Shape}_{\mathbf{x}}(p)(v) = r^{-1}h_2 \partial_2 \mathbf{x}(p)$이다. 곧은 선의 방향($h_2 = 0$)으로 지나가면 바늘은 기울지 않고, 둘레의 방향($h_1 = 0$)으로 지나가면 $\partial_2 \mathbf{x}(p)$에 비례해 기운다. (2)로 확인하면, 곡선 $c(s) = (s, s)$를 따라가는 $\gamma(s) = (r \cos s,\ r \sin s,\ s)$는 원기둥 위의 나선이고 $c'(t) = (1, 1)$이므로 $(\nu_{\mathbf{x}} \circ c)'(t) = -r^{-1}\partial_2 \mathbf{x}(c(t)) = (\sin t,\ -\cos t,\ 0)$이다. 단위 법벡터의 식 $\nu_{\mathbf{x}}(c(s)) = (-\cos s,\ -\sin s,\ 0)$을 직접 미분해도 같다.
:::

:::counterexample[h(p) = p₁³ 의 그래프에서 모양 연산자가 영사상인 점은 p₁ = 0 인 점뿐이다]
$h(p) = p_1^3$의 그래프 매개화 $\mathbf{x}$에서 [[second-fundamental-form|제2 기본 형식]]의 (7)의 (i)에 의해 $L_{\mathbf{x}}(p) = 6p_1 / \sqrt{1 + 9p_1^4}$, $M_{\mathbf{x}}(p) = N_{\mathbf{x}}(p) = 0$이다. (3)에 의해 $\operatorname{Shape}_{\mathbf{x}}(p)$가 영사상인 것은 정확히 $p_1 = 0$일 때이다. 이 점들에서 모양 연산자는 평면의 것과 같지만, 상은 한 평면 안에 있지 않다(제2 기본 형식의 확인 질문 'h(p) = p₁³ 의 그래프에서 원점의 제2 기본 형식은 영행렬이다. 그러면 이 곡면은 평면의 일부인가?'에서처럼 상의 네 점 $(0, 0, 0)$, $(1, 0, 1)$, $(0, 1, 0)$, $(2, 0, 8)$이 한 평면 위에 없다). $p_1 > 0$인 점에서는 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(\partial_1 \mathbf{x}(p)), \partial_1 \mathbf{x}(p) \rangle = L_{\mathbf{x}}(p) > 0$이고, $p_1 < 0$인 점에서는 음수이다. 한 점에서의 모양 연산자는 그 점에서 바늘이 기우는 속도에 관한 것이고, 다른 점에 대해서는 아무것도 말하지 않는다.
:::

## 확인 질문

:::check[모양 연산자의 값이 늘 접평면 안에 있는 까닭은 무엇인가?]
정의에 의해 값은 $-\partial_1 \nu_{\mathbf{x}}(p)$와 $-\partial_2 \nu_{\mathbf{x}}(p)$의 일차결합이고, [[derivatives-of-unit-normal|단위 법벡터의 편도함수]]의 (1)에 의해 이 둘은 접평면에 있다. 그 까닭은 바늘의 길이가 늘 $1$이어서 바늘의 변화가 바늘에 수직이라는 것이다. 접평면은 부분공간이므로 일차결합도 접평면에 있다.
:::

:::check[𝐱 를 2𝐱 로 바꾸면 모양 연산자는 어떻게 되는가?]
(4)의 (iii)에서 $a = 2$, $b = 0_{\mathbb{R}^3}$인 경우이므로 $\operatorname{Shape}_{2\mathbf{x}}(p) = 2^{-1}\operatorname{Shape}_{\mathbf{x}}(p)$이다. 곡면을 두 배로 키우면 바늘의 방향은 그대로이지만 같은 바늘의 변화가 두 배 긴 거리에 걸쳐 일어나므로 휘는 정도는 반이 된다. 위반구에서 보면 반지름 $r$이 $2r$이 되어 $-r^{-1}$이 $-(2r)^{-1}$이 된다.
:::
