---
title: 조르당 가측 집합과 부피
title_en: Jordan Measurable Sets and Volume
aliases: [조르당 가측, 조르당 부피, 조르당 내용, 집합의 부피, Jordan measurable, Jordan content, volume of a set]
kind: definition
field: real-analysis
msc: ["26B15", "28A75"]
level: undergrad
summary: "ℝⁿ 의 부분집합 S 를 품는 비퇴화 닫힌 상자 위에서 S 의 지시함수가 리만 적분가능하면 S 를 조르당 가측이라 하고, 그 적분을 S 의 부피 vol(S) 로 정한다. 상자를 고르는 방법에 따르지 않고, 지시함수의 하합과 상합은 S 안에 드는 작은 상자와 S 에 닿는 작은 상자의 부피의 합이다. 닫힌 상자의 부피와 같고, 부피가 0 인 집합은 정확히 부피가 0 인 조르당 가측 집합이며, S 가 조르당 가측인 것은 정확히 S 가 유계이고 경계가 부피 0 일 때이다."
requires: [set, subset, set-operations, function, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, finite-set, subset-of-finite-set, image-of-finite-set, sum-over-a-finite-set, indicator-function, metric-space-examples, open-ball, open-set-in-metric-space, topological-space, topology-examples, neighborhood, closed-set, interior-and-closure, boundary, boundary-closure-and-cluster-points, continuous-map, continuity-in-metric-spaces, compact-metric-closed-and-bounded, euclidean-metric-on-rn, heine-borel-in-rn, closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, integral-over-subboxes, subboxes-and-covering-boxes, set-of-content-zero, continuous-except-on-content-zero-is-integrable]
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.1 소절, closed rectangle 의 정의 (p.91); 10.5.1 소절, 지시함수와 Jordan measurable 의 정의, 𝑉(𝑆) 의 정의, Proposition 10.5.1 과 그 증명 (p.123); 10.1.6 소절 Exercises, Exercise 10.1.4, Exercise 10.1.10 (p.101)"
    checked: original
    note: "Lebl 은 유계 집합 S 가 S 를 품는 어떤 닫힌 직사각형 R 에서 χ_S 가 리만 적분가능하면 Jordan measurable 이라 하고, V(S) = ∫_R χ_S 를 S 의 n차원 부피라 한다. 이 항목은 그 정의를 따르되 기호를 2단원의 상자의 부피와 같은 vol 로 쓰고, (4)에서 닫힌 상자의 두 부피가 같음을 보인다. 출처는 상자에 따르지 않음을 R ∩ R′ 위의 적분을 거쳐 보이는데(Proposition 10.1.13 과 Exercise 10.1.7), R ∩ R′ 은 퇴화 상자일 수 있다(S 가 한 점이고 R, R′ 이 그 점에서만 만날 때). 출처는 10.1.1 소절(p.91)에서 닫힌 직사각형의 a_k = b_k 를 허락하므로 이 단계에 문제가 없지만 이 사이트는 비퇴화 상자에서만 적분하므로, (1)의 증명은 R 과 R′ 을 함께 품는 상자를 거친다. Proposition 10.5.1 은 조르당 가측 ⇔ ∂S 가 measure zero 로 진술하고, 증명은 χ_S 의 불연속점의 집합이 정확히 ∂S 라는 것을 보이고 'The proposition follows.'로 끝맺는다(10.4절의 리만–르베그 판정 Theorem 10.4.3 을 쓰는 것으로 읽힌다). 이 항목의 (5)는 measure zero 대신 부피가 0 인 집합으로 진술한 것이고 리만–르베그 판정을 쓰지 않는다. 출처의 증명이 'S 가 R 의 내부에 들게' R 을 잡는 것은 (5)의 증명에서도 같다. Exercise 10.1.10(p.101)은 닫힌 직사각형 R 의 지시함수가 닫힌 직사각형 S 위에서 적분가능함을 보이고 그 적분을 구하라고 하며(힌트는 S ∩ R 를 보라는 것), 이 항목의 (4)는 닫힌 상자의 부피에 대해 같은 계산을 진술한다. Exercise 10.1.4(p.101)는 한 변의 길이가 0 인 닫힌 직사각형 밖에서 0 인 유계함수의 적분이 0 이라는 것을 보이라고 하고, 예시 '한 변을 뺀 정사각형'이 χ_S = χ_B − χ_E 에서 퇴화 상자 E 의 몫이 0 이라는 것을 쓰는 것과 같은 발상이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Example 7.1.3, trench_real_analysis.tex:32077–32088; Definition 7.1.18, trench_real_analysis.tex:32336–32346; 7.3 Change of Variables in Multiple Integrals, 'Jordan Measurable Sets', Theorem 7.3.1 과 그 증명, trench_real_analysis.tex:34387–34498; 7.3절 연습문제 2, trench_real_analysis.tex:36192–36194"
    checked: original
    note: "Trench 는 특성함수를 ψ_S 로 쓰고, 유계 집합 S 에서 V(S) = ∫_S dX 가 있으면 Jordan measurable 이라 하며 V(S) 를 Jordan content 라 한다. Theorem 7.3.1 은 유계 집합 S 가 Jordan measurable 인 것은 정확히 ∂S 가 zero content 일 때라고 진술한다. 이 항목의 (5)가 그것이다. 그 증명의 식 (7.3.3), (7.3.4)는 ψ_S 의 상합이 S 와 만나는 작은 직사각형의 부피의 합이고 하합이 S 에 포함되는 것의 합이라는 것을 보인다. 이 항목의 (2)가 그것이다. 증명의 ⇒ 쪽(대우)은 'these subrectangles contain ∂S'(S 와도 S^c 와도 만나는 작은 직사각형들이 ∂S 를 덮는다)에 기대는데, R 의 테두리 위에 놓인 ∂S 의 점은 그런 작은 직사각형에 들지 않을 수 있다(반례 '상자 자신'). 이 항목의 증명은 S 의 폐포가 R 의 내부에 들도록 R 을 잡아 이 빈틈을 메운다. 7.3절 연습문제 2 는 zero content 인 것과 Jordan content 가 0 인 것이 같다는 것을 보이라고 한다. 이 항목의 (3)이 그것이다. 확인 질문 '$(0, 0)$과 $(1, 1)$ 두 점으로 이루어진 $\\mathbb{R}^2$의 부분집합은 조르당 가측인가? 그렇다면 부피는 얼마인가?'는 Example 7.1.3(유한 개의 점으로 된 집합은 zero content)에 (3)을 더한 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Trench Def 7.1.17 메모 원문 대조, 조르당 가측이 아닌 집합 위 영함수 경계 경우, 부분집합 위의 적분 (8) 추가). 독립 검토 없음."
