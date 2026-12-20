---
title: 직교 매개화의 가우스 곡률
title_en: Gaussian Curvature in an Orthogonal Parametrization
aliases: [직교 매개화의 곡률 공식, 등각 매개화의 가우스 곡률, Gaussian curvature of an orthogonal parametrization, curvature in isothermal coordinates]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "세 번 연속미분가능한 직교 매개화(F = 0)에서 w = √(EG) 로 두면 가우스 곡률은 K = −(1/(2w))(∂₂(∂₂E/w) + ∂₁(∂₁G/w)) 이고, 양쪽에 w 를 곱한 꼴 K√(EG) = −∂₂(∂₂E/(2w)) − ∂₁(∂₁G/(2w)) 도 성립한다. 등각 매개화(E = G = λ)이면 K = −(1/(2λ))(∂₁∂₁(ln λ) + ∂₂∂₂(ln λ)) 이다. 가우스 방정식의 첫 식에 직교 매개화의 크리스토펠 기호를 넣어 얻는다."
requires: [real-function-space, partial-derivative, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, rules-for-higher-derivatives-of-real-functions, natural-logarithm, exponential-function, laws-of-exponential-function, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, cross-product, regular-parametrized-surface, examples-of-parametrized-surfaces, surface-of-revolution, unit-normal-of-parametrized-surface, first-fundamental-form, angle-and-orthogonal-parametrization, second-fundamental-form, gauss-and-mean-curvature, curvatures-of-surface-of-revolution, christoffel-symbols, christoffel-symbols-from-first-fundamental-form, gauss-and-codazzi-equations]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, (∗), p.60; 2.3 Exercises, 연습문제 2, 3, 4, 5, p.64; 2.2 The Gauss Map and the Second Fundamental Form, Example 9, p.53"
    checked: original
    note: "출처는 가우스 방정식 바로 뒤에 'In an orthogonal parametrization (F = 0), we leave it to the reader to check in Exercise 3 that' 이라 하고 식 (∗) K = −(1/(2√(EG)))((E_v/√(EG))_v + (G_u/√(EG))_u) 를 적는다(p.60). 연습문제 3(p.64)은 첫째 가우스 방정식으로 (∗)를 유도하라고 한다. 이 항목의 (1)은 (∗)와 같은 식이고(첨자 u, v 를 1, 2 로 쓴다), 증명은 그 유도를 직접 한다. 출처는 (∗)에 쓰이는 함수들이 미분가능하다는 것을 따로 말하지 않는다. 연습문제 5(p.64)는 E = G = λ(u, v), F = 0 이면 K = −(1/(2λ))∇²(ln λ) 임을 확인하라고 하고 ∇²f = ∂²f/∂u² + ∂²f/∂v² 를 라플라시안이라 부른다. 이 항목의 (3)과 같은 식이다. 연습문제 4(p.64)는 (∗)로 구의 가우스 곡률을 확인하라고 하고, 확인 질문 '구면 좌표를 띠로 제한한 것에 (1)을 쓰면?'은 같은 계산이다. 연습문제 2의 d(p.64)는 f′² + g′² = 1 인 회전면에서 첫째 가우스 방정식이 성립하는지 확인하라고 하고, 예시 '회전면에서 다시 얻기'는 그 회전면의 가우스 곡률을 이 항목의 식으로 얻는다. 같은 회전면의 K = −f″/f 를 출처 2.2절 Example 9(p.53)는 제2 기본 형식과 주곡률로 얻는다."
  - ref: petrunin-curves-and-surfaces
    loc: "18 Semigeodesic charts, C Gauss curvature, 18.6 Exercise, p.154, polar-chart.tex:368–427; 18.7 Exercise, p.154–155, polar-chart.tex:429–438; Solutions, 18.6, 18.7 의 풀이, p.203, sol-new.tex:2299–2457"
    checked: original
    note: "출처 18.6 Exercise 는 직교 차트에서 a = |s_u|, b = |s_v| 로 두고 K = −(1/(a·b))(∂/∂u(b_u/a) + ∂/∂v(a_v/b)) 를 보이라고 한다(그 앞의 (a)는 단위 벡터 s_u/a, s_v/b 의 편도함수를 펼치게 한다). a = √E, b = √G 이므로 b_u/a 와 a_v/b 는 이 항목의 (2)의 ∂₁(√G)/√E 와 ∂₂(√E)/√G 이고, 출처의 식은 (2)의 식을 √(EG) 로 나눈 것과 같다. 18.7 Exercise 는 b = |s_u| = |s_v|, s_u ⊥ s_v 인 conformal chart 에서 K = −△(ln b)/b² 를 18.6 으로 보이라고 하고 b 를 conformal factor 라 부른다. 출처의 b 는 길이이므로 이 항목의 λ 는 b² 이고, ln b = (1/2) ln λ 로 바꾸면 (3)의 식이 된다. 책 끝의 풀이(p.203)는 18.6 을 단위 벡터 s_u/a, s_v/b 의 편도함수의 내적으로 a·b·K 를 직접 계산해 보이고, 18.7 은 a = b 로 두어 정리하라고만 한다. 이 항목은 가우스 방정식으로 보인다."
  - ref: teo-brioschi-formula
    loc: "3 Brioschi formula, 증명 뒤 문단, p.8, Brioschi_Formula_for_Gaussian_Curvature.tex:275"
    checked: original
    note: "출처는 브리오스키 공식의 증명 뒤에 'From the Brioschi formula, it is easy to derive the expression for the Gaussian curvature K in the special case where F = 0. We leave this as an exercise to the readers.' 라고만 적고 식은 적지 않는다. 이 항목은 브리오스키 공식 대신 가우스 방정식에서 얻는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 제1 기본 형식의 계수 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 직교 매개화와 등각 매개화는 [[angle-and-orthogonal-parametrization|각과 직교 매개화]], 가우스 곡률 $K_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 것이다. 실숫값 함수의 편도함수 $\partial_j g(p)$와 함수 $\partial_j g$는 [[partial-derivative|편도함수와 방향 미분계수]], 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 함수 $g : U \to \mathbb{R}$의 $p$에서의 값이 $\partial_i(\partial_j g)(p)$인 것을 $\partial_i \partial_j g(p)$로 쓴다. 함수 $g$, $h$와 $0$이 되지 않는 함수 $\varphi$에 대하여 $g/\varphi$, $gh$는 $q$에서의 값이 $g(q)/\varphi(q)$, $g(q)h(q)$인 함수이다.

