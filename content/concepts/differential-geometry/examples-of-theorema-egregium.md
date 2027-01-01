---
title: 빼어난 정리의 예
title_en: Examples for the Theorema Egregium
aliases: [현수면과 나선면, 구면은 평면에 펼 수 없다, 원뿔을 펼치기, catenoid and helicoid, the sphere cannot be flattened, developing a cone]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "값이 평면 y₃ = 0 안에 있는 매개 곡면은 제2 기본 형식이 0 이어서 K = H = 0 이다. 현수면과 다시 매긴 나선면 (sinh p₁ cos p₂, sinh p₁ sin p₂, p₂) 는 E = G = cosh² p₁, F = 0 이 같아 곡선의 길이를 지키며 대응하고 가우스 곡률이 같지만 제2 기본 형식은 다르다. 구면에 값이 있는 매개 곡면과 평면에 값이 있는 매개 곡면은 가우스 곡률이 달라 곡선의 길이를 지키며 대응할 수 없다. 원뿔과 그것을 펼친 평면은 길이를 지키며 대응하지만 평균 곡률이 다르다."
requires: [real-function-space, definition-of-pi, riemann-integral, length-of-a-curve, hyperbolic-cosine-and-sine, cosine-and-sine, derivatives-of-cosine-and-sine, standard-inner-product, cross-product, partial-derivative, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, regular-parametrized-surface, examples-of-parametrized-surfaces, surface-of-revolution, unit-normal-of-parametrized-surface, first-fundamental-form, angle-and-orthogonal-parametrization, second-fundamental-form, gauss-and-mean-curvature, minimal-parametrized-surface, examples-of-gauss-curvature, theorema-egregium, length-preserving-maps-and-first-fundamental-form]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, Corollary 3.2 뒤 문단, p.60; 2.3 Exercises, 연습문제 9, p.65, 연습문제 18, p.66; 2.1 Exercises, 연습문제 3, p.41, 연습문제 10, p.42; 2.2 Exercises, 연습문제 3, p.53"
    checked: original
    note: "출처는 Corollary 3.2 바로 뒤에서 평면과 원기둥은 locally isometric 이므로 원기둥은 평평하고, 구의 가우스 곡률은 0 이 아니므로 구는 평면과 locally isometric 일 수 없으며 'there is no way to map the earth \"faithfully\" (preserving distance)—even locally—on a piece of paper' 라고 적는다(p.60). 이 항목의 (3)은 그 결론을 같은 정의역의 두 매개 곡면에 대해 진술한 것이다. 연습문제 2.1.3 의 d(p.41)와 2.2.3 의 d(p.53)는 현수면 a(cosh u cos v, cosh u sin v, u) 의 E, F, G 와 제2 기본 형식, H, K 를 구하게 하고, (2)의 𝐤 는 a = 1 인 그것이어서 (2)의 증명의 𝐤 쪽 계산은 같은 계산이다. 연습문제 18(p.66)은 현수면 x(u, v) = (−cosh u sin v, cosh u cos v, u) 와 나선면 y(u, v) = (u cos v, u sin v, v) 의 두 기본 형식을 구하게 하고, (c)에서 'Replace u with sinh u in the parametrization of the helicoid' 라는 힌트로 두 곡면이 locally isometric 임을 보이게 한다. (a)는 두 곡면의 두 기본 형식을 구하고 둘 다 극소 곡면임을 확인하게 한다. 이 항목의 (2)와 확인 질문 '(2)의 두 매개 곡면에서 주곡률은 같은가?'는 같은 발상이다. 이 사이트의 현수면은 출처의 것과 둘째 매개변수가 π/2 만큼 어긋난 (cosh p₁ cos p₂, cosh p₁ sin p₂, p₁) 이고, 다시 매긴 나선면은 출처의 y 에서 u 를 sinh u 로 바꾼 것이다. 연습문제 9의 a(p.65)는 I = I* 이고 합동이 아닌 매개 곡면 x, x* 의 예를 들라고 한다. (2)와 (4)의 두 짝은 그런 예이다(제2 기본 형식이나 평균 곡률이 다르다). 연습문제 2.1.10(p.42)은 평면의 부채꼴('pacman') (u cos v, u sin v, 0) 과 x*(u, v) = (cu cos(v/c), cu sin(v/c), √(1 − c²)u) 의 E, F, G 가 같음을 계산해 그 대응이 국소 등거리임을 보이게 한다. (4)의 원뿔과 그것을 펼친 평면은 같은 발상이고, (4)의 두 매개 곡면은 c = 1/√2 일 때 출처의 x* 와 부채꼴의 매개화에 u = √2 p₁, v = p₂/√2 를 넣은 것이다."
  - ref: petrunin-curves-and-surfaces
    loc: "18 Semigeodesic charts, G Intrinsic isometries, p.160, polar-chart.tex:684–691; H The remarkable theorem, 18.16 Theorem 뒤 문단, p.161, polar-chart.tex:768–771; 11 Curves in a surface, B Euler’s formula, 11.8 Exercise, 11.9 Exercise, p.101, surfaces-curvature.tex:630–642"
    checked: original
    note: "출처는 길이를 지키는 사상의 예로 s(x, y) = (cos x, sin x, y) 로 평면을 원기둥에 감는 사상을 든다(p.160). (4)의 원뿔을 펼친 평면은 같은 종류의 대응을 원뿔에서 본 것이다. 18.16 Theorem 뒤 문단은 평면의 가우스 곡률은 0 이고 단위 구면은 1 이므로 단위 구면의 열린 영역을 평면으로 보내는 매끄러운 길이 보존 사상은 없고, 그래서 어떤 지도에도 왜곡이 있다고 적는다(p.161). (3)은 같은 결론을 두 매개 곡면이 3번 연속미분가능할 때 진술한 것이다. 출처는 각주에서 매끄러움이 꼭 필요하다고 적는다('Smoothness is essential'). 11.8, 11.9 Exercise(p.101)는 (cosh z)² = x² + y² 로 주어진 현수면과 s(u, v) = (u sin v, u cos v, v) 의 나선면이 극소 곡면임을 보이라고 한다. 확인 질문 '(2)의 두 매개 곡면에서 주곡률은 같은가?'가 쓰는 H = 0 은 같은 사실이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$와 사상의 이계 편도함수는 [[second-fundamental-form|제2 기본 형식]], 가우스 곡률 $K_{\mathbf{x}}$와 평균 곡률 $H_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]], "곡선의 길이를 지키며 대응한다"는 [[length-preserving-maps-and-first-fundamental-form|곡선의 길이를 지키는 대응과 제1 기본 형식]]의 것이다. $\cosh$, $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이다.

