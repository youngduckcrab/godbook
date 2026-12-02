---
title: 볼록집합 위의 평균값 부등식
title_en: Mean Value Inequality on Convex Sets
aliases: [다변수 평균값 부등식, 전미분의 평균값 부등식, 선분 위의 평균값 등식, 다변수 평균값 정리, mean value inequality, mean value inequality in several variables, mean value theorem in several variables]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: "ℝⁿ 의 볼록 열린집합 U 위에서 미분가능한 사상 f 의 전미분의 연산자 노름이 모든 점에서 M 이하이면 U 의 모든 두 점에서 ‖f(p) − f(q)‖ ≤ M‖p − q‖ 이다. 두 점을 잇는 선분이 U 안에 있기만 하면 그 두 점에서 같은 어림이 성립하고, 실숫값 함수에서는 선분 위의 한 점에서 등식이 성립한다. 볼록 부분집합 위에서 전미분과 선형사상 T 의 차가 M 이하이면 f(q) − f(p) − T(q − p) 의 노름이 M‖q − p‖ 이하이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, derivative, differentiable-implies-continuous, mean-value-theorem, vector-space-basic-properties, standard-basis, linear-map, linear-maps-form-a-vector-space, linear-map-examples, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, open-ball, rn-identifications-and-concatenation, convex-set, operator-norm, operator-norm-properties, curves-and-mean-value-inequality, total-derivative, differentiation-rules-in-rn, chain-rule-along-a-curve, total-derivative-examples]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.4절 8.4.1소절 Bounding the derivative, Lemma 8.4.1, Proposition 8.4.2 와 그 증명 (p.46); 8.3절 8.3.5소절 연습문제 8.3.15 (p.45); 8.4절 8.4.3소절 연습문제 8.4.3, 8.4.4, 8.4.10 (p.50); 10.3절 10.3.3소절 Images of null sets under differentiable functions, Lemma 10.3.9 의 증명 (p.114)"
    checked: original
    note: "(1)은 출처 Proposition 8.4.2(p.46: 볼록 열린집합 U 위에서 미분가능한 f 의 ‖f′(p)‖ 이 M 이하이면 ‖f(p) − f(q)‖ ≤ M‖p − q‖)와 같은 진술이다. 출처의 증명은 (1 − t)p + tq 를 따라 f 를 미분하고 곡선의 평균값 부등식 Lemma 8.4.1 을 쓰며, 이 항목의 (2)의 증명도 같은 길이다(곡선 쪽은 곡선의 미분과 평균값 부등식의 (6), 선분을 따라가는 미분은 곡선을 따른 연쇄법칙의 (4)). (2)는 그 증명이 실제로 쓰는 것, 곧 선분이 U 안에 있고 선분 위의 점에서 미분가능하다는 것만 가정해 진술한 것이고, 어림 M 은 선분의 양 끝을 뺀 점에서만 요구한다. (3)은 출처 연습문제 8.3.15(p.45: 열린 U 위의 미분가능한 f : U → ℝ 와 U 안의 선분 [p, q] 에 대하여 ∇f(x)·(q − p) = f(q) − f(p) 인 x ∈ [p, q] 가 있음을 보여라)와 같은 진술이고, 이 항목은 x 를 양 끝이 아닌 선분 위의 점으로 얻는다. 그 연습문제는 선분이 U 에 든다는 것을 '[p, q] ∈ U' 로 적는다(그림으로 본 p.45; ⊂ 를 뜻하는 것으로 읽었다). (4)의 공 위의 꼴은 출처 Lemma 10.3.9 의 증명(p.114)이 공이 볼록이라는 것으로 Proposition 8.4.2 를 공 위에 쓰는 것과 같은 쓰임이다. 출처 연습문제 8.4.3(p.50)은 단위 원판 위의 미분가능한 실숫값 함수의 원점에서의 값과 두 편도함수의 절댓값이 1 이하일 때 ‖f′(x, y)‖ ≤ M 인 M 과 |f(x, y)| ≤ B 인 B 를 찾으라고 하며, 뒤의 물음은 공 위에서 (1)을 쓰는 문제와 같은 발상이다. 연습문제 8.4.10(p.50)은 콤팩트 집합 K ⊂ U 위에서 M 이상인 상수 M′ 로 같은 꼴의 어림을 보이라고 하고 Proposition 8.4.2 와 비교하라고 한다. 반례 '값이 두 성분인 사상에서 등식의 점이 없는 선분'은 출처 연습문제 8.4.4(p.50: (sin t, cos t) 로 벡터값 함수에 롤 정리가 성립하지 않음을 보여라)와 같은 결론, 곧 값이 ℝ² 에 있으면 등식의 점이 없을 수 있다는 것을 보인다."
  - ref: lebl-basic-analysis
    loc: "3.4절 3.4.4소절 연습문제 3.4.6 (p.143), 3.4.13 (p.144)"
    checked: original
    note: "예시 '노름의 제곱의 차'는 n = 1 에서 출처 연습문제 3.4.13 a)(p.144: [0, 1] 위의 xᵐ 이 립시츠임을 보이고 가장 작은 상수를 찾아라)와 연습문제 3.4.6(p.143: 차수 2 이상인 다항식은 ℝ 위에서 립시츠가 아님을 보여라)을 합친 것과 같은 발상이다. 유계인 공 위에서는 상수가 있고 ℝⁿ 전체에서는 없다는 것을 보인다."
  - ref: trench-real-analysis
    loc: "5.4 The Chain Rule and Taylor's Theorem, Theorem 5.4.5 와 그 증명, trench_real_analysis.tex:24603–24660; 6.2 Continuity and Differentiability of Transformations, Lemma 6.2.5 와 그 증명, tex:27480–27548"
    checked: original
    note: "(3)은 출처 Theorem 5.4.5(tex:24621, 'Mean Value Theorem for Functions of n Variables')와 같은 결론이다. 출처는 f 가 양 끝점에서 연속이고 선분 L 에서 미분가능하다고 가정하고, h(t) = f(tX₂ + (1 − t)X₁) 에 한 변수의 평균값 정리를 써서 L 위의 양 끝이 아닌 점 X₀ 을 얻는다. 이 항목은 선분의 모든 점에서 미분가능하다고 가정하고 같은 길로 증명한다. (4)의 선형사상 T 를 뺀 꼴은 출처 Lemma 6.2.5 의 증명(tex:27495)이 보조 함수 G(X) = F(X) − F′(X₀)X 를 두고 Theorem 5.4.5 를 G 의 성분마다 공 위에 쓰는 것과 같은 발상이다. 출처는 성분마다의 어림을 슈바르츠 부등식으로 모으고, 이 항목은 곡선의 평균값 부등식으로 한 번에 얻는다. 출처 Lemma 6.2.5 의 진술(tex:27488)은 'A, Y ∈ B_δ(X₀)' 로 적혀 있는데, 증명(tex:27519)은 X, Y ∈ B_δ(X₀) 를 쓴다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench Cor 5.4.6 메모 대조, 경계 문장). 자기 검토에서 경계 경우의 설명 문장 6건과 메모 4건을 고쳤다."
