---
title: 부피가 0 인 집합
title_en: Set of Content Zero
aliases: [부피 0, 조르당 영집합, 유한 상자 덮개, zero content, content zero, set of zero content]
kind: definition
field: real-analysis
msc: ["26B15", "28A75"]
level: undergrad
summary: "ℝⁿ 의 부분집합 E 가 부피가 0 이라는 것을, 모든 양수 ε 에 대하여 E 를 덮고 부피의 합이 ε 보다 작은 닫힌 상자의 유한족이 있다는 것으로 정의한다. 부분집합·유한집합·퇴화 상자, 유한 개의 합집합, 유계와 폐포, 상자의 분할에서 E 와 만나는 작은 상자들의 부피의 합으로 하는 판정, 비퇴화 닫힌 상자를 포함하지 않는다는 것, 평행이동을 함께 진술한다."
requires: [set, subset, set-operations, function, cartesian-product, number-of-elements-is-unique, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, rationals-are-dense, mathematical-induction, finite-set, subset-of-finite-set, image-of-finite-set, real-function-space, sum-over-a-finite-set, power-of-a-real-number, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, topology-examples, closed-set, interior-and-closure, heine-borel-in-rn, rn-identifications-and-concatenation, closed-box-in-rn, partition-of-a-box, subboxes-and-covering-boxes]
sources:
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, 'Sets with Zero Content', Definition 7.1.14, Example 7.1.3, Example 7.1.4, Example 7.1.5, Lemma 7.1.15, trench_real_analysis.tex:32053–32178; Example 7.1.6, trench_real_analysis.tex:32285–32297; 7.1절 연습문제 13–15, trench_real_analysis.tex:32860–32879; 7.3 Change of Variables in Multiple Integrals, 'Jordan Measurable Sets' 와 Theorem 7.3.1 의 증명, trench_real_analysis.tex:34385–34498"
    checked: original
    note: "Trench 의 Definition 7.1.14 는 E ⊂ ℝⁿ 이 zero content 를 갖는 것을 모든 ε > 0 에 대하여 E ⊂ ∪T_j, Σ V(T_j) < ε 인 직사각형 T_1, …, T_m 이 유한 개 있다는 것으로 정의한다. Trench 의 rectangle 은 닫힌구간 n 개의 곱이고 퇴화도 허락한다(Definition 7.1.1). 이 항목의 정의와 같다. 이 항목은 직사각형을 유한집합 J 로 첨수 붙인 닫힌 상자의 유한족으로 쓰고 J = ∅ 을 허락한다. Example 7.1.3 은 공집합과 유한집합이 zero content 를 갖는다는 것으로 이 항목의 (1)의 (ii), (iii)이다. Example 7.1.4 는 집적점이 유한 개인 유계집합을 다루고, 집적점들을 작은 직사각형으로 덮은 뒤 남은 점이 유한 개라는 것을 볼차노–바이어슈트라스 정리로 보인다. 예시 '한 점으로 모이는 점들'은 집적점이 하나인 집합에서 그 점을 작은 상자로 덮고 남은 유한 개를 따로 덮는 같은 발상이고, 남은 점이 유한 개라는 것은 식으로 바로 센다. Lemma 7.1.15(유한 개의 합집합)는 'follows immediately' 라고만 적고 증명하지 않는다. 이 항목의 (2)가 그것이다. 연습문제 7.1.14 의 (a)(b)(c)는 두 집합의 합집합, 부분집합, 폐포이고 이 항목의 (2)의 (i), (1)의 (i), (3)의 (ii)이다. 연습문제 7.1.15(퇴화 직사각형은 zero content)는 (1)의 (iv)이고, 확인 질문 '$(0, 0)$과 $(1, 1)$이 정하는 정사각형의 네 변의 합집합은 부피가 $0$인가?'의 집합은 퇴화 상자 넷의 합집합으로 이것과 같은 발상이다. 연습문제 7.1.13 은 zero content 를 갖지 않는 ℝ² 의 가산 부분집합의 예를 묻는다. 반례 '0 과 1 사이의 유리수 점'은 ℝ¹ 에서 zero content 를 갖지 않는 집합의 예이고, 폐포로 보인다(연습문제 7.1.14 (c)의 대우). 7.3 절의 'Jordan Measurable Sets' 문단(줄 34385–34413)은 연습문제 7.3.2 로 zero content 와 Jordan content 0 이 같은 말임을 보이라고 하고, Theorem 7.3.1 의 증명(줄 34424–34498)은 분할의 작은 직사각형 가운데 S 와 S^c 둘 다와 만나는 것들이 ∂S 를 덮으므로 그 부피의 합이 ε_0 이상이라고 적는다. 이 항목의 (4)의 (iv)에서 (i)로 가는 논법(E 와 만나는 작은 상자들이 E 를 덮는다)과 같은 발상이다. 확인 질문 '$(0, 0)$과 $(1, 1)$이 정하는 상자의 대각선 $E$에서 $\\sigma(\\mathbf{P}_m, E)$는 얼마인가?'의 대각선은 Trench 의 Example 7.1.6 이 zero content 를 갖는다고 쓰는 선분 y = x 와 같은 대상이다(Trench 는 Example 7.1.5 의 연속함수의 그래프로 보인다)."
  - ref: lebl-basic-analysis-2
    loc: "10.3.2 소절, Example 10.3.3 (p.110), Example 10.3.5 (p.111), Proposition 10.3.7 (p.112); 10.3.4 소절, Exercise 10.3.4, Exercise 10.3.5 (p.115); 10.1.6 소절, Exercise 10.1.3, Exercise 10.1.4, Exercise 10.1.6 (p.101)"
    checked: original
    note: "Lebl 의 2권은 zero content 라는 말을 쓰지 않고 측도 0 인 집합(measure zero)을 다룬다. Proposition 10.3.7(p.112)은 콤팩트인 측도 0 집합 E 에 대하여 모든 ε > 0 에 E 를 덮고 부피의 합이 ε 보다 작은 열린 직사각형 유한 개가 있다고 진술한다. 덮는 것이 열린 직사각형이라는 것을 빼면 이 항목의 정의의 조건과 같은 꼴이다. Example 10.3.3(p.110)은 유리수 좌표의 점 전체 ℚⁿ 이 measure zero 라는 것을 가산 개의 열린 직사각형으로 보인다. 반례 '0 과 1 사이의 유리수 점'의 집합은 n = 1 일 때 그 집합의 부분집합에 해당하는 대상이고, 유한 개로 덮는 이 항목의 뜻으로는 부피가 0 이 아니다. Exercise 10.3.5(p.115)는 측도 0 인 집합의 폐포가 ℝⁿ 전체일 수 있는 예를 찾으라고 하는데, 같은 반례가 폐포를 써서 보이는 것과 같은 발상이다. Example 10.3.5(p.111)는 초평면 {x_k = c} 의 유계인 조각 P_s 를 한 변의 길이가 2ε 인 열린 직사각형 하나로 덮어 부피를 작게 하는데, 퇴화 닫힌 상자가 부피가 0 이라는 (1)의 (iv)와 같은 발상이다. Exercise 10.3.4(p.115, 닫힌 직사각형의 외측도가 V(R))의 비퇴화인 경우는 (5)의 마지막 문장(비퇴화 닫힌 상자는 부피가 0 이 아니다)과 같은 방향의 사실이다. Exercise 10.1.3 과 10.1.4(p.101)는 한 변의 길이가 0 인 닫힌 직사각형을 다루고, Exercise 10.1.6 은 닫힌 직사각형의 경계 ∂R 밖에서 0 인 함수의 적분을 묻는다. 확인 질문 '$(0, 0)$과 $(1, 1)$이 정하는 정사각형의 네 변의 합집합은 부피가 $0$인가?'의 집합은 ℝ² 에서의 그 ∂R 과 같은 대상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench (7.1.35)의 등호 문제 원문 대조). 자기 검토에서 거짓 문장 2건과 단원 글의 거짓 일반 문장 4건, 인용 번호 2건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$, $x_k$, 닫힌 상자와 그것을 정하는 두 점, 부피 $\operatorname{vol}$, 비퇴화, 퇴화는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할 $\mathbf{P}$, 첨수 열의 집합 $\Lambda(\mathbf{P})$, 작은 상자 $R_\alpha$, $m$등분 균등 분할은 [[partition-of-a-box|상자의 분할]]의 것이다. 닫힌 상자의 유한족 $(B_j)_{j \in J}$, 그 합집합 $\bigcup_{j \in J} B_j$와 부피의 합은 [[subboxes-and-covering-boxes|작은 상자와 덮는 상자]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set]]의 것이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 주고, 내부 $\operatorname{Int}$와 폐포 $\overline{E}$는 [[interior-and-closure]]의 것이며, 유계는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에서와 같이 거리공간의 유계이다.

