---
title: 상자 위의 반복 적분
title_en: Iterated Integrals on a Box
aliases: [좌표 맞바꾸기, 적분 순서 바꾸기, 단면 적분의 연속, iterated integrals on a box, coordinate swap, order of integration]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "이어 붙인 상자 R ⌢ S 위의 연속함수에 대하여 한쪽 변수로 적분한 함수가 연속이고 두 순서의 반복 적분이 모두 원래 적분과 같다는 것, 두 좌표를 맞바꾸는 사상이 닫힌 상자를 같은 부피의 닫힌 상자로, 분할을 분할로 보내고 다르부 합과 적분을 바꾸지 않으며 부피가 0 인 집합을 부피가 0 인 집합으로 보낸다는 것, 그리고 연속함수의 적분을 마지막 좌표 하나에 대한 1차원 적분을 먼저 하여 구할 수 있다는 것을 증명한다."
requires: [set, subset, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, real-function-space, sum-over-a-finite-set, finite-product-of-reals, linear-map, metric-space-examples, continuous-map, continuity-in-metric-spaces, compact-metric-space-sequences, uniformly-continuous-map, continuous-on-compact-is-uniformly-continuous, euclidean-metric-on-rn, rn-identifications-and-concatenation, closed-box-in-rn, partition-of-an-interval, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, linearity-and-monotonicity-on-a-box, set-of-content-zero, fubini-theorem-on-a-box, riemann-integral, antiderivative-and-integral-of-power, linearity-of-the-integral, interval, continuity-of-maps-into-rn]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.2절 Iterated integrals and the Fubini theorem, Theorem 10.2.3 뒤의 따름 문단 (p.106)"
    checked: original
    note: "출처는 푸비니 정리를 되풀이하면 닫힌 직사각형 [a_1, b_1] × ⋯ × [a_n, b_n] 위의 연속함수의 적분이 x_n 부터 x_1 까지의 n 번의 1차원 적분과 같다고 적고, 'We may switch the order of integration to any order we please' 라고 덧붙인다. 증명은 적지 않는다. 이 항목의 (4)가 마지막 좌표 하나에 대한 꼴이고, 순서를 바꾸는 근거는 (3)(좌표 맞바꾸기)이다. 단면 적분의 연속 (1)은 출처의 이 문단이 '연속이면 중간의 함수들이 적분가능하다'는 데에 말없이 쓰는 사실이다."
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, Theorem 7.2.4, 순서를 바꾸는 문단, Theorem 7.2.5, Example 7.2.5, trench_real_analysis.tex:33454–33582; Example 7.2.1, trench_real_analysis.tex:33084–33106; 7.2절 연습문제 3, trench_real_analysis.tex:34073–34079"
    checked: original
    note: "Trench 의 Theorem 7.2.4 는 앞 좌표부터 하나씩 적분하는 반복 적분을 n 에 대한 귀납으로 증명하고, 그 뒤 문단은 다른 순서를 'by renaming the variables' 로 얻는다고 적으며, Theorem 7.2.5 는 연속함수의 적분을 n! 가지 순서 어느 것으로도 구할 수 있다고 진술한다. Example 7.2.5 는 세 변수의 여섯 순서를 적는다. 이 항목은 '변수 이름 바꾸기'를 두 좌표를 맞바꾸는 사상 τ_{j,k} 로 하여 (3)에서 다르부 합과 적분이 바뀌지 않는다는 것을 증명한다. 확인 질문 '(3)의 $\\tau_{1,3}$으로 $(0, 0, 0)$과 $(1, 2, 3)$이 정하는 상자를 옮기면 어떤 상자가 되는가?' 는 좌표의 자리를 바꾼다는 점에서 Example 7.2.5 와 같은 발상이고, 확인 질문 '$R = \\{se_1 : 0 \\le s \\le 1\\}$, $S = \\{te_1 : 0 \\le t \\le 2\\}$ 위에서 $f(se_1 \\frown te_1) = s + t$이면 (1)의 $G$는 무엇인가?' 는 좌표의 일차식을 한 좌표씩 적분하는 Example 7.2.4(x + y + z)와 같은 발상이고, Example 7.2.1(tex:33084–33106)은 [0, 1] × [1, 2] 위의 x + y 에서 y 로 먼저 적분한 G(x) = x + 3/2 를 구하는 같은 계산이다. (1)의 단면 적분의 연속은 7.2절 연습문제 3(tex:34073–34079, [a, b] × [c, d] 위의 연속함수 f 에 대하여 F(y) = ∫_a^b f(x, y) dx 가 연속임을 보이라)의 n = m = 1 인 경우와 같은 결론이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(단면이 적분가능하지 않은 반례의 경계, 맞바꾸기 기호 σ → ω). 독립 검토 없음."