added: 2026-12-02
---

:::statement
$m$, $n$은 자연수이다. $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 열린 공 $B(c, r)$와 닫힌 공 $C(c, r)$는 [[open-ball]]의 것이다. 두 점을 잇는 선분과 볼록은 [[convex-set|볼록집합]]의 것이다. $L(\mathbb{R}^n, \mathbb{R}^m)$과 그 뺄셈, 영사상 $o$는 [[linear-maps-form-a-vector-space|선형사상의 공간]]과 [[linear-map-examples|선형사상의 예]]의 것이고, 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$은 [[operator-norm|선형사상의 연산자 노름]]의 것이다. 미분가능, 전미분 $Df(x)$, 실숫값 함수의 미분가능과 그 벡터([[total-derivative|전미분]]의 (5)의 (ii))는 [[total-derivative|전미분]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}^m$이다.

1. (볼록 열린집합) $U$가 볼록이고 $f$가 $U$에서 미분가능하며, 실수 $M$이 모든 $x \in U$에서 $\lVert Df(x) \rVert_{\mathrm{op}} \le M$을 만족하면, $U$의 모든 점 $p$, $q$에서
   $$
   \lVert f(p) - f(q) \rVert \le M \lVert p - q \rVert
   $$
   이다.
2. (선분) $p, q \in \mathbb{R}^n$이고, $0 \le s \le 1$인 모든 실수 $s$에서 $x_s = (1 - s)p + sq$가 $U$에 들며, $f$가 이 점들에서 모두 미분가능하다고 하자.
   - (i) $0 < s_0 < 1$인 실수 $s_0$이 있어
     $$
     \begin{aligned}
     &\lVert f(q) - f(p) \rVert \\
     &\quad \le \lVert Df(x_{s_0})(q - p) \rVert \\
     &\quad \le \lVert Df(x_{s_0}) \rVert_{\mathrm{op}} \lVert q - p \rVert
     \end{aligned}
     $$
     이다.
   - (ii) $T \in L(\mathbb{R}^n, \mathbb{R}^m)$이고 실수 $M$이 $0 < s < 1$인 모든 실수 $s$에서 $\lVert Df(x_s) - T \rVert_{\mathrm{op}} \le M$을 만족하면
     $$
     \begin{aligned}
     &\lVert f(q) - f(p) - T(q - p) \rVert \\
     &\quad \le M \lVert q - p \rVert
     \end{aligned}
     $$
     이다. 특히 $0 < s < 1$인 모든 $s$에서 $\lVert Df(x_s) \rVert_{\mathrm{op}} \le M$이면 $\lVert f(q) - f(p) \rVert \le M \lVert q - p \rVert$이다.