added: 2026-12-03
---

:::statement
집합, 부분집합, 차집합은 [[set]], [[subset]], [[set-operations|집합의 연산]]의 것이고, 함수의 제한 $h|_A$는 [[adding-or-removing-an-element]]의 것이다. $n$은 자연수이고, $\mathbb{R}^n$, $x_k$, 닫힌 상자와 그것을 정하는 두 점, 부피 $\operatorname{vol}$, 비퇴화, 퇴화는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이다. 상자의 분할 $\mathbf{P}$, 첨수 열의 집합 $\Lambda(\mathbf{P})$, 작은 상자 $R_\alpha$는 [[partition-of-a-box|상자의 분할]]의 것이고, 유계, 다르부 합 $L(\mathbf{P}, h)$, $U(\mathbf{P}, h)$와 $m_\alpha$, $M_\alpha$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이며, 리만 적분가능과 $\int_R h$, 그리고 "$h$가 $R$에서 리만 적분가능하다"(정의역이 $R$보다 큰 함수 $h$의 제한 $h|_R$가 리만 적분가능하다는 뜻)는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조건을 단 합 $\sum_{\alpha \in \Lambda(\mathbf{P}),\ (\text{조건})}$은 [[subboxes-and-covering-boxes|작은 상자와 덮는 상자]]에서와 같이 그 조건을 만족하는 $\alpha \in \Lambda(\mathbf{P})$ 전체의 집합 위의 합([[sum-over-a-finite-set]])이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 주고, 내부 $\operatorname{Int}$, 폐포 $\overline{S}$, 경계 $\partial S$는 [[interior-and-closure]]와 [[boundary|경계]]의 것이며, 유계는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에서와 같이 거리공간의 유계이다. 아래에서 $S$, $T$는 $\mathbb{R}^n$의 부분집합이고, $\chi_S : \mathbb{R}^n \to \mathbb{R}$는 $\mathbb{R}^n$ 위의 $S$의 지시함수([[indicator-function|지시함수]])이다.

**조르당 가측 집합과 부피.** $S$가 **조르당 가측**(Jordan measurable)인 것은 정확히 $S \subseteq R$이고 $\chi_S$가 $R$에서 리만 적분가능한 비퇴화 닫힌 상자 $R$가 있을 때이다. 이때
$$
\operatorname{vol}(S) = \int_R \chi_S
$$
로 두고 $S$의 **부피**(volume)라 한다. (1)에 의해 이 값은 $R$를 고르는 방법에 따르지 않는다. 닫힌 상자 $B$는 (4)에 의해 조르당 가측이고 이 뜻의 $\operatorname{vol}(B)$가 상자의 부피와 같으므로, 두 뜻에 같은 기호를 쓴다.

다음이 성립한다.

1. (상자를 고르는 방법에 따르지 않음)
   - (i) $S$가 조르당 가측이면, $S \subseteq R'$인 모든 비퇴화 닫힌 상자 $R'$에서 $\chi_S$는 $R'$에서 리만 적분가능하고 $\int_{R'} \chi_S = \operatorname{vol}(S)$이다.
   - (ii) $S$가 조르당 가측이면 $S$는 유계이다.
   - (iii) $S$가 유계이면, $S$의 모든 점 $x$와 모든 $k$에서 $|x_k| \le r$인 실수 $r > 0$이 있다. 그런 $r$마다, 모든 자리의 값이 $-(r + 1)$인 점과 $r + 1$인 점이 정하는 닫힌 상자 $R$는 비퇴화이고 $\overline{S} \subseteq \operatorname{Int} R$이다.
