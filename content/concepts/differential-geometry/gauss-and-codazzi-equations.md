---
title: 가우스 방정식과 코다치 방정식
title_en: The Gauss and Codazzi Equations
aliases: [가우스 방정식, 코다치 방정식, 가우스–코다치 방정식, 페테르손–코다치 공식, Gauss equations, Codazzi equations, Gauss-Codazzi equations, Peterson-Codazzi formulas]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "세 번 연속미분가능한 정칙 매개 곡면에서 삼계 편도함수의 대칭 ∂₂(∂₁∂ⱼ𝐱) = ∂₁(∂₂∂ⱼ𝐱) 을 기저 ∂₁𝐱, ∂₂𝐱, ν 로 펼쳐 비교하면, 접선 쪽 성분에서 가우스 곡률에 E, F, F, G 를 곱한 것을 크리스토펠 기호와 그 편도함수로 적는 네 가우스 방정식이, 법선 쪽 성분에서 제2 기본 형식의 성분의 편도함수를 크리스토펠 기호로 묶는 두 코다치 방정식이 나온다. 특히 가우스 곡률은 E 와 크리스토펠 기호와 그 편도함수로 정해진다."
requires: [real-function-space, standard-inner-product, euclidean-metric-on-rn, open-set-in-metric-space, basis, partial-derivative, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, regular-parametrized-surface, examples-of-parametrized-surfaces, unit-normal-of-parametrized-surface, first-fundamental-form, second-fundamental-form, derivatives-of-unit-normal, shape-operator, matrix-of-shape-operator, gauss-and-mean-curvature, christoffel-symbols, christoffel-symbols-from-first-fundamental-form]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, (††), (◇), Codazzi equations, Gauss equations, Theorem 3.1 의 증명, Corollary 3.2, p.59–60; 2.3 Exercises, 연습문제 2, 7, p.64–65"
    checked: original
    note: "출처는 (††)에서 n_u = −(ax_u + bx_v), n_v = −(cx_u + dx_v) 를 적은 뒤(p.59), (†)를 v 로 미분해 x_uuv 를 x_u, x_v, n 의 성분으로 펼치는 계산을 보이고 x_uvu 는 'and, similarly,' 로 결과만 적은 다음, x_uuv = x_uvu 의 세 성분을 비교한 세 식 (◇)를 얻는다. 이어 'Analogously, comparing the indicated components of x_uvv = x_vvu' 로 세 식을 더 적고, 두 법선 성분의 식을 Codazzi equations 로 상자에 넣는다(p.59). p.60 에서 K = (ℓn − m²)/(EG − F²) 와 a, b, c, d 의 식으로 접선 성분의 네 식이 Gauss equations 가 된다고 하고, 'For example, to derive the first, we use the equation (◇) above' 라며 첫째 식의 계산만 보인다. 이 항목의 (1), (2)는 출처의 두 상자와 같은 식이고(출처의 ℓ, m, n 을 L, M, N 으로, 첨자 u, v 를 1, 2 로 쓴다), 증명은 출처가 'similarly', 'Analogously' 로 넘긴 x_uvu 의 펼침과 x_uvv = x_vvu 의 비교, 그리고 둘째부터 넷째까지의 가우스 방정식의 유도를 모두 직접 한다. 출처처럼 성분마다 따로 펼치는 대신 증명의 (나)에서 ∂_ℓ(∂_i∂_j𝐱) 를 한 번에 펼친 식에 첨자를 넣는다. Theorem 3.1(Gauss's Theorema Egregium, p.60)의 증명은 'From any of the Gauss equations, we see that K can be computed by knowing any one of E, F, and G, together with the Christoffel symbols and their derivatives' 라고 적는다. F 가 0 인 점에서는 F 가 곱해진 둘째·셋째 식으로 K 를 얻을 수 없으므로, 이 항목의 (3)은 E > 0 인 첫째 식을 쓴다. 바로 뒤 Corollary 3.2 아래 문단(p.60)은 평면과 원기둥이 국소적으로 등거리여서 원기둥이 평평하다고 적고, 확인 질문 'E, F, G 가 모두 상수인 3번 연속미분가능한 매개화의 가우스 곡률은?'의 마지막 문장도 같은 두 곡면을 든다. 연습문제 2(p.64)는 극좌표 평면, 나선면, 원뿔, 회전면에서 코다치 방정식과 첫째 가우스 방정식이 성립하는지 확인하라 하고, 예시 '안장에서 두 방정식 확인하기'는 같은 종류의 확인이다. 연습문제 7(p.65)은 주어진 E, F, G, ℓ, m, n 을 갖는 매개 곡면이 있는지 판정하라 하고(예: E = G = 1, F = 0, ℓ = 1 = n, m = 0), 예시 '코다치 방정식이 막는 기본 형식의 짝'은 같은 종류의 판정이다."
  - ref: teo-brioschi-formula
    loc: "2 Classical Theory of Surfaces, 가우스 방정식, p.4, Brioschi_Formula_for_Gaussian_Curvature.tex:152–162"
    checked: original
    note: "출처는 '(σ_uu)_v = (σ_uv)_u, (σ_uv)_v = (σ_vv)_u' 를 compatibility conditions(원문 철자 'compactibility')라 부르고 이것으로 가우스 방정식 네 식을 얻을 수 있다고 진술만 한다(유도는 적지 않는다). 네 식은 이 항목의 (1)과 같다. 이어 'Anyone of these equations is sufficient to conclude the remarkable theorem of Gauss.' 라고 적는다. 코다치 방정식은 적지 않는다."
  - ref: petrunin-curves-and-surfaces
    loc: "Preface, p.6, intro.tex:111–113; Solutions, 10.12 의 풀이 끝 Remarks, p.196, sol-new.tex:1440–1442"
    checked: original
    note: "출처는 머리말에서 입문서가 흔히 싣는 주제 가운데 'we almost do not touch minimal surfaces and the Peterson–Codazzi formulas' 라고 적는다. 이 항목의 코다치 방정식을 출처는 페테르손–코다치 공식이라 부른다. 10.12 Advanced exercise 의 풀이 끝 Remarks(p.196)도 'Another proof can be built on the Peterson–Codazzi formulas.' 라고 이 이름을 쓴다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 제1 기본 형식의 계수 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 사상의 이계 편도함수와 제2 기본 형식의 성분 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 [[second-fundamental-form|제2 기본 형식]], 가우스 곡률 $K_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]], 크리스토펠 기호 $\Gamma^{\mathbf{x},k}_{ij}$는 [[christoffel-symbols|크리스토펠 기호]]의 것이다. 실숫값 함수의 편도함수 $\partial_\ell g(p)$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이다.

