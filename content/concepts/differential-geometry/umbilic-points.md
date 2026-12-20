---
title: 모든 점이 배꼽점인 곡면
title_en: Surfaces All of Whose Points Are Umbilic
aliases: [배꼽점만 있는 곡면, 전체 배꼽 곡면, 모든 점이 배꼽점, totally umbilic surface, all points umbilic]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "매개 곡면의 점 p 가 배꼽점인 것은 정확히 어떤 실수 c 가 있어 ∂ⱼν(p) = −c∂ⱼ𝐱(p) 일 때이고, 이때 c = H(p) 이다. 연결 열린집합 위의 세 번 연속미분가능한 정칙 매개 곡면의 모든 점이 배꼽점이면 평균 곡률은 상수 k 이다. k = 0 이면 단위 법벡터가 상수이고 상이 아핀 접평면 하나에 들며, k ≠ 0 이면 점 c₀ = 𝐱 + k⁻¹ν 가 상수이고 상이 중심 c₀, 반지름 1/|k| 인 구면 위에 있다. 거꾸로 상이 평면에 들면 모든 점이 평면점이고 구면 위에 있으면 모든 점이 배꼽점이다. 매개변수 영역이 연결이 아니면 평균 곡률이 조각마다 다를 수 있다."
requires: [real-number-arithmetic, standard-inner-product, norm-in-inner-product-space, linear-independence, linear-map, open-ball, pasting-lemma, partial-derivative, total-derivative, jacobian-matrix, continuously-differentiable-map, k-times-continuously-differentiable, zero-derivative-on-connected-open-set, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, second-fundamental-form, derivatives-of-unit-normal, shape-operator, examples-of-shape-operator, principal-curvatures, gauss-and-mean-curvature, gauss-curvature-and-local-shape, curvatures-under-change-of-parameters-and-rigid-motion]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Proposition 2.2 와 Example 2, p.46; Definition (umbilic, planar point), p.50; 2.2 Exercises, 연습문제 14, p.55; 2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, Proof of Theorem 3.6, p.62; Appendix, Proposition 2.4, p.117"
    checked: original
    note: "출처 Proposition 2.2(p.46)는 모든 점에서 모양 연산자가 O 이면 곡면이 한 평면의 부분집합이라 하고, 증명에서 n_u = n_v = 0 이므로 부록 Proposition 2.4(p.117)에 의해 n 이 상수라 한 뒤 '(This is why we assume our surfaces are connected.)' 라고 적는다. 이 항목의 (3)이 이것이고, 출처가 곡면에 두는 연결 가정을 이 항목은 매개변수 영역 U 가 연결 열린집합이라는 가정으로 둔다. Example 2(p.46)는 원점 중심, 반지름 a 인 구면에서 n = (1/a)x 이고 S_P 가 접평면 위의 −1/a 배 항등사상이라 한다. (5)의 (ii)가 중심을 c₀ 로 옮긴 같은 계산이다. 연습문제 14(p.55)는 모든 점에서 S_P(V) = k(P)V 일 때 (a) D_{x_u}n = n_u = −kx_u, D_{x_v}n = n_v = −kx_v 를 알맞게 미분해 k_u, k_v 를 구하고 k 가 상수임을 보이라 하고, (b) 'We showed in Proposition 2.2 that M is planar when k = 0. Show that when k ≠ 0, M is (a portion of) a sphere.' 라고 한다. (1), (2), (4)가 그 연습문제의 진술과 풀이 길이다. 2.3절 Theorem 3.6 (Liebmann) 의 증명(p.62, Lemma 3.7 뒤에 놓인 'Proof of Theorem 3.6')은 'If every point is umbilic, then by Exercise 2.2.14, we know that M is a sphere.' 라고 이 연습문제를 인용한다. p.50 의 Definition 은 k₁ = k₂ 인 점을 umbilic, k₁ = k₂ = 0 인 점을 planar point 라 부른다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, D Shape operator, 10.8 Exercise 와 10.9 Advanced exercise, p.96, surfaces-curvature.tex:364–382"
    checked: original
    note: "출처 10.8 Exercise 는 주곡률이 모든 점에서 1 인 곡면에서 (a) Shape_p(w) = w 이고 (b) 점 q = p + ν(p) 가 p 에 기대지 않으므로 곡면이 q 를 중심으로 하는 단위 구면의 부분집합임을 보이라 한다. 이 항목의 (4)는 k = 1 일 때 같은 점 c₀ = 𝐱(q) + ν(q) 를 쓰고, 주곡률이 상수라는 가정 대신 모든 점이 배꼽점이라는 가정에서 (2)로 상수임을 얻는다. 10.9 Advanced exercise 는 모양 연산자가 0 인 연결 집합 Z₀ 이 한 평면에 놓인다는 것을 보이라 한다. 이 항목의 (3)이 매개 곡면판의 같은 내용이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$와 아핀 접평면은 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 그 편도함수 $\partial_j \nu_{\mathbf{x}}(p)$는 [[derivatives-of-unit-normal|단위 법벡터의 편도함수]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]], 주곡률 $k_{\mathbf{x},1}(p) \le k_{\mathbf{x},2}(p)$와 배꼽점, 평면점은 [[principal-curvatures|주곡률과 주방향]], 평균 곡률 $H_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 것이다. 연결 열린집합과 "상수"는 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 것이고, 열린 공 $B(c, r)$는 [[open-ball]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이다.

