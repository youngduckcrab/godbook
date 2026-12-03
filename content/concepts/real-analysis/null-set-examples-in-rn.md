---
title: ℝⁿ 의 영집합의 예
title_en: Examples of Null Sets in ℝⁿ
aliases: [대각선은 영집합, 유리수 좌표의 점은 조르당 가측이 아니다, 영집합이지만 부피가 0 이 아닌 집합, examples of null sets in R^n, rational points are not Jordan measurable]
kind: proposition
field: real-analysis
msc: ["28A75", "26B15"]
level: undergrad
summary: "ℝ² 의 대각선의 선분은 부피가 0 이므로 영집합이고, 대각선 전체는 유계가 아니어서 부피가 0 이 아니지만 선분들의 상자 덮개열을 식으로 모아 영집합임을 보인다. 단위 정사각형 안의 두 좌표가 모두 유리수인 점의 집합은 영집합이지만 경계가 정사각형 전체이므로 조르당 가측이 아니고 부피도 0 이 아니다."
requires: [set, subset, set-operations, function, natural-numbers-are-infinite, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, rational-and-irrational-numbers, rationals-are-dense, triangle-inequality, derivative-and-monotonicity, monotone-implies-integrable, real-function-space, euclidean-metric-on-rn, open-ball, closed-set, interior-and-closure, closure-in-a-metric-space, boundary, boundary-closure-and-cluster-points, rn-identifications-and-concatenation, closed-box-in-rn, set-of-content-zero, heine-borel-in-rn, graph-of-integrable-function-has-content-zero, jordan-measurable-set, null-set-in-rn, null-sets-and-content-zero, consequences-of-the-lebesgue-criterion-in-rn]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.3.2 소절, Example 10.3.3 (p.110), Example 10.3.5 (p.111); 10.3.4 소절, Exercise 10.3.5, Exercise 10.3.7 (p.115); 10.5.4 소절, Exercise 10.5.5 (p.127); 10.1.6 소절, Exercise 10.1.11 (p.102)"
    checked: original
    note: "(2)는 출처 Example 10.3.5(p.111)와 같은 발상이다. 출처는 초평면 P = {x : x_k = c} 를 |x_j| ≤ s 로 자른 P_s 로 나눠 각각이 measure zero 임을 보이고 'a countable union of measure zero sets is of measure zero'(Proposition 10.3.4)로 끝맺는다. 이 항목은 대각선을 −i ≤ t ≤ i 로 자른 선분 L_i 로 나누고, 각 L_i 의 상자 덮개열을 '영집합과 부피가 0 인 집합'의 (1)이 L_i 만으로 정하는 것으로 두어 'ℝⁿ 의 영집합'의 (4)(상자 덮개열의 족이 주어진 합집합)를 쓴다. 출처 Exercise 10.3.7(p.115)은 열린집합 U ⊂ ℝⁿ 위의 연속미분가능한 함수의 그래프가 measure zero 라는 것을 보이라고 한다. (2)의 대각선은 값이 g(t) = t 인 ℝ 위의 함수 g 의 그래프를 ℝ² 에 옮긴 것으로 그 한 경우이다. (3)의 A 가 영집합이라는 것은 출처 Example 10.3.3(p.110, ℚⁿ 은 measure zero)의 n = 2 인 경우의 부분집합이고, 폐포가 큰 영집합이라는 점에서 출처 Exercise 10.3.5(p.115, 폐포가 ℝⁿ 인 measure zero 집합을 찾아라)와 같은 발상이다. (3)의 A 는 출처 Exercise 10.5.5 (c)(p.127, 유계인 Jordan measurable 집합 S 와 유계인 measure zero 집합 T 로서 T 도 S \\ T 도 Jordan measurable 이 아닌 것을 만들어라)에서 S = R_0 으로 둘 때 T 의 한 답이다. Exercise 10.1.11 의 (a)(p.102)는 [0, 1] × [0, 1] 위에서 x = y 이면 1, 아니면 0 인 함수의 적분을 구하라고 하고, 그 함수는 (1)의 L_0 의 지시함수이다. 같은 연습문제의 (b)는 x 나 y 가 유리수이면 1 인 함수가 적분가능하지 않음을 보이라고 하고, 확인 질문 '(3)의 $A$의 지시함수를 $R_0$ 위에서 적분하려 하면 무엇이 일어나는가?'는 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Lebl Ex 10.5.5 (c) 원문 대조, 영집합 밖 부등식의 하합 논법과 {f > 0} ⊆ D_f 를 경계 경우로 확인). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$, 닫힌 상자, 비퇴화, 부피는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 전단사 $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$와 점의 표기 $(a, b) = \varphi(a, b)$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (3)의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조르당 가측은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이며, $\mathbb{R}^2$의 영집합과 상자 덮개열은 [[null-set-in-rn|ℝⁿ 의 영집합]]의 것이다. $\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 주고, 폐포 $\overline{A}$, 내부 $\operatorname{Int} A$, 경계 $\partial A$는 [[interior-and-closure]]와 [[boundary|경계]]의 것이다. 유리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다.

