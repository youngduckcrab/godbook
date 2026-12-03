---
title: ℝⁿ 의 영집합
title_en: Null Set in ℝⁿ
aliases: [ℝⁿ 의 영집합, 닫힌 상자열, 상자 덮개열, 총부피, null set in Rn, set of measure zero in Rn, box cover sequence]
kind: definition
field: real-analysis
msc: ["28A75", "26B15"]
level: undergrad
summary: "ℝⁿ 의 부분집합 E 가 영집합이라는 것을, 부피의 합이 유한한 닫힌 상자의 열이 있어 E 의 모든 점이 그 상자들에 끝없이 여러 번 든다는 것으로 정의한다. 꼬리와 넓힌 상자, 부분집합, 퇴화 상자로 덮이는 집합(초평면, 한 성분이 유리수인 점 전체), 덮개열이 주어진 가산 합집합과 유한 합집합, 균등 분할의 작은 상자로 덮개열을 만드는 방법, n = 1 에서 실수의 영집합과의 일치를 함께 진술한다."
requires: [set, subset, set-operations, function, cartesian-product, finite-set, number-of-elements-is-unique, natural-numbers-are-infinite, prime-number, well-ordering-principle, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, maximum-of-finite-set, power-of-a-real-number, sequence, geometric-series, finite-sum-of-reals, linearity-and-order-of-finite-sums, splitting-and-shifting-finite-sums, sum-over-a-finite-set, real-function-space, euclidean-metric-on-rn, interior-and-closure, rn-identifications-and-concatenation, closed-box-in-rn, partition-of-a-box, subboxes-and-covering-boxes, set-of-content-zero, sequence-of-sets, pairing-of-natural-numbers, rationals-are-countable, extended-nonnegative-reals, series-in-extended-nonnegative-reals, nonnegative-double-series, step-function, null-set-of-reals]
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.3.1 소절, Definition 10.3.1 과 식 (10.2), 영집합의 부분집합에 관한 문장 (p.108); 10.3.2 소절, Example 10.3.3, Proposition 10.3.4 와 그 증명 (p.110–111), Example 10.3.5 (p.111); 10.3.4 소절, Exercise 10.3.14, 10.3.15 (p.116)"
    checked: original
    note: "출처는 Definition 10.3.1(p.108)에서 열린 직사각형의 열로 외측도 m* 를 정의하고 m*(S) = 0 인 S 를 'of measure zero or a null set' 이라 부른 뒤, 같은 쪽에서 이것을 '모든 ε > 0 에 대하여 S ⊂ ⋃R_j 이고 ΣV(R_j) < ε 인 열린 직사각형의 열 {R_j} 가 있다'(식 (10.2))로 다시 적는다. 이 항목의 영집합은 그 꼴이 아니라 '부피의 합이 유한한 닫힌 상자의 열의 상극한에 든다'로 정의하고, 덮는 상자가 퇴화여도 된다. (1)의 (iii)은 이 정의에서 식 (10.2)의 꼴(비퇴화 닫힌 상자의 내부, 곧 열린 상자로 덮는 꼴)이 나온다는 것이고, 거꾸로의 방향은 이 항목이 진술하지 않는다. (2)의 둘째 문장은 출처 p.108 의 'If S is of measure zero and S′ ⊂ S, then S′ is of measure zero. We can use the same exact rectangles' 와 같은 내용이다. 출처 Example 10.3.3(p.110)은 ℚⁿ 을 'write it as a sequence q_1, q_2, …' 로 늘어놓고 q_j 를 부피가 ε2^{−j} 보다 작은 열린 직사각형으로 덮는다. (3)의 (iii)은 ℚⁿ 을 품는 집합 {x : x_k ∈ ℚ} 를 퇴화 상자의 열로 덮어 같은 결론을 얻는다. 출처 Proposition 10.3.4(p.110–111)는 가산 개의 영집합의 합집합이 영집합이라는 것이고, 증명에서 'For each j, there exists a sequence of open rectangles' 로 집합마다 덮개를 잡는다. 이 항목의 (4)는 덮개열들이 하나의 족으로 주어진 꼴로, (5)는 유한 개로 진술한다. 출처 Example 10.3.5(p.111)는 초평면 P = {x : x_k = c} 를 s ∈ ℕ 마다 P_s = {x : x_k = c, j ≠ k 이면 |x_j| ≤ s} 로 나누어 다룬다. (3)의 (iii)의 첫 문장의 퇴화 상자가 이 P_s 이고, 이 항목은 P_s 를 부피가 0 인 닫힌 상자 그 자체로 덮개에 넣는다. 예시 'ℝ² 의 가로축의 상자 덮개열'의 집합은 n = 2, k = 2, c = 0 인 P 와 같은 대상이다. Exercise 10.3.14, 10.3.15(p.116)는 두 집합의 합집합의 외측도에 관한 것으로 (5)와 이어진다."
  - ref: trench-real-analysis
    loc: "3.5 A More Advanced Look at the Existence of the Proper Riemann Integral, Definition 3.5.5, Example 3.5.1, Example 3.5.2, Example 3.5.3, trench_real_analysis.tex:12679–12731; 3.5절 연습문제 3, trench_real_analysis.tex:12805–12806"
    checked: original
    note: "Trench 의 Definition 3.5.5 는 실수의 부분집합 S 가 Lebesgue measure zero 인 것을 모든 ε > 0 에 대하여 S ⊂ ⋃I_j 이고 모든 n 에서 Σ_{j=1}^n L(I_j) < ε 인 열린구간의 유한 열 또는 무한 열이 있다는 것으로 정의한다(1차원). 정의 다음 문단의 'any subset of a set of Lebesgue measure zero is also of Lebesgue measure zero' 는 (2)의 둘째 문장의 1차원 꼴이다. Example 3.5.1–3.5.3 은 공집합, 유한집합, denumerable 집합(열린구간 I_j 를 L(I_j) < 2^{−j}ε 로 고른다)이 measure zero 라는 것으로 이 항목의 (2)와 (3)의 (ii)에 해당하는 1차원의 사실이다. 연습문제 3.5.3 은 두 measure zero 집합의 합집합이 measure zero 라는 것으로 (5)의 1차원 꼴이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Lebl II 의 content zero 이름 검색, ⇐ 증명의 ρ 상수와 덮는 상자 (4)(iii) 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$, $x_k$, 닫힌 상자와 그것을 정하는 두 점, 변의 길이, 부피 $\operatorname{vol}$, 비퇴화, 퇴화, 내부 $\operatorname{Int}$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할, 첨수 열의 집합 $\Lambda$, 작은 상자, $m$등분 균등 분할은 [[partition-of-a-box|상자의 분할]]의 것이며, 넓힌 상자 $B^{+\eta}$는 [[subboxes-and-covering-boxes|작은 상자와 덮는 상자]]의 것이다. 집합열, 그 합집합 $\bigcup$과 상극한 $\limsup$은 [[sequence-of-sets|집합열]]의 것이고, $[0, \infty]$와 그 원소열의 합 $\sum_{j=1}^{\infty}$, $\sum_{j=m}^{\infty}$는 [[extended-nonnegative-reals]]와 [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 것이며, 이중첨수 원소열은 [[nonnegative-double-series|0 이상인 이중급수]]의 것이다. 짝짓기 함수 $\pi$와 $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이고, 유리수의 열거 $(r_k)$는 [[rationals-are-countable|유리수의 가산성]]의 (5)의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set]]의 것이고, 실수의 유한 합 $\sum_{k=1}^{n}$은 [[finite-sum-of-reals]]의 것이며, 거듭제곱 $m^k$, $(1/2)^j$는 [[power-of-a-real-number]]의 것이다. $te_1$은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)의 것이고, 실수의 부분집합의 영집합과 영 덮개열, $[c, d)$는 [[null-set-of-reals|ℝ 의 영집합]]과 [[step-function|계단함수와 그 적분]]의 것이다.