added: 2026-12-02
---

:::statement
$\mathbb{R}^N$의 닫힌 상자, 비퇴화, 부피 $\operatorname{vol}$, 이어 붙인 상자 $R \frown S$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, $x \frown y$와 $te_1$은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. 상자의 분할과 작은 상자, 다르부 합, 하적분·상적분, 리만 적분가능과 $\int_R f$는 [[partition-of-a-box|상자의 분할]], [[darboux-sums-on-a-box|상자 위의 다르부 합]], [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이고, 반복 적분은 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 것이며, 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이다. 상자와 그 부분집합에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 부분공간 거리를, $\mathbb{R}$에는 보통 거리를 준다. (1), (2)에서 $n$, $m$은 자연수, $R \subseteq \mathbb{R}^n$, $S \subseteq \mathbb{R}^m$은 비퇴화 닫힌 상자이고 $f : R \frown S \to \mathbb{R}$는 연속이다.

1. (단면 적분의 연속) $x$에서의 값이 $G(x) = \int_S f(x \frown y)\,dy$인 함수 $G : R \to \mathbb{R}$와 $y$에서의 값이 $H(y) = \int_R f(x \frown y)\,dx$인 함수 $H : S \to \mathbb{R}$가 정해진다. 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\lVert x - x' \rVert < \delta$인 $R$의 모든 점 $x$, $x'$에서 $|G(x) - G(x')| \le \varepsilon \operatorname{vol}(S)$이고, $\lVert y - y' \rVert < \delta$인 $S$의 모든 점 $y$, $y'$에서 $|H(y) - H(y')| \le \varepsilon \operatorname{vol}(R)$이다. 특히 $G$와 $H$는 연속이다.
2. (두 순서의 반복 적분) $G$와 $H$는 리만 적분가능하고
   $$
   \int_{R \frown S} f = \int_R G = \int_S H
   $$
   이다.
3. (좌표 맞바꾸기) $N \ge 2$인 자연수 $N$과 $j \ne k$인 $j, k \in \{1, \dots, N\}$에 대하여, $\{1, \dots, N\}$에서 자신으로의 함수 $\omega$를 $\omega(j) = k$, $\omega(k) = j$, 나머지 $i$에서 $\omega(i) = i$로 정하고, $x \in \mathbb{R}^N$에 $i$에서의 값이 $x_{\omega(i)}$인 점을 짝짓는 함수를 $\tau_{j,k} : \mathbb{R}^N \to \mathbb{R}^N$으로 쓴다(곧 $x$의 $j$번째와 $k$번째 좌표를 맞바꾼 점). $\tau = \tau_{j,k}$라 하자.
   - (i) $\tau$는 [[linear-map|선형사상]]이고 $\tau \circ \tau$는 항등함수이며, 따라서 전단사이다. 모든 $x, y \in \mathbb{R}^N$에서 $\lVert \tau(x) - \tau(y) \rVert = \lVert x - y \rVert$이다.
   - (ii) $T$가 $a$와 $b$가 정하는 닫힌 상자이면 $\tau(T)$는 $\tau(a)$와 $\tau(b)$가 정하는 닫힌 상자이고, 그 $i$번째 변의 길이는 $T$의 $\omega(i)$번째 변의 길이이며 $\operatorname{vol}(\tau(T)) = \operatorname{vol}(T)$이다. $\tau(T)$가 비퇴화인 것은 정확히 $T$가 비퇴화일 때이다.
   - (iii) $T$가 비퇴화이고 $\mathbf{P}$가 $T$의 분할이면, $i$에서의 값이 $P_{\omega(i)}$인 함수 $\tau\mathbf{P}$는 $\tau(T)$의 분할이고, $\alpha$에 $\alpha \circ \omega$를 짝짓는 함수는 $\Lambda(\mathbf{P})$에서 $\Lambda(\tau\mathbf{P})$로의 전단사이며, $\tau\mathbf{P}$의 $\alpha \circ \omega$번째 작은 상자는 $\tau(R_\alpha)$이다. $\tau(T)$의 모든 분할은 정확히 하나의 $\mathbf{P}$에 대하여 $\tau\mathbf{P}$이다.
   - (iv) $T$가 비퇴화이고 $h : \tau(T) \to \mathbb{R}$가 유계이면, $x$에서의 값이 $h(\tau(x))$인 함수 $h \circ \tau : T \to \mathbb{R}$는 유계이고, $T$의 모든 분할 $\mathbf{P}$에서 $L(\tau\mathbf{P}, h) = L(\mathbf{P}, h \circ \tau)$, $U(\tau\mathbf{P}, h) = U(\mathbf{P}, h \circ \tau)$이다. 두 함수의 하적분끼리, 상적분끼리 같고, $h$가 리만 적분가능한 것은 정확히 $h \circ \tau$가 리만 적분가능할 때이며 그때 $\int_{\tau(T)} h = \int_T h \circ \tau$이다.
   - (v) $E \subseteq \mathbb{R}^N$이 부피가 $0$이면 $\tau(E)$도 부피가 $0$이다.
4. (마지막 좌표 하나를 먼저) $N \ge 2$이고 $T \subseteq \mathbb{R}^N$이 비퇴화 닫힌 상자이며 $F : T \to \mathbb{R}$가 연속이라 하자. [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (7)에 의해 $T = R \frown S$인 $\mathbb{R}^{N-1}$의 비퇴화 닫힌 상자 $R$와 $\mathbb{R}^1$의 비퇴화 닫힌 상자 $S = \{te_1 : c \le t \le d\}$($c < d$)가 하나씩 있다. 그러면 $R$의 모든 $x$에서 $t$에서의 값이 $F(x \frown te_1)$인 함수 $[c, d] \to \mathbb{R}$는 [[riemann-integral|리만 적분가능]]하고, $x$에서의 값이 $\int_c^d F(x \frown te_1)\,dt$인 함수 $R \to \mathbb{R}$는 연속이며
   $$
   \begin{aligned}
   &\int_T F \\
   &\quad = \int_R \Bigl( \int_c^d F(x \frown te_1)\,dt \Bigr)\,dx
   \end{aligned}
   $$
   이다.
:::

:::english
Closed boxes in $\mathbb{R}^N$, nondegeneracy, the volume $\operatorname{vol}$ and concatenated boxes $R \frown S$ are as in the entry on closed boxes, and $x \frown y$ and $te_1$ are as in the entry on identifications and concatenation. Partitions of a box and subboxes, Darboux sums, lower and upper integrals, Riemann integrability and $\int_R f$ are as in the corresponding entries, iterated integrals are as in the entry on Fubini's theorem on a box, and sets of content zero are as in the corresponding entry. Boxes and their subsets carry the subspace metric of the euclidean metric, and $\mathbb{R}$ carries the standard metric. In (1), (2), $n$ and $m$ are natural numbers, $R \subseteq \mathbb{R}^n$ and $S \subseteq \mathbb{R}^m$ are nondegenerate closed boxes, and $f : R \frown S \to \mathbb{R}$ is continuous.

1. (Continuity of section integrals) The function $G : R \to \mathbb{R}$ with value $G(x) = \int_S f(x \frown y)\,dy$ at $x$ and the function $H : S \to \mathbb{R}$ with value $H(y) = \int_R f(x \frown y)\,dx$ at $y$ are defined. For every positive $\varepsilon$ there is a positive $\delta$ such that $|G(x) - G(x')| \le \varepsilon \operatorname{vol}(S)$ for all points $x$, $x'$ of $R$ with $\lVert x - x' \rVert < \delta$, and $|H(y) - H(y')| \le \varepsilon \operatorname{vol}(R)$ for all points $y$, $y'$ of $S$ with $\lVert y - y' \rVert < \delta$. In particular $G$ and $H$ are continuous.
2. (The two iterated integrals) $G$ and $H$ are Riemann integrable and
   $$
   \int_{R \frown S} f = \int_R G = \int_S H.
   $$
3. (Swapping coordinates) For a natural number $N \ge 2$ and $j, k \in \{1, \dots, N\}$ with $j \ne k$, define the function $\omega$ from $\{1, \dots, N\}$ to itself by $\omega(j) = k$, $\omega(k) = j$ and $\omega(i) = i$ for the other $i$, and write $\tau_{j,k} : \mathbb{R}^N \to \mathbb{R}^N$ for the function sending $x \in \mathbb{R}^N$ to the point whose value at $i$ is $x_{\omega(i)}$ (that is, $x$ with its $j$th and $k$th coordinates swapped). Let $\tau = \tau_{j,k}$.
   - (i) $\tau$ is a linear map and $\tau \circ \tau$ is the identity, so $\tau$ is a bijection. For all $x, y \in \mathbb{R}^N$, $\lVert \tau(x) - \tau(y) \rVert = \lVert x - y \rVert$.
   - (ii) If $T$ is the closed box determined by $a$ and $b$, then $\tau(T)$ is the closed box determined by $\tau(a)$ and $\tau(b)$; its $i$th side length is the $\omega(i)$th side length of $T$, and $\operatorname{vol}(\tau(T)) = \operatorname{vol}(T)$. $\tau(T)$ is nondegenerate exactly when $T$ is.
   - (iii) If $T$ is nondegenerate and $\mathbf{P}$ is a partition of $T$, then the function $\tau\mathbf{P}$ with value $P_{\omega(i)}$ at $i$ is a partition of $\tau(T)$, the function sending $\alpha$ to $\alpha \circ \omega$ is a bijection from $\Lambda(\mathbf{P})$ to $\Lambda(\tau\mathbf{P})$, and the $\alpha \circ \omega$th subbox of $\tau\mathbf{P}$ is $\tau(R_\alpha)$. Every partition of $\tau(T)$ is $\tau\mathbf{P}$ for exactly one $\mathbf{P}$.
   - (iv) If $T$ is nondegenerate and $h : \tau(T) \to \mathbb{R}$ is bounded, then the function $h \circ \tau : T \to \mathbb{R}$ with value $h(\tau(x))$ at $x$ is bounded, and for every partition $\mathbf{P}$ of $T$, $L(\tau\mathbf{P}, h) = L(\mathbf{P}, h \circ \tau)$ and $U(\tau\mathbf{P}, h) = U(\mathbf{P}, h \circ \tau)$. The lower integrals of the two functions agree, as do the upper integrals; $h$ is Riemann integrable exactly when $h \circ \tau$ is, and then $\int_{\tau(T)} h = \int_T h \circ \tau$.
   - (v) If $E \subseteq \mathbb{R}^N$ has content zero, then so does $\tau(E)$.
4. (The last coordinate first) Let $N \ge 2$, let $T \subseteq \mathbb{R}^N$ be a nondegenerate closed box, and let $F : T \to \mathbb{R}$ be continuous. By (7) of Fubini's theorem on a box there are unique nondegenerate closed boxes $R$ in $\mathbb{R}^{N-1}$ and $S = \{te_1 : c \le t \le d\}$ ($c < d$) in $\mathbb{R}^1$ with $T = R \frown S$. Then for every $x$ in $R$ the function $[c, d] \to \mathbb{R}$ with value $F(x \frown te_1)$ at $t$ is Riemann integrable, the function $R \to \mathbb{R}$ with value $\int_c^d F(x \frown te_1)\,dt$ at $x$ is continuous, and
   $$
   \begin{aligned}
   &\int_T F \\
   &\quad = \int_R \Bigl( \int_c^d F(x \frown te_1)\,dt \Bigr)\,dx.
   \end{aligned}
   $$
:::

## 직관

연속함수에서는 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 단면이 모두 적분가능하므로, 반복 적분을 바로 쓸 수 있습니다((2)). (1)은 한쪽 변수로 적분한 결과가 다른 변수에 대하여 연속으로 바뀐다는 것입니다. 상자 위의 연속함수는 고르게 연속이어서, $x$를 조금 움직이면 단면 전체가 한꺼번에 조금만 바뀌기 때문입니다. 그래서 그 결과를 다시 적분할 수 있고, 같은 일을 되풀이할 수 있습니다.

(3)은 "변수의 이름을 바꾸어도 적분은 같다"를 사상으로 적은 것입니다. 상자의 두 좌표를 맞바꾸면 상자는 변의 순서만 바뀐 상자가 되고, 분할과 작은 상자도 같은 방식으로 옮겨지며, 함수의 값의 범위는 작은 상자마다 그대로입니다. 비유하자면 서랍장의 가로 칸과 세로 칸의 번호표를 바꿔 다는 것과 같습니다. 비유가 맞는 곳은 "칸 하나하나는 그대로이고 이름만 바뀐다"는 점이고, 그래서 다르부 합이 같습니다. (4)와 함께 쓰면, 맞바꾼 뒤 원하는 좌표를 마지막 자리로 보내 그 좌표부터 적분할 수 있습니다.

## 증명

:::idea
(1)은 이어 붙인 상자 위의 고른 연속과 적분의 어림으로, (2)는 상자 위의 푸비니 정리로 바로 나온다. (3)은 좌표마다 자리만 바꾼 계산이다: 상자를 정하는 두 점, 분할의 축, 첨수 열을 모두 같은 $\omega$로 옮긴다.
:::

:::hint
(3)의 (ii): $y \in \tau(T)$인 것은 정확히 $\tau(y) \in T$일 때이다. 부피는 두 항의 자리를 바꾼 열의 곱이므로, 그 두 항을 끝으로 떼어 내 비교한다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn]], "대응 ($n$)"은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]], "상자 분할 ($n$)"은 [[partition-of-a-box]], "다르부 ($n$)"은 [[darboux-sums-on-a-box]], "적분 ($n$)"은 [[riemann-integral-on-a-box]], "푸비니 ($n$)"은 [[fubini-theorem-on-a-box]], "합 ($n$)"은 [[sum-over-a-finite-set]], "곱 ($n$)"은 [[finite-product-of-reals]], "순서 ($n$)"은 [[order-properties-of-reals]], "연속 ($n$)"은 [[continuity-in-metric-spaces]]의 번호이다. 함수는 값이 하나씩 정해지면 [[real-function-space]]의 (G)로 정해진다.

