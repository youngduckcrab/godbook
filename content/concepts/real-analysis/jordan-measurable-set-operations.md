---
title: 조르당 가측 집합의 연산
title_en: Operations on Jordan Measurable Sets
aliases: [조르당 가측 집합의 합집합, 조르당 가측 집합의 교집합, 부피의 가법성, 부피의 부분가법성, 포함배제, finite additivity of volume, Jordan measurable sets form an algebra]
kind: theorem
field: real-analysis
msc: ["26B15", "28A75"]
level: undergrad
summary: "ℝⁿ 의 두 조르당 가측 집합의 합집합, 교집합, 차집합과 조르당 가측 집합의 폐포와 내부는 조르당 가측이다. 부피는 vol(S ∪ T) + vol(S ∩ T) = vol(S) + vol(T) 를 만족하고, 유한 개의 합집합의 부피는 부피의 합 이하이며 두 집합씩의 교집합이 모두 부피 0 이면 같다. 폐포와 내부의 부피는 원래 집합의 부피와 같고, 부피가 0 인 집합을 더하거나 빼도 부피가 그대로이다."
requires: [set, subset, set-operations, complement, de-morgan-laws-sets, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, mathematical-induction, finite-sum-of-reals, indicator-function, topological-space, topology-examples, closed-set, interior-and-closure, boundary, boundary-closure-and-cluster-points, closure-of-union-and-intersection, compact-metric-closed-and-bounded, euclidean-metric-on-rn, heine-borel-in-rn, closed-box-in-rn, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, set-of-content-zero, jordan-measurable-set]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.5.1 소절, Proposition 10.5.2 (p.123–124); 10.5.2 소절, Proposition 10.5.7 (p.125); 10.5.4 소절, Exercise 10.5.1, Exercise 10.5.5 (p.127); 10.1.6 소절, Exercise 10.1.8 (p.101)"
    checked: original
    note: "Lebl 의 Proposition 10.5.2 는 유계인 조르당 가측 집합 S, T 의 폐포, 내부, S ∪ T, S ∩ T, S \\ T 가 조르당 가측이라고 진술하고, 증명은 Exercise 10.5.1 로 남긴다. 이 항목의 (2)가 그것이고, 증명은 (1)의 경계의 포함과 '조르당 가측 집합과 부피'의 (5)(경계가 부피 0)로 한다. Proposition 10.5.7(p.125, 서로소인 두 조르당 가측 집합 위의 적분의 가법성)에 값이 1 인 함수를 넣으면 이 항목의 (4)의 등호에서 N = 2 이고 두 집합이 서로소인 경우가 된다. Exercise 10.5.5 는 닫혀 있고 measure zero 인 집합 K 에 대하여 (a) 유계인 K 가 조르당 가측이라는 것과 (b) S \\ K 가 조르당 가측이라는 것을 묻고, (c)는 유계인 조르당 가측 집합 S 와 measure zero 인 유계 집합 T 로서 T 도 S \\ T 도 조르당 가측이 아닌 것을 만들라고 한다. 이 항목의 (6)은 measure zero 대신 부피가 0 인 집합(닫혀 있지 않아도 된다)으로 진술한 것이다. Exercise 10.1.8(p.101)은 합집합이 직사각형이고 교집합이 한 변의 길이가 0 인 직사각형인 두 직사각형 R′, R″ 에서 R′, R″ 위의 적분을 더하면 R′ ∪ R″ 위의 적분이 된다는 것을 묻고, 예시 '한 변을 맞댄 두 정사각형'은 같은 배치에서 부피를 더하는 같은 발상이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, 'Properties of Multiple Integrals', Theorem 7.1.30, Corollary 7.1.31, trench_real_analysis.tex:32637–32692; 7.3 Change of Variables in Multiple Integrals, 7.3절 연습문제 3, 4, trench_real_analysis.tex:36196–36212"
    checked: original
    note: "Trench 7.3절 연습문제 3 은 S_1, S_2 가 Jordan measurable 이면 S_1 ∪ S_2 와 S_1 ∩ S_2 도 그렇다는 것을, 연습문제 4 의 (a)는 S̄ 가 Jordan measurable 이고 V(S̄) = V(S) 라는 것과 'S̄ 가 Jordan measurable 이면 S 도 그래야 하는가'를, (b)는 Jordan measurable 인 S 의 Jordan measurable 부분집합 T 에 대하여 S − T 가 Jordan measurable 이라는 것을 묻는다. 이 항목의 (2)와 (5)가 그것이고, (2)의 차집합은 T ⊆ S 를 가정하지 않는다. Theorem 7.1.30 은 서로소인 두 집합 위의 적분의 가법성을, Corollary 7.1.31 은 교집합이 zero content 인 두 집합 위의 가법성을 진술한다. 피적분함수가 1 인 경우가 이 항목의 (4)의 등호(N = 2)이다. Example 7.1.11(trench_real_analysis.tex:32695–32730)은 선분 {(0, y) : 0 ≤ y ≤ 1} 에서 만나는 두 영역에 Corollary 7.1.31 을 쓴다. 예시 '한 변을 맞댄 두 정사각형'은 선분에서 만나는 두 집합의 부피를 더하는 같은 발상이다. 확인 질문 '$S$가 조르당 가측이고 $R$가 $S$를 포함하는 비퇴화 닫힌 상자이면, $R - S$는 조르당 가측인가? 부피는 얼마인가?'는 연습문제 4 의 (b)에서 큰 집합을 상자로 둔 것과 같은 대상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Trench Def 7.1.17 메모 원문 대조, 조르당 가측이 아닌 집합 위 영함수 경계 경우, 부분집합 위의 적분 (8) 추가). 독립 검토 없음."
