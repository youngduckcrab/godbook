---
title: 곡선의 미분과 평균값 부등식
title_en: Derivatives of Curves and the Mean Value Inequality
aliases: [곡선의 미분, 벡터값 함수의 미분, 곡선의 평균값 부등식, 벡터값 함수의 평균값 부등식, derivative of a curve, mean value inequality for curves]
kind: theorem
field: real-analysis
msc: ["26B05", "26A24"]
level: undergrad
summary: 구간에서 ℝⁿ 으로 가는 곡선의 미분을 성분마다의 미분으로 정의하고, 그것이 차분몫을 채운 함수의 연속, 그리고 ‖γ(s) − γ(t) − (s − t)γ′(t)‖ ≤ ε|s − t| 꼴과 같다는 것을 보인다. 합·실숫값 함수배·선형사상과의 합성·내적의 미분 규칙을 증명하고, 닫힌구간에서 연속이고 안에서 미분가능한 곡선은 ‖γ(b) − γ(a)‖ ≤ (b − a)‖γ′(t₀)‖ 인 점 t₀ 을 갖는다는 평균값 부등식을 증명한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, real-valued-function, interval, cluster-point, limit-of-a-function, continuous-function, derivative, derivative-rules, continuously-differentiable, mean-value-theorem, real-function-space, vector-space-basic-properties, linear-map, inner-product-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, triangle-inequality-for-norm, metric-space-examples, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, continuity-agrees-with-analysis, euclidean-metric-on-rn, continuity-of-maps-into-rn, operator-norm, operator-norm-properties]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.3소절 Gradients, curves, and directional derivatives, 곡선과 접벡터의 문단 (pp.40–41); 8.3.5소절 연습문제 8.3.12 (p.45); 8.4절 8.4.1소절 Bounding the derivative, Lemma 8.4.1 (p.46); 8.4.3소절 연습문제 8.4.4, 8.4.9 (p.50); 9.2절 9.2.1소절 Piecewise smooth paths 의 첫 문단 (p.71)"
    checked: original
    note: "출처(pp.40–41)는 열린구간 (a, b) 에서 ℝⁿ 으로의 미분가능한 함수를 곡선이라 부르고, L(ℝ¹) 과 ℝ, L(ℝ¹, ℝⁿ) 과 ℝⁿ 을 같은 것으로 보아 γ′(t) 를 연산자이면서 성분의 도함수로 된 벡터 (γ₁′(t), …, γₙ′(t)) 로 다룬다. 이 사이트는 그 동일시를 하지 않고, 끝점이 있는 구간에서도 쓸 수 있게 곡선의 미분을 처음부터 성분마다의 미분계수로 정의하며, 출처의 극한 꼴의 정의와 맞는 진술은 (1)의 (다)로 둔다. (5)의 '연속미분가능은 성분마다 연속미분가능과 같다'는 출처 9.2.1소절(p.71)이 'Equivalently, γ_j is a continuously differentiable function on [a, b] for every j' 라고 적는 것과 같은 내용이고, 그 한 방향은 출처 연습문제 8.4.9(p.50: n = 1 이고 'the partials exist and are continuous' 이면 벡터값 함수가 연속미분가능함을 보여라)와 같은 내용이다. (6)은 출처 Lemma 8.4.1(p.46)이고 증명도 같은 길(t 에서의 값이 (φ(b) − φ(a)) · φ(t) 인 실함수에 평균값 정리, 그 뒤 코시–슈바르츠)이다. 출처는 미분계수를 벡터로 볼 때의 노름과 연산자 노름이 같다는 연습문제 8.2.6 을 쓰지만, 이 항목은 γ′(t) 를 처음부터 벡터로 정의하므로 그 단계가 필요 없다. 출처의 증명은 마지막 부등식 ‖φ(b) − φ(a)‖² ≤ (b − a)‖φ(b) − φ(a)‖‖φ′(t₀)‖ 에서 끝나고 양변을 ‖φ(b) − φ(a)‖ 로 나누는 단계와 φ(b) = φ(a) 인 경우를 적지 않는다(그림 p.46 으로 확인). 이 항목은 그 경우를 따로 다룬다. (3)의 내적의 미분 규칙은 출처 연습문제 8.3.12(p.45: 모든 t 에서 ‖f(t)‖ = 1 이면 f′(t) · f(t) = 0)가 쓰는 사실이다. 반례 '양 끝의 값이 같은데 도함수가 0 이 되지 않는 곡선'은 출처 연습문제 8.4.4(p.50: (sin t, cos t) 로 롤 정리가 벡터값 함수에서 성립하지 않음을 보여라)와 같은 발상이고, 이 항목은 삼각함수 대신 다항식 꼴의 성분을 쓴다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(평균값 부등식의 φ(b) = φ(a) 경우를 출처 원문과 대조, 뒤 단원이 쓸 진술 경로 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