**닫힌 상자열.** 함수 $B : \mathbb{N} \to \mathscr{P}(\mathbb{R}^n)$가 모든 자연수 $j$에서 $B(j)$가 닫힌 상자인 함수일 때, 이것을 $\mathbb{R}^n$의 **닫힌 상자열**(sequence of closed boxes)이라 하고 $B(j)$를 $B_j$로, $B$를 $(B_j)$로 쓴다. 닫힌 상자열은 $\mathbb{R}^n$의 집합열이다. 닫힌 상자의 부피는 $0$ 이상인 실수이므로 $j$번째 항이 $\operatorname{vol}(B_j)$인 $[0, \infty]$의 원소열이 있고, 그 합 $\sum_{j=1}^{\infty} \operatorname{vol}(B_j)$는 $[0, \infty]$의 원소 하나로 정해진다.

**ℝⁿ 의 영집합.** $E \subseteq \mathbb{R}^n$가 **$\mathbb{R}^n$의 영집합**(null set in $\mathbb{R}^n$)인 것은 정확히 닫힌 상자열 $(B_j)$가 있어
$$
\begin{gathered}
\sum_{j=1}^{\infty} \operatorname{vol}(B_j) < \infty, \\
E \subseteq \limsup_{j \to \infty} B_j
\end{gathered}
$$
일 때이다. [[sequence-of-sets|집합열]]의 (8)에 의해 둘째 조건은 정확히 "$E$의 모든 점 $x$와 모든 자연수 $M$에 대하여 $M \le j$이고 $x \in B_j$인 자연수 $j$가 있다"는 것이다. 이런 닫힌 상자열을 $E$의 **상자 덮개열**(box cover sequence)이라 하고, $\sum_{j=1}^{\infty} \operatorname{vol}(B_j)$를 그 **총부피**라 한다. 덮는 상자는 퇴화여도 된다. $\mathbb{R}^1$의 영집합은 $\mathbb{R}^1$의 부분집합에 대한 개념이고, 실수의 부분집합에 대한 [[null-set-of-reals|ℝ 의 영집합]]의 영집합과 다른 개념이다. 둘은 아래 (7)로 이어진다. 또 상자 덮개열은 끝없이 이어지는 열이므로 [[set-of-content-zero|부피가 0 인 집합]]의 유한 상자 덮개와 다르다.

다음이 성립한다.

1. (꼬리와 넓힌 상자) $E \subseteq \mathbb{R}^n$이고 $(B_j)$가 $E$의 상자 덮개열이라 하자.
   - (i) $N$이 $0$ 이상인 정수이면 $l$번째 항이 $B_{l+N}$인 닫힌 상자열도 $E$의 상자 덮개열이고, 그 총부피는 $\sum_{j=N+1}^{\infty} \operatorname{vol}(B_j)$이다. 모든 양수 $\varepsilon$에 대하여 이 총부피가 $\varepsilon$보다 작은 $N$이 있다.
   - (ii) $\varepsilon$이 양수이고 $(B_j)$의 총부피가 $\varepsilon/2$보다 작다고 하자. 자연수 $j$마다 $D_j$를 $B_j$의 $n$개의 변의 길이의 합으로 두고
     $$
     \begin{aligned}
     \eta_j = \min\Bigl\{&1, \\
     &\frac{\varepsilon\,(1/2)^{j+1}}{2n(D_j + 2)^{n-1}}\Bigr\}
     \end{aligned}
     $$
     로 두면, $C_j = B_j^{+\eta_j}$로 정한 $(C_j)$는 닫힌 상자열이고, 모든 $j$에서 $C_j$는 비퇴화이며 $B_j \subseteq \operatorname{Int} C_j$이고, $\sum_{j=1}^{\infty} \operatorname{vol}(C_j) < \varepsilon$이다. 따라서 $E \subseteq \bigcup_{j=1}^{\infty} \operatorname{Int} C_j$이고, 모든 자연수 $K$에서 $\sum_{j=1}^{K} \operatorname{vol}(C_j) < \varepsilon$이다.
   - (iii) $E$가 $\mathbb{R}^n$의 영집합이면, 모든 양수 $\varepsilon$에 대하여 모든 항이 비퇴화인 닫힌 상자열 $(C_j)$로서 $E \subseteq \bigcup_{j=1}^{\infty} \operatorname{Int} C_j$이고 $\sum_{j=1}^{\infty} \operatorname{vol}(C_j) < \varepsilon$인 것이 있다.