3. (실숫값 함수의 평균값 등식) $g : U \to \mathbb{R}$이고, (2)의 $p$, $q$, $x_s$에 대하여 $0 \le s \le 1$인 모든 $s$에서 $x_s \in U$이며 $g$가 이 점들에서 모두 미분가능하다고 하자. 그러면 $0 < s_0 < 1$인 실수 $s_0$이 있어, $x_{s_0}$에서의 $g$의 벡터를 $a$라 할 때
   $$
   g(q) - g(p) = \langle a, q - p \rangle
   $$
   이다.
4. (볼록 부분집합과 공) $A \subseteq U$가 볼록이고 $f$가 $A$의 모든 점에서 미분가능하며, $T \in L(\mathbb{R}^n, \mathbb{R}^m)$와 실수 $M$이 모든 $x \in A$에서 $\lVert Df(x) - T \rVert_{\mathrm{op}} \le M$을 만족하면, $A$의 모든 점 $p$, $q$에서
   $$
   \begin{aligned}
   &\lVert f(q) - f(p) - T(q - p) \rVert \\
   &\quad \le M \lVert q - p \rVert
   \end{aligned}
   $$
   이다. $T = o$이면 이것은 $\lVert f(q) - f(p) \rVert \le M \lVert q - p \rVert$이다. 특히 $c \in \mathbb{R}^n$, $r > 0$이고 $B(c, r) \subseteq U$이면 $A = B(c, r)$로, $C(c, r) \subseteq U$이면 $A = C(c, r)$로 둘 수 있다.
:::

:::english
Let $m$ and $n$ be natural numbers. Give $\mathbb{R}^n$ and $\mathbb{R}^m$ the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric. Open sets are those of the entry on open sets in metric spaces, and the open ball $B(c, r)$ and the closed ball $C(c, r)$ are those of the entry on open balls. The line segment joining two points and convexity are as in the entry on convex sets. $L(\mathbb{R}^n, \mathbb{R}^m)$ with its subtraction and the zero map $o$ are as before, and the operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ is that of the entry on the operator norm. Differentiability, the total derivative $Df(x)$, and differentiability of a real-valued function together with its vector ((5)(ii) of the total derivative entry) are as in the total derivative entry. Below, $U$ is an open subset of $\mathbb{R}^n$ and $f : U \to \mathbb{R}^m$.

