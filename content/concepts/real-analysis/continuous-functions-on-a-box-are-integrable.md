---
title: 상자 위의 연속함수의 적분가능성
title_en: Continuous Functions on a Box Are Integrable
aliases: [연속함수는 상자 위에서 적분가능하다, 상자 위의 연속함수의 리만 적분, continuous functions on a box are Riemann integrable, integrability of continuous functions on a closed box]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자 위의 연속함수는 유계이고 리만 적분가능하다. 메시가 작은 분할의 모든 작은 상자에서 상한과 하한의 차가 작다는 것, 메시가 작은 모든 분할과 충분히 잘게 나눈 균등 분할에서 상합과 하합의 차가 작다는 것, 더 큰 정의역의 연속함수가 상자에서 적분가능하다는 것, 콤팩트 부분집합 위에서만 연속인 유계함수에서 그 부분집합에 드는 작은 상자의 상한과 하한의 차가 작다는 것을 함께 진술한다."
requires: [set, subset, function, adding-or-removing-an-element, image-and-preimage, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, square-root-exists, upper-bound-and-supremum, sum-of-integers-and-squares, finite-product-of-reals, sum-over-a-finite-set, metric-space, metric-space-examples, topology-examples, continuous-map, continuity-in-metric-spaces, compact-space, compact-metric-space-sequences, extreme-value-theorem-for-compact-spaces, uniformly-continuous-map, continuous-on-compact-is-uniformly-continuous, euclidean-metric-on-rn, rn-identifications-and-concatenation, closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, darboux-sums-and-mesh-on-a-box]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.1 소절, Definition 10.1.1 (p.91); 10.1.4 소절, Theorem 10.1.15 (p.98)"
    checked: original
    note: "(1)은 출처 Theorem 10.1.15(p.98)이다. 출처의 증명은 R 이 콤팩트라서 f 가 고르게 연속이라는 것(volume I 의 Theorem 7.5.11)에서 ‖x − y‖ < δ 이면 |f(x) − f(y)| < ε/V(R) 인 δ 를 잡고, 모든 작은 직사각형의 가장 긴 변이 δ/√n 보다 작은 분할에서 작은 직사각형마다 f 가 최댓값과 최솟값을 갖는 점을 잡아 M_k − m_k < ε/V(R) 을 얻는다. 이 항목은 최댓값·최솟값을 갖는 점을 작은 상자마다 잡지 않고, 같은 작은 상자의 두 점의 차가 ε 보다 작다는 것에서 다르부 합 항목의 (3)(진동)으로 M_α − m_α ≤ ε 를 바로 얻는다. 출처의 Definition 10.1.1(p.91)은 a_k = b_k 인 닫힌 직사각형도 허락하는데, Theorem 10.1.15 의 증명은 ε/V(R) 로 나누므로 V(R) = 0 인 직사각형에서는 그 수가 정해지지 않는다. 이 항목은 비퇴화 상자만 다루므로 0 < vol(R) 이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Theorem 7.1.13, trench_real_analysis.tex:32012–32049; 7.1절 연습문제 2, trench_real_analysis.tex:32754–32766"
    checked: original
    note: "(1)은 Theorem 7.1.13 이다. 출처의 증명도 고른 연속에서 |f(X) − f(X′)| < ε/V(R) 인 δ 를 잡고 노름이 δ/√n 보다 작은 분할을 쓰며, 작은 직사각형마다 최댓값과 최솟값을 갖는 점 X_j, X′_j 를 잡는다(Theorem 5.2.12). 증명의 첫 식은 상합과 하합의 차를 Σ_{j=1}^n 으로 적는데(tex:32038) 여기서 n 은 공간의 차원이고 작은 직사각형의 개수는 k 이다(바로 다음 식은 Σ_{j=1}^k 로 적는다). 예시 '세 좌표의 곱의 적분'은 연습문제 2 의 (b)(tex:32763–32764, [0, 1] × [0, 1] 위의 xy 의 적분을 정의에서 바로 구하라)와 같은 발상을 3차원에서 한 것이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench Thm 7.1.13 증명의 합 첨자 오식 원문 대조). 자기 검토에서 거짓이던 일반 문장 1건, 과장된 단원 글 2건, 출처 메모 5곳을 고쳤다."
added: 2026-12-02
---