**1의 증명.** 푸비니 (5)에 의해 모든 $u_x$와 $w_y$(푸비니 항목의 이름)는 연속이고 리만 적분가능하므로 $G$와 $H$가 정해진다. 상자 (3), (8)에 의해 $R \frown S$는 $\mathbb{R}^{n+m}$의 콤팩트 부분집합이고, [[compact-metric-space-sequences]]의 (3)에 의해 부분공간 거리를 준 $R \frown S$는 콤팩트 거리공간이다. [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)에 의해 $f$는 [[uniformly-continuous-map]]의 뜻으로 고르게 연속이므로, 양수 $\varepsilon$에 대하여 $\lVert p - q \rVert < \delta$인 $R \frown S$의 모든 점 $p$, $q$에서 $|f(p) - f(q)| < \varepsilon$인 양수 $\delta$가 있다.

$x, x' \in R$이고 $\lVert x - x' \rVert < \delta$라 하자. $y \in S$이면 대응 (4)의 (viii)에 의해 $\lVert x \frown y - x' \frown y \rVert = \lVert x - x' \rVert < \delta$이므로 $|u_x(y) - u_{x'}(y)| < \varepsilon$이다. [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3)에 의해 $u_x - u_{x'}$는 적분가능하고 $G(x) - G(x') = \int_S (u_x - u_{x'})$이며, 적분 (3)에 의해 그 절댓값은 $\varepsilon \operatorname{vol}(S)$ 이하이다. $H$는 대응 (4)의 (viii)의 다른 등식 $\lVert x \frown y - x \frown y' \rVert = \lVert y - y' \rVert$로 같은 계산을 하면 된다: $\lVert y - y' \rVert < \delta$이면 모든 $x \in R$에서 $|w_y(x) - w_{y'}(x)| < \varepsilon$이고 $|H(y) - H(y')| \le \varepsilon \operatorname{vol}(R)$이다.

연속: $x \in R$와 양수 $\varepsilon'$이 주어지면 위의 결과를 $\varepsilon = \varepsilon' / (2\operatorname{vol}(S))$에 써서(상자 (2)의 (ii)에 의해 $0 < \operatorname{vol}(S)$) 얻은 $\delta$로 $\lVert x - x' \rVert < \delta$이면 $|G(x) - G(x')| \le \varepsilon'/2 < \varepsilon'$이다. 연속 (1)의 (c)와 (2)에 의해 $G$는 연속이고, $H$도 같다.

