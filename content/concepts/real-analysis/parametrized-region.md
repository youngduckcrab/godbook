---
title: 입방체가 매개하는 영역
title_en: Regions Parametrized by a Cube
aliases: [영역을 매개하는 입방체, 매개된 영역, 면 벡터, 바깥 방향, parametrized region, face vector, outward normal]
kind: definition
field: real-analysis
msc: ["26B20", "58C35"]
level: undergrad
summary: "안쪽에서 단사이고 행렬식이 양수인 두 번 연속미분가능한 n-입방체의 상으로 ℝⁿ 의 영역을 정한다. 그런 영역의 모양과 부피와 적분을 상자에서 읽고, 경계 위의 유량을 적분할 때 나오는 면 벡터를 정해 매개 상자를 떠나는 쪽을 가리킨다는 것을 증명한다."
requires: [set-operations, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, standard-basis, standard-inner-product, norm-in-inner-product-space, linear-independence, matrix-of-a-linear-map, matrix-product, determinant, determinant-of-product, determinant-of-transpose, determinant-and-invertibility, cross-product, metric-space-examples, open-set-in-metric-space, open-ball, interior-and-closure, boundary, continuous-map, compact-space, connected-space, euclidean-metric-on-rn, continuity-of-maps-into-rn, total-derivative, invertible-linear-maps, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, closed-box-in-rn, riemann-integral-on-a-box, set-of-content-zero, jordan-measurable-set, integral-over-a-jordan-measurable-set, change-of-variables-with-degenerate-boundary, vector-field-and-line-integral, differential-form, forms-on-r3-and-cross-product, vector-fields-and-forms, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, reparametrization-of-a-cube, integrals-over-cubes-and-known-integrals, polar-cylindrical-and-spherical-cubes, boundary-of-a-cube, stokes-theorem]
proof: full
sources:
  - ref: liu-zhang-change-of-variables
    loc: "2. Integral over hypersurface, 식 (2.1)–(2.3) (p.2)"
    checked: original
    note: "ℝᵐ 의 초곡면을 m − 1 개의 매개변수로 적고, 매개화의 편도함수로 만든 소행렬식을 부호를 붙여 늘어놓은 벡터 N(u) 를 법벡터로 쓴다. (4)의 면 벡터는 이것과 같은 식의 벡터를 입방체의 면에 쓴 것이고, 부호를 n 개의 편도함수의 행렬식에 맞춰 정했다. 출처는 N(u) 가 법벡터라는 것을 잘 알려져 있다고만 적는다. 출처의 매개화는 영역의 안쪽에서만 단사일 것을 요구하는데, 이 항목의 정의도 단사를 상자의 안쪽에서만 요구한다."
  - ref: sadun-differential-forms
    loc: "4. Integration, 3절 Integration Over Manifolds, Exercise 2 와 그 앞 문단 (p.30), Exercise 3 (p.31)"
    checked: original
    note: "(n − 1)차원 다양체의 단위 법벡터 n 의 부호를 (n, v₁, …, v_{n−1}) 이 양의 방향이 되게 고르고, 경계이면 바깥을 가리킨다고 괄호 안에 적는다. (4)의 부호와 맞는 약속이다. Exercise 3 은 끼워 넣은 형식이 유량이라는 것을 묻는다."
  - ref: guichard-calculus-online
    loc: "16.9 The Divergence Theorem, Example 16.9.2, Example 16.9.3"
    checked: original
    note: "겉면을 조각마다 매개하고, 외적이 안쪽을 향하면 부호를 바꾼다. (4)의 (iii)의 n = 3 인 식은 이 부호를 처음부터 맞춰 둔 것이다. Example 16.9.3 은 원기둥의 윗면의 원판을 (각, 반지름)의 순서로 매개해 외적이 아래를 향하므로 부호를 바꾼다. 예시 '두 좌표를 맞바꾸어 부호를 고친 원판'의 c′ 과 매개변수의 순서가 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $n$-입방체, 그 상, $Dc(t)$와 $\partial_ic(t)$는 [[cube-in-rn|k-입방체]], 형식의 적분 $\int_c$는 [[integral-of-a-form-over-a-cube|입방체 위의 적분]], 사슬과 "적분이 같다"는 [[chain-of-cubes|입방체 사슬]]의 것이다. $c_i^+$, $c_i^-$, $j_{i,\sigma}$, $T_{\hat{\imath}}$와 사슬 $\partial c$는 [[boundary-of-a-cube|입방체의 경계]]의 것이고, $\mathbb{R}^n$의 부분집합 앞의 $\partial$는 집합의 [[boundary|경계]]이다. 닫힌 상자와 비퇴화는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]], 내부 $\operatorname{Int}$와 폐포 $\overline{A}$는 [[interior-and-closure|내부와 폐포]], 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]], 조르당 가측과 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], $\int_G$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. 행렬식 $\det$는 [[determinant|행렬식]], [[open-set-in-metric-space|열린집합]]은 거리공간의 것이고, 연속은 [[continuous-map|위상공간 사이의 연속함수]], 콤팩트는 [[compact-space|열린 덮개와 콤팩트 공간]], 연결은 [[connected-space|연결공간]], 두 번 연속미분가능은 k-입방체의 것이다.