**유한 상자 덮개.** $E \subseteq \mathbb{R}^n$이라 하자. 닫힌 상자의 유한족 $(B_j)_{j \in J}$가 $E \subseteq \bigcup_{j \in J} B_j$를 만족하면 이것을 $E$의 **유한 상자 덮개**(finite box cover)라 한다. 덮는 상자는 퇴화여도 되고, $J$는 공집합이어도 된다.

**부피가 0 인 집합.** $E \subseteq \mathbb{R}^n$이 **부피가 $0$인 집합**(set of content zero)인 것은 정확히 모든 양수 $\varepsilon$에 대하여, 부피의 합이 $\varepsilon$보다 작은 $E$의 유한 상자 덮개가 있을 때이다. 이때 "$E$는 부피가 $0$이다"라고도 한다. 덮개가 유한 개의 상자로 이루어진다는 것이 이 정의의 요점이고, 르베그 적분과 측도론 강의의 "영집합"(실수의 부분집합)이나 "측도가 $0$인 집합"(측도공간의 집합)과 다른 개념이다.

**$E$와 만나는 작은 상자들의 부피의 합.** $R$가 비퇴화 닫힌 상자이고 $\mathbf{P}$가 $R$의 분할이며 $E \subseteq \mathbb{R}^n$일 때
$$
\begin{aligned}
\sigma(\mathbf{P}, E) = \sum_{\alpha \in \Lambda(\mathbf{P}),\ R_\alpha \cap E \ne \emptyset} \operatorname{vol}(R_\alpha)
\end{aligned}
$$
로 쓴다. 오른쪽은 $R_\alpha \cap E \ne \emptyset$인 $\alpha \in \Lambda(\mathbf{P})$ 전체의 집합 위의 합이다. 이 기호는 이 항목 안의 이름이다.