**2의 증명.** 푸비니 (5)의 마지막 문장에 의해 $f$와 모든 $u_x$, $w_y$는 리만 적분가능하고, 푸비니 (3)과 (4)의 (iii)에 의해 $G$, $H$는 리만 적분가능하며 $\int_R G = \int_S H = \int_{R \frown S} f$이다.

**3의 증명.** $\omega \circ \omega$는 항등함수이다: $\omega(\omega(j)) = \omega(k) = j$, $\omega(\omega(k)) = k$, 나머지는 그대로이다. 따라서 $\omega$는 전단사이다.

(i): $(\tau(\tau(x)))_i = (\tau(x))_{\omega(i)} = x_{\omega(\omega(i))} = x_i$이므로 $\tau \circ \tau$는 항등함수이고, 왼쪽·오른쪽 역함수가 자기 자신이므로 $\tau$는 전단사이다. $\mathbb{R}^N$의 합과 스칼라배는 자리마다 계산하므로 $(\tau(cx + y))_i = cx_{\omega(i)} + y_{\omega(i)}$이고 $\tau$는 선형사상이다. [[euclidean-metric-on-rn|유클리드 거리]]의 정의와 합 (2)의 (ii)에 의해 $\lVert \tau(x) - \tau(y) \rVert^2 = \sum_{i \in \{1, \dots, N\}} (x_{\omega(i)} - y_{\omega(i)})^2$이고, 합 (3)을 전단사 $\omega$에 쓰면 이것은 $\sum_i (x_i - y_i)^2 = \lVert x - y \rVert^2$이다. 두 노름은 $0$ 이상이므로 [[order-properties-of-reals]]의 (7)의 (iv)에 의해 같다.

