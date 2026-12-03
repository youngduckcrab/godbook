---
title: 메시와 상자 위의 다르부 합
title_en: Mesh and Darboux Sums on a Box
aliases: [상자의 분할의 메시, 상자의 분할의 노름, 메시가 작은 상자의 분할, mesh of a partition of a box, norm of a partition of a box, Darboux sums and mesh on a box]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자의 분할의 메시를 축마다의 분할의 메시 가운데 가장 큰 것으로 정의하고, 같은 작은 상자의 두 점, 세분과 균등 분할의 메시를 진술한다. 점을 더해 세분할 때 다르부 합이 움직이는 양을 메시로 어림하고, 메시가 작은 모든 분할에서 다르부 합이 하적분·상적분에 가깝다는 것, 메시로 하는 적분가능성 판정, 균등 분할의 다르부 합, 작은 상자마다 정한 점의 값의 합이 다르부 합 사이에 있다는 것, 2^p 등분 균등 분할의 다르부 합을 증명한다."
requires: [set, subset, set-operations, function, mathematical-induction, power-of-a-real-number, image-and-preimage, injective-surjective-bijective, finite-set, sum-of-integers-and-squares, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, maximum-of-finite-set, interval, finite-sum-of-reals, finite-product-of-reals, sum-over-a-finite-set, partition-of-an-interval, refinement-of-a-partition, uniform-partition, mesh-of-a-partition, euclidean-metric-on-rn, closed-box-in-rn, partition-of-a-box, refinement-of-a-box-partition, darboux-sums-on-a-box, refinement-and-darboux-sums-on-a-box, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, rn-identifications-and-concatenation]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, 분할의 노름의 정의, trench_real_analysis.tex:31299–31308; Lemma 7.1.6, trench_real_analysis.tex:31775–31897; Lemma 7.1.9, trench_real_analysis.tex:31933–31954"
    checked: original
    note: "Trench 는 직사각형의 분할 𝐏 = P_1 × ⋯ × P_n 의 노름을 ‖𝐏‖ = max{‖P_1‖, …, ‖P_n‖}(각 ‖P_r‖ 은 3.1절의 구간의 분할의 노름)로 정의하고, 곧 작은 직사각형의 모든 변의 길이 가운데 가장 큰 것이라고 적는다. 이 항목의 메시는 같은 정의이고, 기호는 이상적분 강의의 mesh 를 굵은 분할에 쓴 것이다. (6)은 Lemma 7.1.6 과 같은 부등식이다(출처의 M, r_j 가 이 항목의 B, d_k). 출처의 증명은 P_1 에 점을 하나 더한 경우를 계산하고 다른 축과 여러 점은 그 논법을 r_1 + ⋯ + r_n 번 되풀이한다고 적는다. 이 항목은 세분의 부모 첨수 함수로 더한 점 전체를 한꺼번에 다룬다: 둘 이상으로 잘린 작은 상자만 차를 남기고, 잘린 작은 구간의 개수가 더한 점의 개수 이하라는 것을 단사로 보인다. (8)은 Lemma 7.1.9 이고, 출처는 증명을 연습문제 7.1.10(3.2절 Lemma 3.2.4 의 증명을 보라는 힌트)으로 남긴다. 이 항목의 증명은 (7)과 가까운 분할로 쓴다. Trench 는 적분을 Definition 7.1.2 에서 리만 합과 노름으로 정의하고, 이 항목은 리만 합을 쓰지 않는다. (10)은 다르부 합으로 쓴 메시의 판정이다. 예시 '두 축의 메시가 다른 분할'의 상합 계산과 반례 '첫째 축만 잘게 자른 분할'의 균등 분할의 다르부 합은 Example 7.1.1, 7.1.2(tex:31414–31770, [a, b] × [c, d] 위의 x + y 의 리만 합과 다르부 합을 작은 직사각형의 모서리의 값으로 구한다)와 같은 발상이다."
  - ref: lebl-basic-analysis-2
    loc: "10.1.4 소절, '가장 긴 변이 α 이하인 직사각형'의 정의와 Proposition 10.1.14 (p.97–98); 10.1.6 소절, Exercise 10.1.4, Exercise 10.1.6 (p.101)"
    checked: original
    note: "출처는 분할이 얼마나 고운지(fineness)를 작은 직사각형의 변으로 잰다고 적고, 직사각형의 모든 변의 길이가 α 이하일 때 '가장 긴 변이 α 이하'라고 하며(p.97) Proposition 10.1.14(p.98)에서 그런 직사각형의 두 점은 ‖x − y‖ ≤ √n α 를 만족한다고 증명한다. (3)의 둘째 부등식이 그것이고, 상자 항목의 (4)를 인용한다. 예시 '세로 선분 위에서만 1 인 함수'의 함수는 한 변이 0 인 닫힌 상자 밖에서 0 이므로, 출처 Exercise 10.1.4(p.101, 한 변의 길이가 0 인 직사각형 R ⊂ S 밖에서 0 인 유계함수는 S 위에서 적분가능하고 적분이 0)와 같은 대상을 다루고, Exercise 10.1.6(p.101)과도 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench Thm 7.1.13 증명의 합 첨자 오식 원문 대조). 자기 검토에서 거짓이던 일반 문장 1건, 과장된 단원 글 2건, 출처 메모 5곳을 고쳤다."
added: 2026-12-02
---

:::statement
$\mathbb{R}^n$의 닫힌 상자, 비퇴화, 변의 길이, 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할 $\mathbf{P}$, 그 점 $t_{k,i}$와 $\ell_k$, 길이 $\Delta t_{k,i}$, 첨수 열의 집합 $\Lambda(\mathbf{P})$, 작은 상자 $R_\alpha$, $m$등분 균등 분할은 [[partition-of-a-box|상자의 분할]]의 것이며, 세분과 공통 세분은 [[refinement-of-a-box-partition|상자의 분할의 세분]]의 것이다. 구간의 분할 $P$의 메시 $\operatorname{mesh} P$는 [[mesh-of-a-partition|분할의 메시]]의 것이다. 상자 위의 다르부 합 $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이고, 하적분 $\underline{\int_R} f$, 상적분 $\overline{\int_R} f$, 리만 적분가능과 $\int_R f$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이고, 유한 합 $\sum_{k=1}^{n}$은 [[finite-sum-of-reals]]의 것이며, $\lVert \cdot \rVert$는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 노름이다. 아래에서 $n$은 자연수이고 $R$는 $a$와 $b$가 정하는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이다.

**메시.** $\mathbf{P}$를 $R$의 분할이라 하자. $k \in \{1, \dots, n\}$마다 $P_k$는 $[a_k, b_k]$의 분할이므로 $\operatorname{mesh} P_k$가 있다. 실수 $s$ 가운데 "$s = \operatorname{mesh} P_k$인 $k \in \{1, \dots, n\}$가 있다"를 만족하는 것 전체의 집합을 $\{\operatorname{mesh} P_k : 1 \le k \le n\}$으로 쓴다. 아래 (1)에 의해 이 집합은 최댓값을 가지며, 그 최댓값
$$
\begin{aligned}
&\operatorname{mesh} \mathbf{P} \\
&\quad = \max\{\operatorname{mesh} P_k : 1 \le k \le n\}
\end{aligned}
$$
을 $\mathbf{P}$의 **메시**(mesh)라 한다. (1)과 (2)에 의해 이것은 $\mathbf{P}$의 모든 작은 상자의 모든 변의 길이 가운데 가장 큰 것이다. 굵은 글자의 분할을 받는 $\operatorname{mesh} \mathbf{P}$는 구간의 분할(집합) $P$를 받는 $\operatorname{mesh} P$와 다른 기호이다.

다음이 성립한다. (1)–(5)에서 $\mathbf{P}$는 $R$의 분할이다.