1. (한 점의 판정) $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고 $p \in U$라 하자. $p$가 $\mathbf{x}$의 배꼽점인 것은 정확히 어떤 실수 $c$가 있어 $j = 1, 2$에서
   $$
   \partial_j \nu_{\mathbf{x}}(p) = -c\,\partial_j \mathbf{x}(p)
   $$
   일 때이다. 이때 $c = H_{\mathbf{x}}(p) = k_{\mathbf{x},1}(p) = k_{\mathbf{x},2}(p)$이고, 모든 $v \in T_p\mathbf{x}$에서 $\operatorname{Shape}_{\mathbf{x}}(p)(v) = cv$이다.

   아래 (2)–(4)에서 $U$는 공집합이 아닌 연결 열린집합이고, $\mathbf{x} : U \to \mathbb{R}^3$은 $3$번 연속미분가능한 정칙 매개 곡면이며, $U$의 모든 점이 $\mathbf{x}$의 배꼽점이다. $\nu = \nu_{\mathbf{x}}$로 줄여 쓴다.
2. (평균 곡률은 상수) $H_{\mathbf{x}}$는 상수이다. 그 값을 $k$로 쓰면 모든 $q \in U$와 $j = 1, 2$에서 $\partial_j \nu(q) = -k\,\partial_j \mathbf{x}(q)$이다.
3. ($k = 0$이면 평면) $k = 0$이면 $U$의 모든 점이 평면점이다. 더 일반적으로, $U$가 공집합이 아닌 연결 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이며 $U$의 모든 점이 $\mathbf{x}$의 평면점이면, $\nu_{\mathbf{x}}$는 상수이다. 그 값을 $\nu_0$이라 하면 모든 $p, q \in U$에서 $\langle \mathbf{x}(q) - \mathbf{x}(p), \nu_0 \rangle = 0$이다. 곧 모든 $p \in U$에서 $\mathbf{x}$의 상은 $\mathbf{x}$의 $p$에서의 아핀 접평면에 포함된다.
4. ($k \ne 0$이면 구면) $k \ne 0$이면 $q \in U$에서의 값이 $\mathbf{x}(q) + k^{-1}\nu(q)$인 사상은 상수이다. 그 값을 $c_0$이라 하면 모든 $q \in U$에서
   $$
   \begin{aligned}
   \nu(q) &= -k\,\bigl(\mathbf{x}(q) - c_0\bigr), \\
   \lVert \mathbf{x}(q) - c_0 \rVert &= |k|^{-1}
   \end{aligned}
   $$
   이다. 곧 $\mathbf{x}$의 상은 중심이 $c_0$이고 반지름이 $|k|^{-1}$인 구면 $\{y \in \mathbb{R}^3 : \lVert y - c_0 \rVert = |k|^{-1}\}$에 포함된다.
5. (거꾸로) $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이라 하자($U$가 연결일 것은 요구하지 않는다).
   - (i) $0_{\mathbb{R}^3}$이 아닌 $n \in \mathbb{R}^3$과 $y_0 \in \mathbb{R}^3$이 있어 모든 $q \in U$에서 $\langle \mathbf{x}(q) - y_0, n \rangle = 0$이면, $U$의 모든 점이 $\mathbf{x}$의 평면점이다.
   - (ii) $r > 0$과 $c_0 \in \mathbb{R}^3$이 있어 모든 $q \in U$에서 $\lVert \mathbf{x}(q) - c_0 \rVert = r$이면, $U$의 모든 점이 $\mathbf{x}$의 배꼽점이다. 이때 $q \in U$마다 $\nu_{\mathbf{x}}(q) = \sigma\, r^{-1}\bigl(\mathbf{x}(q) - c_0\bigr)$인 $\sigma \in \{1, -1\}$이 하나 있고, $H_{\mathbf{x}}(q) = -\sigma r^{-1}$이다. $U$가 공집합이 아닌 연결 열린집합이고 $\mathbf{x}$가 $3$번 연속미분가능하면 이 $\sigma$는 $U$의 모든 점에서 같다.