(ii): $\tau \circ \tau$가 항등함수이므로 $y \in \tau(T)$인 것은 정확히 $\tau(y) \in T$일 때, 곧 모든 $i$에서 $a_i \le y_{\omega(i)} \le b_i$일 때이다. $i$를 $\omega(i)$로 바꿔 읽으면($\omega$는 전단사) 이것은 모든 $i$에서 $a_{\omega(i)} \le y_i \le b_{\omega(i)}$, 곧 $(\tau(a))_i \le y_i \le (\tau(b))_i$인 것과 같다. 따라서 $\tau(T)$는 $\tau(a)$와 $\tau(b)$가 정하는 닫힌 상자이고, $i$번째 변의 길이는 $b_{\omega(i)} - a_{\omega(i)}$이다. 비퇴화의 동치는 이 길이들이 모두 양수인 것이 $T$의 길이들이 모두 양수인 것과 같기 때문이다.

부피: $s_i = b_i - a_i$의 열과 $s'_i = s_{\omega(i)}$의 열의 곱이 같음을 보인다. $j < k$로 두어도 된다(맞바꾸는 함수는 $j$, $k$에 대하여 대칭이다). 곱 (6)을 $s$의 열에서 $k$번째 항에 쓰면 $s_1 \cdots s_N = (c_1 \cdots c_{N-1})\,s_k$이고, $c$는 $k$번째 항을 지운 열이며 그 $j$번째 항은 $s_j$이다. 다시 곱 (6)을 $c$의 $j$번째 항에 쓰면 $c_1 \cdots c_{N-1} = (e_1 \cdots e_{N-2})\,s_j$이고, $e$는 $s$에서 $j$, $k$번째 항을 지운 열이다. 같은 계산을 $s'$에 하면, $k$번째 항이 $s'_k = s_j$이고 그것을 지운 열의 $j$번째 항이 $s'_j = s_k$이며, 둘을 지운 열은 같은 $e$이므로 $s'_1 \cdots s'_N = (e_1 \cdots e_{N-2})\,s_k\,s_j$이다. 실수의 곱의 교환법칙에 의해 두 곱은 같다($N = 2$이면 $e$는 빈 열이고 그 곱은 $1$이다).