1. (있다는 것과 범위) $\{\operatorname{mesh} P_k : 1 \le k \le n\}$은 공집합이 아닌 유한집합이고 최댓값을 가진다. $\operatorname{mesh} P_k = \operatorname{mesh} \mathbf{P}$인 $k$가 있다. 모든 $k$와 $1 \le i \le \ell_k$인 모든 정수 $i$에서 $0 < \Delta t_{k,i} \le \operatorname{mesh} P_k \le \operatorname{mesh} \mathbf{P}$이고, $\Delta t_{k,i} = \operatorname{mesh} \mathbf{P}$인 $k$와 $i$가 있다. 특히 $0 < \operatorname{mesh} \mathbf{P}$이다.
2. (메시와 비교하기) 실수 $\delta$에 대하여, $\operatorname{mesh} \mathbf{P} < \delta$인 것은 정확히 모든 $k$와 $1 \le i \le \ell_k$인 모든 정수 $i$에서 $\Delta t_{k,i} < \delta$일 때이고, $\operatorname{mesh} \mathbf{P} \le \delta$인 것은 정확히 모든 $k$와 $i$에서 $\Delta t_{k,i} \le \delta$일 때이다. 모든 $\Delta t_{k,i}$는 어떤 작은 상자의 $k$번째 변의 길이이고, 작은 상자 $R_\alpha$의 $k$번째 변의 길이는 $\Delta t_{k,\alpha(k)}$이다. 따라서 $\operatorname{mesh} \mathbf{P} < \delta$인 것은 정확히 $\mathbf{P}$의 모든 작은 상자의 모든 변의 길이가 $\delta$보다 작을 때이다.
3. (같은 작은 상자의 두 점) $\alpha \in \Lambda(\mathbf{P})$이고 $x, y \in R_\alpha$이면 모든 $k$에서 $|x_k - y_k| \le \operatorname{mesh} \mathbf{P}$이고 $\lVert x - y \rVert \le \sqrt{n}\,\operatorname{mesh} \mathbf{P}$이다.
4. (세분) $\mathbf{P}'$이 $\mathbf{P}$의 세분이면 $\operatorname{mesh} \mathbf{P}' \le \operatorname{mesh} \mathbf{P}$이다.
5. (균등 분할)
   - (i) $m$이 자연수이고 $\mathbf{P}$가 $R$의 $m$등분 균등 분할이면 모든 $k$에서 $\operatorname{mesh} P_k = (b_k - a_k)/m$이다.
   - (ii) 모든 양수 $\delta$에 대하여 자연수 $N$이 있어, $N \le m$인 모든 자연수 $m$에서 $R$의 $m$등분 균등 분할의 메시가 $\delta$보다 작다.
   - (iii) (ii)의 $N$에 대하여 $\mathbf{Q}$를 $R$의 $N$등분 균등 분할이라 하면, $k$에서의 값이 $P_k \cup Q_k$인 함수는 $\mathbf{P}$의 세분이고 그 메시는 $\delta$보다 작다. 특히 메시가 $\delta$보다 작은 $R$의 분할이 있다.

(6)–(11)에서 $f : R \to \mathbb{R}$는 유계이다.

