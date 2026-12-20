---
title: 가우스의 빼어난 정리
title_en: Gauss's Theorema Egregium
aliases: [빼어난 정리, 테오레마 에그레기움, 가우스 곡률의 내재성, Theorema Egregium, remarkable theorem]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "같은 열린집합 U 위의 세 번 연속미분가능한 두 정칙 매개 곡면의 E, F, G 가 U 위에서 각각 같으면 모든 점에서 가우스 곡률이 같다. 따라서 곡선의 길이를 지키며 대응하는 두 매개 곡면은 가우스 곡률이 같고, 어느 한 점에서 가우스 곡률이 다르면 곡선의 길이를 지키며 대응할 수 없다. 법벡터와 제2 기본 형식으로 정의한 가우스 곡률이 곡면 위의 길이만으로 정해진다는 것이다."
requires: [real-function-space, partial-derivative, k-times-continuously-differentiable, rigid-motion-of-rn, regular-parametrized-surface, second-fundamental-form, examples-of-parametrized-surfaces, first-fundamental-form, gauss-and-mean-curvature, examples-of-gauss-curvature, christoffel-symbols, christoffel-symbols-from-first-fundamental-form, gauss-and-codazzi-equations, length-preserving-maps-and-first-fundamental-form]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, Theorem 3.1 (Gauss's Theorema Egregium) 와 그 증명, Corollary 3.2, p.60; 2.1 Parametrized Surfaces and the First Fundamental Form, locally isometric 의 정의, p.39; 2.3 Exercises, 연습문제 12, p.65"
    checked: original
    note: "출처 Theorem 3.1 은 'The Gaussian curvature is determined by only the first fundamental form I. That is, K can be computed from just E, F, G, and their first and second partial derivatives.' 라고 진술하고, 증명은 가우스 방정식 가운데 어느 것으로도 K 를 E, F, G 가운데 하나와 크리스토펠 기호와 그 도함수로 계산할 수 있고 (‡)로 크리스토펠 기호를 E, F, G 와 그 편도함수로 계산할 수 있다고 적는다(p.60). 이 항목의 (1)은 같은 증명을 '두 매개 곡면의 E, F, G 가 같으면 K 가 같다'는 꼴로 진술한 것이고, F 가 0 인 점이 있을 수 있으므로 E > 0 인 첫째 가우스 방정식을 쓴다. Corollary 3.2 는 'If two surfaces are locally isometric, their Gaussian curvatures at corresponding points are equal.' 이고, locally isometric 은 같은 정의역의 두 정칙 매개화가 대응하는 점마다 같은 제1 기본 형식을 갖는 것이다(p.39). 이 항목의 (2)는 이 따름정리를 이 사이트의 '곡선의 길이를 지키며 대응한다'로 진술한 것이다. 연습문제 12(p.65)는 (u cos v, u sin v, v) 와 (u cos v, u sin v, ln u) 의 가우스 곡률이 점마다 같지만 제1 기본 형식이 다르다는 것을 보이게 하고 'we might expect that the converse of Corollary 3.2 is false' 라고 덧붙인다. 반례 '가우스 곡률이 같아도 제1 기본 형식은 다를 수 있다'는 (1)의 역이 거짓임을 같은 방식, 곧 점마다 K 가 같고 E 가 다른 두 매개화로 보인다."
  - ref: petrunin-curves-and-surfaces
    loc: "18 Semigeodesic charts, G Intrinsic isometries, p.160, polar-chart.tex:684–691; H The remarkable theorem, 18.16 Theorem 과 그 뒤 문단, 증명, p.161–162, polar-chart.tex:749–796"
    checked: original
    note: "출처는 길이를 지키는 매끄러운 전단사를 intrinsic isometry 라 하고(p.160), 18.16 Theorem 에서 intrinsic isometry f 가 p 를 p* 로 보내면 두 곡면의 가우스 곡률이 p 와 p* 에서 같다고 진술한 뒤 이를 가우스가 remarkable(Theorema Egregium)이라 불렀다고 적는다(p.161). 증명은 차트 s 와 s* = f ∘ s 의 E, F, G 가 같다는 것을 좌표선과 대각선 곡선의 길이로 보이고, 15.12 로 s 가 반측지 차트(semigeodesic chart)이면 s* 도 그렇다고 한 뒤 'It remains to apply 18.3 and 18.4' 로 마친다(18.3 Proposition 은 반측지 차트에서 b·K + b_uu = 0 이고, 18.4 Exercise 는 어느 점이든 반측지 차트로 덮을 수 있다는 것이다). 이 항목은 곡면 사이의 사상 대신 같은 정의역 위의 두 매개화를 비교하고, E, F, G 가 같다는 단계는 곡선의 길이를 지키는 대응과 제1 기본 형식의 (1)을, 그 다음 단계는 가우스 방정식을 쓴다. 출처는 정리 뒤 문단에서 단위 구면의 열린 영역을 평면으로 보내는 매끄러운 길이 보존 사상은 없다고 적는다."
  - ref: teo-brioschi-formula
    loc: "Abstract, 1 Introduction, p.1, Brioschi_Formula_for_Gaussian_Curvature.tex:41–59"
    checked: original
    note: "출처는 빼어난 정리가 가우스 곡률이 국소 등거리 아래에서 변하지 않는다는 것이고 K 가 E, F, G 와 그 편도함수만으로 적힌다는 것이라고 설명한 뒤, 흔한 증명이 가우스 방정식과 '크리스토펠 기호가 E, F, G 와 그 편도함수로 적힌다'는 것을 쓰는 길이라고 적는다(p.1). 이 항목의 증명이 그 길이다. 출처 자신은 크리스토펠 기호 없이 브리오스키 공식으로 증명한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 제1 기본 형식의 계수 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 가우스 곡률 $K_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]], "곡선의 길이를 지키며 대응한다"는 [[length-preserving-maps-and-first-fundamental-form|곡선의 길이를 지키는 대응과 제1 기본 형식]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고, $\mathbf{x}, \tilde{\mathbf{x}} : U \to \mathbb{R}^3$은 정의역이 같은 두 $3$번 연속미분가능한 정칙 매개 곡면이다.

1. (제1 기본 형식이 가우스 곡률을 정한다) 모든 $q \in U$에서 $E_{\mathbf{x}}(q) = E_{\tilde{\mathbf{x}}}(q)$, $F_{\mathbf{x}}(q) = F_{\tilde{\mathbf{x}}}(q)$, $G_{\mathbf{x}}(q) = G_{\tilde{\mathbf{x}}}(q)$이면, 모든 $p \in U$에서 $K_{\mathbf{x}}(p) = K_{\tilde{\mathbf{x}}}(p)$이다.
2. (곡선의 길이를 지키는 대응) $\mathbf{x}$와 $\tilde{\mathbf{x}}$가 곡선의 길이를 지키며 대응하면, 모든 $p \in U$에서 $K_{\mathbf{x}}(p) = K_{\tilde{\mathbf{x}}}(p)$이다.
3. (대우) $K_{\mathbf{x}}(p) \ne K_{\tilde{\mathbf{x}}}(p)$인 $p \in U$가 있으면, $\mathbf{x}$와 $\tilde{\mathbf{x}}$는 곡선의 길이를 지키며 대응하지 않고, $E$, $F$, $G$ 가운데 하나는 $U$의 어느 점에서 두 매개 곡면의 값이 다르다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open and let $\mathbf{x}, \tilde{\mathbf{x}} : U \to \mathbb{R}^3$ be $3$ times continuously differentiable regular parametrized surfaces with the same domain.

1. If $E_{\mathbf{x}} = E_{\tilde{\mathbf{x}}}$, $F_{\mathbf{x}} = F_{\tilde{\mathbf{x}}}$ and $G_{\mathbf{x}} = G_{\tilde{\mathbf{x}}}$ on $U$, then $K_{\mathbf{x}}(p) = K_{\tilde{\mathbf{x}}}(p)$ for every $p \in U$.
2. If $\mathbf{x}$ and $\tilde{\mathbf{x}}$ correspond with preservation of the lengths of curves, then $K_{\mathbf{x}} = K_{\tilde{\mathbf{x}}}$ on $U$.
3. If $K_{\mathbf{x}}(p) \ne K_{\tilde{\mathbf{x}}}(p)$ for some $p \in U$, then $\mathbf{x}$ and $\tilde{\mathbf{x}}$ do not preserve lengths of curves, and one of $E$, $F$, $G$ differs at some point of $U$.
:::

## 직관

가우스 곡률은 단위 법벡터가 얼마나 빨리 돌아가는지로, 곧 곡면이 공간 안에서 어느 쪽으로 휘는지로 정의했습니다. 그런데 곡면 위에 사는 벌레는 법벡터를 볼 수 없고, 곡면 위의 곡선의 길이만 잴 수 있습니다. 그 길이들이 정하는 것이 $E$, $F$, $G$입니다. 빼어난 정리는 벌레가 그 길이들만으로 가우스 곡률을 알아낼 수 있다는 것입니다.

증명은 앞 항목들을 이어 붙이면 됩니다. 가우스 방정식은 $K$를 $E$와 크리스토펠 기호와 그 편도함수로 적고, 크리스토펠 기호는 $E$, $F$, $G$와 그 편도함수로 적힙니다. 두 매개 곡면의 $E$, $F$, $G$가 $U$ 위의 함수로서 같으면 크리스토펠 기호도 함수로서 같고, 그 편도함수도 같습니다. 한 점에서만 $E$, $F$, $G$가 같아서는 편도함수가 같다는 것을 알 수 없으므로, 가정은 $U$ 전체에서 같은 것입니다(아래 첫째 확인 질문).

종이를 찢거나 늘리지 않고 말면 곡선의 길이가 지켜집니다. 그래서 종이를 원기둥으로 말 수는 있어도(둘 다 $K = 0$) 구면의 한 조각을 세 번 연속미분가능한 매개화로 평평하게 펼 수는 없습니다(구면은 $K > 0$). 반대로 가우스 곡률이 같다고 해서 두 매개 곡면이 곡선의 길이를 지키며 대응하는 것은 아닙니다(아래 반례).

## 증명

:::idea
(1)은 [[christoffel-symbols-from-first-fundamental-form|제1 기본 형식으로 적은 크리스토펠 기호]]의 (3)으로 크리스토펠 기호가 함수로서 같다는 것을 얻고, [[gauss-and-codazzi-equations|가우스 방정식과 코다치 방정식]]의 (3)으로 $K$를 비교한다. (2)는 곡선의 길이를 지키는 대응과 제1 기본 형식의 (1)로 (1)에 돌아간다. (3)은 (1), (2)의 대우이다.
:::

:::proof
**(1)** $i, j, k \in \{1, 2\}$라 하자. 제1 기본 형식으로 적은 크리스토펠 기호의 (3)에 의해 모든 $q \in U$에서 $\Gamma^{\mathbf{x},k}_{ij}(q) = \Gamma^{\tilde{\mathbf{x}},k}_{ij}(q)$이다. 곧 $\Gamma^{\mathbf{x},k}_{ij}$와 $\Gamma^{\tilde{\mathbf{x}},k}_{ij}$는 $U$ 위의 같은 함수이다. [[christoffel-symbols|크리스토펠 기호]]의 (4)에 의해 이 함수는 연속미분가능하므로 $p \in U$에서 두 편도함수를 갖고([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (iii)), 같은 함수의 편도함수이므로 $\ell \in \{1, 2\}$에서 $\partial_\ell \Gamma^{\mathbf{x},k}_{ij}(p) = \partial_\ell \Gamma^{\tilde{\mathbf{x}},k}_{ij}(p)$이다.

$p \in U$라 하자. 가우스 방정식과 코다치 방정식의 (3)을 $\mathbf{x}$와 $\tilde{\mathbf{x}}$에 각각 쓰면, $K_{\mathbf{x}}(p)$와 $K_{\tilde{\mathbf{x}}}(p)$는 각각
$$
\begin{aligned}
&\frac{1}{E}\Bigl(\partial_2 \Gamma^2_{11} - \partial_1 \Gamma^2_{12} + \Gamma^1_{11}\Gamma^2_{12} \\
&\qquad + \Gamma^2_{11}\Gamma^2_{22} - \Gamma^1_{12}\Gamma^2_{11} - \bigl(\Gamma^2_{12}\bigr)^2\Bigr)
\end{aligned}
$$
에 $\mathbf{x}$의 것과 $\tilde{\mathbf{x}}$의 것을 넣은 값이다. 여기서 $E$는 $p$에서의 $E$의 값이고 크리스토펠 기호와 그 편도함수도 $p$에서의 값이다. 가정에 의해 $E_{\mathbf{x}}(p) = E_{\tilde{\mathbf{x}}}(p)$이고, 앞 문단에 의해 나머지 값도 모두 같으므로 $K_{\mathbf{x}}(p) = K_{\tilde{\mathbf{x}}}(p)$이다.

**(2)** 곡선의 길이를 지키는 대응과 제1 기본 형식의 (1)에 의해 (나)에서 (가)가 나온다. 곧 모든 $q \in U$에서 $E$, $F$, $G$의 값이 각각 같다. (1)에 의해 모든 $p \in U$에서 $K_{\mathbf{x}}(p) = K_{\tilde{\mathbf{x}}}(p)$이다.

**(3)** $\mathbf{x}$와 $\tilde{\mathbf{x}}$가 곡선의 길이를 지키며 대응한다면 (2)에 의해 $K_{\mathbf{x}}(p) = K_{\tilde{\mathbf{x}}}(p)$이어야 하므로, 대응하지 않는다. 모든 $q \in U$에서 $E$, $F$, $G$의 값이 각각 같다면 (1)에 의해 $K_{\mathbf{x}}(p) = K_{\tilde{\mathbf{x}}}(p)$이어야 하므로, 셋 가운데 하나는 어느 점에서 값이 다르다.
:::

## 예시와 반례

:::example[강체 운동과 가우스 곡률]
$f$가 $\mathbb{R}^3$의 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]이면, 곡선의 길이를 지키는 대응과 제1 기본 형식의 (3)에 의해 $f \circ \mathbf{x}$는 $\mathbf{x}$와 곡선의 길이를 지키며 대응한다. [[regular-parametrized-surface|정칙 매개 곡면]]의 (3)에 의해 $f \circ \mathbf{x}$도 $3$번 연속미분가능한 정칙 매개 곡면이므로, (2)에 의해 모든 점에서 $K_{f \circ \mathbf{x}} = K_{\mathbf{x}}$이다. 이 결론은 법벡터의 방향을 따지지 않고 나온다. $f(y) = Qy + c$이고 $\det Q = -1$이면 [[second-fundamental-form|제2 기본 형식]]의 (6)의 (ii)에 의해 제2 기본 형식은 부호가 바뀌지만, $K = (LN - M^2)/(EG - F^2)$에서 그 부호는 두 번 곱해져 사라진다.
:::

:::counterexample[가우스 곡률이 같아도 제1 기본 형식은 다를 수 있다]
(1)의 역, 곧 "모든 점에서 가우스 곡률이 같으면 $E$, $F$, $G$가 같다"는 거짓이다. [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2)의 평면을 두 번 써서 $\mathbf{x}(p) = (p_1,\ p_2,\ 0)$과 $\tilde{\mathbf{x}}(p) = (2p_1,\ p_2,\ 0)$으로 정한 $\mathbf{x}, \tilde{\mathbf{x}} : \mathbb{R}^2 \to \mathbb{R}^3$을 보자. 둘 다 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이고, [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (i)에 의해 모든 점에서 $K_{\mathbf{x}} = K_{\tilde{\mathbf{x}}} = 0$이다. 그러나 $\partial_1 \mathbf{x}(p) = (1, 0, 0)$, $\partial_1 \tilde{\mathbf{x}}(p) = (2, 0, 0)$이므로 $E_{\mathbf{x}}(p) = 1 \ne 4 = E_{\tilde{\mathbf{x}}}(p)$이고, 곡선의 길이를 지키는 대응과 제1 기본 형식의 (1)에 의해 두 매개 곡면은 곡선의 길이를 지키며 대응하지 않는다.
:::

## 확인 질문

:::check[E, F, G 가 한 점에서만 같으면 그 점에서 K 가 같은가?]
같지 않을 수 있다. $\mathbf{x}(p) = (p_1,\ p_2,\ 0)$과, $h(p) = (p_1^2 + p_2^2)/2$의 그래프 매개화 $\tilde{\mathbf{x}}(p) = (p_1,\ p_2,\ h(p))$를 보자. 원점에서 $\partial_1 h = \partial_2 h = 0$이므로 $\partial_1 \tilde{\mathbf{x}} = (1, 0, 0)$, $\partial_2 \tilde{\mathbf{x}} = (0, 1, 0)$이어서 두 매개 곡면의 $E$, $F$, $G$는 원점에서 모두 $1$, $0$, $1$로 같다. 그러나 $K_{\mathbf{x}} = 0$이고, [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (1)에서 원점의 이계 편도함수 $a = c = 1$, $b = 0$과 일계 편도함수 $0$을 넣으면 $K_{\tilde{\mathbf{x}}}(0, 0) = 1$이다. (1)의 증명은 크리스토펠 기호의 편도함수를 쓰고, 편도함수는 한 점의 값만으로 정해지지 않으므로 한 점에서 $E$, $F$, $G$가 같다는 것으로는 그 단계를 밟을 수 없다.
:::

:::check[(1)의 증명에서 첫째 가우스 방정식 대신 넷째를 써도 되는가?]
된다. 넷째 가우스 방정식은 $GK$를 크리스토펠 기호와 그 편도함수로 적고, 제1 기본 형식의 (3)에 의해 $G > 0$이므로 그것을 $G$로 나누면 $K$가 된다. 두 매개 곡면의 $G$와 크리스토펠 기호가 같으므로 같은 결론이 나온다. 둘째·셋째 식은 $F$가 곱해져 있어 $F = 0$인 점에서는 $K$를 얻을 수 없다.
:::
