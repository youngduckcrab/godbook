---
title: 넓이는 매개변수에 기대지 않는다
title_en: Area Is Independent of the Parameters
aliases: [넓이의 매개화 불변, 넓이의 불변성, 매개변수를 바꾼 넓이, invariance of surface area, area independent of parametrization]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "정칙 매개 곡면 𝐱 의 매개변수를 연속미분가능하고 단사이며 야코비 행렬식이 0 이 아닌 φ 로 바꾸면, 콤팩트하고 조르당 가측인 T 에서 φ(T) 도 그렇고 Area(𝐱 ∘ φ; T) = Area(𝐱; φ(T)) 이다. 증명은 √(EG − F²) 이 |det[Dφ]| 배가 된다는 것과 다변수 해석학 2 의 변수 바꾸기 정리이다. 단사이고 역이 연속인 매개화로 옮기는 전이 사상에도 쓸 수 있어, 같은 상의 조각은 어느 매개화로 재도 넓이가 같다. φ 가 단사가 아니면 성립하지 않을 수 있고, 콤팩트하고 조르당 가측이 아닌 T 는 다루지 않는다."
requires: [real-function-space, euclidean-metric-on-rn, open-set-in-metric-space, compact-space, continuous-image-of-compact, differentiable-implies-continuous-in-rn, continuously-differentiable-map, total-derivative, jacobian-matrix, matrix-of-a-linear-map, determinant, determinant-and-invertibility, invertible-linear-maps, diffeomorphism-of-open-sets, injective-surjective-bijective, image-and-preimage, jordan-measurable-set, integral-over-a-jordan-measurable-set, change-of-variables-theorem, cosine-and-sine, periodicity-of-trigonometric-functions, riemann-integral, fundamental-theorem-of-calculus-first-form, regular-parametrized-surface, examples-of-parametrized-surfaces, change-of-parameters-of-a-surface, transition-map-of-parametrizations, first-fundamental-form, transformation-of-first-fundamental-form, area-of-a-parametrized-surface, k-times-continuously-differentiable, inverse-cosine, norm-in-inner-product-space]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, E Surface integral and area, p.86–87, first-order.tex:226–241, 9.8 Area formula, p.87, first-order.tex:255–270; Appendix G Multivariable calculus, A.27 Theorem, p.182, prelim.tex:713–722"
    checked: original
    note: "출처는 곡면의 영역 R 위의 적분을 한 차트 s 로 ∬_{s⁻¹(R)} h ∘ s · jac s du dv 로 정의하고, 다른 차트 s₁ 으로 계산해도 같다는 것을 'By the substitution rule' 이라고 부록의 치환 정리(A.27 Theorem)를 가리키기만 하고 넘어간다(p.86–87). A.27 Theorem(p.182)은 보렐 집합 K 위의 연속함수 h 와 K 를 품는 열린집합 위의 단사인 매끄러운 사상 f 에서 ∫_K h · jac f = ∫_{f(K)} h ∘ f⁻¹ 을 진술한다. 이 항목의 (1)은 그 한 줄을 매개 곡면의 매개변수 바꾸기로 진술하고, 그 증명을 제1 기본 형식의 변환식과 이 사이트의 변수 바꾸기 정리(콤팩트하고 조르당 가측인 집합, 단사, 그 집합 위에서 가역인 전미분, 연속인 피적분함수)로 쓴 것이다. 출처 9.8 Area formula(p.87)는 두 곡면 사이의 미분동형 s 와 영역 R 에서 ∬_R (f ∘ s) · jac s = ∫_{s(R)} f 를 진술하고 증명은 jac 의 합성 공식(➌)과 정의에서 따른다고만 적는다. 이 항목은 곡면 사이의 사상을 두지 않는다."
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, p.40–41, Exercises 2.1 의 9, p.42"
    checked: original
    note: "출처는 넓이를 ∬_U ‖x_u × x_v‖ du dv 로 계산한다고 상기시킨다(p.40–41). 그 값이 매개화에 기대지 않는다는 진술은 책 전체에서 'independent of', 'reparametriz', 'change of variables', 'surface area', 'invarian', 'element of area' 로 찾은 곳 가운데 없었다. Exercises 2.1 의 9(p.42)는 단위 구면에서 원기둥으로의 램버트 사영이 넓이를 국소적으로 지킨다는 것을 확인하게 하고, 힌트로 x_u, x_v 가 만드는 평행사변형과 x*_u, x*_v 가 만드는 평행사변형을 비교하라고 한다. 그 비교는 같은 매개변수 영역 위의 두 매개화의 넓이 요소 √(EG − F²) 를 견주는 것이고, 이 항목의 (1)처럼 한 매개화의 매개변수를 바꾸는 것과는 다른 상황이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