(iii): $(\tau(a))_i = a_{\omega(i)}$, $(\tau(b))_i = b_{\omega(i)}$이므로 $P_{\omega(i)}$는 $[(\tau(a))_i, (\tau(b))_i]$의 분할이고, $\tau\mathbf{P}$는 $\tau(T)$의 분할이다. 그 $i$번째 축의 점은 $t_{\omega(i), 0}, \dots, t_{\omega(i), \ell_{\omega(i)}}$이다([[partition-of-an-interval]]의 (1)에 의해 점은 집합만으로 정해진다). $\beta$가 $\Lambda(\tau\mathbf{P})$의 원소인 것은 정확히 모든 $i$에서 $1 \le \beta(i) \le \ell_{\omega(i)}$일 때이고, $i$를 $\omega(i)$로 바꿔 읽으면 이것은 $\beta \circ \omega$가 $\Lambda(\mathbf{P})$의 원소인 것과 같다($\omega \circ \omega$가 항등함수이므로 $(\beta \circ \omega)(i)$의 범위는 $\ell_i$이다). 따라서 $\alpha$를 $\alpha \circ \omega$로 보내는 함수와 $\beta$를 $\beta \circ \omega$로 보내는 함수는 서로의 역함수이고 전단사이다. $R_\alpha$는 $k$에서의 값이 $t_{k, \alpha(k) - 1}$, $t_{k, \alpha(k)}$인 두 점이 정하는 상자이므로 (ii)에 의해 $\tau(R_\alpha)$는 $i$에서의 값이 $t_{\omega(i), \alpha(\omega(i)) - 1}$, $t_{\omega(i), \alpha(\omega(i))}$인 두 점이 정하는 상자이고, 이것은 $\tau\mathbf{P}$의 $\alpha \circ \omega$번째 작은 상자이다. 끝으로 $\mathbf{P}'$이 $\tau(T)$의 분할이면 $i$에서의 값이 $P'_{\omega(i)}$인 $\mathbf{P}$가 $T$의 분할이고 $\tau\mathbf{P} = \mathbf{P}'$이며, $\tau\mathbf{P}$가 $\mathbf{P}$를 정하므로 그런 $\mathbf{P}$는 하나뿐이다.

