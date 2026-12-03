---
title: 상자들로 안팎에서 어림하기
title_en: Inner and Outer Approximation by Boxes
aliases: [안쪽 상자와 바깥쪽 상자, 작은 상자들의 합집합의 부피, 콤팩트 집합의 두께 있는 이웃, inner and outer approximation of Jordan measurable sets]
kind: theorem
field: real-analysis
msc: ["26B15", "28A75"]
level: undergrad
summary: "분할의 작은 상자 몇 개의 합집합은 조르당 가측이고 부피는 그 작은 상자들의 부피의 합이다. 조르당 가측 집합 S 를 품는 상자의 분할에서 S 안에 드는 작은 상자들과 S 와 만나는 작은 상자들의 합집합은 S 를 안팎에서 끼우고, 그 부피는 지시함수의 하합과 상합이며, 메시가 작거나 균등 분할이 촘촘하면 둘 다 vol(S) 에 얼마든지 가깝다. 열린집합 U 안의 공집합이 아닌 콤팩트 집합 K 에는 거리가 ρ 이하인 점 전체가 U 안에 드는 양수 ρ 가 있다."
requires: [set, subset, function, injective-surjective-bijective, finite-set, subset-of-finite-set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, real-function-space, euclidean-metric-on-rn, metric-space-examples, open-ball, open-set-in-metric-space, distance-to-a-set, compact-metric-closed-and-bounded, heine-borel-in-rn, closed-box-in-rn, partition-of-a-box, subboxes-and-covering-boxes, darboux-sums-on-a-box, riemann-integral-on-a-box, darboux-sums-and-mesh-on-a-box, sum-over-a-finite-set, finite-sum-of-reals, set-of-content-zero, indicator-function, jordan-measurable-set, jordan-measurable-set-operations]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.1 소절 Rectangles and partitions (p.92); 10.5.1 소절 Volume and Jordan measurable sets, Proposition 10.5.3 과 그 증명 (p.124); 10.5.4 소절, Exercise 10.5.6 (p.127); 10.7.1 소절, Exercise 10.7.2 (p.137)"
    checked: original
    note: "Lebl 의 Proposition 10.5.3 은 조르당 가측 집합의 부피가 외측도와 같다고 진술한다. 그 증명은 χ_S 가 항등적으로 1 인 작은 직사각형(S 에 포함되는 것)들의 부피의 합이 L(P, χ_S) 이고, χ_S 가 항등적으로 0 이 아닌 작은 직사각형들의 부피의 합이 U(P, χ_S) 이고 그것들을 조금 넓힌 열린 직사각형 O_j 들이 S 를 덮는다는 것을 쓴다. 이 항목의 (2)는 그 두 묶음의 합집합이 S 를 안팎에서 끼우고 부피가 하합·상합이라는 것을 따로 진술한 것이다. 외측도는 이 강의에서 다루지 않는다. 출처의 증명은 작은 직사각형의 내부들이 서로소라는 것과 Exercise 10.3.16(서로소인 열린 직사각형들의 외측도)을 쓰고, 이 항목의 (1)은 그 대신 두 작은 상자의 교집합이 부피 0 이라는 것과 조르당 가측 집합의 부피의 가법성을 쓴다. Exercise 10.5.6 은 열린집합 U 안의 콤팩트 집합 K 에 대하여 K 를 내부에 품고 U 에 포함되는 콤팩트 조르당 가측 집합을 찾으라고 하고, Exercise 10.7.2 는 U 안의 콤팩트 조르당 가측 집합 S 를 U 에 포함되고 내부가 서로소인 유한 개의 닫힌 직사각형으로 덮으라고 한다. 이 항목의 (4)는 거리가 ρ 이하인 점 전체 K_ρ 가 U 안에 드는 ρ 가 있고, K 를 품는 상자의 분할의 메시가 작으면 K 와 만나는 작은 상자가 모두 K_ρ 안에 든다고 진술한다. 그 작은 상자들은 K 를 덮고 U 에 포함되는 닫힌 상자들로, Exercise 10.7.2 가 찾으라는 것과 같은 꼴이다. 10.1.1 소절(p.92)은 분할의 작은 직사각형들이 R 을 덮고 그 부피의 합이 V(R) 이라고 적고(증명은 독자에게 맡긴다), 확인 질문 '(1)에서 $A = \\Lambda(\\mathbf{P})$로 두면 무엇을 얻는가?'의 답이 그 등식이다."
  - ref: trench-real-analysis
    loc: "5.1 Structure of R^n, 5.1절 연습문제 24, 26, trench_real_analysis.tex:21386–21450; 7.3 Change of Variables in Multiple Integrals, 'Jordan Measurable Sets', Theorem 7.3.1 과 그 증명, trench_real_analysis.tex:34417–34500; Lemma 7.3.3 과 그 증명, trench_real_analysis.tex:34509–34558; Lemma 7.3.12 와 그 증명, trench_real_analysis.tex:35305–35337"
    checked: original
    note: "Trench 의 5.1절 연습문제 26 은 콤팩트 집합 S 가 열린집합 U 에 포함되면 S_r = {X : dist(X, S) ≤ r} 이 U 에 포함되는 양수 r 이 있고 S_r 이 콤팩트임을 보이라고 하며(연습문제 24 의 dist 를 쓴다), 이 항목의 (4)의 (i)이 그것이다. 이 항목은 거리를 이 사이트의 점과 집합 사이의 거리로 쓰고, ρ 를 K 위의 dist(·, ℝⁿ − U) 의 최솟값의 절반으로 잡는다. 예시 '정사각형 둘레의 띠'는 그 연습문제의 r 을 정사각형 하나와 반평면 하나에서 구하는 같은 발상이다. Theorem 7.3.1 의 증명은 식 (7.3.2)–(7.3.4)에서 R_j ⊂ S 인 첨수의 집합 𝒰_1 과 S, S^c 와 모두 만나는 첨수의 집합 𝒰_2 를 두고, ψ_S 의 상합이 S 와 만나는 작은 직사각형들의 부피의 합, 하합이 S 에 포함되는 것들의 부피의 합, 그 차가 𝒰_2 위의 합이라고 적는다. 이 항목의 (2)의 (ii), (iii)이 그것이고, Λ⁺ − Λ⁻ 이 𝒰_2 에 해당한다. Lemma 7.3.12 는 조르당 가측 집합 S 에 대하여 S 에 포함되고 내부가 서로소인 정육면체들 C_1, …, C_r 이 있어 V(S) ≤ Σ V(C_j) + ε 이라고 진술하고, 증명에서 메시가 작은 분할의 리만 합으로 하합을 누른다. 이 항목의 (3)이 그 부등식을 하합과 메시로 바로 얻은 것이고, 정육면체 대신 분할의 작은 상자를 쓴다. 그 증명의 등식 's(P) = Σ_{j=1}^r V(C_k)'(tex:35335)는 합의 첨자가 j 이므로 V(C_j) 여야 맞다. Lemma 7.3.3 은 부피가 0 인 K 를 변이 ρ 보다 짧고 K 와 만나는 정육면체들로 부피의 합이 ε 보다 작게 덮는다고 진술하고, 증명에서 정육면체마다 X_j 를 K 에서 잡은 리만 합을 쓴다. 이 항목은 점을 고르지 않고 지시함수의 상합(바깥쪽 상자의 부피)을 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Lebl Prop 10.5.8 의 f < g 원문 대조, 원판 부피 2 ≤ vol ≤ 4 경계 확인). 독립 검토 없음."