다음이 성립한다. 아래에서 $E$, $F$는 $\mathbb{R}^n$의 부분집합이다.

1. (작은 집합들)
   - (i) $E$가 부피가 $0$이고 $F \subseteq E$이면 $F$도 부피가 $0$이다.
   - (ii) $\emptyset$은 부피가 $0$이다.
   - (iii) $\mathbb{R}^n$의 유한 부분집합은 부피가 $0$이다. 특히 점 하나로 이루어진 집합은 부피가 $0$이다.
   - (iv) 퇴화 닫힌 상자는 부피가 $0$이다.
2. (유한 개의 합집합)
   - (i) $E$와 $F$가 부피가 $0$이면 $E \cup F$도 부피가 $0$이다.
   - (ii) $N$이 자연수이고 $E_1, \dots, E_N$이 모두 부피가 $0$이면, 합집합 $\{x \in \mathbb{R}^n : x \in E_i \text{인 } i \in \{1, \dots, N\}\text{이 있다}\}$도 부피가 $0$이다.
3. (유계와 폐포) $E$가 부피가 $0$이라 하자.
   - (i) $E$의 모든 점 $x$와 모든 $k$에서 $|x_k| \le r$인 실수 $r > 0$이 있다. 따라서 $E$는 유계이고, 모든 자리의 값이 $-r$인 점과 $r$인 점이 정하는 비퇴화 닫힌 상자에 포함된다.
   - (ii) $E$의 모든 유한 상자 덮개는 $\overline{E}$의 유한 상자 덮개이다. 따라서 $\overline{E}$도 부피가 $0$이다.
4. (분할로 하는 판정) $R$가 비퇴화 닫힌 상자이고 $E \subseteq R$이면 다음 네 조건은 서로 같은 말이다.
   - (i) $E$는 부피가 $0$이다.
   - (ii) 모든 양수 $\varepsilon$에 대하여 다음을 만족하는 양수 $\delta$가 있다: $R$의 분할 $\mathbf{P}$의 모든 작은 상자의 모든 변의 길이가 $\delta$보다 작으면 $\sigma(\mathbf{P}, E) < \varepsilon$이다.
   - (iii) 모든 양수 $\varepsilon$에 대하여 다음을 만족하는 자연수 $N$이 있다: $N \le m$인 모든 자연수 $m$에서, $R$의 $m$등분 균등 분할 $\mathbf{P}_m$에 대하여 $\sigma(\mathbf{P}_m, E) < \varepsilon$이다.
   - (iv) 모든 양수 $\varepsilon$에 대하여 $\sigma(\mathbf{P}, E) < \varepsilon$인 $R$의 분할 $\mathbf{P}$가 있다.

   또 $R$의 모든 분할 $\mathbf{P}$에서, $R_\alpha \cap E \ne \emptyset$인 $\alpha$ 전체의 집합을 첨수로 하는 유한족 $(R_\alpha)$는 $E$의 유한 상자 덮개이고 그 부피의 합은 $\sigma(\mathbf{P}, E)$이다.
5. (비퇴화 상자를 포함하지 않는다) $E$가 부피가 $0$이면 $E$는 비퇴화 닫힌 상자를 부분집합으로 갖지 않고, $\operatorname{Int} E = \emptyset$이다. 따라서 닫힌 상자 $B$가 부피가 $0$인 집합인 것은 정확히 $B$가 퇴화일 때, 곧 $\operatorname{vol}(B) = 0$일 때이다.
6. (평행이동) $E$가 부피가 $0$이고 $c \in \mathbb{R}^n$이면 $\{x + c : x \in E\}$도 부피가 $0$이다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$, $x_k$, closed boxes and the two points determining them, the volume $\operatorname{vol}$, nondegenerate and degenerate boxes are as in the entry on closed boxes in $\mathbb{R}^n$, and partitions $\mathbf{P}$ of a box, sets of index sequences $\Lambda(\mathbf{P})$, subboxes $R_\alpha$ and the uniform partition into $m$ parts are as in the entry on partitions of a box. Finite families of closed boxes $(B_j)_{j \in J}$, their union $\bigcup_{j \in J} B_j$ and their total volume are as in the entry on subboxes and covering boxes. Sums over finite sets are as in the corresponding entry. $\mathbb{R}^n$ carries the euclidean metric and its metric topology, the interior $\operatorname{Int}$ and the closure $\overline{E}$ are as in the entry on interior and closure, and boundedness is boundedness in the metric space, as in (2) of the entry on the Heine–Borel theorem in $\mathbb{R}^n$.