1. (평면 안의 매개 곡면) $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고 모든 $q \in U$에서 $\mathbf{x}(q)$의 셋째 성분이 $0$이면, 모든 $q \in U$에서 $L_{\mathbf{x}}(q) = M_{\mathbf{x}}(q) = N_{\mathbf{x}}(q) = 0$이고 $K_{\mathbf{x}}(q) = H_{\mathbf{x}}(q) = 0$이다.
2. (현수면과 다시 매긴 나선면) $\mathbf{k}, \mathbf{y} : \mathbb{R}^2 \to \mathbb{R}^3$을
   $$
   \begin{aligned}
   \mathbf{k}(p) &= (\cosh p_1 \cos p_2,\ \cosh p_1 \sin p_2,\ p_1), \\
   \mathbf{y}(p) &= (\sinh p_1 \cos p_2,\ \sinh p_1 \sin p_2,\ p_2)
   \end{aligned}
   $$
   로 정하자. 둘은 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이고, 모든 $p \in \mathbb{R}^2$에서
   $$
   \begin{aligned}
   &E_{\mathbf{k}}(p) = G_{\mathbf{k}}(p) = E_{\mathbf{y}}(p) = G_{\mathbf{y}}(p) = \cosh^2 p_1, \\
   &F_{\mathbf{k}}(p) = F_{\mathbf{y}}(p) = 0
   \end{aligned}
   $$
   이다. 따라서 둘은 곡선의 길이를 지키며 대응하고, 모든 $p$에서 $K_{\mathbf{k}}(p) = K_{\mathbf{y}}(p) = -1/\cosh^4 p_1$이며 $H_{\mathbf{k}}(p) = H_{\mathbf{y}}(p) = 0$이다. 그러나 모든 $p$에서
   $$
   \begin{aligned}
   (L_{\mathbf{k}}, M_{\mathbf{k}}, N_{\mathbf{k}})(p) &= (-1,\ 0,\ 1), \\
   (L_{\mathbf{y}}, M_{\mathbf{y}}, N_{\mathbf{y}})(p) &= (0,\ -1,\ 0)
   \end{aligned}
   $$
   이어서 제2 기본 형식은 어느 점에서도 같지 않다.
