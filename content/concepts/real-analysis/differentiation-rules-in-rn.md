---
title: 전미분의 규칙
title_en: Rules for Total Derivatives
aliases: [전미분의 선형성, 성분별 전미분, 전미분의 곱의 법칙, 이어 붙인 사상의 전미분, rules for total derivatives, componentwise differentiability]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: "ℝⁿ 의 열린집합 위의 사상에 대해, 전미분가능한 사상의 합과 상수배, 선형사상과의 합성, 실숫값 함수와의 곱, 이어 붙인 사상이 전미분가능하고 그 전미분이 무엇인지를 증명한다. 또 사상이 한 점에서 전미분가능한 것은 정확히 모든 성분 함수가 그 점에서 미분가능할 때이고, 그때 성분 함수의 벡터가 전미분의 행렬의 행이라는 것을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, finite-set, image-of-finite-set, upper-bound-and-supremum, maximum-of-finite-set, finite-preimages-lemma, vector-space-basic-properties, linear-map, linear-maps-form-a-vector-space, matrix, matrix-vector-product, matrix-of-a-linear-map, inner-product-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, triangle-inequality-for-norm, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, operator-norm, operator-norm-properties, operator-norm-examples, total-derivative, differentiable-implies-continuous-in-rn]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.1소절 The derivative, Example 8.3.4 (pp.36–37), Proposition 8.3.6 (p.37); 8.3.2소절 Partial derivatives, Proposition 8.3.9 의 증명 (pp.39–40); 8.3.5소절 연습문제 8.3.3, 8.3.4, 8.3.13 (pp.43–45)"
    checked: original
    note: "(1)은 출처 Proposition 8.3.6(p.37)이고 증명의 길(오차의 삼각부등식과 |α| 배)이 같다. 출처는 몫의 극한으로 적고, 이 항목은 ε 를 나눠 주는 부등식으로 적는다. (2)의 성분 판정은 출처 Proposition 8.3.9 의 증명(pp.39–40)이 'Taking a limit in ℝᵐ is the same as taking the limit in each component separately' 라고 적고 쓰는 사실을 전미분의 꼴로 진술한 것이다. ⇐ 방향에서 성분마다의 δ 를 모으는 단계는 유한 열 보조정리로 δ 의 열을 얻고 그 최솟값을 잡는다. (5)는 출처 연습문제 8.3.4(p.43: 1변수 함수 f, g 로 h(x, y) = (f(x), g(y)) 의 미분을 정의로 구하라)와 8.3.13(p.45: (x, y + φ(x)) 의 미분)처럼 성분으로 만든 사상의 전미분을 구할 때 쓰는 꼴이다. 예시 '좌표의 곱과 합으로 만든 사상'은 출처 Example 8.3.4(pp.36–37: 성분이 1 + x + 2y + x², 2x + 3y + xy 인 사상의 원점에서의 미분)와 연습문제 8.3.3(p.43)처럼 성분이 다항식 꼴인 사상의 미분을 구하는 것과 같은 발상이다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, Theorem 5.3.9, trench_real_analysis.tex:23265–23276; 5.4 The Chain Rule and Taylor's Theorem, Definition 5.4.1, tex:24062–24071; 6.2 Continuity and Differentiability of Transformations, Theorem 6.2.2 와 그 증명, tex:27108–27174, Example 6.2.2, tex:27187–27218; 연습문제 6.2.2, tex:27902–27931"
    checked: original
    note: "출처 Theorem 5.3.9(tex:23265)는 실숫값 함수 f, g 에 대해 f + g, fg, f/g 의 미분가능과 미분형식 d(fg) = f(X₀)dg + g(X₀)df 를 진술하고, 증명은 Theorem 5.3.2 와 5.3.7 에 맡긴다. 이 항목 (4)의 실숫값 함수의 곱이 그 둘째 식과 같은 내용이다. 몫은 이 항목이 다루지 않는다. 출처 Definition 5.4.1(tex:24062)은 벡터값 함수의 미분가능을 성분 함수마다의 미분가능으로 정의하고, Theorem 6.2.2(tex:27108)가 그것을 행렬 꼴과 잇는다. 이 항목은 미분가능을 전미분으로 정의하므로, 출처의 정의에 해당하는 것이 (2)의 판정이다. 예시 '좌표의 곱과 합으로 만든 사상'은 출처 Example 6.2.2(tex:27187: 성분이 x² + 2xy + z 등인 사상의 미분 행렬을 성분의 편도함수로 구한다)와 연습문제 6.2.2 (b)(tex:27919: 성분이 2x² + xy + 1, xy, x² + y² 인 사상)처럼 성분이 다항식 꼴인 사상의 미분 행렬을 성분마다 구하는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(특수형의 정의역 r = ρ(‖v‖ + 1)⁻¹ 의 경계 v = 0 대입, 뒤 단원 경로 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$\ell$, $m$, $n$은 자연수이다. $\mathbb{R}^n$ 등에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 미분 조건, 미분가능, 전미분 $Df(p)$, 실숫값 함수 $\varphi$에 대한 $\varphi e_1$은 [[total-derivative|전미분]]의 것이고, $L(\mathbb{R}^n, \mathbb{R}^m)$의 덧셈과 스칼라배는 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 것, 행렬 $[T]$와 그 행은 [[operator-norm|선형사상의 연산자 노름]]의 것이다. 사상 $f : U \to \mathbb{R}^m$의 $k$번째 성분 함수 $f_k$와, 실숫값 함수 $\varphi$와의 곱 $\varphi f$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고 $p$는 $U$의 점이다.