:::statement
$\mathbb{R}^n$의 닫힌 상자와 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할, 작은 상자 $R_\alpha$, 첨수 열의 집합 $\Lambda(\mathbf{P})$, $m$등분 균등 분할은 [[partition-of-a-box|상자의 분할]]의 것이며, 다르부 합 $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$와 $m_\alpha$, $M_\alpha$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이다. 리만 적분가능, "$R$에서 적분가능"과 $\int_R f$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이고, 메시 $\operatorname{mesh} \mathbf{P}$는 [[darboux-sums-and-mesh-on-a-box|메시와 상자 위의 다르부 합]]의 것이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를, $\mathbb{R}$에는 보통 거리를 주며, 연속은 거리위상에 대한 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 아래에서 $n$은 자연수이고 $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이다.

1. (적분가능) $f : R \to \mathbb{R}$가 연속이면 $f$는 유계이고 리만 적분가능하다.
2. (메시가 작은 분할) $f : R \to \mathbb{R}$가 연속이면, 모든 양수 $\varepsilon$에 대하여 다음을 만족하는 양수 $\delta$가 있다: $\operatorname{mesh} \mathbf{P} < \delta$인 $R$의 모든 분할 $\mathbf{P}$에서, 모든 $\alpha \in \Lambda(\mathbf{P})$에 대하여 $M_\alpha - m_\alpha \le \varepsilon$이고
   $$
   \begin{aligned}
   &U(\mathbf{P}, f) - L(\mathbf{P}, f) \\
   &\quad \le \varepsilon \operatorname{vol}(R)
   \end{aligned}
   $$
   이다.
3. (균등 분할) $f : R \to \mathbb{R}$가 연속이면, 모든 양수 $\varepsilon$에 대하여 다음을 만족하는 자연수 $N$이 있다: $N \le m$인 모든 자연수 $m$에서, $R$의 $m$등분 균등 분할의 모든 작은 상자에서 $M_\alpha - m_\alpha \le \varepsilon$이고 상합과 하합의 차가 $\varepsilon \operatorname{vol}(R)$ 이하이다.
4. (더 큰 정의역) $R \subseteq S \subseteq \mathbb{R}^n$이고 $h : S \to \mathbb{R}$가 연속이면 제한 $h|_R : R \to \mathbb{R}$는 연속이고, 따라서 $h$는 $R$에서 리만 적분가능하다. 제한은 [[adding-or-removing-an-element]]의 것이다.
5. (콤팩트 부분집합 위에서만 연속) $f : R \to \mathbb{R}$가 유계이고, $A \subseteq R$가 $\mathbb{R}^n$의 콤팩트 부분집합이며, 제한 $f|_A : A \to \mathbb{R}$가 연속이라 하자. 그러면 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\operatorname{mesh} \mathbf{P} < \delta$인 $R$의 모든 분할 $\mathbf{P}$와 $R_\alpha \subseteq A$인 모든 $\alpha \in \Lambda(\mathbf{P})$에서 $M_\alpha - m_\alpha \le \varepsilon$이다.
:::

:::english
The closed boxes of $\mathbb{R}^n$ and the volume $\operatorname{vol}$, partitions of a box, the subboxes $R_\alpha$, the set of index sequences $\Lambda(\mathbf{P})$, the uniform partition into $m$ parts, the Darboux sums $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$ with $m_\alpha$, $M_\alpha$, Riemann integrability, "integrable on $R$", $\int_R f$ and the mesh $\operatorname{mesh} \mathbf{P}$ are those of the earlier entries. $\mathbb{R}^n$ carries the euclidean metric, its subsets carry the subspace metric, $\mathbb{R}$ carries the standard metric, and continuity is continuity between topological spaces for the metric topologies. Below, $n$ is a natural number and $R$ is a nondegenerate closed box in $\mathbb{R}^n$.

1. (Integrability) If $f : R \to \mathbb{R}$ is continuous, then $f$ is bounded and Riemann integrable.
2. (Partitions with small mesh) If $f : R \to \mathbb{R}$ is continuous, then for every positive $\varepsilon$ there is a positive $\delta$ with the following property: for every partition $\mathbf{P}$ of $R$ with $\operatorname{mesh} \mathbf{P} < \delta$ and every $\alpha \in \Lambda(\mathbf{P})$ we have $M_\alpha - m_\alpha \le \varepsilon$, and
   $$
   \begin{aligned}
   &U(\mathbf{P}, f) - L(\mathbf{P}, f) \\
   &\quad \le \varepsilon \operatorname{vol}(R).
   \end{aligned}
   $$