1. (Convex open sets) If $U$ is convex, $f$ is differentiable on $U$, and a real number $M$ satisfies $\lVert Df(x) \rVert_{\mathrm{op}} \le M$ for all $x \in U$, then for all points $p$, $q$ of $U$
   $$
   \lVert f(p) - f(q) \rVert \le M \lVert p - q \rVert.
   $$
2. (Segments) Let $p, q \in \mathbb{R}^n$, suppose that $x_s = (1 - s)p + sq$ lies in $U$ for every real $s$ with $0 \le s \le 1$, and that $f$ is differentiable at all these points.
   - (i) There is a real number $s_0$ with $0 < s_0 < 1$ such that
     $$
     \begin{aligned}
     &\lVert f(q) - f(p) \rVert \\
     &\quad \le \lVert Df(x_{s_0})(q - p) \rVert \\
     &\quad \le \lVert Df(x_{s_0}) \rVert_{\mathrm{op}} \lVert q - p \rVert.
     \end{aligned}
     $$
   - (ii) If $T \in L(\mathbb{R}^n, \mathbb{R}^m)$ and a real number $M$ satisfies $\lVert Df(x_s) - T \rVert_{\mathrm{op}} \le M$ for every real $s$ with $0 < s < 1$, then
     $$
     \begin{aligned}
     &\lVert f(q) - f(p) - T(q - p) \rVert \\
     &\quad \le M \lVert q - p \rVert.
     \end{aligned}
     $$
     In particular, if $\lVert Df(x_s) \rVert_{\mathrm{op}} \le M$ for every $s$ with $0 < s < 1$, then $\lVert f(q) - f(p) \rVert \le M \lVert q - p \rVert$.
3. (Mean value equality for real-valued functions) Let $g : U \to \mathbb{R}$, and for $p$, $q$, $x_s$ as in (2) suppose that $x_s \in U$ for every $s$ with $0 \le s \le 1$ and that $g$ is differentiable at all these points. Then there is a real number $s_0$ with $0 < s_0 < 1$ such that, if $a$ is the vector of $g$ at $x_{s_0}$,
   $$
   g(q) - g(p) = \langle a, q - p \rangle.
   $$
4. (Convex subsets and balls) If $A \subseteq U$ is convex, $f$ is differentiable at every point of $A$, and $T \in L(\mathbb{R}^n, \mathbb{R}^m)$ and a real number $M$ satisfy $\lVert Df(x) - T \rVert_{\mathrm{op}} \le M$ for all $x \in A$, then for all points $p$, $q$ of $A$
   $$
   \begin{aligned}
   &\lVert f(q) - f(p) - T(q - p) \rVert \\
   &\quad \le M \lVert q - p \rVert.
   \end{aligned}
   $$
   If $T = o$, this reads $\lVert f(q) - f(p) \rVert \le M \lVert q - p \rVert$. In particular, if $c \in \mathbb{R}^n$, $r > 0$ and $B(c, r) \subseteq U$, one may take $A = B(c, r)$, and if $C(c, r) \subseteq U$, one may take $A = C(c, r)$.
:::

## 직관

산을 오르는 길을 생각해 봅시다. 어느 지점에서든 경사가 $M$ 이하라면, 두 지점을 곧은 길로 이을 수 있을 때 두 지점의 높이 차는 $M$ 곱하기 두 지점의 거리 이하입니다. 함수 $f$의 값이 높이이고, 전미분의 연산자 노름 $\lVert Df(x) \rVert_{\mathrm{op}}$이 그 점에서 "가장 가파른 방향의 경사"에 해당합니다. 값이 $\mathbb{R}^m$에 있는 사상이라면 높이 대신 상의 위치가 움직인 거리를 잽니다.