실숫값 함수 $\varphi : U \to \mathbb{R}$가 $p$에서 미분가능하면, [[total-derivative|전미분]]의 (5)의 (ii)의 벡터, 곧 모든 $h \in \mathbb{R}^n$에서 $D(\varphi e_1)(p)h = \langle a, h \rangle e_1$인 하나뿐인 $a \in \mathbb{R}^n$을 이 항목에서 $a_\varphi$로 쓴다. $f : U \to \mathbb{R}^m$, $g : U \to \mathbb{R}^\ell$에 대하여 $x \in U$에서의 값이 $f(x) \frown g(x)$인 사상 $U \to \mathbb{R}^{m+\ell}$을 $f \frown g$로 쓴다([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)).

1. (합과 상수배) $f, g : U \to \mathbb{R}^m$이 $p$에서 미분가능하고 $\alpha$가 실수이면 $f + g$와 $\alpha f$는 $p$에서 미분가능하고 $D(f + g)(p) = Df(p) + Dg(p)$, $D(\alpha f)(p) = \alpha Df(p)$이다.
2. (성분) $f : U \to \mathbb{R}^m$이 $p$에서 미분가능한 것은 정확히 모든 $k \in \{1, \dots, m\}$에서 $f_k$가 $p$에서 미분가능할 때이다. 그때 모든 $k$에서 $a_{f_k}$는 $[Df(p)]$의 $k$번째 행이고, 모든 $h \in \mathbb{R}^n$에서 $Df(p)h$의 $k$에서의 값은 $\langle a_{f_k}, h \rangle$이다.
3. (선형사상과의 합성) $f : U \to \mathbb{R}^m$이 $p$에서 미분가능하고 $S \in L(\mathbb{R}^m, \mathbb{R}^\ell)$이면 $S \circ f$는 $p$에서 미분가능하고 $D(S \circ f)(p) = S \circ Df(p)$이다.
4. (곱) $\varphi : U \to \mathbb{R}$와 $f : U \to \mathbb{R}^m$이 $p$에서 미분가능하면 $\varphi f$는 $p$에서 미분가능하고, 모든 $h \in \mathbb{R}^n$에서

   $$
   \begin{aligned}
   &D(\varphi f)(p)h \\
   &\quad = \langle a_\varphi, h \rangle f(p) + \varphi(p)Df(p)h
   \end{aligned}
   $$

   이다. 특히 $\varphi, \psi : U \to \mathbb{R}$가 $p$에서 미분가능하면 곱 $\varphi\psi$는 $p$에서 미분가능하고 $a_{\varphi\psi} = \psi(p)a_\varphi + \varphi(p)a_\psi$이다.
