---
title: 작은 상자 위의 적분과 더하기
title_en: Integrals over Subboxes and Their Sum
aliases: [부분 상자 위의 적분, 상자 밖에서 0 인 함수의 적분, 상자의 지시함수의 적분, 분할의 작은 상자 위의 적분의 합, integral over a subbox, additivity of the integral over subboxes, integral of the indicator of a box]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자 R 와 그 안의 비퇴화 닫힌 상자 R′ 에 대하여, R 에서 적분가능한 함수는 R′ 에서 적분가능하고, R′ 밖에서 0 인 함수는 R 에서 적분가능한 것이 정확히 R′ 에서 적분가능할 때이며 두 적분이 같다는 것을 증명한다. 상자의 지시함수의 적분은 그 상자의 부피이고, 적분은 분할의 작은 상자 위의 적분의 합이며, 두 상자를 포함하는 상자를 거쳐 적분의 값이 상자를 고르는 방법에 따르지 않는다는 것을 함께 진술한다."
requires: [set, subset, set-operations, function, adding-or-removing-an-element, image-and-preimage, finite-set, subset-of-finite-set, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, maximum-of-finite-set, interval, finite-sum-of-reals, finite-product-of-reals, sum-over-a-finite-set, rational-and-irrational-numbers, rationals-are-dense, dirichlet-function, sum-of-integers-and-squares, partition-of-an-interval, closed-box-in-rn, partition-of-a-box, refinement-of-a-box-partition, darboux-sums-on-a-box, riemann-integral-on-a-box, darboux-sums-and-mesh-on-a-box, linearity-and-monotonicity-on-a-box]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.3 소절, Proposition 10.1.13 (p.97); 10.1.6 소절, Exercise 10.1.6, 10.1.7, 10.1.8, 10.1.9, 10.1.10 (p.101)"
    checked: original
    note: "(2)는 출처 Proposition 10.1.13(p.97)이다. 출처의 증명도 S 의 분할을 R 의 끝점을 넣어 세분하고 P̃_i = P_i ∩ [a_i, b_i] 를 R 의 분할로 삼으며, 'P̃ 의 작은 직사각형은 P 의 작은 직사각형이다'라고 적고 그림 10.3 으로 보인다. 이 항목은 그 대응을 (1)의 첨수 옮기기로 증명한다. (3)의 거꾸로 방향(R′ 에서 적분가능하면 R 에서 적분가능하고 적분이 같다)은 출처 Exercise 10.1.7(p.101)이다. 출처는 그 연습문제를 'R∖R′ 의 폐포에서도 0 인 경우를 먼저 하고, f 를 그런 함수 g 와 ∂R′ 밖에서 0 인 h 의 합으로 쓰라'(Exercise 10.1.6 을 보라)는 단계로 나눈다. 이 항목은 R′ 에 맞닿은 작은 상자들의 부피 합을 메시로 눌러 한 번에 보인다. (5)의 등식은 Exercise 10.1.8(p.101, 한 변이 0 인 직사각형에서 만나는 두 직사각형 R′, R″ 위의 적분의 합)의 등식을 분할의 모든 작은 상자로 넓힌 꼴이다. 출처의 연습문제는 두 조각에서 적분가능하면 전체에서 적분가능하다는 방향을 묻고, (5)는 전체에서 적분가능하다고 가정한다. (4)는 Exercise 10.1.10(p.101, 상자 R 의 지시함수의 S 위의 적분, 힌트 S ∩ R)의 R ⊆ S 인 경우이다. (6)은 Exercise 10.1.9(p.101, 받침을 품는 두 상자 위의 적분이 같다)와 같은 발상이다. 예시 '작은 상자 밖에서 0 인 일차식'은 Exercise 10.1.7 과 같은 대상을 다룬다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Definition 7.1.17, trench_real_analysis.tex:32311–32334; Lemma 7.1.29, Theorem 7.1.30, trench_real_analysis.tex:32591–32677; 7.1절 연습문제 6, 26, 27, 28, trench_real_analysis.tex:32821–32834, 32945–32985"
    checked: original
    note: "(2)는 연습문제 7.1.26(tex:32945–32948, 적분가능하면 모든 부분 직사각형에서 적분가능)이고, (3)은 연습문제 7.1.27 의 (a)(tex:32950–32960, R ⊆ R̃ 이고 R 밖에서 0 인 g 는 R̃ 에서 적분가능한 것이 정확히 R 에서 적분가능할 때이고 두 적분이 같다)이다. 출처는 그 (b)에서 이것으로 Definition 7.1.17(tex:32311–32334, 유계집합 위의 적분을 그 집합을 품는 직사각형 위에서 0 으로 늘인 함수의 적분으로 정의)이 직사각형을 고르는 방법에 따르지 않음을 보이라고 묻고, 이 항목의 (6)이 그 꼴이다. (5)는 연습문제 7.1.28 의 (a)(tex:32969–32975)이다. 출처는 셋을 모두 연습문제로 남긴다. Lemma 7.1.29 와 Theorem 7.1.30 은 유계집합 위의 적분에 대한 것으로 같은 0 으로 늘이기를 쓴다. 반례 '작은 상자 밖에서 디리클레 꼴인 함수'는 연습문제 6(tex:32821–32834)과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(출처 연습문제 대조, 경계 경우 R₁∩R₂ = ∅). 독립 검토 없음."
added: 2026-12-02
---