$\mathbf{x} : U \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 매개 곡면이고 $p \in U$라 하자. 크리스토펠 기호의 (4)에 의해 함수 $\Gamma^{\mathbf{x},k}_{ij}$는 연속미분가능하고, 제2 기본 형식의 (2)에 의해 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$도 연속미분가능하므로, 이 함수들은 $U$의 모든 점에서 두 편도함수를 갖는다. 아래에서 $\Gamma^k_{ij}$와 $\partial_\ell \Gamma^k_{ij}$는 $\Gamma^{\mathbf{x},k}_{ij}(p)$와 $\partial_\ell \Gamma^{\mathbf{x},k}_{ij}(p)$이고, $E$, $F$, $G$, $L$, $M$, $N$, $K$는 $p$에서의 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$, $K_{\mathbf{x}}$의 값이며, $\partial_\ell L$, $\partial_\ell M$, $\partial_\ell N$은 $\partial_\ell L_{\mathbf{x}}(p)$, $\partial_\ell M_{\mathbf{x}}(p)$, $\partial_\ell N_{\mathbf{x}}(p)$이다.

1. (가우스 방정식)
   $$
   \begin{aligned}
   EK &= \partial_2 \Gamma^2_{11} - \partial_1 \Gamma^2_{12} \\
   &\quad + \Gamma^1_{11}\Gamma^2_{12} + \Gamma^2_{11}\Gamma^2_{22} \\
   &\quad - \Gamma^1_{12}\Gamma^2_{11} - \bigl(\Gamma^2_{12}\bigr)^2, \\
   FK &= \partial_1 \Gamma^1_{12} - \partial_2 \Gamma^1_{11} \\
   &\quad + \Gamma^1_{12}\Gamma^2_{12} - \Gamma^2_{11}\Gamma^1_{22}, \\
   FK &= \partial_2 \Gamma^2_{12} - \partial_1 \Gamma^2_{22} \\
   &\quad + \Gamma^1_{12}\Gamma^2_{12} - \Gamma^1_{22}\Gamma^2_{11}, \\
   GK &= \partial_1 \Gamma^1_{22} - \partial_2 \Gamma^1_{12} \\
   &\quad + \Gamma^1_{11}\Gamma^1_{22} + \Gamma^1_{12}\Gamma^2_{22} \\
   &\quad - \bigl(\Gamma^1_{12}\bigr)^2 - \Gamma^2_{12}\Gamma^1_{22}
   \end{aligned}
   $$
   이다.