3. (Uniform partitions) If $f : R \to \mathbb{R}$ is continuous, then for every positive $\varepsilon$ there is a natural number $N$ with the following property: for every natural number $m$ with $N \le m$, every subbox of the uniform partition of $R$ into $m$ parts satisfies $M_\alpha - m_\alpha \le \varepsilon$, and the difference of the upper and lower sums is at most $\varepsilon \operatorname{vol}(R)$.
4. (Larger domain) If $R \subseteq S \subseteq \mathbb{R}^n$ and $h : S \to \mathbb{R}$ is continuous, then the restriction $h|_R : R \to \mathbb{R}$ is continuous, and hence $h$ is Riemann integrable on $R$.
5. (Continuity only on a compact subset) Let $f : R \to \mathbb{R}$ be bounded, let $A \subseteq R$ be a compact subset of $\mathbb{R}^n$, and suppose that the restriction $f|_A : A \to \mathbb{R}$ is continuous. Then for every positive $\varepsilon$ there is a positive $\delta$ such that $M_\alpha - m_\alpha \le \varepsilon$ for every partition $\mathbf{P}$ of $R$ with $\operatorname{mesh} \mathbf{P} < \delta$ and every $\alpha \in \Lambda(\mathbf{P})$ with $R_\alpha \subseteq A$.
:::

## 직관

연속함수는 가까운 두 점에서 값이 가깝습니다. 상자는 콤팩트이므로 "가깝다"의 기준 $\delta$를 상자 전체에서 하나로 잡을 수 있습니다(고른 연속). 메시가 작은 분할에서는 같은 작은 상자의 두 점이 서로 가깝기 때문에, 작은 상자마다 천장 $M_\alpha$와 바닥 $m_\alpha$의 차가 작습니다. 그 차에 부피를 곱해 더하면 상합과 하합의 차가 됩니다.

천장과 바닥이 실제로 어느 점에서 나오는지는 몰라도 됩니다. "모든 두 점의 값의 차가 $\varepsilon$ 이하"이면 천장과 바닥의 차가 $\varepsilon$ 이하라는 것이 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 (3)이기 때문입니다. 그래서 작은 상자마다 최댓값을 갖는 점을 잡지 않습니다.

길은 구간 위의 [[continuous-implies-integrable|연속함수의 적분가능성]]과 직사각형 위의 [[continuous-functions-on-a-rectangle-are-integrable|직사각형 위의 연속함수의 적분가능성]]과 같습니다. 구간 $[c, d]$ 위의 연속함수 $g$는, $t$에서의 값이 $te_1$인 함수가 거리를 지키는 전단사이므로([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)) $\mathbb{R}^1$의 상자 위에서 $x$에서의 값이 $g(x_1)$인 연속함수로 옮겨지고, (1)과 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)로 되돌리면 $g$의 적분가능성이 다시 나옵니다.

## 증명

:::idea
$R$가 콤팩트이므로 $f$는 고르게 연속입니다. $\varepsilon$에 대한 고른 연속의 $\delta_0$을 잡고 $\delta = \delta_0/\sqrt{n}$으로 두면, 메시가 $\delta$보다 작은 분할의 같은 작은 상자의 두 점은 거리가 $\delta_0$보다 작고, 진동의 동치로 $M_\alpha - m_\alpha \le \varepsilon$입니다. 부피를 곱해 더하면 (2)이고, 균등 분할로 (3), 적분가능성 판정으로 (1)입니다.
:::

:::hint
같은 작은 상자의 두 점의 거리는 [[darboux-sums-and-mesh-on-a-box|메시와 상자 위의 다르부 합]]의 (3)에 의해 $\sqrt{n}\,\operatorname{mesh} \mathbf{P}$ 이하입니다.
:::

:::hint
(1)에서 적분가능성 판정에 넣을 수는 $\varepsilon/\operatorname{vol}(R)$입니다. $R$가 비퇴화이므로 $\operatorname{vol}(R) > 0$입니다.
:::