added: 2026-12-03
---

:::statement
집합, 부분집합, 함수, 유한집합은 [[set]], [[subset]], [[function|함수]], [[finite-set|유한집합]]의 것이다. $n$은 자연수이고, $\mathbb{R}^n$, $x_k$, 닫힌 상자, 비퇴화, 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이다. 상자의 분할 $\mathbf{P}$, 첨수 열의 집합 $\Lambda(\mathbf{P})$, 작은 상자 $R_\alpha$, $m$등분 균등 분할은 [[partition-of-a-box|상자의 분할]]의 것이고, 닫힌 상자의 유한족 $(R_\alpha)_{\alpha \in A}$의 합집합 $\bigcup_{\alpha \in A} R_\alpha$는 [[subboxes-and-covering-boxes|작은 상자와 덮는 상자]]의 것이며, 유한집합 위의 합은 [[sum-over-a-finite-set]]의 것이다. 다르부 합 $L(\mathbf{P}, h)$, $U(\mathbf{P}, h)$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이고, 메시 $\operatorname{mesh} \mathbf{P}$는 [[darboux-sums-and-mesh-on-a-box|상자의 분할의 메시]]의 것이다. 조르당 가측, 부피 $\operatorname{vol}(S)$, 지시함수 $\chi_S : \mathbb{R}^n \to \mathbb{R}$는 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $d(x, y) = \lVert x - y \rVert$를 주고, 열린집합은 [[open-set-in-metric-space]]의 것이며, 점과 집합 사이의 거리 $\operatorname{dist}(y, K)$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이고, 콤팩트 부분집합은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 것이다. (1)–(3)에서 $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이다.

**안쪽 첨수와 바깥쪽 첨수.** $\mathbf{P}$가 $R$의 분할이고 $S \subseteq \mathbb{R}^n$일 때
$$
\begin{aligned}
&\Lambda^-(\mathbf{P}, S) \\
&\quad = \{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \subseteq S\}, \\
&\Lambda^+(\mathbf{P}, S) \\
&\quad = \{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \cap S \ne \emptyset\}
\end{aligned}
$$
로 쓴다. 곧 $\Lambda^-(\mathbf{P}, S)$는 $S$ 안에 통째로 드는 작은 상자의 첨수 전체이고, $\Lambda^+(\mathbf{P}, S)$는 $S$와 만나는 작은 상자의 첨수 전체이다.