2. (코다치 방정식)
   $$
   \begin{aligned}
   &\partial_2 L - \partial_1 M \\
   &= L\,\Gamma^1_{12} + M\bigl(\Gamma^2_{12} - \Gamma^1_{11}\bigr) \\
   &\quad - N\,\Gamma^2_{11}, \\
   &\partial_2 M - \partial_1 N \\
   &= L\,\Gamma^1_{22} + M\bigl(\Gamma^2_{22} - \Gamma^1_{12}\bigr) \\
   &\quad - N\,\Gamma^2_{12}
   \end{aligned}
   $$
   이다.
3. (가우스 곡률을 크리스토펠 기호로) $E > 0$이고
   $$
   \begin{aligned}
   K &= \frac{1}{E}\Bigl(\partial_2 \Gamma^2_{11} - \partial_1 \Gamma^2_{12} \\
   &\qquad + \Gamma^1_{11}\Gamma^2_{12} + \Gamma^2_{11}\Gamma^2_{22} \\
   &\qquad - \Gamma^1_{12}\Gamma^2_{11} - \bigl(\Gamma^2_{12}\bigr)^2\Bigr)
   \end{aligned}
   $$
   이다. 곧 $K_{\mathbf{x}}(p)$는 $E_{\mathbf{x}}(p)$와, $p$에서의 크리스토펠 기호의 값과 그 편도함수로 정해진다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open and $\mathbf{x} : U \to \mathbb{R}^3$ a $3$ times continuously differentiable regular parametrized surface. At every $p \in U$, with all quantities evaluated at $p$:

1. (Gauss equations) $EK = \partial_2\Gamma^2_{11} - \partial_1\Gamma^2_{12} + \Gamma^1_{11}\Gamma^2_{12} + \Gamma^2_{11}\Gamma^2_{22} - \Gamma^1_{12}\Gamma^2_{11} - (\Gamma^2_{12})^2$, $FK = \partial_1\Gamma^1_{12} - \partial_2\Gamma^1_{11} + \Gamma^1_{12}\Gamma^2_{12} - \Gamma^2_{11}\Gamma^1_{22}$, $FK = \partial_2\Gamma^2_{12} - \partial_1\Gamma^2_{22} + \Gamma^1_{12}\Gamma^2_{12} - \Gamma^1_{22}\Gamma^2_{11}$, $GK = \partial_1\Gamma^1_{22} - \partial_2\Gamma^1_{12} + \Gamma^1_{11}\Gamma^1_{22} + \Gamma^1_{12}\Gamma^2_{22} - (\Gamma^1_{12})^2 - \Gamma^2_{12}\Gamma^1_{22}$.
2. (Codazzi equations) $\partial_2L - \partial_1M = L\Gamma^1_{12} + M(\Gamma^2_{12} - \Gamma^1_{11}) - N\Gamma^2_{11}$ and $\partial_2M - \partial_1N = L\Gamma^1_{22} + M(\Gamma^2_{22} - \Gamma^1_{12}) - N\Gamma^2_{12}$.
3. In particular $K$ is $E^{-1}$ times the right-hand side of the first Gauss equation, so it is determined by $E$ and the Christoffel symbols and their partial derivatives at $p$.
:::

## 직관

이계 편도함수 $\partial_i \partial_j \mathbf{x}$를 기저 $\partial_1 \mathbf{x}, \partial_2 \mathbf{x}, \nu_{\mathbf{x}}$로 펼친 계수가 크리스토펠 기호와 제2 기본 형식이었습니다. 한 번 더 미분하면 삼계 편도함수가 되는데, 혼합 편도함수는 미분하는 순서와 관계가 없으므로 $\partial_2(\partial_1 \partial_j \mathbf{x})$와 $\partial_1(\partial_2 \partial_j \mathbf{x})$는 같은 벡터입니다. 두 쪽을 각각 계수의 곱의 미분으로 펼치면 겉모습이 다른 두 표현이 나오고, 기저에 관한 좌표가 하나뿐이므로 성분마다 같아야 합니다. 그 등식들이 가우스 방정식과 코다치 방정식입니다.