5. (이어 붙이기) $f : U \to \mathbb{R}^m$, $g : U \to \mathbb{R}^\ell$이라 하자. $f \frown g$가 $p$에서 미분가능한 것은 정확히 $f$와 $g$가 모두 $p$에서 미분가능할 때이고, 그때 모든 $h \in \mathbb{R}^n$에서 $D(f \frown g)(p)h = (Df(p)h) \frown (Dg(p)h)$이다.
6. (실숫값 함수의 합과 상수배) $\varphi, \psi : U \to \mathbb{R}$가 $p$에서 미분가능하고 $\alpha$가 실수이면 $\varphi + \psi$와 $\alpha\varphi$는 $p$에서 미분가능하고 $a_{\varphi + \psi} = a_\varphi + a_\psi$, $a_{\alpha\varphi} = \alpha a_\varphi$이다.
:::

:::english
Let $\ell$, $m$, $n$ be natural numbers. Give $\mathbb{R}^n$ and the other spaces the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric. The differentiability condition, differentiability, the total derivative $Df(p)$ and $\varphi e_1$ for a real-valued function $\varphi$ are as in the total derivative entry; addition and scalar multiplication in $L(\mathbb{R}^n, \mathbb{R}^m)$, the matrix $[T]$ and its rows are as before. The $k$th component function $f_k$ of a map $f : U \to \mathbb{R}^m$ and the product $\varphi f$ with a real-valued function $\varphi$ are as before. Below, $U$ is an open subset of $\mathbb{R}^n$ and $p$ is a point of $U$.

If a real-valued function $\varphi : U \to \mathbb{R}$ is differentiable at $p$, write $a_\varphi$ in this entry for the vector of (5)(ii) of the total derivative entry, that is, the unique $a \in \mathbb{R}^n$ with $D(\varphi e_1)(p)h = \langle a, h \rangle e_1$ for all $h \in \mathbb{R}^n$. For $f : U \to \mathbb{R}^m$ and $g : U \to \mathbb{R}^\ell$, write $f \frown g$ for the map $U \to \mathbb{R}^{m+\ell}$ whose value at $x \in U$ is $f(x) \frown g(x)$.

1. (Sums and scalar multiples) If $f, g : U \to \mathbb{R}^m$ are differentiable at $p$ and $\alpha$ is a real number, then $f + g$ and $\alpha f$ are differentiable at $p$, $D(f + g)(p) = Df(p) + Dg(p)$ and $D(\alpha f)(p) = \alpha Df(p)$.
2. (Components) $f : U \to \mathbb{R}^m$ is differentiable at $p$ exactly when $f_k$ is differentiable at $p$ for every $k \in \{1, \dots, m\}$. In that case, for every $k$, $a_{f_k}$ is the $k$th row of $[Df(p)]$, and for every $h \in \mathbb{R}^n$ the value of $Df(p)h$ at $k$ is $\langle a_{f_k}, h \rangle$.
3. (Composition with a linear map) If $f : U \to \mathbb{R}^m$ is differentiable at $p$ and $S \in L(\mathbb{R}^m, \mathbb{R}^\ell)$, then $S \circ f$ is differentiable at $p$ and $D(S \circ f)(p) = S \circ Df(p)$.
4. (Products) If $\varphi : U \to \mathbb{R}$ and $f : U \to \mathbb{R}^m$ are differentiable at $p$, then $\varphi f$ is differentiable at $p$ and for every $h \in \mathbb{R}^n$

   $$
   \begin{aligned}
   &D(\varphi f)(p)h \\
   &\quad = \langle a_\varphi, h \rangle f(p) + \varphi(p)Df(p)h .
   \end{aligned}
   $$

   In particular, if $\varphi, \psi : U \to \mathbb{R}$ are differentiable at $p$, then the product $\varphi\psi$ is differentiable at $p$ and $a_{\varphi\psi} = \psi(p)a_\varphi + \varphi(p)a_\psi$.
5. (Concatenation) Let $f : U \to \mathbb{R}^m$ and $g : U \to \mathbb{R}^\ell$. Then $f \frown g$ is differentiable at $p$ exactly when both $f$ and $g$ are differentiable at $p$, and then $D(f \frown g)(p)h = (Df(p)h) \frown (Dg(p)h)$ for every $h \in \mathbb{R}^n$.
6. (Sums and scalar multiples of real-valued functions) If $\varphi, \psi : U \to \mathbb{R}$ are differentiable at $p$ and $\alpha$ is a real number, then $\varphi + \psi$ and $\alpha\varphi$ are differentiable at $p$, $a_{\varphi + \psi} = a_\varphi + a_\psi$ and $a_{\alpha\varphi} = \alpha a_\varphi$.
:::