증명은 두 점을 잇는 선분을 따라가는 곡선, 곧 $s$에서의 값이 $f((1 - s)p + sq)$인 곡선을 보는 것입니다. 이 곡선의 속도는 $Df(x_s)(q - p)$이므로 그 길이가 $\lVert Df(x_s) \rVert_{\mathrm{op}} \lVert q - p \rVert$ 이하이고, 곡선의 평균값 부등식이 출발점과 도착점의 거리를 속도의 길이로 어림합니다. 그래서 정의역에 대해 이 정리가 요구하는 것은 "선분이 정의역 안에 있다"는 것뿐이고((2)), 볼록 열린집합은 모든 두 점에서 그것이 보장되는 경우입니다((1)). 선분이 정의역 밖으로 나가면 결론이 깨질 수 있다는 것을 [[mean-value-inequality-needs-convexity|볼록이 아닌 집합에서 평균값 부등식이 깨지는 예]]가 보입니다.

실숫값 함수에서는 한 변수의 평균값 정리를 그대로 쓸 수 있어 부등식이 아니라 등식이 나옵니다((3)). 값이 $\mathbb{R}^m$($m \ge 2$)에 있으면 등식이 성립하지 않을 수 있습니다(아래 반례). (4)는 선형사상 $T$를 빼고 어림하는 꼴입니다. $Df(x)$가 $A$ 위에서 $T$에 가까우면 $f$의 증분도 $T$의 증분에 가깝다는 것이고, $f$에서 $T$를 뺀 사상에 같은 정리를 쓰면 됩니다.

## 증명

:::idea
선분을 따라가는 곡선 $\varphi(s) = f(x_s)$는 곡선을 따른 연쇄법칙에 의해 $[0, 1]$에서 미분가능하고 미분계수가 $Df(x_s)(q - p)$이다. 곡선의 평균값 부등식을 $\varphi$에 쓰면 (2)의 (i)이고, $f$ 대신 $f$에서 $T$를 뺀 사상에 쓰면 (2)의 (ii)이다. (1), (4)는 볼록이라서 선분이 들어 있다는 것이고, (3)은 실함수 $g(x_s)$에 평균값 정리를 쓴다.
:::

:::hint
$x_s = p + s(q - p)$이므로 $s$에서의 값이 $x_s$인 곡선은 직선 위의 곡선이고 그 미분계수는 늘 $q - p$입니다.
:::

:::hint
(2)의 (ii)는 $x \in U$에서의 값이 $f(x) - Tx$인 사상의 전미분이 $Df(x) - T$라는 것에서 나옵니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "볼록 (n)"은 [[convex-set|볼록집합]]의 번호, "연산자 노름 (n)"은 [[operator-norm|선형사상의 연산자 노름]]의 번호, "곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호, "전미분 (n)"은 [[total-derivative|전미분]]의 번호, "연쇄 (n)"은 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 번호이다. 벡터공간의 계산은 [[vector-space-basic-properties|벡터공간의 기본 성질]]과 벡터공간의 조건으로 한다.

**(2)의 (i).** $s \in [0, 1]$에서의 값이 $f(x_s)$인 곡선 $\varphi : [0, 1] \to \mathbb{R}^m$은 가정과 연쇄 (4)에 의해 $[0, 1]$에서 미분가능하고 연속이며, 모든 $s \in [0, 1]$에서 $\varphi'(s) = Df(x_s)(q - p)$이다. 곡선 (6)을 $a = 0$, $b = 1$에 쓰면($0 < 1$은 순서 (5)의 (ii)) $0 < s_0 < 1$인 $s_0$이 있어 $\lVert \varphi(1) - \varphi(0) \rVert \le (1 - 0) \lVert \varphi'(s_0) \rVert = \lVert Df(x_{s_0})(q - p) \rVert$이다. 볼록 (1)에 의해 $x_0 = p$, $x_1 = q$이므로 $\varphi(0) = f(p)$, $\varphi(1) = f(q)$이다. 끝으로 연산자 노름 (2)에 의해 $\lVert Df(x_{s_0})(q - p) \rVert \le \lVert Df(x_{s_0}) \rVert_{\mathrm{op}} \lVert q - p \rVert$이다.