1. (작은 상자들의 합집합) $\mathbf{P}$가 $R$의 분할이고 $A \subseteq \Lambda(\mathbf{P})$이면 $\bigcup_{\alpha \in A} R_\alpha$는 조르당 가측이고
   $$
   \begin{aligned}
   &\operatorname{vol}\Bigl(\bigcup_{\alpha \in A} R_\alpha\Bigr) \\
   &\quad = \sum_{\alpha \in A} \operatorname{vol}(R_\alpha)
   \end{aligned}
   $$
   이다. $A = \emptyset$이면 양쪽이 $0$이다.
2. (안팎에서 끼우기) $S \subseteq R$가 조르당 가측이고 $\mathbf{P}$가 $R$의 분할이라 하자. $\Lambda^- = \Lambda^-(\mathbf{P}, S)$, $\Lambda^+ = \Lambda^+(\mathbf{P}, S)$로 줄여 쓴다.
   - (i) $\Lambda^- \subseteq \Lambda^+$이고
     $$
     \begin{aligned}
     &\bigcup_{\alpha \in \Lambda^-} R_\alpha \subseteq S, \\
     &S \subseteq \bigcup_{\alpha \in \Lambda^+} R_\alpha
     \end{aligned}
     $$
     이다.
   - (ii) 두 합집합은 조르당 가측이고, 그 부피는 각각 $\sum_{\alpha \in \Lambda^-} \operatorname{vol}(R_\alpha) = L(\mathbf{P}, \chi_S|_R)$와 $\sum_{\alpha \in \Lambda^+} \operatorname{vol}(R_\alpha) = U(\mathbf{P}, \chi_S|_R)$이며
     $$
     \begin{aligned}
     &\sum_{\alpha \in \Lambda^-} \operatorname{vol}(R_\alpha) \\
     &\quad \le \operatorname{vol}(S) \\
     &\quad \le \sum_{\alpha \in \Lambda^+} \operatorname{vol}(R_\alpha)
     \end{aligned}
     $$
     이다.
   - (iii) $\sum_{\alpha \in \Lambda^+} \operatorname{vol}(R_\alpha) - \sum_{\alpha \in \Lambda^-} \operatorname{vol}(R_\alpha) = \sum_{\alpha \in \Lambda^+ - \Lambda^-} \operatorname{vol}(R_\alpha)$이다.
3. (촘촘한 분할에서의 어림) $S \subseteq R$가 조르당 가측이고 $\varepsilon$이 양수라 하자. $R$의 분할 $\mathbf{P}$에 대한 다음 부등식들을 ($\ast$)라 부르자.
   $$
   \begin{aligned}
   &\sum_{\alpha \in \Lambda^+(\mathbf{P}, S) - \Lambda^-(\mathbf{P}, S)} \operatorname{vol}(R_\alpha) < \varepsilon, \\
   &\operatorname{vol}(S) - \varepsilon < \sum_{\alpha \in \Lambda^-(\mathbf{P}, S)} \operatorname{vol}(R_\alpha), \\
   &\sum_{\alpha \in \Lambda^+(\mathbf{P}, S)} \operatorname{vol}(R_\alpha) < \operatorname{vol}(S) + \varepsilon
   \end{aligned}
   $$
   - (i) 양수 $\delta$가 있어, $\operatorname{mesh} \mathbf{P} < \delta$인 $R$의 모든 분할 $\mathbf{P}$가 ($\ast$)를 만족한다.
   - (ii) 자연수 $N$이 있어, $N \le m$인 모든 자연수 $m$에서 $R$의 $m$등분 균등 분할이 ($\ast$)를 만족한다.
4. (열린집합 안의 콤팩트 집합) $K \subseteq \mathbb{R}^n$이 공집합이 아닌 콤팩트 부분집합이고 $U \subseteq \mathbb{R}^n$이 열린집합이며 $K \subseteq U$라 하자. 양수 $\rho$마다 $K_\rho = \{y \in \mathbb{R}^n : \operatorname{dist}(y, K) \le \rho\}$로 쓴다. 기호 $K_\rho$는 이 항목 안의 이름이다.
   - (i) 모든 양수 $\rho$에서 $K \subseteq K_\rho$이고 $K_\rho$는 콤팩트이다. $K_\rho \subseteq U$인 양수 $\rho$가 있다.
   - (ii) $\rho$가 양수이고 $K \subseteq R$인 비퇴화 닫힌 상자 $R$의 분할 $\mathbf{P}$가 $\sqrt{n}\,\operatorname{mesh} \mathbf{P} \le \rho$를 만족하면, 모든 $\alpha \in \Lambda^+(\mathbf{P}, K)$에서 $R_\alpha \subseteq K_\rho$이다.
   - (iii) (ii)의 $\rho$와 $R$에 대하여 자연수 $N$이 있어, $N \le m$인 모든 자연수 $m$에서 $R$의 $m$등분 균등 분할이 (ii)의 조건을 만족한다.