법선의 편도함수는 바인가르텐 방정식으로 접평면 쪽으로 돌아오므로, 접선 쪽 성분의 등식에는 제2 기본 형식끼리의 곱 $LN - M^2$이 들어갑니다. 이것이 가우스 곡률에 $EG - F^2$을 곱한 것이어서 가우스 방정식의 왼쪽에 $K$가 나타납니다. 오른쪽에는 크리스토펠 기호만 있고, 크리스토펠 기호는 앞 항목에서 $E$, $F$, $G$로 적혔습니다. 곡면이 공간에서 휘는 정도의 곱인 $K$가 곡면 위의 측정만으로 정해진다는 놀라운 사실이 이 식에 숨어 있습니다. 법선 쪽 성분의 등식인 코다치 방정식은 제2 기본 형식의 성분을 마음대로 고를 수 없다는 제약입니다(아래 둘째 예시).

## 증명

:::idea
분해 $\partial_i \partial_j \mathbf{x} = \Gamma^1_{ij}\partial_1 \mathbf{x} + \Gamma^2_{ij}\partial_2 \mathbf{x} + h_{ij}\nu$를 $p_\ell$로 한 번 더 미분하고, 다시 나오는 $\partial_\ell \partial_m \mathbf{x}$와 $\partial_\ell \nu$를 분해와 바인가르텐 방정식으로 기저에 펼친다. 그러면 $\partial_\ell(\partial_i \partial_j \mathbf{x})$의 좌표가 첨자 $\ell, i, j$의 식으로 한꺼번에 나온다. $\partial_2(\partial_1 \partial_j \mathbf{x}) = \partial_1(\partial_2 \partial_j \mathbf{x})$의 $j = 1, 2$와 세 성분을 비교하면 여섯 등식이 나오고, 접선 성분의 왼쪽은 모양 연산자의 행렬의 성분으로 $E$, $F$, $G$의 $\pm K$배가 된다.
:::

:::hint
1. 바인가르텐 방정식은 [[matrix-of-shape-operator|모양 연산자의 행렬]]의 (3)이다. 그 성분 $a_{k,\ell}$의 식(같은 항목의 (2))으로 $L\,a_{2,2} - M\,a_{2,1}$을 계산해 보라.
2. 삼계 편도함수의 대칭은 사상 $\partial_j \mathbf{x}$에 [[second-fundamental-form|제2 기본 형식]]의 (1)의 (ii)를 쓴 것이다.
:::

:::proof
아래에서 $\mathbf{x}$를 고정하고 아래첨자를 뺀다. 곧 $\nu = \nu_{\mathbf{x}}$, $\Gamma^k_{ij}$는 함수 $\Gamma^{\mathbf{x},k}_{ij}$이고, $L$, $M$, $N$, $E$, $F$, $G$도 $U$ 위의 함수로 읽는다(마지막 단계에서만 $p$에서의 값으로 읽는다). $h_{11} = L$, $h_{12} = h_{21} = M$, $h_{22} = N$으로 두면 [[christoffel-symbols|크리스토펠 기호]]의 (1)과 (2)에 의해 모든 $q \in U$와 $i, j \in \{1, 2\}$에서
$$
\begin{aligned}
\partial_i \partial_j \mathbf{x}(q) &= \Gamma^1_{ij}(q)\,\partial_1 \mathbf{x}(q) \\
&\quad + \Gamma^2_{ij}(q)\,\partial_2 \mathbf{x}(q) \\
&\quad + h_{ij}(q)\,\nu(q)
\end{aligned}
$$
이다. $q \in U$에서 [[matrix-of-shape-operator|모양 연산자의 행렬]]의 (2)의 성분을 $a_{k,\ell}(q)$로 쓰면, 같은 항목의 (3)에 의해 $\ell \in \{1, 2\}$에서
$$
\begin{aligned}
\partial_\ell \nu(q) &= -a_{1,\ell}(q)\,\partial_1 \mathbf{x}(q) \\
&\quad - a_{2,\ell}(q)\,\partial_2 \mathbf{x}(q)
\end{aligned}
$$
이다.