2. (공집합과 부분집합) $\emptyset$은 $\mathbb{R}^n$의 영집합이다. $E$가 $\mathbb{R}^n$의 영집합이고 $F \subseteq E$이면 $E$의 상자 덮개열은 $F$의 상자 덮개열이고, $F$는 $\mathbb{R}^n$의 영집합이다.
3. (퇴화 상자로 덮이는 집합)
   - (i) $(B'_k)$가 모든 항이 퇴화인 닫힌 상자열이고 $E \subseteq \bigcup_{k=1}^{\infty} B'_k$이면, $l$번째 항이 $B'_{\kappa_1(l)}$인 닫힌 상자열은 총부피가 $0$인 $E$의 상자 덮개열이다. 따라서 $E$는 $\mathbb{R}^n$의 영집합이다.
   - (ii) 함수 $e : \mathbb{N} \to \mathbb{R}^n$에 대하여 $E \subseteq \{e(k) : k \in \mathbb{N}\}$이면 $E$는 $\mathbb{R}^n$의 영집합이다. 특히 $\mathbb{R}^n$의 유한 부분집합은 $\mathbb{R}^n$의 영집합이다.
   - (iii) $k \in \{1, \dots, n\}$이고 $c$가 실수이면 $\{x \in \mathbb{R}^n : x_k = c\}$는 $\mathbb{R}^n$의 영집합이다. 또 $\{x \in \mathbb{R}^n : x_k \text{는 유리수}\}$는 $\mathbb{R}^n$의 영집합이고, 따라서 모든 성분이 유리수인 점 전체의 집합도 $\mathbb{R}^n$의 영집합이다.
4. (상자 덮개열의 족이 주어진 합집합) $(E_i)$가 $\mathbb{R}^n$의 집합열이고, 함수 $B : \mathbb{N} \times \mathbb{N} \to \mathscr{P}(\mathbb{R}^n)$가 모든 자연수 $i$, $k$에서 $B(i, k)$가 닫힌 상자이며, 각 $i$에서 $k$번째 항이 $B(i, k)$인 닫힌 상자열이 $E_i$의 상자 덮개열이라 하자. 자연수 $i$마다 $\sum_{k=N}^{\infty} \operatorname{vol}(B(i, k)) < (1/2)^i$인 자연수 $N$ 가운데 가장 작은 것을 $N_i$라 하면 $N_i$가 정해지고, 자연수 $m$마다 $i = \kappa_1(m)$, $l = \kappa_2(m)$으로 두어 $B'_m = B(i, l + N_i - 1)$로 정한 닫힌 상자열은 총부피가 $1$ 이하인 $\bigcup_{i=1}^{\infty} E_i$의 상자 덮개열이다. 따라서 $\bigcup_{i=1}^{\infty} E_i$는 $\mathbb{R}^n$의 영집합이다.
5. (유한 개의 합집합) $N$이 $0$ 이상인 정수이고 $(E_i)$가 $\mathbb{R}^n$의 집합열이며 $1 \le i \le N$인 모든 $i$에서 $E_i$가 $\mathbb{R}^n$의 영집합이면 $\bigcup_{i=1}^{N} E_i$는 $\mathbb{R}^n$의 영집합이다. 이 문장은 상자 덮개열이 주어져 있다고 가정하지 않는다.
6. (균등 분할의 작은 상자로 만든 상자열) $R$가 $a$와 $b$가 정하는 비퇴화 닫힌 상자라 하자. 자연수 $m$에 대하여 $R$의 $m$등분 균등 분할의 첨수 열 $\alpha$는 모든 자리의 값이 $\{1, \dots, m\}$에 드는 함수이고, 이런 $\alpha$에
   $$
   \theta_m(\alpha) = 1 + \sum_{k=1}^{n} (\alpha(k) - 1)\, m^{k-1}
   $$
   을 짝짓는다. 기호 $\theta_m$은 이 항목 안의 이름이다.
   - (i) $\theta_m(\alpha)$는 $m^n$ 이하인 자연수이고, $R$의 $m$등분 균등 분할의 첨수 열의 집합에서 $\{1, \dots, m^n\}$으로 가는 함수 $\theta_m$은 단사이다.
   - (ii) 자연수 $p$마다 자연수 $m_p$가 정해져 있고(곧 함수 $\mathbb{N} \to \mathbb{N}$), $R$의 $m_p$등분 균등 분할을 $\mathbf{Q}_p$, 그 $\alpha$번째 작은 상자를 $R^{[p]}_\alpha$로 쓰며, 자연수 $p$마다 $\Lambda(\mathbf{Q}_p)$의 부분집합 $\Gamma_p$가 정해져 있다고 하자. 자연수 $p$, $i$에 대하여, $\theta_{m_p}(\alpha) = i$인 $\alpha \in \Gamma_p$가 있으면 (i)에 의해 그런 $\alpha$는 하나뿐이므로 $C_{p,i} = R^{[p]}_\alpha$로 두고, 없으면 $C_{p,i}$를 $a$와 $a$가 정하는 닫힌 상자로 둔다. 자연수 $l$마다 $C_l = C_{\kappa_1(l), \kappa_2(l)}$로 정한 $(C_l)$은 $R$, $(m_p)$, $(\Gamma_p)$만으로 정해지는 닫힌 상자열이고
     $$
     \begin{aligned}
     &\sum_{l=1}^{\infty} \operatorname{vol}(C_l) \\
     &\quad = \sum_{p=1}^{\infty} \sum_{\alpha \in \Gamma_p} \operatorname{vol}(R^{[p]}_\alpha)
     \end{aligned}
     $$
     이다. 오른쪽은 $p$번째 항이 $0$ 이상인 실수 $\sum_{\alpha \in \Gamma_p} \operatorname{vol}(R^{[p]}_\alpha)$인 원소열의 합이다.
   - (iii) $x \in \mathbb{R}^n$가 "모든 자연수 $M$에 대하여 $M \le p$인 자연수 $p$와 $\alpha \in \Gamma_p$가 있어 $x \in R^{[p]}_\alpha$"를 만족하면 $x \in \limsup_{l \to \infty} C_l$이다.
   - (iv) 따라서 (ii)의 오른쪽이 $\infty$보다 작고 $E \subseteq \mathbb{R}^n$의 모든 점이 (iii)의 조건을 만족하면, $(C_l)$은 $E$의 상자 덮개열이고 $E$는 $\mathbb{R}^n$의 영집합이다.
7. ($n = 1$) $E \subseteq \mathbb{R}^1$이고 $A = \{t \in \mathbb{R} : te_1 \in E\}$라 하자.
   - (i) $\mathbb{R}^1$의 모든 닫힌 상자열 $(B_j)$에 대하여, $B_j$를 정하는 두 점의 $1$에서의 값을 $c_j$, $d_j$라 하면 $c_j \le d_j$이고 $B_j = \{te_1 : c_j \le t \le d_j\}$이며 $\operatorname{vol}(B_j) = d_j - c_j$이다.
   - (ii) $(B_j)$가 $E$의 상자 덮개열이면, (i)의 $c_j$, $d_j$로 만든 실수열의 쌍 $\bigl((c_j), (d_j + (1/2)^j)\bigr)$은 총길이가 $\sum_{j=1}^{\infty} \operatorname{vol}(B_j) + 1$인 $A$의 영 덮개열이다.
   - (iii) $\bigl((c_j), (d_j)\bigr)$이 $A$의 영 덮개열이면, $c_je_1$과 $d_je_1$이 정하는 닫힌 상자를 $j$번째 항으로 하는 닫힌 상자열은 총부피가 그 총길이와 같은 $E$의 상자 덮개열이다.
   - (iv) 따라서 $E$가 $\mathbb{R}^1$의 영집합인 것은 정확히 $A$가 실수의 부분집합으로서 영집합일 때이다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$, $x_k$, closed boxes and the two points determining them, side lengths, the volume $\operatorname{vol}$, nondegenerate and degenerate boxes and the interior $\operatorname{Int}$ are as in the entry on closed boxes in $\mathbb{R}^n$; partitions of a box, sets of index sequences $\Lambda$, subboxes and the uniform partition into $m$ parts are as in the entry on partitions of a box; the enlarged box $B^{+\eta}$ is as in the entry on subboxes and covering boxes. Sequences of sets, their unions $\bigcup$ and their limit superior $\limsup$ are as in the entry on sequences of sets; $[0, \infty]$ and the sums $\sum_{j=1}^{\infty}$, $\sum_{j=m}^{\infty}$ of its sequences are as in the entries on extended nonnegative reals and on their sums; doubly indexed sequences are as in the entry on nonnegative double series. The pairing function $\pi$ and $\kappa_1$, $\kappa_2$ are as in the entry on the bijection between $\mathbb{N} \times \mathbb{N}$ and $\mathbb{N}$, and the enumeration $(r_k)$ of the rationals is the one in (5) of the entry on countability of the rationals. Sums over finite sets are as in the corresponding entry, finite sums $\sum_{k=1}^{n}$ of reals are as in the entry on finite sums, and powers $m^k$, $(1/2)^j$ are as in the entry on powers of reals. $te_1$ is as in (2) of the entry on identifications with $\mathbb{R}^1$, $\mathbb{R}^2$ and concatenation of vectors, and null sets of reals, null cover sequences and $[c, d)$ are as in the entries on null sets of reals and on step functions.

**Sequences of closed boxes.** When a function $B : \mathbb{N} \to \mathscr{P}(\mathbb{R}^n)$ has a closed box $B(j)$ as its value at every natural number $j$, it is called a **sequence of closed boxes** in $\mathbb{R}^n$; we write $B_j$ for $B(j)$ and $(B_j)$ for $B$. A sequence of closed boxes is a sequence of subsets of $\mathbb{R}^n$. Since the volume of a closed box is a nonnegative real number, there is a sequence in $[0, \infty]$ whose $j$th term is $\operatorname{vol}(B_j)$, and its sum $\sum_{j=1}^{\infty} \operatorname{vol}(B_j)$ is a single element of $[0, \infty]$.

**Null sets in ℝⁿ.** $E \subseteq \mathbb{R}^n$ is a **null set in $\mathbb{R}^n$** exactly when there is a sequence of closed boxes $(B_j)$ with
$$
\begin{gathered}
\sum_{j=1}^{\infty} \operatorname{vol}(B_j) < \infty, \\
E \subseteq \limsup_{j \to \infty} B_j.
\end{gathered}
$$
By (8) of the entry on sequences of sets, the second condition says exactly: for every point $x$ of $E$ and every natural number $M$ there is a natural number $j$ with $M \le j$ and $x \in B_j$. Such a sequence of closed boxes is called a **box cover sequence** of $E$, and $\sum_{j=1}^{\infty} \operatorname{vol}(B_j)$ is called its **total volume**. The covering boxes may be degenerate. A null set in $\mathbb{R}^1$ is a notion about subsets of $\mathbb{R}^1$, different from the null sets of the entry on null sets of reals, which are subsets of the reals; the two are linked by (7) below. A box cover sequence is an infinite sequence, so it differs from the finite box covers of the entry on sets of content zero.

The following hold.

1. (Tails and enlarged boxes) Let $E \subseteq \mathbb{R}^n$ and let $(B_j)$ be a box cover sequence of $E$.
   - (i) If $N$ is an integer with $N \ge 0$, then the sequence of closed boxes whose $l$th term is $B_{l+N}$ is also a box cover sequence of $E$, and its total volume is $\sum_{j=N+1}^{\infty} \operatorname{vol}(B_j)$. For every positive $\varepsilon$ there is an $N$ for which this total volume is less than $\varepsilon$.
   - (ii) Let $\varepsilon$ be positive and suppose the total volume of $(B_j)$ is less than $\varepsilon/2$. For each natural number $j$ let $D_j$ be the sum of the $n$ side lengths of $B_j$ and put
     $$
     \begin{aligned}
     \eta_j = \min\Bigl\{&1, \\
     &\frac{\varepsilon\,(1/2)^{j+1}}{2n(D_j + 2)^{n-1}}\Bigr\}.
     \end{aligned}
     $$
     Then $(C_j)$ defined by $C_j = B_j^{+\eta_j}$ is a sequence of closed boxes, every $C_j$ is nondegenerate with $B_j \subseteq \operatorname{Int} C_j$, and $\sum_{j=1}^{\infty} \operatorname{vol}(C_j) < \varepsilon$. Hence $E \subseteq \bigcup_{j=1}^{\infty} \operatorname{Int} C_j$, and $\sum_{j=1}^{K} \operatorname{vol}(C_j) < \varepsilon$ for every natural number $K$.
   - (iii) If $E$ is a null set in $\mathbb{R}^n$, then for every positive $\varepsilon$ there is a sequence of nondegenerate closed boxes $(C_j)$ with $E \subseteq \bigcup_{j=1}^{\infty} \operatorname{Int} C_j$ and $\sum_{j=1}^{\infty} \operatorname{vol}(C_j) < \varepsilon$.
2. (The empty set and subsets) $\emptyset$ is a null set in $\mathbb{R}^n$. If $E$ is a null set in $\mathbb{R}^n$ and $F \subseteq E$, then every box cover sequence of $E$ is a box cover sequence of $F$, and $F$ is a null set in $\mathbb{R}^n$.
3. (Sets covered by degenerate boxes)
   - (i) If $(B'_k)$ is a sequence of closed boxes all of whose terms are degenerate and $E \subseteq \bigcup_{k=1}^{\infty} B'_k$, then the sequence of closed boxes whose $l$th term is $B'_{\kappa_1(l)}$ is a box cover sequence of $E$ with total volume $0$. Hence $E$ is a null set in $\mathbb{R}^n$.
   - (ii) For a function $e : \mathbb{N} \to \mathbb{R}^n$, if $E \subseteq \{e(k) : k \in \mathbb{N}\}$ then $E$ is a null set in $\mathbb{R}^n$. In particular, finite subsets of $\mathbb{R}^n$ are null sets in $\mathbb{R}^n$.
   - (iii) If $k \in \{1, \dots, n\}$ and $c$ is a real number, then $\{x \in \mathbb{R}^n : x_k = c\}$ is a null set in $\mathbb{R}^n$. Also $\{x \in \mathbb{R}^n : x_k \text{ is rational}\}$ is a null set in $\mathbb{R}^n$, and hence so is the set of all points all of whose components are rational.
4. (Unions with a given family of box cover sequences) Let $(E_i)$ be a sequence of subsets of $\mathbb{R}^n$, and let $B : \mathbb{N} \times \mathbb{N} \to \mathscr{P}(\mathbb{R}^n)$ be a function such that $B(i, k)$ is a closed box for all natural numbers $i$, $k$ and, for each $i$, the sequence of closed boxes whose $k$th term is $B(i, k)$ is a box cover sequence of $E_i$. For each natural number $i$ let $N_i$ be the least natural number $N$ with $\sum_{k=N}^{\infty} \operatorname{vol}(B(i, k)) < (1/2)^i$; then $N_i$ is determined, and the sequence of closed boxes defined, for each natural number $m$, by $B'_m = B(i, l + N_i - 1)$ with $i = \kappa_1(m)$, $l = \kappa_2(m)$ is a box cover sequence of $\bigcup_{i=1}^{\infty} E_i$ with total volume at most $1$. Hence $\bigcup_{i=1}^{\infty} E_i$ is a null set in $\mathbb{R}^n$.
5. (Finite unions) If $N$ is an integer with $N \ge 0$, $(E_i)$ is a sequence of subsets of $\mathbb{R}^n$ and $E_i$ is a null set in $\mathbb{R}^n$ for every $i$ with $1 \le i \le N$, then $\bigcup_{i=1}^{N} E_i$ is a null set in $\mathbb{R}^n$. This statement does not assume that box cover sequences are given.
6. (Box sequences made from subboxes of uniform partitions) Let $R$ be the nondegenerate closed box determined by $a$ and $b$. For a natural number $m$, an index sequence $\alpha$ of the uniform partition of $R$ into $m$ parts is a function all of whose values lie in $\{1, \dots, m\}$, and to such an $\alpha$ we assign
   $$
   \theta_m(\alpha) = 1 + \sum_{k=1}^{n} (\alpha(k) - 1)\, m^{k-1}.
   $$
   The symbol $\theta_m$ is a name used only in this entry.
   - (i) $\theta_m(\alpha)$ is a natural number at most $m^n$, and the function $\theta_m$ from the set of index sequences of the uniform partition of $R$ into $m$ parts to $\{1, \dots, m^n\}$ is injective.
   - (ii) Suppose a natural number $m_p$ is given for each natural number $p$ (that is, a function $\mathbb{N} \to \mathbb{N}$); write $\mathbf{Q}_p$ for the uniform partition of $R$ into $m_p$ parts and $R^{[p]}_\alpha$ for its $\alpha$th subbox; and suppose a subset $\Gamma_p$ of $\Lambda(\mathbf{Q}_p)$ is given for each natural number $p$. For natural numbers $p$, $i$: if there is an $\alpha \in \Gamma_p$ with $\theta_{m_p}(\alpha) = i$, then by (i) there is only one such $\alpha$, and we put $C_{p,i} = R^{[p]}_\alpha$; otherwise let $C_{p,i}$ be the closed box determined by $a$ and $a$. Then $(C_l)$, defined by $C_l = C_{\kappa_1(l), \kappa_2(l)}$ for each natural number $l$, is a sequence of closed boxes determined by $R$, $(m_p)$ and $(\Gamma_p)$ alone, and
     $$
     \begin{aligned}
     &\sum_{l=1}^{\infty} \operatorname{vol}(C_l) \\
     &\quad = \sum_{p=1}^{\infty} \sum_{\alpha \in \Gamma_p} \operatorname{vol}(R^{[p]}_\alpha).
     \end{aligned}
     $$
     The right side is the sum of the sequence whose $p$th term is the nonnegative real number $\sum_{\alpha \in \Gamma_p} \operatorname{vol}(R^{[p]}_\alpha)$.
   - (iii) If $x \in \mathbb{R}^n$ satisfies "for every natural number $M$ there are a natural number $p$ with $M \le p$ and an $\alpha \in \Gamma_p$ with $x \in R^{[p]}_\alpha$", then $x \in \limsup_{l \to \infty} C_l$.
   - (iv) Hence, if the right side of (ii) is less than $\infty$ and every point of $E \subseteq \mathbb{R}^n$ satisfies the condition of (iii), then $(C_l)$ is a box cover sequence of $E$ and $E$ is a null set in $\mathbb{R}^n$.
7. ($n = 1$) Let $E \subseteq \mathbb{R}^1$ and $A = \{t \in \mathbb{R} : te_1 \in E\}$.
   - (i) For every sequence of closed boxes $(B_j)$ in $\mathbb{R}^1$, if $c_j$ and $d_j$ are the values at $1$ of the two points determining $B_j$, then $c_j \le d_j$, $B_j = \{te_1 : c_j \le t \le d_j\}$ and $\operatorname{vol}(B_j) = d_j - c_j$.
   - (ii) If $(B_j)$ is a box cover sequence of $E$, then the pair of real sequences $\bigl((c_j), (d_j + (1/2)^j)\bigr)$ made from the $c_j$, $d_j$ of (i) is a null cover sequence of $A$ with total length $\sum_{j=1}^{\infty} \operatorname{vol}(B_j) + 1$.
   - (iii) If $\bigl((c_j), (d_j)\bigr)$ is a null cover sequence of $A$, then the sequence of closed boxes whose $j$th term is the closed box determined by $c_je_1$ and $d_je_1$ is a box cover sequence of $E$ whose total volume equals that total length.
   - (iv) Hence $E$ is a null set in $\mathbb{R}^1$ exactly when $A$ is a null set as a subset of the reals.
:::

## 직관

영집합은 "부피의 합이 유한한 상자의 열로, 모든 점을 끝없이 여러 번 덮을 수 있는 집합"입니다. [[set-of-content-zero|부피가 0 인 집합]]과 다른 점은 덮개가 유한 개가 아니라 끝없이 이어지는 열이라는 것이고, 그래서 덮개가 더 넉넉합니다. 예컨대 성분이 유리수인 점처럼 끝없이 많은 점을 하나씩 덮을 수 있습니다.

"끝없이 여러 번 덮는다"는 조건이 "부피의 합을 원하는 만큼 작게 한다"는 일을 대신합니다. 총부피가 유한하므로 앞의 상자 $N$개를 버린 꼬리의 총부피는 $N$을 키우면 얼마든지 작아지고, 모든 점은 꼬리에서도 여전히 덮입니다((1)의 (i)). 그래서 덮개열 하나만 있으면 작은 덮개가 원하는 만큼 나옵니다. 양수 $\varepsilon$마다 덮개를 하나씩 따로 마련해 모을 필요가 없습니다.

(6)은 뒤 항목들이 덮개열을 실제로 만드는 방법입니다. 상자 $R$를 $p$마다 정해진 만큼 잘게 나누고 그 가운데 몇 개의 작은 상자를 골라 두면, 그것들을 모두 한 줄로 늘어놓은 닫힌 상자열이 생깁니다. 작은 상자에 붙는 번호 $\theta_m(\alpha)$는 첨수 열 $\alpha$를 $m$진법의 자릿수처럼 읽은 수입니다. 예컨대 $n = 2$, $m = 3$이면 $\alpha = (1, 1), (2, 1), (3, 1), (1, 2), \dots, (3, 3)$에 차례로 $1, 2, 3, 4, \dots, 9$가 붙습니다.

## 증명

:::idea
덮개열의 꼬리를 잘라 총부피를 줄이고, 상자를 조금씩 넓혀 내부로 덮는다. 합집합은 짝짓기 함수로 여러 덮개열을 한 줄로 늘어놓는다. 균등 분할의 작은 상자에는 첨수 열을 $m$진법으로 읽은 번호를 붙여 한 줄로 늘어놓는다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn]], "분할 ($n$)"은 [[partition-of-a-box]], "덮는 상자 ($n$)"은 [[subboxes-and-covering-boxes]], "집합열 ($n$)"은 [[sequence-of-sets|집합열]], "합 항목 ($n$)"은 [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]], "확장된 실수 ($n$)"은 [[extended-nonnegative-reals]], "짝짓기 ($n$)"은 [[pairing-of-natural-numbers]], "유한 합 ($n$)"은 [[sum-over-a-finite-set]], "순서 ($n$)"은 [[order-properties-of-reals]]의 번호이다. 등비급수 $\sum_{j=1}^{\infty} (1/2)^j$는 첫째 항과 공비가 $1/2$인 등비급수이므로 [[geometric-series|등비급수]]의 (2)에 의해 수렴하고 그 합은 $1$이며, 합 항목의 (3)에 의해 $[0, \infty]$의 합으로도 $1$이다. 닫힌 상자를 정하는 두 점은 상자 (1)에 의해 그 상자만으로 정해지므로, 닫힌 상자열이 주어지면 그 변의 길이와 부피는 $j$에 대한 이미 정해진 실수이다.