:::

:::english
Sets, subsets, functions and finite sets are as in the corresponding entries. $n$ is a natural number, and $\mathbb{R}^n$, $x_k$, closed boxes, nondegenerate boxes and the volume $\operatorname{vol}$ are as in the entry on closed boxes. Partitions $\mathbf{P}$ of a box, the set of index sequences $\Lambda(\mathbf{P})$, subboxes $R_\alpha$ and the uniform partition into $m$ parts are as in the entry on partitions of a box; the union $\bigcup_{\alpha \in A} R_\alpha$ of a finite family $(R_\alpha)_{\alpha \in A}$ of closed boxes is as in the entry on subboxes and covering boxes, and sums over finite sets are as in the corresponding entry. Darboux sums $L(\mathbf{P}, h)$, $U(\mathbf{P}, h)$ are as in the entry on Darboux sums on a box, and the mesh $\operatorname{mesh} \mathbf{P}$ is as in the entry on the mesh of a partition of a box. Jordan measurability, the volume $\operatorname{vol}(S)$ and the indicator function $\chi_S : \mathbb{R}^n \to \mathbb{R}$ are as in the entry on Jordan measurable sets. We give $\mathbb{R}^n$ the Euclidean metric $d(x, y) = \lVert x - y \rVert$; open sets are as in the entry on open sets in metric spaces, the distance $\operatorname{dist}(y, K)$ from a point to a set is as in the corresponding entry, and compact subsets are as in the Heine–Borel entry. In (1)–(3), $R$ is a nondegenerate closed box in $\mathbb{R}^n$.

**Inner and outer indices.** For a partition $\mathbf{P}$ of $R$ and $S \subseteq \mathbb{R}^n$ we write
$$
\begin{aligned}
&\Lambda^-(\mathbf{P}, S) \\
&\quad = \{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \subseteq S\}, \\
&\Lambda^+(\mathbf{P}, S) \\
&\quad = \{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \cap S \ne \emptyset\}.
\end{aligned}
$$
That is, $\Lambda^-(\mathbf{P}, S)$ is the set of indices of the subboxes lying entirely in $S$, and $\Lambda^+(\mathbf{P}, S)$ is the set of indices of the subboxes meeting $S$.

1. (Unions of subboxes) If $\mathbf{P}$ is a partition of $R$ and $A \subseteq \Lambda(\mathbf{P})$, then $\bigcup_{\alpha \in A} R_\alpha$ is Jordan measurable and
   $$
   \begin{aligned}
   &\operatorname{vol}\Bigl(\bigcup_{\alpha \in A} R_\alpha\Bigr) \\
   &\quad = \sum_{\alpha \in A} \operatorname{vol}(R_\alpha).
   \end{aligned}
   $$
   If $A = \emptyset$, both sides are $0$.
2. (Squeezing from inside and outside) Let $S \subseteq R$ be Jordan measurable and $\mathbf{P}$ a partition of $R$. Write $\Lambda^- = \Lambda^-(\mathbf{P}, S)$ and $\Lambda^+ = \Lambda^+(\mathbf{P}, S)$.
   - (i) $\Lambda^- \subseteq \Lambda^+$ and
     $$
     \begin{aligned}
     &\bigcup_{\alpha \in \Lambda^-} R_\alpha \subseteq S, \\
     &S \subseteq \bigcup_{\alpha \in \Lambda^+} R_\alpha.
     \end{aligned}
     $$
   - (ii) Both unions are Jordan measurable, their volumes are $\sum_{\alpha \in \Lambda^-} \operatorname{vol}(R_\alpha) = L(\mathbf{P}, \chi_S|_R)$ and $\sum_{\alpha \in \Lambda^+} \operatorname{vol}(R_\alpha) = U(\mathbf{P}, \chi_S|_R)$ respectively, and
     $$
     \begin{aligned}
     &\sum_{\alpha \in \Lambda^-} \operatorname{vol}(R_\alpha) \\
     &\quad \le \operatorname{vol}(S) \\
     &\quad \le \sum_{\alpha \in \Lambda^+} \operatorname{vol}(R_\alpha).
     \end{aligned}
     $$
   - (iii) $\sum_{\alpha \in \Lambda^+} \operatorname{vol}(R_\alpha) - \sum_{\alpha \in \Lambda^-} \operatorname{vol}(R_\alpha) = \sum_{\alpha \in \Lambda^+ - \Lambda^-} \operatorname{vol}(R_\alpha)$.