2. (지시함수의 다르부 합) $R$가 비퇴화 닫힌 상자이고 $\mathbf{P}$가 $R$의 분할이라 하자. $\chi_S|_R$는 유계이고, $\alpha \in \Lambda(\mathbf{P})$마다 $\chi_S|_R$의 $m_\alpha$와 $M_\alpha$는 $R_\alpha \subseteq S$이면 둘 다 $1$, $R_\alpha \cap S = \emptyset$이면 둘 다 $0$, 그 밖의 경우에는 $m_\alpha = 0$, $M_\alpha = 1$이다. 따라서
   $$
   \begin{aligned}
   &L(\mathbf{P}, \chi_S|_R) \\
   &\quad = \sum_{\alpha \in \Lambda(\mathbf{P}),\ R_\alpha \subseteq S} \operatorname{vol}(R_\alpha), \\
   &U(\mathbf{P}, \chi_S|_R) \\
   &\quad = \sum_{\alpha \in \Lambda(\mathbf{P}),\ R_\alpha \cap S \ne \emptyset} \operatorname{vol}(R_\alpha)
   \end{aligned}
   $$
   이고, $U(\mathbf{P}, \chi_S|_R) - L(\mathbf{P}, \chi_S|_R)$는 $R_\alpha \cap S \ne \emptyset$이고 $R_\alpha \not\subseteq S$인 $\alpha \in \Lambda(\mathbf{P})$ 전체의 집합 위의 $\operatorname{vol}(R_\alpha)$의 합이다. $S$가 조르당 가측이고 $S \subseteq R$이면 $R$의 모든 분할 $\mathbf{P}$에서 $L(\mathbf{P}, \chi_S|_R) \le \operatorname{vol}(S) \le U(\mathbf{P}, \chi_S|_R)$이다.
3. (부피가 $0$인 집합) $S$가 부피가 $0$인 집합인 것은 정확히 $S$가 조르당 가측이고 $\operatorname{vol}(S) = 0$일 때이다. 특히 $\emptyset$은 조르당 가측이고 $\operatorname{vol}(\emptyset) = 0$이다.
4. (닫힌 상자) $\mathbb{R}^n$의 닫힌 상자 $B$는 퇴화여도 조르당 가측이고, 위의 정의에 의한 $\operatorname{vol}(B)$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 부피와 같다.
5. (경계로 하는 판정) $S$가 조르당 가측인 것은 정확히 $S$가 유계이고 $\partial S$가 부피가 $0$인 집합일 때이다.
6. (단조성) $S$와 $T$가 조르당 가측이고 $S \subseteq T$이면 $0 \le \operatorname{vol}(S) \le \operatorname{vol}(T)$이다.
:::

:::english
Sets, subsets, set differences and restrictions $h|_A$ are as in the corresponding entries. $n$ is a natural number; $\mathbb{R}^n$, $x_k$, closed boxes and the two points determining them, the volume $\operatorname{vol}$, nondegenerate and degenerate boxes are as in the entry on closed boxes in $\mathbb{R}^n$. Partitions $\mathbf{P}$ of a box, the set $\Lambda(\mathbf{P})$ of index sequences, subboxes $R_\alpha$, boundedness, the Darboux sums $L(\mathbf{P}, h)$, $U(\mathbf{P}, h)$ with $m_\alpha$, $M_\alpha$, Riemann integrability, $\int_R h$, and "$h$ is Riemann integrable on $R$" (meaning that the restriction $h|_R$ of a function $h$ defined on a larger set is Riemann integrable) are as in the corresponding entries. Sets of content zero are as in that entry, and a sum $\sum_{\alpha \in \Lambda(\mathbf{P}),\ (\text{condition})}$ is the sum over the set of all $\alpha \in \Lambda(\mathbf{P})$ satisfying the condition, as in the entry on subboxes and covering boxes. $\mathbb{R}^n$ carries the euclidean metric and its metric topology; the interior $\operatorname{Int}$, the closure $\overline{S}$ and the boundary $\partial S$ are as in the corresponding entries, and boundedness of a set is boundedness in the metric space. Below, $S$ and $T$ are subsets of $\mathbb{R}^n$, and $\chi_S : \mathbb{R}^n \to \mathbb{R}$ is the indicator function of $S$ on $\mathbb{R}^n$.

**Jordan measurable sets and volume.** $S$ is **Jordan measurable** exactly when there is a nondegenerate closed box $R$ with $S \subseteq R$ such that $\chi_S$ is Riemann integrable on $R$. Then we put
$$
\operatorname{vol}(S) = \int_R \chi_S
$$
and call it the **volume** of $S$. By (1) this value does not depend on the choice of $R$. A closed box $B$ is Jordan measurable by (4), and $\operatorname{vol}(B)$ in this sense equals the volume of the box, so the same symbol is used for both.

The following hold.

1. (Independence of the box)
   - (i) If $S$ is Jordan measurable, then for every nondegenerate closed box $R'$ with $S \subseteq R'$, $\chi_S$ is Riemann integrable on $R'$ and $\int_{R'} \chi_S = \operatorname{vol}(S)$.
   - (ii) If $S$ is Jordan measurable, then $S$ is bounded.
   - (iii) If $S$ is bounded, there is a real number $r > 0$ with $|x_k| \le r$ for every point $x$ of $S$ and every $k$. For every such $r$, the closed box $R$ determined by the point all of whose entries are $-(r + 1)$ and the point all of whose entries are $r + 1$ is nondegenerate and $\overline{S} \subseteq \operatorname{Int} R$.