**1의 증명.** (i): $x \in E$와 자연수 $M$이 주어지면 정의를 $M + N$에 써서 $M + N \le j$이고 $x \in B_j$인 $j$를 얻는다. $l = j - N$은 $M \le l$인 자연수이고 $x \in B_{l+N}$이므로 집합열 (8)에 의해 $E \subseteq \limsup_{l \to \infty} B_{l+N}$이다. 합 항목의 $\sum_{j=N+1}^{\infty}$의 정의에 의해 그 총부피는 $\sum_{j=N+1}^{\infty} \operatorname{vol}(B_j)$이고, 합 항목의 (4)에 의해 이것은 $S = \sum_{j=1}^{\infty} \operatorname{vol}(B_j)$ 이하이므로 $\infty$보다 작다. 이제 양수 $\varepsilon$이 주어졌다고 하자. $S < \varepsilon$이면 $N = 0$으로 둔다. 아니면 $S - \varepsilon$은 $0$ 이상이고 $S$보다 작은 실수이므로, 확장된 실수 (5)의 (v)와 합의 정의(부분합의 상한)에 의해 $S - \varepsilon < \sum_{j=1}^{N} \operatorname{vol}(B_j)$인 자연수 $N$이 있다. 합 항목의 (4)에 의해 $S = \sum_{j=1}^{N} \operatorname{vol}(B_j) + \sum_{j=N+1}^{\infty} \operatorname{vol}(B_j)$이고 모두 실수이므로 $\sum_{j=N+1}^{\infty} \operatorname{vol}(B_j) = S - \sum_{j=1}^{N} \operatorname{vol}(B_j) < \varepsilon$이다.