[[interval|구간]]과 [[real-valued-function|실함수]]는 해석학 입문의 것이고, 미분가능, 미분계수, "$A$에서 미분가능", 미분가능한 함수와 도함수는 [[derivative|미분계수와 도함수]]의 것이고, 실함수의 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이다. $n$은 자연수이고, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 주며, 구간 $I$에는 $\mathbb{R}$의 보통 거리의 부분공간 거리([[metric-space-examples]]의 (1), (3))를 준다. 연속과 "$t$에서 연속"은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 성분 함수 $\gamma_k$와 함수의 합 $\gamma + \eta$, 실숫값 함수배 $u\gamma$, 내적 $\langle \gamma, \eta \rangle$은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 머리말에서 $X = I$로 둔 것이다. 연산자 노름은 [[operator-norm|선형사상의 연산자 노름]]의 것이다.

**곡선과 그 미분.** $I$가 구간일 때 함수 $\gamma : I \to \mathbb{R}^n$을 $I$ 위의 **곡선**(curve)이라 한다. $t \in I$에서 $\gamma$가 **미분가능하다**는 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 실함수 $\gamma_k : I \to \mathbb{R}$가 $t$에서 미분가능할 때이다. 이때 $k$에서의 값이 $\gamma_k'(t)$인 $\mathbb{R}^n$의 원소를 $\gamma'(t)$로 쓰고 $\gamma$의 $t$에서의 **미분계수**라 한다. $t$가 $I$의 끝점이어도 된다. $A \subseteq I$일 때 $\gamma$가 **$A$에서 미분가능하다**는 것은 정확히 $A$의 모든 원소에서 미분가능할 때이고, $I$에서 미분가능할 때 $s$에서의 값이 $\gamma'(s)$인 함수 $\gamma' : I \to \mathbb{R}^n$을 $\gamma$의 **도함수**라 한다. $\gamma$가 **연속미분가능하다**는 것은 정확히 모든 $\gamma_k$가 연속미분가능할 때이다. 실함수의 미분계수와 같은 글자 $\gamma'(t)$를 쓰지만, 값이 $\mathbb{R}^n$에 있는 곡선에서는 이 뜻이다.

**채운 차분몫.** $\gamma : I \to \mathbb{R}^n$, $t \in I$, $v \in \mathbb{R}^n$에 대하여, $s \ne t$이면 $s$에서의 값이 $(s - t)^{-1}(\gamma(s) - \gamma(t))$이고 $t$에서의 값이 $v$인 함수 $I \to \mathbb{R}^n$을 **$\gamma$의 $t$에서의 차분몫을 $v$로 채운 함수**라 한다. 실함수 $u : I \to \mathbb{R}$와 실수 $L$에 대해서도 같은 식으로 $u$의 $t$에서의 차분몫을 $L$로 채운 함수 $I \to \mathbb{R}$를 정한다.

다음이 성립한다. 아래에서 $I$는 구간, $t \in I$이다.

1. (미분가능의 세 꼴) $\gamma : I \to \mathbb{R}^n$이고 $v \in \mathbb{R}^n$이라 하자. 다음 셋은 서로 같다.
   - (가) $\gamma$는 $t$에서 미분가능하고 $\gamma'(t) = v$이다.
   - (나) $\gamma$의 $t$에서의 차분몫을 $v$로 채운 함수는 $t$에서 연속이다.
   - (다) 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $s \in I$이고 $|s - t| < \delta$인 모든 $s$에서
     $$
     \begin{aligned}
     &\lVert \gamma(s) - \gamma(t) - (s - t)v \rVert \\
     &\quad \le \varepsilon |s - t|
     \end{aligned}
     $$
     이다.

   실함수 $u : I \to \mathbb{R}$와 실수 $L$에 대해서도, $u$가 $t$에서 미분가능하고 $u'(t) = L$인 것은 정확히 $u$의 $t$에서의 차분몫을 $L$로 채운 함수가 $t$에서 연속일 때이다.