(iv): $(h \circ \tau)(T) = h(\tau(T))$이므로 유계이다. $\alpha \in \Lambda(\mathbf{P})$이면 $(h \circ \tau)(R_\alpha) = h(\tau(R_\alpha))$이므로 $h \circ \tau$의 $R_\alpha$ 위의 하한·상한은 $h$의 $\tau(R_\alpha)$ 위의 하한·상한과 같고, (ii)에 의해 $\operatorname{vol}(\tau(R_\alpha)) = \operatorname{vol}(R_\alpha)$이다. (iii)의 전단사와 합 (3)으로 $\Lambda(\tau\mathbf{P})$ 위의 합을 $\Lambda(\mathbf{P})$ 위의 합으로 옮기면 $L(\tau\mathbf{P}, h) = L(\mathbf{P}, h \circ \tau)$이고 상합도 같다. (iii)에 의해 $\tau(T)$의 분할 전체와 $T$의 분할 전체가 $\mathbf{P}$를 $\tau\mathbf{P}$로 보내는 함수로 짝지어지므로 하합의 집합과 상합의 집합이 각각 같고, 따라서 하적분끼리, 상적분끼리 같다. 리만 적분가능의 정의에 의해 나머지가 나온다.

(v): 양수 $\varepsilon$에 대하여 부피의 합이 $\varepsilon$보다 작은 $E$의 유한 상자 덮개 $(B_i)_{i \in I}$가 있으면, (ii)에 의해 $(\tau(B_i))_{i \in I}$는 같은 부피의 닫힌 상자의 유한족이고 $\tau(E)$를 덮으며 부피의 합이 같다.

**4의 증명.** $x \in R$이면 $t$에서의 값이 $F(x \frown te_1)$인 함수는 푸비니 항목의 $u_x$에서 $te_1$에서의 값을 $t$에서의 값으로 읽은 것이다. 푸비니 (5)에 의해 $u_x$는 리만 적분가능하므로 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)에 의해 이 함수는 $[c, d]$ 위에서 리만 적분가능하고 $\int_S u_x = \int_c^d F(x \frown te_1)\,dt$이다. 따라서 $x$에서의 값이 이 적분인 함수는 (1)의 $G$이고 (1)에 의해 연속이며, (2)에 의해 $\int_T F = \int_R G$이다. $\blacksquare$
:::