:::proof
"상자 ($n$)", "상자 분할 ($n$)", "다르부 ($n$)", "적분 ($n$)", "메시 ($n$)", "합 ($n$)"은 각각 [[closed-box-in-rn]], [[partition-of-a-box]], [[darboux-sums-on-a-box]], [[riemann-integral-on-a-box]], [[darboux-sums-and-mesh-on-a-box]], [[sum-over-a-finite-set]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호, (K…)는 [[real-number-arithmetic]]의 진술이다. $R$의 부분공간 거리는 [[metric-space-examples]]의 (3)에 의해 $R$의 점 $x$, $y$에서 $\lVert x - y \rVert$이다.

**유계와 고른 연속.** 상자 (3)에 의해 $R$는 $\mathbb{R}^n$의 콤팩트 부분집합이고, [[compact-metric-space-sequences]]의 (3)에 의해 부분공간 거리를 준 $R$는 콤팩트 거리공간이다. 상자 (1)에 의해 $R$는 공집합이 아니다. $f$가 연속이므로 [[extreme-value-theorem-for-compact-spaces]]의 (2)에 의해 $f(R)$는 유계이고, 다르부 합 항목의 유계의 정의에 의해 $f$는 유계이다. [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)에 의해 $f$는 [[uniformly-continuous-map]]의 뜻으로 고르게 연속이다. 곧 모든 양수 $\eta$에 대하여, $\lVert x - y \rVert < \delta_0$인 $R$의 모든 점 $x$, $y$에서 $|f(x) - f(y)| < \eta$인 양수 $\delta_0$이 있다(ℝ 의 보통 거리는 [[metric-space-examples]]의 (1)).

**2의 증명.** 양수 $\varepsilon$이 주어지면 고른 연속을 $\eta = \varepsilon$에 써서 $\delta_0$을 잡는다. [[square-root-exists]]에 의해 $\sqrt{n}$은 양수이므로 $\delta = \delta_0 / \sqrt{n}$은 양수이다(순서 (6)의 (i), (4)의 (i)). $\mathbf{P}$가 $\operatorname{mesh} \mathbf{P} < \delta$인 분할이고 $\alpha \in \Lambda(\mathbf{P})$, $x, y \in R_\alpha$라 하자. 메시 (3)에 의해 $\lVert x - y \rVert \le \sqrt{n}\,\operatorname{mesh} \mathbf{P}$이고, $0 < \sqrt{n}$이므로 순서 (4)의 (i)에 의해 $\sqrt{n}\,\operatorname{mesh} \mathbf{P} < \sqrt{n}\,\delta = \delta_0$이다((K2), (K8)). 순서 (1)의 (v)에 의해 $\lVert x - y \rVert < \delta_0$이고, $R_\alpha \subseteq R$(상자 분할 (2))이므로 $|f(x) - f(y)| < \varepsilon$이다. 따라서 $R_\alpha$의 모든 두 점에서 $|f(x) - f(y)| \le \varepsilon$이다. $R_\alpha$는 공집합이 아니므로(상자 (1)) 다르부 (3)을 $D = R_\alpha$, $r = \varepsilon$에 쓰면 $M_\alpha - m_\alpha \le \varepsilon$이다.

상자 분할 (2)에 의해 $0 < \operatorname{vol}(R_\alpha)$이므로 순서 (4)의 (iii)에 의해 $(M_\alpha - m_\alpha)\operatorname{vol}(R_\alpha) \le \varepsilon \operatorname{vol}(R_\alpha)$이다. 다르부 (5), 합 (4)의 (ii)와 (i), 상자 분할 (4)에 의해
$$
\begin{aligned}
&U(\mathbf{P}, f) - L(\mathbf{P}, f) \\
&\quad \le \varepsilon \sum_{\alpha \in \Lambda(\mathbf{P})} \operatorname{vol}(R_\alpha) \\
&\quad = \varepsilon \operatorname{vol}(R)
\end{aligned}
$$
이다.

**3의 증명.** 양수 $\varepsilon$에 대한 (2)의 $\delta$를 잡고 메시 (5)의 (ii)를 이 $\delta$에 쓰면, $N \le m$인 모든 자연수 $m$에서 $m$등분 균등 분할의 메시가 $\delta$보다 작은 자연수 $N$이 있다. (2)에 의해 그런 $m$의 균등 분할에서 결론이 성립한다.

**1의 증명.** $f$가 유계라는 것은 위에서 보였다. 양수 $\varepsilon$이 주어지면 상자 (2)의 (ii)에 의해 $0 < \operatorname{vol}(R)$이므로 $\varepsilon' = \varepsilon \operatorname{vol}(R)^{-1}$은 양수이다(순서 (6)의 (i), (4)의 (i)). (3)을 $\varepsilon'$에 쓰면 $U(\mathbf{P}, f) - L(\mathbf{P}, f) \le \varepsilon' \operatorname{vol}(R) = \varepsilon$인 분할 $\mathbf{P}$가 있다((K2), (K4), (K8)). 적분 (9)의 (ii)에 의해 $f$는 리만 적분가능하다.

**4의 증명.** $x \in R$라 하자. $h$가 연속이므로 [[continuity-in-metric-spaces]]의 (2)에 의해 $h$는 $x$에서 그 (1)의 (c)를 만족한다: 양수 $\varepsilon$마다 양수 $\delta$가 있어, $\lVert x - y \rVert < \delta$인 모든 $y \in S$에서 $|h(x) - h(y)| < \varepsilon$이다. $R$의 점은 $S$의 점이고 $R$와 $S$의 부분공간 거리는 둘 다 $\lVert x - y \rVert$이며, $R$의 점에서 $h|_R$의 값은 $h$의 값이다. 그래서 $\lVert x - y \rVert < \delta$인 모든 $y \in R$에서 $|h|_R(x) - h|_R(y)| < \varepsilon$이다. 모든 $x \in R$에서 이러하므로 같은 항목의 (2)에 의해 $h|_R$는 연속이다. (1)에 의해 $h|_R$는 리만 적분가능하고, 적분 항목의 "더 큰 정의역"의 정의에 의해 $h$는 $R$에서 리만 적분가능하다.

**5의 증명.** [[compact-metric-space-sequences]]의 (3)에 의해 부분공간 거리를 준 $A$는 콤팩트 거리공간이고, [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)에 의해 $f|_A$는 고르게 연속이다. 양수 $\varepsilon$이 주어지면, $\lVert x - y \rVert < \delta_0$인 $A$의 모든 점 $x$, $y$에서 $|f(x) - f(y)| < \varepsilon$인 양수 $\delta_0$이 있다($A$의 점에서 $f|_A$의 값은 $f$의 값이다). $\delta = \delta_0/\sqrt{n}$으로 두자. $\operatorname{mesh} \mathbf{P} < \delta$이고 $R_\alpha \subseteq A$이면, $R_\alpha$의 두 점 $x$, $y$는 $A$의 점이고, 메시 (3)과 순서 (4)의 (i)에 의해 $\lVert x - y \rVert \le \sqrt{n}\,\operatorname{mesh} \mathbf{P} < \sqrt{n}\,\delta = \delta_0$이므로 $|f(x) - f(y)| < \varepsilon$이다. $R_\alpha$는 공집합이 아니고 $f$는 유계이므로 다르부 (3)을 $D = R_\alpha$에 쓰면 $M_\alpha - m_\alpha \le \varepsilon$이다. $\blacksquare$
:::

## 예시와 반례

:::example[세 좌표의 곱의 적분]
$\mathbb{R}^3$에서 $(0, 0, 0)$과 $(1, 1, 1)$이 정하는 상자 $R$ 위의 $f(x) = x_1 x_2 x_3$을 봅시다. $R$의 두 점 $x$, $y$에서
$$
\begin{aligned}
&x_1x_2x_3 - y_1y_2y_3 \\
&\quad = (x_1 - y_1)x_2x_3 \\
&\qquad + y_1(x_2 - y_2)x_3 \\
&\qquad + y_1y_2(x_3 - y_3)
\end{aligned}
$$
입니다. 좌표는 모두 $0$ 이상 $1$ 이하이므로 세 차에 곱한 $x_2x_3$, $y_1x_3$, $y_1y_2$는 $0$ 이상 $1$ 이하이고([[order-properties-of-reals]]의 (11)의 (i)), [[triangle-inequality|삼각부등식]]의 (5)와 [[absolute-value]]의 (4), (1)에 의해 $|f(x) - f(y)| \le |x_1 - y_1| + |x_2 - y_2| + |x_3 - y_3|$입니다. 같은 작은 상자의 두 점이면 [[darboux-sums-and-mesh-on-a-box|메시와 상자 위의 다르부 합]]의 (3)에 의해 이 값은 $3 \operatorname{mesh} \mathbf{P}$ 이하입니다. 그래서 이 함수에서는 (2)의 $\delta$를 $\varepsilon/3$으로 직접 적을 수 있습니다.

값도 구할 수 있습니다. $m$등분 균등 분할의 $(i, j, k)$번째 작은 상자 위에서, 좌표가 $0$ 이상이므로 좌표가 커지면 곱도 커지고(같은 (11)의 (i)), $f$의 하한과 상한은 꼭짓점의 값 $\tfrac{(i - 1)(j - 1)(k - 1)}{m^3}$과 $\tfrac{ijk}{m^3}$이고 부피는 $\tfrac{1}{m^3}$입니다. [[partition-of-a-box|상자의 분할]]의 (1)의 (iii)과 [[sum-of-integers-and-squares]]의 (1)에 의해
$$
\begin{aligned}
U(\mathbf{P}, f) &= \frac{1}{m^6} \Bigl(\frac{m(m + 1)}{2}\Bigr)^3 \\
&= \frac{(m + 1)^3}{8m^3}
\end{aligned}
$$
이고, 같은 계산으로 $L(\mathbf{P}, f) = \tfrac{(m - 1)^3}{8m^3}$입니다. $(m - 1)^3 \le m^3 \le (m + 1)^3$이므로 모든 $m$에서 $L \le \tfrac{1}{8} \le U$이고, $U - L = \tfrac{6m^2 + 2}{8m^3} \le \tfrac{8m^2}{8m^3} = \tfrac{1}{m}$이 얼마든지 작아지므로 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (10)에 의해 $\int_R f = \tfrac{1}{8}$입니다.
:::

:::counterexample[상자의 왼쪽 면에서 끊기는 함수]
(4)의 가정은 필요한 것보다 강합니다. $\mathbb{R}^2$ 위에서 $0 \le x_1$이면 $h(x) = 1$, $x_1 < 0$이면 $h(x) = 0$으로 두고, $(0, 0)$과 $(1, 1)$이 정하는 상자 $R$를 봅시다.

$h$는 $R$의 점 $p = (0, \tfrac{1}{2})$에서 연속이 아닙니다. 양수 $\delta$가 주어지면 점 $q = p - \tfrac{\delta}{2}e_1$은 $\lVert q - p \rVert = \tfrac{\delta}{2} < \delta$이지만 $|h(q) - h(p)| = |0 - 1| = 1$이므로, [[continuity-in-metric-spaces]]의 (1)의 (c)가 $\varepsilon = \tfrac{1}{2}$에서 성립하지 않습니다. 그래서 (4)를 $S = \mathbb{R}^2$에 쓸 수 없습니다.

그래도 $h|_R$는 값이 $1$인 상수함수이므로 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (6)에 의해 적분가능하고 $\int_R h = 1$입니다. 적분가능성에 필요한 것은 $h|_R$의 연속이고, (1)을 $h|_R$에 쓰면 됩니다.
:::

## 확인 질문

:::check[부피가 $4$인 비퇴화 닫힌 상자 위의 연속함수에서 상합과 하합의 차가 $\tfrac{1}{100}$ 이하인 분할을 (2)로 얻으려면 어떤 $\varepsilon$에 (2)를 쓰면 되는가?]
$\varepsilon = \tfrac{1}{400}$이면 됩니다. (2)의 결론은 $U(\mathbf{P}, f) - L(\mathbf{P}, f) \le \varepsilon \cdot 4$이고, $\tfrac{1}{400} \cdot 4 = \tfrac{1}{100}$입니다. 메시가 그 $\delta$보다 작은 분할은 [[darboux-sums-and-mesh-on-a-box|메시와 상자 위의 다르부 합]]의 (5)의 (iii)에 의해 있습니다.
:::

:::check[$f$가 값이 $k$인 상수함수이면 (3)의 $N$으로 무엇을 잡을 수 있는가?]
$N = 1$입니다. 상수함수는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 (6)에 의해 모든 분할의 모든 작은 상자에서 $m_\alpha = M_\alpha = k$이므로, 모든 균등 분할에서 $M_\alpha - m_\alpha = 0 \le \varepsilon$이고 상합과 하합의 차도 $0$입니다.
:::