**Finite box covers.** Let $E \subseteq \mathbb{R}^n$. A finite family of closed boxes $(B_j)_{j \in J}$ with $E \subseteq \bigcup_{j \in J} B_j$ is called a **finite box cover** of $E$. The covering boxes may be degenerate, and $J$ may be empty.

**Sets of content zero.** $E \subseteq \mathbb{R}^n$ is a **set of content zero** exactly when for every positive $\varepsilon$ there is a finite box cover of $E$ whose total volume is less than $\varepsilon$. We also say that "$E$ has content zero". The point of this definition is that the cover consists of finitely many boxes; it is a different notion from the "null sets" (subsets of the reals) and the "sets of measure zero" (sets in a measure space) of the course on Lebesgue integration and measure theory.

**Total volume of the subboxes meeting $E$.** When $R$ is a nondegenerate closed box, $\mathbf{P}$ is a partition of $R$ and $E \subseteq \mathbb{R}^n$, we write
$$
\begin{aligned}
\sigma(\mathbf{P}, E) = \sum_{\alpha \in \Lambda(\mathbf{P}),\ R_\alpha \cap E \ne \emptyset} \operatorname{vol}(R_\alpha).
\end{aligned}
$$
The right side is the sum over the set of all $\alpha \in \Lambda(\mathbf{P})$ with $R_\alpha \cap E \ne \emptyset$. This symbol is a name used only in this entry.

The following hold. Below, $E$ and $F$ are subsets of $\mathbb{R}^n$.

1. (Small sets)
   - (i) If $E$ has content zero and $F \subseteq E$, then $F$ has content zero.
   - (ii) $\emptyset$ has content zero.
   - (iii) Every finite subset of $\mathbb{R}^n$ has content zero. In particular, a set consisting of one point has content zero.
   - (iv) Every degenerate closed box has content zero.
2. (Finite unions)
   - (i) If $E$ and $F$ have content zero, then so does $E \cup F$.
   - (ii) If $N$ is a natural number and $E_1, \dots, E_N$ all have content zero, then so does the union $\{x \in \mathbb{R}^n : x \in E_i \text{ for some } i \in \{1, \dots, N\}\}$.
3. (Boundedness and closure) Let $E$ have content zero.
   - (i) There is a real number $r > 0$ with $|x_k| \le r$ for every point $x$ of $E$ and every $k$. Hence $E$ is bounded and is contained in the nondegenerate closed box determined by the point all of whose values are $-r$ and the point all of whose values are $r$.
   - (ii) Every finite box cover of $E$ is a finite box cover of $\overline{E}$. Hence $\overline{E}$ also has content zero.
4. (A test by partitions) If $R$ is a nondegenerate closed box and $E \subseteq R$, then the following four conditions are equivalent.
   - (i) $E$ has content zero.
   - (ii) For every positive $\varepsilon$ there is a positive $\delta$ such that: if all side lengths of all subboxes of a partition $\mathbf{P}$ of $R$ are less than $\delta$, then $\sigma(\mathbf{P}, E) < \varepsilon$.
   - (iii) For every positive $\varepsilon$ there is a natural number $N$ such that for every natural number $m$ with $N \le m$, the uniform partition $\mathbf{P}_m$ of $R$ into $m$ parts satisfies $\sigma(\mathbf{P}_m, E) < \varepsilon$.
   - (iv) For every positive $\varepsilon$ there is a partition $\mathbf{P}$ of $R$ with $\sigma(\mathbf{P}, E) < \varepsilon$.

   Moreover, for every partition $\mathbf{P}$ of $R$, the family $(R_\alpha)$ indexed by the set of all $\alpha$ with $R_\alpha \cap E \ne \emptyset$ is a finite box cover of $E$, and its total volume is $\sigma(\mathbf{P}, E)$.
5. (No nondegenerate boxes inside) If $E$ has content zero, then $E$ has no nondegenerate closed box as a subset, and $\operatorname{Int} E = \emptyset$. Hence a closed box $B$ is a set of content zero exactly when $B$ is degenerate, that is, exactly when $\operatorname{vol}(B) = 0$.
6. (Translation) If $E$ has content zero and $c \in \mathbb{R}^n$, then $\{x + c : x \in E\}$ has content zero.
:::

## 직관

부피가 $0$인 집합은 "상자 몇 개로, 그 부피의 합을 원하는 만큼 작게 해서 다 덮을 수 있는 집합"입니다. 비유하자면 바닥에 흘린 물감 자국을 포장지 몇 장으로 덮는데, 포장지의 넓이를 다 합쳐 원하는 만큼 작게 할 수 있는 경우입니다. 비유가 정의와 맞는 곳은 두 한정 기호의 순서입니다. 먼저 넓이의 상한 $\varepsilon$이 주어지고, 그 $\varepsilon$마다 포장지 몇 장을 새로 고를 수 있습니다. 장 수에 제한은 없지만 늘 유한합니다.