6. (연결이 필요하다) $U = B(0_{\mathbb{R}^2}, 1) \cup B((3, 0), 1)$로 두고, $h : U \to \mathbb{R}$를 $B(0_{\mathbb{R}^2}, 1)$의 점에서 $h(p) = \sqrt{4 - p_1^2 - p_2^2}$, $B((3, 0), 1)$의 점에서 $h(p) = 0$으로 정하자. $h$의 그래프 매개화 $\mathbf{x}(p) = (p_1,\ p_2,\ h(p))$는 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이고 $U$의 모든 점이 배꼽점이지만, $H_{\mathbf{x}}$는 $B(0_{\mathbb{R}^2}, 1)$에서 $-\tfrac{1}{2}$, $B((3, 0), 1)$에서 $0$이어서 상수가 아니다. 따라서 (2)에서 $U$가 연결이라는 가정을 뺄 수 없다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open.

1. For a twice continuously differentiable regular parametrized surface $\mathbf{x}$, a point $p$ is umbilic if and only if there is a real $c$ with $\partial_j \nu_{\mathbf{x}}(p) = -c\,\partial_j \mathbf{x}(p)$ for $j = 1, 2$; then $c = H_{\mathbf{x}}(p) = k_{\mathbf{x},1}(p) = k_{\mathbf{x},2}(p)$.
2. Let $U$ be a nonempty connected open set and $\mathbf{x}$ a three times continuously differentiable regular parametrized surface all of whose points are umbilic. Then $H_{\mathbf{x}}$ is a constant $k$ and $\partial_j \nu = -k\,\partial_j \mathbf{x}$ everywhere.
3. If $k = 0$, every point is planar. More generally, if $U$ is a nonempty connected open set and every point of a twice continuously differentiable regular parametrized surface $\mathbf{x}$ is planar, then $\nu_{\mathbf{x}}$ is a constant $\nu_0$ and the image of $\mathbf{x}$ lies in the affine tangent plane at every point.
4. If $k \ne 0$, the point $c_0 = \mathbf{x}(q) + k^{-1}\nu(q)$ does not depend on $q$, $\nu(q) = -k(\mathbf{x}(q) - c_0)$, and the image lies on the sphere of center $c_0$ and radius $|k|^{-1}$.
5. Conversely, if the image of a twice continuously differentiable regular parametrized surface lies in a plane, every point is planar; if it lies on a sphere of radius $r$ and center $c_0$, every point is umbilic, $\nu_{\mathbf{x}}(q) = \sigma r^{-1}(\mathbf{x}(q) - c_0)$ with $\sigma \in \{1, -1\}$ and $H_{\mathbf{x}}(q) = -\sigma r^{-1}$.
6. Connectedness cannot be dropped: on the union of two disjoint discs, the graph of a function that is a hemisphere of radius $2$ over one disc and $0$ over the other has only umbilic points, but its mean curvature takes the values $-\tfrac12$ and $0$.
:::

## 직관

배꼽점에서는 모양 연산자가 수의 곱하기이므로, 어느 방향으로 움직여도 바늘 $\nu$가 그 방향으로 같은 비율 $-H$만큼 기웁니다((1)). 모든 점이 배꼽점이면 그 비율이 점마다 다를 수 있는 것처럼 보이지만, 두 방향의 기울기를 한 번 더 미분해 순서를 바꾸면 비율의 변화가 두 접벡터의 일차결합으로 $0$이 되어야 하므로 비율은 상수입니다((2)). 이 단계에서 $\mathbf{x}$와 $\nu$를 한 번 더 미분하므로 세 번 연속미분가능을 가정합니다.

비율이 $0$이면 바늘이 전혀 기울지 않으므로 바늘은 한 방향으로 고정되고, 곡면은 그 방향에 수직인 평면 하나에 놓입니다((3)). 비율이 $k \ne 0$이면 각 점에서 바늘을 따라 $k^{-1}$만큼 간 점 $\mathbf{x} + k^{-1}\nu$가 움직이지 않습니다. 그 고정된 점이 구의 중심이고, 곡면의 모든 점이 중심에서 $|k|^{-1}$만큼 떨어져 있습니다((4)). $k > 0$이면 $\nu = -k(\mathbf{x} - c_0)$는 중심 쪽을, $k < 0$이면 바깥쪽을 가리킵니다.

"상수"라는 결론은 매개변수 영역이 한 덩어리일 때만 나옵니다. 떨어진 두 조각에서는 조각마다 다른 상수가 될 수 있어, 한 조각은 평면에, 다른 조각은 구면에 놓일 수 있습니다((6)).

## 증명