## 예시와 반례

:::example[평면 상자의 두 좌표 맞바꾸기]
$\mathbb{R}^2$에서 $(0, 0)$과 $(1, 2)$가 정하는 상자 $T$에 $\tau = \tau_{1,2}$를 쓰면, (3)의 (ii)에 의해 $\tau(T)$는 $(0, 0)$과 $(2, 1)$이 정하는 상자이고 두 부피는 모두 $2$입니다. $h(p) = p_1$로 정한 $h : \tau(T) \to \mathbb{R}$(좌표 함수이므로 연속, [[continuity-of-maps-into-rn]]의 (4)의 (i))에 대하여 $h \circ \tau$는 $p$에서의 값이 $p_2$인 $T$ 위의 함수입니다. (3)의 (iv)에 의해 $\int_{\tau(T)} h = \int_T h \circ \tau$이고, 앞의 것은 "첫째 좌표가 $0$부터 $2$까지인 상자 위의 첫째 좌표의 적분", 뒤의 것은 "둘째 좌표가 $0$부터 $2$까지인 상자 위의 둘째 좌표의 적분"이어서 이름만 바뀐 같은 적분입니다.

(4)로 값을 구하면, $T = R \frown S$에서 $R = \{se_1 : 0 \le s \le 1\}$, $S = \{te_1 : 0 \le t \le 2\}$이고 $\int_0^2 t\,dt = 2$이므로([[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)) $\int_T h \circ \tau = \int_R 2 = 2\operatorname{vol}(R) = 2$입니다(상수함수의 적분은 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (6)).
:::

:::counterexample[연속이 아닌 함수의 단면 적분]
(1)의 연속은 $f$의 연속 없이는 성립하지 않을 수 있습니다. $R = \{se_1 : 0 \le s \le 1\}$, $S = \{te_1 : 0 \le t \le 1\}$ 위에서 $s \le \tfrac{1}{2}$이면 $f(se_1 \frown te_1) = 1$, $s > \tfrac{1}{2}$이면 $0$으로 둡시다. 모든 단면은 상수함수이므로 적분가능하고, $G(se_1)$은 $s \le \tfrac{1}{2}$이면 $\operatorname{vol}(S) = 1$, $s > \tfrac{1}{2}$이면 $0$입니다. $G$는 $\tfrac{1}{2}e_1$에서 연속이 아닙니다: $s > \tfrac{1}{2}$인 점은 $\tfrac{1}{2}e_1$에 얼마든지 가깝지만 $G$의 값의 차는 $1$입니다.
:::

## 확인 질문

:::check[(3)의 $\tau_{1,3}$으로 $(0, 0, 0)$과 $(1, 2, 3)$이 정하는 상자를 옮기면 어떤 상자가 되는가?]
$\tau_{1,3}$은 첫째와 셋째 좌표를 맞바꾸므로 $(0, 0, 0)$은 그대로이고 $(1, 2, 3)$은 $(3, 2, 1)$로 갑니다. (3)의 (ii)에 의해 옮긴 상자는 $(0, 0, 0)$과 $(3, 2, 1)$이 정하는 상자이고, 변의 길이는 $3, 2, 1$로 원래 $1, 2, 3$의 자리를 바꾼 것이며 부피는 둘 다 $6$입니다.
:::

:::check[$R = \{se_1 : 0 \le s \le 1\}$, $S = \{te_1 : 0 \le t \le 2\}$ 위에서 $f(se_1 \frown te_1) = s + t$이면 (1)의 $G$는 무엇인가?]
$f$는 좌표 함수의 합이므로 연속이고([[continuity-of-maps-into-rn]]의 (4)의 (i)과 (2)), $G(se_1) = \int_0^2 (s + t)\,dt = 2s + 2$입니다. 상수 $s$의 적분은 $2s$이고 $\int_0^2 t\,dt = 2$이기 때문입니다([[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3), [[linearity-of-the-integral|적분의 선형성]]의 (4)). (4)에서와 같이 $S$ 위의 적분은 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)로 $[0, 2]$ 위의 적분이 됩니다. $G$는 연속이고, (2)에 의해 $\int_{R \frown S} f = \int_0^1 (2s + 2)\,ds = 1 + 2 = 3$입니다.
:::