점 하나, 평면의 선분처럼 "두께가 없는" 집합이 대표적인 예입니다. 퇴화 상자는 부피가 $0$이므로 자기 자신 하나로 덮입니다((1)의 (iv)). 반대로 비퇴화 상자는 아무리 작아도 부피가 양수이고, 닫힌 상자 몇 개로 덮으면 부피의 합이 그 부피 이상이므로([[subboxes-and-covering-boxes|작은 상자와 덮는 상자]]의 (5)) 부피가 $0$인 집합 안에 들어 있을 수 없습니다((5)).

(4)는 정의를 계산할 수 있는 꼴로 바꿉니다. $E$를 품는 상자 $R$를 잘게 자르고, $E$에 닿는 작은 상자들의 부피를 더해 봅니다. 자르는 칸이 작아질 때 이 합이 얼마든지 작아지면 부피가 $0$이고, 거꾸로 부피가 $0$이면 칸이 작은 모든 분할에서 이 합이 작습니다. 덮개의 상자는 아무렇게나 놓여 있어도 되지만, 이 판정은 한 분할의 작은 상자들만으로 말합니다.

## 증명

:::idea
정의의 덮개를 이어 붙이거나(합집합), 평행이동하거나, 그대로 다른 집합의 덮개로 읽는다(부분집합, 폐포). 분할로 하는 판정은 덮는 상자마다 그것과 만나는 작은 상자들을 넓힌 상자로 누르고, 거꾸로 $E$와 만나는 작은 상자들이 그대로 $E$의 덮개가 된다는 것을 쓴다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn]], "상자 분할 ($n$)"은 [[partition-of-a-box]], "덮는 상자 ($n$)"은 [[subboxes-and-covering-boxes]], "합 ($n$)"은 [[sum-over-a-finite-set]], "순서 ($n$)"은 [[order-properties-of-reals]]의 번호이다. 함수는 각 원소에서의 값이 하나씩 정해지면 [[real-function-space]]의 (G)로 정해진다. 닫힌 상자의 유한족의 부피의 합은 상자 (2)의 (ii)와 합 (4)의 (ii)에 의해 $0$ 이상이다.

**1의 증명.** (i): $E$의 유한 상자 덮개는 $F \subseteq E$의 유한 상자 덮개이다. (ii): $J = \emptyset$인 유한족은 합집합이 $\emptyset$이고 부피의 합이 $0$이며, 모든 양수 $\varepsilon$에서 $0 < \varepsilon$이다. (iii): $F$가 유한 부분집합이면 $p \in F$마다 $p$와 $p$가 정하는 닫힌 상자 $B_p$를 둔다. $B_p = \{p\}$이고 모든 변의 길이가 $0$이므로 $\operatorname{vol}(B_p) = 0$이다(상자 (2)의 (ii)). $(B_p)_{p \in F}$는 $F$의 유한 상자 덮개이고 합 (4)의 (iv)에 의해 부피의 합은 $0$이다. (iv): 퇴화 닫힌 상자 $B$는 $J = \{1\}$, $B_1 = B$인 유한족으로 덮이고, 상자 (2)의 (ii)와 합 (1)의 (iii)에 의해 부피의 합은 $\operatorname{vol}(B) = 0$이다.