(ii): $B_j$의 변의 길이는 $0$ 이상이므로 유한 합 (5)의 (iii)과 (1)의 (iii)에 의해 $D_j$는 $B_j$의 모든 변의 길이 이상이고 $0 \le D_j$이다. 따라서 $2n(D_j + 2)^{n-1}$은 양수이고 $\eta_j$는 $j$에 대한 식으로 정해진 양수이며 $\eta_j \le 1$이다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)과 (5)). 덮는 상자 (4)의 (ii)에 의해 $C_j$는 비퇴화이고 $B_j \subseteq \operatorname{Int} C_j$이다. 덮는 상자 (4)의 (iii)을 $D = D_j$, $\eta = \eta_j$에 쓰면
$$
\begin{aligned}
\operatorname{vol}(C_j) &\le \operatorname{vol}(B_j) \\
&\quad + 2\eta_j n (D_j + 2)^{n-1} \\
&\le \operatorname{vol}(B_j) + \frac{\varepsilon}{2}\left(\frac{1}{2}\right)^{j}
\end{aligned}
$$
이다. 합 항목의 (5)와 위의 등비급수에 의해
$$
\begin{aligned}
\sum_{j=1}^{\infty} \operatorname{vol}(C_j) &\le \sum_{j=1}^{\infty} \operatorname{vol}(B_j) + \frac{\varepsilon}{2} \\
&< \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon
\end{aligned}
$$
이다. 집합열 (8)을 $M = 1$에 쓰면 $E \subseteq \limsup_{j \to \infty} B_j \subseteq \bigcup_{j=1}^{\infty} B_j$이고, 집합열 (2)에 의해 이것은 $\bigcup_{j=1}^{\infty} \operatorname{Int} C_j$에 포함된다. 마지막 문장은 합 항목의 (2)(부분합은 합 이하)이다.