**(가) 미분할 수 있음과 곱의 규칙.** [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (i)에 의해 $m \in \{1, 2\}$에서 사상 $\partial_m \mathbf{x}$는 $2$번 연속미분가능하고, 제2 기본 형식의 (1)의 (iii)에 의해 사상 $\partial_i \partial_j \mathbf{x}$는 $1$번 연속미분가능하다. [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (3)의 (i)에 의해 $\nu$는 $2$번 연속미분가능하다. 명제의 머리말에서처럼 $\Gamma^k_{ij}$와 $h_{ij}$는 연속미분가능하다. k번 연속미분가능한 함수의 (2)의 (iii)과 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 이 함수와 사상들은 $U$의 모든 점에서 두 편도함수를 갖는다. $\varphi : U \to \mathbb{R}$와 $f : U \to \mathbb{R}^3$이 $p$에서 $\ell$번째 편도함수를 가지면, $q$에서의 값이 $\varphi(q)f(q)$인 사상 $\varphi f$도 그렇고
$$
\begin{aligned}
\partial_\ell(\varphi f)(p) &= \partial_\ell \varphi(p)\,f(p) \\
&\quad + \varphi(p)\,\partial_\ell f(p)
\end{aligned}
$$
이다. $\varphi f$의 $s$번째 성분 함수는 $\varphi f_s$이므로 [[partial-derivative|편도함수와 방향 미분계수]]의 (5)의 곱의 규칙을 성분마다 쓰면 된다. 사상의 합의 편도함수는 같은 항목의 (5)에 의해 편도함수의 합이다.

**(나) $\partial_\ell(\partial_i \partial_j \mathbf{x})(p)$를 펼치기.** $\ell, i, j \in \{1, 2\}$라 하자. 첫 식의 양쪽은 $U$ 위의 같은 사상이므로 $p$에서의 $\ell$번째 편도함수도 같다. 오른쪽을 (가)의 규칙으로 미분하면, 아래에서 함수의 값과 편도함수를 모두 $p$에서 읽어
$$
\begin{aligned}
&\partial_\ell(\partial_i \partial_j \mathbf{x})(p) \\
&= \partial_\ell \Gamma^1_{ij}\,\partial_1 \mathbf{x} + \Gamma^1_{ij}\,\partial_\ell \partial_1 \mathbf{x} \\
&\quad + \partial_\ell \Gamma^2_{ij}\,\partial_2 \mathbf{x} + \Gamma^2_{ij}\,\partial_\ell \partial_2 \mathbf{x} \\
&\quad + \partial_\ell h_{ij}\,\nu + h_{ij}\,\partial_\ell \nu
\end{aligned}
$$
이다. 여기에 첫 식을 $(\ell, 1)$과 $(\ell, 2)$에 쓴 $\partial_\ell \partial_m \mathbf{x} = \Gamma^1_{\ell m}\partial_1 \mathbf{x} + \Gamma^2_{\ell m}\partial_2 \mathbf{x} + h_{\ell m}\nu$ ($m = 1, 2$)와 둘째 식을 넣고 $\partial_1 \mathbf{x}$, $\partial_2 \mathbf{x}$, $\nu$의 계수끼리 모으면, $k \in \{1, 2\}$에서
$$
\begin{aligned}
A^k_{\ell ij} &= \partial_\ell \Gamma^k_{ij} + \Gamma^1_{ij}\Gamma^k_{\ell 1} + \Gamma^2_{ij}\Gamma^k_{\ell 2} \\
&\quad - h_{ij}\,a_{k,\ell}, \\
B_{\ell ij} &= \partial_\ell h_{ij} + \Gamma^1_{ij}h_{\ell 1} + \Gamma^2_{ij}h_{\ell 2}
\end{aligned}
$$
로 두어
$$
\begin{aligned}
&\partial_\ell(\partial_i \partial_j \mathbf{x})(p) \\
&= A^1_{\ell ij}\,\partial_1 \mathbf{x} + A^2_{\ell ij}\,\partial_2 \mathbf{x} \\
&\quad + B_{\ell ij}\,\nu
\end{aligned}
$$
이다. 글자 $A^k_{\ell ij}$, $B_{\ell ij}$는 이 증명 안에서만 쓴다.

**(다) 삼계 편도함수의 대칭.** $j \in \{1, 2\}$라 하자. (가)에 의해 사상 $\mathbf{y} = \partial_j \mathbf{x}$는 $2$번 연속미분가능하므로, 제2 기본 형식의 (1)의 (ii)를 $\mathbf{y}$에 쓰면 $\partial_2 \partial_1 \mathbf{y}(p) = \partial_1 \partial_2 \mathbf{y}(p)$이다. 이계 편도함수의 정의에 의해 이것은 $\partial_2(\partial_1 \partial_j \mathbf{x})(p) = \partial_1(\partial_2 \partial_j \mathbf{x})(p)$이다. 크리스토펠 기호의 (1)에 의해 $\partial_1 \mathbf{x}, \partial_2 \mathbf{x}, \nu$는 $\mathbb{R}^3$의 기저이므로, (나)를 $(\ell, i) = (2, 1)$과 $(1, 2)$에 쓴 두 표현에 [[basis|기저]]의 정의의 유일성을 쓰면
$$
\begin{aligned}
A^k_{21j} &= A^k_{12j} \quad (k = 1, 2), \\
B_{21j} &= B_{12j}
\end{aligned}
$$
이다. 크리스토펠 기호의 (2)에 의해 함수로서 $\Gamma^k_{21} = \Gamma^k_{12}$이므로 $\partial_1 \Gamma^k_{21} = \partial_1 \Gamma^k_{12}$이다. 이것을 써서 네 등식을 풀어 쓴다.

$j = 1$이면 $A^k_{211} = A^k_{121}$은
$$
\begin{aligned}
&\partial_2 \Gamma^k_{11} + \Gamma^1_{11}\Gamma^k_{12} \\
&\quad + \Gamma^2_{11}\Gamma^k_{22} - L\,a_{k,2} \\
&= \partial_1 \Gamma^k_{12} + \Gamma^1_{12}\Gamma^k_{11} \\
&\quad + \Gamma^2_{12}\Gamma^k_{12} - M\,a_{k,1}
\end{aligned}
$$
이고, $B_{211} = B_{121}$은 $\partial_2 L + \Gamma^1_{11}M + \Gamma^2_{11}N = \partial_1 M + \Gamma^1_{12}L + \Gamma^2_{12}M$이다. $j = 2$이면 $A^k_{212} = A^k_{122}$는
$$
\begin{aligned}
&\partial_2 \Gamma^k_{12} + \Gamma^1_{12}\Gamma^k_{12} \\
&\quad + \Gamma^2_{12}\Gamma^k_{22} - M\,a_{k,2} \\
&= \partial_1 \Gamma^k_{22} + \Gamma^1_{22}\Gamma^k_{11} \\
&\quad + \Gamma^2_{22}\Gamma^k_{12} - N\,a_{k,1}
\end{aligned}
$$
이고, $B_{212} = B_{122}$는 $\partial_2 M + \Gamma^1_{12}M + \Gamma^2_{12}N = \partial_1 N + \Gamma^1_{22}L + \Gamma^2_{22}M$이다.

**(라) 코다치 방정식.** $B$의 두 등식에서 $\partial_1 M$과 $\partial_1 N$을 왼쪽으로, 나머지를 오른쪽으로 옮기면
$$
\begin{aligned}
&\partial_2 L - \partial_1 M \\
&= L\,\Gamma^1_{12} + M\,\Gamma^2_{12} \\
&\quad - M\,\Gamma^1_{11} - N\,\Gamma^2_{11}, \\
&\partial_2 M - \partial_1 N \\
&= L\,\Gamma^1_{22} + M\,\Gamma^2_{22} \\
&\quad - M\,\Gamma^1_{12} - N\,\Gamma^2_{12}
\end{aligned}
$$
이고, 이것이 (2)이다.

**(마) 가우스 방정식.** $\Delta = EG - F^2$으로 두면 [[first-fundamental-form|제1 기본 형식]]의 (3)에 의해 $\Delta > 0$이고, 모양 연산자의 행렬의 (2)에 의해 $\Delta a_{1,1} = GL - FM$, $\Delta a_{1,2} = GM - FN$, $\Delta a_{2,1} = EM - FL$, $\Delta a_{2,2} = EN - FM$이다. [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (2)에 의해 $LN - M^2 = \Delta K$이다. 따라서
$$
\begin{aligned}
&L\,a_{2,2} - M\,a_{2,1} \\
&= \Delta^{-1}\bigl(L(EN - FM) \\
&\qquad - M(EM - FL)\bigr) \\
&= \Delta^{-1}E(LN - M^2) \\
&= EK, \\
&L\,a_{1,2} - M\,a_{1,1} \\
&= \Delta^{-1}\bigl(L(GM - FN) \\
&\qquad - M(GL - FM)\bigr) \\
&= -\Delta^{-1}F(LN - M^2) \\
&= -FK, \\
&M\,a_{2,2} - N\,a_{2,1} \\
&= \Delta^{-1}\bigl(M(EN - FM) \\
&\qquad - N(EM - FL)\bigr) \\
&= \Delta^{-1}F(LN - M^2) \\
&= FK, \\
&M\,a_{1,2} - N\,a_{1,1} \\
&= \Delta^{-1}\bigl(M(GM - FN) \\
&\qquad - N(GL - FM)\bigr) \\
&= -\Delta^{-1}G(LN - M^2) \\
&= -GK
\end{aligned}
$$
이다(괄호를 펼치면 $FLM$과 $EM^2 - ELN$, $GLM$과 $FM^2 - FLN$ 등이 서로 지워진다). (다)의 $j = 1$, $k = 2$인 등식에서 $L\,a_{2,2} - M\,a_{2,1}$을 왼쪽에, 나머지를 오른쪽에 모으면
$$
\begin{aligned}
EK &= \partial_2 \Gamma^2_{11} - \partial_1 \Gamma^2_{12} \\
&\quad + \Gamma^1_{11}\Gamma^2_{12} + \Gamma^2_{11}\Gamma^2_{22} \\
&\quad - \Gamma^1_{12}\Gamma^2_{11} - \Gamma^2_{12}\Gamma^2_{12}
\end{aligned}
$$
이고, 이것이 (1)의 첫째 식이다. $j = 1$, $k = 1$인 등식에서 같은 방법으로
$$
\begin{aligned}
-FK &= \partial_2 \Gamma^1_{11} - \partial_1 \Gamma^1_{12} \\
&\quad + \Gamma^1_{11}\Gamma^1_{12} + \Gamma^2_{11}\Gamma^1_{22} \\
&\quad - \Gamma^1_{12}\Gamma^1_{11} - \Gamma^2_{12}\Gamma^1_{12}
\end{aligned}
$$
이고, $\Gamma^1_{11}\Gamma^1_{12}$가 지워지므로 양쪽에 $-1$을 곱하면 둘째 식이다. $j = 2$, $k = 2$인 등식에서
$$
\begin{aligned}
FK &= \partial_2 \Gamma^2_{12} - \partial_1 \Gamma^2_{22} \\
&\quad + \Gamma^1_{12}\Gamma^2_{12} + \Gamma^2_{12}\Gamma^2_{22} \\
&\quad - \Gamma^1_{22}\Gamma^2_{11} - \Gamma^2_{22}\Gamma^2_{12}
\end{aligned}
$$
이고, $\Gamma^2_{12}\Gamma^2_{22}$가 지워져 셋째 식이다. $j = 2$, $k = 1$인 등식에서
$$
\begin{aligned}
-GK &= \partial_2 \Gamma^1_{12} - \partial_1 \Gamma^1_{22} \\
&\quad + \Gamma^1_{12}\Gamma^1_{12} + \Gamma^2_{12}\Gamma^1_{22} \\
&\quad - \Gamma^1_{22}\Gamma^1_{11} - \Gamma^2_{22}\Gamma^1_{12}
\end{aligned}
$$
이고, 양쪽에 $-1$을 곱하면 넷째 식이다.

**(바) (3).** 제1 기본 형식의 (3)에 의해 $E > 0$이므로 (1)의 첫째 식의 양쪽을 $E$로 나누면 된다.
:::

## 예시와 반례

:::example[안장에서 두 방정식 확인하기]
$\mathbf{x}(p) = (p_1,\ p_2,\ p_1p_2)$이고 $\Delta = 1 + p_1^2 + p_2^2$, $w = \sqrt{\Delta}$라 하자. 성분 함수가 다항식이므로 $\mathbf{x}$는 $3$번 연속미분가능하다. [[christoffel-symbols|크리스토펠 기호]]의 예시 '안장 (p₁, p₂, p₁p₂) 의 크리스토펠 기호'와 [[christoffel-symbols-from-first-fundamental-form|크리스토펠 기호를 제1 기본 형식으로 쓰기]]의 (2)에 의해 0 이 아닐 수 있는 크리스토펠 기호는 $\Gamma^1_{12} = p_2/\Delta$, $\Gamma^2_{12} = p_1/\Delta$뿐이고, $E = 1 + p_2^2$, $F = p_1p_2$, $L = N = 0$, $M = w^{-1}$이다. 가우스 곡률과 평균 곡률의 (2)에 의해 $K = (0 - w^{-2})/\Delta = -\Delta^{-2}$이다.

첫째 가우스 방정식의 오른쪽은 $-\partial_1 \Gamma^2_{12} - (\Gamma^2_{12})^2$만 남고
$$
\begin{aligned}
&-\partial_1\Bigl(\frac{p_1}{\Delta}\Bigr) - \frac{p_1^2}{\Delta^2} \\
&= -\frac{\Delta - 2p_1^2}{\Delta^2} - \frac{p_1^2}{\Delta^2} \\
&= -\frac{1 + p_2^2}{\Delta^2} = EK
\end{aligned}
$$
이다. 둘째 가우스 방정식의 오른쪽은 $\partial_1 \Gamma^1_{12} + \Gamma^1_{12}\Gamma^2_{12} = -2p_1p_2/\Delta^2 + p_1p_2/\Delta^2 = -p_1p_2/\Delta^2 = FK$이다. 코다치 방정식은 $\partial_1 M = -p_1w^{-3}$, $\partial_2 M = -p_2w^{-3}$이므로 왼쪽이 $p_1w^{-3}$과 $-p_2w^{-3}$이고, 오른쪽은 $M\,\Gamma^2_{12} = p_1w^{-3}$과 $-M\,\Gamma^1_{12} = -p_2w^{-3}$이어서 같다.
:::

:::example[코다치 방정식이 막는 기본 형식의 짝]
$U$가 공집합이 아닌 $\mathbb{R}^2$의 열린집합일 때, $U$ 위의 $3$번 연속미분가능한 정칙 매개 곡면 $\mathbf{x}$ 가운데 모든 $p \in U$에서
$$
\begin{aligned}
&E_{\mathbf{x}}(p) = G_{\mathbf{x}}(p) = 1, \\
&F_{\mathbf{x}}(p) = 0, \quad L_{\mathbf{x}}(p) = p_2, \\
&M_{\mathbf{x}}(p) = N_{\mathbf{x}}(p) = 0
\end{aligned}
$$
인 것은 없다. 그런 $\mathbf{x}$가 있다고 하자. $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$가 상수이므로 크리스토펠 기호를 제1 기본 형식으로 쓰기의 (2)에 의해 모든 크리스토펠 기호가 $U$ 위에서 $0$이다. $p \in U$에서 첫째 코다치 방정식의 왼쪽은 $\partial_2 L - \partial_1 M = 1 - 0 = 1$이고 오른쪽은 $0$이어서 모순이다. 가우스 방정식은 이 짝을 막지 못한다. $LN - M^2 = 0$이라 $K = 0$이고 오른쪽도 $0$이다.
:::

## 확인 질문

:::check[E, F, G 가 모두 상수인 3번 연속미분가능한 매개화의 가우스 곡률은?]
$0$이다. 크리스토펠 기호를 제1 기본 형식으로 쓰기의 (2)에 의해 모든 크리스토펠 기호가 상수 $0$이므로 그 편도함수도 $0$이고, (3)의 괄호 안이 $0$이다. [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2)의 평면과 (5)의 원기둥이 그런 매개화이다.
:::

:::check[둘째 가우스 방정식에서 셋째를 빼면 무엇이 남는가?]
$FK$가 지워지고 $\Gamma^1_{12}\Gamma^2_{12}$와 $\Gamma^2_{11}\Gamma^1_{22}$도 지워져
$$
\begin{aligned}
&\partial_1 \Gamma^1_{12} - \partial_2 \Gamma^1_{11} \\
&= \partial_2 \Gamma^2_{12} - \partial_1 \Gamma^2_{22}
\end{aligned}
$$
곧 $\partial_1\bigl(\Gamma^1_{12} + \Gamma^2_{22}\bigr) = \partial_2\bigl(\Gamma^1_{11} + \Gamma^2_{12}\bigr)$가 남는다. 곡률이 들어 있지 않은, 크리스토펠 기호끼리의 등식이다.
:::