3. (구면과 평면) $r > 0$이고 $U$가 공집합이 아니며, $\mathbf{x}, \tilde{\mathbf{x}} : U \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 매개 곡면이고 모든 $q \in U$에서 $\lVert \mathbf{x}(q) \rVert = r$이며 $\tilde{\mathbf{x}}(q)$의 셋째 성분이 $0$이라 하자. 그러면 $\mathbf{x}$와 $\tilde{\mathbf{x}}$는 곡선의 길이를 지키며 대응하지 않는다.
4. (원뿔과 그것을 펼친 평면) $U = \{p \in \mathbb{R}^2 : p_1 > 0\}$에서 $\mathbf{x}, \tilde{\mathbf{x}} : U \to \mathbb{R}^3$을
   $$
   \begin{aligned}
   \mathbf{x}(p) &= (p_1 \cos p_2,\ p_1 \sin p_2,\ p_1), \\
   \tilde{\mathbf{x}}(p) &= \bigl(\sqrt{2}\,p_1 \cos(p_2/\sqrt{2}), \\
   &\qquad \sqrt{2}\,p_1 \sin(p_2/\sqrt{2}),\ 0\bigr)
   \end{aligned}
   $$
   로 정하자. 둘은 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이고, 모든 $p \in U$에서 $E = 2$, $F = 0$, $G = p_1^2$이 두 매개 곡면에서 같다. 따라서 둘은 곡선의 길이를 지키며 대응하고 $K_{\mathbf{x}}(p) = K_{\tilde{\mathbf{x}}}(p) = 0$이지만, $H_{\mathbf{x}}(p) = 1/(2\sqrt{2}\,p_1) \ne 0 = H_{\tilde{\mathbf{x}}}(p)$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open.

1. A $2$ times continuously differentiable regular parametrized surface with values in the plane $y_3 = 0$ has $L = M = N = 0$ and $K = H = 0$ everywhere.
2. The catenoid $\mathbf{k}(p) = (\cosh p_1\cos p_2, \cosh p_1\sin p_2, p_1)$ and the reparametrized helicoid $\mathbf{y}(p) = (\sinh p_1\cos p_2, \sinh p_1\sin p_2, p_2)$ both have $E = G = \cosh^2 p_1$, $F = 0$; hence they preserve lengths of curves, $K = -1/\cosh^4 p_1$ and $H = 0$ for both, but $(L, M, N)$ is $(-1, 0, 1)$ for $\mathbf{k}$ and $(0, -1, 0)$ for $\mathbf{y}$.
3. If $U \ne \varnothing$ and $\mathbf{x}, \tilde{\mathbf{x}}$ are $3$ times continuously differentiable regular parametrized surfaces on $U$ with values on a sphere of radius $r$ and in the plane $y_3 = 0$ respectively, they do not preserve lengths of curves.
4. On $p_1 > 0$, the cone $(p_1\cos p_2, p_1\sin p_2, p_1)$ and the developed plane $(\sqrt{2}p_1\cos(p_2/\sqrt{2}),\allowbreak \sqrt{2}p_1\sin(p_2/\sqrt{2}), 0)$ both have $E = 2$, $F = 0$, $G = p_1^2$; they preserve lengths of curves and have $K = 0$, but their mean curvatures are $1/(2\sqrt{2}p_1)$ and $0$.
:::

## 직관

빼어난 정리는 $E$, $F$, $G$가 같으면 가우스 곡률이 같다는 것입니다. 이 항목의 예들은 그 정리가 말하는 것과 말하지 않는 것을 보여 줍니다.