다음이 성립한다.

1. (대각선의 선분) $L_0 = \{\varphi(t, t) : 0 \le t \le 1\}$은 $\mathbb{R}^2$에서 부피가 $0$이고, 따라서 $\mathbb{R}^2$의 영집합이다.
2. (대각선 전체) $L = \{x \in \mathbb{R}^2 : x_1 = x_2\}$는 $\mathbb{R}^2$의 영집합이지만 부피가 $0$이 아니다. 더 자세히,
   - (i) 자연수 $i$마다 $L_i = \{\varphi(t, t) : -i \le t \le i\}$는 부피가 $0$이고, $L$은 $(L_i)$의 합집합 $\bigcup_{i=1}^{\infty} L_i$이다.
   - (ii) 자연수 $i$, $k$에 대하여, [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (1)이 $E = L_i$로 정하는 $L_i$의 상자 덮개열의 $k$번째 항을 $B(i, k)$라 하자. 그러면 함수 $B : \mathbb{N} \times \mathbb{N} \to \mathscr{P}(\mathbb{R}^2)$로 [[null-set-in-rn|ℝⁿ 의 영집합]]의 (4)가 정하는 닫힌 상자열은 총부피가 $1$ 이하인 $L$의 상자 덮개열이다.
   - (iii) $L$은 유계가 아니고, 따라서 부피가 $0$이 아니다.
3. (유리수 좌표의 점) $R_0$를 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자라 하고
   $$
   \begin{aligned}
   A = \{&x \in R_0 : x_1 \text{과 } x_2 \text{가} \\
   &\text{둘 다 유리수}\}
   \end{aligned}
   $$
   로 두자. $A$는 $\mathbb{R}^2$의 영집합이고, $\operatorname{Int} A = \emptyset$, $\overline{A} = R_0$, $\partial A = R_0$이다. 따라서 $A$는 유계이지만 조르당 가측이 아니고, 부피가 $0$도 아니다.
:::

:::english
$\mathbb{R}^2$, closed boxes, nondegeneracy and volume are as in the entry on closed boxes in $\mathbb{R}^n$, and the bijection $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$ and the notation $(a, b) = \varphi(a, b)$ for points are as in (3) of the entry on identifications with $\mathbb{R}^1$, $\mathbb{R}^2$. Sets of content zero, Jordan measurability, null sets in $\mathbb{R}^2$ and box cover sequences are as in the corresponding entries. $\mathbb{R}^2$ carries the euclidean metric and its metric topology, and the closure $\overline{A}$, the interior $\operatorname{Int} A$ and the boundary $\partial A$ are as in the corresponding entries. Rational numbers are as in the entry on rational and irrational numbers.

The following hold.

1. (A segment of the diagonal) $L_0 = \{\varphi(t, t) : 0 \le t \le 1\}$ has content zero in $\mathbb{R}^2$, and hence is a null set in $\mathbb{R}^2$.
2. (The whole diagonal) $L = \{x \in \mathbb{R}^2 : x_1 = x_2\}$ is a null set in $\mathbb{R}^2$ but does not have content zero. More precisely,
   - (i) for each natural number $i$, $L_i = \{\varphi(t, t) : -i \le t \le i\}$ has content zero, and $L$ is the union $\bigcup_{i=1}^{\infty} L_i$ of $(L_i)$;
   - (ii) for natural numbers $i$, $k$, let $B(i, k)$ be the $k$-th term of the box cover sequence of $L_i$ determined by (1) of the entry on null sets and content zero with $E = L_i$. Then the sequence of closed boxes determined by (4) of the entry on null sets in $\mathbb{R}^n$ from the function $B : \mathbb{N} \times \mathbb{N} \to \mathscr{P}(\mathbb{R}^2)$ is a box cover sequence of $L$ with total volume at most $1$;
   - (iii) $L$ is not bounded, and hence does not have content zero.
3. (Points with rational coordinates) Let $R_0$ be the closed box determined by $(0, 0)$ and $(1, 1)$, and put
   $$
   \begin{aligned}
   A = \{&x \in R_0 : x_1 \text{ and } x_2 \\
   &\text{are both rational}\}.
   \end{aligned}
   $$
   Then $A$ is a null set in $\mathbb{R}^2$, $\operatorname{Int} A = \emptyset$, $\overline{A} = R_0$ and $\partial A = R_0$. Hence $A$ is bounded but not Jordan measurable, and does not have content zero.
:::

## 직관

세 예는 영집합, 부피가 $0$인 집합, 조르당 가측 집합이 어떻게 갈리는지를 보여 줍니다.

대각선의 선분 $L_0$은 콤팩트이고 얇으므로 두 뜻에서 모두 작습니다. 유한 개의 정사각형으로 넓이의 합을 얼마든지 작게 덮을 수 있습니다.

대각선 전체 $L$도 똑같이 얇지만 끝없이 뻗어 있습니다. 유한 개의 상자는 유계인 집합만 덮을 수 있으므로 $L$은 부피가 $0$일 수 없습니다. 그러나 상자 덮개열은 끝없이 이어지는 열이므로 $L$을 조각 $L_1, L_2, \dots$로 나눠, $i$번째 조각에 넓이 $(1/2)^i$쯤의 덮개를 쓰면 넓이의 합이 유한하게 덮입니다. 콤팩트 집합에서는 두 개념이 같다는 [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (2)에서 콤팩트를 뺄 수 없다는 것을 이 예가 보여 줍니다.

$A$는 유계이고 그 점들을 한 줄로 늘어놓을 수 있어 영집합이지만, 정사각형의 어디에나 촘촘히 흩어져 있습니다. 그래서 $A$에 닿는 작은 정사각형은 분할의 모든 작은 정사각형이고, $A$ 안에 통째로 드는 것은 하나도 없습니다. 상합은 늘 $1$, 하합은 늘 $0$이므로 지시함수가 적분가능하지 않습니다. (3)은 이것을 경계로 말합니다. $A$의 경계는 정사각형 전체이고, 정사각형은 영집합이 아닙니다.

## 증명

:::proof
"상자 ($n$)", "부피 0 ($n$)", "그래프 ($n$)", "영집합 ($n$)", "영과 부피 ($n$)", "따름 ($n$)", "대응 ($n$)"은 각각 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]], [[set-of-content-zero|부피가 0 인 집합]], [[graph-of-integrable-function-has-content-zero|적분가능한 함수의 그래프는 부피가 0]], [[null-set-in-rn|ℝⁿ 의 영집합]], [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]], [[consequences-of-the-lebesgue-criterion-in-rn|리만–르베그 판정의 따름]], [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 번호이다. 대응 (3)에 의해 $\varphi(a, b)$는 $1$에서의 값이 $a$, $2$에서의 값이 $b$인 $\mathbb{R}^2$의 점이고, $\mathbb{R}^2$의 모든 점 $x$는 $x = \varphi(x_1, x_2)$이다.

**1과 2의 (i)의 증명.** $a < b$인 실수 $a$, $b$에 대하여 $g(t) = t$로 정한 $g : [a, b] \to \mathbb{R}$는 $s \le t$이면 $g(s) \le g(t)$이므로 단조증가이고([[derivative-and-monotonicity|도함수와 증가·감소]]), [[monotone-implies-integrable|단조함수의 적분가능성]]의 (4)에 의해 리만 적분가능하다. 그래프 (3)에 의해 $\{\varphi(t, g(t)) : a \le t \le b\} = \{\varphi(t, t) : a \le t \le b\}$는 $\mathbb{R}^2$에서 부피가 $0$이다. $a = 0$, $b = 1$이면 이것이 $L_0$이고, $a = -i$, $b = i$이면 이것이 $L_i$이다. $L_0$은 영과 부피 (1)에 의해 $\mathbb{R}^2$의 영집합이다.

$L = \bigcup_{i=1}^{\infty} L_i$임을 보이자. $\varphi(t, t)$의 두 성분은 모두 $t$이므로 모든 $i$에서 $L_i \subseteq L$이다. 거꾸로 $x \in L$이면 $t = x_1 = x_2$로 두어 $x = \varphi(t, t)$이고, [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $|t| < i$인 자연수 $i$가 있으며, [[absolute-value]]의 (7)에 의해 $-i \le t \le i$이므로 $x \in L_i$이다.

**2의 (ii)의 증명.** 자연수 $i$마다 $L_i$는 부피가 $0$이므로, 영과 부피 (1)의 (i)–(iii)이 $L_i$만으로 총부피 $1$ 이하의 $L_i$의 상자 덮개열을 정한다. 그 $k$번째 항이 $B(i, k)$이므로 $B$는 $\mathbb{N} \times \mathbb{N}$에서 $\mathscr{P}(\mathbb{R}^2)$로의 함수이고, 모든 $i$, $k$에서 $B(i, k)$는 닫힌 상자이며, 각 $i$에서 $k$번째 항이 $B(i, k)$인 닫힌 상자열은 $L_i$의 상자 덮개열이다. 그래서 영집합 (4)의 가정이 모두 성립하고, 그 (4)에 의해 정해지는 닫힌 상자열은 총부피가 $1$ 이하인 $\bigcup_{i=1}^{\infty} L_i = L$의 상자 덮개열이다. 따라서 $L$은 $\mathbb{R}^2$의 영집합이다.

**2의 (iii)의 증명.** $L$이 유계라 하면 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에 의해 $L \subseteq Q_2(r)$인 실수 $r > 0$이 있고, 상자 (6)과 상자 (1)에 의해 $Q_2(r)$의 점의 첫째 성분은 $r$ 이하이다. 점 $\varphi(r + 1, r + 1)$은 $L$에 들고 첫째 성분이 $r + 1 > r$이므로 모순이다. 그래서 $L$은 유계가 아니다. 부피 0 (3)의 (i)에 의해 부피가 $0$인 집합은 유계이므로 $L$은 부피가 $0$이 아니다.

**3의 증명.** $A$는 두 성분이 모두 유리수인 점 전체의 집합의 부분집합이므로, 영집합 (3)의 (iii)과 (2)에 의해 $\mathbb{R}^2$의 영집합이다. 영과 부피 (3)의 (ii)에 의해 $\operatorname{Int} A = \emptyset$이다.

$\overline{A} = R_0$임을 보이자. $R_0$는 상자 (3)에 의해 거리공간 $\mathbb{R}^2$의 닫힌집합이고 [[closed-set]]의 (6)에 의해 거리위상의 닫힌집합이며, $A \subseteq R_0$이므로 [[interior-and-closure]]의 (2)에 의해 $\overline{A} \subseteq R_0$이다. 거꾸로 $y \in R_0$이고 $\rho$가 양수라 하자. $u$를 $\rho$와 $1$ 가운데 작은 것의 $1/2$로 두고, $k = 1, 2$마다 $y_k \le 1/2$이면 $y_k < q_k < y_k + u$, $y_k > 1/2$이면 $y_k - u < q_k < y_k$인 유리수 $q_k$를 잡는다([[rationals-are-dense]]의 (2)). 상자 (1)에 의해 $0 \le y_k \le 1$이고 $u \le 1/2$이므로 어느 경우에도 $0 \le q_k \le 1$이고 $|q_k - y_k| < u$이다. 그래서 $z = \varphi(q_1, q_2)$는 $A$의 원소이고, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
\lVert z - y \rVert &\le |q_1 - y_1| + |q_2 - y_2| \\
&< 2u \le \rho
\end{aligned}
$$
이다. 곧 모든 양수 $\rho$에서 $B(y, \rho) \cap A \ne \emptyset$이고, [[closure-in-a-metric-space|거리공간의 폐포·내부·경계]]의 (1)에 의해 $y \in \overline{A}$이다. 따라서 $R_0 \subseteq \overline{A}$이고 $\overline{A} = R_0$이다.

[[boundary-closure-and-cluster-points|경계와 폐포]]의 (3)에 의해 $\partial A = \overline{A} - \operatorname{Int} A = R_0 - \emptyset = R_0$이다. $A \subseteq R_0$이고 $R_0$는 유계이므로([[heine-borel-in-rn]]의 (2)와 상자 (6)) $A$는 유계이다. $R_0$는 비퇴화 닫힌 상자이므로 영과 부피 (3)에 의해 $\mathbb{R}^2$의 영집합이 아니고, 따름 (1)에 의해 $A$는 조르당 가측이 아니다. $A$가 부피가 $0$이라면 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3)에 의해 조르당 가측이어야 하므로, $A$는 부피가 $0$이 아니다.
:::

## 확인 질문

:::check[(2)의 $L$은 닫힌집합인가? 그렇다면 영과 부피 (2)와 어긋나지 않는가?]
$L$은 닫힌집합입니다. $y \in \mathbb{R}^2 - L$이면 $\rho = |y_1 - y_2|/2$는 양수이고, $\lVert z - y \rVert < \rho$인 점 $z$는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (i)에 의해 $|z_1 - y_1| < \rho$, $|z_2 - y_2| < \rho$를 만족하므로 [[triangle-inequality|삼각부등식]]에 의해
$$
\begin{aligned}
|z_1 - z_2| &\ge |y_1 - y_2| \\
&\quad - |z_1 - y_1| - |z_2 - y_2| \\
&> 2\rho - 2\rho = 0
\end{aligned}
$$
이고 $z \notin L$입니다. 그래서 $\mathbb{R}^2 - L$은 열린집합입니다. 그래도 어긋나지 않습니다. [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (2)는 콤팩트 집합에 대한 것이고, $L$은 닫혀 있지만 유계가 아니므로 콤팩트가 아닙니다.
:::

:::check[(3)의 $A$의 지시함수를 $R_0$ 위에서 적분하려 하면 무엇이 일어나는가?]
$R_0$의 어느 분할에서나 작은 상자는 비퇴화이므로 그 내부는 공집합이 아닌 열린집합이고, $\overline{A} = R_0$에 의해 그 내부가 $A$의 점을 품습니다. 또 작은 상자가 $A$에 통째로 든다면 그 내부가 $\operatorname{Int} A = \emptyset$에 들어야 하므로, 어느 작은 상자도 $A$에 통째로 들지 않습니다. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (2)에 의해 하합은 $0$, 상합은 모든 작은 상자의 부피의 합인 $1$입니다. 상합과 하합의 차가 늘 $1$이므로 지시함수는 적분가능하지 않고, 이것이 (3)의 "조르당 가측이 아니다"를 다르부 합으로 본 것입니다.
:::