:::idea
(1)은 모양 연산자가 기저 위의 값으로 정해진다는 것과 가우스 곡률과 평균 곡률의 (3)이다. (2)는 $\partial_1 \nu = -H\partial_1 \mathbf{x}$와 $\partial_2 \nu = -H\partial_2 \mathbf{x}$를 각각 둘째, 첫째 변수로 미분해 빼고, 이계 편도함수의 대칭과 $\partial_1 \mathbf{x}$, $\partial_2 \mathbf{x}$의 일차독립을 쓴다. (3), (4)는 편도함수가 모두 $0$인 사상이 연결 열린집합 위에서 상수라는 것이다.
:::

:::proof
아래에서 $\mathbf{x}$의 편도함수와 단위 법벡터의 편도함수가 모든 점에서 있다는 것은 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)과 단위 법벡터의 편도함수의 머리말이 주는 것이다.

**편도함수가 0 인 사상.** 먼저 다음을 적어 둔다. $U$가 연결 열린집합이고 $f : U \to \mathbb{R}^3$이 연속미분가능하며 모든 $q \in U$와 $j = 1, 2$에서 $\partial_j f(q) = 0_{\mathbb{R}^3}$이면 $f$는 상수이다. 실제로 $f$는 $U$에서 미분가능하고, [[jacobian-matrix|야코비 행렬]]의 (1)에 의해 $Df(q)e_j = \partial_j f(q) = 0_{\mathbb{R}^3}$이므로 모든 $h \in \mathbb{R}^2$에서 선형성에 의해 $Df(q)h = h_1 Df(q)e_1 + h_2 Df(q)e_2 = 0_{\mathbb{R}^3}$, 곧 $Df(q) = o$이다. 연결 열린집합 위에서 전미분이 0 인 사상의 (2)에 의해 $f$는 상수이다. 실숫값 함수 $\varphi : U \to \mathbb{R}$가 연속미분가능하고 모든 점에서 $\partial_1 \varphi = \partial_2 \varphi = 0$이어도 같다: 야코비 행렬의 (4)에 의해 $\varphi$의 벡터는 $(\partial_1 \varphi(q), \partial_2 \varphi(q)) = 0_{\mathbb{R}^2}$이므로 그 항목의 (4)에 의해 $\varphi$는 상수이다.

**(1)** $p$가 배꼽점이면 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (3)에 의해 모든 $v \in T_p\mathbf{x}$에서 $\operatorname{Shape}_{\mathbf{x}}(p)(v) = H_{\mathbf{x}}(p)\,v$이므로, 모양 연산자의 정의 $\operatorname{Shape}_{\mathbf{x}}(p)(\partial_j \mathbf{x}(p)) = -\partial_j \nu_{\mathbf{x}}(p)$에 $v = \partial_j \mathbf{x}(p)$를 넣으면 $c = H_{\mathbf{x}}(p)$로 식이 성립한다. 거꾸로 실수 $c$가 그 식을 만족하면, 선형사상 $S : T_p\mathbf{x} \to T_p\mathbf{x}$, $S(v) = cv$는 $S(\partial_j \mathbf{x}(p)) = -\partial_j \nu_{\mathbf{x}}(p)$를 만족하므로 [[shape-operator|모양 연산자]]의 (1)에 의해 $S = \operatorname{Shape}_{\mathbf{x}}(p)$이다. $T_p\mathbf{x}$의 $0_{\mathbb{R}^3}$이 아닌 모든 원소, 예를 들어 $\partial_1 \mathbf{x}(p)$가 $c$에 속하는 고유벡터이므로 $c$는 고윳값이다. 거꾸로 $\lambda$가 고윳값이고 $v \ne 0_{\mathbb{R}^3}$이 그 고유벡터이면 $\lambda v = cv$이어서 $(\lambda - c)v = 0_{\mathbb{R}^3}$이고 $\lambda = c$이다. 곧 고윳값은 $c$ 하나뿐이고, [[principal-curvatures|주곡률과 주방향]]의 (1)에 의해 $k_{\mathbf{x},1}(p)$와 $k_{\mathbf{x},2}(p)$는 고윳값이므로 둘 다 $c$이다. 따라서 $p$는 배꼽점이고, 가우스 곡률과 평균 곡률의 (1)에 의해 $H_{\mathbf{x}}(p) = \tfrac{1}{2}(c + c) = c$이다.