현수면은 줄을 늘어뜨린 곡선을 돌린 곡면이고, 나선면은 나선 계단 모양입니다. 겉모습은 전혀 다르지만, 나선면의 반지름 방향 매개변수를 $\sinh p_1$로 바꾸면 두 매개화의 $E$, $F$, $G$가 똑같아집니다. 그래서 현수면의 조각을 찢거나 늘리지 않고 휘어 나선면의 조각으로 만들 수 있고, 두 곡면의 가우스 곡률은 대응하는 점마다 같습니다. 그런데 제2 기본 형식은 다릅니다. 가우스 곡률은 제2 기본 형식의 행렬식이고, 행렬식은 같아도 행렬은 다를 수 있습니다.

원뿔은 종이를 말아서 만들 수 있으므로 펼치면 평면의 부채꼴이 됩니다. 두 매개 곡면은 곡선의 길이를 지키며 대응하고 둘 다 가우스 곡률이 $0$입니다. 하지만 평균 곡률은 원뿔에서 $0$이 아니고 평면에서 $0$이어서, 평균 곡률은 $E$, $F$, $G$로 정해지지 않습니다. 반대로 구면은 가우스 곡률이 $0$이 아니므로, 구면의 어떤 조각도 세 번 연속미분가능한 매개화로는 평면에 곡선의 길이를 지키며 펼 수 없습니다. 이 결론은 두 매개화가 세 번 연속미분가능하다는 가정 아래의 것입니다.

:::figure{name="examples-of-theorema-egregium" alt="왼쪽은 현수면, 오른쪽은 나선면. 현수면의 허리 원은 나선면의 축으로, 현수면의 세로 곡선은 나선면의 곧은 선으로 옮겨져 있고, 두 곡면의 대응하는 자리에 점이 하나씩 있다."}
왼쪽은 (2)의 현수면 $\mathbf{k}$이고, 오른쪽은 $\theta$를 $0^\circ$에서 $90^\circ$로 올리면 현수면에서 나선면 $\mathbf{y}$로 휘어 갑니다. 중간의 곡면들도 $E$, $F$, $G$가 모두 같게 만든 것이어서, 대응하는 점의 가우스 곡률이 변하지 않습니다. 주황은 $p_1 = 0$, 초록은 $p_2 = 0$인 곡선이고, $|p_1| \le 1.2$, $|p_2| \le \pi$인 조각만 그렸습니다.
:::

## 증명

:::idea
(1)은 법벡터가 $(0, 0, \pm 1)$이고 이계 편도함수의 셋째 성분이 $0$이라는 것이다. (2)와 (4)는 편도함수를 계산해 $E$, $F$, $G$를 맞추고 [[theorema-egregium|가우스의 빼어난 정리]]의 (2)를 쓰며, 제2 기본 형식과 평균 곡률은 직접 계산하거나 앞 항목의 값을 쓴다. (3)은 빼어난 정리의 (3)이다.
:::

:::proof
"규칙"은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 번호이다.