3. (Estimates for fine partitions) Let $S \subseteq R$ be Jordan measurable and $\varepsilon$ positive. Call the following inequalities for a partition $\mathbf{P}$ of $R$ ($\ast$).
   $$
   \begin{aligned}
   &\sum_{\alpha \in \Lambda^+(\mathbf{P}, S) - \Lambda^-(\mathbf{P}, S)} \operatorname{vol}(R_\alpha) < \varepsilon, \\
   &\operatorname{vol}(S) - \varepsilon < \sum_{\alpha \in \Lambda^-(\mathbf{P}, S)} \operatorname{vol}(R_\alpha), \\
   &\sum_{\alpha \in \Lambda^+(\mathbf{P}, S)} \operatorname{vol}(R_\alpha) < \operatorname{vol}(S) + \varepsilon
   \end{aligned}
   $$
   - (i) There is a positive $\delta$ such that every partition $\mathbf{P}$ of $R$ with $\operatorname{mesh} \mathbf{P} < \delta$ satisfies ($\ast$).
   - (ii) There is a natural number $N$ such that for every natural number $m \ge N$ the uniform partition of $R$ into $m$ parts satisfies ($\ast$).
4. (A compact set inside an open set) Let $K \subseteq \mathbb{R}^n$ be a nonempty compact subset and $U \subseteq \mathbb{R}^n$ an open set with $K \subseteq U$. For each positive $\rho$ write $K_\rho = \{y \in \mathbb{R}^n : \operatorname{dist}(y, K) \le \rho\}$. The symbol $K_\rho$ is a name local to this entry.
   - (i) For every positive $\rho$, $K \subseteq K_\rho$ and $K_\rho$ is compact. There is a positive $\rho$ with $K_\rho \subseteq U$.
   - (ii) If $\rho$ is positive and a partition $\mathbf{P}$ of a nondegenerate closed box $R$ with $K \subseteq R$ satisfies $\sqrt{n}\,\operatorname{mesh} \mathbf{P} \le \rho$, then $R_\alpha \subseteq K_\rho$ for every $\alpha \in \Lambda^+(\mathbf{P}, K)$.
   - (iii) For $\rho$ and $R$ as in (ii) there is a natural number $N$ such that for every natural number $m \ge N$ the uniform partition of $R$ into $m$ parts satisfies the condition in (ii).
:::

## 직관

조르당 가측 집합을 모눈종이 위에 그렸다고 해 봅시다. 집합 안에 통째로 든 칸들을 칠하면 집합 안에 드는 도형이 되고, 집합에 조금이라도 닿는 칸들을 칠하면 집합을 품는 도형이 됩니다. 두 도형은 칸들의 합집합이라 넓이를 칸 수로 셀 수 있고, 그 넓이가 지시함수의 하합과 상합입니다((2)). 비유가 정의와 맞아떨어지는 곳은 "칸에 걸치기만 해도 바깥쪽에 넣는다"는 점입니다. 칸의 모서리 한 점만 닿아도 바깥쪽 칸입니다.

모눈을 촘촘하게 하면 두 도형의 차, 곧 가장자리에 걸친 칸들의 넓이를 얼마든지 작게 할 수 있습니다. 이것이 조르당 가측의 뜻이었으므로, 메시가 작거나 균등 분할이 촘촘하면 두 도형의 부피가 모두 $\operatorname{vol}(S)$에 얼마든지 가깝습니다((3)). 이 어림은 집합을 상자로 바꾸어 계산하고 싶을 때 씁니다.

(4)는 열린집합 $U$ 안의 콤팩트 집합 $K$ 둘레에, $U$를 벗어나지 않는 어떤 두께 $\rho$의 띠를 두를 수 있다는 것입니다. $U$가 $\mathbb{R}^n$ 전체가 아니면, $K$가 콤팩트이므로 $K$의 점에서 $U$의 바깥까지의 거리가 최솟값을 갖고, 그 값이 양수이기 때문입니다. 그러면 $K$와 만나는 작은 상자는 지름이 $\rho$ 이하인 한 모두 그 띠 안에 듭니다.

## 증명

:::idea
(1)은 서로 다른 두 작은 상자의 교집합이 공집합이거나 퇴화 상자라는 것과 조르당 가측 집합의 부피의 가법성입니다. (2), (3)은 지시함수의 하합·상합이 안쪽·바깥쪽 작은 상자들의 부피의 합이라는 것에 메시로 하는 어림을 붙인 것입니다. (4)는 거리 함수의 최솟값입니다.
:::

:::hint
(1)에서 $A$의 원소를 $1$부터 $N$까지 번호 매기면 조르당 가측 집합의 연산의 (4)를 쓸 수 있습니다.
:::

:::hint
(4)에서 $U \ne \mathbb{R}^n$이면 $x \in K$에서의 값이 $\operatorname{dist}(x, \mathbb{R}^n - U)$인 함수를 생각하세요.
:::