**(2)의 (ii).** $x \in U$에서의 값이 $(-1)(Tx) = ((-1)T)x$인 사상 $k : U \to \mathbb{R}^m$은 전미분 (3)(아핀 사상, 선형사상 $(-1)T$와 $b = 0_{\mathbb{R}^m}$)에 의해 $U$에서 미분가능하고 모든 점에서 $Dk(x) = (-1)T$이다. $h = f + k$로 두면, 곧 $h(x) = f(x) - Tx$이면, [[differentiation-rules-in-rn|전미분의 규칙]]의 (1)에 의해 $h$는 모든 $x_s$에서 미분가능하고
$$
\begin{aligned}
Dh(x_s) &= Df(x_s) + (-1)T \\
&= Df(x_s) - T
\end{aligned}
$$
이다((B5)). 선형사상 $T$에 대하여 $Tq - Tp = T(q - p)$이므로([[linear-map|선형사상]]의 정의와 (B5)) $h(q) - h(p) = f(q) - f(p) - T(q - p)$이다. $h$에 (i)을 쓰면 $0 < s_0 < 1$인 $s_0$이 있어
$$
\begin{aligned}
&\lVert f(q) - f(p) - T(q - p) \rVert \\
&\quad \le \lVert Df(x_{s_0}) - T \rVert_{\mathrm{op}} \lVert q - p \rVert
\end{aligned}
$$
이다. 가정에 의해 $\lVert Df(x_{s_0}) - T \rVert_{\mathrm{op}} \le M$이고 노름 (1)에 의해 $0 \le \lVert q - p \rVert$이므로 순서 (4)의 (iii)에 의해 오른쪽은 $M \lVert q - p \rVert$ 이하이다. $T = o$이면 [[operator-norm-properties|연산자 노름의 성질]]의 (1)에 의해 모든 $x$에서 $(Df(x_s) - o)x = Df(x_s)x - 0_{\mathbb{R}^m} = Df(x_s)x$이므로 $Df(x_s) - o = Df(x_s)$이고, $o(q - p) = 0_{\mathbb{R}^m}$이다. 따라서 "특히"가 나온다.

**(1).** $p, q \in U$라 하자. $U$가 볼록이므로 $0 \le s \le 1$인 모든 $s$에서 $(1 - s)q + sp \in U$이고, $f$는 이 점들에서 미분가능하며, 가정에 의해 이 점들에서 $\lVert Df(x) \rVert_{\mathrm{op}} \le M$이다. (2)의 (ii)의 "특히"를 $p$와 $q$의 자리를 바꾸어 쓰면 $\lVert f(p) - f(q) \rVert \le M \lVert p - q \rVert$이다.

**(4).** $p, q \in A$라 하자. $A$가 볼록이므로 $0 \le s \le 1$인 모든 $s$에서 $x_s = (1 - s)p + sq \in A \subseteq U$이고, 가정에 의해 $f$는 이 점들에서 미분가능하며 $\lVert Df(x_s) - T \rVert_{\mathrm{op}} \le M$이다. (2)의 (ii)에 의해 결론이 나오고, $T = o$일 때의 꼴은 (2)의 (ii)의 증명 끝에서 본 것과 같다. 볼록 (3)에 의해 $B(c, r)$와 $C(c, r)$는 볼록이므로, 그것이 $U$에 포함되면 $A$로 둘 수 있다.