:::statement
$\mathbb{R}^n$의 닫힌 상자, 비퇴화, 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할, 그 점 $t_{k,i}$와 $\ell_k$, 첨수 열의 집합 $\Lambda(\mathbf{P})$, 작은 상자 $R_\alpha$는 [[partition-of-a-box|상자의 분할]]의 것이며, 세분과 공통 세분은 [[refinement-of-a-box-partition|상자의 분할의 세분]]의 것이다. 다르부 합은 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이고, 리만 적분가능, "$R'$에서 적분가능"(제한 $f|_{R'}$이 적분가능하다는 것)과 $\int_{R'} f$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set]]의 것이다. 아래에서 $n$은 자연수이고, $R$는 $a$와 $b$가 정하는 $\mathbb{R}^n$의 비퇴화 닫힌 상자, $R'$은 $a'$과 $b'$이 정하는 비퇴화 닫힌 상자이며 $R' \subseteq R$이다.

1. (작은 상자에 맞춘 분할) $\mathbf{P}$가 $R$의 분할이고 모든 $k$에서 $a'_k, b'_k \in P_k$라 하자.
   - (i) $k$마다 $t_{k,s_k} = a'_k$, $t_{k,e_k} = b'_k$인 정수 $s_k$, $e_k$가 정확히 하나씩 있고 $0 \le s_k < e_k \le \ell_k$이다. $k$에서의 값이 $P_k \cap [a'_k, b'_k]$인 함수는 $R'$의 분할이고, 그 $k$번째 축의 $j$번째 점은 $t_{k,s_k+j}$이다($0 \le j \le e_k - s_k$). 이 분할을 $\mathbf{P}$의 $R'$ **부분**이라 하고 $\mathbf{P}_{R'}$으로 쓴다.
   - (ii) $\beta \in \Lambda(\mathbf{P}_{R'})$이면, $k$에서의 값이 $\beta(k) + s_k$인 함수 $\beta + s$는 $\Lambda(\mathbf{P})$의 원소이고, $\mathbf{P}_{R'}$의 $\beta$번째 작은 상자는 $R_{\beta + s}$이다. $\beta$에 $\beta + s$를 짝짓는 함수는 $\Lambda(\mathbf{P}_{R'})$에서 집합 $\{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \subseteq R'\}$으로의 전단사이고, $R_\alpha \subseteq R'$인 것은 정확히 모든 $k$에서 $s_k + 1 \le \alpha(k) \le e_k$일 때이다.
   - (iii) $R$의 모든 분할 $\mathbf{P}$에 대하여 $k$에서의 값이 $P_k \cup \{a'_k, b'_k\}$인 함수는 $\mathbf{P}$의 세분이고 (i)의 가정을 만족한다. $R'$의 모든 분할 $\mathbf{Q}$에 대하여 $k$에서의 값이 $Q_k \cup \{a_k, b_k\}$인 함수는 (i)의 가정을 만족하는 $R$의 분할이고, 그 $R'$ 부분은 $\mathbf{Q}$이다.
2. (작은 상자에서의 적분가능) $f : R \to \mathbb{R}$가 유계이고 $\mathbf{P}$가 (1)의 가정을 만족하면, $f|_{R'}$은 유계이고
   $$
   \begin{aligned}
   &U(\mathbf{P}_{R'}, f|_{R'}) - L(\mathbf{P}_{R'}, f|_{R'}) \\
   &\quad \le U(\mathbf{P}, f) - L(\mathbf{P}, f)
   \end{aligned}
   $$
   이다. $f$가 $R$ 위에서 리만 적분가능하면 $f$는 $R'$에서 리만 적분가능하다.
3. (작은 상자 밖에서 $0$인 함수) $f : R \to \mathbb{R}$가 $R - R'$의 모든 점에서 $0$이라 하자. $f$가 $R$ 위에서 리만 적분가능한 것은 정확히 $f$가 $R'$에서 리만 적분가능할 때이고, 그때
   $$
   \int_R f = \int_{R'} f
   $$
   이다.
4. (상자의 지시함수) $R'$의 점에서 $1$, $R - R'$의 점에서 $0$인 함수 $f : R \to \mathbb{R}$는 리만 적분가능하고 $\int_R f = \operatorname{vol}(R')$이다.
5. (분할의 작은 상자 위의 적분의 합) $f : R \to \mathbb{R}$가 리만 적분가능하고 $\mathbf{P}$가 $R$의 분할이면, 모든 $\alpha \in \Lambda(\mathbf{P})$에서 $f$는 $R_\alpha$에서 리만 적분가능하고
   $$
   \int_R f = \sum_{\alpha \in \Lambda(\mathbf{P})} \int_{R_\alpha} f
   $$
   이다. 오른쪽은 $\alpha$에서의 값이 $\int_{R_\alpha} f$인 함수 $\Lambda(\mathbf{P}) \to \mathbb{R}$의 합이다.
6. (상자를 고르는 방법에 따르지 않음) $R_1$, $R_2$가 $\mathbb{R}^n$의 비퇴화 닫힌 상자이고 $R_i$가 $a^{(i)}$와 $b^{(i)}$로 정해진다고 하자($i = 1, 2$, 괄호 안의 $i$는 번호이다). $k$에서의 값이 $\min\{a^{(1)}_k, a^{(2)}_k\}$, $\max\{b^{(1)}_k, b^{(2)}_k\}$인 두 점이 정하는 닫힌 상자 $R_3$은 비퇴화이고 $R_1 \cup R_2 \subseteq R_3$이다. $R_3 \subseteq D \subseteq \mathbb{R}^n$이고 $h : D \to \mathbb{R}$가 $R_3 - (R_1 \cap R_2)$의 모든 점에서 $0$이면, $h$가 $R_1$에서 리만 적분가능한 것은 정확히 $R_2$에서 리만 적분가능할 때이고, 그때 $\int_{R_1} h = \int_{R_2} h$이다.
:::

:::english
The closed boxes of $\mathbb{R}^n$, nondegeneracy and the volume $\operatorname{vol}$, partitions of a box, their points $t_{k,i}$ and $\ell_k$, the set of index sequences $\Lambda(\mathbf{P})$, the subboxes $R_\alpha$, refinements and common refinements, Darboux sums, Riemann integrability, "integrable on $R'$" (the restriction $f|_{R'}$ is integrable), $\int_{R'} f$ and sums over finite sets are those of the earlier entries. Below, $n$ is a natural number, $R$ is the nondegenerate closed box in $\mathbb{R}^n$ determined by $a$ and $b$, $R'$ is the nondegenerate closed box determined by $a'$ and $b'$, and $R' \subseteq R$.

1. (Partitions fitted to a subbox) Let $\mathbf{P}$ be a partition of $R$ with $a'_k, b'_k \in P_k$ for every $k$.
   - (i) For each $k$ there are exactly one integer $s_k$ and exactly one integer $e_k$ with $t_{k,s_k} = a'_k$ and $t_{k,e_k} = b'_k$, and $0 \le s_k < e_k \le \ell_k$. The function whose value at $k$ is $P_k \cap [a'_k, b'_k]$ is a partition of $R'$, and the $j$-th point of its $k$-th axis is $t_{k,s_k+j}$ ($0 \le j \le e_k - s_k$). This partition is called the **part of $\mathbf{P}$ in $R'$** and is written $\mathbf{P}_{R'}$.
   - (ii) If $\beta \in \Lambda(\mathbf{P}_{R'})$, then the function $\beta + s$ whose value at $k$ is $\beta(k) + s_k$ belongs to $\Lambda(\mathbf{P})$, and the $\beta$-th subbox of $\mathbf{P}_{R'}$ is $R_{\beta + s}$. The function sending $\beta$ to $\beta + s$ is a bijection from $\Lambda(\mathbf{P}_{R'})$ onto the set $\{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \subseteq R'\}$, and $R_\alpha \subseteq R'$ holds exactly when $s_k + 1 \le \alpha(k) \le e_k$ for every $k$.
   - (iii) For every partition $\mathbf{P}$ of $R$, the function whose value at $k$ is $P_k \cup \{a'_k, b'_k\}$ is a refinement of $\mathbf{P}$ satisfying the hypothesis of (i). For every partition $\mathbf{Q}$ of $R'$, the function whose value at $k$ is $Q_k \cup \{a_k, b_k\}$ is a partition of $R$ satisfying the hypothesis of (i), and its part in $R'$ is $\mathbf{Q}$.
2. (Integrability on a subbox) If $f : R \to \mathbb{R}$ is bounded and $\mathbf{P}$ satisfies the hypothesis of (1), then $f|_{R'}$ is bounded and
   $$
   \begin{aligned}
   &U(\mathbf{P}_{R'}, f|_{R'}) - L(\mathbf{P}_{R'}, f|_{R'}) \\
   &\quad \le U(\mathbf{P}, f) - L(\mathbf{P}, f).
   \end{aligned}
   $$
   If $f$ is Riemann integrable on $R$, then $f$ is Riemann integrable on $R'$.
3. (Functions vanishing outside a subbox) Let $f : R \to \mathbb{R}$ be $0$ at every point of $R - R'$. Then $f$ is Riemann integrable on $R$ exactly when $f$ is Riemann integrable on $R'$, and in that case
   $$
   \int_R f = \int_{R'} f.
   $$
4. (Indicator of a box) The function $f : R \to \mathbb{R}$ that is $1$ at the points of $R'$ and $0$ at the points of $R - R'$ is Riemann integrable, and $\int_R f = \operatorname{vol}(R')$.
5. (Sum of the integrals over the subboxes of a partition) If $f : R \to \mathbb{R}$ is Riemann integrable and $\mathbf{P}$ is a partition of $R$, then $f$ is Riemann integrable on $R_\alpha$ for every $\alpha \in \Lambda(\mathbf{P})$, and
   $$
   \int_R f = \sum_{\alpha \in \Lambda(\mathbf{P})} \int_{R_\alpha} f.
   $$
   The right side is the sum of the function $\Lambda(\mathbf{P}) \to \mathbb{R}$ whose value at $\alpha$ is $\int_{R_\alpha} f$.
6. (Independence of the choice of box) Let $R_1$, $R_2$ be nondegenerate closed boxes in $\mathbb{R}^n$, with $R_i$ determined by $a^{(i)}$ and $b^{(i)}$ ($i = 1, 2$; the $i$ in parentheses is an index). The closed box $R_3$ determined by the two points whose values at $k$ are $\min\{a^{(1)}_k, a^{(2)}_k\}$ and $\max\{b^{(1)}_k, b^{(2)}_k\}$ is nondegenerate and $R_1 \cup R_2 \subseteq R_3$. If $R_3 \subseteq D \subseteq \mathbb{R}^n$ and $h : D \to \mathbb{R}$ is $0$ at every point of $R_3 - (R_1 \cap R_2)$, then $h$ is Riemann integrable on $R_1$ exactly when it is Riemann integrable on $R_2$, and in that case $\int_{R_1} h = \int_{R_2} h$.
:::

## 직관

큰 상자 $R$의 분할에 작은 상자 $R'$의 모서리를 칼집으로 넣으면, 그 분할의 작은 상자 가운데 $R'$ 안에 있는 것들이 그대로 $R'$의 분할이 됩니다((1)). 그래서 $R$에서 상합과 하합을 가깝게 한 분할은, $R'$ 안의 작은 상자만 골라도 가깝습니다. 빠진 항은 모두 $0$ 이상이기 때문입니다((2)).

거꾸로 $R'$ 밖에서 $0$인 함수의 $R$ 위의 다르부 합은, $R'$ 안의 작은 상자의 몫(곧 $R'$ 위의 다르부 합)에 $R'$의 테두리에 맞닿은 작은 상자들의 몫을 더한 것입니다. $R'$에서 멀리 떨어진 작은 상자에서는 함수가 $0$입니다. 테두리에 맞닿은 작은 상자는 축마다 많아야 두 줄이고 두께가 메시 이하이므로, 메시를 작게 하면 그 몫은 얼마든지 작아집니다((3)). 함수가 $R'$의 테두리 위에서 $0$이 아니어도 됩니다.

(5)는 큰 상자를 작은 상자로 나누어 적분을 나누어 하는 것이고, 1차원의 [[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)과 같은 꼴입니다. (6)은 "상자 밖에서 $0$으로 늘인 함수의 적분"을 쓸 때, 어떤 상자를 써도 값이 같다는 것을 보장합니다.

## 증명

:::idea
(1)은 분할의 점의 번호를 $s_k$만큼 옮기는 일입니다. (2)는 $R'$ 안의 작은 상자의 몫이 전체의 일부라는 것입니다. (3)은 작은 상자를 "$R'$ 안", "$R'$과 서로소", "테두리에 맞닿음"으로 나누고, 마지막 무리의 부피 합을 축마다 두 작은 구간의 길이로 누릅니다. (5)는 분할 $\mathbf{P}$의 세분 $\mathbf{S}$에서 $\mathbf{S}$의 하합과 상합이 작은 상자마다의 하합과 상합의 합이라는 것으로 적분의 합을 끼웁니다.
:::

:::hint
(3)에서 $R'$의 첫째 축의 구간이 $[a'_1, b'_1]$이고 $a'_1, b'_1$이 분할의 점이면, 첫째 축의 작은 구간은 $[a'_1, b'_1]$ 안에 있거나, $a'_1$로 끝나거나 $b'_1$로 시작하거나(많아야 둘), $[a'_1, b'_1]$과 만나지 않습니다.
:::

:::hint
(5)에서 $\mathbf{S}$가 $\mathbf{P}$의 세분이면 $R_\alpha$의 모서리는 $\mathbf{S}$의 점이므로 (1)을 $R' = R_\alpha$에 쓸 수 있고, $\mathbf{S}$의 작은 상자 가운데 $R_\alpha$ 안에 있는 것은 부모 첨수가 $\alpha$인 것입니다.
:::

:::proof
"상자 ($n$)", "상자 분할 ($n$)", "세분 ($n$)", "다르부 ($n$)", "적분 ($n$)", "메시 ($n$)", "합 ($n$)", "구간 분할 ($n$)", "곱 ($n$)"은 각각 [[closed-box-in-rn]], [[partition-of-a-box]], [[refinement-of-a-box-partition]], [[darboux-sums-on-a-box]], [[riemann-integral-on-a-box]], [[darboux-sums-and-mesh-on-a-box]], [[sum-over-a-finite-set]], [[partition-of-an-interval]], [[finite-product-of-reals]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호, (K…)는 [[real-number-arithmetic]]의 진술이다. 순서 (10)에 의해 정수 사이의 부등식은 실수의 부등식으로도 읽고, 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7), (L1), (L2)로 다룬다. 상자 (11)에 의해 $R' \subseteq R$이므로 모든 $k$에서 $a_k \le a'_k < b'_k \le b_k$이다.

**1의 증명.** (i): 구간 분할 (1)에 의해 $P_k = \{t_{k,i} : 0 \le i \le \ell_k\}$이므로 $a'_k = t_{k,s_k}$인 $s_k$가 있고, 같은 (1)에 의해 점의 첨자는 값으로 정해지므로 하나뿐이다. $e_k$도 같다. $a'_k < b'_k$이므로 같은 (1)에 의해 $s_k < e_k$이다. 같은 (1)에 의해 $t_{k,i} \in [a'_k, b'_k]$인 것은 정확히 $s_k \le i \le e_k$일 때이다. $0 \le j \le e_k - s_k$인 $j$마다 $t'_j = t_{k,s_k+j}$로 두면 $t'_0 = a'_k$, $t'_{e_k - s_k} = b'_k$이고 첨자가 커지면 값이 커지므로(같은 (1)), 구간 분할 (5)에 의해 $P_k \cap [a'_k, b'_k] = \{t'_j\}$는 $[a'_k, b'_k]$의 분할이고 그 점은 $t'_j$이다($e_k - s_k \ge 1$). 모든 $k$에서 이러하므로 상자 분할의 정의에 의해 $\mathbf{P}_{R'}$은 $R'$의 분할이다.

(ii): $\beta \in \Lambda(\mathbf{P}_{R'})$이면 $1 \le \beta(k) \le e_k - s_k$이므로 $1 \le s_k + 1 \le \beta(k) + s_k \le e_k \le \ell_k$이고((Z7)), $\beta + s \in \Lambda(\mathbf{P})$이다. $\mathbf{P}_{R'}$의 $\beta$번째 작은 상자는 $k$에서의 값이 $t'_{\beta(k)-1} = t_{k,\beta(k)+s_k-1}$인 점과 $t'_{\beta(k)} = t_{k,\beta(k)+s_k}$인 점이 정하는 상자이므로, 상자 분할의 작은 상자의 정의에 의해 $R_{\beta+s}$와 같은 집합이다. $\beta + s = \beta' + s$이면 모든 $k$에서 $\beta(k) = \beta'(k)$이므로 단사이다. 상자 (11)을 $R_\alpha$와 $R'$에 쓰면, $R_\alpha \subseteq R'$인 것은 정확히 모든 $k$에서 $a'_k \le t_{k,\alpha(k)-1}$이고 $t_{k,\alpha(k)} \le b'_k$일 때, 곧 구간 분할 (1)에 의해 $s_k \le \alpha(k) - 1$이고 $\alpha(k) \le e_k$일 때이며, 이것은 (Z1)과 (Z7)에 의해 $s_k + 1 \le \alpha(k) \le e_k$와 같다. 그런 $\alpha$에서 $k$에서의 값이 $\alpha(k) - s_k$인 함수 $\beta$는 $1 \le \beta(k) \le e_k - s_k$를 만족하므로 $\Lambda(\mathbf{P}_{R'})$의 원소이고 $\beta + s = \alpha$이다. 앞에서 보인 것과 함께 짝짓기는 그 집합 위로의 전단사이다.

(iii): $a_k \le a'_k < b'_k \le b_k$이므로 $P_k \cup \{a'_k, b'_k\}$는 $[a_k, b_k]$의 유한 부분집합이고(합 (5)의 (iv)) $a_k$, $b_k$를 원소로 가진다. 그래서 $[a_k, b_k]$의 분할이고 $P_k$를 포함하므로 세분 항목의 정의로 $\mathbf{P}$의 세분이다. $Q_k \cup \{a_k, b_k\}$도 같은 까닭으로 $[a_k, b_k]$의 분할이고 $a'_k, b'_k \in Q_k$를 원소로 가진다. $a_k \in [a'_k, b'_k]$이면 $a_k \le a'_k \le a_k$이므로 $a_k = a'_k \in Q_k$이고(순서 (1)의 (ii)), $b_k$도 같다. 그래서 $(Q_k \cup \{a_k, b_k\}) \cap [a'_k, b'_k] = Q_k$이다.

**2의 증명.** $f(R') \subseteq f(R)$이므로 $f|_{R'}$은 유계이다([[upper-bound-and-supremum]]의 상계와 하계의 정의). (1)의 (ii)에서 $\mathbf{P}_{R'}$의 $\beta$번째 작은 상자는 $R_{\beta+s}$이고, 그 위에서 $f|_{R'}$의 값은 $f$의 값이므로 $f|_{R'}(R_{\beta+s}) = f(R_{\beta+s})$이다. 그래서 두 분할에서 하한과 상한이 같다. $A' = \{\alpha : R_\alpha \subseteq R'\}$로 두면 다르부 (5), 합 (3)(전단사로 옮기기), 합 (5)의 (iii)에 의해
$$
\begin{aligned}
&U(\mathbf{P}_{R'}, f|_{R'}) - L(\mathbf{P}_{R'}, f|_{R'}) \\
&\quad = \sum_{\alpha \in A'} (M_\alpha - m_\alpha)\operatorname{vol}(R_\alpha) \\
&\quad \le U(\mathbf{P}, f) - L(\mathbf{P}, f)
\end{aligned}
$$
이다. 마지막 부등식은 빠진 항이 다르부 (3)의 끝 문장과 상자 분할 (2)에 의해 $0$ 이상이기 때문이다(순서 (4)의 (iv)).

$f$가 적분가능하고 $\varepsilon > 0$이면 적분 (9)의 (i)에 의해 $U - L < \varepsilon$인 $R$의 분할이 있고, (1)의 (iii)의 세분 $\mathbf{P}$에서도 적분 (9)의 (iii)에 의해 $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$이다. 방금의 부등식으로 $\mathbf{P}_{R'}$에서 $f|_{R'}$의 차도 $\varepsilon$보다 작으므로, 적분 (9)의 (i)에 의해 $f|_{R'}$은 적분가능하다.

**3의 증명.** 먼저 $f$가 $R'$에서 적분가능하다고 하자. $f|_{R'}$은 유계이므로 $R'$의 모든 점에서 $|f(x)| \le B$인 실수 $B$가 있고($B \ge 0$, [[absolute-value]]의 (2)), $R - R'$에서 $f = 0$이므로 $R$의 모든 점에서 $|f(x)| \le B$이며 $f$는 유계이다(다르부 (1)의 (iv)). $r = \int_{R'} f$로 두고,
$$
\begin{aligned}
W = 2B \operatorname{vol}(R) \sum_{k=1}^{n} \frac{1}{b_k - a_k}
\end{aligned}
$$
로 둔다. $0 \le W$이다(합 (4)의 (ii), 순서 (6)의 (i)).

(가) (1)의 가정을 만족하는 $R$의 모든 분할 $\mathbf{P}$에서
$$
\begin{aligned}
U(\mathbf{P}, f) &\le U(\mathbf{P}_{R'}, f|_{R'}) \\
&\qquad + W \operatorname{mesh} \mathbf{P}, \\
L(\mathbf{P}, f) &\ge L(\mathbf{P}_{R'}, f|_{R'}) \\
&\qquad - W \operatorname{mesh} \mathbf{P}
\end{aligned}
$$
임을 보인다. $k$마다
$$
\begin{aligned}
E_k = \{&i \in \{1, \dots, \ell_k\} : \\
&i = s_k \text{ 또는 } i = e_k + 1\}
\end{aligned}
$$
로 두면 $E_k$는 원소가 많아야 둘인 집합 $\{s_k, e_k + 1\}$의 부분집합이므로 [[subset-of-finite-set]]의 (1)에 의해 $|E_k| \le 2$이다. $\alpha \in \Lambda(\mathbf{P})$를 셋으로 나눈다.
- (ㄱ) 어떤 $k$에서 $\alpha(k) \le s_k - 1$이거나 $\alpha(k) \ge e_k + 2$이면 $f$는 $R_\alpha$ 위에서 $0$이다. 앞의 경우 $R_\alpha$의 모든 점 $x$에서 $x_k \le t_{k,\alpha(k)} \le t_{k,s_k-1} < t_{k,s_k} = a'_k$이고(구간 분할 (1)), 뒤의 경우 $x_k \ge t_{k,\alpha(k)-1} \ge t_{k,e_k+1} > b'_k$이므로, 상자 (1)에 의해 $x \notin R'$이다. 그래서 $m_\alpha = M_\alpha = 0$이다.
- (ㄴ) 모든 $k$에서 $s_k + 1 \le \alpha(k) \le e_k$이면 (1)의 (ii)에 의해 $\alpha \in A'$이다.
- (ㄷ) 나머지 $\alpha$, 곧 (ㄱ)도 (ㄴ)도 아닌 것은 (Z1), (Z5)에 의해 모든 $k$에서 $s_k \le \alpha(k) \le e_k + 1$이고 어떤 $k$에서 $\alpha(k) \in E_k$이다. 이런 $\alpha$의 집합을 $G$라 하면, 모든 점에서 $-B \le f(x) \le B$이므로([[absolute-value]]의 (7)) 다르부 (1)의 (i), (ii)에 의해 $-B \le m_\alpha \le M_\alpha \le B$이다.

다르부 합을 이 세 무리로 나누면(합 (5)의 (ii)) (2)의 증명처럼 $A'$의 몫은 $U(\mathbf{P}_{R'}, f|_{R'})$이고, (ㄱ)의 몫은 $0$이며, $G$의 몫은 $B \sum_{\alpha \in G} \operatorname{vol}(R_\alpha)$ 이하이다. $k$마다 $h_k(\alpha)$를 $\alpha(k) \in E_k$이면 $\operatorname{vol}(R_\alpha)$, 아니면 $0$으로 두면, $\alpha \in G$에서 $\operatorname{vol}(R_\alpha) \le \sum_{k=1}^{n} h_k(\alpha)$이다(그런 $k$ 하나의 항이 $\operatorname{vol}(R_\alpha)$이고 나머지 항은 $0$ 이상, 합 (5)의 (iii)). 합 (5)의 (iii)과 (7)에 의해 $\sum_{\alpha \in G} \operatorname{vol}(R_\alpha) \le \sum_{k=1}^{n} \sum_{\alpha \in \Lambda(\mathbf{P})} h_k(\alpha)$이다. $k$번째 자리에서 $E_k$, 다른 자리 $j$에서 $\{1, \dots, \ell_j\}$를 쓴 첨수 열의 집합을 $\Lambda_k$라 하면, $\Lambda(\mathbf{P}) - \Lambda_k$에서 $h_k = 0$이므로 합 (5)의 (iii)에 의해 $\sum_\alpha h_k(\alpha) = \sum_{\alpha \in \Lambda_k} \operatorname{vol}(R_\alpha)$이다. 상자 분할 (2)의 부피의 식과 (1)의 (iii)에 의해 이 합은 $j$번째 항이 $\sum_{i \in A_j} \Delta t_{j,i}$인 열의 곱이고($A_k = E_k$, 다른 $j$에서 $A_j = \{1, \dots, \ell_j\}$), $j \ne k$인 항은 합 (2)의 (i)과 구간 분할 (7)에 의해 $b_j - a_j$이다. $b_j - a_j$에서 $k$번째 항을 지운 열의 곱을 $V_k$라 하면 곱 (6)에 의해 $\sum_\alpha h_k(\alpha) = \bigl(\sum_{i \in E_k} \Delta t_{k,i}\bigr) V_k$이고 $\operatorname{vol}(R) = V_k(b_k - a_k)$이므로 $V_k = \operatorname{vol}(R)/(b_k - a_k)$이다($0 < b_k - a_k$). 메시 (1)과 합 (4)의 (ii), (iv)에 의해 $\sum_{i \in E_k} \Delta t_{k,i} \le |E_k| \operatorname{mesh} \mathbf{P} \le 2 \operatorname{mesh} \mathbf{P}$이고 $0 \le V_k$(상자 (2)의 (i))이므로 $G$의 몫은 $W \operatorname{mesh} \mathbf{P}$ 이하이다. 하합도 $m_\alpha \ge -B$로 같은 계산을 하면 (가)가 나온다.

(나) $\varepsilon > 0$이라 하자. 적분 (9)의 (i)에 의해 $U(\mathbf{Q}, f|_{R'}) - L(\mathbf{Q}, f|_{R'}) < \varepsilon$인 $R'$의 분할 $\mathbf{Q}$가 있다. (1)의 (iii)의 분할 $\mathbf{P}_0$($k$에서의 값이 $Q_k \cup \{a_k, b_k\}$)에 메시 (5)의 (iii)을 $\delta = \varepsilon/(W + 1)$에 쓰면, $\mathbf{P}_0$의 세분 $\mathbf{P}$로서 $\operatorname{mesh} \mathbf{P} < \delta$인 것이 있다. $P_k \supseteq Q_k$이므로 $\mathbf{P}$는 (1)의 가정을 만족하고 $\mathbf{P}_{R'}$은 $\mathbf{Q}$의 세분이다. 적분 (9)의 (iii)과 (2)에 의해
$$
\begin{aligned}
&L(\mathbf{P}_{R'}, f|_{R'}) \le r \le U(\mathbf{P}_{R'}, f|_{R'}), \\
&U(\mathbf{P}_{R'}, f|_{R'}) - L(\mathbf{P}_{R'}, f|_{R'}) < \varepsilon
\end{aligned}
$$
이다. $W \operatorname{mesh} \mathbf{P} \le W\delta < (W + 1)\delta = \varepsilon$이므로 (가)와 적분 (2)에 의해
$$
\begin{aligned}
\overline{\int_R} f &\le U(\mathbf{P}, f) < r + 2\varepsilon, \\
\underline{\int_R} f &\ge L(\mathbf{P}, f) > r - 2\varepsilon
\end{aligned}
$$
이다(순서 (2)의 (iv), (1)의 (v)). 모든 양수 $\varepsilon$에서 이러하고 하적분은 상적분 이하이므로(적분 (2)), 순서 (9)에 의해 $\overline{\int_R} f - r \le 0$이고 $r - \underline{\int_R} f \le 0$이다. 순서 (1)의 (ii), (v)에 의해 $\underline{\int_R} f = \overline{\int_R} f = r$이고, $f$는 적분가능하며 $\int_R f = r$이다.

거꾸로 $f$가 $R$ 위에서 적분가능하면 (2)에 의해 $R'$에서 적분가능하고, 방금 보인 것에 의해 두 적분이 같다.

**4의 증명.** $f|_{R'}$은 값이 $1$인 상수함수이므로 적분 (6)에 의해 적분가능하고 $\int_{R'} f = 1 \cdot \operatorname{vol}(R') = \operatorname{vol}(R')$이다((K4)). (3)에 의해 $f$는 적분가능하고 $\int_R f = \operatorname{vol}(R')$이다.

**5의 증명.** 상자 분할 (2)에 의해 $R_\alpha$는 $R$에 포함되는 비퇴화 닫힌 상자이므로 (2)에 의해 $f$는 $R_\alpha$에서 적분가능하다. $T = \sum_{\alpha} \int_{R_\alpha} f$로 두고 $\varepsilon > 0$이라 하자. 적분 (9)의 (i)에 의해 $U - L < \varepsilon$인 분할 $\mathbf{S}_0$이 있고, 세분 (2)에 의해 $\mathbf{S}_0$과 $\mathbf{P}$의 공통 세분 $\mathbf{S}$가 있으며, 적분 (9)의 (iii)에 의해 $U(\mathbf{S}, f) - L(\mathbf{S}, f) < \varepsilon$이다. $\mathbf{S}$의 부모 첨수 함수를 $\pi$라 하자(세분 (4)).

$\alpha \in \Lambda(\mathbf{P})$이면 $R_\alpha$를 정하는 두 점의 $k$에서의 값 $t_{k,\alpha(k)-1}$, $t_{k,\alpha(k)}$는 $P_k \subseteq S_k$의 원소이므로 (1)을 $\mathbf{S}$와 $R' = R_\alpha$에 쓸 수 있다. (1)의 (ii)에 의해 $\mathbf{S}_{R_\alpha}$의 작은 상자는 $\mathbf{S}$의 작은 상자 가운데 $R_\alpha$에 포함되는 것과 일대일로 대응하고, 세분 (4)에 의해 그것은 정확히 $\pi(\beta) = \alpha$인 $\beta$의 작은 상자이다. 2의 증명처럼 합 (3)에 의해
$$
\begin{aligned}
&L(\mathbf{S}_{R_\alpha}, f|_{R_\alpha}) \\
&\quad = \sum_{\beta \in \pi^{-1}(\{\alpha\})} m_\beta \operatorname{vol}(R^{\mathbf{S}}_\beta)
\end{aligned}
$$
이고($R^{\mathbf{S}}_\beta$는 $\mathbf{S}$의 $\beta$번째 작은 상자), 상합도 같다. 세분 (5)의 (iv)로 $\alpha$에 대해 더하면 $\sum_\alpha L(\mathbf{S}_{R_\alpha}, f|_{R_\alpha}) = L(\mathbf{S}, f)$이고 상합도 같다. 적분 (2)에 의해 $L(\mathbf{S}_{R_\alpha}, f|_{R_\alpha}) \le \int_{R_\alpha} f \le U(\mathbf{S}_{R_\alpha}, f|_{R_\alpha})$이므로 합 (4)의 (ii)에 의해 $L(\mathbf{S}, f) \le T \le U(\mathbf{S}, f)$이다. 적분 (2)에 의해 $\int_R f$도 이 사이에 있으므로(적분가능하면 하적분과 상적분이 같다) $|T - \int_R f| \le U(\mathbf{S}, f) - L(\mathbf{S}, f) < \varepsilon$이다(순서 (3)의 (iii), [[absolute-value]]의 (7)). 모든 양수 $\varepsilon$에서 이러하므로 순서 (9)와 [[absolute-value]]의 (2)에 의해 $T = \int_R f$이다.

**6의 증명.** $c_k = \min\{a^{(1)}_k, a^{(2)}_k\}$, $d_k = \max\{b^{(1)}_k, b^{(2)}_k\}$로 두면 [[absolute-value]]의 (10)에 의해 $c_k \le a^{(i)}_k < b^{(i)}_k \le d_k$이므로 $c_k < d_k$이고, $R_3$은 비퇴화이며 상자 (11)에 의해 $R_i \subseteq R_3$이다. $h_3 = h|_{R_3}$으로 두면 $h_3$은 $R_3 - R_1$의 모든 점에서 $0$이다($R_3 - R_1 \subseteq R_3 - (R_1 \cap R_2)$). $R_1$의 점에서 $h_3$의 값은 $h$의 값이므로 $h_3|_{R_1} = h|_{R_1}$이다. (3)을 $R = R_3$, $R' = R_1$, $f = h_3$에 쓰면, $h$가 $R_1$에서 적분가능한 것은 정확히 $h_3$이 적분가능할 때이고 그때 $\int_{R_1} h = \int_{R_3} h_3$이다. $R_2$에서도 같으므로 결론이 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[작은 상자 밖에서 0 인 일차식]
$\mathbb{R}^2$에서 $(0, 0)$과 $(3, 3)$이 정하는 상자 $R$와 $(1, 1)$과 $(2, 2)$가 정하는 상자 $R'$을 보고, $R'$의 점에서 $f(x) = x_1$, 나머지 점에서 $f(x) = 0$으로 둡시다. $f$는 $R'$의 테두리에서 값이 뛰지만 (3)에 의해 $R'$ 위의 적분만 구하면 됩니다. $R'$의 $m$등분 균등 분할의 $(i, j)$번째 작은 상자에서 $x_1$은 $1 + \tfrac{i - 1}{m}$과 $1 + \tfrac{i}{m}$ 사이이고 부피는 $\tfrac{1}{m^2}$이므로, [[sum-of-integers-and-squares]]의 (1), (3)에 의해
$$
\begin{aligned}
U(\mathbf{P}, f|_{R'}) &= 1 + \frac{m + 1}{2m}, \\
L(\mathbf{P}, f|_{R'}) &= 1 + \frac{m - 1}{2m}
\end{aligned}
$$
입니다. 모든 $m$에서 $L \le \tfrac{3}{2} \le U$이고 차 $\tfrac{1}{m}$은 얼마든지 작아지므로 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (10)에 의해 $\int_{R'} f = \tfrac{3}{2}$이고, (3)에 의해 $f$는 $R$ 위에서 적분가능하며 $\int_R f = \tfrac{3}{2}$입니다.
:::

:::counterexample[작은 상자 밖에서 디리클레 꼴인 함수]
(2)의 거꾸로, 곧 "$R'$에서 적분가능하면 $R$에서도"는 성립하지 않을 수 있습니다. $(0, 0)$과 $(2, 1)$이 정하는 상자 $R$와 $(0, 0)$과 $(1, 1)$이 정하는 상자 $R'$에서, $R'$의 점에서 $f(x) = 0$, $R - R'$의 점에서는 $x_1$이 유리수이면 $1$, 무리수이면 $0$으로 둡니다. $f|_{R'}$은 값이 $0$인 상수함수이므로 적분가능합니다.

$(1, 0)$과 $(2, 1)$이 정하는 상자 $R''$ 위에서는 $f$가 적분가능하지 않습니다. 어떤 분할의 작은 상자도 첫째 변이 양의 길이를 가지므로, 그 안에 $1$보다 큰 유리수와 무리수인 첫째 좌표가 있고([[rationals-are-dense]]의 (2), [[dirichlet-function|디리클레 함수]]의 (1)) 그런 점은 $R'$ 밖에 있어 값이 $1$과 $0$입니다. 그래서 모든 작은 상자에서 $m_\alpha = 0$, $M_\alpha = 1$이고 상합과 하합의 차는 늘 $1$입니다. (2)에 의해, $f$가 $R$ 위에서 적분가능했다면 $R''$에서도 적분가능해야 하므로 $f$는 $R$ 위에서 적분가능하지 않습니다. (3)의 "$R'$ 밖에서 $0$"이라는 가정이 이 함수에서는 깨져 있습니다.
:::

## 확인 질문

:::check[$(0, 0)$과 $(4, 4)$가 정하는 상자 $R$ 위에서, $(1, 1)$과 $(3, 2)$가 정하는 상자의 점에서 $5$, 나머지 점에서 $0$인 함수의 적분은 얼마인가?]
$10$입니다. 이 함수는 (4)의 지시함수의 $5$배이므로 [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3)에 의해 적분은 $5 \operatorname{vol}(R') = 5 \cdot 2 \cdot 1$입니다.
:::

:::check[$(0, 0)$과 $(3, 2)$가 정하는 상자의 분할 $\mathbf{P} = (\{0, 1, 3\}, \{0, 2\})$와 $(1, 0)$과 $(3, 2)$가 정하는 상자 $R'$에서 $\mathbf{P}_{R'}$은 무엇이고, 그 유일한 작은 상자는 $\mathbf{P}$의 몇 번째 작은 상자인가?]
$\mathbf{P}_{R'} = (\{1, 3\}, \{0, 2\})$입니다. 첫째 축에서 $1 = t_{1,1}$, $3 = t_{1,2}$이므로 $s_1 = 1$, $e_1 = 2$이고, 둘째 축에서 $s_2 = 0$, $e_2 = 1$입니다. $\mathbf{P}_{R'}$의 첨수 열은 모든 자리의 값이 $1$인 $\beta$ 하나이고, (1)의 (ii)에 의해 그 작은 상자는 $\beta + s = (2, 1)$번째 작은 상자 $R_{(2, 1)}$입니다.
:::