**2의 증명.** (i): 양수 $\varepsilon$이 주어지면 $\varepsilon/2 > 0$이므로, $E$의 유한 상자 덮개 $(B_j)_{j \in J}$와 $F$의 유한 상자 덮개 $(B'_l)_{l \in L}$로 부피의 합이 각각 $\varepsilon/2$보다 작은 것이 있다. $K = (J \times \{1\}) \cup (L \times \{2\})$로 두고, $(j, 1)$에는 $B_j$를, $(l, 2)$에는 $B'_l$을 짝짓는다. 두 곱집합은 합 (7)에 의해 유한집합이고 둘째 성분이 달라 서로소이므로, 합 (5)의 (i)에 의해 $K$는 유한집합이고 부피의 합은 두 곱집합 위의 합의 합이다. $j$를 $(j, 1)$로 보내는 함수 $J \to J \times \{1\}$과 $l$을 $(l, 2)$로 보내는 함수 $L \to L \times \{2\}$는 전단사이므로 합 (3)에 의해 그 두 합은 각각 $\sum_{j \in J} \operatorname{vol}(B_j)$와 $\sum_{l \in L} \operatorname{vol}(B'_l)$이고, 순서 (2)의 (iv)에 의해 그 합은 $\varepsilon$보다 작다. $E \cup F$의 점은 어떤 $B_j$나 어떤 $B'_l$에 드므로 이 유한족은 $E \cup F$의 유한 상자 덮개이다.

(ii): $N$에 대한 [[mathematical-induction|수학적 귀납법]]이다. $N = 1$이면 합집합은 $E_1$이다. $N$에서 성립하면, 길이 $N + 1$인 열의 합집합은 처음 $N$개의 합집합과 $E_{N+1}$의 합집합이므로 귀납 가정과 (i)에 의해 부피가 $0$이다.

**3의 증명.** (i): 정의를 $\varepsilon = 1$에 쓰면 $E$의 유한 상자 덮개 $(B_j)_{j \in J}$가 있다. $B_j$를 정하는 두 점을 $c^{(j)}$, $d^{(j)}$라 하고(상자 (1)에 의해 $B_j$만으로 정해진다)
$$
\begin{aligned}
r &= 1 + \sum_{(j, k) \in J \times \{1, \dots, n\}} \\
&\qquad \bigl(|c^{(j)}_k| + |d^{(j)}_k|\bigr)
\end{aligned}
$$
로 둔다. 합 (4)의 (ii)와 [[absolute-value]]의 (2)에 의해 $1 \le r$이다. $x \in E$이면 $x \in B_j$인 $j$가 있고, $c^{(j)}_k \le x_k \le d^{(j)}_k$이다. $0 \le x_k$이면 $|x_k| = x_k \le d^{(j)}_k \le |d^{(j)}_k|$이고, $x_k < 0$이면 $|x_k| = -x_k \le -c^{(j)}_k \le |c^{(j)}_k|$이다([[absolute-value]]의 (1), (6)과 순서 (3)의 (iii)). 어느 경우든 $|x_k| \le |c^{(j)}_k| + |d^{(j)}_k|$이고, 합 (5)의 (iii)을 $\{(j, k)\}$에 쓰고 합 (1)의 (iii)을 쓰면 모든 항이 $0$ 이상이므로 이것은 $r$ 이하이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에 의해 $E$는 유계이고, 상자 (6)에 의해 모든 자리의 값이 $-r$, $r$인 두 점이 정하는 닫힌 상자는 비퇴화이며 정의에 의해 $E$를 포함한다.

(ii): $(B_j)_{j \in J}$가 $E$의 유한 상자 덮개라 하자. $U = \bigcup_{j \in J} B_j$는 집합족 $\{B_j : j \in J\}$의 합집합이고, 이 집합족은 유한집합 $J$의 상이므로 [[image-of-finite-set]]의 (1)에 의해 유한집합이다. 상자 (3)에 의해 각 $B_j$는 $\mathbb{R}^n$에서 닫힌집합이고, [[closed-set]]의 (6)에 의해 거리위상에서 닫힌집합이며, 같은 항목의 (4)에 의해 $U$는 닫힌집합이다. $E \subseteq U$이므로 [[interior-and-closure]]의 (2)에 의해 $\overline{E} \subseteq U$이다. 부피의 합은 덮개만으로 정해지므로, 정의의 덮개들이 그대로 $\overline{E}$를 덮는다.

**4의 증명.** 마지막 문장부터 보인다. $A = \{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \cap E \ne \emptyset\}$는 유한집합 $\Lambda(\mathbf{P})$(상자 분할 (1)의 (iv))의 부분집합이므로 유한집합이다([[subset-of-finite-set]]의 (1)). $x \in E$이면 $x \in R$이므로 상자 분할 (3)에 의해 $x \in R_\alpha$인 $\alpha$가 있고, $x \in R_\alpha \cap E$이므로 $\alpha \in A$이다. 따라서 $(R_\alpha)_{\alpha \in A}$는 $E$의 유한 상자 덮개이고, 그 부피의 합은 정의에 의해 $\sigma(\mathbf{P}, E)$이다.

(i)에서 (ii): 양수 $\varepsilon$이 주어지면 부피의 합이 $\varepsilon/2$보다 작은 $E$의 유한 상자 덮개 $(B_j)_{j \in J}$가 있다. $B_j$를 정하는 두 점을 $c^{(j)}$, $d^{(j)}$라 하고, $D = \sum_{(j, k) \in J \times \{1, \dots, n\}} (d^{(j)}_k - c^{(j)}_k)$로 둔다. 모든 항이 $0$ 이상이므로 (3)의 증명에서와 같이 $D$는 모든 $B_j$의 모든 변의 길이 이상이고 $0 \le D$이다. $|J|$를 $J$의 원소의 개수([[number-of-elements-is-unique]])라 하고
$$
\begin{aligned}
\theta &= \frac{\varepsilon}{4(|J| + 1)\,n\,(D + 2)^{n-1}}, \\
\delta &= \min\{1, \theta\}
\end{aligned}
$$
로 둔다. 분모는 양수이므로([[power-of-a-real-number]]의 (6)의 (i)) $0 < \theta$이고 $0 < \delta \le 1$, $\delta \le \theta$이다.

$\mathbf{P}$가 $R$의 분할이고 모든 작은 상자의 모든 변의 길이가 $\delta$보다 작다고 하자. 상자 분할 (2)에 의해 작은 상자의 변의 길이는 $\Delta t_{k,i}$이므로, 덮는 상자 (3)의 (ii)를 $\mu = \delta$로 $B_j$마다 쓰고 덮는 상자 (4)의 (iii)을 $\eta = \delta$로 쓰면
$$
\begin{aligned}
&\sum_{\alpha \in \Lambda(\mathbf{P}),\ R_\alpha \cap B_j \ne \emptyset} \operatorname{vol}(R_\alpha) \\
&\quad \le \operatorname{vol}(B_j) + 2\delta n (D + 2)^{n-1}
\end{aligned}
$$
이다. $R_\alpha \cap E \ne \emptyset$이면 $R_\alpha \cap E$의 점은 어떤 $B_j$에 들므로 $R_\alpha \cap B_j \ne \emptyset$이다. 덮는 상자 (1)을 $\alpha$에서의 값이 $\operatorname{vol}(R_\alpha)$인 $\Lambda(\mathbf{P})$ 위의 함수(값이 양수, 상자 분할 (2))에 쓰고, 위 부등식을 $j$에 대하여 더하면(합 (4)의 (i), (ii), (iv))
$$
\begin{aligned}
&\sigma(\mathbf{P}, E) \\
&\quad \le \sum_{j \in J} \operatorname{vol}(B_j) \\
&\qquad + 2|J|\delta n (D + 2)^{n-1} \\
&\quad < \frac{\varepsilon}{2} + \frac{|J|}{|J| + 1} \cdot \frac{\varepsilon}{2} \\
&\quad \le \varepsilon
\end{aligned}
$$
이다. 엄격한 부등식은 부피의 합이 $\varepsilon/2$보다 작다는 것과 $\delta \le \theta$를 쓴 것이고(순서 (2)의 (iv)), 마지막 부등식은 $|J| \le |J| + 1$이다.

(ii)에서 (iii): (ii)의 $\delta$에 [[partition-of-a-box|상자의 분할]]의 (7)의 마지막 문장을 쓰면, $N \le m$인 모든 $m$에서 $\mathbf{P}_m$의 모든 작은 상자의 모든 변의 길이가 $\delta$보다 작은 자연수 $N$이 있다.

(iii)에서 (iv): (iii)의 $N$으로 $\mathbf{P} = \mathbf{P}_N$을 잡는다.

(iv)에서 (i): 양수 $\varepsilon$에 대하여 $\sigma(\mathbf{P}, E) < \varepsilon$인 분할을 잡으면, 위의 마지막 문장에 의해 부피의 합이 $\sigma(\mathbf{P}, E)$인 $E$의 유한 상자 덮개가 있다.

**5의 증명.** 비퇴화 닫힌 상자 $C$가 $C \subseteq E$를 만족한다고 하자. 모든 양수 $\varepsilon$에 대하여 부피의 합이 $\varepsilon$보다 작은 $E$의 유한 상자 덮개는 $C$를 덮으므로, 덮는 상자 (5)의 둘째 문장에 의해 $\operatorname{vol}(C) < \varepsilon$이다. 순서 (9)에 의해 $\operatorname{vol}(C) \le 0$인데, 상자 (2)의 (ii)에 의해 $0 < \operatorname{vol}(C)$이므로 모순이다.

$x \in \operatorname{Int} E$라 하자. [[interior-and-closure]]의 (1)에 의해 $\operatorname{Int} E$는 열린집합이고 $\operatorname{Int} E \subseteq E$이며, 거리위상의 열린집합은 [[topology-examples]]의 (4)에 의해 거리공간의 열린집합이므로 [[open-set-in-metric-space]]의 정의에 의해 $B(x, r) \subseteq \operatorname{Int} E$인 $r > 0$이 있다. $s = r/(2n)$로 두면 $0 < s$이고, $k$에서의 값이 $x_k - s$인 점과 $x_k + s$인 점이 정하는 닫힌 상자 $C$는 비퇴화이다. $y \in C$이면 모든 $k$에서 $|y_k - x_k| \le s < 2s$이므로([[absolute-value]]의 (8), 순서 (8)) [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (iii)에 의해 $d(y, x) < n \cdot 2s = r$이고 $y \in B(x, r) \subseteq E$이다. 따라서 $C \subseteq E$이고 앞 문단과 모순이다. $\operatorname{Int} E = \emptyset$이다.

마지막 문장: 퇴화 닫힌 상자는 (1)의 (iv)에 의해 부피가 $0$이고, 비퇴화 닫힌 상자 $B$는 $B \subseteq B$이므로 첫 문단에 의해 부피가 $0$이 아니다. 상자 (2)의 (ii)에 의해 퇴화인 것은 정확히 $\operatorname{vol}(B) = 0$일 때이다.

**6의 증명.** $(B_j)_{j \in J}$가 부피의 합이 $\varepsilon$보다 작은 $E$의 유한 상자 덮개이면, 상자 (9)에 의해 $\{x + c : x \in B_j\}$는 부피가 $\operatorname{vol}(B_j)$인 닫힌 상자이고, 이것들로 된 유한족은 $\{x + c : x \in E\}$를 덮으며 부피의 합이 같다. $\blacksquare$
:::

## 예시와 반례

:::example[한 점으로 모이는 점들]
$\mathbb{R}^2$에서 원점과 점 $(\tfrac{1}{k}, \tfrac{1}{k})$($k$는 자연수) 전체로 이루어진 집합 $E$는 부피가 $0$입니다. 양수 $\varepsilon$이 주어지면 [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $\tfrac{1}{K} < \varepsilon$인 자연수 $K$가 있습니다. $(0, 0)$과 $(\tfrac{1}{K}, \tfrac{1}{K})$가 정하는 닫힌 상자를 $B_0$이라 하고, $1 \le k \le K - 1$인 $k$마다 점 $(\tfrac{1}{k}, \tfrac{1}{k})$ 두 개가 정하는 퇴화 상자를 $B_k$라 합시다.

원점과 $k \ge K$인 점은 $0 < \tfrac{1}{k} \le \tfrac{1}{K}$이므로([[order-properties-of-reals]]의 (6)의 (ii)) $B_0$에 들고, 나머지 점은 $B_1, \dots, B_{K-1}$에 듭니다. 첨수 집합 $\{0, 1, \dots, K - 1\}$로 만든 이 유한족은 $E$의 유한 상자 덮개이고, 부피의 합은 $\tfrac{1}{K} \cdot \tfrac{1}{K} + 0 \le \tfrac{1}{K} < \varepsilon$입니다($\tfrac{1}{K} \le 1$이므로).
:::

:::counterexample[0 과 1 사이의 유리수 점]
$\mathbb{R}^1$의 부분집합 $E = \{qe_1 : q \text{는 유리수},\ 0 \le q \le 1\}$은 부피가 $0$이 아닙니다. 까닭은 그 폐포가 선분 전체를 품기 때문입니다.

$0 \le t \le 1$인 실수 $t$에서 $te_1 \in \overline{E}$임을 봅시다. $\overline{E}$는 닫힌집합이므로([[interior-and-closure]]의 (1), [[closed-set]]의 (6)), $te_1 \notin \overline{E}$라면 [[open-set-in-metric-space]]의 (3)에 의해 $B(te_1, r) \cap \overline{E} = \emptyset$인 $r > 0$이 있습니다. $t < 1$이면 $t$와 $\min\{t + r, 1\}$ 사이에, $t = 1$이면 $\max\{1 - r, 0\}$과 $1$ 사이에 유리수 $q$가 있고([[rationals-are-dense]]의 (2)), $0 \le q \le 1$이며 $\lVert qe_1 - te_1 \rVert = |q - t| < r$입니다([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)). 그러면 $qe_1 \in E \subseteq \overline{E}$가 그 공 안에 있어 모순입니다.

따라서 $\overline{E}$는 $\{te_1 : 0 \le t \le 1\}$을 포함하고, 이 집합은 $0e_1$과 $1e_1$이 정하는 비퇴화 닫힌 상자입니다([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (7)의 (i)). (5)에 의해 $\overline{E}$는 부피가 $0$이 아니고, (3)의 (ii)에 의해 $E$도 부피가 $0$이 아닙니다. 유한 상자 덮개의 합집합은 닫힌집합이어서, $E$를 덮으면 그 폐포까지 덮어 버립니다.
:::

## 확인 질문

:::check[$(0, 0)$과 $(1, 1)$이 정하는 정사각형의 네 변의 합집합은 부피가 $0$인가?]
그렇습니다. 아래 변은 $(0, 0)$과 $(1, 0)$, 위 변은 $(0, 1)$과 $(1, 1)$, 왼쪽 변은 $(0, 0)$과 $(0, 1)$, 오른쪽 변은 $(1, 0)$과 $(1, 1)$이 정하는 퇴화 닫힌 상자입니다. (1)의 (iv)에 의해 넷 다 부피가 $0$이고, (2)의 (ii)에 의해 그 합집합도 부피가 $0$입니다. 이 네 상자로 된 유한족이 부피의 합이 $0$인 유한 상자 덮개라고 바로 말해도 됩니다.
:::

:::check[$(0, 0)$과 $(1, 1)$이 정하는 상자의 대각선 $E$에서 $\sigma(\mathbf{P}_m, E)$는 얼마인가?]
$R$를 그 상자, $E = \{(t, t) : 0 \le t \le 1\}$, $\mathbf{P}_m$을 $R$의 $m$등분 균등 분할이라 합시다. $\mathbf{P}_m$의 작은 상자는 $[\tfrac{i-1}{m}, \tfrac{i}{m}]$과 $[\tfrac{j-1}{m}, \tfrac{j}{m}]$을 변으로 하는 정사각형이고, 대각선과 만나는 것은 두 구간이 만날 때, 곧 $|i - j| \le 1$일 때입니다. 그런 $(i, j)$는 $i = j$인 것 $m$개와 $|i - j| = 1$인 것 $2(m - 1)$개, 모두 $3m - 2$개이고, 하나의 부피가 $\tfrac{1}{m^2}$이므로 $\sigma(\mathbf{P}_m, E) = \tfrac{3m - 2}{m^2} < \tfrac{3}{m}$입니다. 양수 $\varepsilon$이 주어지면 [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $N \le m$인 모든 $m$에서 $\tfrac{1}{m} < \tfrac{\varepsilon}{3}$인 자연수 $N$이 있으므로, (4)의 (iii)에 의해 $E$는 부피가 $0$입니다.
:::