added: 2026-12-03
---

:::statement
집합, 부분집합, 합집합, 교집합, 차집합은 [[set]], [[subset]], [[set-operations|집합의 연산]]의 것이다. $n$은 자연수이고, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 주며, 내부 $\operatorname{Int}$, 폐포 $\overline{S}$, 경계 $\partial S$는 [[interior-and-closure]]와 [[boundary|경계]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. 유한 합 $\sum_{i=1}^{N}$은 [[finite-sum-of-reals]]의 것이다. 아래에서 $S$, $T$는 $\mathbb{R}^n$의 부분집합이다.

1. (경계의 포함) 모든 $S$, $T$에서 다음이 성립한다.
   $$
   \begin{gathered}
   \partial(S \cup T) \subseteq \partial S \cup \partial T, \\
   \partial(S \cap T) \subseteq \partial S \cup \partial T, \\
   \partial(S - T) \subseteq \partial S \cup \partial T, \\
   \partial \overline{S} \subseteq \partial S, \quad \partial(\operatorname{Int} S) \subseteq \partial S
   \end{gathered}
   $$
2. (조르당 가측 집합의 연산) $S$와 $T$가 조르당 가측이면 $S \cup T$, $S \cap T$, $S - T$, $\overline{S}$, $\operatorname{Int} S$는 조르당 가측이다.
3. (두 집합의 부피) $S$와 $T$가 조르당 가측이면
   $$
   \begin{aligned}
   &\operatorname{vol}(S \cup T) + \operatorname{vol}(S \cap T) \\
   &\quad = \operatorname{vol}(S) + \operatorname{vol}(T)
   \end{aligned}
   $$
   이고, $\operatorname{vol}(S \cup T) \le \operatorname{vol}(S) + \operatorname{vol}(T)$, $\operatorname{vol}(S - T) = \operatorname{vol}(S) - \operatorname{vol}(S \cap T)$이다. 특히 $T \subseteq S$이면 $\operatorname{vol}(S - T) = \operatorname{vol}(S) - \operatorname{vol}(T)$이다.
4. (유한 개의 합집합) $N$이 자연수이고 $S_1, \dots, S_N$이 모두 조르당 가측이라 하자. 합집합 $\{x \in \mathbb{R}^n : x \in S_i \text{인 } i \in \{1, \dots, N\}\text{이 있다}\}$를 $S_1 \cup \dots \cup S_N$으로 쓰면, 이것은 조르당 가측이고
   $$
   \operatorname{vol}(S_1 \cup \dots \cup S_N) \le \sum_{i=1}^{N} \operatorname{vol}(S_i)
   $$
   이다. $i \ne j$인 $\{1, \dots, N\}$의 모든 원소 $i$, $j$에서 $S_i \cap S_j$가 부피가 $0$이면 등호가 성립한다.
5. (폐포와 내부의 부피) $S$가 조르당 가측이면 $\operatorname{vol}(\overline{S}) = \operatorname{vol}(\operatorname{Int} S) = \operatorname{vol}(S)$이다.
6. (부피가 $0$인 집합을 더하고 빼기) $S$가 조르당 가측이고 $E \subseteq \mathbb{R}^n$이 부피가 $0$이면 $S \cup E$와 $S - E$는 조르당 가측이고 $\operatorname{vol}(S \cup E) = \operatorname{vol}(S - E) = \operatorname{vol}(S)$이다.
:::

:::english
Sets, subsets, unions, intersections and differences are as in the corresponding entries. $n$ is a natural number, $\mathbb{R}^n$ carries the euclidean metric and its metric topology, and the interior $\operatorname{Int}$, the closure $\overline{S}$ and the boundary $\partial S$ are as in the corresponding entries. Sets of content zero, Jordan measurability and the volume $\operatorname{vol}$ are as in the corresponding entries, and the finite sum $\sum_{i=1}^{N}$ is as in the entry on finite sums of reals. Below, $S$ and $T$ are subsets of $\mathbb{R}^n$.

1. (Inclusions of boundaries) For all $S$ and $T$,
   $$
   \begin{gathered}
   \partial(S \cup T) \subseteq \partial S \cup \partial T, \\
   \partial(S \cap T) \subseteq \partial S \cup \partial T, \\
   \partial(S - T) \subseteq \partial S \cup \partial T, \\
   \partial \overline{S} \subseteq \partial S, \quad \partial(\operatorname{Int} S) \subseteq \partial S.
   \end{gathered}
   $$
2. (Operations on Jordan measurable sets) If $S$ and $T$ are Jordan measurable, then so are $S \cup T$, $S \cap T$, $S - T$, $\overline{S}$ and $\operatorname{Int} S$.
3. (Volume of two sets) If $S$ and $T$ are Jordan measurable, then
   $$
   \begin{aligned}
   &\operatorname{vol}(S \cup T) + \operatorname{vol}(S \cap T) \\
   &\quad = \operatorname{vol}(S) + \operatorname{vol}(T),
   \end{aligned}
   $$
   $\operatorname{vol}(S \cup T) \le \operatorname{vol}(S) + \operatorname{vol}(T)$ and $\operatorname{vol}(S - T) = \operatorname{vol}(S) - \operatorname{vol}(S \cap T)$. In particular, if $T \subseteq S$ then $\operatorname{vol}(S - T) = \operatorname{vol}(S) - \operatorname{vol}(T)$.
4. (Finite unions) Let $N$ be a natural number and $S_1, \dots, S_N$ Jordan measurable. Writing $S_1 \cup \dots \cup S_N$ for the union $\{x \in \mathbb{R}^n : x \in S_i \text{ for some } i \in \{1, \dots, N\}\}$, this set is Jordan measurable and
   $$
   \operatorname{vol}(S_1 \cup \dots \cup S_N) \le \sum_{i=1}^{N} \operatorname{vol}(S_i).
   $$
   If $S_i \cap S_j$ has content zero for all elements $i \ne j$ of $\{1, \dots, N\}$, equality holds.
5. (Volume of the closure and the interior) If $S$ is Jordan measurable, then $\operatorname{vol}(\overline{S}) = \operatorname{vol}(\operatorname{Int} S) = \operatorname{vol}(S)$.
6. (Adding and removing a set of content zero) If $S$ is Jordan measurable and $E \subseteq \mathbb{R}^n$ has content zero, then $S \cup E$ and $S - E$ are Jordan measurable and $\operatorname{vol}(S \cup E) = \operatorname{vol}(S - E) = \operatorname{vol}(S)$.
:::

## 직관

[[jordan-measurable-set|조르당 가측 집합과 부피]]의 (5)에 의해 조르당 가측이라는 것은 경계가 얇다(부피가 $0$이다)는 것입니다. 두 집합을 합치거나 겹치는 부분만 남기거나 한쪽을 도려내면 새 집합의 경계는 원래 두 경계에서 온 점들로만 이루어집니다((1)). 얇은 것 두 개를 합쳐도 얇으므로 결과도 조르당 가측입니다((2)).

부피의 식 (3)은 지시함수의 등식 $\chi_{S \cup T} + \chi_{S \cap T} = \chi_S + \chi_T$를 적분한 것입니다. 두 집합에 함께 든 점은 왼쪽과 오른쪽에서 두 번씩, 한쪽에만 든 점은 한 번씩 세어집니다. 그래서 겹치는 부분의 부피가 $0$이면 부피가 그대로 더해지고((4)), 겹쳐도 합집합의 부피가 부피의 합을 넘지는 않습니다.

(5)와 (6)은 경계나 부피가 $0$인 집합이 부피에 아무것도 보태지 않는다는 것입니다. 닫힌 정사각형과 열린 정사각형의 넓이가 같은 것이 그 예입니다.

## 증명

:::idea
(1)은 위상수학 입문의 폐포·내부·경계의 등식으로 하는 집합 계산입니다. (2)는 (1)과 경계로 하는 판정입니다. (3)은 모든 집합을 품는 한 상자 위에서 지시함수의 등식을 적분합니다. (4)는 $N$에 대한 귀납이고, (5)와 (6)은 (3)에 부피가 $0$인 집합을 넣은 것입니다.
:::

:::hint
$\partial(S \cap T)$는 [[boundary|경계]]의 (1)에 의해 $\partial\bigl(\mathbb{R}^n - (S \cap T)\bigr)$와 같고, $\mathbb{R}^n - (S \cap T)$는 두 여집합의 합집합입니다.
:::

:::proof
"조르당 ($n$)", "부피 0 ($n$)", "지시 ($n$)", "단조 ($n$)"는 각각 [[jordan-measurable-set]], [[set-of-content-zero]], [[indicator-function]], [[linearity-and-monotonicity-on-a-box]]의 번호이다. "내부·폐포 ($n$)", "경계 ($n$)", "경계·폐포 ($n$)", "폐포 연산 ($n$)", "유계 ($n$)"는 [[interior-and-closure]], [[boundary]], [[boundary-closure-and-cluster-points|경계와 폐포]], [[closure-of-union-and-intersection|합집합의 폐포]], [[compact-metric-closed-and-bounded|거리공간의 유계]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호이다. 이 증명에서 $X = \mathbb{R}^n$으로 쓰고, $A \subseteq X$의 여집합 $X - A$를 쓴다.

**1의 증명.** 경계·폐포 (2)에 의해 모든 $A \subseteq X$에서 $\partial A = \overline{A} \cap \overline{X - A}$이다.

$\partial(S \cup T)$: $x \in \partial(S \cup T)$라 하자. 폐포 연산 (1)에 의해 $x \in \overline{S \cup T} = \overline{S} \cup \overline{T}$이다. $X - (S \cup T)$는 $X - S$와 $X - T$에 포함되므로 내부·폐포 (4)에 의해 $x \in \overline{X - (S \cup T)}$는 $\overline{X - S}$와 $\overline{X - T}$에 함께 든다. 그래서 $x \in \overline{S}$이면 $x \in \overline{S} \cap \overline{X - S} = \partial S$이고, $x \in \overline{T}$이면 $x \in \partial T$이다.

$\partial(S \cap T)$: [[de-morgan-laws-sets|드 모르간 법칙]]의 (1)에 의해 $X - (S \cap T) = (X - S) \cup (X - T)$이다. 경계 (1)과 방금 보인 것에 의해
$$
\begin{aligned}
\partial(S \cap T) &= \partial\bigl((X - S) \cup (X - T)\bigr) \\
&\subseteq \partial(X - S) \cup \partial(X - T) \\
&= \partial S \cup \partial T
\end{aligned}
$$
이다.

$\partial(S - T)$: $S - T = S \cap (X - T)$이므로 방금 보인 것과 경계 (1)에 의해 $\partial(S - T) \subseteq \partial S \cup \partial(X - T) = \partial S \cup \partial T$이다.

$\partial \overline{S}$: 경계·폐포 (3)과 내부·폐포 (5)에 의해 $\partial \overline{S} = \overline{\overline{S}} - \operatorname{Int} \overline{S} = \overline{S} - \operatorname{Int} \overline{S}$이다. 내부·폐포 (1)에 의해 $S \subseteq \overline{S}$이므로 같은 (4)에 의해 $\operatorname{Int} S \subseteq \operatorname{Int} \overline{S}$이다. 그래서 $\partial \overline{S} \subseteq \overline{S} - \operatorname{Int} S = \partial S$이다(경계·폐포 (3)).

$\partial(\operatorname{Int} S)$: 같은 까닭으로 $\partial(\operatorname{Int} S) = \overline{\operatorname{Int} S} - \operatorname{Int}(\operatorname{Int} S) = \overline{\operatorname{Int} S} - \operatorname{Int} S$이다. $\operatorname{Int} S \subseteq S$이므로 내부·폐포 (4)에 의해 $\overline{\operatorname{Int} S} \subseteq \overline{S}$이고, $\partial(\operatorname{Int} S) \subseteq \overline{S} - \operatorname{Int} S = \partial S$이다.

**2의 증명.** 조르당 (5)에 의해 $S$와 $T$는 유계이고 $\partial S$, $\partial T$는 부피가 $0$이다. 부피 0 (2)의 (i)에 의해 $\partial S \cup \partial T$는 부피가 $0$이고, (1)과 부피 0 (1)의 (i)에 의해 $\partial(S \cup T)$, $\partial(S \cap T)$, $\partial(S - T)$, $\partial \overline{S}$, $\partial(\operatorname{Int} S)$는 모두 부피가 $0$이다. 유계는 유계 (1)의 (i), (iii)에 의해 합집합과 부분집합으로 넘어가므로 $S \cup T$, $S \cap T$, $S - T$, $\operatorname{Int} S$는 유계이다. 조르당 (1)의 (iii)에 의해 $\overline{S}$는 어떤 닫힌 상자 $R$의 부분집합이고, $R$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (3)에 의해 콤팩트이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 유계이며, 유계 (1)의 (i)에 의해 $\overline{S}$도 유계이다. 조르당 (5)에 의해 다섯 집합은 모두 조르당 가측이다.

**3의 증명.** (2)에 의해 $S \cup T$는 조르당 가측이므로, 조르당 (1)의 (ii), (iii)에 의해 $S \cup T \subseteq \overline{S \cup T} \subseteq R$인 비퇴화 닫힌 상자 $R$가 있다. $S$, $T$, $S \cup T$, $S \cap T$, $S - T$는 모두 $R$의 부분집합이고 (2)에 의해 조르당 가측이므로, 조르당 (1)의 (i)에 의해 그 지시함수는 모두 $R$에서 리만 적분가능하고 적분이 각 집합의 부피이다. 지시 (3)에 의해 모든 점 $x$에서
$$
\begin{aligned}
&\chi_{S \cup T}(x) + \chi_{S \cap T}(x) \\
&\quad = \chi_S(x) + \chi_T(x), \\
&\chi_{S - T}(x) = \chi_S(x) - \chi_{S \cap T}(x)
\end{aligned}
$$
이다(첫째 식은 $\chi_{S \cup T} = \chi_S + \chi_T - \chi_S\chi_T$와 $\chi_{S \cap T} = \chi_S\chi_T$에서, 둘째 식은 $\chi_{S - T} = \chi_S(1 - \chi_T) = \chi_S - \chi_S\chi_T$에서). 이 등식들을 $R$로 제한한 것에 단조 (3)(선형성)을 쓰면 부피의 두 등식을 얻는다. 조르당 (6)에 의해 $0 \le \operatorname{vol}(S \cap T)$이므로 첫째 등식에서 $\operatorname{vol}(S \cup T) \le \operatorname{vol}(S) + \operatorname{vol}(T)$이다. $T \subseteq S$이면 $S \cap T = T$이므로 마지막 등식을 얻는다.

**4의 증명.** $N$에 대한 귀납으로, "조르당 가측 집합 $S_1, \dots, S_N$마다 $S_1 \cup \dots \cup S_N$은 조르당 가측이고 부등식이 성립하며, 두 집합씩의 교집합이 모두 부피가 $0$이면 등호가 성립한다"를 보인다([[mathematical-induction]]).

$N = 1$이면 $S_1 \cup \dots \cup S_N = S_1$이고 [[finite-sum-of-reals]]에 의해 오른쪽 합은 $\operatorname{vol}(S_1)$이므로 등호로 성립한다.

$N$에서 성립한다 하고 $S_1, \dots, S_{N+1}$이 조르당 가측이라 하자. $U = S_1 \cup \dots \cup S_N$으로 두면 $S_1 \cup \dots \cup S_{N+1} = U \cup S_{N+1}$이다($x \in S_i$인 $i \le N + 1$이 있는 것은 정확히 그런 $i \le N$이 있거나 $x \in S_{N+1}$일 때이다). 귀납 가정에 의해 $U$는 조르당 가측이므로 (2)에 의해 $U \cup S_{N+1}$은 조르당 가측이다. (3)과 귀납 가정, [[finite-sum-of-reals]]의 마지막 항을 떼는 등식에 의해
$$
\begin{aligned}
&\operatorname{vol}(U \cup S_{N+1}) \\
&\quad \le \operatorname{vol}(U) + \operatorname{vol}(S_{N+1}) \\
&\quad \le \sum_{i=1}^{N+1} \operatorname{vol}(S_i)
\end{aligned}
$$
이다(순서 (2)의 (ii)). 이제 $i \ne j$이면 $S_i \cap S_j$가 부피가 $0$이라 하자. $U \cap S_{N+1}$은 $\{x : x \in S_i \cap S_{N+1} \text{인 } i \le N\text{이 있다}\}$이고, $S_1 \cap S_{N+1}, \dots, S_N \cap S_{N+1}$은 모두 부피가 $0$이므로 부피 0 (2)의 (ii)에 의해 $U \cap S_{N+1}$은 부피가 $0$이고, 조르당 (3)에 의해 $\operatorname{vol}(U \cap S_{N+1}) = 0$이다. (3)의 첫째 등식에 의해 $\operatorname{vol}(U \cup S_{N+1}) = \operatorname{vol}(U) + \operatorname{vol}(S_{N+1})$이다. $S_1, \dots, S_N$도 두 집합씩의 교집합이 부피가 $0$이므로 귀납 가정에 의해 $\operatorname{vol}(U) = \sum_{i=1}^{N} \operatorname{vol}(S_i)$이고, 위의 두 부등식이 모두 등호가 된다.

**5의 증명.** (2)에 의해 $\overline{S}$와 $\operatorname{Int} S$는 조르당 가측이다. 내부·폐포 (1)에 의해 $\operatorname{Int} S \subseteq S \subseteq \overline{S}$이므로 조르당 (6)에 의해
$$
\operatorname{vol}(\operatorname{Int} S) \le \operatorname{vol}(S) \le \operatorname{vol}(\overline{S})
$$
이다. 경계·폐포 (3)에 의해 $\overline{S} - \operatorname{Int} S = \partial S$이고, 조르당 (5)에 의해 $\partial S$는 부피가 $0$이므로 조르당 (3)에 의해 $\operatorname{vol}(\partial S) = 0$이다. $\operatorname{Int} S \subseteq \overline{S}$이므로 (3)의 마지막 등식에 의해 $\operatorname{vol}(\overline{S}) - \operatorname{vol}(\operatorname{Int} S) = \operatorname{vol}(\partial S) = 0$이다. 그래서 위의 부등식의 양 끝이 같고, 순서 (1)의 (ii)에 의해 세 값이 같다.

**6의 증명.** 조르당 (3)에 의해 $E$는 조르당 가측이고 $\operatorname{vol}(E) = 0$이므로, (2)에 의해 $S \cup E$, $S - E$, $S \cap E$는 조르당 가측이다. $S \cap E \subseteq E$이므로 부피 0 (1)의 (i)과 조르당 (3)에 의해 $\operatorname{vol}(S \cap E) = 0$이다. (3)에 의해
$$
\begin{aligned}
\operatorname{vol}(S \cup E) &= \operatorname{vol}(S) + 0 - 0, \\
\operatorname{vol}(S - E) &= \operatorname{vol}(S) - 0
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[겹치는 두 직사각형]
$\mathbb{R}^2$에서 $(0, 0)$과 $(2, 1)$이 정하는 상자 $B_1$과 $(1, 0)$과 $(3, 1)$이 정하는 상자 $B_2$를 봅시다. [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (10)에 의해 $B_1 \cap B_2$는 $(1, 0)$과 $(2, 1)$이 정하는 상자이고 부피가 $1$입니다. (3)에 의해
$$
\operatorname{vol}(B_1 \cup B_2) = 2 + 2 - 1 = 3
$$
입니다. $B_1 \cup B_2$는 $(0, 0)$과 $(3, 1)$이 정하는 상자이므로 상자의 부피로 계산해도 $3$입니다.
:::

:::example[한 변을 맞댄 두 정사각형]
$(0, 0)$과 $(1, 1)$이 정하는 상자 $B_1$과 $(1, 0)$과 $(2, 1)$이 정하는 상자 $B_2$는 $(1, 0)$과 $(1, 1)$이 정하는 퇴화 상자에서 만납니다. 이 교집합은 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)에 의해 부피가 $0$이므로, (4)의 등호에 의해 $\operatorname{vol}(B_1 \cup B_2) = 1 + 1 = 2$입니다. 서로소가 아니어도 맞닿은 면의 부피가 $0$이면 부피가 그대로 더해집니다.
:::

:::counterexample[같은 정사각형 두 번]
(4)의 등호에는 두 집합씩의 교집합이 부피 $0$이라는 가정이 필요합니다. $S_1 = S_2$가 $(0, 0)$과 $(1, 1)$이 정하는 상자이면 $S_1 \cup S_2 = S_1$이어서 왼쪽은 $1$이고 오른쪽은 $2$입니다. 이때 $S_1 \cap S_2 = S_1$은 비퇴화 상자이므로 [[set-of-content-zero|부피가 0 인 집합]]의 (5)에 의해 부피가 $0$이 아닙니다.
:::

## 확인 질문

:::check[$S$가 조르당 가측이고 $R$가 $S$를 포함하는 비퇴화 닫힌 상자이면, $R - S$는 조르당 가측인가? 부피는 얼마인가?]
조르당 가측이고 부피는 $\operatorname{vol}(R) - \operatorname{vol}(S)$입니다. $R$는 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)에 의해 조르당 가측이므로 (2)에 의해 $R - S$도 그렇고, $S \subseteq R$이므로 (3)의 마지막 등식이 부피를 줍니다.
:::

:::check[조르당 가측인 $S$, $T$가 $\operatorname{vol}(S \cup T) = \operatorname{vol}(S) + \operatorname{vol}(T)$를 만족하면 $S \cap T$에 대하여 무엇을 알 수 있는가?]
$S \cap T$는 부피가 $0$인 집합입니다. (3)의 첫째 등식에서 $\operatorname{vol}(S \cap T) = 0$이고, $S \cap T$는 (2)에 의해 조르당 가측이므로 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3)에 의해 부피가 $0$입니다.
:::