## 직관

전미분은 한 점 둘레에서 사상을 선형사상으로 어림한 것이므로, 사상을 더하거나 선형사상과 합성하면 어림도 같은 방식으로 더하거나 합성됩니다. 오차는 삼각부등식과 연산자 노름으로 누를 수 있어서, 오차가 거리의 $\varepsilon$배 이하라는 조건이 그대로 남습니다.

성분 판정 (2)는 계산의 도구입니다. 여러 값을 내는 사상을 다룰 때 성분 하나하나는 실숫값 함수이므로, 성분마다 미분해 얻은 벡터를 행으로 쌓으면 전미분의 행렬이 됩니다. 여러 사람이 각자 맡은 칸을 채운 표를 모으면 표 전체가 되는 것과 같습니다. 이 비유와 다른 점은, 표를 다 채웠다는 것을 확인하려면 칸마다 따로 정한 오차의 문턱을 한데 모아 가장 엄격한 것을 골라야 한다는 것입니다. 성분이 유한 개라서 그 문턱들 가운데 가장 작은 것을 잡을 수 있습니다.

곱의 규칙 (4)는 해석학 입문의 곱의 법칙과 같은 꼴입니다. 한 인수가 움직이는 동안 다른 인수를 $p$에서의 값으로 고정한 두 변화를 더하면 곱의 변화의 일차 부분이 되고, 두 변화의 곱은 $\lVert h \rVert$보다 빨리 작아집니다.

## 증명

:::idea
(1), (3)은 오차를 삼각부등식과 연산자 노름으로 누른다. (2)는 오차의 성분이 오차의 노름 이하이고, 성분이 모두 작으면 노름도 작다는 유클리드 거리의 비교로 한다. (4)는 곱의 변화를 일차 부분과 작은 나머지 셋으로 나눈다. (5), (6)은 (2)와 (1)에서 나온다.
:::

:::hint
$\varphi(p + h)f(p + h) - \varphi(p)f(p)$를 $u = \varphi(p + h) - \varphi(p)$와 $k = f(p + h) - f(p)$로 써 보십시오.
:::

:::hint
성분마다 따로 얻은 $\delta_k$를 하나로 모으려면 유한 열 보조정리와 유한집합의 최솟값을 씁니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "절댓값 (n)"은 [[absolute-value|절댓값]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "거리 (n)"은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 번호, "전미분 (n)"은 [[total-derivative|전미분]]의 번호이다. 실수의 계산 (K…)은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 벡터의 계산은 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B…)와 벡터공간의 공리로 한다. 양수 몇 개의 최소는 절댓값 (10)의 $\min\{s, t\}$를 거듭 써서 잡고, 그것은 양수이며 각 수 이하이다. 실수 $c \ge 0$이면 $c \le c + 1$이고 $0 < c + 1$이므로 순서 (6)의 (iv)에 의해 $c(c + 1)^{-1} \le 1$이다. 이것을 (가)라 부른다.

**(1).** $T = Df(p)$, $T' = Dg(p)$로 두자. $\varepsilon > 0$에 대하여 미분 조건을 $\varepsilon/2$에 써서 $f$의 $\delta_1$, $g$의 $\delta_2$를 잡고 $\delta = \min\{\delta_1, \delta_2\}$로 둔다. $\lVert h \rVert < \delta$이고 $p + h \in U$이면 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 정의에 의해 $(T + T')h = Th + T'h$이므로, 벡터의 계산과 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)에 의해