(iii): $(B_j)$를 $E$의 상자 덮개열이라 하자. (i)을 $\varepsilon/2$에 써서 총부피가 $\varepsilon/2$보다 작은 상자 덮개열 $(B_{l+N})_l$을 얻고, 이것에 (ii)를 쓴다.

**2의 증명.** $\mathbf{0} = 0_{\mathbb{R}^n}$과 $\mathbf{0}$이 정하는 닫힌 상자를 모든 항으로 하는 닫힌 상자열은 모든 항의 부피가 $0$이므로(상자 (2)의 (ii)) 총부피가 $0$이고(합 항목의 (2)), $\emptyset$은 그 상극한의 부분집합이다. $F \subseteq E \subseteq \limsup_{j \to \infty} B_j$이므로 $E$의 상자 덮개열은 $F$의 상자 덮개열이다.

**3의 증명.** (i): 상자 (2)의 (ii)에 의해 모든 항의 부피가 $0$이므로 총부피는 $0$이다. $x \in E$와 자연수 $M$이 주어지면 집합열 (1)에 의해 $x \in B'_k$인 $k$가 있다. $l = \pi(k, M)$으로 두면 짝짓기 (1)에 의해 $\kappa_1(l) = k$이므로 $x \in B'_{\kappa_1(l)}$이고, 짝짓기 (4)에 의해 $M \le l$이다.

(ii): $k$번째 항이 $e(k)$와 $e(k)$가 정하는 닫힌 상자인 닫힌 상자열을 생각한다. 이 상자는 $\{e(k)\}$이고 모든 변의 길이가 $0$이므로 퇴화이며, $E \subseteq \bigcup_{k=1}^{\infty} \{e(k)\}$이므로 (i)을 쓴다. $F$가 $\mathbb{R}^n$의 유한 부분집합이라 하자. $F = \emptyset$이면 (2)이다. 아니면 [[finite-set]]의 정의에 의해 자연수 $N$과 전단사 $h : \{1, \dots, N\} \to F$가 있다. $k \le N$이면 $e(k) = h(k)$, $N < k$이면 $e(k) = h(N)$으로 두면 $F \subseteq \{e(k) : k \in \mathbb{N}\}$이다.