아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고, $\mathbf{x} : U \to \mathbb{R}^3$은 $3$번 연속미분가능한 정칙 매개 곡면이며 직교 매개화, 곧 모든 $q \in U$에서 $F_{\mathbf{x}}(q) = 0$이다. $q$에서의 값이 $\sqrt{E_{\mathbf{x}}(q)G_{\mathbf{x}}(q)}$인 함수를 $w : U \to \mathbb{R}$라 한다(글자 $w$는 이 항목 안에서만 쓴다).

1. (직교 매개화의 식) $w$는 양수이고 $2$번 연속미분가능하며, 함수 $\partial_2 E_{\mathbf{x}}/w$와 $\partial_1 G_{\mathbf{x}}/w$는 연속미분가능하다. 모든 $p \in U$에서
   $$
   \begin{aligned}
   K_{\mathbf{x}}(p) &= -\frac{1}{2w(p)}\Bigl(\partial_2\Bigl(\frac{\partial_2 E_{\mathbf{x}}}{w}\Bigr)(p) \\
   &\qquad + \partial_1\Bigl(\frac{\partial_1 G_{\mathbf{x}}}{w}\Bigr)(p)\Bigr)
   \end{aligned}
   $$
   이다.
2. (곱한 꼴) 함수 $\partial_2 E_{\mathbf{x}}/(2w)$와 $\partial_1 G_{\mathbf{x}}/(2w)$는 연속미분가능하고, 모든 $p \in U$에서
   $$
   \begin{aligned}
   &K_{\mathbf{x}}(p)\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)} \\
   &= -\partial_2\Bigl(\frac{\partial_2 E_{\mathbf{x}}}{2w}\Bigr)(p) - \partial_1\Bigl(\frac{\partial_1 G_{\mathbf{x}}}{2w}\Bigr)(p)
   \end{aligned}
   $$
   이다. 또 $q$에서의 값이 $\sqrt{E_{\mathbf{x}}(q)}$, $\sqrt{G_{\mathbf{x}}(q)}$인 함수 $\sqrt{E_{\mathbf{x}}}$, $\sqrt{G_{\mathbf{x}}}$는 $2$번 연속미분가능하고, 모든 $q \in U$에서
   $$
   \begin{aligned}
   \frac{\partial_2 E_{\mathbf{x}}(q)}{2w(q)} &= \frac{\partial_2 \sqrt{E_{\mathbf{x}}}(q)}{\sqrt{G_{\mathbf{x}}(q)}}, \\
   \frac{\partial_1 G_{\mathbf{x}}(q)}{2w(q)} &= \frac{\partial_1 \sqrt{G_{\mathbf{x}}}(q)}{\sqrt{E_{\mathbf{x}}(q)}}
   \end{aligned}
   $$
   이다.