**(2)** $H = H_{\mathbf{x}}$로 줄여 쓴다. $\mathbf{x}$가 $3$번 연속미분가능하므로 가우스 곡률과 평균 곡률의 (5)에 의해 $H$는 연속미분가능하고, [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (3)의 (i)에 의해 $\nu$는 $2$번 연속미분가능하다. 또 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (i)에 의해 사상 $\partial_1 \mathbf{x}$, $\partial_2 \mathbf{x}$는 $2$번 연속미분가능하다. (1)에 의해 모든 $q \in U$에서
$$
\begin{aligned}
\partial_1 \nu(q) &= -H(q)\,\partial_1 \mathbf{x}(q), \\
\partial_2 \nu(q) &= -H(q)\,\partial_2 \mathbf{x}(q)
\end{aligned}
$$
이다. $i \in \{1, 2, 3\}$에서 셋째 줄까지의 성분을 보자. 야코비 행렬의 (1)에 의해 $\partial_1 \nu(q)$의 $i$번째 성분은 $\partial_1 \nu_i(q)$이므로, 첫 식은 $U$ 위의 함수로서 $\partial_1 \nu_i = -H\,\partial_1 \mathbf{x}_i$라는 것이다. 오른쪽은 연속미분가능한 두 실숫값 함수의 곱이므로 [[partial-derivative|편도함수와 방향 미분계수]]의 (5)에 의해 둘째 변수로 편미분하면
$$
\begin{aligned}
&\partial_2 \partial_1 \nu_i(q) \\
&\quad = -\partial_2 H(q)\,\partial_1 \mathbf{x}_i(q) \\
&\qquad - H(q)\,\partial_2 \partial_1 \mathbf{x}_i(q)
\end{aligned}
$$
이고, 같은 방법으로 둘째 식을 첫째 변수로 편미분하면
$$
\begin{aligned}
&\partial_1 \partial_2 \nu_i(q) \\
&\quad = -\partial_1 H(q)\,\partial_2 \mathbf{x}_i(q) \\
&\qquad - H(q)\,\partial_1 \partial_2 \mathbf{x}_i(q)
\end{aligned}
$$
이다. [[second-fundamental-form|제2 기본 형식]]의 (1)의 (i), (ii)를 $2$번 연속미분가능한 두 사상 $\nu$와 $\mathbf{x}$에 쓰면 $\partial_2 \partial_1 \nu_i(q) = \partial_1 \partial_2 \nu_i(q)$이고 $\partial_2 \partial_1 \mathbf{x}_i(q) = \partial_1 \partial_2 \mathbf{x}_i(q)$이다. 두 식을 빼면 모든 $i$에서 $\partial_2 H(q)\,\partial_1 \mathbf{x}_i(q) - \partial_1 H(q)\,\partial_2 \mathbf{x}_i(q) = 0$, 곧
$$
\begin{aligned}
&\partial_2 H(q)\,\partial_1 \mathbf{x}(q) - \partial_1 H(q)\,\partial_2 \mathbf{x}(q) \\
&\quad = 0_{\mathbb{R}^3}
\end{aligned}
$$
이다. [[regular-parametrized-surface|정칙 매개 곡면]]의 (1)의 (가)에 의해 $\partial_1 \mathbf{x}(q)$, $\partial_2 \mathbf{x}(q)$는 [[linear-independence|일차독립과 일차종속]]이므로 $\partial_1 H(q) = \partial_2 H(q) = 0$이다. 이것이 모든 $q$에서 성립하므로 위의 "편도함수가 0 인 사상"에 의해 $H$는 상수이다. 그 값 $k$를 (1)의 식에 넣으면 마지막 문장이 나온다.

**(3)** $k = 0$이면 (1)에 의해 모든 점에서 $k_{\mathbf{x},1} = k_{\mathbf{x},2} = 0$이므로 모든 점이 평면점이다. 이제 둘째 문장의 가정 아래에서 $\nu = \nu_{\mathbf{x}}$로 쓰자. 모든 점이 평면점이므로 (1)의 $c$는 $0$이고 모든 점에서 $\partial_j \nu = 0_{\mathbb{R}^3}$이다. 단위 법벡터의 (3)의 (i)에 의해 $\nu$는 연속미분가능하므로, "편도함수가 0 인 사상"에 의해 $\nu$는 상수 $\nu_0$이다. $p \in U$를 고정하고 $g(q) = \langle \mathbf{x}(q) - \mathbf{x}(p), \nu_0 \rangle$로 두자. 성분으로 적으면 $g(q) = \nu_{0,1}(\mathbf{x}_1(q) - \mathbf{x}_1(p)) + \nu_{0,2}(\mathbf{x}_2(q) - \mathbf{x}_2(p)) + \nu_{0,3}(\mathbf{x}_3(q) - \mathbf{x}_3(p))$이므로, 편도함수와 방향 미분계수의 (5)와 (6)의 (i), 야코비 행렬의 (1)에 의해 $g$는 연속미분가능하고
$$
\begin{aligned}
\partial_j g(q) &= \langle \partial_j \mathbf{x}(q), \nu_0 \rangle \\
&= \langle \partial_j \mathbf{x}(q), \nu(q) \rangle = 0
\end{aligned}
$$
이다(마지막 등호는 단위 법벡터의 (1)). 따라서 $g$는 상수이고 $g(q) = g(p) = 0$이다. 이 $g$는 $\mathbf{x}$의 $p$에서의 높이 함수이므로 [[gauss-curvature-and-local-shape|가우스 곡률의 부호와 접평면 근처의 모양]]의 (1)에 의해 모든 $\mathbf{x}(q)$는 $p$에서의 아핀 접평면에 속한다.

**(4)** $c(q) = \mathbf{x}(q) + k^{-1}\nu(q)$로 둔다. $c$는 연속미분가능하고, 편도함수와 방향 미분계수의 (5)와 (2)에 의해
$$
\begin{aligned}
\partial_j c(q) &= \partial_j \mathbf{x}(q) + k^{-1}\partial_j \nu(q) \\
&= \partial_j \mathbf{x}(q) - k^{-1}k\,\partial_j \mathbf{x}(q) \\
&= 0_{\mathbb{R}^3}
\end{aligned}
$$
이다. 따라서 $c$는 상수 $c_0$이다. $c_0 = \mathbf{x}(q) + k^{-1}\nu(q)$를 정리하면 $\nu(q) = -k(\mathbf{x}(q) - c_0)$이고, $\lVert \nu(q) \rVert = 1$(단위 법벡터의 (1))이므로 $|k|\,\lVert \mathbf{x}(q) - c_0 \rVert = 1$, 곧 $\lVert \mathbf{x}(q) - c_0 \rVert = |k|^{-1}$이다.

**(5)** (i) $g(q) = \langle \mathbf{x}(q) - y_0, n \rangle$는 모든 점에서 $0$인 함수이다. (3)에서와 같이 성분으로 계산하면 $\partial_\ell g(q) = \langle \partial_\ell \mathbf{x}(q), n \rangle$이고, 이 함수를 다시 편미분하면 제2 기본 형식의 (1)의 (i)과 편도함수와 방향 미분계수의 (5)에 의해 $\partial_m \partial_\ell g(q) = \langle \partial_m \partial_\ell \mathbf{x}(q), n \rangle$이다. $g$는 상수함수 $0$이므로 [[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (i)에 의해 $\partial_\ell g$는 모든 점에서 $0$인 함수이고, 같은 이유로 $\partial_m \partial_\ell g$도 그렇다. 따라서 $\ell, m \in \{1, 2\}$에서
$$
\langle \partial_\ell \mathbf{x}(q), n \rangle = \langle \partial_m \partial_\ell \mathbf{x}(q), n \rangle = 0
$$
이다. 앞의 것에 의해 $n$은 $T_q\mathbf{x}$의 모든 원소에 수직이므로, 단위 법벡터의 (1)에 의해 $\lVert n \rVert^{-1}n$은 $\nu_{\mathbf{x}}(q)$나 $-\nu_{\mathbf{x}}(q)$이다. 곧 $\nu_{\mathbf{x}}(q) = s\,n$인 $0$이 아닌 실수 $s$가 있고, 제2 기본 형식의 정의에 의해 $L_{\mathbf{x}}(q) = s\langle \partial_1 \partial_1 \mathbf{x}(q), n \rangle = 0$이며 $M_{\mathbf{x}}(q)$, $N_{\mathbf{x}}(q)$도 $0$이다. 모양 연산자의 (3)에 의해 $\operatorname{Shape}_{\mathbf{x}}(q)$는 영사상이고, 이것은 (1)의 식이 $c = 0$으로 성립한다는 것이므로 (1)에 의해 $k_{\mathbf{x},1}(q) = k_{\mathbf{x},2}(q) = 0$이다.

(ii) $\mathbf{y} = \mathbf{x} - c_0$, 곧 정칙 매개 곡면의 (3)의 (iii)에서 $a = 1$, $b = -c_0$로 둔 사상은 $2$번 연속미분가능한 정칙 매개 곡면이고 모든 $q$에서 $\lVert \mathbf{y}(q) \rVert = r$이다. [[examples-of-shape-operator|모양 연산자의 예]]의 (1)에 의해 $q$마다 $\nu_{\mathbf{y}}(q) = \sigma r^{-1}\mathbf{y}(q)$인 $\sigma \in \{1, -1\}$이 하나 있고 모든 $v \in T_q\mathbf{y}$에서 $\operatorname{Shape}_{\mathbf{y}}(q)(v) = -\sigma r^{-1}v$이다. 단위 법벡터의 (4)의 (iii)과 모양 연산자의 (4)의 (iii)($a = 1$)에 의해 $\nu_{\mathbf{x}}(q) = \nu_{\mathbf{y}}(q)$, $T_q\mathbf{x} = T_q\mathbf{y}$이고 $\operatorname{Shape}_{\mathbf{x}}(q) = \operatorname{Shape}_{\mathbf{y}}(q)$이다. 따라서 $\nu_{\mathbf{x}}(q) = \sigma r^{-1}(\mathbf{x}(q) - c_0)$이고, $j = 1, 2$에서 $-\partial_j \nu_{\mathbf{x}}(q) = \operatorname{Shape}_{\mathbf{x}}(q)(\partial_j \mathbf{x}(q)) = -\sigma r^{-1}\partial_j \mathbf{x}(q)$이므로 (1)에 의해 $q$는 배꼽점이고 $H_{\mathbf{x}}(q) = -\sigma r^{-1}$이다. $U$가 연결이고 $\mathbf{x}$가 $3$번 연속미분가능하면 모든 점이 배꼽점이므로 (2)에 의해 $H_{\mathbf{x}} = -\sigma r^{-1}$이 상수이고, 따라서 $\sigma = -rH_{\mathbf{x}}$도 상수이다.

**(6)** 두 공 $B_1 = B(0_{\mathbb{R}^2}, 1)$과 $B_2 = B((3, 0), 1)$은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (5)($n = 2$)에 의해 서로소인 열린집합이다. $B_1 \subseteq B(0_{\mathbb{R}^2}, 2)$이므로 $h|_{B_1}$은 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (3)($r = 2$)의 함수를 $B_1$로 제한한 것이고, $h|_{B_2}$는 상수함수이다. 둘 다 모든 $k$에서 $k$번 연속미분가능하다(k번 연속미분가능한 함수의 (3)과 편도함수와 방향 미분계수의 (6)의 (i)).

먼저 "두 제한 $u|_{B_1}$, $u|_{B_2}$가 $k$번 연속미분가능한 함수 $u : U \to \mathbb{R}$는 $k$번 연속미분가능하다"를 $k$에 대한 귀납으로 보인다. $k = 0$이면 [[pasting-lemma|붙이기 보조정리]]의 (2)와 k번 연속미분가능한 함수의 (1)의 (i)이다. $k$에서 성립한다고 하고 두 제한이 $k + 1$번 연속미분가능하다고 하자. $q \in B_i$이면 편도함수와 방향 미분계수의 (1)의 (iii)에 의해 $\partial_j u(q)$가 있고 $\partial_j(u|_{B_i})(q)$와 같다. 곧 함수 $\partial_j u : U \to \mathbb{R}$의 $B_i$로의 제한은 $\partial_j(u|_{B_i})$이고, 이것은 k번 연속미분가능한 함수의 (2)의 (i)에 의해 $k$번 연속미분가능하며 특히 연속이다. 이어 붙이기 보조정리의 (2)에 의해 $\partial_j u$는 연속이므로 연속미분가능한 사상의 (1)에 의해 $u$는 연속미분가능하고, 귀납 가정에 의해 $\partial_j u$는 $k$번 연속미분가능하므로 k번 연속미분가능한 함수의 (2)의 (i)에 의해 $u$는 $k + 1$번 연속미분가능하다.

따라서 $h$는 모든 $k$에서 $k$번 연속미분가능하고, 매개 곡면의 예의 (1)에 의해 $\mathbf{x}$는 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이다. $q \in B_1$이면 $\lVert \mathbf{x}(q) \rVert^2 = q_1^2 + q_2^2 + 4 - q_1^2 - q_2^2 = 4$이므로 $\lVert \mathbf{x}(q) \rVert = 2$이다. $\mathbf{x}|_{B_1}$에 (5)의 (ii)를 쓰면($c_0 = 0_{\mathbb{R}^3}$, $r = 2$) $B_1$의 점은 배꼽점이고 $\nu_{\mathbf{x}}(q) = \tfrac{\sigma}{2}\mathbf{x}(q)$이다. 단위 법벡터의 (5)의 (i)에 의해 $\nu_{\mathbf{x}}(q)$의 셋째 성분은 양수이고 $\mathbf{x}(q)$의 셋째 성분 $h(q)$도 양수이므로 $\sigma = 1$이고 $H_{\mathbf{x}}(q) = -\tfrac{1}{2}$이다. $q \in B_2$이면 $\mathbf{x}(q)$의 셋째 성분이 $0$이므로 $n = (0, 0, 1)$, $y_0 = 0_{\mathbb{R}^3}$으로 (5)의 (i)을 $\mathbf{x}|_{B_2}$에 쓰면 $q$는 평면점이고, (1)에 의해 $H_{\mathbf{x}}(q) = 0$이다. 여기서 $\mathbf{x}|_{B_i}$의 배꼽점과 평균 곡률이 $\mathbf{x}$의 것과 같다는 것은 [[curvatures-under-change-of-parameters-and-rigid-motion|매개변수 바꾸기·강체 운동과 곡률]]의 (3)이다.
:::

## 예시와 반례

:::example[구면 좌표의 띠에서 중심을 되찾기]
반지름 $r$인 구면 좌표를 띠 $S = \{p : |p_1| < \pi/2\}$로 제한한 $\mathbf{x}|_S$를 보겠습니다. [[examples-of-shape-operator|모양 연산자의 예]]의 (1)의 (iii)에 의해 모든 점에서 $\sigma = -1$, 곧 $\nu(q) = -r^{-1}\mathbf{x}(q)$입니다. (5)의 (ii)($c_0 = 0_{\mathbb{R}^3}$)에 의해 모든 점이 배꼽점이고 $H = -\sigma r^{-1} = r^{-1}$입니다. (4)의 $k$에 해당하는 수 $r^{-1}$로 (4)의 점을 계산하면
$$
\begin{aligned}
&\mathbf{x}(q) + k^{-1}\nu(q) \\
&\quad = \mathbf{x}(q) + r\bigl(-r^{-1}\mathbf{x}(q)\bigr) = 0_{\mathbb{R}^3}
\end{aligned}
$$
이어서 중심 $c_0 = 0_{\mathbb{R}^3}$과 반지름 $|k|^{-1} = r$을 그대로 되찾습니다. $k > 0$이므로 $\nu = -k(\mathbf{x} - c_0)$는 중심 쪽을 가리킵니다. 위반구에서는 $\sigma = 1$, $H = -r^{-1}$이고 $\mathbf{x}(q) + k^{-1}\nu(q) = \mathbf{x}(q) - r \cdot r^{-1}\mathbf{x}(q)$로 역시 중심은 원점이며, 바늘은 바깥쪽을 가리킵니다.
:::

:::counterexample[평균 곡률이 상수인 원기둥은 구면에도 평면에도 놓이지 않는다]
반지름 $r$인 원기둥에서는 모든 점에서 $H = (2r)^{-1}$로 평균 곡률이 상수이고 $K = 0$입니다([[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (iii)). 그러나 $H^2 - K = (2r)^{-2} \ne 0$이므로 같은 항목의 (3)에 의해 어느 점도 배꼽점이 아닙니다. 그래서 (5)의 (ii)에 의해 원기둥의 상은 어떤 구면에도 포함되지 않고, 평면점도 없으므로 (5)의 (i)에 의해 어떤 평면에도 포함되지 않습니다. (2)–(4)의 결론을 얻으려면 "평균 곡률이 상수"가 아니라 "모든 점이 배꼽점"이어야 합니다.
:::

## 확인 질문

:::check[모든 점이 평면점이면 상은 늘 평면 하나에 놓이는가?]
매개변수 영역이 연결이 아니면 그렇지 않습니다. (6)의 $U = B(0_{\mathbb{R}^2}, 1) \cup B((3, 0), 1)$에서 첫째 공 위에서 $0$, 둘째 공 위에서 $1$인 함수의 그래프 매개화는 (6)의 증명과 같은 귀납으로 모든 $k$에서 $k$번 연속미분가능하고, (5)의 (i)을 두 공에 따로 쓰면 모든 점이 평면점입니다. 단위 법벡터는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (i)에 의해 모든 점에서 $(0, 0, 1)$로 상수이지만, 상은 높이 $0$과 $1$인 서로 다른 두 수평 평면에 나뉘어 있습니다. 높이 함수 $\langle \mathbf{x}(q) - \mathbf{x}(p), \nu_0 \rangle$의 편도함수가 모두 $0$이어도, (3)의 증명에서 그 함수가 상수라고 결론하는 데 연결이 쓰였습니다.
:::

:::check[(2)에서 세 번 연속미분가능하다는 가정은 어디에 쓰이는가?]
$\partial_1 \nu = -H\partial_1 \mathbf{x}$를 둘째 변수로 한 번 더 미분하려면 $H$가 편미분가능하고 $\nu$의 이계 편도함수가 있어 그 순서를 바꿀 수 있어야 합니다. $\mathbf{x}$가 $3$번 연속미분가능하면 $H$는 $1$번, $\nu$는 $2$번 연속미분가능해 둘 다 성립합니다. $2$번 연속미분가능하기만 하면 $H$는 연속이라는 것밖에 알 수 없어 이 증명은 쓰이지 않습니다. (1)과 (5), 그리고 모든 점이 평면점일 때의 (3)의 둘째 문장은 $2$번 연속미분가능에서 성립합니다. 평면점에서는 $\partial_j \nu = 0$이 (1)에서 바로 나와 $H$를 미분할 필요가 없기 때문입니다.
:::
