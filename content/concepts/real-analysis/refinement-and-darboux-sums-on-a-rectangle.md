---
title: 직사각형의 세분과 다르부 합
title_en: Refinement and Darboux Sums on a Rectangle
aliases: [직사각형 위의 다르부 합의 세분, 직사각형의 공통 세분과 다르부 합, refinement and Darboux sums on a rectangle]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "닫힌 직사각형 I × J 의 분할을 세분하면 다르부 하합은 줄지 않고 상합은 늘지 않으며, 아무 두 분할에서 한쪽의 하합은 다른 쪽의 상합 이하이다. 증명은 한 변씩 세분하여 1차원의 세분 정리로 줄인다."
requires: [real-order-axioms, order-properties-of-reals, upper-bound-and-supremum, finite-sum-of-reals, linearity-and-order-of-finite-sums, partition-of-an-interval, refinement-of-a-partition, darboux-sums, refinement-and-darboux-sums, partition-of-a-rectangle, darboux-sums-on-a-rectangle]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.2 소절, Definition 10.1.4, Proposition 10.1.5 와 그 증명, 그림 10.2 (p.93–94), Proposition 10.1.6 의 증명 (p.94–95); 10.1.3 소절, Proposition 10.1.12 의 증명 (p.96)"
    checked: original
    note: "(1)의 바깥쪽 두 부등식은 출처 Proposition 10.1.5(p.93, 세분 P̃ 에 대해 L(P, f) ≤ L(P̃, f), U(P̃, f) ≤ U(P, f))의 n = 2 판이고, (2)는 출처가 Proposition 10.1.6 의 증명(p.94–95)에서 P̃_k = P_k ∪ Q_k 로 공통 세분을 만들어 얻는 L(P, f) ≤ U(Q, f) 이다. 출처는 Proposition 10.1.5 를 R_k 의 부분집합인 세분의 작은 직사각형의 첨자 전체 I_k 를 두고 R_k = ⋃_{j∈I_k} R̃_j, V(R_k) = Σ_{j∈I_k} V(R̃_j) 를 써서 증명하고, 상합 쪽은 'the second follows similarly' 로 둔다. Definition 10.1.4 뒤 문단(p.93)은 'subrectangles of P are unions of subrectangles of P̃' 라고 적는다. (3)은 출처 Proposition 10.1.12 의 증명(p.96)이 P 와 Q 의 공통 세분 P̃ 에 대해 적는 U(P̃, f) − L(P̃, f) ≤ U(P, f) − L(Q, f) 의 P = Q 인 경우와 같은 부등식이다. 이 항목은 그 첨자 집합을 쓰지 않고, 한 변씩 세분한 뒤 다르부 합을 한 변수의 다르부 합으로 쓰는 식(darboux-sums-on-a-rectangle 의 (8))과 1차원의 세분 정리(refinement-and-darboux-sums 의 (2))로 증명한다. 상합 쪽도 적었다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Example 7.1.2, trench_real_analysis.tex:31692–31770; Lemma 7.1.6, trench_real_analysis.tex:31775–31795; Theorem 7.1.7, trench_real_analysis.tex:31905–31915"
    checked: original
    note: "Trench 의 Lemma 7.1.6 은 각 변의 분할에 점을 r_j 개 더한 세분 P′ 에 대해 S(P) ≥ S(P′) 와 함께 S(P′) 가 S(P) 보다 얼마 이상 작아지지 않는지를 ‖P‖ 로 어림하고, Theorem 7.1.7(하적분 ≤ 상적분)의 증명은 연습문제 7.1.8 로 둔다. 이 항목의 (1)은 그 첫 부등식만 진술한다. 예시 '세로 방향을 반으로 가른 세분'의 f(x, y) = x − y 는 Example 7.1.2(x + y 의 상합과 하합을 작은 직사각형의 모서리의 값으로 구한다)와 같은 발상의 계산이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(반복 하한 등식, 퇴화 경우 배제 a < b·c < d). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$I \times J$의 분할, 세분과 공통 세분은 [[partition-of-a-rectangle]]의 것이고, 직사각형 위의 다르부 합 $L(P, Q, f)$, $U(P, Q, f)$는 [[darboux-sums-on-a-rectangle]]의 것이다. 아래에서 $a$, $b$, $c$, $d$는 $a < b$이고 $c < d$인 실수이고, $I = [a, b]$, $J = [c, d]$이며, $f : I \times J \to \mathbb{R}$는 유계이다.