**(3).** $s \in [0, 1]$에서의 값이 $x_s$인 곡선 $\gamma : [0, 1] \to \mathbb{R}^n$을 보자. $x_s = p + s(q - p)$이므로 곡선 (4)를 $a = p$, $v = q - p$에 쓰면 $\gamma$는 미분가능하고 모든 $s$에서 $\gamma'(s) = q - p$이다. 가정에 의해 모든 $s \in [0, 1]$에서 $\gamma(s) \in U$이고 $g$는 $\gamma(s)$에서 미분가능하므로, 그 벡터를 $a_s$라 하면 연쇄 (2)에 의해 실함수 $u = g \circ \gamma : [0, 1] \to \mathbb{R}$는 $s$에서 미분가능하고 $u'(s) = \langle a_s, q - p \rangle$이다. 곧 $u$는 미분가능한 함수이므로 [[differentiable-implies-continuous|미분가능하면 연속]]의 (2)에 의해 연속함수이고, 열린구간 $(0, 1)$에서도 미분가능하다. [[mean-value-theorem|평균값 정리]]에 의해 $0 < s_0 < 1$인 $s_0$이 있어 $u(1) - u(0) = u'(s_0)(1 - 0) = \langle a_{s_0}, q - p \rangle$이다. 볼록 (1)에 의해 $u(1) = g(q)$, $u(0) = g(p)$이므로 $a = a_{s_0}$로 결론이 나온다.
:::

## 예시와 반례