(iii): 자연수 $s$마다, $j \ne k$인 $j$에서의 값이 $-s$이고 $k$에서의 값이 $c$인 점과 $j \ne k$인 $j$에서의 값이 $s$이고 $k$에서의 값이 $c$인 점이 정하는 닫힌 상자를 $P_s$라 하자. 그 $k$번째 변의 길이는 $0$이므로 $P_s$는 퇴화이다. $x_k = c$인 $x$가 주어지면 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $|x_1| + \cdots + |x_n| < s$인 자연수 $s$가 있고, 모든 $j$에서 $|x_j| \le |x_1| + \cdots + |x_n|$이므로([[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (3)과 [[splitting-and-shifting-finite-sums|유한 합의 쪼개기]]의 (1)) $x \in P_s$이다. 따라서 (i)을 $B'_s = P_s$에 쓴다.

둘째 문장: 자연수 $m$마다, $j \ne k$인 $j$에서의 값이 $-\kappa_2(m)$이고 $k$에서의 값이 $r_{\kappa_1(m)}$인 점과 $j \ne k$인 $j$에서의 값이 $\kappa_2(m)$이고 $k$에서의 값이 $r_{\kappa_1(m)}$인 점이 정하는 닫힌 상자를 $B'_m$이라 하면, $B'_m$은 퇴화이다. $x_k$가 유리수인 $x$가 주어지면, $k$에서의 값이 $r_k$인 함수가 $\mathbb{N}$에서 $\mathbb{Q}$로의 전단사이므로 $x_k = r_q$인 자연수 $q$가 있고, 위와 같이 $|x_1| + \cdots + |x_n| < s$인 자연수 $s$가 있다. $m = \pi(q, s)$로 두면 짝짓기 (1)에 의해 $\kappa_1(m) = q$, $\kappa_2(m) = s$이므로 $x \in B'_m$이다. (i)에 의해 이 집합은 영집합이다. 모든 성분이 유리수인 점 전체의 집합은 이 집합($k = 1$)의 부분집합이므로 (2)에 의해 영집합이다.

**4의 증명.** 자연수 $i$를 고정하면 $k$번째 항이 $B(i, k)$인 닫힌 상자열은 $E_i$의 상자 덮개열이므로, (1)의 (i)을 $\varepsilon = (1/2)^i$에 써서 $0$ 이상인 정수 $N'$으로서 $\sum_{k=N'+1}^{\infty} \operatorname{vol}(B(i, k)) < (1/2)^i$인 것을 얻는다. 그래서 그 조건을 만족하는 자연수 전체의 집합은 $N' + 1$을 원소로 갖고, [[well-ordering-principle|정렬 원리]]의 (2)에 의해 가장 작은 원소 $N_i$가 하나로 정해진다. 따라서 $B'_m$은 $m$에 대한 식으로 정해진 닫힌 상자이다.

*총부피.* $(i, l)$에서의 값이 $\operatorname{vol}(B(i, l + N_i - 1))$인 이중첨수 원소열을 $\pi$로 한 줄로 늘어놓은 것이 $m$번째 항이 $\operatorname{vol}(B'_m)$인 원소열이다. [[nonnegative-double-series|0 이상인 이중급수]]의 (2), 합 항목의 $\sum_{k=N_i}^{\infty}$의 정의와 (5), 위의 등비급수에 의해
$$
\begin{aligned}
&\sum_{m=1}^{\infty} \operatorname{vol}(B'_m) \\
&\quad = \sum_{i=1}^{\infty} \sum_{k=N_i}^{\infty} \operatorname{vol}(B(i, k)) \\
&\quad \le \sum_{i=1}^{\infty} \left(\frac{1}{2}\right)^i = 1
\end{aligned}
$$
이다.

*덮기.* $x \in \bigcup_{i=1}^{\infty} E_i$와 자연수 $M$이 주어지면 집합열 (1)에 의해 $x \in E_i$인 $i$가 있다. $i$번째 상자 덮개열에 (1)의 (i)의 첫 문장의 증명을 $N = N_i - 1$로 쓰면, $M \le l$이고 $x \in B(i, l + N_i - 1)$인 자연수 $l$이 있다. $m = \pi(i, l)$로 두면 짝짓기 (1)에 의해 $\kappa_1(m) = i$, $\kappa_2(m) = l$이므로 $x \in B'_m$이고, 짝짓기 (4)에 의해 $M \le l \le m$이다.

**5의 증명.** 먼저 두 영집합 $E$, $F$의 합집합을 보인다. $E$의 상자 덮개열 $(B_k)$와 $F$의 상자 덮개열 $(B''_k)$를 하나씩 잡는다. $i = 1$이면 $B(i, k) = B_k$, $E_i = E$로, $i \ge 2$이면 $B(i, k) = B''_k$, $E_i = F$로 두면 (4)의 가정이 성립하고 집합열 (1)에 의해 $\bigcup_{i=1}^{\infty} E_i = E \cup F$이므로 $E \cup F$는 영집합이다. 이제 $N$에 관한 [[mathematical-induction|수학적 귀납법]]이다. $N = 0$이면 집합열 (3)에 의해 합집합은 $\emptyset$이고 (2)에 의해 영집합이다. $N$에서 성립하면 집합열 (3)에 의해 $\bigcup_{i=1}^{N+1} E_i = \bigl(\bigcup_{i=1}^{N} E_i\bigr) \cup E_{N+1}$이고, 두 영집합의 합집합이므로 영집합이다.

**6의 증명.** 분할 (7)에 의해 $R$의 $m$등분 균등 분할 $\mathbf{P}$에서 모든 $k$에서 $\ell_k = m$이므로, $\Lambda(\mathbf{P}) = \Lambda(\{1, \dots, m\}, \dots, \{1, \dots, m\})$이고 그 원소 $\alpha$는 모든 $k$에서 $1 \le \alpha(k) \le m$이다.

(i): 모든 $k$에서 $0 \le \alpha(k) - 1 \le m - 1$인 정수이므로 $\theta_m(\alpha)$는 $1$ 이상인 정수, 곧 자연수이다([[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (6)). 또 그 (3)에 의해 $\theta_m(\alpha) \le 1 + \sum_{k=1}^{n} (m - 1) m^{k-1}$이다. $m = 1$이면 이 오른쪽은 $1 = 1^n$이다. $2 \le m$이면 등비급수의 (1)을 첫째 항 $m - 1$, 공비 $m$에 쓰면, $0$ 이상인 모든 정수 $q$에서
$$
\sum_{k=1}^{q} (m - 1) m^{k-1} = m^q - 1 \qquad (\ast)
$$
이다($q = 0$이면 양변이 $0$이다). 특히 $\theta_m(\alpha) \le 1 + (m^n - 1) = m^n$이다.

단사임을 보인다. $m = 1$이면 $\Lambda(\mathbf{P})$의 원소는 모든 자리의 값이 $1$인 함수 하나뿐이다. $2 \le m$이고 $\alpha \ne \beta$라 하자. $\alpha(k) \ne \beta(k)$인 $k$ 전체의 집합은 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최댓값 $K$를 갖는다. 필요하면 $\alpha$와 $\beta$의 이름을 바꾸어 $\beta(K) < \alpha(K)$라 하자. 그러면 $1 \le \alpha(K) - \beta(K)$이고, $k < K$이면 $-(m - 1) \le \alpha(k) - \beta(k)$이며, $K < k$이면 $\alpha(k) - \beta(k) = 0$이다. 유한 합의 선형성과 쪼개기, 그리고 $(\ast)$를 $q = K - 1$에 써서
$$
\begin{aligned}
&\theta_m(\alpha) - \theta_m(\beta) \\
&\quad = \sum_{k=1}^{K-1} (\alpha(k) - \beta(k)) m^{k-1} \\
&\qquad + (\alpha(K) - \beta(K)) m^{K-1} \\
&\quad \ge -(m^{K-1} - 1) + m^{K-1} = 1
\end{aligned}
$$
이다. 따라서 $\theta_m(\alpha) \ne \theta_m(\beta)$이다.

(ii): $C_{p,i}$는 $p$, $i$에 대하여 이미 정해진 대상들($R$, $m_p$, $\Gamma_p$, $\theta_{m_p}$)로 정해진 닫힌 상자이고, $a$와 $a$가 정하는 닫힌 상자는 $\{a\}$이며 퇴화이므로 부피가 $0$이다. 집합열의 정의 다음 문장에 의해 $(C_l)$은 닫힌 상자열이다.

자연수 $p$를 고정하고 $m = m_p$, $T = m^n$, $G = \{\theta_m(\alpha) : \alpha \in \Gamma_p\}$로 둔다. (i)에 의해 $G \subseteq \{1, \dots, T\}$이고, $\alpha$에 $\theta_m(\alpha)$를 짝짓는 함수는 $\Gamma_p$에서 $G$로의 전단사이다. $i \in G$이면 $C_{p,\theta_m(\alpha)} = R^{[p]}_\alpha$인 하나뿐인 $\alpha$로 $i = \theta_m(\alpha)$이고, $i \notin G$이면 $\operatorname{vol}(C_{p,i}) = 0$이다. 특히 $T < i$이면 $\operatorname{vol}(C_{p,i}) = 0$이다. 합 항목의 (4), 그 유한 합의 정의와 유한 합 (2)의 (i), (5)의 (iii), (3)에 의해
$$
\begin{aligned}
\sum_{i=1}^{\infty} \operatorname{vol}(C_{p,i}) &= \sum_{i \in \{1, \dots, T\}} \operatorname{vol}(C_{p,i}) \\
&= \sum_{i \in G} \operatorname{vol}(C_{p,i}) \\
&= \sum_{\alpha \in \Gamma_p} \operatorname{vol}(R^{[p]}_\alpha)
\end{aligned}
$$
이다. $(p, i)$에서의 값이 $\operatorname{vol}(C_{p,i})$인 이중첨수 원소열을 $\pi$로 한 줄로 늘어놓은 것이 $l$번째 항이 $\operatorname{vol}(C_l)$인 원소열이므로, 0 이상인 이중급수의 (2)에 의해 $\sum_{l=1}^{\infty} \operatorname{vol}(C_l) = \sum_{p=1}^{\infty} \sum_{i=1}^{\infty} \operatorname{vol}(C_{p,i})$이고, 이것은 위 식에 의해 주장의 오른쪽과 같다.

(iii): 자연수 $M$이 주어지면 $M \le p$, $\alpha \in \Gamma_p$, $x \in R^{[p]}_\alpha$인 $p$, $\alpha$가 있다. $i = \theta_{m_p}(\alpha)$, $l = \pi(p, i)$로 두면 짝짓기 (1)에 의해 $\kappa_1(l) = p$, $\kappa_2(l) = i$이므로 $C_l = C_{p,i} = R^{[p]}_\alpha$이고 $x \in C_l$이다. 짝짓기 (4)에 의해 $M \le p \le l$이다. 집합열 (8)에 의해 $x \in \limsup_{l \to \infty} C_l$이다.

(iv): (ii)와 (iii)과 정의이다.

**7의 증명.** (i): $B_j$를 정하는 두 점을 $u$, $v$라 하면 $u_1 \le v_1$이고, [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 $\mathbb{R}^1$의 모든 원소 $x$는 $x = x_1e_1$이다. 따라서 $B_j = \{x \in \mathbb{R}^1 : c_j \le x_1 \le d_j\} = \{te_1 : c_j \le t \le d_j\}$이고, 부피는 길이 $1$인 열 $d_j - c_j$의 곱이므로 $d_j - c_j$이다.

(ii): $(1/2)^j > 0$이므로 $c_j < d_j + (1/2)^j$이다. 합 항목의 (5)와 위의 등비급수에 의해 총길이는 $\sum_{j=1}^{\infty} (d_j - c_j) + 1 = \sum_{j=1}^{\infty} \operatorname{vol}(B_j) + 1 < \infty$이다. $t \in A$와 자연수 $M$이 주어지면 $te_1 \in E$이므로 $M \le j$이고 $te_1 \in B_j$인 $j$가 있고, (i)에 의해 $c_j \le t \le d_j < d_j + (1/2)^j$이므로 $t \in [c_j, d_j + (1/2)^j)$이다.

(iii): $c_j \le d_j$이므로 $c_je_1$과 $d_je_1$이 정하는 닫힌 상자 $B_j$가 있고, (i)과 같이 $B_j = \{te_1 : c_j \le t \le d_j\}$이며 $\operatorname{vol}(B_j) = d_j - c_j$이다. 그래서 총부피는 총길이와 같다. $x \in E$와 자연수 $M$이 주어지면 $x = x_1e_1$이므로 $x_1 \in A$이고, $M \le j$이고 $c_j \le x_1 < d_j$인 $j$가 있으므로 $x \in B_j$이다.

(iv): (ii)와 (iii)이다.
:::

## 예시와 반례

:::example[ℝ² 의 가로축의 상자 덮개열]
$\mathbb{R}^2$에서 둘째 성분이 $0$인 점 전체의 집합 $H = \{x \in \mathbb{R}^2 : x_2 = 0\}$을 봅시다. (3)의 (iii)의 증명대로 자연수 $s$마다 $(-s, 0)$과 $(s, 0)$이 정하는 퇴화 닫힌 상자 $P_s$를 두면, $P_s$는 가로축의 $-s$부터 $s$까지의 선분이고 부피는 $2s \cdot 0 = 0$입니다.

(3)의 (i)의 상자 덮개열은 $l$번째 항이 $P_{\kappa_1(l)}$인 열입니다. $l = 2^{k-1}(2s' - 1)$이면 $\kappa_1(l) = k$이므로, 앞의 몇 항은
$$
\begin{gathered}
P_1, P_2, P_1, P_3, P_1, P_2, P_1, P_4, \dots
\end{gathered}
$$
입니다($l = 1, 2, \dots, 8$). 점 $(5, 0)$은 $s \ge 5$인 $P_s$에만 들고, 이 열에서 $P_5$는 $l = 16, 48, 80, \dots$, 곧 $l = 16(2s' - 1)$번째마다 나오므로 끝없이 여러 번 덮입니다. 모든 항의 부피가 $0$이므로 총부피는 $0$입니다.
:::

## 확인 질문

:::check[상자 덮개열의 앞의 다섯 항을 모두 한 점 상자로 바꾸어도 상자 덮개열인가?]
그렇습니다. $(B_j)$가 $E$의 상자 덮개열이고 $j \le 5$인 항만 $\{0_{\mathbb{R}^n}\}$으로 바꾼 열을 $(B'_j)$라 합시다. 바꾼 상자의 부피는 $0$이므로 총부피는 원래 이하이고 유한합니다. $x \in E$와 자연수 $M$이 주어지면 정의를 $M + 5$에 써서 $M + 5 \le j$이고 $x \in B_j$인 $j$를 얻는데, $5 < j$이므로 $B'_j = B_j$이고 $M \le j$입니다. 상극한은 앞의 유한 개의 항에 따라 달라지지 않습니다.
:::

:::check[한 점 집합 $\{p\}$의 상자 덮개열로 모든 항이 $\{p\}$인 열을 쓸 수 있는가?]
그렇습니다. $p$와 $p$가 정하는 닫힌 상자는 $\{p\}$이고 부피가 $0$이므로 총부피는 $0$입니다. 모든 $j$에서 $p \in \{p\}$이므로 모든 자연수 $M$에 대하여 $j = M$으로 두면 됩니다. 이것은 (3)의 (ii)에서 $e$를 값이 늘 $p$인 함수로 둔 경우입니다.
:::