정칙 매개 곡면과 전미분은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 넓이 $\operatorname{Area}(\mathbf{x}; S)$는 [[area-of-a-parametrized-surface|매개 곡면의 넓이]], 매개변수를 바꾼 매개 곡면 $\mathbf{x} \circ \varphi$는 [[change-of-parameters-of-a-surface|매개변수 바꾸기]], "단사이고 역이 연속"과 전이 사상은 [[transition-map-of-parametrizations|두 매개화의 전이 사상]]의 것이다. 야코비 행렬 $[D\varphi(q)]$는 [[jacobian-matrix|야코비 행렬]], 행렬식은 [[determinant|행렬식]], 미분동형은 [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]], 조르당 가측은 [[jordan-measurable-set|조르당 가측 집합과 부피]], 콤팩트 부분집합은 [[compact-space]]의 것이다. 상 $\varphi(T)$와 단사는 [[image-and-preimage|상과 역상]]과 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다.

아래 (1), (3)에서 $U$, $V$는 $\mathbb{R}^2$의 열린집합이고, $\mathbf{x} : U \to \mathbb{R}^3$은 정칙 매개 곡면이며, $\varphi : V \to \mathbb{R}^2$는 연속미분가능하고 단사이며, 모든 $q \in V$에서 $\varphi(q) \in U$이고 $\det\,[D\varphi(q)] \ne 0$이다. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (ii)에 의해 $\mathbf{x}$와 $\varphi$는 $1$번 연속미분가능하므로, [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (2)의 (i)($k = 1$)에 의해 $\mathbf{x} \circ \varphi : V \to \mathbb{R}^3$은 정칙 매개 곡면이다. $\varphi$가 $V$에서 $U$로의 미분동형이면 이 가정은 늘 성립한다.

1. (넓이의 불변) $T \subseteq V$가 콤팩트하고 조르당 가측이면 $\varphi(T) \subseteq U$도 콤팩트하고 조르당 가측이며
   $$
   \operatorname{Area}(\mathbf{x} \circ \varphi; T) = \operatorname{Area}(\mathbf{x}; \varphi(T))
   $$
   이다.
2. (전이 사상) $k$가 자연수이고 $\mathbf{x} : U \to \mathbb{R}^3$, $\tilde{\mathbf{x}} : \tilde{U} \to \mathbb{R}^3$이 $k$번 연속미분가능한 정칙 매개 곡면이라 하자. $\mathbf{x}$는 단사이고 역이 연속이며, $\tilde{\mathbf{x}}$는 단사이고, $\tilde{\mathbf{x}}(\tilde{U}) \subseteq \mathbf{x}(U)$라 하자. $\tau : \tilde{U} \to U$를 [[transition-map-of-parametrizations|두 매개화의 전이 사상]]의 (1)의 전이 사상이라 하면, $\tau$는 (1)의 $\varphi$의 가정을 $V = \tilde{U}$로 만족한다. 따라서 $T \subseteq \tilde{U}$가 콤팩트하고 조르당 가측이면 $\tau(T)$도 그렇고, $\mathbf{x}(\tau(T)) = \tilde{\mathbf{x}}(T)$이며
   $$
   \operatorname{Area}(\tilde{\mathbf{x}}; T) = \operatorname{Area}(\mathbf{x}; \tau(T))
   $$
   이다.
3. (평면에서) $\mathbf{x}(p) = (p_1, p_2, 0)$이고 $U = \mathbb{R}^2$이면, (1)의 $T$에서
   $$
   \operatorname{Area}(\mathbf{x} \circ \varphi; T) = \operatorname{vol}(\varphi(T))
   $$
   이다. 곧 평면을 매개변수를 바꿔 잰 넓이는 상의 부피이다.

가정 밖의 경우는 다루지 않는다. $T$가 콤팩트하지 않거나 조르당 가측이 아니면 $\operatorname{Area}(\mathbf{x} \circ \varphi; T)$가 정의되지 않으므로 (1)은 그런 $T$에 대해 아무것도 말하지 않는다. $\varphi$가 단사가 아니면 (1)의 등식이 성립하지 않을 수 있다(반례 '단사가 아닌 매개변수 바꾸기').
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a regular parametrized surface and $\varphi : V \to \mathbb{R}^2$ continuously differentiable and injective with $\varphi(V) \subseteq U$ and $\det[D\varphi(q)] \ne 0$ for all $q$ (for instance a diffeomorphism $V \to U$).

1. If $T \subseteq V$ is compact and Jordan measurable, then so is $\varphi(T)$, and $\operatorname{Area}(\mathbf{x} \circ \varphi; T) = \operatorname{Area}(\mathbf{x}; \varphi(T))$.
2. If $\mathbf{x}$ is injective with continuous inverse, $\tilde{\mathbf{x}}$ is injective and $\tilde{\mathbf{x}}(\tilde{U}) \subseteq \mathbf{x}(U)$, the transition map $\tau$ satisfies the hypotheses of (1), $\mathbf{x}(\tau(T)) = \tilde{\mathbf{x}}(T)$, and $\operatorname{Area}(\tilde{\mathbf{x}}; T) = \operatorname{Area}(\mathbf{x}; \tau(T))$.
3. For the plane $(p_1, p_2, 0)$ this gives $\operatorname{Area}(\mathbf{x} \circ \varphi; T) = \operatorname{vol}(\varphi(T))$.

Sets $T$ that are not compact and Jordan measurable are not covered, since the area is not defined for them; without injectivity of $\varphi$ the equality in (1) can fail.
:::

## 직관

같은 곡면 조각에 두 장의 모눈종이를 붙였다고 생각해 봅시다. 둘째 종이의 작은 정사각형은 첫째 종이에서는 넓이가 약 $|\det[D\varphi]|$배인 평행사변형이 됩니다. 한편 [[transformation-of-first-fundamental-form|매개변수 바꾸기와 제1 기본 형식]]의 (2)에 의해 둘째 종이의 넓이 배율 $\sqrt{EG - F^2}$은 첫째 종이의 배율의 $|\det[D\varphi]|$배입니다. 두 배율이 서로 맞물려서, 어느 종이로 재도 곡면의 넓이는 같습니다. 이 맞물림을 정확히 말한 것이 변수 바꾸기 정리입니다.

$\varphi$가 단사여야 하는 까닭은 변수 바꾸기 정리가 그 가정을 쓰기 때문이고, 넓이 자체도 그 가정 없이는 상에 붙지 않습니다. 둘째 종이가 첫째 종이를 두 겹으로 덮으면 둘째 종이로 잰 넓이는 두 배가 됩니다(반례 '단사가 아닌 매개변수 바꾸기').

## 증명

:::idea
피적분함수의 변환식 $\sqrt{\tilde{E}\tilde{G} - \tilde{F}^2} = |\det[D\varphi]| \cdot \sqrt{EG - F^2} \circ \varphi$를 변수 바꾸기 정리의 오른쪽에 넣는다. (2)는 전이 사상이 (1)의 가정을 만족한다는 것을 확인하는 일이다.
:::

:::proof
**가정의 확인.** $\varphi$가 $V$에서 $U$로의 미분동형이면 [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (1)에 의해 모든 $q$에서 $D\varphi(q)$가 가역이고 $\det\,[D\varphi(q)] \ne 0$이며, 미분동형은 전단사이고 연속미분가능하므로 위의 가정이 성립한다.

**(1).** $\varphi$는 연속미분가능하므로 [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (2)에 의해 연속이고, [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 $\varphi(T)$는 콤팩트 부분집합이다. 가정에 의해 $\varphi(T) \subseteq \varphi(V) \subseteq U$이다. $T$의 모든 점 $q$에서 $\det\,[D\varphi(q)] \ne 0$이므로 [[determinant-and-invertibility|행렬식과 가역성]]의 (1)에 의해 $[D\varphi(q)]$는 가역이고, [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $D\varphi(q)$는 가역이다. 따라서 열린집합 $V$, 연속미분가능하고 단사인 $\varphi$, 집합 $T$는 [[change-of-variables-theorem|변수 바꾸기 정리]]의 (1), (2)의 가정($n = 2$, $g = \varphi$, $S = T$)을 만족하고, 그 (2)에 의해 $\varphi(T)$는 조르당 가측이다.

$p \in \varphi(T)$에서의 값이 $\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$인 함수를 $f : \varphi(T) \to \mathbb{R}$라 하면, [[first-fundamental-form|제1 기본 형식]]의 (5)에 의해 $f$는 연속이다. 변수 바꾸기 정리의 (1)에 의해
$$
\begin{aligned}
&\operatorname{Area}(\mathbf{x}; \varphi(T)) = \int_{\varphi(T)} f \\
&\quad = \int_T f(\varphi(q))\,\bigl|\det\,[D\varphi(q)]\bigr|\,dq
\end{aligned}
$$
이다. $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$로 쓰면, [[transformation-of-first-fundamental-form|매개변수 바꾸기와 제1 기본 형식]]의 (2)에 의해 모든 $q \in T$에서
$$
\begin{aligned}
&f(\varphi(q))\,\bigl|\det\,[D\varphi(q)]\bigr| \\
&\quad = \sqrt{E_{\tilde{\mathbf{x}}}(q)G_{\tilde{\mathbf{x}}}(q) - F_{\tilde{\mathbf{x}}}(q)^2}
\end{aligned}
$$
이다. 두 피적분함수가 $T$ 위에서 같은 함수이므로 마지막 적분은 $\operatorname{Area}(\tilde{\mathbf{x}}; T)$이다.

**(2).** [[transition-map-of-parametrizations|두 매개화의 전이 사상]]의 (1)의 (i)에 의해 모든 $q \in \tilde{U}$에서 $\mathbf{x}(\tau(q)) = \tilde{\mathbf{x}}(q)$이고 $\tau$는 $k$번 연속미분가능하므로 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (ii)와 (1)의 (ii)에 의해 연속미분가능하다. 같은 항목의 (1)의 (ii)에 의해 모든 $q$에서 $\det\,[D\tau(q)] \ne 0$이고, $\tau(q) \in U$이다. $\tau(q) = \tau(q')$이면 $\tilde{\mathbf{x}}(q) = \mathbf{x}(\tau(q)) = \mathbf{x}(\tau(q')) = \tilde{\mathbf{x}}(q')$이고 $\tilde{\mathbf{x}}$가 단사이므로 $q = q'$이다. 곧 $\tau$는 단사이고, (1)의 가정을 만족한다. [[transformation-of-first-fundamental-form|매개변수 바꾸기와 제1 기본 형식]]의 (4)에 의해 $\tilde{\mathbf{x}} = \mathbf{x} \circ \tau$이므로 (1)에서 $\operatorname{Area}(\tilde{\mathbf{x}}; T) = \operatorname{Area}(\mathbf{x}; \tau(T))$이다. 또 $\mathbf{x}(\tau(T)) = \{\mathbf{x}(\tau(q)) : q \in T\} = \{\tilde{\mathbf{x}}(q) : q \in T\} = \tilde{\mathbf{x}}(T)$이다.

**(3).** [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (7)의 (i)에 의해 $\operatorname{Area}(\mathbf{x}; \varphi(T)) = \operatorname{vol}(\varphi(T))$이고, (1)을 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[평면의 극좌표로 잰 넓이]
$V = \{q \in \mathbb{R}^2 : q_1 > 0,\ 0 < q_2 < \pi\}$로 두고 $\varphi(q) = (q_1\cos q_2,\ q_1\sin q_2)$라 합시다. $[D\varphi(q)]$의 행렬식은 $q_1 > 0$이고([[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 반례 '전미분은 늘 가역이지만 단사가 아닌 사상'에서 같은 사상의 계산), 이 $V$에서 $\varphi$는 단사입니다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\lVert \varphi(q) \rVert = q_1$이므로, $\varphi(q) = \varphi(q')$이면 $q_1 = q_1'$이고, 그러면 $\cos q_2 = \cos q_2'$인데 $q_2$, $q_2'$이 $(0, \pi)$에 있으므로 [[inverse-cosine|아크코사인]]의 (1)의 (i)에 의해 $q_2 = q_2'$입니다.

평면 $\mathbf{x}(p) = (p_1, p_2, 0)$에 대해 $\mathbf{x} \circ \varphi(q) = (q_1\cos q_2,\ q_1\sin q_2,\ 0)$이고, 그 넓이 배율은 [[transformation-of-first-fundamental-form|매개변수 바꾸기와 제1 기본 형식]]의 (2)에 의해 $q_1 \cdot 1 = q_1$입니다. $1 \le q_1 \le 2$, $\pi/4 \le q_2 \le 3\pi/4$인 좌표 직사각형 $T$에서 [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (5)로 계산하면
$$
\begin{aligned}
&\operatorname{Area}(\mathbf{x} \circ \varphi; T) \\
&\quad = \int_1^2 \Bigl( \int_{\pi/4}^{3\pi/4} s\,dt \Bigr)\,ds = \frac{3\pi}{4}
\end{aligned}
$$
입니다. (3)에 의해 이것은 반지름 $1$과 $2$인 두 원 사이에서 각이 $\pi/4$부터 $3\pi/4$까지인 부채꼴 띠 $\varphi(T)$의 부피이고, 초등 기하에서 알던 고리의 넓이 $\pi(2^2 - 1^2)$의 $1/4$과 같은 수입니다.
:::

:::counterexample[단사가 아닌 매개변수 바꾸기]
위의 $\varphi$를 $V' = \{q \in \mathbb{R}^2 : q_1 > 0\}$ 전체에서 생각하면 전미분은 늘 가역이지만 $\varphi((q_1, q_2 + 2\pi)) = \varphi(q)$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (4)) 단사가 아닙니다. $T_1$을 $1 \le q_1 \le 2$, $0 \le q_2 \le 2\pi$인 좌표 직사각형, $T_2$를 $1 \le q_1 \le 2$, $0 \le q_2 \le 4\pi$인 좌표 직사각형이라 하면, 같은 주기성으로 $\varphi(T_1) = \varphi(T_2)$입니다. 그러나 매개 곡면의 넓이의 (5)로 계산하면
$$
\begin{aligned}
\operatorname{Area}(\mathbf{x} \circ \varphi; T_1) &= 2\pi \cdot \tfrac{3}{2} = 3\pi, \\
\operatorname{Area}(\mathbf{x} \circ \varphi; T_2) &= 4\pi \cdot \tfrac{3}{2} = 6\pi
\end{aligned}
$$
입니다. 두 값이 다르므로, 같은 집합 $\varphi(T_1) = \varphi(T_2)$ 위의 어떤 수도 두 넓이와 모두 같을 수는 없습니다. (1)에서 $\varphi$가 단사라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(1)에서 $\det\,[D\varphi(q)]$가 음수인 점이 있어도 되는가?]
됩니다. 가정은 $0$이 아니라는 것뿐이고, 증명에 들어가는 것은 절댓값 $|\det[D\varphi(q)]|$입니다. 예를 들어 $\varphi(q) = (q_2, q_1)$은 행렬식이 $-1$이고 단위 법벡터의 방향을 뒤집지만([[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (4)) 넓이는 바꾸지 않습니다. 넓이는 방향을 갖지 않는 양입니다.
:::

:::check[(2)에서 $\tilde{\mathbf{x}}$가 단사라는 가정은 어디에 쓰이는가?]
전이 사상 $\tau$가 단사라는 것에 쓰입니다. $\tau(q) = \tau(q')$이면 $\tilde{\mathbf{x}}(q) = \tilde{\mathbf{x}}(q')$이고, 여기서 $q = q'$을 얻으려면 $\tilde{\mathbf{x}}$가 단사여야 합니다. 거꾸로 $\tau$가 단사이면 $\tilde{\mathbf{x}} = \mathbf{x} \circ \tau$도 단사입니다($\mathbf{x}$가 단사이므로). 그러니 $\tilde{\mathbf{x}}$가 단사가 아니면 $\tau$도 단사가 아니어서 (1)을 쓸 수 없습니다.
:::