**입방체가 매개하는 영역.** $T \subseteq \mathbb{R}^n$이 $a$와 $b$가 정하는 비퇴화 닫힌 상자이고 $c : T \to \mathbb{R}^n$이 $n$-입방체라 하자. $G \subseteq \mathbb{R}^n$에 대하여 $c$가 **$G$를 매개한다**(parametrize)는 것은 정확히 다음을 모두 만족할 때이다.

- $c$는 두 번 연속미분가능하고 $G = c(T)$이다.
- $c$는 $\operatorname{Int} T$에서 단사이다.
- $\operatorname{Int} T$의 모든 점 $t$에서 $\det\,[Dc(t)] > 0$이다.

이때 $c$를 $G$를 매개하는 입방체, $G$를 **입방체가 매개하는 영역**이라 한다. $\partial T$의 점에서는 $c$가 겹쳐도 되고 행렬식이 $0$이어도 된다.

**면 벡터.** $c : T \to \mathbb{R}^n$이 $n$-입방체이고 $t \in T$, $i \in \{1, \dots, n\}$이라 하자. $q \in \{1, \dots, n\}$마다 행렬 $[Dc(t)]$의 $i$번째 열을 $e_q$로 바꾼 행렬의 행렬식을 $q$번째 값으로 갖는 벡터를 $N^c_i(t) \in \mathbb{R}^n$으로 쓰고, $c$의 $t$에서의 $i$번째 **면 벡터**(face vector)라 한다.

다음이 성립한다. (1), (2)에서 $c : T \to \mathbb{R}^n$은 $G$를 매개하는 입방체이다.

1. (영역의 모양)
   - (i) $G$는 콤팩트이고 연결이며 조르당 가측이고 $\operatorname{vol}(G) > 0$이다.
   - (ii) $c(\operatorname{Int} T)$는 공집합이 아닌 열린집합이고 $c(\operatorname{Int} T) \subseteq \operatorname{Int} G$이며, $G = \overline{c(\operatorname{Int} T)}$이다.
   - (iii) $c(\partial T)$는 부피가 $0$이고 $\partial G \subseteq c(\partial T)$이다.
2. (영역 위의 적분) $T$의 모든 점 $t$에서 $\det\,[Dc(t)] \ge 0$이다. $f : G \to \mathbb{R}$가 연속이면
   $$
   \begin{aligned}
   &\int_G f \\
   &\quad = \int_T f(c(t)) \det\,[Dc(t)]\,dt
   \end{aligned}
   $$
   이고, 특히 $\operatorname{vol}(G) = \int_T \det\,[Dc(t)]\,dt$이다. $f$가 $G$를 포함하는 열린집합 위의 연속함수이면
   $$
   \int_c f\,dx_1 \wedge \cdots \wedge dx_n = \int_G f
   $$
   이다.