3. (등각 매개화) 여기에 더해 $\mathbf{x}$가 등각 매개화이고 $\lambda = E_{\mathbf{x}}$ $(= G_{\mathbf{x}})$라 하자. 그러면 $q$에서의 값이 $\ln \lambda(q)$인 함수 $\ln \circ \lambda$는 $2$번 연속미분가능하고, 모든 $p \in U$에서
   $$
   \begin{aligned}
   K_{\mathbf{x}}(p) &= -\frac{1}{2\lambda(p)}\Bigl(\partial_1 \partial_1 (\ln \circ \lambda)(p) \\
   &\qquad + \partial_2 \partial_2 (\ln \circ \lambda)(p)\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open and $\mathbf{x} : U \to \mathbb{R}^3$ a $3$ times continuously differentiable regular parametrized surface that is an orthogonal parametrization ($F_{\mathbf{x}} = 0$). Put $w = \sqrt{E_{\mathbf{x}}G_{\mathbf{x}}}$.

1. $w$ is positive and $2$ times continuously differentiable, $\partial_2 E_{\mathbf{x}}/w$ and $\partial_1 G_{\mathbf{x}}/w$ are continuously differentiable, and $K_{\mathbf{x}} = -\frac{1}{2w}\bigl(\partial_2(\partial_2 E_{\mathbf{x}}/w) + \partial_1(\partial_1 G_{\mathbf{x}}/w)\bigr)$.
2. Equivalently $K_{\mathbf{x}}\sqrt{E_{\mathbf{x}}G_{\mathbf{x}}} = -\partial_2(\partial_2 E_{\mathbf{x}}/(2w)) - \partial_1(\partial_1 G_{\mathbf{x}}/(2w))$, where $\partial_2 E_{\mathbf{x}}/(2w) = \partial_2\sqrt{E_{\mathbf{x}}}/\sqrt{G_{\mathbf{x}}}$ and $\partial_1 G_{\mathbf{x}}/(2w) = \partial_1\sqrt{G_{\mathbf{x}}}/\sqrt{E_{\mathbf{x}}}$ are continuously differentiable.
3. If moreover $\mathbf{x}$ is conformal with $\lambda = E_{\mathbf{x}} = G_{\mathbf{x}}$, then $\ln \circ \lambda$ is $2$ times continuously differentiable and $K_{\mathbf{x}} = -\frac{1}{2\lambda}\bigl(\partial_1\partial_1(\ln \circ \lambda) + \partial_2\partial_2(\ln \circ \lambda)\bigr)$.
:::

## 직관

가우스 방정식은 가우스 곡률을 크리스토펠 기호와 그 편도함수로 적고, 크리스토펠 기호는 $E$, $F$, $G$로 적힙니다. 둘을 이으면 $K$를 $E$, $F$, $G$와 그 일계·이계 편도함수만으로 적는 식이 나오지만, 일반적으로는 길고 다루기 어렵습니다. 두 좌표 방향이 모든 점에서 직각이면($F = 0$) 크리스토펠 기호가 $\partial_j E/(2E)$ 같은 짧은 꼴이 되고, 남는 항들이 두 개의 미분으로 묶여 (1)의 식이 됩니다.

(2)의 $\partial_2\sqrt{E}/\sqrt{G}$는 좌표 방향의 단위 벡터의 길이 $\sqrt{E}$가 다른 방향으로 얼마나 빨리 변하는지를 그 방향의 길이 $\sqrt{G}$로 잰 양입니다. 가우스 곡률에 넓이의 배율 $\sqrt{EG}$를 곱한 것이 이런 양들의 편도함수의 합이라는 꼴은 미분의 합으로 적혀 있어서, 적분하면 경계에서의 값만 남는 계산에 맞습니다.

등각 매개화에서는 $E$와 $G$가 같은 함수 $\lambda$여서 $\partial_2 E/w$와 $\partial_1 G/w$가 모두 $\ln \lambda$의 편도함수가 되고, $K$는 $\ln \lambda$의 두 순수 이계 편도함수의 합에 $-1/(2\lambda)$를 곱한 것입니다. 특히 $\ln \lambda$가 일차식이면 두 이계 편도함수가 $0$이어서 $K = 0$입니다(아래 첫째 확인 질문).

## 증명

:::idea
[[gauss-and-codazzi-equations|가우스 방정식과 코다치 방정식]]의 (3)은 $K$를 $E$와 크리스토펠 기호 $\Gamma^2_{11}$, $\Gamma^2_{12}$, $\Gamma^1_{11}$, $\Gamma^1_{12}$, $\Gamma^2_{22}$와 그 편도함수로 적는다. 직교 매개화의 크리스토펠 기호는 [[christoffel-symbols-from-first-fundamental-form|제1 기본 형식으로 적은 크리스토펠 기호]]의 (4)에 있다. 그것을 넣어 몫의 미분으로 정리한 것과, (1)의 오른쪽을 몫의 미분으로 펼친 것이 같은 식임을 보인다. (2)와 (3)은 (1)을 다시 적은 것이다.
:::

:::hint
1. $w$의 편도함수는 $\partial_j w = (\partial_j E \cdot G + E \cdot \partial_j G)/(2w)$이다. 제곱근과의 합성이다.
2. 펼친 두 식은 모두 여섯 항이다. $w^2 = EG$로 분모를 맞춰 항끼리 대조하라.
:::

:::proof
아래에서 $\mathbf{x}$를 고정하고 아래첨자를 뺀다. 곧 $E = E_{\mathbf{x}}$, $G = G_{\mathbf{x}}$, $K = K_{\mathbf{x}}$, $\Gamma^k_{ij} = \Gamma^{\mathbf{x},k}_{ij}$는 $U$ 위의 함수이다. "규칙"은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 번호이다.

**(가) 미분할 수 있음.** 제1 기본 형식의 (5)에 의해 $E$와 $G$는 $2$번 연속미분가능하고, 같은 항목의 (3)에 의해 양수이다. 규칙 (2)에 의해 $EG$는 $2$번 연속미분가능하고 양수이다. [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)에 의해 $\mathbb{R}_{>0}$ 위에서 $t$에서의 값이 $t$인 함수는 모든 $k$에서 $k$번 연속미분가능하므로, 같은 항목의 (6)에 의해 $\mathbb{R}_{>0}$ 위의 함수 $\sqrt{\phantom{t}}$는 모든 $k$에서 $k$번 연속미분가능하고 그 $t$에서의 미분계수는 $(2\sqrt{t})^{-1}$이다. 규칙 (6)을 $\theta = \sqrt{\phantom{t}}$에 쓰면 $w$, $\sqrt{E}$, $\sqrt{G}$는 $2$번 연속미분가능하고 양수이며, $j \in \{1, 2\}$에서
$$
\begin{aligned}
\partial_j w &= \frac{\partial_j E \cdot G + E \cdot \partial_j G}{2w}, \\
\partial_j \sqrt{E} &= \frac{\partial_j E}{2\sqrt{E}}, \qquad
\partial_j \sqrt{G} = \frac{\partial_j G}{2\sqrt{G}}
\end{aligned}
$$
이다(첫 식에서 $EG$의 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 (5)의 곱의 규칙). [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (i)에 의해 $\partial_2 E$와 $\partial_1 G$는 연속미분가능하고, 규칙 (3)에 의해 $1/w$는 $2$번 연속미분가능하므로, 규칙 (2)와 k번 연속미분가능한 함수의 (2)의 (ii)에 의해 $\partial_2 E/w$, $\partial_1 G/w$, $\partial_2 E/(2w)$, $\partial_1 G/(2w)$는 연속미분가능하다. 같은 항목의 (2)의 (iii)과 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 이 함수들은 $U$의 모든 점에서 두 편도함수를 갖는다.

**(나) 가우스 방정식에 넣기.** $p \in U$라 하고, 아래에서 함수의 값과 편도함수를 모두 $p$에서 읽는다. 크리스토펠 기호의 (4)에 의해 함수 $\Gamma^k_{ij}$는 연속미분가능하다. 제1 기본 형식으로 적은 크리스토펠 기호의 (4)는 모든 점에서의 등식이므로 $U$ 위의 함수로서
$$
\begin{aligned}
\Gamma^1_{11} &= \frac{\partial_1 E}{2E}, &
\Gamma^2_{11} &= -\frac{\partial_2 E}{2G}, \\
\Gamma^1_{12} &= \frac{\partial_2 E}{2E}, &
\Gamma^2_{12} &= \frac{\partial_1 G}{2G}, \\
\Gamma^2_{22} &= \frac{\partial_2 G}{2G}
\end{aligned}
$$
이다. 편도함수와 방향 미분계수의 (5)의 몫의 규칙으로
$$
\begin{aligned}
\partial_2 \Gamma^2_{11} &= -\frac{\partial_2\partial_2 E}{2G} + \frac{\partial_2 E\,\partial_2 G}{2G^2}, \\
\partial_1 \Gamma^2_{12} &= \frac{\partial_1\partial_1 G}{2G} - \frac{(\partial_1 G)^2}{2G^2}
\end{aligned}
$$
이다. 이것과 곱 $\Gamma^1_{11}\Gamma^2_{12} = \partial_1 E\,\partial_1 G/(4EG)$, $\Gamma^2_{11}\Gamma^2_{22} = -\partial_2 E\,\partial_2 G/(4G^2)$, $\Gamma^1_{12}\Gamma^2_{11} = -(\partial_2 E)^2/(4EG)$, $(\Gamma^2_{12})^2 = (\partial_1 G)^2/(4G^2)$을 가우스 방정식과 코다치 방정식의 (3)에 넣으면, 그 괄호 안의 식 $S$는
$$
\begin{aligned}
S &= -\frac{\partial_2\partial_2 E}{2G} - \frac{\partial_1\partial_1 G}{2G} \\
&\quad + \frac{\partial_2 E\,\partial_2 G}{4G^2} + \frac{(\partial_1 G)^2}{4G^2} \\
&\quad + \frac{\partial_1 E\,\partial_1 G}{4EG} + \frac{(\partial_2 E)^2}{4EG}
\end{aligned}
$$
이고 $K = S/E$이다. $\partial_2 E\,\partial_2 G$의 계수는 $1/(2G^2) - 1/(4G^2)$이고, $(\partial_1 G)^2$의 계수는 $1/(2G^2) - 1/(4G^2)$이다.

**(다) 오른쪽을 펼치기.** (가)의 $\partial_j w$와 몫의 규칙, $w^2 = EG$로
$$
\begin{aligned}
\partial_2\Bigl(\frac{\partial_2 E}{w}\Bigr)
&= \frac{\partial_2\partial_2 E}{w} - \frac{\partial_2 E\,\partial_2 w}{w^2} \\
&= \frac{\partial_2\partial_2 E}{w} - \frac{(\partial_2 E)^2 G + \partial_2 E\,E\,\partial_2 G}{2w^3}
\end{aligned}
$$
이고, 같은 방법으로
$$
\begin{aligned}
\partial_1\Bigl(\frac{\partial_1 G}{w}\Bigr)
&= \frac{\partial_1\partial_1 G}{w} \\
&\quad - \frac{\partial_1 G\,\partial_1 E\,G + (\partial_1 G)^2 E}{2w^3}
\end{aligned}
$$
이다. 두 식을 더해 $-1/(2w)$를 곱하고 $w^2 = EG$, $w^4 = E^2G^2$을 쓰면
$$
\begin{aligned}
&-\frac{1}{2w}\Bigl(\partial_2\Bigl(\frac{\partial_2 E}{w}\Bigr) + \partial_1\Bigl(\frac{\partial_1 G}{w}\Bigr)\Bigr) \\
&= -\frac{\partial_2\partial_2 E}{2EG} - \frac{\partial_1\partial_1 G}{2EG} \\
&\quad + \frac{(\partial_2 E)^2}{4E^2G} + \frac{\partial_2 E\,\partial_2 G}{4EG^2} \\
&\quad + \frac{\partial_1 G\,\partial_1 E}{4E^2G} + \frac{(\partial_1 G)^2}{4EG^2}
\end{aligned}
$$
이다. 이것은 (나)의 $S$의 여섯 항을 각각 $E$로 나눈 것과 항마다 같으므로 $S/E$와 같고, 따라서 $K$와 같다. 이것이 (1)이다.

**(2)** (가)에서 두 함수가 연속미분가능함을 보였다. (1)의 양쪽에 $w(p) = \sqrt{E(p)G(p)}$를 곱하고, 상수배의 편도함수는 편도함수의 상수배(편도함수와 방향 미분계수의 (5))라는 것으로 $\frac{1}{2}\partial_2(\partial_2 E/w) = \partial_2(\partial_2 E/(2w))$ 등을 쓰면 첫 식이 된다. 둘째 식: (가)에 의해 $\partial_2\sqrt{E}/\sqrt{G} = \partial_2 E/(2\sqrt{E}\sqrt{G})$이고, $\sqrt{E}\sqrt{G}$와 $w$는 양수이며 제곱이 모두 $EG$이므로 같다(양수 $a$, $b$에서 $a^2 = b^2$이면 $(a - b)(a + b) = 0$이고 $a + b > 0$이다). $\partial_1 G/(2w)$도 같다.

**(3)** $\lambda = E = G$는 $2$번 연속미분가능하고 양수이며, $w(q) = \sqrt{\lambda(q)^2} = \lambda(q)$이다. 자연로그의 (2)에 의해 $\ln$은 미분가능하고 $\ln'(t) = t^{-1}$이다. 실함수의 고계 도함수의 규칙의 (6)을 $f(t) = t$, $s = -1$에 쓰면 $t$에서의 값이 $t^{-1}$인 함수는 모든 $k$에서 $k$번 연속미분가능하고 그 미분계수는 $-t^{-2}$이므로, $\ln$은 두 번 미분가능하고 $\ln''$은 $t$에서의 값이 $-t^{-2}$인 함수이며, 같은 규칙의 (6)을 $s = -2$에 쓰면 이것은 연속이다. 규칙 (6)을 $\theta = \ln$에 쓰면 $\ln \circ \lambda$는 $2$번 연속미분가능하고 $\partial_j(\ln \circ \lambda) = \partial_j \lambda/\lambda$이다. 따라서 $U$ 위의 함수로서 $\partial_2 E/w = \partial_2(\ln \circ \lambda)$, $\partial_1 G/w = \partial_1(\ln \circ \lambda)$이고, 이것을 (1)에 넣으면 (3)이다.
:::

## 예시와 반례

:::example[회전면에서 다시 얻기]
$I$가 구간이면서 $\mathbb{R}$의 열린집합이고, $\alpha : I \to \mathbb{R}^2$가 $3$번 연속미분가능한 정칙 곡선이며 모든 $t \in I$에서 $\alpha_1(t) > 0$, $\lVert \alpha'(t) \rVert = 1$이라 하자. [[surface-of-revolution|회전면]]의 (1)에 의해 $\mathbf{x} = \mathbf{x}_\alpha$는 $3$번 연속미분가능한 정칙 매개 곡면이고, 각과 직교 매개화의 (5)의 (i)에 의해 직교 매개화이며 $E_{\mathbf{x}}(p) = 1$, $G_{\mathbf{x}}(p) = \alpha_1(p_1)^2$이다.

$p \in U_I$에서 $w(p) = \sqrt{\alpha_1(p_1)^2} = \alpha_1(p_1)$이다. $E_{\mathbf{x}}$는 상수함수이므로 $\partial_2 E_{\mathbf{x}} = 0$이다. $G_{\mathbf{x}}$는 $q$에서의 값이 $q_1$인 함수와 $\alpha_1^2$의 합성이므로, k번 연속미분가능한 사상의 규칙의 (6)에 의해 $\partial_1 G_{\mathbf{x}}(p) = 2\alpha_1(p_1)\alpha_1'(p_1)$이다. 따라서 $\partial_1 G_{\mathbf{x}}/w$는 $q$에서의 값이 $2\alpha_1'(q_1)$인 함수이고, 같은 규칙으로 $\partial_1(\partial_1 G_{\mathbf{x}}/w)(p) = 2\alpha_1''(p_1)$이다. (1)에 의해
$$
K_{\mathbf{x}}(p) = -\frac{1}{2\alpha_1(p_1)}\bigl(0 + 2\alpha_1''(p_1)\bigr) = -\frac{\alpha_1''(p_1)}{\alpha_1(p_1)}
$$
이고, 이것은 [[curvatures-of-surface-of-revolution|회전면의 곡률]]의 (4)와 같다. 그 항목은 제2 기본 형식으로 계산했고, 여기서는 $E$와 $G$만 썼다.
:::

:::counterexample[그 점에서 F = 0 이어도 식이 맞지 않는 평면]
(1)의 가정은 $U$의 모든 점에서 $F = 0$인 것이다. 한 점에서만 $F = 0$이면 그 점에서 (1)의 오른쪽이 $K$와 다를 수 있다.

$U = \{q \in \mathbb{R}^2 : q_1 > -1\}$로 두고 $\mathbf{x}(q) = (q_1,\ q_2 + q_1q_2,\ 0)$으로 정한 $\mathbf{x} : U \to \mathbb{R}^3$을 보자. 성분 함수가 다항식이므로 k번 연속미분가능한 사상의 규칙의 (1), (2)에 의해 $\mathbf{x}$는 모든 $k$에서 $k$번 연속미분가능하다. $\partial_1 \mathbf{x}(q) = (1,\ q_2,\ 0)$, $\partial_2 \mathbf{x}(q) = (0,\ 1 + q_1,\ 0)$이고 [[cross-product|외적]]의 정의로 $\partial_1 \mathbf{x}(q) \times \partial_2 \mathbf{x}(q) = (0,\ 0,\ 1 + q_1)$은 영벡터가 아니므로 [[regular-parametrized-surface|정칙 매개 곡면]]의 (1)에 의해 $\mathbf{x}$는 정칙이다. [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 정의로 $\nu_{\mathbf{x}}(q) = (0, 0, 1)$이다. 이계 편도함수 $\partial_1\partial_1 \mathbf{x}(q) = (0, 0, 0)$, $\partial_1\partial_2 \mathbf{x}(q) = (0, 1, 0)$, $\partial_2\partial_2 \mathbf{x}(q) = (0, 0, 0)$은 셋째 성분이 $0$이므로, [[second-fundamental-form|제2 기본 형식]]의 정의로 $L_{\mathbf{x}}(q) = M_{\mathbf{x}}(q) = N_{\mathbf{x}}(q) = 0$이고, 가우스 곡률과 평균 곡률의 (2)에 의해 $K_{\mathbf{x}}(q) = 0$이다.

한편
$$
\begin{aligned}
E_{\mathbf{x}}(q) &= 1 + q_2^2, \\
F_{\mathbf{x}}(q) &= q_2(1 + q_1), \\
G_{\mathbf{x}}(q) &= (1 + q_1)^2
\end{aligned}
$$
이므로 원점에서 $F_{\mathbf{x}} = 0$이지만 $q_2 \ne 0$인 점에서는 $F_{\mathbf{x}} \ne 0$이다. (1)의 오른쪽의 식을 그대로 계산해 보자. $w(q) = (1 + q_1)\sqrt{1 + q_2^2}$이고 $\partial_1 G_{\mathbf{x}}(q)/w(q) = 2/\sqrt{1 + q_2^2}$는 $q_1$에 따르지 않으므로 $\partial_1(\partial_1 G_{\mathbf{x}}/w)(0, 0) = 0$이다. $\partial_2 E_{\mathbf{x}}(q)/w(q) = 2q_2/((1 + q_1)\sqrt{1 + q_2^2})$의 $q_1 = 0$인 직선 위의 값은 $2q_2(1 + q_2^2)^{-1/2}$이므로, 원점에서의 $q_2$에 관한 미분계수는 $2$이다. 원점에서 $w = 1$이므로 (1)의 오른쪽은 $-\frac{1}{2}(2 + 0) = -1$이고, $K_{\mathbf{x}}(0, 0) = 0$과 다르다.
:::

## 확인 질문

:::check[등각 매개화에서 ln λ 가 일차식이면 K 는?]
모든 점에서 $0$이다. 실수 $a$, $b$, $c$가 있어 모든 $p$에서 $\ln \lambda(p) = ap_1 + bp_2 + c$이면 $\ln \circ \lambda$의 두 순수 이계 편도함수가 모두 $0$이므로 (3)에 의해 $K = 0$이다. 예를 들어 $\mathbf{x}(p) = (\exp(p_1)\cos p_2,\ \exp(p_1)\sin p_2,\ 0)$으로 정한 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$은 $\partial_1 \mathbf{x}(p) = \exp(p_1)(\cos p_2,\ \sin p_2,\ 0)$, $\partial_2 \mathbf{x}(p) = \exp(p_1)(-\sin p_2,\ \cos p_2,\ 0)$이어서 $F = 0$이고 $E = G = \exp(p_1)^2 = \exp(2p_1)$이다([[exponential-function|지수함수]]의 (3), [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), [[cosine-and-sine|코사인과 사인]]의 (4), [[laws-of-exponential-function|지수함수의 법칙]]의 (1)). 지수함수의 (1)에 의해 $\ln \lambda(p) = 2p_1$이다. 이 $\mathbf{x}$의 상은 평면 $\{y : y_3 = 0\}$ 안에 있고, 위의 반례에서처럼 제2 기본 형식으로 계산해도 $K = 0$이다.
:::

:::check[구면 좌표를 띠로 제한한 것에 (1)을 쓰면?]
$r > 0$이고 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)의 구면 좌표를 띠 $\{p : |p_1| < \pi/2\}$로 제한한 것은 회전면의 (5)의 (i)에 의해 $\alpha(t) = (r\cos t,\ r\sin t)$의 회전면이므로, 각과 직교 매개화의 (5)의 (i)에 의해 $E = r^2$, $F = 0$, $G = r^2\cos^2 p_1$이다. 띠에서 $\cos p_1 > 0$이므로 $w = r^2\cos p_1$이고, $\partial_2 E = 0$, 코사인과 사인의 도함수의 (1)로 $\partial_1 G/w = -2r^2\cos p_1 \sin p_1/(r^2\cos p_1) = -2\sin p_1$, 그 $p_1$에 관한 편도함수는 $-2\cos p_1$이다. 따라서 $K = -\frac{1}{2r^2\cos p_1}(-2\cos p_1) = r^{-2}$이고, 가우스 곡률과 평균 곡률의 (6)의 (ii)와 같다.
:::