2. (Darboux sums of the indicator function) Let $R$ be a nondegenerate closed box and $\mathbf{P}$ a partition of $R$. Then $\chi_S|_R$ is bounded, and for each $\alpha \in \Lambda(\mathbf{P})$ the numbers $m_\alpha$ and $M_\alpha$ of $\chi_S|_R$ are both $1$ if $R_\alpha \subseteq S$, both $0$ if $R_\alpha \cap S = \emptyset$, and $m_\alpha = 0$, $M_\alpha = 1$ otherwise. Hence
   $$
   \begin{aligned}
   &L(\mathbf{P}, \chi_S|_R) \\
   &\quad = \sum_{\alpha \in \Lambda(\mathbf{P}),\ R_\alpha \subseteq S} \operatorname{vol}(R_\alpha), \\
   &U(\mathbf{P}, \chi_S|_R) \\
   &\quad = \sum_{\alpha \in \Lambda(\mathbf{P}),\ R_\alpha \cap S \ne \emptyset} \operatorname{vol}(R_\alpha),
   \end{aligned}
   $$
   and $U(\mathbf{P}, \chi_S|_R) - L(\mathbf{P}, \chi_S|_R)$ is the sum of $\operatorname{vol}(R_\alpha)$ over the set of all $\alpha \in \Lambda(\mathbf{P})$ with $R_\alpha \cap S \ne \emptyset$ and $R_\alpha \not\subseteq S$. If $S$ is Jordan measurable and $S \subseteq R$, then $L(\mathbf{P}, \chi_S|_R) \le \operatorname{vol}(S) \le U(\mathbf{P}, \chi_S|_R)$ for every partition $\mathbf{P}$ of $R$.
3. (Sets of content zero) $S$ is a set of content zero exactly when $S$ is Jordan measurable and $\operatorname{vol}(S) = 0$. In particular $\emptyset$ is Jordan measurable and $\operatorname{vol}(\emptyset) = 0$.
4. (Closed boxes) A closed box $B$ in $\mathbb{R}^n$, degenerate or not, is Jordan measurable, and $\operatorname{vol}(B)$ in the sense above equals the volume of the box from the entry on closed boxes.
5. (Criterion by the boundary) $S$ is Jordan measurable exactly when $S$ is bounded and $\partial S$ is a set of content zero.
6. (Monotonicity) If $S$ and $T$ are Jordan measurable and $S \subseteq T$, then $0 \le \operatorname{vol}(S) \le \operatorname{vol}(T)$.
:::

## 직관

$S$를 큰 상자 $R$ 안에 놓고, $S$의 점에서 $1$, 나머지에서 $0$인 함수를 적분하면 "$S$가 차지하는 부피"가 나올 것이라는 생각이 이 정의입니다. 직사각형 위에서 값이 $1$인 함수의 적분이 그 넓이인 것과 같은 생각입니다.

다르부 합으로 읽으면 뜻이 더 분명합니다((2)). 분할의 작은 상자 가운데 $S$ 안에 통째로 드는 것들의 부피를 더하면 하합이 되고, $S$에 조금이라도 닿는 것들의 부피를 더하면 상합이 됩니다. 곧 하합은 $S$를 안쪽에서, 상합은 바깥쪽에서 작은 상자로 어림한 부피입니다. 둘의 차는 $S$에도 닿고 $S$ 밖의 점도 품는 작은 상자들, 곧 $S$의 가장자리에 걸친 작은 상자들의 부피의 합입니다.

그래서 조르당 가측이라는 것은 "가장자리에 걸친 작은 상자의 부피의 합을 얼마든지 작게 할 수 있다"는 것이고, 이것이 (5)의 "경계가 부피 $0$"과 같은 말입니다. 유계인 집합의 경계가 연속함수의 그래프 몇 조각처럼 얇으면 조르당 가측이고, 유리수 좌표의 점 전체처럼 경계가 두꺼우면 그렇지 않습니다. (3)은 이 정의가 4단원의 "부피가 $0$인 집합"과 어긋나지 않는다는 것을, (4)는 닫힌 상자의 부피와 어긋나지 않는다는 것을 말합니다.

## 증명

:::idea
(1)은 [[integral-over-subboxes|작은 상자 위의 적분]]의 (6)을 지시함수에 쓰는 것입니다. (2)는 작은 상자 위에서 지시함수가 갖는 값이 $\{1\}$, $\{0\}$, $\{0, 1\}$ 가운데 하나라는 것입니다. (3)과 (5)의 ⇐는 4단원의 두 판정으로 갑니다. (5)의 ⇒는 $S$의 폐포가 $R$의 내부에 들게 $R$를 잡은 뒤, 가장자리에 걸치지 않은 작은 상자만 지나는 $\partial S$의 점이 있으면 그 점의 근방이 $S$ 안이나 $S$ 밖에 통째로 든다는 것을 보입니다.
:::

:::hint
(5)의 ⇒에서 $x \in \partial S$를 품는 작은 상자가 모두 $S$ 안에 들거나 모두 $S$와 서로소이면, $x$를 품지 않는 작은 상자들의 합집합 $F$는 닫힌집합이고, $\operatorname{Int} R - F$는 $x$의 근방으로서 $x$를 품는 작은 상자들의 합집합에 포함됩니다.
:::