$$
\begin{aligned}
&\lVert (f + g)(p + h) - (f + g)(p) \\
&\qquad - (T + T')h \rVert \\
&\quad \le \tfrac{\varepsilon}{2}\lVert h \rVert + \tfrac{\varepsilon}{2}\lVert h \rVert \\
&\quad = \varepsilon\lVert h \rVert
\end{aligned}
$$

이다. 선형사상의 공간의 (2)에 의해 $T + T' \in L(\mathbb{R}^n, \mathbb{R}^m)$이므로, 정의와 전미분 (1)에 의해 $D(f + g)(p) = T + T'$이다. 상수배: 미분 조건을 $\varepsilon' = \varepsilon(|\alpha| + 1)^{-1}$에 써서 $\delta$를 잡는다. $\lVert h \rVert < \delta$, $p + h \in U$이면 (B11)과 노름 (3)에 의해 $\lVert \alpha f(p + h) - \alpha f(p) - \alpha Th \rVert = |\alpha|\lVert f(p + h) - f(p) - Th \rVert \le |\alpha|\varepsilon'\lVert h \rVert$이고, (가)에 의해 이것은 $\varepsilon\lVert h \rVert$ 이하이다. 전미분 (1)에 의해 $D(\alpha f)(p) = \alpha T$이다.

**(2)의 준비.** $T \in L(\mathbb{R}^n, \mathbb{R}^m)$이고 $r_k$가 $[T]$의 $k$번째 행이면, [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)과 [[standard-inner-product|표준내적]]의 (3)에 의해 모든 $h$에서 $Th = [T]h$의 $k$에서의 값은 $\langle r_k, h \rangle$이다. 그래서 $p + h \in U$이면 $f(p + h) - f(p) - Th$의 $k$에서의 값은 $f_k(p + h) - f_k(p) - \langle r_k, h \rangle$이다(ℝᵐ 의 연산은 자리마다).

**(2)의 ⇒.** $T = Df(p)$로 두고 $k$를 고정한다. $\varepsilon > 0$에 대하여 $f$의 미분 조건의 $\delta$를 잡으면, $\lVert h \rVert < \delta$, $p + h \in U$에서 거리 (3)의 (i)을 $f(p + h) - f(p) - Th$와 $0_{\mathbb{R}^m}$에 써서

$$
\begin{aligned}
&|f_k(p + h) - f_k(p) - \langle r_k, h \rangle| \\
&\quad \le \lVert f(p + h) - f(p) - Th \rVert \\
&\quad \le \varepsilon\lVert h \rVert
\end{aligned}
$$

이다. 전미분 (5)의 (ii)에 의해 $f_k$는 $p$에서 미분가능하고 그 벡터의 유일성에 의해 $a_{f_k} = r_k$이다.

**(2)의 ⇐.** 모든 $f_k$가 $p$에서 미분가능하다고 하고 $a_k = a_{f_k}$로 두자. $(k, j)$ 성분이 $a_k$의 $j$에서의 값인 $m \times n$ 행렬 $A$([[matrix|행렬]])의 $k$번째 행은 $a_k$이고, $T = T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 선형사상이며 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[T] = A$이다. $\varepsilon > 0$이라 하자. $k \in \{1, \dots, m\}$와 실수 $\delta$에 대한 문장 $P(k, \delta)$를 "$0 < \delta$이고, $\lVert h \rVert < \delta$이며 $p + h \in U$인 모든 $h$에서 $|f_k(p + h) - f_k(p) - \langle a_k, h \rangle| \le (\varepsilon/m)\lVert h \rVert$"라 하면, 전미분 (5)의 (ii)에 의해 모든 $k$에 대하여 $P(k, \delta)$가 참인 실수 $\delta$가 있다. [[finite-preimages-lemma|유한 열 보조정리]]의 (1)을 $A = \mathbb{R}$, $r = m$에 쓰면 모든 $k$에서 $P(k, \delta_k)$가 참인 열 $\delta_1, \dots, \delta_m$이 있다. [[finite-set|유한집합]]의 (F2)와 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $D = \{\delta_1, \dots, \delta_m\}$은 유한집합이고 $\delta_1 \in D$이므로 공집합이 아니다. [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)과 (5)에 의해 최솟값 $\delta = \min D$가 있고 $0 < \delta$이며, [[upper-bound-and-supremum|상계와 상한]]의 최솟값의 정의에 의해 모든 $k$에서 $\delta \le \delta_k$이다.

$\lVert h \rVert < \delta$이고 $p + h \in U$이면 모든 $k$에서 $\lVert h \rVert < \delta_k$이므로(순서 (1)의 (v)), 준비에 의해 $f(p + h) - f(p) - Th$의 모든 자리의 절댓값이 $(\varepsilon/m)\lVert h \rVert$ 이하이다. 거리 (3)의 (iii)을 $\mathbb{R}^m$에 쓰면 $\lVert f(p + h) - f(p) - Th \rVert \le m(\varepsilon/m)\lVert h \rVert = \varepsilon\lVert h \rVert$이다. 그래서 $f$는 $p$에서 미분가능하고 전미분 (1)에 의해 $Df(p) = T$이며, $[Df(p)]$의 $k$번째 행은 $a_k$이다. 끝 문장은 준비에서 나온다.

**(3).** $T = Df(p)$로 두자. [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (1)에 의해 $S \circ T \in L(\mathbb{R}^n, \mathbb{R}^\ell)$이다. $\varepsilon > 0$에 대하여 미분 조건을 $\varepsilon' = \varepsilon(\lVert S \rVert_{\mathrm{op}} + 1)^{-1}$에 써서 $\delta$를 잡는다. $\lVert h \rVert < \delta$, $p + h \in U$이면 [[linear-map|선형사상]]의 (T2)와 (T-합)에 의해 $S(f(p + h)) - S(f(p)) - S(Th) = S\bigl(f(p + h) - f(p) - Th\bigr)$이고, [[operator-norm|연산자 노름]]의 (2)와 (가)에 의해 그 노름은 $\lVert S \rVert_{\mathrm{op}}\varepsilon'\lVert h \rVert \le \varepsilon\lVert h \rVert$ 이하이다. 전미분 (1)에 의해 $D(S \circ f)(p) = S \circ T$이다.

**(4).** $A = Df(p)$, $a = a_\varphi$로 두고, $h$에서의 값이 $\langle a, h \rangle f(p) + \varphi(p)Ah$인 사상을 $L$이라 하자. [[operator-norm-examples|연산자 노름의 예]]의 (3)에 의해 $h$에서의 값이 $\langle a, h \rangle f(p)$인 사상은 선형사상이고, $\varphi(p)A$도 선형사상이므로 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 (2)에 의해 그 합 $L$은 $L(\mathbb{R}^n, \mathbb{R}^m)$의 원소이다.

$p + h \in U$인 $h$에 대하여 $u = \varphi(p + h) - \varphi(p)$, $\rho = u - \langle a, h \rangle$, $k = f(p + h) - f(p)$, $R = k - Ah$로 두면 벡터의 계산으로 $\varphi(p + h)f(p + h) - \varphi(p)f(p) = uf(p + h) + \varphi(p)k$이고, $u = \langle a, h \rangle + \rho$, $f(p + h) = f(p) + k$, $k = Ah + R$를 넣으면

$$
\begin{aligned}
&\varphi(p + h)f(p + h) - \varphi(p)f(p) - Lh \\
&\quad = \langle a, h \rangle k + \rho f(p + h) + \varphi(p)R
\end{aligned}
$$

이다. $c_0 = \lVert A \rVert_{\mathrm{op}} + 1$, $K = \lVert a \rVert c_0 + \lVert f(p) \rVert + c_0 + |\varphi(p)|$로 두면 $1 \le c_0 \le K$이다(노름 (1), [[operator-norm|연산자 노름]]의 (1), 절댓값 (2)). $\varepsilon > 0$이라 하고 $\varepsilon' = \varepsilon(2K)^{-1}$로 둔다. [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (1)을 $\varepsilon = 1$에 써서 $\delta_0$을, $\varphi$와 $f$의 미분 조건을 $\varepsilon'$에 써서 $\delta_1$, $\delta_2$를 잡고, $\delta = \min\{1, \varepsilon', \delta_0, \delta_1, \delta_2\}$로 둔다.

$\lVert h \rVert < \delta$이고 $p + h \in U$라 하자. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $|\langle a, h \rangle| \le \lVert a \rVert\lVert h \rVert$이고, $\lVert k \rVert \le c_0\lVert h \rVert$, $|\rho| \le \varepsilon'\lVert h \rVert$, $\lVert R \rVert \le \varepsilon'\lVert h \rVert$이다. 또 $\lVert h \rVert < 1$이므로 삼각부등식에 의해 $\lVert f(p + h) \rVert \le \lVert f(p) \rVert + c_0$이다. 노름 (3)과 삼각부등식, 순서 (4)의 (iii), (11)의 (i)에 의해 위 식의 노름은

$$
\begin{aligned}
&\lVert a \rVert c_0\lVert h \rVert\lVert h \rVert \\
&\quad + \varepsilon'\lVert h \rVert\bigl(\lVert f(p) \rVert + c_0 + |\varphi(p)|\bigr)
\end{aligned}
$$

이하이다. $\lVert h \rVert < \varepsilon'$이므로 첫 항은 $K\varepsilon'\lVert h \rVert = (\varepsilon/2)\lVert h \rVert$ 이하이고, 둘째 항도 $K\varepsilon'\lVert h \rVert = (\varepsilon/2)\lVert h \rVert$ 이하이다. 그래서 $L$이 $p$에서 $\varphi f$의 미분 조건을 만족하고, 전미분 (1)에 의해 $D(\varphi f)(p) = L$이다.

실숫값 함수의 곱: $f = \psi e_1$로 두면 $f$는 정의에 의해 $p$에서 미분가능하고 $\varphi f = (\varphi\psi)e_1$이다. 방금 보인 것과 [[inner-product-space|내적과 내적공간]]의 조건 (i), (ii)에 의해 모든 $h$에서

$$
\begin{aligned}
&D((\varphi\psi)e_1)(p)h \\
&\quad = \langle a_\varphi, h \rangle\psi(p)e_1 + \varphi(p)\langle a_\psi, h \rangle e_1 \\
&\quad = \langle \psi(p)a_\varphi + \varphi(p)a_\psi, h \rangle e_1
\end{aligned}
$$

이므로, $\varphi\psi$는 $p$에서 미분가능하고 전미분 (5)의 (i)의 유일성에 의해 $a_{\varphi\psi} = \psi(p)a_\varphi + \varphi(p)a_\psi$이다.

**(5).** [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 정의에 의해 $f \frown g$의 $i$번째 성분 함수는 $i \le m$이면 $f_i$이고 $m < i$이면 $g_{i - m}$이다. (2)를 세 사상에 쓰면, $f \frown g$가 $p$에서 미분가능한 것은 정확히 모든 $f_i$와 모든 $g_j$가 $p$에서 미분가능할 때이고, 이것은 정확히 $f$와 $g$가 모두 $p$에서 미분가능할 때이다. 그때 $h$를 고정하면 $D(f \frown g)(p)h$의 $i$에서의 값은 (2)에 의해 $i \le m$이면 $\langle a_{f_i}, h \rangle$, 곧 $Df(p)h$의 $i$에서의 값이고, $m < i$이면 $\langle a_{g_{i-m}}, h \rangle$, 곧 $Dg(p)h$의 $i - m$에서의 값이다. 이것은 $(Df(p)h) \frown (Dg(p)h)$의 $i$에서의 값과 같으므로, 모든 자리의 값이 같아 두 원소는 같다.

**(6).** (1)을 $\varphi e_1$과 $\psi e_1$에 쓰면 $(\varphi + \psi)e_1 = \varphi e_1 + \psi e_1$은 $p$에서 미분가능하고, 모든 $h$에서 그 전미분의 값은 $\langle a_\varphi, h \rangle e_1 + \langle a_\psi, h \rangle e_1 = \langle a_\varphi + a_\psi, h \rangle e_1$이다(내적의 조건 (i), (ii)). 전미분 (5)의 (i)의 유일성에 의해 $a_{\varphi + \psi} = a_\varphi + a_\psi$이다. $\alpha\varphi$도 $(\alpha\varphi)e_1 = \alpha(\varphi e_1)$에 (1)을 써서 같은 방법으로 $a_{\alpha\varphi} = \alpha a_\varphi$이다.
:::

## 예시와 반례

:::example[좌표의 곱과 합으로 만든 사상]
$j \in \{1, 2\}$에 대하여 $\pi_j(x) = x_j$인 $\pi_j : \mathbb{R}^2 \to \mathbb{R}$를 생각합니다. [[standard-inner-product|표준내적]]의 (2)에 의해 $\pi_j e_1$은 $x$를 $\langle e_j, x \rangle e_1$로 보내는 사상이고, [[total-derivative|전미분]]의 (5)의 (i)에 의해 선형사상이므로 같은 항목의 (3)에 의해 모든 점에서 미분가능하며 $a_{\pi_j} = e_j$입니다. 그래서 (4)의 실숫값 함수의 곱과 (6)에 의해, $p \in \mathbb{R}^2$에서

$$
\begin{aligned}
a_{\pi_1\pi_2} &= p_2e_1 + p_1e_2 = (p_2, p_1), \\
a_{\pi_1 + 2\pi_2} &= e_1 + 2e_2 = (1, 2), \\
a_{\pi_2\pi_2} &= 2p_2e_2 = (0, 2p_2)
\end{aligned}
$$

입니다. $f(x) = (x_1x_2, x_1 + 2x_2, x_2x_2)$인 $f : \mathbb{R}^2 \to \mathbb{R}^3$의 성분 함수는 차례로 $\pi_1\pi_2$, $\pi_1 + 2\pi_2$, $\pi_2\pi_2$이므로, (2)에 의해 $f$는 모든 점에서 미분가능하고 $[Df(p)]$의 행은 위의 세 벡터입니다. 예를 들어 $p = (1, 3)$이면 행은 $(3, 1)$, $(1, 2)$, $(0, 6)$이고 $Df(p)h = (3h_1 + h_2, h_1 + 2h_2, 6h_2)$입니다.
:::

:::counterexample[곱은 미분가능하지만 한 인수는 미분가능하지 않은 예]
$\varphi(x) = |x_1|$인 $\varphi : \mathbb{R}^2 \to \mathbb{R}$와 $f(x) = x_1e_1$인 $f : \mathbb{R}^2 \to \mathbb{R}^1$을 생각합니다. 곱 $\varphi f$는 $x$를 $|x_1|x_1e_1$로 보내고, $\lVert \varphi(h)f(h) - 0_{\mathbb{R}^1} - o\,h \rVert = |h_1||h_1| \le \lVert h \rVert\lVert h \rVert$이므로([[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (i)) $\delta = \varepsilon$으로 영사상 $o$가 원점에서 미분 조건을 만족합니다. 곧 $\varphi f$는 원점에서 미분가능하고 $D(\varphi f)(0_{\mathbb{R}^2}) = o$입니다.

그런데 $\varphi$는 원점에서 미분가능하지 않습니다. 미분가능하다면 [[total-derivative|전미분]]의 (5)의 (ii)의 $a$와 $\varepsilon = \tfrac{1}{2}$에 대한 $\delta$가 있고, $t = \delta/2$에서 $h = te_1$과 $h = -te_1$을 넣으면 $t|1 - a_1| \le \tfrac{1}{2}t$, $t|1 + a_1| \le \tfrac{1}{2}t$가 되어 $2 = (1 - a_1) + (1 + a_1) \le 1$이라는 모순이 나옵니다([[absolute-value|절댓값]]의 (6)). 그래서 (4)의 역, 곧 "곱이 미분가능하면 두 인수가 미분가능하다"는 이 예에서 성립하지 않습니다.
:::

## 확인 질문

:::check[$S : \mathbb{R}^2 \to \mathbb{R}^2$가 $x$를 $(x_2, x_1)$로 보내는 선형사상이고 $f : U \to \mathbb{R}^2$가 $p$에서 미분가능하면 $D(S \circ f)(p)h$는?]
(3)에 의해 $D(S \circ f)(p) = S \circ Df(p)$이므로, $Df(p)h = (w_1, w_2)$라 하면 $D(S \circ f)(p)h = (w_2, w_1)$입니다. 곧 $Df(p)h$의 두 성분을 바꾼 것입니다.
:::

:::check[$\varphi(x) = x_1 + x_2$, $\psi(x) = x_1 - x_2$인 $\varphi, \psi : \mathbb{R}^2 \to \mathbb{R}$에서 $a_{\varphi\psi}$를 $(1, 1)$에서 구하면?]
$\varphi e_1$, $\psi e_1$은 $x$를 각각 $\langle (1, 1), x \rangle e_1$, $\langle (1, -1), x \rangle e_1$로 보내는 선형사상이므로 [[total-derivative|전미분]]의 (3)과 (5)에 의해 $a_\varphi = (1, 1)$, $a_\psi = (1, -1)$입니다. $(1, 1)$에서 $\varphi = 2$, $\psi = 0$이므로 (4)에 의해 $a_{\varphi\psi} = 0 \cdot (1, 1) + 2(1, -1) = (2, -2)$입니다.
:::