3. (부호 맞추기) $c' : T \to \mathbb{R}^n$이 두 번 연속미분가능한 $n$-입방체이고 $\operatorname{Int} T$에서 단사이며 $\operatorname{Int} T$의 모든 점 $t$에서 $\det\,[Dc'(t)] \ne 0$이라 하자. $\operatorname{Int} T$의 모든 점에서 $\varepsilon\det\,[Dc'(t)] > 0$인 $\varepsilon \in \{1, -1\}$이 정확히 하나 있다.
   - (i) $\varepsilon = 1$이면 $c'$은 $c'(T)$를 매개한다.
   - (ii) $\varepsilon = -1$이라 하자. $n \ge 2$이면 처음 두 좌표를 맞바꾸는 사상, $n = 1$이면 좌표를 뒤집는 사상을 [[reparametrization-of-a-cube|입방체의 매개변수 바꾸기]]의 (4)의 (iv), (iii)의 $\varphi : S \to T$라 하면, $c' \circ \varphi$는 $c'(T)$를 매개한다. $c' \circ \varphi$와 $-c'$의 적분이 같고, $c'(T)$를 포함하는 열린집합 위의 연속미분가능한 모든 $(n - 1)$-형식 $\omega$에서
     $$
     \int_{\partial(c' \circ \varphi)} \omega = -\int_{\partial c'} \omega
     $$
     이다.
4. (면 벡터와 경계 위의 유량) $c : T \to \mathbb{R}^n$이 $n$-입방체라 하자.
   - (i) $N^c_i : T \to \mathbb{R}^n$은 연속이다. 모든 $t \in T$와 $u \in \mathbb{R}^n$에서 $\langle u, N^c_i(t) \rangle$은 $[Dc(t)]$의 $i$번째 열을 $u$로 바꾼 행렬의 행렬식이다. 따라서
     $$
     \langle \partial_ic(t), N^c_i(t) \rangle = \det\,[Dc(t)]
     $$
     이고 $j \ne i$이면 $\langle \partial_jc(t), N^c_i(t) \rangle = 0$이다. $\det\,[Dc(t)] \ne 0$이면 이 $n$개의 등식을 만족하는 벡터는 $N^c_i(t)$뿐이다.
   - (ii) (낮은 차원) $n = 1$이면 $N^c_1(t) = e_1$이다. $n = 2$이면
     $$
     \begin{aligned}
     N^c_1(t) &= (\partial_2c_2(t), -\partial_2c_1(t)), \\
     N^c_2(t) &= (-\partial_1c_2(t), \partial_1c_1(t))
     \end{aligned}
     $$
     이고, 여기서 $c_1$, $c_2$는 $c$의 성분이다. $n = 3$이면
     $$
     \begin{aligned}
     N^c_1(t) &= \partial_2c(t) \times \partial_3c(t), \\
     N^c_2(t) &= \partial_3c(t) \times \partial_1c(t), \\
     N^c_3(t) &= \partial_1c(t) \times \partial_2c(t)
     \end{aligned}
     $$
     이다.
   - (iii) (유량) $F$가 $c(T)$를 포함하는 열린집합 위의 벡터장이라 하자. $n \ge 2$이고 $\sigma$가 $a_i$나 $b_i$일 때
     $$
     \begin{aligned}
     &\Phi_i(\sigma) = \int_{T_{\hat{\imath}}} \langle F(c(j_{i,\sigma}(s))), \\
     &\qquad\qquad N^c_i(j_{i,\sigma}(s)) \rangle\,ds
     \end{aligned}
     $$
     로 쓰면, $(-1)^{i-1}\int_{c_i^+} {\operatorname{fl}_F} = \Phi_i(b_i)$이고 $(-1)^{i-1}\int_{c_i^-} {\operatorname{fl}_F} = \Phi_i(a_i)$이며
     $$
     \begin{aligned}
     &\int_{\partial c} {\operatorname{fl}_F} \\
     &\quad = \sum_{i=1}^{n} \bigl(\Phi_i(b_i) - \Phi_i(a_i)\bigr)
     \end{aligned}
     $$
     이다. $n = 1$이면 $\int_{\partial c} {\operatorname{fl}_F} = F_1(c(b_1e_1)) - F_1(c(a_1e_1))$이다.
   - (iv) (매개 상자를 떠나는 쪽) $t \in T$이고 $\det\,[Dc(t)] > 0$이라 하자. $t_i = b_i$이면 양수 $\delta$가 있어 $0 < h < \delta$인 모든 $h$에서
     $$
     \begin{aligned}
     &\langle c(t - he_i) - c(t), \\
     &\qquad N^c_i(t) \rangle < 0
     \end{aligned}
     $$
     이고, $t_i = a_i$이면 양수 $\delta$가 있어 $0 < h < \delta$인 모든 $h$에서
     $$
     \begin{aligned}
     &\langle c(t + he_i) - c(t), \\
     &\qquad -N^c_i(t) \rangle < 0
     \end{aligned}
     $$
     이다.

$\Phi_i(\sigma)$는 (4)의 (iii)에서만 쓰는 이름이다. (4)의 (iii)에 의해 $\partial c$ 위의 유량은 끝 면에서는 $N^c_i$, 시작 면에서는 $-N^c_i$와 $F$의 내적을 적분한 것이다. (4)의 (iv)는 이 벡터가 상자에서 그 면을 거쳐 나가는 쪽을 가리킨다는 말이다. 이 벡터가 집합 $G$의 바깥을 가리킨다는 진술은 아니다.
:::

:::english
$n$ is a natural number. $T \subseteq \mathbb{R}^n$ is the nondegenerate closed box determined by $a$ and $b$. An $n$-cube $c : T \to \mathbb{R}^n$ **parametrizes** $G \subseteq \mathbb{R}^n$ if $c$ is twice continuously differentiable with $G = c(T)$, $c$ is injective on $\operatorname{Int} T$, and $\det\,[Dc(t)] > 0$ for all $t \in \operatorname{Int} T$. Then $G$ is a **region parametrized by a cube**. On $\partial T$ the map may overlap and the determinant may vanish. For an $n$-cube $c$, $t \in T$ and $i \in \{1, \dots, n\}$, the $i$-th **face vector** $N^c_i(t) \in \mathbb{R}^n$ has as its $q$-th value the determinant of $[Dc(t)]$ with the $i$-th column replaced by $e_q$.

1. (Shape) Let $c$ parametrize $G$. (i) $G$ is compact, connected and Jordan measurable, and $\operatorname{vol}(G) > 0$. (ii) $c(\operatorname{Int} T)$ is a nonempty open set contained in $\operatorname{Int} G$, and $G = \overline{c(\operatorname{Int} T)}$. (iii) $c(\partial T)$ has content zero and $\partial G \subseteq c(\partial T)$.
2. (Integrals) Let $c$ parametrize $G$. Then $\det\,[Dc(t)] \ge 0$ on $T$, and $\int_G f = \int_T f(c(t)) \det\,[Dc(t)]\,dt$ for continuous $f : G \to \mathbb{R}$; in particular $\operatorname{vol}(G) = \int_T \det\,[Dc(t)]\,dt$. If $f$ is continuous on an open set containing $G$, then $\int_c f\,dx_1 \wedge \cdots \wedge dx_n = \int_G f$.
3. (Adjusting the sign) Let $c' : T \to \mathbb{R}^n$ be a twice continuously differentiable $n$-cube, injective on $\operatorname{Int} T$ with $\det\,[Dc'(t)] \ne 0$ there. There is exactly one $\varepsilon \in \{1, -1\}$ with $\varepsilon\det\,[Dc'(t)] > 0$ on $\operatorname{Int} T$. (i) If $\varepsilon = 1$, then $c'$ parametrizes $c'(T)$. (ii) If $\varepsilon = -1$, let $\varphi : S \to T$ swap the first two coordinates ($n \ge 2$) or reverse the coordinate ($n = 1$). Then $c' \circ \varphi$ parametrizes $c'(T)$, it has the same integrals as $-c'$, and $\int_{\partial(c' \circ \varphi)} \omega = -\int_{\partial c'} \omega$ for every continuously differentiable $(n-1)$-form $\omega$ on an open set containing $c'(T)$.
4. (Face vectors and flux) Let $c : T \to \mathbb{R}^n$ be an $n$-cube. (i) $N^c_i$ is continuous, and $\langle u, N^c_i(t) \rangle$ is the determinant of $[Dc(t)]$ with the $i$-th column replaced by $u$. Hence $\langle \partial_ic(t), N^c_i(t) \rangle = \det\,[Dc(t)]$ and $\langle \partial_jc(t), N^c_i(t) \rangle = 0$ for $j \ne i$; if $\det\,[Dc(t)] \ne 0$, these $n$ equations determine $N^c_i(t)$. (ii) $N^c_1 = e_1$ for $n = 1$; $N^c_1 = (\partial_2c_2, -\partial_2c_1)$ and $N^c_2 = (-\partial_1c_2, \partial_1c_1)$ for $n = 2$; $N^c_1 = \partial_2c \times \partial_3c$, $N^c_2 = \partial_3c \times \partial_1c$, $N^c_3 = \partial_1c \times \partial_2c$ for $n = 3$. (iii) Let $F$ be a vector field on an open set containing $c(T)$. For $n \ge 2$ let $\Phi_i(\sigma)$ be the integral over $T_{\hat{\imath}}$ of $\langle F(c(j_{i,\sigma}(s))), N^c_i(j_{i,\sigma}(s)) \rangle$. Then $(-1)^{i-1}\int_{c_i^+} {\operatorname{fl}_F} = \Phi_i(b_i)$, $(-1)^{i-1}\int_{c_i^-} {\operatorname{fl}_F} = \Phi_i(a_i)$, and $\int_{\partial c} {\operatorname{fl}_F} = \sum_{i=1}^{n} (\Phi_i(b_i) - \Phi_i(a_i))$. For $n = 1$ the integral is $F_1(c(b_1e_1)) - F_1(c(a_1e_1))$. (iv) Let $\det\,[Dc(t)] > 0$. If $t_i = b_i$, then $\langle c(t - he_i) - c(t), N^c_i(t) \rangle < 0$ for all sufficiently small $h > 0$; if $t_i = a_i$, then $\langle c(t + he_i) - c(t), -N^c_i(t) \rangle < 0$ for all sufficiently small $h > 0$.

By (4)(iii) the flux through $\partial c$ is the integral of the inner product of $F$ with $N^c_i$ on end faces and with $-N^c_i$ on start faces, and by (4)(iv) these vectors point to the side on which one leaves the box through that face. This does not say that they point out of the set $G$.
:::

## 직관

네모난 고무 덩어리를 늘이고 구부려 그릇에 채운다고 해 봅시다. 안쪽에서는 겹치거나 뒤집히지 않아야 하지만, 겉면끼리는 맞붙거나 한 줄로 오그라들어도 부피를 재는 데 지장이 없습니다. 공을 구면 좌표로 채우는 것이 이런 모양입니다. 정의의 세 조건 가운데 단사는 겹치지 않는다는 것이고, 행렬식이 양수라는 것은 뒤집히지 않는다는 것입니다.

$\partial G$와 $c(\partial T)$는 같은 집합이 아닐 수 있습니다. 안쪽 점은 작은 공 하나를 통째로 채우므로 $G$의 경계에 들지 않습니다. 그래서 $\partial G$의 점은 모두 겉면에서 옵니다. 거꾸로 겉면의 점이 $G$의 한가운데로 가는 일은 막을 수 없습니다. 공을 채울 때 이어 붙인 자리가 그렇습니다.

경계 위의 유량을 재려면 어느 쪽이 바깥인지 정해야 합니다. 면 벡터는 면에 접하는 방향 $\partial_jc$($j \ne i$)들과 모두 수직이고, 행렬식이 양수인 점에서는 상자에서 $i$번째 좌표를 키울 때 가는 방향 $\partial_ic$와 양의 내적을 갖습니다. 여기까지는 증명된 사실입니다. "면 벡터가 도형의 바깥을 가리킨다"는 말은 그림으로 읽은 것입니다. 이어 붙인 자리에서는 면의 양쪽이 모두 도형의 안쪽이라 그 말이 맞지 않지만, 그런 자리에서는 맞붙은 두 면의 몫이 지워집니다.

두 번 연속미분가능하다는 조건은 이 항목의 (1), (2), (4)에는 필요하지 않습니다. 경계 위의 적분과 안쪽의 적분을 [[stokes-theorem|스토크스 정리]]로 이을 때 필요하고, 이 항목에서는 (3)의 마지막 등식에서만 씁니다.

## 증명

:::idea
(1)과 (2)는 안쪽에서만 단사인 변수 바꾸기를 입방체의 확장에 쓴 것이다. (4)는 행렬식이 각 열에 대해 선형이고 같은 두 열이 있으면 $0$이라는 것에서 나온다.
:::

:::hint
- $\operatorname{vol}(G) > 0$: 공집합이 아닌 열린집합을 포함하는 집합의 부피가 $0$일 수 있는가?
- (4)의 (i): $u = \sum_q u_qe_q$로 쓰고 $i$번째 열에 대한 선형성을 쓴다.
:::

:::proof
**1의 증명.** $c$의 확장 $\hat{c} : O \to \mathbb{R}^n$을 잡는다. $t \in \operatorname{Int} T$이면 $[D\hat{c}(t)] = [Dc(t)]$의 행렬식이 $0$이 아니므로 $D\hat{c}(t)$는 가역이다([[determinant-and-invertibility|행렬식과 가역성]]의 (1), [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)). 따라서 $\hat{c}$와 $T$는 [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 (4)의 (ii)의 가정을 만족하고, $G$가 콤팩트이고 조르당 가측이라는 것, $c(\operatorname{Int} T)$가 열린집합이라는 것, $G = \overline{c(\operatorname{Int} T)}$, 그리고 (iii)이 모두 거기서 나온다. $G$가 연결이라는 것은 [[cube-in-rn|k-입방체]]의 (2)이다. 같은 (4)의 (i)에 의해 $\operatorname{Int} T \ne \emptyset$이므로 $c(\operatorname{Int} T) \ne \emptyset$이고, 이것은 $G$에 포함되는 열린집합이므로 $\operatorname{Int} G$에 포함된다([[interior-and-closure|내부와 폐포]]의 (2)). $\operatorname{Int} G \ne \emptyset$이므로 $G$는 부피가 $0$인 집합이 아니고([[set-of-content-zero|부피가 0 인 집합]]의 (5)), $G$가 조르당 가측이므로 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3)과 (6)에 의해 $\operatorname{vol}(G) > 0$이다.

**2의 증명.** $t$에서의 값이 $\det\,[Dc(t)]$인 함수는 $T$에서 연속이다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (9)를 $\hat{c}$에 쓴다). 어떤 $t \in T$에서 이 값이 음수이면 $t$를 품는 열린집합과 $T$의 교집합에서 음수이다. $T = \overline{\operatorname{Int} T}$이므로 그 열린집합은 $\operatorname{Int} T$와 만나는데, 거기서는 양수이므로 모순이다. 그래서 $|\det\,[Dc(t)]| = \det\,[Dc(t)]$이고, 첫 등식과 부피의 식은 안쪽에서만 단사인 변수 바꾸기의 (4)의 (ii)이다. 마지막 등식은 [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (7)의 (ii)에 의해 왼쪽이 $\int_T f(c(t))\det\,[Dc(t)]\,dt$라는 것에서 나온다.

**3의 증명.** $\varepsilon$이 하나뿐인 것은 [[integrals-over-cubes-and-known-integrals|입방체 위의 적분과 이미 아는 적분]]의 (5)이다. $\varepsilon = 1$이면 정의 그대로이다. $\varepsilon = -1$이라 하고 $c = c' \circ \varphi$로 쓰자. $\varphi$는 아핀이므로 모든 자연수 $r$에서 $r$번 연속미분가능하고 $c$는 두 번 연속미분가능하다(k-입방체의 (4)의 (ii), (5)). $\varphi$는 $S$에서 $T$로의 전단사이고, 좌표를 맞바꾸거나 뒤집을 뿐이므로 $\operatorname{Int} S$를 $\operatorname{Int} T$로 옮긴다([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (5)). 그래서 $c(S) = c'(T)$이고 $c$는 $\operatorname{Int} S$에서 단사이다. $s \in \operatorname{Int} S$이면 $Dc(s) = Dc'(\varphi(s)) \circ D\varphi(s)$이므로 [[matrix-product|행렬의 곱]]의 (3)과 [[determinant-of-product|곱의 행렬식]]에 의해
$$
\begin{aligned}
&\det\,[Dc(s)] \\
&\quad = \det\,[Dc'(\varphi(s))]\,\det\,[D\varphi(s)]
\end{aligned}
$$
이고, 두 인수가 모두 음수이므로 양수이다. 곧 $c$는 $c'(T)$를 매개한다. [[reparametrization-of-a-cube|입방체의 매개변수 바꾸기]]의 (2)에 의해 $c$와 $-c'$의 적분이 같다. 두 사슬은 두 번 연속미분가능하므로 [[stokes-theorem|스토크스 정리]]의 (4)와 [[boundary-of-a-cube|입방체의 경계]]의 (4)에 의해
$$
\begin{aligned}
\int_{\partial c} \omega &= \int_{\partial(-c')} \omega \\
&= -\int_{\partial c'} \omega
\end{aligned}
$$
이다.

**4의 증명.** (i) $[Dc(t)]$의 $i$번째 열을 $u$로 바꾼 행렬을 $M_u$라 하자. $u = \sum_{q=1}^{n} u_qe_q$이므로 [[determinant-of-transpose|전치행렬의 행렬식]]의 (9)의 (a)에 의해 $\det M_u = \sum_{q=1}^{n} u_q\det M_{e_q} = \langle u, N^c_i(t) \rangle$이다. $u = \partial_ic(t)$이면 $M_u = [Dc(t)]$이고, $j \ne i$이고 $u = \partial_jc(t)$이면 $M_u$의 $i$번째 열과 $j$번째 열이 같으므로 같은 항목의 (4)에 의해 $\det M_u = 0$이다. $c$의 확장 $\hat{c}$의 편도함수는 연속이므로, k번 연속미분가능한 사상의 규칙의 (7)을 $k = 0$으로 쓰면 $\partial_1\hat{c}, \dots, \partial_n\hat{c}$의 성분과 상수를 성분으로 하는 행렬의 행렬식은 연속이다. 이것을 $T$로 제한하면 $N^c_i$의 성분이므로 $N^c_i$는 연속이다. $\det\,[Dc(t)] \ne 0$이고 벡터 $w$가 같은 등식들을 만족하면 $w - N^c_i(t)$는 모든 $\partial_jc(t)$와의 내적이 $0$이다. $\partial_1c(t), \dots, \partial_nc(t)$는 일차독립이고 따라서 $\mathbb{R}^n$의 기저이므로(행렬식과 가역성의 (3)) $w - N^c_i(t)$는 자신과의 내적도 $0$이고, $w = N^c_i(t)$이다.

(ii) $n = 1$이면 $[u]$의 행렬식은 $u_1$이다. $n = 2$이면 $\det[u \; \partial_2c] = u_1\partial_2c_2 - u_2\partial_2c_1$이고 $\det[\partial_1c \; u] = -u_1\partial_1c_2 + u_2\partial_1c_1$이다. $n = 3$이면 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (7)의 (ii)에 의해 $\det[u \; v \; w] = \langle u, v \times w \rangle$이고, 열을 맞바꾸면 부호가 바뀌므로
$$
\begin{aligned}
&\det[\partial_1c \; u \; \partial_3c] \\
&\quad = -\det[u \; \partial_1c \; \partial_3c] \\
&\quad = \langle u, \partial_3c \times \partial_1c \rangle, \\
&\det[\partial_1c \; \partial_2c \; u] \\
&\quad = \langle u, \partial_1c \times \partial_2c \rangle
\end{aligned}
$$
이다. $u$를 $e_q$로 두고 정의와 견준다.

(iii) $n \ge 2$라 하고 $\sigma = b_i$, $t = j_{i,b_i}(s)$, $x = c(t)$로 쓰자. 입방체의 경계의 (1)에 의해 $s$에서 $c_i^+$의 편도함수를 차례로 늘어놓으면 $\partial_1c(t), \dots, \partial_nc(t)$에서 $\partial_ic(t)$를 뺀 열이다. 벡터 끼워 넣기와 ℝ³ 의 교대형식의 (4)와 위의 (i)에 의해 이 열에서의 ${\operatorname{fl}_{F(x)}}$의 값은 $(-1)^{i-1}\langle F(x), N^c_i(t) \rangle$이다. 적분하고 $(-1)^{i-1}$을 곱하면 첫 식이고, $\sigma = a_i$로 두면 둘째 식이다. $\partial c$에서 $c_i^+$와 $c_i^-$의 계수가 $(-1)^{i-1}$과 $-(-1)^{i-1}$이므로 더하면 셋째 식이다. $n = 1$이면 ${\operatorname{fl}_F}$는 함수 $F_1$이고([[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (1)의 (iv)) $\partial c = c(b_1e_1) - c(a_1e_1)$이다.

(iv) $t_i = b_i$라 하고 $N = N^c_i(t)$, $\lambda = \det\,[Dc(t)] > 0$으로 쓰자. $c$의 확장이 $t$에서 미분가능하므로, 충분히 작은 $h > 0$에서 $c(t - he_i) - c(t) = -h\,\partial_ic(t) + \rho(h)$이고 $\lVert \rho(h) \rVert \le \mu h$가 되는 $\mu > 0$을 $\mu\lVert N \rVert < \lambda$가 되게 잡을 수 있다($T$의 $i$번째 변의 길이가 양수이므로 작은 $h$에서 $t - he_i \in T$이다). 그러면
$$
\begin{aligned}
&\langle c(t - he_i) - c(t), N \rangle \\
&\quad \le -h\lambda + h\mu\lVert N \rVert < 0
\end{aligned}
$$
이다. $t_i = a_i$이면 $c(t + he_i) - c(t) = h\,\partial_ic(t) + \rho(h)$로 두고 $-N$과의 내적을 같은 방법으로 어림한다.
:::

## 예시와 반례

:::example[구부러진 사각형의 네 면 벡터]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$, $c(t) = (t_1, t_2 + t_1^2)$이라 합시다. $c$는 단사이고 $\det\,[Dc(t)] = 1$이므로 $G = c(T)$를 매개하고, $\operatorname{vol}(G) = 1$입니다. $\partial_1c = (1, 2t_1)$, $\partial_2c = (0, 1)$이므로
$$
\begin{aligned}
N^c_1(t) &= (1, 0), \\
N^c_2(t) &= (-2t_1, 1)
\end{aligned}
$$
입니다. 윗변 $x_2 = 1 + x_1^2$에서 $N^c_2$는 위쪽을, 아랫변 $x_2 = x_1^2$에서 $-N^c_2$는 아래쪽을 가리킵니다. 왼쪽 변에서 쓰는 것은 $-N^c_1 = (-1, 0)$입니다. $F(x) = x$이면 오른쪽 변의 몫은 $1$, 왼쪽 변은 $0$이고, 윗변은 $\int_0^1 (1 - t^2)\,dt = \frac{2}{3}$, 아랫변은 $\int_0^1 t^2\,dt = \frac{1}{3}$입니다. 합은 $2$입니다.
:::

:::example[두 좌표를 맞바꾸어 부호를 고친 원판]
$c'(t) = (t_2\cos t_1, t_2\sin t_1)$, $0 \le t_1 \le 2\pi$, $0 \le t_2 \le 1$이면 $\det\,[Dc'(t)] = -t_2$입니다. $c'$은 단위원판을 채우지만 정의의 셋째 조건을 어기므로 원판을 매개하는 입방체가 아닙니다. (3)의 (ii)처럼 두 좌표를 맞바꾸면 [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 원판이 되고, 그 행렬식은 $t_1$이라 안쪽에서 양수입니다.
:::

:::counterexample[겉면의 상이 집합의 경계보다 큰 공]
중심이 $0$이고 반지름이 $1$인 공의 입방체 $b_{0,1}$에서 $t_2 = 0$인 면의 점 $(\frac{1}{2}, 0, 0) \in T$는 $(\frac{1}{2}, 0, 0) \in \mathbb{R}^3$으로 갑니다. 이 점은 $b_{0,1}(\partial T)$의 원소이지만 공의 내부에 있어서 $\partial C(0, 1)$의 원소가 아닙니다. 이 점에서 $N_2 = \partial_3b \times \partial_1b$를 계산하면 $(0, \frac{1}{2}, 0)$이고, 여기서 $x_2$축의 양쪽 방향으로 조금 움직인 점은 모두 공에 들어 있습니다. 시작 면에서 쓰는 $-N_2$도, $t_2 = 2\pi$인 끝 면에서 쓰는 $N_2$도 공의 바깥을 가리키지 않습니다. 두 면은 같은 입방체이고 부호가 반대라 유량의 몫은 지워집니다.
:::

## 확인 질문

:::check[c 가 G 를 매개할 때 유량 식 (4)의 (iii)에서 행렬식이 0 인 점의 면 벡터는 무엇인가?]
정의가 그대로 통하므로 따로 정할 것이 없습니다. 이를테면 원판의 입방체 $q_{0,1}$에서 $t_1 = 0$이면 $\partial_2q = 0$이고 $N_1 = (\partial_2q_2, -\partial_2q_1) = (0, 0)$입니다. 한 점으로 오그라든 면의 유량이 $0$이라는 것과 맞습니다. 행렬식이 $0$이면 (i)의 등식만으로 벡터가 하나로 정해지지 않지만, 정의는 하나를 정해 줍니다.
:::

:::check[n = 1 일 때 G 를 매개하는 입방체는 어떤 사상인가?]
$c(te_1) = u(t)e_1$로 쓰면 $a_1 < t < b_1$에서 $u'(t) > 0$인 두 번 연속미분가능한 함수 $u$입니다. $u$는 $[a_1, b_1]$에서 순증가하고 $G$는 $u(a_1)e_1$과 $u(b_1)e_1$이 정하는 닫힌 상자이며 부피는 $u(b_1) - u(a_1)$입니다. $u(t) = t^3$을 $[0, 1]$에서 쓰면 왼쪽 끝에서 미분계수가 $0$이어도 조건을 만족합니다. $u' < 0$이면 (3)의 (ii)처럼 $t$를 $a_1 + b_1 - t$로 바꿉니다.
:::