:::proof
"상자 ($n$)", "분할 ($n$)", "메시 ($n$)", "부피 0 ($n$)", "합 ($n$)", "조르당 ($n$)", "연산 ($n$)", "거리 ($n$)", "보렐 ($n$)", "열린 ($n$)", "유계 ($n$)"은 각각 [[closed-box-in-rn]], [[partition-of-a-box]], [[darboux-sums-and-mesh-on-a-box]], [[set-of-content-zero]], [[sum-over-a-finite-set]], [[jordan-measurable-set]], [[jordan-measurable-set-operations]], [[distance-to-a-set]], [[heine-borel-in-rn]], [[open-set-in-metric-space]], [[compact-metric-closed-and-bounded|거리공간의 유계]]의 번호이다.

**1의 증명.** $A = \emptyset$이면 [[subboxes-and-covering-boxes|작은 상자와 덮는 상자]]의 유한족의 정의에 의해 합집합은 $\emptyset$이고, 조르당 (3)에 의해 조르당 가측이며 부피는 $0$이고, 합 (1)의 (ii)에 의해 오른쪽도 $0$이다. $A \ne \emptyset$이라 하자. 분할 (1)의 (iv)에 의해 $\Lambda(\mathbf{P})$는 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $A$도 유한집합이고, 공집합이 아니므로 유한집합의 정의에 의해 자연수 $N$과 전단사 $\kappa : \{1, \dots, N\} \to A$가 있다. $S_i = R_{\kappa(i)}$로 두면 분할 (2)와 조르당 (4)에 의해 $S_i$는 조르당 가측이고 $\operatorname{vol}(S_i)$는 상자 $R_{\kappa(i)}$의 부피이다. $i \ne i'$이면 $\kappa$가 단사이므로 $\kappa(i) \ne \kappa(i')$이고, 분할 (5)의 (ii)에 의해 $S_i \cap S_{i'}$는 공집합이거나 퇴화 닫힌 상자이므로 부피 0 (1)의 (ii), (iv)에 의해 부피가 $0$이다. 연산 (4)에 의해 $S_1 \cup \dots \cup S_N$은 조르당 가측이고 그 부피는 $\sum_{i=1}^{N} \operatorname{vol}(S_i)$이다. $\kappa$가 전사이므로 $S_1 \cup \dots \cup S_N = \bigcup_{\alpha \in A} R_\alpha$이고, 합 (2)의 (i)로 $\sum_{i=1}^{N}$을 $\{1, \dots, N\}$ 위의 합으로 읽은 뒤 합 (3)을 $\kappa$에 쓰면 $\sum_{i=1}^{N} \operatorname{vol}(R_{\kappa(i)}) = \sum_{\alpha \in A} \operatorname{vol}(R_\alpha)$이다.

**2의 증명.** (i) $\alpha \in \Lambda^-$이면 분할 (2)와 상자 (1)에 의해 $R_\alpha$는 공집합이 아니고 $R_\alpha \subseteq S$이므로 $R_\alpha \cap S = R_\alpha \ne \emptyset$이다. 따라서 $\Lambda^- \subseteq \Lambda^+$이다. 첫째 합집합의 점은 어떤 $\alpha \in \Lambda^-$의 $R_\alpha$에 들고 $R_\alpha \subseteq S$이므로 $S$에 든다. $x \in S$이면 $S \subseteq R$이므로 분할 (3)에 의해 $x \in R_\alpha$인 $\alpha \in \Lambda(\mathbf{P})$가 있고, $x \in R_\alpha \cap S$이므로 $\alpha \in \Lambda^+$이다.

(ii) (1)에 의해 두 합집합은 조르당 가측이고 부피는 각각 $\sum_{\alpha \in \Lambda^-} \operatorname{vol}(R_\alpha)$, $\sum_{\alpha \in \Lambda^+} \operatorname{vol}(R_\alpha)$이다. 조르당 (2)에 의해 이 두 합은 $L(\mathbf{P}, \chi_S|_R)$와 $U(\mathbf{P}, \chi_S|_R)$이고, $L(\mathbf{P}, \chi_S|_R) \le \operatorname{vol}(S) \le U(\mathbf{P}, \chi_S|_R)$이다.

(iii) $\Lambda^- \subseteq \Lambda^+$이므로 합 (5)의 (ii)에 의해 $\sum_{\alpha \in \Lambda^+} \operatorname{vol}(R_\alpha) = \sum_{\alpha \in \Lambda^-} \operatorname{vol}(R_\alpha) + \sum_{\alpha \in \Lambda^+ - \Lambda^-} \operatorname{vol}(R_\alpha)$이다.

**3의 증명.** 조르당 (1)의 (i)에 의해 $\chi_S|_R$는 리만 적분가능하고 $\int_R \chi_S = \operatorname{vol}(S)$이다. (i) 메시 (9)를 $\chi_S|_R$와 $\varepsilon$에 쓰면 양수 $\delta$가 있어, $\operatorname{mesh} \mathbf{P} < \delta$인 모든 분할에서
$$
\begin{aligned}
U(\mathbf{P}, \chi_S|_R) - L(\mathbf{P}, \chi_S|_R) &< \varepsilon, \\
U(\mathbf{P}, \chi_S|_R) - \operatorname{vol}(S) &< \varepsilon, \\
\operatorname{vol}(S) - L(\mathbf{P}, \chi_S|_R) &< \varepsilon
\end{aligned}
$$
이다. (2)의 (ii), (iii)에 의해 왼쪽의 세 수는 각각 $\sum_{\Lambda^+ - \Lambda^-} \operatorname{vol}(R_\alpha)$, $\sum_{\Lambda^+} \operatorname{vol}(R_\alpha) - \operatorname{vol}(S)$, $\operatorname{vol}(S) - \sum_{\Lambda^-} \operatorname{vol}(R_\alpha)$이므로 ($\ast$)를 얻는다. (ii) 메시 (11)에 의해 자연수 $N$이 있어, $N \le m$인 모든 $m$에서 $m$등분 균등 분할이 메시 (9)의 세 부등식을 만족한다. (i)에서와 같이 ($\ast$)를 얻는다.

**4의 증명.** $K \ne \emptyset$이므로 모든 $y$에서 $\operatorname{dist}(y, K)$가 정의된다.

(i) $x \in K$이면 거리 (1)에 의해 $\operatorname{dist}(x, K) = 0 \le \rho$이므로 $K \subseteq K_\rho$이다. $K_\rho$가 닫힌집합임을 열린 (3)으로 보이자. $y \notin K_\rho$이면 $r = \operatorname{dist}(y, K) - \rho > 0$이고, $y' \in B(y, r)$이면 거리 (3)에 의해 $\operatorname{dist}(y', K) \ge \operatorname{dist}(y, K) - \lVert y - y' \rVert > \operatorname{dist}(y, K) - r = \rho$이므로 $B(y, r) \cap K_\rho = \emptyset$이다. $K$는 유계 (3)에 의해 유계이고, 유계 (1)의 (ii)에 의해 $K \subseteq B(0_{\mathbb{R}^n}, r_0)$인 $r_0 > 0$이 있다. $y \in K_\rho$이면 거리 (2)에 의해 $\lVert y - x \rVert < \operatorname{dist}(y, K) + \rho \le 2\rho$인 $x \in K$가 있으므로 $\lVert y \rVert \le \lVert y - x \rVert + \lVert x \rVert < 2\rho + r_0$이다. 곧 $K_\rho \subseteq B(0_{\mathbb{R}^n}, 2\rho + r_0)$이고, 유계 (1)의 (iv), (i)에 의해 $K_\rho$는 유계이다. 보렐 (3)에 의해 $K_\rho$는 콤팩트이다.