6. (세분과 메시) 실수 $B$가 $R$의 모든 점 $p$에서 $|f(p)| \le B$를 만족하고, $\mathbf{P}'$이 $R$의 분할 $\mathbf{P}$의 세분이며, $k$마다 $P'_k - P_k$가 원소를 $d_k$개 갖는다고 하자. 그러면
   $$
   \begin{aligned}
   0 &\le U(\mathbf{P}, f) - U(\mathbf{P}', f) \\
   &\le 2B \operatorname{vol}(R) \operatorname{mesh} \mathbf{P} \\
   &\qquad \cdot \sum_{k=1}^{n} \frac{d_k}{b_k - a_k}
   \end{aligned}
   $$
   이고, $L(\mathbf{P}', f) - L(\mathbf{P}, f)$도 $0$ 이상이고 같은 수 이하이다.
7. (분할 하나와 비교하기) 실수 $B$가 (6)과 같고, $\mathbf{P}^\ast$가 $R$의 분할이며, $k$마다 $P^\ast_k$가 원소를 $p_k + 1$개 갖는다고 하자.
   $$
   \begin{aligned}
   K &= 2B \operatorname{vol}(R) \\
   &\qquad \cdot \sum_{k=1}^{n} \frac{p_k - 1}{b_k - a_k}
   \end{aligned}
   $$
   로 두면 $0 \le K$이고, $R$의 모든 분할 $\mathbf{P}$에서 $U(\mathbf{P}, f) \le U(\mathbf{P}^\ast, f) + K \operatorname{mesh} \mathbf{P}$이며 $L(\mathbf{P}^\ast, f) - K \operatorname{mesh} \mathbf{P} \le L(\mathbf{P}, f)$이다.
8. (메시가 작으면) 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\operatorname{mesh} \mathbf{P} < \delta$인 $R$의 모든 분할 $\mathbf{P}$에서
   $$
   \begin{aligned}
   \overline{\int_R} f \le U(\mathbf{P}, f) &< \overline{\int_R} f + \varepsilon, \\
   \underline{\int_R} f - \varepsilon < L(\mathbf{P}, f) &\le \underline{\int_R} f
   \end{aligned}
   $$
   이다. $f$가 적분가능하지 않아도 된다.
9. (적분가능하면) $f$가 적분가능하면, 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\operatorname{mesh} \mathbf{P} < \delta$인 $R$의 모든 분할 $\mathbf{P}$에서 $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$이고
   $$
   \begin{aligned}
   0 &\le U(\mathbf{P}, f) - \int_R f < \varepsilon, \\
   0 &\le \int_R f - L(\mathbf{P}, f) < \varepsilon
   \end{aligned}
   $$
   이다.
10. (메시로 하는 판정) 실수 $I$에 대하여 다음 두 조건은 서로 같은 말이다.
    - (i) $f$는 적분가능하고 $\int_R f = I$이다.
    - (ii) 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\operatorname{mesh} \mathbf{P} < \delta$인 $R$의 모든 분할 $\mathbf{P}$에서 $|U(\mathbf{P}, f) - I| < \varepsilon$이고 $|L(\mathbf{P}, f) - I| < \varepsilon$이다.
11. (균등 분할의 다르부 합) 모든 양수 $\varepsilon$에 대하여 자연수 $N$이 있어, $N \le m$인 모든 자연수 $m$에서 $R$의 $m$등분 균등 분할 $\mathbf{P}$가 (8)의 두 부등식을 만족한다. $f$가 적분가능하면 그 $\mathbf{P}$에서 (9)의 세 부등식도 성립한다.
12. ($n = 1$과 $n = 2$) 이 번호의 $c$, $d$, $c'$, $d'$은 실수이고, $\mathbf{P}_P$와 $\mathbf{P}_{(P, Q)}$는 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (ii)와 (2)의 (ii)의 것이다.
    - (i) $c < d$이고 $P$가 $[c, d]$의 분할이면, 상자 $\{te_1 : t \in \mathbb{R},\ c \le t \le d\} \subseteq \mathbb{R}^1$의 분할 $\mathbf{P}_P$에서 $\operatorname{mesh} \mathbf{P}_P = \operatorname{mesh} P$이다.
    - (ii) $c < d$, $c' < d'$이고 $(P, Q)$가 $[c, d] \times [c', d']$의 분할이면, 상자 $\varphi([c, d] \times [c', d']) \subseteq \mathbb{R}^2$의 분할 $\mathbf{P}_{(P, Q)}$에서 $\operatorname{mesh} \mathbf{P}_{(P, Q)} = \max\{\operatorname{mesh} P, \operatorname{mesh} Q\}$이다. 여기서 $\varphi$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (3)의 것이다.
13. (작은 상자마다 정한 점의 값) $f : R \to \mathbb{R}$가 유계이고 $\mathbf{P}$가 $R$의 분할이며, 함수 $\xi : \Lambda(\mathbf{P}) \to \mathbb{R}^n$이 모든 $\alpha$에서 $\xi(\alpha) \in R_\alpha$를 만족한다고 하자. 그러면
    $$
    \begin{aligned}
    L(\mathbf{P}, f) &\le \sum_{\alpha \in \Lambda(\mathbf{P})} \\
    &\qquad f(\xi(\alpha)) \operatorname{vol}(R_\alpha) \\
    &\le U(\mathbf{P}, f)
    \end{aligned}
    $$
    이고, $f$가 적분가능하면 가운데 합과 $\int_R f$의 차의 절댓값은 $U(\mathbf{P}, f) - L(\mathbf{P}, f)$ 이하이다. 예컨대 $\alpha$마다 $k$에서의 값이 $t_{k,\alpha(k)-1}$인 점, 곧 $R_\alpha$를 정하는 두 점 가운데 아래쪽 점을 $\xi(\alpha)$로 둘 수 있다.
14. ($2^p$등분 균등 분할) $p$가 자연수이면 $2^p$은 자연수이고 $p \le 2^p$이다. 아래에서 $f : R \to \mathbb{R}$는 유계이고, $\mathbf{P}^{(p)}$는 $R$의 $2^p$등분 균등 분할이다(괄호 안의 $p$는 번호이다).
    - (i) 자연수 $k$, $p$가 $k \le p$이면 $\mathbf{P}^{(p)}$는 $\mathbf{P}^{(k)}$의 세분이고, $L(\mathbf{P}^{(k)}, f) \le L(\mathbf{P}^{(p)}, f)$, $U(\mathbf{P}^{(p)}, f) \le U(\mathbf{P}^{(k)}, f)$이며 $\mathbf{P}^{(p)}$의 상합과 하합의 차는 $\mathbf{P}^{(k)}$의 것 이하이다.
    - (ii) $f$가 적분가능하면, 모든 양수 $\varepsilon$에 대하여 집합
      $$
      \begin{aligned}
      A_\varepsilon = \{&p \in \mathbb{N} : U(\mathbf{P}^{(p)}, f) \\
      &- L(\mathbf{P}^{(p)}, f) < \varepsilon\}
      \end{aligned}
      $$
      은 공집합이 아니므로 가장 작은 원소 $k$를 갖고, $A_\varepsilon = \{p \in \mathbb{N} : k \le p\}$이다. 이 $k$는 $R$, $f$, $\varepsilon$만으로 정해진다.
:::

:::english
The closed boxes of $\mathbb{R}^n$, nondegeneracy, side lengths and the volume $\operatorname{vol}$ are those of the closed-box entry; partitions $\mathbf{P}$ of a box, their points $t_{k,i}$ and $\ell_k$, the lengths $\Delta t_{k,i}$, the set of index sequences $\Lambda(\mathbf{P})$, the subboxes $R_\alpha$ and the uniform partition into $m$ parts are those of the partition entry; refinements and common refinements are those of the refinement entry. The mesh $\operatorname{mesh} P$ of a partition $P$ of an interval is the one defined for intervals. The Darboux sums $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$ on a box, the lower integral $\underline{\int_R} f$, the upper integral $\overline{\int_R} f$, Riemann integrability and $\int_R f$ are those of the earlier entries. The number of elements $|A|$, the finite sum $\sum_{k=1}^{n}$ and the norm $\lVert \cdot \rVert$ of the euclidean metric are the usual ones. Below, $n$ is a natural number and $R$ is the nondegenerate closed box in $\mathbb{R}^n$ determined by $a$ and $b$.

**Mesh.** Let $\mathbf{P}$ be a partition of $R$. For each $k \in \{1, \dots, n\}$, $P_k$ is a partition of $[a_k, b_k]$, so $\operatorname{mesh} P_k$ exists. Write $\{\operatorname{mesh} P_k : 1 \le k \le n\}$ for the set of all real numbers $s$ such that $s = \operatorname{mesh} P_k$ for some $k \in \{1, \dots, n\}$. By (1) below this set has a maximum, and the maximum
$$
\begin{aligned}
&\operatorname{mesh} \mathbf{P} \\
&\quad = \max\{\operatorname{mesh} P_k : 1 \le k \le n\}
\end{aligned}
$$
is called the **mesh** of $\mathbf{P}$. By (1) and (2) it is the largest of all side lengths of all subboxes of $\mathbf{P}$. The symbol $\operatorname{mesh} \mathbf{P}$, taking a boldface partition, is different from $\operatorname{mesh} P$, which takes a partition (a set) $P$ of an interval.

The following hold. In (1)–(5), $\mathbf{P}$ is a partition of $R$.

1. (Existence and range) $\{\operatorname{mesh} P_k : 1 \le k \le n\}$ is a nonempty finite set and has a maximum. There is a $k$ with $\operatorname{mesh} P_k = \operatorname{mesh} \mathbf{P}$. For every $k$ and every integer $i$ with $1 \le i \le \ell_k$ we have $0 < \Delta t_{k,i} \le \operatorname{mesh} P_k \le \operatorname{mesh} \mathbf{P}$, and there are $k$ and $i$ with $\Delta t_{k,i} = \operatorname{mesh} \mathbf{P}$. In particular $0 < \operatorname{mesh} \mathbf{P}$.
2. (Comparing with the mesh) For a real number $\delta$, $\operatorname{mesh} \mathbf{P} < \delta$ holds exactly when $\Delta t_{k,i} < \delta$ for every $k$ and every integer $i$ with $1 \le i \le \ell_k$, and $\operatorname{mesh} \mathbf{P} \le \delta$ holds exactly when $\Delta t_{k,i} \le \delta$ for all $k$ and $i$. Every $\Delta t_{k,i}$ is the $k$-th side length of some subbox, and the $k$-th side length of the subbox $R_\alpha$ is $\Delta t_{k,\alpha(k)}$. Hence $\operatorname{mesh} \mathbf{P} < \delta$ holds exactly when every side length of every subbox of $\mathbf{P}$ is less than $\delta$.
3. (Two points of one subbox) If $\alpha \in \Lambda(\mathbf{P})$ and $x, y \in R_\alpha$, then $|x_k - y_k| \le \operatorname{mesh} \mathbf{P}$ for every $k$ and $\lVert x - y \rVert \le \sqrt{n}\,\operatorname{mesh} \mathbf{P}$.
4. (Refinement) If $\mathbf{P}'$ is a refinement of $\mathbf{P}$, then $\operatorname{mesh} \mathbf{P}' \le \operatorname{mesh} \mathbf{P}$.
5. (Uniform partitions)
   - (i) If $m$ is a natural number and $\mathbf{P}$ is the uniform partition of $R$ into $m$ parts, then $\operatorname{mesh} P_k = (b_k - a_k)/m$ for every $k$.
   - (ii) For every positive $\delta$ there is a natural number $N$ such that for every natural number $m$ with $N \le m$ the uniform partition of $R$ into $m$ parts has mesh less than $\delta$.
   - (iii) For the $N$ of (ii), let $\mathbf{Q}$ be the uniform partition of $R$ into $N$ parts. Then the function whose value at $k$ is $P_k \cup Q_k$ is a refinement of $\mathbf{P}$ and its mesh is less than $\delta$. In particular there is a partition of $R$ with mesh less than $\delta$.

In (6)–(11), $f : R \to \mathbb{R}$ is bounded.

6. (Refinement and mesh) Let $B$ be a real number with $|f(p)| \le B$ for every point $p$ of $R$, let $\mathbf{P}'$ be a refinement of a partition $\mathbf{P}$ of $R$, and suppose that $P'_k - P_k$ has $d_k$ elements for each $k$. Then
   $$
   \begin{aligned}
   0 &\le U(\mathbf{P}, f) - U(\mathbf{P}', f) \\
   &\le 2B \operatorname{vol}(R) \operatorname{mesh} \mathbf{P} \\
   &\qquad \cdot \sum_{k=1}^{n} \frac{d_k}{b_k - a_k},
   \end{aligned}
   $$
   and $L(\mathbf{P}', f) - L(\mathbf{P}, f)$ is also at least $0$ and at most the same number.
7. (Comparison with one partition) Let $B$ be as in (6), let $\mathbf{P}^\ast$ be a partition of $R$, and suppose that $P^\ast_k$ has $p_k + 1$ elements for each $k$. Put
   $$
   \begin{aligned}
   K &= 2B \operatorname{vol}(R) \\
   &\qquad \cdot \sum_{k=1}^{n} \frac{p_k - 1}{b_k - a_k}.
   \end{aligned}
   $$
   Then $0 \le K$, and for every partition $\mathbf{P}$ of $R$ we have $U(\mathbf{P}, f) \le U(\mathbf{P}^\ast, f) + K \operatorname{mesh} \mathbf{P}$ and $L(\mathbf{P}^\ast, f) - K \operatorname{mesh} \mathbf{P} \le L(\mathbf{P}, f)$.
8. (Small mesh) For every positive $\varepsilon$ there is a positive $\delta$ such that every partition $\mathbf{P}$ of $R$ with $\operatorname{mesh} \mathbf{P} < \delta$ satisfies
   $$
   \begin{aligned}
   \overline{\int_R} f \le U(\mathbf{P}, f) &< \overline{\int_R} f + \varepsilon, \\
   \underline{\int_R} f - \varepsilon < L(\mathbf{P}, f) &\le \underline{\int_R} f.
   \end{aligned}
   $$
   Here $f$ need not be integrable.
9. (If integrable) If $f$ is integrable, then for every positive $\varepsilon$ there is a positive $\delta$ such that every partition $\mathbf{P}$ of $R$ with $\operatorname{mesh} \mathbf{P} < \delta$ satisfies $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$ and
   $$
   \begin{aligned}
   0 &\le U(\mathbf{P}, f) - \int_R f < \varepsilon, \\
   0 &\le \int_R f - L(\mathbf{P}, f) < \varepsilon.
   \end{aligned}
   $$
10. (A criterion by the mesh) For a real number $I$ the following two conditions are equivalent.
    - (i) $f$ is integrable and $\int_R f = I$.
    - (ii) For every positive $\varepsilon$ there is a positive $\delta$ such that every partition $\mathbf{P}$ of $R$ with $\operatorname{mesh} \mathbf{P} < \delta$ satisfies $|U(\mathbf{P}, f) - I| < \varepsilon$ and $|L(\mathbf{P}, f) - I| < \varepsilon$.
11. (Darboux sums of uniform partitions) For every positive $\varepsilon$ there is a natural number $N$ such that for every natural number $m$ with $N \le m$ the uniform partition $\mathbf{P}$ of $R$ into $m$ parts satisfies the two inequalities of (8). If $f$ is integrable, then the three inequalities of (9) also hold for that $\mathbf{P}$.
12. ($n = 1$ and $n = 2$) In this item $c$, $d$, $c'$, $d'$ are real numbers, and $\mathbf{P}_P$ and $\mathbf{P}_{(P, Q)}$ are those of (1)(ii) and (2)(ii) of the entry on one- and two-dimensional integrals.
    - (i) If $c < d$ and $P$ is a partition of $[c, d]$, then the partition $\mathbf{P}_P$ of the box $\{te_1 : t \in \mathbb{R},\ c \le t \le d\} \subseteq \mathbb{R}^1$ satisfies $\operatorname{mesh} \mathbf{P}_P = \operatorname{mesh} P$.
    - (ii) If $c < d$, $c' < d'$ and $(P, Q)$ is a partition of $[c, d] \times [c', d']$, then the partition $\mathbf{P}_{(P, Q)}$ of the box $\varphi([c, d] \times [c', d']) \subseteq \mathbb{R}^2$ satisfies $\operatorname{mesh} \mathbf{P}_{(P, Q)} = \max\{\operatorname{mesh} P, \operatorname{mesh} Q\}$. Here $\varphi$ is the bijection of the entry on $\mathbb{R}^1$, $\mathbb{R}^2$ and concatenation.
13. (Values at prescribed points of the subboxes) Let $f : R \to \mathbb{R}$ be bounded, let $\mathbf{P}$ be a partition of $R$, and let $\xi : \Lambda(\mathbf{P}) \to \mathbb{R}^n$ be a function with $\xi(\alpha) \in R_\alpha$ for every $\alpha$. Then
    $$
    \begin{aligned}
    L(\mathbf{P}, f) &\le \sum_{\alpha \in \Lambda(\mathbf{P})} \\
    &\qquad f(\xi(\alpha)) \operatorname{vol}(R_\alpha) \\
    &\le U(\mathbf{P}, f),
    \end{aligned}
    $$
    and if $f$ is integrable, the absolute value of the difference between the middle sum and $\int_R f$ is at most $U(\mathbf{P}, f) - L(\mathbf{P}, f)$. For example, one may take as $\xi(\alpha)$ the point whose value at $k$ is $t_{k,\alpha(k)-1}$ for every $k$, that is, the lower of the two points determining $R_\alpha$.
14. (Uniform partitions into $2^p$ parts) If $p$ is a natural number, then $2^p$ is a natural number and $p \le 2^p$. Below, $f : R \to \mathbb{R}$ is bounded and $\mathbf{P}^{(p)}$ is the uniform partition of $R$ into $2^p$ parts (the $p$ in parentheses is an index).
    - (i) If $k$, $p$ are natural numbers with $k \le p$, then $\mathbf{P}^{(p)}$ is a refinement of $\mathbf{P}^{(k)}$, $L(\mathbf{P}^{(k)}, f) \le L(\mathbf{P}^{(p)}, f)$, $U(\mathbf{P}^{(p)}, f) \le U(\mathbf{P}^{(k)}, f)$, and the difference of the upper and lower sums of $\mathbf{P}^{(p)}$ is at most that of $\mathbf{P}^{(k)}$.
    - (ii) If $f$ is integrable, then for every positive $\varepsilon$ the set
      $$
      \begin{aligned}
      A_\varepsilon = \{&p \in \mathbb{N} : U(\mathbf{P}^{(p)}, f) \\
      &- L(\mathbf{P}^{(p)}, f) < \varepsilon\}
      \end{aligned}
      $$
      is nonempty, hence has a least element $k$, and $A_\varepsilon = \{p \in \mathbb{N} : k \le p\}$. This $k$ is determined by $R$, $f$ and $\varepsilon$ alone.
:::

## 직관

상자의 분할은 축마다 칼집을 넣는 것이고, 작은 상자의 크기는 축마다 다릅니다. 메시는 "가장 굵게 남은 조각의 굵기"입니다. 모든 축을 통틀어 가장 긴 작은 구간의 길이가 메시이므로, 메시가 작다는 것은 모든 축을 다 잘게 잘랐다는 뜻입니다. 다른 축에 긴 작은 구간이 남아 있으면 한 축만 잘게 잘라도 메시는 그 길이보다 작아지지 않습니다(아래 반례).

1차원에서 쓰던 이야기가 그대로 옵니다. 고정된 분할 $\mathbf{P}^\ast$ 하나가 이미 상합을 상적분 가까이 내려 두었다고 합시다. 메시가 작은 아무 분할 $\mathbf{P}$에 $\mathbf{P}^\ast$의 칼집을 더해도 상합은 조금밖에 내려가지 않습니다. 새 칼집이 잘라 놓는 작은 상자는 그 칼집이 지나가는 얇은 판 안에만 있고, 그 판의 부피는 "칼집의 개수 × 메시 × 나머지 변의 길이의 곱" 이하이기 때문입니다. (6)의 $\operatorname{vol}(R)/(b_k - a_k)$가 그 "나머지 변의 길이의 곱"입니다. 그래서 $\mathbf{P}$의 상합은 $\mathbf{P}^\ast$의 상합보다 아주 크지는 않고, 메시가 작으면 상적분에 가깝습니다((8)).

$n = 1$이면 (12)의 (i)과 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)에 의해 다르부 합, 하적분, 상적분, 메시가 모두 $[c, d]$ 위의 것과 같아지므로, (8)–(10)은 이상적분 강의의 [[darboux-sums-and-mesh|메시가 작으면 다르부 합이 적분에 가깝다]]의 (3)–(5)를 옮겨 읽은 것이 됩니다.

## 증명

:::idea
메시의 성질은 축마다의 메시의 성질([[mesh-of-a-partition|분할의 메시]])과 유한집합의 최댓값으로 나옵니다. (6)은 세분의 부모 첨수 함수로 상합의 차를 작은 상자마다 모은 뒤, 둘 이상으로 잘린 작은 상자만 차를 남긴다는 것과 잘린 작은 구간의 개수가 더한 점의 개수 이하라는 것으로 어림합니다. (8)은 상적분에 가까운 분할 $\mathbf{P}^\ast$ 하나를 잡고 (7)을 쓰는 1차원의 길과 같습니다.
:::

:::hint
(6)에서 작은 상자 $R_\alpha$의 어느 축도 잘리지 않았으면(축마다 $R_\alpha$의 변 안쪽에 새 점이 없으면) $\mathbf{P}'$의 작은 상자 가운데 $R_\alpha$ 안에 있는 것은 $R_\alpha$ 자신 하나뿐입니다. 잘린 것은 차가 $2B \operatorname{vol}(R_\alpha)$ 이하입니다.
:::

:::hint
$k$번째 축이 잘린 작은 상자 전체의 부피의 합은 [[partition-of-a-box|상자의 분할]]의 (1)의 (iii)으로 "잘린 작은 구간의 길이의 합 × 나머지 변의 길이의 곱"이 됩니다. $P_k$의 $i$번째 작은 구간이 잘렸다면 그 안의 새 점 가운데 하나를 $i$에 짝지어 단사를 만듭니다.
:::

:::proof
"상자 ($n$)", "상자 분할 ($n$)", "세분 ($n$)", "다르부 ($n$)", "세분 다르부 ($n$)", "적분 ($n$)", "합 ($n$)", "메시 ($n$)", "구간 분할 ($n$)", "곱 ($n$)", "최대 ($n$)"은 각각 [[closed-box-in-rn]], [[partition-of-a-box]], [[refinement-of-a-box-partition]], [[darboux-sums-on-a-box]], [[refinement-and-darboux-sums-on-a-box]], [[riemann-integral-on-a-box]], [[sum-over-a-finite-set]], [[mesh-of-a-partition]], [[partition-of-an-interval]], [[finite-product-of-reals]], [[maximum-of-finite-set]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호, (K…)는 [[real-number-arithmetic]]의 진술이다. 순서 (10)에 의해 정수 사이의 부등식은 실수의 부등식으로도 읽고, 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7), (L1), (L2)로 다룬다. 합 (2)의 (i)에 의해 유한 합 $\sum_{k=1}^{n}$은 $\{1, \dots, n\}$ 위의 합과 같으므로, 합 (4)의 선형성과 항별 비교를 그대로 쓴다.

**1의 증명.** $k$에서의 값이 $\operatorname{mesh} P_k$인 함수 $\{1, \dots, n\} \to \mathbb{R}$의 치역이 이 집합이므로, [[finite-set]]의 뜻으로 유한집합인 $\{1, \dots, n\}$에 [[image-of-finite-set]]의 (1)을 쓰면 유한집합이다. $1 \le n$이므로 $\operatorname{mesh} P_1$이 원소이고 공집합이 아니다. 최대 (1)에 의해 최댓값이 있고, 최댓값은 집합의 원소이므로([[upper-bound-and-supremum]]의 최댓값의 정의) $\operatorname{mesh} P_k = \operatorname{mesh} \mathbf{P}$인 $k$가 있다. 메시 (1)을 $[a_k, b_k]$의 분할 $P_k$에 쓰면 $0 < \Delta t_{k,i} \le \operatorname{mesh} P_k$이고, 최댓값은 상계이므로 $\operatorname{mesh} P_k \le \operatorname{mesh} \mathbf{P}$이다. 앞의 $k$에 메시 (1)을 쓰면 $\Delta t_{k,i} = \operatorname{mesh} P_k = \operatorname{mesh} \mathbf{P}$인 $i$가 있고, $0 < \Delta t_{k,i}$이므로 $0 < \operatorname{mesh} \mathbf{P}$이다.

**2의 증명.** $\operatorname{mesh} \mathbf{P} < \delta$이면 (1)과 순서 (1)의 (v)에 의해 모든 $\Delta t_{k,i} < \delta$이다. 거꾸로 모든 $\Delta t_{k,i} < \delta$이면 메시 (3)에 의해 모든 $k$에서 $\operatorname{mesh} P_k < \delta$이고, 최대 (5)에 의해 $\operatorname{mesh} \mathbf{P} < \delta$이다. "$\le$"의 경우도 메시 (3)과 최대 (5)의 "$\le$" 쪽으로 같다. 상자 분할 (2)에 의해 $R_\alpha$의 $k$번째 변의 길이는 $\Delta t_{k,\alpha(k)}$이다. $k$와 $1 \le i \le \ell_k$인 $i$가 주어지면, $k$에서의 값이 $i$이고 다른 자리의 값이 $1$인 함수 $\alpha$는 $\Lambda(\mathbf{P})$의 원소이고($1 \le \ell_j$) $\Delta t_{k,\alpha(k)} = \Delta t_{k,i}$이다. 따라서 $\Delta t_{k,i}$ 전체와 작은 상자의 변의 길이 전체는 같은 수들이고, 마지막 문장이 나온다.

**3의 증명.** 상자 분할 (2)에 의해 $R_\alpha$는 $k$번째 변의 길이가 $\Delta t_{k,\alpha(k)}$인 닫힌 상자이다. 상자 (4)의 첫 문장에 의해 $|x_k - y_k| \le \Delta t_{k,\alpha(k)}$이고, (1)과 순서 (1)의 (v)에 의해 $|x_k - y_k| \le \operatorname{mesh} \mathbf{P}$이다. $s = \operatorname{mesh} \mathbf{P}$는 (1)에 의해 모든 $k$에서 $\Delta t_{k,\alpha(k)} \le s$를 만족하므로, 상자 (4)의 둘째 문장을 $R_\alpha$에 쓰면 $\lVert x - y \rVert \le \sqrt{n}\,s$이다.

**4의 증명.** 세분의 정의에 의해 모든 $k$에서 $P_k \subseteq P'_k$이고, 이것은 [[refinement-of-a-partition]]의 뜻으로 $P'_k$가 $P_k$의 세분이라는 것이다. 메시 (4)의 (ii)와 (1)에 의해 $\operatorname{mesh} P'_k \le \operatorname{mesh} P_k \le \operatorname{mesh} \mathbf{P}$이다. 모든 $k$에서 이러하므로 최대 (5)에 의해 $\operatorname{mesh} \mathbf{P}' \le \operatorname{mesh} \mathbf{P}$이다.

**5의 증명.** (i): 상자 분할 (7)의 정의에 의해 $P_k$는 $[a_k, b_k]$의 $P_m$이고, 메시 (5)에 의해 그 메시는 [[uniform-partition]]의 $h_m = (b_k - a_k)/m$이다. (ii): 상자 분할 (7)의 마지막 문장에 의해, $N \le m$인 모든 $m$에서 $m$등분 균등 분할의 모든 작은 상자의 모든 변의 길이가 $\delta$보다 작은 자연수 $N$이 있다. (2)에 의해 그 메시는 $\delta$보다 작다. (iii): 세분 (2)에 의해 $k$에서의 값이 $P_k \cup Q_k$인 함수는 $R$의 분할이고 $\mathbf{P}$와 $\mathbf{Q}$의 공통 세분이다. $\mathbf{Q}$의 세분이므로 (4)와 (ii)에 의해 그 메시는 $\operatorname{mesh} \mathbf{Q} < \delta$ 이하이고, 순서 (1)의 (v)에 의해 $\delta$보다 작다.

**작은 사실 (가).** 실수 $B$가 모든 점에서 $|f(p)| \le B$를 만족하면 [[absolute-value]]의 (2)와 (7)에 의해 $0 \le B$이고 모든 점에서 $-B \le f(p) \le B$이다. 따라서 $D$가 $R$의 공집합이 아닌 부분집합이면 다르부 (1)의 (i), (ii)에 의해
$$
\begin{aligned}
-B &\le \inf f(D) \le \sup f(D) \\
&\le B
\end{aligned}
$$
이다. 작은 상자는 그 꼭짓점을 원소로 가지므로(상자 (1)) 공집합이 아니다.

**6의 증명.** 세분 (4)의 부모 첨수 함수를 $\pi$, $k$마다 세분 (3)의 $\sigma$를 $P_k \subseteq P'_k$에 쓴 것을 $\sigma_k$라 하고, $P'_k$의 점을 $t'_{k,0}, \dots, t'_{k,\ell'_k}$, $\mathbf{P}'$의 $\beta$번째 작은 상자를 $R'_\beta$, 그 위의 상한과 하한을 $M'_\beta$, $m'_\beta$라 하자. $\alpha \in \Lambda(\mathbf{P})$마다 $F_\alpha = \pi^{-1}(\{\alpha\})$로 둔다.

(ㄱ) 차를 작은 상자마다 모으기. 세분 (5)의 (iv)를 $g(\beta) = M'_\beta \operatorname{vol}(R'_\beta)$에 쓰면 $U(\mathbf{P}', f) = \sum_{\alpha} \sum_{\beta \in F_\alpha} M'_\beta \operatorname{vol}(R'_\beta)$이고, 세분 (5)의 (iii)과 합 (4)의 (i)에 의해 $M_\alpha \operatorname{vol}(R_\alpha) = \sum_{\beta \in F_\alpha} M_\alpha \operatorname{vol}(R'_\beta)$이다. 합 (4)의 (i)로 빼면
$$
\begin{aligned}
&U(\mathbf{P}, f) - U(\mathbf{P}', f) \\
&\quad = \sum_{\alpha \in \Lambda(\mathbf{P})} e(\alpha)
\end{aligned}
$$
이다. 여기서 $e(\alpha) = \sum_{\beta \in F_\alpha} (M_\alpha - M'_\beta)\operatorname{vol}(R'_\beta)$이다.

(ㄴ) 항마다의 범위. $\beta \in F_\alpha$이면 세분 다르부 (1)의 (i)에 의해 $M'_\beta \le M_\alpha$이고, (가)에 의해 $M_\alpha \le B$, $-B \le M'_\beta$이므로 $0 \le M_\alpha - M'_\beta \le 2B$이다(순서 (3)의 (i), (2)의 (iii)). 상자 분할 (2)에 의해 $0 < \operatorname{vol}(R'_\beta)$이므로 순서 (4)의 (iii)과 합 (4)의 (ii)에 의해, 세분 (5)의 (iii)을 쓰면
$$
\begin{aligned}
0 \le e(\alpha) &\le 2B \sum_{\beta \in F_\alpha} \operatorname{vol}(R'_\beta) \\
&= 2B \operatorname{vol}(R_\alpha)
\end{aligned}
$$
이다.

(ㄷ) 잘리지 않은 작은 상자. $k$마다
$$
\begin{aligned}
C_k = \{&i \in \{1, \dots, \ell_k\} : \\
&\sigma_k(i) - \sigma_k(i - 1) \ge 2\}
\end{aligned}
$$
로 두자. $\alpha$가 모든 $k$에서 $\alpha(k) \notin C_k$를 만족하면 $e(\alpha) = 0$임을 보인다. $i = \alpha(k)$라 하면 세분 (3)의 (i)에 의해 $\sigma_k(i - 1) < \sigma_k(i)$이므로 (Z1)과 (Z7)에 의해 $\sigma_k(i) - \sigma_k(i - 1) \ge 1$이다. $i \notin C_k$이므로 (Z5)에 의해 이 차는 $2$보다 작고, (Z1)에 의해 $1$ 이하이므로 (L2)에 의해 $1$이다. $\sigma_k(i - 1) < j$인 정수 $j$는 (Z1)에 의해 $\sigma_k(i - 1) + 1 = \sigma_k(i) \le j$를 만족하므로, (L2)에 의해 세분 (5)의 $J_k$는 $\{\sigma_k(\alpha(k))\}$이다. 세분 (5)의 (i)과 상자 분할 (1)의 (iii)에 의해 $F_\alpha = \Lambda(J_1, \dots, J_n)$은 원소를 $1 \cdots 1 = 1$개 갖는다(곱 (4)). 그 원소를 $\beta$라 하자. 세분 (5)의 (ii)에 의해 $R_\alpha$의 모든 점은 $\pi(\beta') = \alpha$인 어떤 $\beta'$의 $R'_{\beta'}$에 들고 그런 $\beta'$은 $\beta$뿐이므로 $R_\alpha \subseteq R'_\beta$이며, 같은 (ii)에 의해 $R'_\beta \subseteq R_\alpha$이다. 그래서 $R'_\beta = R_\alpha$이고 $M'_\beta = M_\alpha$이며, 합 (1)의 (iii)에 의해 $e(\alpha) = 0 \cdot \operatorname{vol}(R'_\beta) = 0$이다((K9)).

(ㄹ) 잘린 작은 구간의 개수. $|C_k| \le d_k$임을 보인다. $C_k$는 유한집합 $\{1, \dots, \ell_k\}$의 부분집합이므로 [[subset-of-finite-set]]의 (1)에 의해 유한집합이고, $P'_k - P_k$도 유한집합 $P'_k$(구간 분할의 정의)의 부분집합이다. $i \in C_k$이면 $j = \sigma_k(i - 1) + 1$은 $\sigma_k(i - 1) < j < \sigma_k(i)$를 만족하므로 구간 분할 (1)과 세분 (3)의 (i)에 의해 $t_{k,i-1} = t'_{k,\sigma_k(i-1)} < t'_{k,j} < t'_{k,\sigma_k(i)} = t_{k,i}$이다. $t'_{k,j}$는 $P'_k$의 원소이다. $P_k$의 원소이기도 하면 구간 분할 (1)에 의해 어떤 정수 $q$에서 $t'_{k,j} = t_{k,q}$이고, $t_{k,i-1} < t_{k,q} < t_{k,i}$에서 같은 (1)에 의해 $i - 1 < q < i$이다. 그런데 (Z1)에 의해 $i \le q$이므로 (L1)에 어긋난다. 그래서 $t'_{k,j} \in P'_k - P_k$이다. $i$에서의 값이 이 $t'_{k,\sigma_k(i-1)+1}$인 함수 $u_k : C_k \to P'_k - P_k$는 단사이다: $u_k(i) = u_k(i')$이면 구간 분할 (1)에 의해 $\sigma_k(i - 1) + 1 = \sigma_k(i' - 1) + 1$이고, 세분 (3)의 (i)의 마지막 문장(첨자가 커지면 $\sigma_k$의 값이 커진다)과 (Z5)에 의해 $i - 1 = i' - 1$이다. [[image-of-finite-set]]의 (2)에 의해 $|u_k(C_k)| = |C_k|$이고, $u_k(C_k) \subseteq P'_k - P_k$이므로 [[subset-of-finite-set]]의 (1)에 의해 $|C_k| \le d_k$이다.

(ㅁ) 잘린 작은 상자의 부피. $k$마다 $h_k : \Lambda(\mathbf{P}) \to \mathbb{R}$를 $\alpha(k) \in C_k$이면 $h_k(\alpha) = \operatorname{vol}(R_\alpha)$, 아니면 $0$으로 정한다. $\Lambda_k$를 $k$번째 자리에서 $C_k$, 다른 자리 $j$에서 $\{1, \dots, \ell_j\}$를 쓴 첨수 열의 집합이라 하면 $\Lambda_k \subseteq \Lambda(\mathbf{P})$이고, $\Lambda(\mathbf{P}) - \Lambda_k$에서 $h_k = 0$이므로 합 (5)의 (iii)에 의해 $\sum_{\alpha \in \Lambda(\mathbf{P})} h_k(\alpha) = \sum_{\alpha \in \Lambda_k} \operatorname{vol}(R_\alpha)$이다. 상자 분할 (2)의 부피의 식과 (1)의 (iii)을 $c_{j,i} = \Delta t_{j,i}$에 쓰면 이 합은 $j$번째 항이 $\sum_{i \in A_j} \Delta t_{j,i}$인 길이 $n$인 열의 곱이다($A_k = C_k$, 다른 $j$에서 $A_j = \{1, \dots, \ell_j\}$). $j \ne k$이면 합 (2)의 (i)과 구간 분할 (7)에 의해 그 항은 $b_j - a_j$이다. $k$번째 항 $s_k = \sum_{i \in C_k} \Delta t_{k,i}$는 (1), 합 (4)의 (ii)와 (iv), (ㄹ)에 의해
$$
\begin{aligned}
0 \le s_k &\le |C_k| \operatorname{mesh} \mathbf{P} \\
&\le d_k \operatorname{mesh} \mathbf{P}
\end{aligned}
$$
를 만족한다($0 < \operatorname{mesh} \mathbf{P}$, 순서 (4)의 (iii)). $b_j - a_j$에서 $k$번째 항을 지운 길이 $n - 1$인 열의 곱을 $V_k$라 하면 곱 (6)에 의해 $\sum_{\alpha} h_k(\alpha) = V_k s_k$이고 $\operatorname{vol}(R) = V_k (b_k - a_k)$이다. 상자 (2)의 (i)에 의해 $0 < V_k$이고, $0 < b_k - a_k$이므로 $V_k = \operatorname{vol}(R)/(b_k - a_k)$이다. 따라서
$$
\begin{aligned}
\sum_{\alpha \in \Lambda(\mathbf{P})} h_k(\alpha) &\le \operatorname{vol}(R) \operatorname{mesh} \mathbf{P} \\
&\qquad \cdot \frac{d_k}{b_k - a_k}
\end{aligned}
$$
이다(순서 (4)의 (iii), (K1), (K2)).

(ㅂ) 모으기. 모든 $\alpha$에서 $e(\alpha) \le 2B \sum_{k=1}^{n} h_k(\alpha)$이다. 모든 $k$에서 $\alpha(k) \notin C_k$이면 (ㄷ)에 의해 왼쪽은 $0$이고 오른쪽은 $0$ 이상인 수 $2B$와 $0$ 이상인 항의 합의 곱이다(합 (4)의 (ii), 순서 (4)의 (iv)). 어떤 $k_0$에서 $\alpha(k_0) \in C_{k_0}$이면 합 (5)의 (iii)을 $E = \{k_0\}$에 쓰고 합 (1)의 (iii)을 쓰면 $\operatorname{vol}(R_\alpha) = h_{k_0}(\alpha) \le \sum_{k=1}^{n} h_k(\alpha)$이고, (ㄴ)에 의해 $e(\alpha) \le 2B \operatorname{vol}(R_\alpha)$이다. 합 (4)의 (ii)와 (i), 합 (7)(곱집합 $\Lambda(\mathbf{P}) \times \{1, \dots, n\}$ 위의 합의 순서 바꾸기)과 (ㅁ)에 의해
$$
\begin{aligned}
&U(\mathbf{P}, f) - U(\mathbf{P}', f) \\
&\quad \le 2B \sum_{k=1}^{n} \sum_{\alpha} h_k(\alpha) \\
&\quad \le 2B \operatorname{vol}(R) \operatorname{mesh} \mathbf{P} \\
&\qquad \cdot \sum_{k=1}^{n} \frac{d_k}{b_k - a_k}
\end{aligned}
$$
이고, (ㄴ)과 합 (4)의 (ii)에 의해 왼쪽은 $0$ 이상이다.

하합: 같은 방식으로 $L(\mathbf{P}', f) - L(\mathbf{P}, f) = \sum_{\alpha} \sum_{\beta \in F_\alpha} (m'_\beta - m_\alpha)\operatorname{vol}(R'_\beta)$이고, 세분 다르부 (1)의 (i)과 (가)에 의해 $0 \le m'_\beta - m_\alpha \le 2B$이다. (ㄷ)에서 $R'_\beta = R_\alpha$이면 $m'_\beta = m_\alpha$이므로 (ㄷ)–(ㅂ)이 글자 그대로 되풀이된다.

**7의 증명.** 구간 분할 (1)에 의해 $p_k \ge 1$이다. $0 \le B$((가)), $0 < \operatorname{vol}(R)$(상자 (2)의 (ii)), $0 \le p_k - 1$, $0 < (b_k - a_k)^{-1}$(순서 (6)의 (i))이므로 합 (4)의 (ii)와 순서 (4)의 (iv)에 의해 $0 \le K$이다. $\mathbf{P}$를 $R$의 분할이라 하고, 세분 (2)의 공통 세분 $\mathbf{P}'$($k$에서의 값이 $P_k \cup P^\ast_k$)을 잡자. 집합의 계산으로 $P'_k - P_k = P^\ast_k - P_k$이고, $a_k, b_k \in P_k$이므로 $P^\ast_k - P_k \subseteq P^\ast_k - \{a_k, b_k\}$이다. $P^\ast_k$는 원소를 $p_k + 1$개 갖고 $a_k \in P^\ast_k$이므로 [[adding-or-removing-an-element]]의 (b)에 의해 $P^\ast_k - \{a_k\}$는 원소를 $p_k$개 갖고, $b_k \ne a_k$이고 $b_k \in P^\ast_k - \{a_k\}$이므로 다시 (b)에 의해 $P^\ast_k - \{a_k, b_k\}$는 원소를 $p_k - 1$개 갖는다. [[subset-of-finite-set]]의 (1)에 의해 $P'_k - P_k$가 원소를 $d_k$개 가지면 $d_k \le p_k - 1$이다. (6)과 합 (4)의 (ii)(항마다 $0 < (b_k - a_k)^{-1}$을 곱한 비교), 순서 (4)의 (iii)($0 \le 2B \operatorname{vol}(R) \operatorname{mesh} \mathbf{P}$)에 의해 $U(\mathbf{P}, f) - U(\mathbf{P}', f) \le K \operatorname{mesh} \mathbf{P}$이다. $\mathbf{P}'$은 $\mathbf{P}^\ast$의 세분이므로 세분 다르부 (1)의 (ii)에 의해 $U(\mathbf{P}', f) \le U(\mathbf{P}^\ast, f)$이다. 더하면(순서 (2)의 (iii)) $U(\mathbf{P}, f) \le U(\mathbf{P}^\ast, f) + K \operatorname{mesh} \mathbf{P}$이다. 하합도 (6)에서 $L(\mathbf{P}', f) - L(\mathbf{P}, f) \le K \operatorname{mesh} \mathbf{P}$, 세분 다르부 (1)의 (ii)에서 $L(\mathbf{P}^\ast, f) \le L(\mathbf{P}', f)$를 얻어 같다.

**8의 증명.** $\varepsilon > 0$이라 하자. 다르부 (1)의 (iv)에 의해 모든 점에서 $|f(p)| \le B$인 실수 $B$가 있다. 순서 (8)에 의해 $\varepsilon/2 > 0$이고, 적분 (4)를 $\varepsilon/2$에 쓰고 그 공통 세분 하나(세분 (2))를 $\mathbf{P}^\ast$라 하면
$$
\begin{aligned}
\underline{\int_R} f - \frac{\varepsilon}{2} &< L(\mathbf{P}^\ast, f), \\
U(\mathbf{P}^\ast, f) &< \overline{\int_R} f + \frac{\varepsilon}{2}
\end{aligned}
$$
이다. 이 $\mathbf{P}^\ast$와 $B$에 대한 (7)의 $K$를 잡고 $\delta = \varepsilon/(2(K + 1))$로 두면, $K + 1 > 0$이므로 $\delta > 0$이고 $(K + 1)\delta = \varepsilon/2$이다. $\operatorname{mesh} \mathbf{P} < \delta$이면 $0 \le K$이므로 $K \operatorname{mesh} \mathbf{P} \le K\delta < K\delta + \delta = \varepsilon/2$이고, (7)에 의해
$$
\begin{aligned}
U(\mathbf{P}, f) &\le U(\mathbf{P}^\ast, f) + K \operatorname{mesh} \mathbf{P} \\
&< \overline{\int_R} f + \frac{\varepsilon}{2} + \frac{\varepsilon}{2}
\end{aligned}
$$
이다(순서 (2)의 (iv)). 같은 방법으로 $L(\mathbf{P}, f) \ge L(\mathbf{P}^\ast, f) - K \operatorname{mesh} \mathbf{P} > \underline{\int_R} f - \varepsilon/2 - \varepsilon/2$이다. 나머지 부등식 $\overline{\int_R} f \le U(\mathbf{P}, f)$와 $L(\mathbf{P}, f) \le \underline{\int_R} f$는 적분 (2)이다.

**9의 증명.** $f$가 적분가능하면 하적분과 상적분이 모두 $\int_R f$이다. $\varepsilon > 0$에 대하여 (8)을 $\varepsilon/2$에 써서 $\delta$를 얻는다. $\operatorname{mesh} \mathbf{P} < \delta$이면 $0 \le U(\mathbf{P}, f) - \int_R f < \varepsilon/2 < \varepsilon$이고 $0 \le \int_R f - L(\mathbf{P}, f) < \varepsilon/2 < \varepsilon$이다(순서 (3)의 (i), (2)의 (ii), (8)). 두 부등식을 더하면 $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$이다.

**10의 증명.** (i)에서 (ii): (9)의 $\delta$에서 [[absolute-value]]의 (7)에 의해 두 절댓값이 $\varepsilon$보다 작다.

(ii)에서 (i): $\varepsilon > 0$이라 하고 (ii)의 $\delta$를 잡자. (5)의 (iii)에 의해 $\operatorname{mesh} \mathbf{P} < \delta$인 분할 $\mathbf{P}$가 있고, [[absolute-value]]의 (7)에 의해 $I - \varepsilon < L(\mathbf{P}, f)$, $U(\mathbf{P}, f) < I + \varepsilon$이다. 적분 (2)에 의해
$$
\begin{aligned}
I - \varepsilon &< \underline{\int_R} f \le \overline{\int_R} f \\
&< I + \varepsilon
\end{aligned}
$$
이다. 모든 양수 $\varepsilon$에서 $I - \underline{\int_R} f \le \varepsilon$이므로 순서 (9)에 의해 $I \le \underline{\int_R} f$이고, 같은 방식으로 $\overline{\int_R} f \le I$이다. 순서 (1)의 (v)와 (ii)에 의해 하적분, 상적분, $I$가 모두 같다. $f$는 유계이므로 적분가능하고 $\int_R f = I$이다.

**11의 증명.** $\varepsilon > 0$에 대하여 (8)의 $\delta$(적분가능하면 (9)의 $\delta$)를 잡고 (5)의 (ii)를 이 $\delta$에 쓰면, $N \le m$인 모든 $m$에서 $m$등분 균등 분할의 메시가 $\delta$보다 작으므로 (8)(과 (9))의 부등식이 성립한다.

**12의 증명.** (i): $\mathbf{P}_P$는 $1$에서의 값이 $P$인 함수이므로 $\{\operatorname{mesh} (\mathbf{P}_P)_k : 1 \le k \le 1\} = \{\operatorname{mesh} P\}$이고, 최대 (2)에 의해 그 최댓값은 $\operatorname{mesh} P$이다. (ii): $\mathbf{P}_{(P, Q)}$는 $1$, $2$에서의 값이 $P$, $Q$인 함수이므로 메시를 정하는 집합은 $\{\operatorname{mesh} P\} \cup \{\operatorname{mesh} Q\}$이고, 최대 (4)와 (2)에 의해 그 최댓값은 $\max\{\operatorname{mesh} P, \operatorname{mesh} Q\}$이다.

**13의 증명.** $\xi(\alpha) \in R_\alpha$이므로 다르부 (4)의 첫 문장에 의해 $m_\alpha \le f(\xi(\alpha)) \le M_\alpha$이다. 상자 분할 (2)에 의해 $0 < \operatorname{vol}(R_\alpha)$이므로 순서 (4)의 (iii)으로 부피를 곱하고, 합 (4)의 (ii)로 더하면 첫 사슬이 나온다. $f$가 적분가능하면 적분 (2)에 의해 $\int_R f$도 $L(\mathbf{P}, f)$와 $U(\mathbf{P}, f)$ 사이에 있다. 가운데 합을 $\sigma$라 하면 순서 (3)의 (iii)과 (2)의 (iii)에 의해 $\sigma - \int_R f$와 $\int_R f - \sigma$가 모두 $U(\mathbf{P}, f) - L(\mathbf{P}, f)$ 이하이고, [[absolute-value]]의 (7)과 (3)에 의해 $|\sigma - \int_R f|$도 그 이하이다. 예의 점이 $R_\alpha$에 든다는 것은 상자 분할의 작은 상자의 정의와 상자 (1)($R_\alpha$를 정하는 점은 $R_\alpha$에 든다)이다.

**14의 증명.** $2^p$이 자연수라는 것은 [[power-of-a-real-number]]의 (7)이다. $p \le 2^p$은 $p$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다: $1 \le 2 = 2^1$이고, $p \le 2^p$이면 $1 \le 2^p$((Z1))이므로 $p + 1 \le 2^p + 2^p = 2^{p+1}$이다(같은 항목의 (1), (K3)).

(i): $q = 2^{p-k}$로 두면 $p - k \ge 0$이고 같은 항목의 (2)(지수법칙)에 의해 $q \cdot 2^k = 2^p$이며 $q$는 자연수이다($p = k$이면 $q = 2^0 = 1$). 세분 (6)에 의해 $\mathbf{P}^{(p)}$는 $\mathbf{P}^{(k)}$의 세분이고, 세분 다르부 (1)의 (ii)와 (3)이 나머지 부등식이다.

(ii): $\varepsilon > 0$에 대하여 (11)의 $N$을 잡으면, (9)의 셋째 부등식에 의해 $N \le m$인 모든 $m$에서 $m$등분 균등 분할의 상합과 하합의 차가 $\varepsilon$보다 작다. $N \le 2^N$이므로 $N \in A_\varepsilon$이고 $A_\varepsilon$은 공집합이 아니다. [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 원소 $k$가 있다. $k \le p$이면 (i)과 순서 (1)의 (v)에 의해 $p \in A_\varepsilon$이고, $p \in A_\varepsilon$이면 $k$가 가장 작으므로 $k \le p$이다. $k$는 $A_\varepsilon$만으로 정해지고, $A_\varepsilon$은 $R$, $f$, $\varepsilon$만으로 정해진다. $\blacksquare$
:::

## 예시와 반례

:::example[두 축의 메시가 다른 분할]
$\mathbb{R}^2$에서 $(0, 0)$과 $(3, 1)$이 정하는 닫힌 상자 $R$와 분할 $\mathbf{P} = (\{0, 1, 3\}, \{0, \tfrac{1}{2}, 1\})$을 봅시다. 첫째 축의 작은 구간의 길이는 $1$, $2$이고 둘째 축의 것은 $\tfrac{1}{2}$, $\tfrac{1}{2}$이므로 $\operatorname{mesh} P_1 = 2$, $\operatorname{mesh} P_2 = \tfrac{1}{2}$, $\operatorname{mesh} \mathbf{P} = 2$입니다. (3)에 의해 같은 작은 상자의 두 점의 거리는 $2\sqrt{2}$ 이하입니다. 실제로 첫째 변의 길이가 $2$인 작은 상자의 두 꼭짓점 $(1, 0)$, $(3, \tfrac{1}{2})$의 거리는 $\sqrt{4 + \tfrac{1}{4}} = \tfrac{\sqrt{17}}{2}$이고, $17 < 32$이므로 $2\sqrt{2} = \tfrac{\sqrt{32}}{2}$보다 작습니다.

$P_1$에 점 $2$를 더한 세분 $\mathbf{P}' = (\{0, 1, 2, 3\}, \{0, \tfrac{1}{2}, 1\})$의 메시는 $1$입니다((4)). $f(x) = x_1$이면 $R$에서 $|f(x)| \le 3$입니다. 첫째 좌표가 $s$와 $t$ 사이인 작은 상자에서 $f$의 값은 모두 $t$ 이하이고 점 $(t, 0)$에서 $t$이므로, [[upper-bound-and-supremum]]의 (2)에 의해 상한은 $t$입니다. 그래서
$$
\begin{aligned}
U(\mathbf{P}, f) &= 1 \cdot \tfrac{1}{2} \cdot 2 + 3 \cdot 1 \cdot 2 \\
&= 7, \\
U(\mathbf{P}', f) &= (1 + 2 + 3) \cdot \tfrac{1}{2} \cdot 2 \\
&= 6
\end{aligned}
$$
이고 차는 $1$입니다. (6)의 상계는 $B = 3$, $d_1 = 1$, $d_2 = 0$으로 $2 \cdot 3 \cdot 3 \cdot 2 \cdot \tfrac{1}{3} = 12$이고, 차 $1$은 그 이하입니다.
:::

:::example[세로 선분 위에서만 1 인 함수]
$(0, 0)$과 $(2, 1)$이 정하는 닫힌 상자 $R$ 위에서 $x_1 = 1$이면 $f(x) = 1$, 아니면 $f(x) = 0$으로 둡니다. 어떤 분할 $\mathbf{P}$의 작은 상자 $R_\alpha$도 첫째 좌표가 $t_{1,\alpha(1)-1} < t_{1,\alpha(1)}$인 두 꼭짓점을 가지므로 값이 $0$인 점을 품고, $f \ge 0$이므로 $m_\alpha = 0$이며 $L(\mathbf{P}, f) = 0$입니다.

$M_\alpha$는 $R_\alpha$가 $x_1 = 1$인 점을 품을 때 $1$, 아니면 $0$입니다. 그런 $\alpha(1)$은 $1 \in [t_{1,i-1}, t_{1,i}]$인 $i$이고, [[partition-of-an-interval|구간의 분할]]의 (3)의 (ii)에 의해 이런 $i$가 둘이면 이웃한 두 수이므로 많아야 둘입니다. 그 집합을 $A$라 하면 [[partition-of-a-box|상자의 분할]]의 (1)의 (iii)과 둘째 축의 길이의 합 $1$에 의해
$$
\begin{aligned}
U(\mathbf{P}, f) &= \sum_{i \in A} \Delta t_{1,i} \cdot 1 \\
&\le 2 \operatorname{mesh} \mathbf{P}
\end{aligned}
$$
입니다. 양수 $\varepsilon$이 주어지면 $\delta = \varepsilon/2$로 둘 때 $\operatorname{mesh} \mathbf{P} < \delta$인 모든 분할에서 $|U(\mathbf{P}, f) - 0| < \varepsilon$이고 $|L(\mathbf{P}, f) - 0| = 0$입니다. (10)에 의해 $f$는 적분가능하고 $\int_R f = 0$입니다.
:::

:::counterexample[첫째 축만 잘게 자른 분할]
$(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자 $R$ 위의 $f(x) = x_2$와, 자연수 $m$마다 분할 $\mathbf{P}_m = ([0, 1]\text{의 } P_m, \{0, 1\})$을 봅시다. 첫째 축의 메시는 $\tfrac{1}{m}$이지만 둘째 축의 메시가 $1$이므로 $\operatorname{mesh} \mathbf{P}_m = 1$입니다. 모든 작은 상자에서 둘째 좌표가 $0$부터 $1$까지 다 나오므로 $m_\alpha = 0$, $M_\alpha = 1$이고, 부피의 합이 $1$이므로 $L(\mathbf{P}_m, f) = 0$, $U(\mathbf{P}_m, f) = 1$입니다.

한편 $m$등분 균등 분할 $\mathbf{Q}_m$에서는 $(i, j)$번째 작은 상자 위의 하한과 상한이 $\tfrac{j - 1}{m}$, $\tfrac{j}{m}$이고 부피가 $\tfrac{1}{m^2}$이므로, [[sum-of-integers-and-squares]]의 (1)에 의해 $U(\mathbf{Q}_m, f) = \tfrac{1}{2} + \tfrac{1}{2m}$, $L(\mathbf{Q}_m, f) = \tfrac{1}{2} - \tfrac{1}{2m}$입니다. 모든 $m$에서 $L(\mathbf{Q}_m, f) \le \tfrac{1}{2} \le U(\mathbf{Q}_m, f)$이고 차 $\tfrac{1}{m}$은 얼마든지 작아지므로, [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (10)에 의해 $\int_R f = \tfrac{1}{2}$입니다. 그래서 $\mathbf{P}_m$의 상합은 $m$을 아무리 크게 해도 적분보다 $\tfrac{1}{2}$ 큽니다. (8)의 "메시가 작으면"을 "한 축의 분할의 메시가 작으면"으로 바꾸면 이 함수에서 성립하지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{R}^3$에서 $(0, 0, 0)$과 $(1, 2, 4)$가 정하는 닫힌 상자의 $m$등분 균등 분할의 메시가 $\tfrac{1}{2}$보다 작은 자연수 $m$은 무엇인가?]
$9$ 이상인 자연수입니다. (5)의 (i)에 의해 축마다의 메시는 $\tfrac{1}{m}$, $\tfrac{2}{m}$, $\tfrac{4}{m}$이고 가장 큰 것은 $\tfrac{4}{m}$입니다. $\tfrac{4}{m} < \tfrac{1}{2}$인 것은 정확히 $8 < m$일 때입니다.
:::

:::check[세분 $\mathbf{P}'$의 메시가 $\mathbf{P}$의 메시와 같을 수 있는가?]
그렇습니다. $(0, 0)$과 $(2, 1)$이 정하는 상자에서 $\mathbf{P} = (\{0, 2\}, \{0, 1\})$의 메시는 $2$이고, 짧은 둘째 축에만 점을 더한 세분 $\mathbf{P}' = (\{0, 2\}, \{0, \tfrac{1}{2}, 1\})$의 메시도 $2$입니다. (4)는 "작거나 같다"만 말합니다.
:::