:::example[노름의 제곱의 차]
$r > 0$이고 $g(x) = \lVert x \rVert^2$인 $g : \mathbb{R}^n \to \mathbb{R}$를 봅시다. [[total-derivative-examples|전미분의 예]]의 (1)에 의해 $g$는 모든 점 $x$에서 미분가능하고 그 벡터는 $2x$이며, [[total-derivative|전미분]]의 (5)의 (ii)에 의해 $\lVert D(ge_1)(x) \rVert_{\mathrm{op}} = \lVert 2x \rVert = 2\lVert x \rVert$입니다. $x \in B(0_{\mathbb{R}^n}, r)$이면 이것은 $2r$보다 작습니다. (4)를 $ge_1$과 $A = B(0_{\mathbb{R}^n}, r)$, $T = o$, $M = 2r$에 쓰면, [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 $\lVert g(q)e_1 - g(p)e_1 \rVert = |g(q) - g(p)|$이므로
$$
\begin{aligned}
&\bigl|\lVert q \rVert^2 - \lVert p \rVert^2\bigr| \\
&\quad \le 2r \lVert q - p \rVert
\end{aligned}
$$
가 $\lVert p \rVert < r$, $\lVert q \rVert < r$인 모든 $p$, $q$에서 성립합니다. $\mathbb{R}^n$ 전체에서는 이런 상수가 없습니다. 실수 $M$이 주어지면 $t = |M| + 1$로 두고 $p = te_1$, $q = (t + 1)e_1$을 잡습니다. 그러면 $\lVert q \rVert^2 - \lVert p \rVert^2 = (t + 1)^2 - t^2 = 2t + 1$이고 $\lVert q - p \rVert = \lVert e_1 \rVert = 1$인데, $2t + 1 > t > |M| \ge M$이므로 $2t + 1 > M \cdot 1$입니다. $\mathbb{R}^n$ 전체에서는 $\lVert D(ge_1)(x) \rVert_{\mathrm{op}} = 2\lVert x \rVert$가 유계가 아니어서, 어떤 $M$으로도 (1)의 가정이 성립하지 않습니다.
:::

:::example[선분 위의 평균값 등식의 점]
$g(x) = x_1 x_2$인 $g : \mathbb{R}^2 \to \mathbb{R}$는 [[differentiation-rules-in-rn|전미분의 규칙]]의 (4)와 [[total-derivative|전미분]]의 (3)에 의해 모든 점에서 미분가능합니다. $x$에서의 값이 $x_1$, $x_2$인 두 함수에 $\mathbb{R}^1$의 $e_1$을 곱한 사상은 $h$를 $\langle e_1, h \rangle e_1$, $\langle e_2, h \rangle e_1$로 보내는 선형사상이고([[standard-inner-product|표준내적]]의 (2), 여기의 $e_1$, $e_2$는 $\mathbb{R}^2$의 표준기저), [[total-derivative|전미분]]의 (5)의 (i)과 (3), (5)의 (ii)에 의해 두 함수의 벡터는 $e_1$, $e_2$입니다. 곱의 규칙에 의해 $x$에서의 벡터는 $x_2 e_1 + x_1 e_2 = (x_2, x_1)$입니다. $p = (0, 0)$, $q = (1, 1)$이면 $g(q) - g(p) = 1$이고, 선분 위의 점 $x_s = (s, s)$에서
$$
\langle (s, s), (1, 1) \rangle = 2s
$$
입니다. $2s = 1$은 정확히 $s = \tfrac{1}{2}$일 때이므로, (3)의 점은 이 선분에서 $x_{1/2} = (\tfrac{1}{2}, \tfrac{1}{2})$ 하나뿐입니다.
:::

:::counterexample[값이 두 성분인 사상에서 등식의 점이 없는 선분]
$f(x) = (x_1 x_1, x_1 x_1 x_1)$인 $f : \mathbb{R}^2 \to \mathbb{R}^2$를 봅시다. [[differentiation-rules-in-rn|전미분의 규칙]]의 (2), (4)에 의해 $f$는 미분가능하고, 두 성분의 $x$에서의 벡터는 $2x_1 e_1$과 $3x_1 x_1 e_1$입니다. 그래서 같은 항목의 (2)에 의해 $Df(x)e_1 = (2x_1, 3x_1 x_1)$입니다. $p = (0, 0)$, $q = (1, 0)$이면 $q - p = e_1$이고 $f(q) - f(p) = (1, 1)$입니다. 선분 위의 점 $x_s = (s, 0)$에서 $Df(x_s)(q - p) = (2s, 3ss)$가 $(1, 1)$이려면 $s = \tfrac{1}{2}$이고 $3ss = 1$이어야 하는데, $s = \tfrac{1}{2}$이면 $3ss = \tfrac{3}{4} \ne 1$입니다. 따라서 $0 \le s \le 1$인 어떤 $s$에서도 $f(q) - f(p) = Df(x_s)(q - p)$가 아닙니다. (3)의 등식은 실숫값 함수에 대한 것이고, 값이 $\mathbb{R}^2$에 있으면 (2)의 (i)처럼 부등식만 남습니다. 실제로 $\lVert f(q) - f(p) \rVert^2 = 2$이고 $\lVert Df(x_{1/2})e_1 \rVert^2 = \lVert (1, \tfrac{3}{4}) \rVert^2 = \tfrac{25}{16}$인데 $2 > \tfrac{25}{16}$이므로, (2)의 (i)의 $s_0$은 $\tfrac{1}{2}$이 아닌 다른 점입니다.
:::

## 확인 질문

:::check[(1)의 $M$은 음수일 수 있는가?]
$U$가 공집합이 아니면 없습니다. 점 $x \in U$에서 [[operator-norm|선형사상의 연산자 노름]]의 (1)에 의해 $0 \le \lVert Df(x) \rVert_{\mathrm{op}} \le M$이기 때문입니다. $U = \emptyset$이면 가정과 결론이 모두 따질 점 없이 성립하므로 $M$은 어떤 수여도 됩니다.
:::

:::check[$a \in \mathbb{R}^n$이고 $g(x) = \langle a, x \rangle$이면 (3)의 점 $x_{s_0}$은 어디인가?]
[[total-derivative|전미분]]의 (5)의 (i)에 의해 $ge_1$은 $h$를 $\langle a, h \rangle e_1$로 보내는 선형사상이고, 같은 항목의 (3)에 의해 모든 점에서 미분가능하며 전미분이 늘 $ge_1$ 자신이므로, (5)의 (ii)에 의해 벡터는 늘 $a$입니다. 그래서 $0 < s_0 < 1$인 모든 $s_0$에서 $\langle a, q - p \rangle = g(q) - g(p)$가 성립하고, (3)의 점은 하나로 정해지지 않습니다. (3)은 그런 점이 있다는 것만 말합니다.
:::