$U = \mathbb{R}^n$이면 $\rho = 1$에서 $K_\rho \subseteq U$이다. $U \ne \mathbb{R}^n$이면 $C = \mathbb{R}^n - U$는 공집합이 아니고, $\mathbb{R}^n - C = U$가 열린집합이므로 닫힌집합이다. $x \in K$에서의 값이 $\operatorname{dist}(x, C)$인 함수 $K \to \mathbb{R}$는 거리 (3)에 의해 $|\operatorname{dist}(x, C) - \operatorname{dist}(x', C)| \le \lVert x - x' \rVert$를 만족하므로 연속이다. 보렐 (4)에 의해 $K$의 모든 $x$에서 $\operatorname{dist}(c', C) \le \operatorname{dist}(x, C)$인 $c' \in K$가 있다. $c' \in U$이므로 $c' \notin C$이고, 거리 (5)에 의해 $d_0 = \operatorname{dist}(c', C) > 0$이다. $\rho = \tfrac{1}{2}d_0$으로 두고 $y \in K_\rho$라 하자. 거리 (2)에 의해 $\lVert y - x \rVert < \operatorname{dist}(y, K) + \tfrac{1}{2}\rho \le \tfrac{3}{2}\rho < d_0$인 $x \in K$가 있다. $y \in C$이면 거리 (1)에 의해 $\operatorname{dist}(x, C) \le \lVert x - y \rVert < d_0 \le \operatorname{dist}(x, C)$가 되어 모순이므로 $y \in U$이다. 따라서 $K_\rho \subseteq U$이다.

(ii) $\alpha \in \Lambda^+(\mathbf{P}, K)$이면 $x \in R_\alpha \cap K$가 있다. $y \in R_\alpha$이면 메시 (3)에 의해 $\lVert y - x \rVert \le \sqrt{n}\,\operatorname{mesh} \mathbf{P} \le \rho$이고, 거리 (1)에 의해 $\operatorname{dist}(y, K) \le \lVert y - x \rVert \le \rho$이므로 $y \in K_\rho$이다.

(iii) $\rho / \sqrt{n} > 0$이므로 메시 (5)의 (ii)에 의해 자연수 $N$이 있어, $N \le m$인 모든 $m$에서 $m$등분 균등 분할 $\mathbf{P}$의 메시가 $\rho / \sqrt{n}$보다 작다. 그러면 $\sqrt{n}\,\operatorname{mesh} \mathbf{P} < \rho$이다.
:::

## 예시와 반례

:::example[세로 띠의 안쪽 상자와 바깥쪽 상자]
$R$를 $(0, 0)$과 $(1, 1)$이 정하는 상자, $S$를 $(0, 0)$과 $(\tfrac{1}{3}, 1)$이 정하는 상자라 하고 $R$의 $m$등분 균등 분할을 봅시다. 작은 상자는 첫째 좌표가 $[\tfrac{i-1}{m}, \tfrac{i}{m}]$인 세로줄 $m$개에 $m$개씩 있고, 부피는 모두 $\tfrac{1}{m^2}$입니다. 작은 상자가 $S$ 안에 드는 것은 정확히 $\tfrac{i}{m} \le \tfrac{1}{3}$일 때이고, $S$와 만나는 것은 정확히 $\tfrac{i-1}{m} \le \tfrac{1}{3}$일 때입니다.

$m = 3$이면 안쪽은 첫째 세로줄의 세 상자로 부피의 합이 $\tfrac{1}{3}$이고, 바깥쪽은 둘째 세로줄까지 여섯 상자로 $\tfrac{2}{3}$입니다. 둘째 세로줄은 선분 $\{x : x_1 = \tfrac{1}{3}\}$에서만 $S$에 닿지만 바깥쪽에 듭니다. 일반적으로 가장자리에 걸친 작은 상자는 세로줄 하나, $m$개이고 부피의 합은 $\tfrac{1}{m}$입니다. $\varepsilon$이 주어지면 $\tfrac{1}{\varepsilon} < N$인 자연수 $N$을 잡을 때, $N \le m$이면 가장자리 부피의 합이 $\tfrac{1}{m} < \varepsilon$이고, (2)의 (ii)에 의해 안쪽 합과 바깥쪽 합이 모두 이 차 안에서 $\operatorname{vol}(S) = \tfrac{1}{3}$을 끼우므로 (3)의 ($\ast$)가 성립합니다.
:::

:::example[정사각형 둘레의 띠]
$K$를 $(0, 0)$과 $(1, 1)$이 정하는 상자, $U = \{x \in \mathbb{R}^2 : x_1 > -1\}$이라 합시다. $C = \mathbb{R}^2 - U = \{x : x_1 \le -1\}$이고, $x \in K$이면 $C$의 점 $(-1, x_2)$까지의 거리가 $x_1 + 1$이며 $C$의 모든 점 $c$에서 $\lVert x - c \rVert \ge |x_1 - c_1| \ge x_1 + 1$이므로 $\operatorname{dist}(x, C) = x_1 + 1$입니다. 그 최솟값은 $x_1 = 0$에서 $d_0 = 1$이므로 (4)의 증명은 $\rho = \tfrac{1}{2}$을 줍니다. $K_{1/2}$의 점의 첫째 좌표는 $-\tfrac{1}{2}$ 이상이므로 실제로 $U$ 안에 있습니다.
:::

:::counterexample[닫혀 있지 않은 K]
(4)에서 $K$가 콤팩트라는 가정을 뺄 수 없습니다. $K = U = \{x \in \mathbb{R}^2 : 0 < x_1 < 1,\ 0 < x_2 < 1\}$이라 하면 $U$는 열린집합이고 $K \subseteq U$입니다. 그러나 $p = (0, \tfrac{1}{2})$은 $U$에 들지 않는데, 자연수 $j$마다 $(\tfrac{1}{j+1}, \tfrac{1}{2}) \in K$까지의 거리가 $\tfrac{1}{j+1}$이므로 $\operatorname{dist}(p, K) = 0$이고, 모든 양수 $\rho$에서 $p \in K_\rho$입니다. 그래서 $K_\rho \subseteq U$인 $\rho$는 없습니다.
:::

## 확인 질문

:::check[(2)에서 $S = \emptyset$이면 $\Lambda^-(\mathbf{P}, S)$와 $\Lambda^+(\mathbf{P}, S)$는 무엇인가?]
둘 다 공집합입니다. 작은 상자는 공집합이 아니므로 $\emptyset$에 포함되지 않고, $\emptyset$과 만나지도 않습니다. 그래서 두 합집합이 모두 $\emptyset$이고 (2)의 부등식은 $0 \le \operatorname{vol}(\emptyset) = 0 \le 0$입니다.
:::

:::check[(1)에서 $A = \Lambda(\mathbf{P})$로 두면 무엇을 얻는가?]
분할 (3)에 의해 모든 작은 상자의 합집합은 $R$이므로 $\operatorname{vol}(R) = \sum_{\alpha \in \Lambda(\mathbf{P})} \operatorname{vol}(R_\alpha)$를 얻습니다. 이것은 [[partition-of-a-box|상자의 분할]]의 (4)와 같은 등식입니다.
:::