:::proof
"상자 ($n$)", "상자 분할 ($n$)", "다르부 ($n$)", "적분 ($n$)", "작은 상자 ($n$)", "부피 0 ($n$)", "부피 0 밖 ($n$)", "단조 ($n$)", "지시 ($n$)", "합 ($n$)"은 각각 [[closed-box-in-rn]], [[partition-of-a-box]], [[darboux-sums-on-a-box]], [[riemann-integral-on-a-box]], [[integral-over-subboxes]], [[set-of-content-zero]], [[continuous-except-on-content-zero-is-integrable]], [[linearity-and-monotonicity-on-a-box]], [[indicator-function]], [[sum-over-a-finite-set]]의 번호이다. "내부·폐포 ($n$)", "경계 ($n$)", "경계·폐포 ($n$)", "근방 ($n$)", "닫힌집합 ($n$)"은 [[interior-and-closure]], [[boundary]], [[boundary-closure-and-cluster-points|경계와 폐포]], [[neighborhood]], [[closed-set]]의 번호이다. 닫힌 상자는 상자 (3)에 의해 거리공간 $\mathbb{R}^n$의 닫힌집합이고, 닫힌집합 (6)에 의해 거리위상의 닫힌집합이다.

**1의 증명.** (i): 정의에 의해 $S \subseteq R$이고 $\chi_S$가 $R$에서 리만 적분가능한 비퇴화 닫힌 상자 $R$가 있다. $R'$이 $S \subseteq R'$인 비퇴화 닫힌 상자이면, 작은 상자 (6)을 $R_1 = R$, $R_2 = R'$, $D = \mathbb{R}^n$, $h = \chi_S$에 쓴다. 작은 상자 (6)의 $R_3$의 점 $x$가 $R \cap R'$에 들지 않으면 $S \subseteq R \cap R'$이므로 $x \notin S$이고, 지시 (1)에 의해 $\chi_S(x) = 0$이다. 그래서 작은 상자 (6)에 의해 $\chi_S$는 $R'$에서 리만 적분가능하고 $\int_{R'} \chi_S = \int_R \chi_S$이다. 특히 정의의 $\operatorname{vol}(S)$는 $R$를 고르는 방법에 따르지 않는다.

(ii): 정의의 $R$는 상자 (3)에 의해 콤팩트이고, [[heine-borel-in-rn]]의 (3)에 의해 유계이다. [[compact-metric-closed-and-bounded|거리공간의 유계]]의 (1)의 (i)에 의해 그 부분집합 $S$도 유계이다.

(iii): [[heine-borel-in-rn]]의 (2)에 의해 $S \subseteq Q_n(r)$인 실수 $r > 0$이 있고, 상자 (6)에 의해 $Q_n(r)$는 모든 자리의 값이 $-r$인 점과 $r$인 점이 정하는 닫힌 상자이다. 그래서 $x \in S$이면 모든 $k$에서 $-r \le x_k \le r$이고, [[absolute-value]]의 (7)에 의해 $|x_k| \le r$이다. 이제 그런 $r > 0$을 아무것이나 잡자. $-(r + 1) < r + 1$이므로 $R$는 비퇴화이다. $|x_k| \le r$인 점 $x$ 전체의 집합 $Q$는 (같은 (7)에 의해) 모든 자리의 값이 $-r$인 점과 $r$인 점이 정하는 닫힌 상자이므로 닫힌집합이고 $S \subseteq Q$이다. 내부·폐포 (2)에 의해 $\overline{S} \subseteq Q$이다. $x \in Q$이면 모든 $k$에서 $-(r + 1) < -r \le x_k \le r < r + 1$이므로 상자 (5)에 의해 $x \in \operatorname{Int} R$이다. 따라서 $\overline{S} \subseteq \operatorname{Int} R$이다.

**2의 증명.** 지시 (1)에 의해 $\chi_S|_R$의 값은 $0$이거나 $1$이고 모든 점에서 $|\chi_S(x)| \le 1$이므로, 다르부 (1)의 (iv)에 의해 $\chi_S|_R$는 유계이다. $\alpha \in \Lambda(\mathbf{P})$라 하자. 작은 상자 $R_\alpha$는 정의에 의해 닫힌 상자이고, 상자 (1)에 의해 그것을 정하는 점을 원소로 가지므로 공집합이 아니다. 그래서 $R_\alpha \subseteq S$와 $R_\alpha \cap S = \emptyset$이 함께 성립하지는 않는다.
- $R_\alpha \subseteq S$이면 집합 $\chi_S(R_\alpha)$는 $\{1\}$이고, 하한과 상한이 모두 $1$이다([[upper-bound-and-supremum]]).
- $R_\alpha \cap S = \emptyset$이면 $\chi_S(R_\alpha) = \{0\}$이고 $m_\alpha = M_\alpha = 0$이다.
- 그 밖의 경우에는 $y \in R_\alpha \cap S$와 $z \in R_\alpha - S$가 있으므로 $\chi_S(R_\alpha) = \{0, 1\}$이고, $m_\alpha = 0$, $M_\alpha = 1$이다.

$A_1$을 $R_\alpha \subseteq S$인 $\alpha$ 전체, $A_2$를 $R_\alpha \cap S \ne \emptyset$인 $\alpha$ 전체, $A_3$을 $R_\alpha \cap S \ne \emptyset$이고 $R_\alpha \not\subseteq S$인 $\alpha$ 전체의 집합이라 하자. $m_\alpha \operatorname{vol}(R_\alpha)$는 $\alpha \in A_1$이면 $\operatorname{vol}(R_\alpha)$이고 아니면 $0$이므로, 합 (5)의 (iii)(등호의 경우)에 의해 $L(\mathbf{P}, \chi_S|_R) = \sum_{\alpha \in A_1} \operatorname{vol}(R_\alpha)$이다. $M_\alpha$는 $\alpha \in A_2$일 때 정확히 $1$이고 아니면 $0$이므로 같은 까닭으로 상합의 식을 얻는다. 다르부 (5)에 의해 상합과 하합의 차는 $\sum_{\alpha \in \Lambda(\mathbf{P})} (M_\alpha - m_\alpha)\operatorname{vol}(R_\alpha)$이고, $M_\alpha - m_\alpha$는 $\alpha \in A_3$일 때 $1$, 아니면 $0$이므로 같은 까닭으로 $\sum_{\alpha \in A_3} \operatorname{vol}(R_\alpha)$이다.

$S$가 조르당 가측이고 $S \subseteq R$이면 (1)의 (i)에 의해 $\chi_S|_R$는 리만 적분가능하고 그 적분이 $\operatorname{vol}(S)$이므로, 적분 (2)에 의해 $L(\mathbf{P}, \chi_S|_R) \le \operatorname{vol}(S) \le U(\mathbf{P}, \chi_S|_R)$이다.

**3의 증명.** $S$가 부피가 $0$이라 하자. 부피 0 (3)의 (i)에 의해 $S$는 모든 자리의 값이 $-r$인 점과 $r$인 점이 정하는 비퇴화 닫힌 상자 $R_0$에 포함된다($r > 0$). $h = \chi_S|_{R_0}$로 두면, $R_0 - S$의 점에서 $h$의 값은 $0$이고 모든 점에서 $|h(p)| \le 1$이다(지시 (1)). 부피 0 밖 (2)를 $E = S$, $\beta = 1$에 쓰면 $h$는 리만 적분가능하고 $\int_{R_0} h = 0$이다. 그래서 $S$는 조르당 가측이고 $\operatorname{vol}(S) = 0$이다.

거꾸로 $S$가 조르당 가측이고 $\operatorname{vol}(S) = 0$이라 하자. 정의의 상자 $R$를 잡으면 $S \subseteq R$이다. $\varepsilon > 0$이라 하자. $\chi_S|_R$는 리만 적분가능하므로 그 상적분은 $\int_R \chi_S = 0$이고, 적분 (4)에 의해 $U(\mathbf{P}, \chi_S|_R) < 0 + \varepsilon$인 $R$의 분할 $\mathbf{P}$가 있다. (2)에 의해 이 상합은 $R_\alpha \cap S \ne \emptyset$인 $\alpha$ 전체의 집합 위의 $\operatorname{vol}(R_\alpha)$의 합이고, 이것은 [[set-of-content-zero|부피가 0 인 집합]]의 정의에서 $\sigma(\mathbf{P}, S)$로 쓴 수이다. 그래서 부피 0 (4)의 (iv)가 성립하고, 같은 (4)에 의해 $S$는 부피가 $0$이다.

$\emptyset$은 부피 0 (1)의 (ii)에 의해 부피가 $0$이므로, 방금 보인 것에 의해 조르당 가측이고 $\operatorname{vol}(\emptyset) = 0$이다.

**4의 증명.** $B$가 $a$와 $b$로 정해진다고 하자. 이 증명에서만 상자의 부피를 $\operatorname{vol}_{\square}(B)$로 쓴다. $B$가 비퇴화이면 $R = B$로 잡는다. 지시 (1)에 의해 $\chi_B|_B$는 값이 $1$인 상수함수이므로 적분 (6)에 의해 리만 적분가능하고 적분이 $1 \cdot \operatorname{vol}_{\square}(B)$이다. 그래서 $B$는 조르당 가측이고 정의의 부피가 $\operatorname{vol}_{\square}(B)$이다. $B$가 퇴화이면 부피 0 (1)의 (iv)에 의해 $B$는 부피가 $0$이므로, (3)에 의해 조르당 가측이고 정의의 부피는 $0$이다. 상자 (2)의 (ii)에 의해 $\operatorname{vol}_{\square}(B) = 0$이므로 두 값이 같다.

**5의 증명.** (⇐) $S$가 유계이고 $\partial S$가 부피가 $0$이라 하자. (1)의 (iii)의 상자 $R$를 잡으면 내부·폐포 (1)에 의해 $S \subseteq \overline{S} \subseteq \operatorname{Int} R \subseteq R$이다. $h = \chi_S|_R$로 두고, $R$에는 부분공간 거리([[metric-space-examples]]의 (3))를 준다. $x \in R - \partial S$이면 $h$가 $x$에서 연속임을 보이자. 경계 (2)에 의해 $U \subseteq S$이거나 $U \subseteq \mathbb{R}^n - S$인 $x$의 근방 $U$가 있고, 근방 (4)의 (b)에 의해 $B(x, \delta) \subseteq U$인 $\delta > 0$이 있다. $x \in U$이므로, $y \in B(x, \delta)$이면 $y$와 $x$는 둘 다 $S$에 들거나 둘 다 $S$에 들지 않고 $\chi_S(y) = \chi_S(x)$이다(지시 (1)). 그래서 모든 $\varepsilon > 0$에 대하여, $d(x, y) < \delta$인 모든 $y \in R$에서 $|h(y) - h(x)| = 0 < \varepsilon$이고, [[continuity-in-metric-spaces]]의 (1)에 의해 $h$는 $x$에서 연속이다. $h$는 (2)에 의해 유계이므로 부피 0 밖 (1)을 $E = \partial S$에 쓰면 $h$는 리만 적분가능하다. 따라서 $S$는 조르당 가측이다.

(⇒) $S$가 조르당 가측이라 하자. (1)의 (ii)에 의해 $S$는 유계이다. (1)의 (iii)의 상자 $R$를 잡으면 $\overline{S} \subseteq \operatorname{Int} R$이고, (1)의 (i)에 의해 $\chi_S|_R$는 리만 적분가능하다. 경계·폐포 (5)에 의해 $\overline{S} = S \cup \partial S$이므로 $\partial S \subseteq \operatorname{Int} R$이다. $\varepsilon > 0$이라 하자. 적분 (9)의 (i)에 의해 $U(\mathbf{P}, \chi_S|_R) - L(\mathbf{P}, \chi_S|_R) < \varepsilon$인 $R$의 분할 $\mathbf{P}$가 있다. (2)의 증명의 집합 $A_3$("$S$에 닿지만 $S$에 포함되지 않는 작은 상자"의 첨수 전체)을 쓰면, (2)에 의해 $\sum_{\alpha \in A_3} \operatorname{vol}(R_\alpha) < \varepsilon$이다. $A_3$은 유한집합 $\Lambda(\mathbf{P})$(상자 분할 (1)의 (iv))의 부분집합이므로 유한집합이고([[subset-of-finite-set]]의 (1)), $(R_\alpha)_{\alpha \in A_3}$은 닫힌 상자의 유한족이다. 그래서 $\partial S \subseteq \bigcup_{\alpha \in A_3} R_\alpha$임을 보이면, 이것이 부피의 합이 $\varepsilon$보다 작은 $\partial S$의 유한 상자 덮개이고, 모든 $\varepsilon$에서 이러하므로 $\partial S$는 부피가 $0$이다.

$x \in \partial S$라 하고, 어떤 $\alpha \in A_3$에서도 $x \notin R_\alpha$라고 하여 모순을 끌어낸다. $x \in \operatorname{Int} R \subseteq R$이므로, $x \in R_\alpha$인 $\alpha$ 전체의 집합 $A$는 상자 분할 (3)에 의해 공집합이 아니다. $\alpha \in A$이면 $\alpha \notin A_3$이므로 $R_\alpha \subseteq S$이거나 $R_\alpha \cap S = \emptyset$이다.
- $x \in S$이면, $\alpha \in A$에서 $x \in R_\alpha \cap S$이므로 $R_\alpha \cap S \ne \emptyset$이고, 따라서 $R_\alpha \subseteq S$이다.
- $x \notin S$이면, $\alpha \in A$에서 $R_\alpha \subseteq S$라면 $x \in S$가 되므로, $R_\alpha \cap S = \emptyset$이다.

$\Lambda(\mathbf{P}) - A$의 원소 $\beta$를 $R_\beta$로 보내는 함수의 상 $\mathcal{C}$는 [[image-of-finite-set]]의 (1)에 의해 유한집합이고, 그 원소는 닫힌집합이므로 닫힌집합 (4)에 의해 $F = \bigcup \mathcal{C}$는 닫힌집합이다. $\beta \notin A$이면 $x \notin R_\beta$이므로 $x \notin F$이다. 그래서 $\mathbb{R}^n - F$는 $x$의 근방이고, 내부·폐포 (1)에 의해 $\operatorname{Int} R$도 $x$의 근방이므로, 근방 (2)에 의해 $W = \operatorname{Int} R \cap (\mathbb{R}^n - F)$는 $x$의 근방이다. $y \in W$이면 $y \in R$이므로 상자 분할 (3)에 의해 $y \in R_\gamma$인 $\gamma$가 있고, $y \notin F$이므로 $\gamma \in A$이다. 따라서 $x \in S$이면 $y \in R_\gamma \subseteq S$이고, $x \notin S$이면 $y \in R_\gamma \subseteq \mathbb{R}^n - S$이다. 곧 $W \subseteq S$이거나 $W \subseteq \mathbb{R}^n - S$이고, 경계 (2)에 의해 $x \notin \partial S$이다. 이것은 모순이다.

**6의 증명.** 정의에 의해 $T \subseteq R$이고 $\chi_T$가 $R$에서 리만 적분가능한 비퇴화 닫힌 상자 $R$가 있다. $S \subseteq T \subseteq R$이므로 (1)의 (i)에 의해 $\chi_S$도 $R$에서 리만 적분가능하고, 두 적분은 $\operatorname{vol}(S)$, $\operatorname{vol}(T)$이다. 지시 (1), (2)에 의해 모든 점에서 $0 \le \chi_S(x) \le \chi_T(x)$이므로, 단조 (4)에 의해 $0 \le \operatorname{vol}(S) \le \operatorname{vol}(T)$이다.
:::

## 예시와 반례

:::example[삼각형의 2등분 다르부 합]
$\mathbb{R}^2$에서 $0 \le x_2 \le x_1 \le 1$인 점 $x$ 전체의 집합 $S$와 $(0, 0)$과 $(1, 1)$이 정하는 상자 $R$, 그 $2$등분 균등 분할 $\mathbf{P}$를 봅시다. 작은 상자는 넷이고 부피는 모두 $\tfrac{1}{4}$입니다.

- $(\tfrac{1}{2}, 0)$과 $(1, \tfrac{1}{2})$이 정하는 작은 상자는 모든 점에서 $x_2 \le \tfrac{1}{2} \le x_1$이므로 $S$ 안에 듭니다.
- $(0, \tfrac{1}{2})$과 $(\tfrac{1}{2}, 1)$이 정하는 작은 상자는 점 $(\tfrac{1}{2}, \tfrac{1}{2})$에서 $S$에 닿고, 점 $(0, 1)$은 $S$에 들지 않습니다.
- 나머지 두 작은 상자도 대각선 위의 점 $(0, 0)$이나 $(1, 1)$에서 $S$에 닿고, 점 $(0, \tfrac{1}{2})$이나 $(\tfrac{1}{2}, 1)$은 $S$에 들지 않습니다.

(2)에 의해 $L(\mathbf{P}, \chi_S|_R) = \tfrac{1}{4}$이고 $U(\mathbf{P}, \chi_S|_R) = 1$입니다. 가장자리(대각선)에 걸친 작은 상자가 셋이어서 차가 $\tfrac{3}{4}$으로 큽니다. 같은 방법으로 세면 $m$등분 균등 분할에서 대각선에 걸친 작은 상자는 $2m - 1$개이고 부피의 합은 $\tfrac{2m - 1}{m^2}$이어서, $m$을 키우면 얼마든지 작아집니다.
:::

:::example[한 변을 뺀 정사각형]
$(0, 0)$과 $(1, 1)$이 정하는 상자 $B$와, $(0, 1)$과 $(1, 1)$이 정하는 퇴화 상자 $E$(윗변)를 보고 $S = B - E$로 둡시다. $E \subseteq B$이므로 [[indicator-function|지시함수]]의 (3)에 의해 모든 점에서 $\chi_S = \chi_B(1 - \chi_E) = \chi_B - \chi_E$입니다. (4)에 의해 $\chi_B$와 $\chi_E$는 $B$에서 리만 적분가능하고 적분이 $1$과 $0$이므로, [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3)에 의해 $\chi_S$도 $B$에서 리만 적분가능하고 적분은 $1 - 0 = 1$입니다. 그래서 $S$는 조르당 가측이고 $\operatorname{vol}(S) = 1$입니다. 점 $(\tfrac{1}{2}, 1)$은 $S$에 들지 않지만 $S$의 점 $(\tfrac{1}{2}, 1 - \tfrac{1}{m})$에 얼마든지 가까우므로 $S$는 닫힌집합이 아닙니다. 닫혀 있지 않은 집합도 조르당 가측일 수 있습니다.
:::

:::counterexample[상자 자신]
(5)의 ⇒의 증명에서 $\overline{S} \subseteq \operatorname{Int} R$인 $R$를 고른 까닭을 봅니다. $S$가 비퇴화 닫힌 상자 $R$ 자신이면, $R$의 어떤 분할에서도 모든 작은 상자가 $S$ 안에 들므로 (2)에 의해 상합과 하합의 차는 $0$이고, "$S$에 닿지만 $S$에 포함되지 않는 작은 상자"는 하나도 없습니다. 그런데 $R$를 정하는 점 $a$는 $R$의 원소이고 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (5)에 의해 $\operatorname{Int} R$의 원소가 아니므로, [[boundary-closure-and-cluster-points|경계와 폐포]]의 (3)에 의해 $a \in \partial S$입니다. 곧 $R$의 테두리 위에 놓인 경계의 점은 그런 작은 상자들로 덮이지 않습니다. 그래서 증명은 $S$를 넉넉한 상자 안에 둡니다.
:::

:::counterexample[경계가 비어 있는 평면 전체]
(5)에서 "$S$가 유계"를 뺄 수 없습니다. $S = \mathbb{R}^2$이면 [[boundary|경계]]의 (3)에 의해 $\partial S = \emptyset$이고, $\emptyset$은 부피가 $0$입니다. 그러나 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $\mathbb{R}^2$는 콤팩트가 아니고, 닫힌집합이므로([[closed-set]]의 (1)) 같은 (3)에 의해 유계가 아닙니다. 그래서 (1)의 (ii)에 의해 조르당 가측이 아닙니다.
:::

## 역사와 맥락

이름은 프랑스의 수학자 카미유 조르당(Camille Jordan, 1838–1922)에서 왔습니다. 집합의 부피를 안쪽과 바깥쪽에서 유한 개의 상자로 어림해 정하는 방식이어서, 영어로는 조르당 내용(Jordan content)이라고도 합니다. 셀 수 있는 개수의 상자로 덮는 르베그 측도는 이것을 넓힌 것입니다.

## 확인 질문

:::check[$(0, 0)$과 $(1, 1)$ 두 점으로 이루어진 $\mathbb{R}^2$의 부분집합은 조르당 가측인가? 그렇다면 부피는 얼마인가?]
조르당 가측이고 부피는 $0$입니다. [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iii)에 의해 유한집합은 부피가 $0$이고, (3)에 의해 조르당 가측이며 부피가 $0$입니다.
:::

:::check[(2)에서 $R_\alpha \cap S \ne \emptyset$이고 $R_\alpha \not\subseteq S$인 작은 상자가 하나도 없는 분할이 있으면, $S \subseteq R$인 $S$는 조르당 가측인가?]
그렇습니다. (2)에 의해 그 분할에서 상합과 하합의 차가 $0$이고, $0$은 모든 양수 $\varepsilon$보다 작으므로 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (9)의 (i)에 의해 $\chi_S|_R$는 리만 적분가능합니다. 이때 하합과 상합이 같으므로 $\operatorname{vol}(S)$는 $S$ 안에 드는 작은 상자들의 부피의 합입니다.
:::