1. (세분) $(P', Q')$이 $I \times J$의 분할 $(P, Q)$의 세분이면
   $$
   \begin{aligned}
   L(P, Q, f) &\le L(P', Q, f) \\
   &\le L(P', Q', f) \\
   &\le U(P', Q', f) \\
   &\le U(P', Q, f) \\
   &\le U(P, Q, f)
   \end{aligned}
   $$
   이다. 여기서 $(P', Q)$는 [[partition-of-a-rectangle|직사각형의 분할]]의 (5)의 (iii)에 의해 $I \times J$의 분할이다.
2. (두 분할) $(P_1, Q_1)$, $(P_2, Q_2)$가 $I \times J$의 분할이면 $L(P_1, Q_1, f) \le U(P_2, Q_2, f)$이다.
3. (상합과 하합의 차) $(P', Q')$이 $(P, Q)$의 세분이면
   $$
   \begin{aligned}
   &U(P', Q', f) - L(P', Q', f) \\
   &\quad \le U(P, Q, f) - L(P, Q, f)
   \end{aligned}
   $$
   이다.
:::

:::english
Partitions of $I \times J$, refinements and common refinements are those of the entry on partitions of a rectangle, and the Darboux sums $L(P, Q, f)$, $U(P, Q, f)$ on a rectangle are those of the entry on them. Below, $a$, $b$, $c$, $d$ are real numbers with $a < b$ and $c < d$, $I = [a, b]$, $J = [c, d]$, and $f : I \times J \to \mathbb{R}$ is bounded.

1. (Refinement) If $(P', Q')$ is a refinement of a partition $(P, Q)$ of $I \times J$, then
   $$
   \begin{aligned}
   L(P, Q, f) &\le L(P', Q, f) \\
   &\le L(P', Q', f) \\
   &\le U(P', Q', f) \\
   &\le U(P', Q, f) \\
   &\le U(P, Q, f) .
   \end{aligned}
   $$
   Here $(P', Q)$ is a partition of $I \times J$ by item (5)(iii) of the entry on partitions of a rectangle.
2. (Two partitions) If $(P_1, Q_1)$ and $(P_2, Q_2)$ are partitions of $I \times J$, then $L(P_1, Q_1, f) \le U(P_2, Q_2, f)$.
3. (Difference of the upper and lower sums) If $(P', Q')$ is a refinement of $(P, Q)$, then
   $$
   \begin{aligned}
   &U(P', Q', f) - L(P', Q', f) \\
   &\quad \le U(P, Q, f) - L(P, Q, f) .
   \end{aligned}
   $$
:::

## 직관

분할을 세분한다는 것은 작은 직사각형 위에 줄을 더 긋는 것입니다. 한 작은 직사각형을 여러 조각으로 가르면 조각마다의 바닥은 원래 직사각형의 바닥보다 낮아지지 않으므로, 바닥 높이로 세운 상자들의 부피의 합, 곧 하합은 줄지 않습니다. 천장 쪽도 같은 까닭으로 상합이 늘지 않습니다.

이 항목은 그 생각을 그대로 따르지 않고, 줄을 한 방향씩 긋습니다. 가로 방향의 분할 $P$만 $P'$으로 세분하면 가로 띠마다 [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 (8)의 함수 $\varphi_j$가 바뀌지 않으므로, 띠마다 1차원의 세분 정리를 쓰면 됩니다. 이어서 세로 방향의 분할 $Q$를 $Q'$으로 세분할 때는 세로 띠마다의 함수 $\psi_i$로 같은 일을 합니다. 그래서 작은 직사각형이 세분의 작은 직사각형들로 어떻게 나뉘는지를 따질 필요가 없습니다.

(2)는 한 분할의 하합이 다른 분할의 상합을 넘지 않는다는 것이고, 두 분할이 서로 세분 관계에 있지 않아도 공통 세분을 거쳐 성립합니다.

## 증명

:::idea
$(P, Q)$에서 $(P', Q)$로는 $P$만, $(P', Q)$에서 $(P', Q')$으로는 $Q$만 세분한다. 앞의 것은 $L(P, Q, f) = \sum_{j} L(P, \varphi_j)\Delta y_j$에서 $\varphi_j$가 $P$에 따라 달라지지 않는다는 것과 1차원의 세분 정리로, 뒤의 것은 $\psi_i$로 같은 일을 해서 보인다.
:::

:::hint
$Q$의 점을 $y_0, \dots, y_m$이라 하면 $L(P, Q, f)$와 $L(P', Q, f)$는 같은 함수 $\varphi_1, \dots, \varphi_m$으로 쓰인다. 항마다 [[refinement-and-darboux-sums|세분과 다르부 합]]의 (2)를 쓰고 $\Delta y_j > 0$을 곱한다.
:::

:::hint
(2): $(P_1 \cup P_2, Q_1 \cup Q_2)$는 두 분할의 공통 세분이다.
:::

:::proof
"직사각형 다르부 ($n$)"은 [[darboux-sums-on-a-rectangle]]의 번호이고, "직사각형 분할 ($n$)"은 [[partition-of-a-rectangle]]의 번호이며, "1차원 세분 ($n$)"은 [[refinement-and-darboux-sums]]의 번호이다. "순서 ($n$)"은 [[order-properties-of-reals]]의 번호이고, "합 ($n$)"과 "선형 ($n$)"은 [[finite-sum-of-reals]]과 [[linearity-and-order-of-finite-sums]]의 번호이다(선형 (8)에 의해 범위에서만 정해진 항에도 쓴다).

**1의 증명.** 직사각형 분할 (5)의 (iii)에 의해 $(P', Q)$는 $I \times J$의 분할이고 $(P, Q)$의 세분이며, $(P', Q')$은 $(P', Q)$의 세분이다. 가운데 부등식 $L(P', Q', f) \le U(P', Q', f)$는 직사각형 다르부 (6)이다. 나머지 네 부등식을 두 단계로 보인다.

첫째 단계, $P$만 세분하기: $Q$의 점을 $y_0, \dots, y_m$이라 하고, $1 \le j \le m$인 $j$마다 직사각형 다르부 (8)의 함수 $\varphi_j, \Phi_j : [a, b] \to \mathbb{R}$를 생각하자. 이 함수들은 $Q$와 $j$로 정해지고 $[a, b]$의 분할에 따라 달라지지 않으므로, 직사각형 다르부 (8)을 분할 $(P, Q)$와 $(P', Q)$에 각각 쓰면 같은 함수로
$$
\begin{aligned}
L(P, Q, f) &= \sum_{j=1}^{m} L(P, \varphi_j)\,\Delta y_j, \\
L(P', Q, f) &= \sum_{j=1}^{m} L(P', \varphi_j)\,\Delta y_j
\end{aligned}
$$
이다. $P'$은 $[a, b]$의 분할 $P$의 세분이고 $\varphi_j$는 유계이므로 1차원 세분 (2)에 의해 $L(P, \varphi_j) \le L(P', \varphi_j)$이다. [[partition-of-an-interval]]의 (2)에 의해 $0 < \Delta y_j$이므로 순서 (4)의 (iii)에 의해 $L(P, \varphi_j)\Delta y_j \le L(P', \varphi_j)\Delta y_j$이고, 선형 (3)에 의해 $L(P, Q, f) \le L(P', Q, f)$이다. $\Phi_j$와 1차원 세분 (2)의 $U(P', \Phi_j) \le U(P, \Phi_j)$로 같은 논법을 쓰면 $U(P', Q, f) \le U(P, Q, f)$이다.

둘째 단계, $Q$만 세분하기: $P'$의 점을 $x'_0, \dots, x'_{n'}$이라 하고, $1 \le i \le n'$인 $i$마다 분할 $(P', Q)$와 $(P', Q')$에 대한 직사각형 다르부 (8)의 함수 $\psi_i, \Psi_i : [c, d] \to \mathbb{R}$, 곧 $\psi_i(y) = \inf f([x'_{i-1}, x'_i] \times \{y\})$와 $\Psi_i(y) = \sup f([x'_{i-1}, x'_i] \times \{y\})$를 생각하자. 이 함수들은 $P'$과 $i$로 정해지고 $[c, d]$의 분할에 따라 달라지지 않으므로
$$
\begin{aligned}
L(P', Q, f) &= \sum_{i=1}^{n'} L(Q, \psi_i)\,\Delta x'_i, \\
L(P', Q', f) &= \sum_{i=1}^{n'} L(Q', \psi_i)\,\Delta x'_i
\end{aligned}
$$
이다. $Q'$은 $[c, d]$의 분할 $Q$의 세분이므로 1차원 세분 (2)에 의해 $L(Q, \psi_i) \le L(Q', \psi_i)$이고, $0 < \Delta x'_i$이므로 첫째 단계와 같은 방식으로 $L(P', Q, f) \le L(P', Q', f)$이다. $\Psi_i$로 같은 논법을 쓰면 $U(P', Q', f) \le U(P', Q, f)$이다.

여섯 수의 사슬은 이 부등식들을 순서 (1)의 (v)로 이은 것이다.

**2의 증명.** 직사각형 분할 (5)의 (ii)에 의해 $(R, S) = (P_1 \cup P_2, Q_1 \cup Q_2)$는 $I \times J$의 분할이고 $(P_1, Q_1)$과 $(P_2, Q_2)$의 공통 세분이다. (1)을 $(P_1, Q_1)$과 그 세분 $(R, S)$에 쓰면 $L(P_1, Q_1, f) \le L(R, S, f) \le U(R, S, f)$이고, $(P_2, Q_2)$와 그 세분 $(R, S)$에 쓰면 $U(R, S, f) \le U(P_2, Q_2, f)$이다. 순서 (1)의 (v)에 의해 $L(P_1, Q_1, f) \le U(P_2, Q_2, f)$이다.

**3의 증명.** (1)에 의해 $U(P', Q', f) \le U(P, Q, f)$이고 $L(P, Q, f) \le L(P', Q', f)$이다. 순서 (3)의 (iii)에 의해 $-L(P', Q', f) \le -L(P, Q, f)$이므로, 순서 (2)의 (iii)에 의해 $U(P', Q', f) - L(P', Q', f) \le U(P, Q, f) - L(P, Q, f)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[세로 방향을 반으로 가른 세분]
$I = [0, 2]$, $J = [0, 1]$ 위의 $f(x, y) = x - y$를 봅니다. 작은 직사각형 $[x_{i-1}, x_i] \times [y_{j-1}, y_j]$의 점에서는 $x_{i-1} - y_j \le x - y \le x_i - y_{j-1}$이고 양 끝 값이 왼쪽 위 모서리 $(x_{i-1}, y_j)$와 오른쪽 아래 모서리 $(x_i, y_{j-1})$에서 나오므로, 이 두 값이 최솟값과 최댓값, 곧 $m_{i,j}$와 $M_{i,j}$입니다([[upper-bound-and-supremum]]의 (2)). 분할 $(\{0, 1, 2\}, \{0, 1\})$에서는 작은 직사각형 $[0, 1] \times [0, 1]$과 $[1, 2] \times [0, 1]$의 $m$이 $-1$, $0$이고 $M$이 $1$, $2$이며 넓이가 둘 다 $1$이므로 $L = -1$, $U = 3$입니다. 세분 $(\{0, 1, 2\}, \{0, 1/2, 1\})$의 작은 직사각형 넷은 넓이가 모두 $1/2$입니다.
$$
\begin{aligned}
[0, 1] \times [0, 1/2]&: m = -1/2, \ M = 1, \\
[0, 1] \times [1/2, 1]&: m = -1, \ M = 1/2, \\
[1, 2] \times [0, 1/2]&: m = 1/2, \ M = 2, \\
[1, 2] \times [1/2, 1]&: m = 0, \ M = 3/2.
\end{aligned}
$$
따라서 $L = (-1/2 - 1 + 1/2 + 0) \cdot (1/2) = -1/2$이고 $U = (1 + 1/2 + 2 + 3/2) \cdot (1/2) = 5/2$입니다. (1)대로 $-1 \le -1/2 \le 5/2 \le 3$입니다. 이 세분은 $P$를 그대로 두고 $Q$만 세분한 것이어서 (1)의 사슬에서 $(P', Q) = (P, Q)$인 경우입니다.
:::

:::counterexample[세분이 아닌 두 분할]
(1)의 단조성은 세분에 대한 것입니다. 점의 개수가 같은 두 분할 사이에서는 하합이 어느 쪽으로든 움직일 수 있습니다. $[0, 2] \times [0, 1]$ 위의 $f(x, y) = x$를 봅니다. 작은 직사각형 $[x_{i-1}, x_i] \times [y_{j-1}, y_j]$에서 $x$의 하한은 $x_{i-1}$이므로, $Q = \{0, 1\}$일 때
$$
\begin{aligned}
L(\{0, 1, 2\}, Q, f) &= 0 \cdot 1 + 1 \cdot 1 \\
&= 1, \\
L(\{0, 1/2, 2\}, Q, f) &= 0 \cdot \tfrac{1}{2} + \tfrac{1}{2} \cdot \tfrac{3}{2} \\
&= \tfrac{3}{4}
\end{aligned}
$$
입니다. 두 분할은 서로의 세분이 아니고, 둘째의 하합이 더 작습니다. 그래도 (2)는 성립합니다. 예컨대 둘째 분할의 상합은 $\tfrac{1}{2} \cdot \tfrac{1}{2} + 2 \cdot \tfrac{3}{2} = \tfrac{13}{4}$이고 첫째의 하합 $1$ 이상입니다.
:::

## 확인 질문

:::check[$Q$만 세분한 분할 $(P, Q')$의 하합이 $L(P, Q, f)$ 이상인 까닭은?]
$P \subseteq P$이고 $Q \subseteq Q'$이므로 $(P, Q')$은 $(P, Q)$의 세분이고, (1)을 쓰면 $L(P, Q, f) \le L(P, Q', f)$입니다. 이때 (1)의 사슬의 $(P', Q)$는 $(P, Q)$ 자신입니다.
:::

:::check[$(P', Q')$이 $(P, Q)$의 세분이고 $L(P, Q, f) = U(P, Q, f)$이면 $L(P', Q', f)$는?]
$L(P, Q, f)$와 같습니다. (1)에 의해 $L(P, Q, f) \le L(P', Q', f) \le U(P', Q', f) \le U(P, Q, f)$이고 양 끝이 같으므로 네 수가 모두 같습니다. (3)으로 보면 $U(P', Q', f) - L(P', Q', f) \le 0$이고, [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 (7)에 의해 이 차는 $0$ 이상이므로 $0$입니다.
:::