**(1)** $q \in U$라 하자. $\mathbf{x}$의 셋째 성분 함수가 상수함수 $0$이므로 그 편도함수와 이계 편도함수는 $0$이다. 제2 기본 형식의 (1)의 (i)에 의해 $\partial_1 \mathbf{x}(q)$, $\partial_2 \mathbf{x}(q)$와 모든 이계 편도함수 $\partial_m \partial_\ell \mathbf{x}(q)$의 셋째 성분은 $0$이다. $\partial_1 \mathbf{x}(q) = (a_1, a_2, 0)$, $\partial_2 \mathbf{x}(q) = (b_1, b_2, 0)$이라 하면 [[cross-product|외적]]의 정의에 의해 $\partial_1 \mathbf{x}(q) \times \partial_2 \mathbf{x}(q) = (0,\ 0,\ a_1b_2 - a_2b_1)$이고, 정칙이므로 이것은 영벡터가 아니다. [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 정의에 의해 $\nu_{\mathbf{x}}(q) = (0, 0, \sigma)$이고 $\sigma$는 $1$이나 $-1$이다. 따라서 [[standard-inner-product|표준내적]]으로 $\langle \partial_m \partial_\ell \mathbf{x}(q), \nu_{\mathbf{x}}(q) \rangle = 0$이고, 제2 기본 형식의 정의로 $L_{\mathbf{x}}(q) = M_{\mathbf{x}}(q) = N_{\mathbf{x}}(q) = 0$이다. 가우스 곡률과 평균 곡률의 (2)에 의해 $K_{\mathbf{x}}(q) = H_{\mathbf{x}}(q) = 0$이다.

**(2)** 쌍곡코사인과 쌍곡사인의 (4)에 의해 $\cosh' = \sinh$, $\sinh' = \cosh$이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\cos' = -\sin$, $\sin' = \cos$이다. 성분 함수는 한 변수 함수와 좌표 함수의 합성과 곱이므로 규칙 (1), (2), (6)에 의해 $\mathbf{k}$와 $\mathbf{y}$는 모든 $k$에서 $k$번 연속미분가능하다. 아래에서 $c = \cos p_2$, $s = \sin p_2$, $C = \cosh p_1$, $S = \sinh p_1$로 쓴다(이 증명 안에서만). 규칙 (6)의 미분 공식으로
$$
\begin{aligned}
\partial_1 \mathbf{k}(p) &= (Sc,\ Ss,\ 1), &
\partial_2 \mathbf{k}(p) &= (-Cs,\ Cc,\ 0), \\
\partial_1 \mathbf{y}(p) &= (Cc,\ Cs,\ 0), &
\partial_2 \mathbf{y}(p) &= (-Ss,\ Sc,\ 1)
\end{aligned}
$$
이다. [[cosine-and-sine|코사인과 사인]]의 (4)의 $c^2 + s^2 = 1$과 쌍곡코사인과 쌍곡사인의 (2)의 $C^2 - S^2 = 1$로
$$
\begin{aligned}
E_{\mathbf{k}} &= S^2 + 1 = C^2, & F_{\mathbf{k}} &= -SCcs + SCsc = 0, \\
G_{\mathbf{k}} &= C^2, & & \\
E_{\mathbf{y}} &= C^2, & F_{\mathbf{y}} &= -CScs + CSsc = 0, \\
G_{\mathbf{y}} &= S^2 + 1 = C^2
\end{aligned}
$$
이다. 외적의 정의로
$$
\begin{aligned}
\partial_1 \mathbf{k} \times \partial_2 \mathbf{k} &= (-Cc,\ -Cs,\ SC), \\
\partial_1 \mathbf{y} \times \partial_2 \mathbf{y} &= (Cs,\ -Cc,\ CS)
\end{aligned}
$$
이고, 둘 다 노름의 제곱이 $C^2(1 + S^2) = C^4 > 0$이므로 영벡터가 아니어서 [[regular-parametrized-surface|정칙 매개 곡면]]의 (1)에 의해 $\mathbf{k}$, $\mathbf{y}$는 정칙이고
$$
\begin{aligned}
\nu_{\mathbf{k}}(p) &= C^{-1}(-c,\ -s,\ S), \\
\nu_{\mathbf{y}}(p) &= C^{-1}(s,\ -c,\ S)
\end{aligned}
$$
이다. 이계 편도함수는
$$
\begin{aligned}
\partial_1\partial_1 \mathbf{k} &= (Cc,\ Cs,\ 0), &
\partial_1\partial_2 \mathbf{k} &= (-Ss,\ Sc,\ 0), \\
\partial_2\partial_2 \mathbf{k} &= (-Cc,\ -Cs,\ 0), & & \\
\partial_1\partial_1 \mathbf{y} &= (Sc,\ Ss,\ 0), &
\partial_1\partial_2 \mathbf{y} &= (-Cs,\ Cc,\ 0), \\
\partial_2\partial_2 \mathbf{y} &= (-Sc,\ -Ss,\ 0) & &
\end{aligned}
$$
이므로 법벡터와 내적하면 $L_{\mathbf{k}} = -C/C = -1$, $M_{\mathbf{k}} = (Ssc - Scs)/C = 0$, $N_{\mathbf{k}} = C/C = 1$, $L_{\mathbf{y}} = (Scs - Ssc)/C = 0$, $M_{\mathbf{y}} = (-Cs^2 - Cc^2)/C = -1$, $N_{\mathbf{y}} = (-Scs + Ssc)/C = 0$이다.

$E$, $F$, $G$가 $\mathbb{R}^2$ 위에서 같으므로 곡선의 길이를 지키는 대응과 제1 기본 형식의 (1)에 의해 두 매개 곡면은 곡선의 길이를 지키며 대응하고, 빼어난 정리의 (1)에 의해 $K_{\mathbf{k}} = K_{\mathbf{y}}$이다. 그 값은 가우스 곡률과 평균 곡률의 (2)로 $K_{\mathbf{k}}(p) = (-1 \cdot 1 - 0)/C^4 = -1/C^4$이다($\mathbf{y}$에서도 $(0 - 1)/C^4$로 같다). 같은 (2)의 평균 곡률의 식으로 $H_{\mathbf{k}}(p) = (C^2 \cdot 1 + C^2 \cdot (-1))/(2C^4) = 0$이고 $H_{\mathbf{y}}(p) = 0$이다. $L_{\mathbf{k}}(p) = -1 \ne 0 = L_{\mathbf{y}}(p)$이므로 제2 기본 형식은 어느 점에서도 같지 않다.

**(3)** $p \in U$라 하자. 가우스 곡률과 평균 곡률의 (6)의 (ii)에 의해 $K_{\mathbf{x}}(p) = r^{-2}$이고, (1)에 의해 $K_{\tilde{\mathbf{x}}}(p) = 0$이다. $r^{-2} \ne 0$이므로 빼어난 정리의 (3)에 의해 둘은 곡선의 길이를 지키며 대응하지 않는다.

**(4)** $\mathbf{x}$는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (6)의 원뿔을 $U$로 제한한 것이고, [[surface-of-revolution|회전면]]의 (5)에 의해 $I = \{t \in \mathbb{R} : t > 0\}$ 위의 $\alpha(t) = (t, t)$의 회전면이다. 회전면의 (1)과 [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (i)에 의해 $\mathbf{x}$는 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이고 $E_{\mathbf{x}}(p) = \lVert \alpha'(p_1) \rVert^2 = 2$, $F_{\mathbf{x}}(p) = 0$, $G_{\mathbf{x}}(p) = p_1^2$이다. [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (4)에 의해 $K_{\mathbf{x}}(p) = 0$이고 $H_{\mathbf{x}}(p) = 1/(2\sqrt{2}\,p_1)$이다.

$\tilde{\mathbf{x}}$의 성분 함수는 좌표 함수와 일차함수, $\cos$, $\sin$의 합성과 곱이므로 규칙 (1), (2), (6)에 의해 모든 $k$에서 $k$번 연속미분가능하다. $c = \cos(p_2/\sqrt{2})$, $s = \sin(p_2/\sqrt{2})$로 쓰면 규칙 (6)의 미분 공식으로
$$
\begin{aligned}
\partial_1 \tilde{\mathbf{x}}(p) &= (\sqrt{2}\,c,\ \sqrt{2}\,s,\ 0), \\
\partial_2 \tilde{\mathbf{x}}(p) &= (-p_1 s,\ p_1 c,\ 0)
\end{aligned}
$$
이다(둘째 식에서 $\sqrt{2}\,p_1 \cdot (1/\sqrt{2}) = p_1$). 외적은 $(0,\ 0,\ \sqrt{2}\,p_1(c^2 + s^2)) = (0, 0, \sqrt{2}\,p_1)$이고 $p_1 > 0$이므로 영벡터가 아니어서 정칙 매개 곡면의 (1)에 의해 $\tilde{\mathbf{x}}$는 정칙이다. $c^2 + s^2 = 1$로 $E_{\tilde{\mathbf{x}}}(p) = 2$, $F_{\tilde{\mathbf{x}}}(p) = -\sqrt{2}\,p_1 cs + \sqrt{2}\,p_1 sc = 0$, $G_{\tilde{\mathbf{x}}}(p) = p_1^2$이다. 셋째 성분이 $0$이므로 (1)에 의해 $K_{\tilde{\mathbf{x}}}(p) = H_{\tilde{\mathbf{x}}}(p) = 0$이다.

$E$, $F$, $G$가 $U$ 위에서 같으므로 곡선의 길이를 지키는 대응과 제1 기본 형식의 (1)에 의해 둘은 곡선의 길이를 지키며 대응한다. $p_1 > 0$이므로 $1/(2\sqrt{2}\,p_1) \ne 0$이다.
:::

## 예시와 반례

:::example[현수면의 허리 원과 나선면의 축]
(2)의 대응에서 $c(t) = (0, t)$ ($0 \le t \le 2\pi$)로 정한 곧은 곡선 $c : [0, 2\pi] \to \mathbb{R}^2$를 보자. $\cosh 0 = 1$, $\sinh 0 = 0$이므로 $\mathbf{k}(c(t)) = (\cos t,\ \sin t,\ 0)$은 반지름 $1$인 원(현수면의 가장 좁은 곳)을 한 바퀴 돌고, $\mathbf{y}(c(t)) = (0,\ 0,\ t)$는 나선면의 축 위의 선분을 지난다. 두 속도 $(-\sin t,\ \cos t,\ 0)$과 $(0, 0, 1)$은 노름이 모두 $1$이므로 [[length-of-a-curve|곡선의 길이]]의 정의와 [[riemann-integral|리만 적분]]의 (5)에 의해 두 곡선의 길이는 모두 $2\pi$이고, 곡선의 길이를 지키는 대응이 말하는 대로 같다. 공간 안에서 휘어 있는 원이 곧은 선분으로 옮겨진다. 곡선이 공간에서 휘는 정도는 곡면 위의 길이로 정해지지 않는다.
:::

:::counterexample[현수면과 나선면의 대응에서 법벡터의 상은 같지 않다]
(2)의 두 매개 곡면은 곡선의 길이를 지키며 대응하지만, 단위 법벡터는 같은 점 $p$에서 다르다. 증명에서 구한 대로 $\nu_{\mathbf{k}}(p) = C^{-1}(-c,\ -s,\ S)$, $\nu_{\mathbf{y}}(p) = C^{-1}(s,\ -c,\ S)$이고, 예를 들어 $p = (0, 0)$에서 $\nu_{\mathbf{k}} = (-1, 0, 0)$, $\nu_{\mathbf{y}} = (0, -1, 0)$이다. 법벡터는 곡면이 공간에 놓인 방식에 따르므로 $E$, $F$, $G$가 같아도 같을 까닭이 없다. 빼어난 정리가 같다고 말하는 것은 법벡터가 아니라, 법벡터의 편도함수로 만든 모양 연산자의 행렬식인 $K$이다.
:::

## 확인 질문

:::check[반지름 1 인 구면과 반지름 2 인 구면의 매개화가 곡선의 길이를 지키며 대응할 수 있는가?]
없다. $U$가 공집합이 아니고 $\mathbf{x}, \tilde{\mathbf{x}} : U \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 매개 곡면이며 $\lVert \mathbf{x}(q) \rVert = 1$, $\lVert \tilde{\mathbf{x}}(q) \rVert = 2$라 하면, 가우스 곡률과 평균 곡률의 (6)의 (ii)에 의해 모든 점에서 $K_{\mathbf{x}} = 1$, $K_{\tilde{\mathbf{x}}} = 1/4$이다. 빼어난 정리의 (3)에 의해 둘은 곡선의 길이를 지키며 대응하지 않는다.
:::

:::check[(2)의 두 매개 곡면에서 주곡률은 같은가?]
같다. 둘 다 $H = 0$, $K = -1/\cosh^4 p_1$이므로 가우스 곡률과 평균 곡률의 (3)의 $k_1 = H - \sqrt{H^2 - K}$, $k_2 = H + \sqrt{H^2 - K}$에 의해 둘 다 주곡률이 $-1/\cosh^2 p_1$과 $1/\cosh^2 p_1$이다. [[minimal-parametrized-surface|극소 매개 곡면]]의 (4)가 현수면에 대해 적은 값과 같다. 주곡률이 같아도 (2)에서 본 것처럼 제2 기본 형식의 성분은 다르다.
:::