2. (근방의 어림과 연속) $\gamma$가 $t$에서 미분가능하면 양수 $\delta$가 있어 $s \in I$이고 $|s - t| < \delta$인 모든 $s$에서 $\lVert \gamma(s) - \gamma(t) \rVert \le (\lVert \gamma'(t) \rVert + 1)|s - t|$이고, $\gamma$는 $t$에서 연속이다. 따라서 미분가능한 곡선은 연속이다.
3. (계산 규칙) $\gamma, \eta : I \to \mathbb{R}^n$과 $u : I \to \mathbb{R}$가 $t$에서 미분가능하고, $\alpha$가 실수, $m$이 자연수, $T \in L(\mathbb{R}^n, \mathbb{R}^m)$이라 하자. 그러면 $\gamma + \eta$, $\alpha\gamma$, $u\gamma$, $T \circ \gamma : I \to \mathbb{R}^m$, 실함수 $\langle \gamma, \eta \rangle$은 모두 $t$에서 미분가능하고
   $$
   \begin{aligned}
   (\gamma + \eta)'(t) &= \gamma'(t) + \eta'(t), \\
   (\alpha\gamma)'(t) &= \alpha\gamma'(t), \\
   (u\gamma)'(t) &= u'(t)\gamma(t) \\
   &\quad + u(t)\gamma'(t), \\
   (T \circ \gamma)'(t) &= T\gamma'(t), \\
   \langle \gamma, \eta \rangle'(t) &= \langle \gamma'(t), \eta(t) \rangle \\
   &\quad + \langle \gamma(t), \eta'(t) \rangle
   \end{aligned}
   $$
   이다.
4. (직선과 상수) $a, v \in \mathbb{R}^n$이고 $\gamma : I \to \mathbb{R}^n$이 $s$에서의 값이 $a + sv$인 곡선이면, $\gamma$는 연속미분가능하고 모든 $s \in I$에서 $\gamma'(s) = v$이다. 특히 상수 곡선의 도함수는 모든 점에서 $0_{\mathbb{R}^n}$이다.
5. (연속미분가능) $\gamma : I \to \mathbb{R}^n$이 연속미분가능한 것은 정확히 $\gamma$가 $I$에서 미분가능하고 도함수 $\gamma' : I \to \mathbb{R}^n$이 연속일 때이다.
6. (평균값 부등식) $a < b$인 실수 $a$, $b$와 곡선 $\gamma : [a, b] \to \mathbb{R}^n$에 대하여, $\gamma$가 연속이고 열린구간 $(a, b)$에서 미분가능하면
   $$
   \lVert \gamma(b) - \gamma(a) \rVert \le (b - a)\lVert \gamma'(t_0) \rVert
   $$
   인 $t_0 \in (a, b)$가 있다. 특히 실수 $M$이 모든 $t \in (a, b)$에서 $\lVert \gamma'(t) \rVert \le M$을 만족하면 $\lVert \gamma(b) - \gamma(a) \rVert \le M(b - a)$이다.
:::

:::english
Intervals and real functions are as in introductory analysis, and differentiability, derivatives at a point, "differentiable on $A$", differentiable functions and derivative functions are as in the entry on derivatives, and continuous differentiability of real functions is as in the entry on continuously differentiable functions. Let $n$ be a natural number; give $\mathbb{R}^n$ the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric, and give an interval $I$ the subspace metric of the usual metric of $\mathbb{R}$. Continuity and continuity at $t$ are as in the entry on continuous maps between topological spaces, and the component functions $\gamma_k$, sums $\gamma + \eta$, real multiples $u\gamma$ and inner products $\langle \gamma, \eta \rangle$ are as in the preamble of the entry on continuity of $\mathbb{R}^m$-valued functions with $X = I$. The operator norm is as in the entry on the operator norm of a linear map.

**Curves and their derivatives.** For an interval $I$, a function $\gamma : I \to \mathbb{R}^n$ is called a **curve** on $I$. $\gamma$ is **differentiable** at $t \in I$ exactly when every real function $\gamma_k : I \to \mathbb{R}$, $k \in \{1, \dots, n\}$, is differentiable at $t$. Then the element of $\mathbb{R}^n$ whose value at $k$ is $\gamma_k'(t)$ is written $\gamma'(t)$ and called the **derivative** of $\gamma$ at $t$. $t$ may be an endpoint of $I$. For $A \subseteq I$, $\gamma$ is **differentiable on $A$** exactly when it is differentiable at every element of $A$, and when it is differentiable on $I$ the function $\gamma' : I \to \mathbb{R}^n$ whose value at $s$ is $\gamma'(s)$ is called the **derivative** of $\gamma$. $\gamma$ is **continuously differentiable** exactly when every $\gamma_k$ is continuously differentiable. The symbol $\gamma'(t)$ is the same as for real functions, but for a curve with values in $\mathbb{R}^n$ it has this meaning.

**Filled difference quotients.** For $\gamma : I \to \mathbb{R}^n$, $t \in I$ and $v \in \mathbb{R}^n$, the function $I \to \mathbb{R}^n$ whose value at $s \ne t$ is $(s - t)^{-1}(\gamma(s) - \gamma(t))$ and whose value at $t$ is $v$ is called **the difference quotient of $\gamma$ at $t$ filled with $v$**. For a real function $u : I \to \mathbb{R}$ and a real number $L$, the difference quotient of $u$ at $t$ filled with $L$, a function $I \to \mathbb{R}$, is defined in the same way.

The following hold. Below, $I$ is an interval and $t \in I$.

1. (Three forms of differentiability) Let $\gamma : I \to \mathbb{R}^n$ and $v \in \mathbb{R}^n$. The following three are equivalent.
   - (a) $\gamma$ is differentiable at $t$ and $\gamma'(t) = v$.
   - (b) The difference quotient of $\gamma$ at $t$ filled with $v$ is continuous at $t$.
   - (c) For every positive $\varepsilon$ there is a positive $\delta$ such that for every $s \in I$ with $|s - t| < \delta$,
     $$
     \begin{aligned}
     &\lVert \gamma(s) - \gamma(t) - (s - t)v \rVert \\
     &\quad \le \varepsilon |s - t|.
     \end{aligned}
     $$

   Also, for a real function $u : I \to \mathbb{R}$ and a real number $L$, $u$ is differentiable at $t$ with $u'(t) = L$ exactly when the difference quotient of $u$ at $t$ filled with $L$ is continuous at $t$.
2. (Local bound and continuity) If $\gamma$ is differentiable at $t$, then there is a positive $\delta$ with $\lVert \gamma(s) - \gamma(t) \rVert \le (\lVert \gamma'(t) \rVert + 1)|s - t|$ for every $s \in I$ with $|s - t| < \delta$, and $\gamma$ is continuous at $t$. Hence differentiable curves are continuous.
3. (Rules) Suppose $\gamma, \eta : I \to \mathbb{R}^n$ and $u : I \to \mathbb{R}$ are differentiable at $t$, $\alpha$ is a real number, $m$ is a natural number and $T \in L(\mathbb{R}^n, \mathbb{R}^m)$. Then $\gamma + \eta$, $\alpha\gamma$, $u\gamma$, $T \circ \gamma : I \to \mathbb{R}^m$ and the real function $\langle \gamma, \eta \rangle$ are all differentiable at $t$, and
   $$
   \begin{aligned}
   (\gamma + \eta)'(t) &= \gamma'(t) + \eta'(t), \\
   (\alpha\gamma)'(t) &= \alpha\gamma'(t), \\
   (u\gamma)'(t) &= u'(t)\gamma(t) \\
   &\quad + u(t)\gamma'(t), \\
   (T \circ \gamma)'(t) &= T\gamma'(t), \\
   \langle \gamma, \eta \rangle'(t) &= \langle \gamma'(t), \eta(t) \rangle \\
   &\quad + \langle \gamma(t), \eta'(t) \rangle.
   \end{aligned}
   $$
4. (Lines and constants) If $a, v \in \mathbb{R}^n$ and $\gamma : I \to \mathbb{R}^n$ is the curve whose value at $s$ is $a + sv$, then $\gamma$ is continuously differentiable and $\gamma'(s) = v$ for every $s \in I$. In particular, the derivative of a constant curve is $0_{\mathbb{R}^n}$ at every point.
5. (Continuous differentiability) $\gamma : I \to \mathbb{R}^n$ is continuously differentiable exactly when $\gamma$ is differentiable on $I$ and its derivative $\gamma' : I \to \mathbb{R}^n$ is continuous.
6. (Mean value inequality) For real numbers $a < b$ and a curve $\gamma : [a, b] \to \mathbb{R}^n$, if $\gamma$ is continuous and differentiable on the open interval $(a, b)$, then there is $t_0 \in (a, b)$ with
   $$
   \lVert \gamma(b) - \gamma(a) \rVert \le (b - a)\lVert \gamma'(t_0) \rVert.
   $$
   In particular, if a real number $M$ satisfies $\lVert \gamma'(t) \rVert \le M$ for every $t \in (a, b)$, then $\lVert \gamma(b) - \gamma(a) \rVert \le M(b - a)$.
:::

## 직관

곡선은 시각 $t$마다 점 $\gamma(t)$의 위치를 주는 운동으로 볼 수 있습니다. 위치의 좌표 하나하나는 시각의 실함수이므로, 좌표마다 속도를 구해 늘어놓은 것이 곡선의 미분계수 $\gamma'(t)$, 곧 속도 벡터입니다. (1)의 (다)는 같은 것을 좌표 없이 말합니다. 짧은 시간 $s - t$ 동안 실제로 움직인 변위 $\gamma(s) - \gamma(t)$와 "속도 $v$로 곧게 간 변위" $(s - t)v$의 차이가 걸린 시간에 비해 얼마든지 작다는 것입니다.

평균값 부등식 (6)은 "속력이 늘 $M$ 이하이면 걸린 시간 동안 간 거리도 $M$ 곱하기 시간 이하"라는 것입니다. 실함수의 평균값 정리는 등식 $f(b) - f(a) = f'(c)(b - a)$를 주지만, 곡선에서는 등식이 성립하지 않을 수 있습니다. 아래 반례에서는 출발점으로 돌아오는 곡선의 속도가 한 번도 $0$이 되지 않습니다. 그래서 곡선에 대해서는 길이의 부등식만 남습니다. 증명은 변위 $\gamma(b) - \gamma(a)$ 방향의 성분 하나만 보는 실함수에 평균값 정리를 쓰는 것이고, 이 방향을 고르면 그 성분의 변화가 정확히 변위의 길이의 제곱이 됩니다.

## 증명

:::idea
(1)은 성분마다 해석학 입문의 미분계수의 정의를 "채운 차분몫의 연속"으로 바꾸고, 1단원의 성분 판정으로 성분을 모으는 것이다. (6)은 $w = \gamma(b) - \gamma(a)$에 대하여 $t$에서의 값이 $\langle w, \gamma(t) \rangle$인 실함수에 평균값 정리를 쓰고 코시–슈바르츠 부등식으로 마무리한다.
:::

:::hint
$s \ne t$이면 $\gamma(s) - \gamma(t) - (s - t)v = (s - t)\bigl(D(s) - v\bigr)$입니다. 여기서 $D$는 차분몫을 $v$로 채운 함수입니다.
:::

:::hint
$\langle w, \gamma(b) \rangle - \langle w, \gamma(a) \rangle = \langle w, w \rangle = \lVert w \rVert^2$입니다. $w = 0_{\mathbb{R}^n}$인 경우를 따로 봅니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "절댓값 (n)"은 [[absolute-value|절댓값]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "성분 판정 (n)"은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 번호, "일치 (n)"은 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 번호이다. 실수의 계산 (K…)은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 벡터의 계산은 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B…)로 한다. $\mathbb{R}^n$의 덧셈과 스칼라배는 성분마다 한다([[real-function-space|실숫값 함수의 공간]]). $I$의 거리는 $|s - s'|$이다.

**(1)의 끝 문장(실함수).** $D_u$를 $u$의 $t$에서의 차분몫을 $L$로 채운 함수라 하자. [[derivative|미분계수와 도함수]]의 정의에 의해 $u$가 $t$에서 미분가능하고 $u'(t) = L$인 것은 정확히 차분몫 $q_t : I - \{t\} \to \mathbb{R}$가 $t$에서 $L$로 수렴할 때이고, 같은 항목의 머리말에 의해 $t$는 $I - \{t\}$의 집적점이므로 [[cluster-point|집적점]]의 정의에 의해 $I$의 집적점이기도 하다. $D_u$를 $I - \{t\}$로 제한한 것은 $q_t$이므로, [[limit-of-a-function|함수의 극한]]의 (6)에 의해 $q_t$가 $t$에서 $L$로 수렴하는 것은 정확히 $D_u$가 $t$에서 $L$로 수렴할 때이다. $D_u(t) = L$이므로 [[continuous-function|연속함수]]의 (3)에 의해 이것은 정확히 $D_u$가 해석학 입문의 뜻으로 $t$에서 연속일 때이고, 일치 (3)에 의해 정확히 거리공간의 뜻으로 $t$에서 연속일 때이다.

**(1)의 (가)와 (나).** $D$를 $\gamma$의 $t$에서의 차분몫을 $v$로 채운 함수라 하자. $s \ne t$이면 $D(s)$의 $k$에서의 값은 $(s - t)^{-1}(\gamma_k(s) - \gamma_k(t))$이고 $D(t)$의 $k$에서의 값은 $v_k$이므로, $D$의 $k$번째 성분 함수는 $\gamma_k$의 $t$에서의 차분몫을 $v_k$로 채운 함수이다. 성분 판정 (1)에 의해 $D$가 $t$에서 연속인 것은 정확히 이 $n$개의 함수가 모두 $t$에서 연속일 때이고, 방금 보인 끝 문장에 의해 그것은 정확히 모든 $k$에서 $\gamma_k$가 $t$에서 미분가능하고 $\gamma_k'(t) = v_k$일 때이다. $\mathbb{R}^n$의 두 원소는 모든 자리의 값이 같을 때 같으므로, 이것은 정확히 (가)이다.

**(1)의 (나)에서 (다).** $\varepsilon > 0$이라 하자. $D$가 $t$에서 연속이므로 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에 의해 양수 $\delta$가 있어 $s \in I$이고 $|s - t| < \delta$이면 $\lVert D(s) - v \rVert < \varepsilon$이다. $s = t$이면 (다)의 왼쪽은 $\lVert 0_{\mathbb{R}^n} \rVert = 0$이고 오른쪽도 $0$이다. $s \ne t$이면 벡터의 계산으로 $\gamma(s) - \gamma(t) = (s - t)D(s)$이고, 따라서 $\gamma(s) - \gamma(t) - (s - t)v = (s - t)(D(s) - v)$이다((B11)). 노름 (3)에 의해 그 노름은 $|s - t|\lVert D(s) - v \rVert \le \varepsilon|s - t|$이다(순서 (4)의 (iii)).

**(1)의 (다)에서 (나).** $\varepsilon > 0$이라 하고, (다)를 $\varepsilon/2$에 써서 $\delta$를 얻자. $s \in I$, $|s - t| < \delta$라 하자. $s = t$이면 $\lVert D(t) - v \rVert = 0 < \varepsilon$이다. $s \ne t$이면 앞 문단의 식과 노름 (3)에 의해 $|s - t|\lVert D(s) - v \rVert \le (\varepsilon/2)|s - t|$이고, $0 < |s - t|$(절댓값 (2))이므로 순서 (6)의 (iv)에 의해 $\lVert D(s) - v \rVert \le \varepsilon/2 < \varepsilon$이다(순서 (8)). 거리공간의 연속의 (1)의 (c)에 의해 $D$는 $t$에서 연속이다.

**(2).** (1)의 (다)를 $v = \gamma'(t)$, $\varepsilon = 1$에 써서 $\delta$를 얻자. $|s - t| < \delta$이면 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)과 노름 (3)에 의해
$$
\begin{aligned}
&\lVert \gamma(s) - \gamma(t) \rVert \\
&\quad \le \lVert \gamma(s) - \gamma(t) - (s - t)v \rVert \\
&\qquad + |s - t|\lVert v \rVert \\
&\quad \le (1 + \lVert v \rVert)|s - t|
\end{aligned}
$$
이다((K1), (K3)). $s$에서의 값이 $(\lVert v \rVert + 1)|s - t|$인 실함수 $\theta : I \to \mathbb{R}$는 [[continuity-in-metric-spaces|거리공간의 연속]]의 (3)(한 점까지의 거리)과 성분 판정 (2)(상수배)에 의해 $t$에서 연속이고 $\theta(t) = 0$이다. [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (5)의 (i)에 의해 $\gamma$는 $t$에서 연속이다.

**(3).** 합, 스칼라배, 실숫값 함수배: $(\gamma + \eta)_k = \gamma_k + \eta_k$, $(\alpha\gamma)_k = \alpha\gamma_k$, $(u\gamma)_k = u\gamma_k$이므로 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (2), (1), (4)에 의해 성분마다 $t$에서 미분가능하고 미분계수는 각각 $\gamma_k'(t) + \eta_k'(t)$, $\alpha\gamma_k'(t)$, $u'(t)\gamma_k(t) + u(t)\gamma_k'(t)$이다. 이것은 차례로 $\gamma'(t) + \eta'(t)$, $\alpha\gamma'(t)$, $u'(t)\gamma(t) + u(t)\gamma'(t)$의 $k$에서의 값이다.

선형사상과의 합성: $D$를 $\gamma$의 $t$에서의 차분몫을 $\gamma'(t)$로 채운 함수라 하면 (1)에 의해 $D$는 $t$에서 연속이다. $s \ne t$이면 [[linear-map|선형사상]]의 (T2)와 (T-배)에 의해 $(s - t)^{-1}(T\gamma(s) - T\gamma(t)) = T((s - t)^{-1}(\gamma(s) - \gamma(t))) = T(D(s))$이고, $s = t$에서 $T(D(t)) = T\gamma'(t)$이다. 따라서 $T \circ \gamma$의 $t$에서의 차분몫을 $T\gamma'(t)$로 채운 함수는 $T \circ D$이다. [[operator-norm|연산자 노름]]의 (2)에 의해 $T$는 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (2)에 의해 $T \circ D$는 $t$에서 연속이고, (1)에 의해 $(T \circ \gamma)'(t) = T\gamma'(t)$이다.

내적: $D_\gamma$, $D_\eta$를 각각 $\gamma$, $\eta$의 차분몫을 $\gamma'(t)$, $\eta'(t)$로 채운 함수라 하자. $s \ne t$이면 [[inner-product-space|내적과 내적공간]]의 조건 (ii)와 (1), (2)에 의해
$$
\begin{aligned}
&\langle \gamma(s), \eta(s) \rangle - \langle \gamma(t), \eta(t) \rangle \\
&\quad = \langle \gamma(s) - \gamma(t), \eta(s) \rangle \\
&\qquad + \langle \gamma(t), \eta(s) - \eta(t) \rangle
\end{aligned}
$$
이고, 양변에 $(s - t)^{-1}$을 곱하면 같은 성질로 오른쪽은 $\langle D_\gamma(s), \eta(s) \rangle + \langle \gamma(t), D_\eta(s) \rangle$이다. $s = t$에서 이 식의 값은 $\langle \gamma'(t), \eta(t) \rangle + \langle \gamma(t), \eta'(t) \rangle$이다. 그래서 $s$에서의 값이 $\langle D_\gamma(s), \eta(s) \rangle + \langle \gamma(t), D_\eta(s) \rangle$인 실함수가 바로 $\langle \gamma, \eta \rangle$의 차분몫을 그 수로 채운 함수이다. (1)에 의해 $D_\gamma$, $D_\eta$는 $t$에서 연속이고 (2)에 의해 $\eta$도 $t$에서 연속이며 상수함수는 연속이므로, 성분 판정 (3)과 (2)에 의해 이 실함수는 $t$에서 연속이다. (1)의 끝 문장에 의해 결론이 나온다.

**(4).** $\gamma_k(s) = a_k + v_ks$이므로 [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 $\gamma_k$는 연속미분가능하고 도함수는 값이 $v_k$인 상수함수이다((K1)). 따라서 $\gamma$는 연속미분가능하고 모든 $s$에서 $\gamma'(s) = v$이다. 상수 곡선은 $v = 0_{\mathbb{R}^n}$인 경우이다.

**(5).** 정의에 의해 $\gamma$가 연속미분가능한 것은 정확히 모든 $\gamma_k$가 미분가능한 함수이고 $\gamma_k'$이 연속함수일 때이다. 모든 $\gamma_k$가 미분가능한 함수인 것은 정의에 의해 정확히 $\gamma$가 $I$에서 미분가능할 때이고, 그때 $\gamma'$의 $k$번째 성분 함수는 $\gamma_k'$이다. 일치 (3)에 의해 $\gamma_k'$의 두 뜻의 연속은 같고, 성분 판정 (1)에 의해 모든 $\gamma_k'$이 연속인 것은 정확히 $\gamma'$이 연속일 때이다.

**(6).** $w = \gamma(b) - \gamma(a)$로 두고, $t$에서의 값이 $\langle w, \gamma(t) \rangle$인 실함수 $\varphi : [a, b] \to \mathbb{R}$를 생각하자. 값이 $w$인 상수 곡선을 $c_w$라 하면 $\varphi = \langle c_w, \gamma \rangle$이다. 상수함수와 $\gamma$가 연속이므로 성분 판정 (3)에 의해 $\varphi$는 연속이고, 일치 (3)에 의해 해석학 입문의 뜻의 연속함수이다. $t \in (a, b)$이면 (4)에 의해 $c_w'(t) = 0_{\mathbb{R}^n}$이므로 (3)에 의해 $\varphi$는 $t$에서 미분가능하고 $\varphi'(t) = \langle 0_{\mathbb{R}^n}, \gamma(t) \rangle + \langle w, \gamma'(t) \rangle = \langle w, \gamma'(t) \rangle$이다([[inner-product-space|내적과 내적공간]]의 (2)). [[mean-value-theorem|평균값 정리]]에 의해 $\varphi(b) - \varphi(a) = \varphi'(t_0)(b - a)$인 $t_0 \in (a, b)$가 있다. 내적과 내적공간의 (2)와 노름 (2)에 의해 $\varphi(b) - \varphi(a) = \langle w, \gamma(b) - \gamma(a) \rangle = \langle w, w \rangle = \lVert w \rVert \lVert w \rVert$이므로, 절댓값 (6)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2), 그리고 $0 < b - a$와 순서 (4)의 (iii)에 의해
$$
\begin{aligned}
\lVert w \rVert \lVert w \rVert &= (b - a)\langle w, \gamma'(t_0) \rangle \\
&\le (b - a)\lVert w \rVert \lVert \gamma'(t_0) \rVert
\end{aligned}
$$
이다((K1)). $w = 0_{\mathbb{R}^n}$이면 노름 (1)에 의해 결론의 왼쪽은 $0$이고 오른쪽은 노름 (1)과 순서 (4)의 (iv)에 의해 $0$ 이상이므로 결론이 성립한다. $w \ne 0_{\mathbb{R}^n}$이면 노름 (1)에 의해 $0 < \lVert w \rVert$이고, 순서 (6)의 (iv)에 의해 위 부등식에서 $\lVert w \rVert \le (b - a)\lVert \gamma'(t_0) \rVert$이다. 끝 문장은 $\lVert \gamma'(t_0) \rVert \le M$과 $0 < b - a$에서 순서 (4)의 (iii)과 (K1)으로 나온다.
:::

## 예시와 반례

:::example[성분이 다항식 꼴인 ℝ³ 의 곡선]
$\gamma : \mathbb{R} \to \mathbb{R}^3$을 $\gamma(s) = (s, ss, 1 - s)$로 두면 성분마다 미분가능하고([[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4), [[derivative|미분계수와 도함수]]의 (1)) $\gamma'(t) = (1, 2t, -1)$입니다. (1)의 (다)를 직접 보면, $\gamma(s) - \gamma(t) - (s - t)\gamma'(t)$의 둘째 성분은 $ss - tt - 2t(s - t) = (s - t)(s - t)$이고 나머지 두 성분은 $0$이므로 그 노름은 $|s - t||s - t|$입니다. 그래서 $\delta = \varepsilon$으로 잡으면 $|s - t| < \delta$에서 이 노름이 $\varepsilon|s - t|$ 이하입니다.

$[0, 1]$에서 평균값 부등식을 보면 $\lVert \gamma(1) - \gamma(0) \rVert = \lVert (1, 1, -1) \rVert = \sqrt{3}$이고, $0 < t < 1$에서 $2 + 4tt < 6$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\lVert \gamma'(t) \rVert = \sqrt{2 + 4tt} < \sqrt{6}$이고, (6)의 끝 문장은 $\sqrt{3} \le \sqrt{6}$을 줍니다. 이 곡선에서는 그 어림이 등호가 아닙니다.
:::

:::counterexample[양 끝의 값이 같은데 도함수가 0 이 되지 않는 곡선]
$\gamma : [0, 1] \to \mathbb{R}^2$를 $\gamma(t) = (tt - t, ttt - t)$로 두면 $\gamma(0) = \gamma(1) = (0, 0)$이고 $\gamma'(t) = (2t - 1, 3tt - 1)$입니다. 첫째 성분이 $0$인 것은 $t = \tfrac{1}{2}$일 때뿐이고 그때 둘째 성분은 $\tfrac{3}{4} - 1 = -\tfrac{1}{4}$이므로, $\gamma'(t)$는 어느 $t$에서도 $0_{\mathbb{R}^2}$이 아닙니다. 그래서 이 곡선에서는 롤 정리의 결론 "$\gamma'(t_0) = 0$인 $t_0 \in (0, 1)$이 있다"가 성립하지 않고, 실함수의 평균값 정리의 등식 $\gamma(1) - \gamma(0) = \gamma'(t_0)(1 - 0)$도 성립하지 않습니다. (6)의 부등식 $0 \le \lVert \gamma'(t_0) \rVert$은 물론 성립합니다.
:::

## 확인 질문

:::check[$\mathbb{R}$ 위의 곡선 $\gamma(t) = (t, |t|)$는 $0$에서 미분가능한가?]
아닙니다. 둘째 성분, 곧 $t$에서의 값이 $|t|$인 실함수는 [[derivative|미분계수와 도함수]]의 (3)에 의해 $0$에서 미분가능하지 않으므로, 정의에 의해 $\gamma$는 $0$에서 미분가능하지 않습니다. 첫째 성분이 미분가능해도 성분 하나가 미분가능하지 않으면 곡선은 미분가능하지 않습니다.
:::

:::check[곡선 $\gamma : [0, 3] \to \mathbb{R}^2$가 연속이고 $(0, 3)$에서 미분가능하며 모든 $t \in (0, 3)$에서 $\lVert \gamma'(t) \rVert \le 2$이면 $\lVert \gamma(3) - \gamma(0) \rVert$에 대해 무엇을 말할 수 있는가?]
(6)의 끝 문장에 의해 $\lVert \gamma(3) - \gamma(0) \rVert \le 2 \cdot 3 = 6$입니다.
:::
