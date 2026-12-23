---
title: 로바스 국소 보조정리
title_en: Lovász Local Lemma
aliases: [국소 보조정리, 로바스 국소 보조정리의 일반형, Lovász local lemma, asymmetric local lemma]
kind: theorem
field: probability
msc: ["05D40", "60C05"]
level: undergrad
summary: 유한 개의 사건 A_i 가 저마다 정해진 몇 개의 이웃을 뺀 나머지 사건들의 모임 전체와 독립이고, P(A_i) 가 x_i 와 이웃들의 1 − x_j 를 곱한 수 이하가 되는 수 x_i 들이 있으면, 어느 사건도 일어나지 않을 확률은 1 − x_i 들의 곱 이상이다. 조건부 확률 없이 곱의 부등식으로 진술하고 귀납법으로 증명한다.
requires: [discrete-probability-space, independence-from-a-family-of-events, finite-product-of-reals, mathematical-induction, properties-of-probability, strong-induction, product-probability-space, mutually-independent-events]
proof: full
sources:
  - ref: alam-lovasz-local-lemma
    loc: 1절 Introduction (p. 1–2); 2절 The Lemma, Lemma 2.1 (p. 3)과 그 증명 (p. 3–5)
    checked: original
    note: "출처 Lemma 2.1(p. 3)은 0 ≤ x_i < 1 인 수들에 대해 같은 결론을 진술한다. 출처의 가정은 이웃이 아닌 사건들이 하나도 일어나지 않았을 때 A_i 의 조건부 확률이 P(A_i) 이하라는 더 약한 것(negative dependency graph, p. 2)이고, 출처는 서로 독립을 쓰는 dependency graph 가 그 조건을 만족한다고 p. 3 에 적는다. 이 항목은 모임 전체와 독립이라는 가정에서만 진술한다. 증명의 길(어느 번호 집합 S 와 S 밖의 i 에 대한 주장을 |S| 에 대한 귀납으로 보이고 S 를 이웃과 이웃이 아닌 것으로 나누는 것)은 출처 p. 4–5 의 Claim 과 같다. 출처는 그 주장을 P(A_i | ·) ≤ x_i 라는 조건부 확률로 쓰고 조건이 되는 사건의 확률이 0 보다 크다고 가정한다. 이 항목은 양변에 그 확률을 곱한 꼴로 써서 나누는 단계를 없앴고, 그래서 x_i = 1 도 허락한다. '역사와 맥락'의 근거는 p. 1 이다."
  - ref: keller-trotter-applied-combinatorics
    loc: The Lovász Local Lemma, source/s_kitchensink_lovasz-local.ptx:23–85
    checked: original
    note: "출처 23–85행의 비대칭판(Lemma 'Lovász Local Lemma (Asymmetric)')은 0 < x(E) < 1 인 수와 사건족의 공집합이 아닌 모든 부분족 𝒢 에 대해 같은 아래쪽 어림을 진술한다. 이 항목의 (3)에서 S = ∅ 으로 둔 것이 그 꼴이다. 출처의 증명(38–84행)은 조건부 확률의 분수로 쓰며 분모가 0 이 아니라는 것을 따로 적지 않는다."
  - ref: edmonds-paulson-lovasz-local-lemma
    loc: 5절 Lovász Local Lemma, Theorem 5.1 (p. 7); 5.1 Dependency Graphs (p. 8); 5.2.1 The Helper Lemma, Lemma 5.2 (p. 8)
    checked: original
    note: "출처 Theorem 5.1(p. 7)은 이웃을 유향그래프의 변으로 적은 같은 진술이다. 출처는 p. 8 에서, A_j 가 A_i 의 이웃이 아니어도 A_i 는 A_j 의 이웃일 수 있어 방향이 없는 그래프로는 모자란다고 설명한다. 이 항목도 j ∈ J_i 와 i ∈ J_j 가 같다고 가정하지 않는다."
  - ref: grinstead-snell-introduction-to-probability
    loc: 4.1절 Discrete Conditional Probability, 연습문제 7 (p. 151)
    checked: original
    note: "반례 '하나씩 독립인 것만으로는 모자란 예'의 세 사건은 출처 연습문제 7 의 것과 같다. 출처의 (a)는 세 사건이 쌍마다 독립이지만 서로 독립은 아님을 보이라고 한다."
  - ref: afp-ramsey-and-random-graphs
    loc: "thys/Lovasz_Local/Lovasz_Local_Lemma.thy:227–419, 423–433"
    checked: original
    note: "368 의 lovasz_local_general 이 유향그래프의 이웃으로 적은 같은 정리의 형식 증명이다. 공집합이 아닌 유한한 사건의 모임과 0 ≤ x_i < 1 인 수에 대해 (3)의 S = ∅, T = L 인 경우의 아래쪽 어림과 그 곱이 0 보다 크다는 것을 함께 진술하고, 423 의 따름정리가 모두 피할 확률이 0 보다 크다는 것이다. 귀납은 227 의 보조정리에 있고 조건부 확률로 쓴다. 이 항목은 x_i = 1 과 사건이 하나도 없는 경우를 허락한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이산 확률공간, 사건, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 사건의 모임, 유한 개의 사건의 교집합, "모임 전체와 독립"은 [[independence-from-a-family-of-events|사건들의 모임 전체와 독립인 사건]]의 것이다. 길이 $n$인 실수의 열의 곱(빈 곱은 $1$)은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다.

$n$을 $0$ 이상인 정수, $(\Omega, m)$을 이산 확률공간이라 하고 $L = \{1, \dots, n\}$으로 두자($n = 0$이면 $L = \emptyset$이다). $i \in L$마다 사건 $A_i$와 집합 $J_i \subseteq L - \{i\}$와 $0 \le x_i \le 1$인 실수 $x_i$가 정해져 있다고 하자. $J_i$의 원소를 $i$의 **이웃**이라 부른다. $S \subseteq L$에 대하여
$$
N_S = \bigcap_{i \in S} (\Omega - A_i)
$$
로 두고, $i \in S$이면 $i$번째 항이 $1 - x_i$, $i \in L - S$이면 $i$번째 항이 $1$인 길이 $n$인 열의 곱을 $Q_S$로 쓴다. $N_S$는 $S$의 번호를 가진 사건이 하나도 일어나지 않는다는 사건이고, $Q_S$는 $S$의 번호에 대한 $1 - x_i$들의 곱이다.

다음 두 가지를 가정한다.

- **(독립)** 모든 $i \in L$에서 $A_i$는 이웃이 아닌 사건의 모임 $(A_j)_{j \in L - (J_i \cup \{i\})}$ 전체와 독립이다.
- **(크기)** 모든 $i \in L$에서 $P(A_i) \le x_i\,Q_{J_i}$이다.

그러면 다음이 성립한다.

1. (곱 $Q_S$) 이것은 두 가정 없이 성립한다. $Q_\emptyset = 1$이고 $0 \le Q_S \le 1$이다. $j \in L - S$이면 $Q_{S \cup \{j\}} = (1 - x_j)\,Q_S$이다. $S \subseteq T \subseteq L$이면 $Q_T \le Q_S$이다. 모든 $x_i$가 같은 수 $x$이면 $Q_S = (1 - x)^{|S|}$이다.
2. (사건 하나) $S \subseteq L$이고 $i \in L - S$이면
   $$
   P(A_i \cap N_S) \le x_i\,P(N_S)
   $$
   이다.
3. (아래쪽 어림) $S \subseteq T \subseteq L$이면
   $$
   P(N_T) \ge Q_{T - S}\,P(N_S)
   $$
   이다. 특히 $S = \emptyset$, $T = L$로 두면
   $$
   P(N_L) \ge (1 - x_1) \cdots (1 - x_n)
   $$
   이다.
4. (모두 피하기) 모든 $i \in L$에서 $x_i < 1$이면 $P(N_L) > 0$이고, 어느 $A_i$에도 들지 않는 $\omega \in \Omega$가 있다.
:::

:::english
Discrete probability spaces, events, and the probability $P$ are as in the entry on discrete probability spaces; families of events, intersections of finitely many events, and being mutually independent of a family are as in the entry on independence from a family of events. The product of a sequence of $n$ real numbers (the empty product is $1$) is as in the entry on finite products of real numbers.

Let $n$ be an integer with $n \ge 0$, let $(\Omega, m)$ be a discrete probability space, and put $L = \{1, \dots, n\}$ (so $L = \emptyset$ if $n = 0$). Suppose that for each $i \in L$ we are given an event $A_i$, a set $J_i \subseteq L - \{i\}$, and a real number $x_i$ with $0 \le x_i \le 1$. The elements of $J_i$ are called the **neighbors** of $i$. For $S \subseteq L$ put
$$
N_S = \bigcap_{i \in S} (\Omega - A_i),
$$
and write $Q_S$ for the product of the sequence of length $n$ whose $i$th term is $1 - x_i$ if $i \in S$ and $1$ if $i \in L - S$. $N_S$ is the event that none of the events with index in $S$ occurs, and $Q_S$ is the product of the numbers $1 - x_i$ over the indices in $S$.

We make the following two assumptions.

- **(Independence)** For every $i \in L$, $A_i$ is mutually independent of the family $(A_j)_{j \in L - (J_i \cup \{i\})}$ of events that are not its neighbors.
- **(Size)** For every $i \in L$, $P(A_i) \le x_i\,Q_{J_i}$.

Then the following hold.

1. (The products $Q_S$) This part holds without the two assumptions. $Q_\emptyset = 1$ and $0 \le Q_S \le 1$. If $j \in L - S$, then $Q_{S \cup \{j\}} = (1 - x_j)\,Q_S$. If $S \subseteq T \subseteq L$, then $Q_T \le Q_S$. If all $x_i$ equal the same number $x$, then $Q_S = (1 - x)^{|S|}$.
2. (One event) If $S \subseteq L$ and $i \in L - S$, then
   $$
   P(A_i \cap N_S) \le x_i\,P(N_S).
   $$
3. (Lower bound) If $S \subseteq T \subseteq L$, then
   $$
   P(N_T) \ge Q_{T - S}\,P(N_S).
   $$
   In particular, taking $S = \emptyset$ and $T = L$,
   $$
   P(N_L) \ge (1 - x_1) \cdots (1 - x_n).
   $$
4. (Avoiding all events) If $x_i < 1$ for every $i \in L$, then $P(N_L) > 0$, and there is $\omega \in \Omega$ that belongs to no $A_i$.
:::

## 직관

긴 복도에 도미노를 세우는 사람이 있다고 합시다. 자리마다 쓰러질 위험이 조금씩 있고, 자리가 수천 개이면 그 위험을 모두 더한 값은 $1$을 훌쩍 넘습니다. 위험을 더하는 방법으로는 "하나도 쓰러지지 않을 수 있다"고 말하지 못합니다. 그런데 자리마다 위험이 충분히 작고 가까운 몇 자리하고만 얽혀 있다면 이야기가 다릅니다. 국소 보조정리는 이때 자리가 아무리 많아도 하나도 쓰러지지 않는 경우가 있다고 말합니다.

두 끝의 경우를 견주어 보면 이해하기 쉽습니다. 사건들이 서로 독립이면 하나도 일어나지 않을 확률은 $1 - P(A_i)$들의 곱이므로, $P(A_i) < 1$이기만 하면 양수입니다. 사건들이 마음대로 얽혀 있으면 확률의 합이 $1$보다 작아야 안심할 수 있습니다. 정리는 그 사이를 다룹니다. $x_i$는 $P(A_i)$를 조금 부풀린 수로, 이웃이 있어서 생기는 손해를 미리 잡아 둔 것입니다. 이웃이 없으면 $x_i = P(A_i)$로 두면 됩니다.

$P(N_S) > 0$이면 (2)는 $S$의 사건들이 일어나지 않았다는 소식을 듣고 나서도 $A_i$의 위험이 $x_i$를 넘지 않는다는 뜻입니다. 이것을 곱의 부등식으로 적으면 $P(N_S) = 0$인 경우를 따로 가를 필요가 없습니다. 이웃이 아닌 사건의 소식은 독립이라는 가정 때문에 위험을 바꾸지 않습니다. 이웃의 소식은 위험을 키울 수 있지만, (크기)의 곱 $Q_{J_i}$가 그만큼을 메웁니다.

## 증명

:::idea
(2)를 $|S|$에 대한 강한 귀납법으로 보인다. $S$를 이웃 $S_1 = S \cap J_i$와 나머지 $S_2$로 나눈다. $S_2$에는 독립을 쓰고, $S_1$의 원소는 하나씩 더하면서 더 작은 집합에 대한 (2)를 쓴다. (3)은 (2)를 되풀이해 쓴 것이다.
:::

:::hint
$j \notin S$이면 $P(N_{S \cup \{j\}}) = P(N_S) - P(A_j \cap N_S)$이다. (2)를 알면 이 수를 아래에서 어떻게 어림할 수 있는가?
:::

:::hint
$S_2 = S - J_i$이면 $N_S \subseteq N_{S_2}$이다. $P(A_i \cap N_{S_2})$는 정확히 얼마인가?
:::

:::hint
$S_1$의 원소를 하나씩 더해 $S_2$에서 $S$까지 간다. 각 단계에서 쓰는 집합의 원소의 개수가 $|S|$보다 작은지 확인하라.
:::

:::proof
**1의 증명.** [[finite-product-of-reals|실수의 유한 곱]]의 번호를 "유한 곱의 (1)"처럼 쓴다. 모든 항이 $1$인 열의 곱은 유한 곱의 (4)에 의해 $1$이므로 $Q_\emptyset = 1$이다. $j \in L - S$라 하자. $S \cup \{j\}$에 대한 열은, $S$에 대한 열과 "$j$번째 항이 $1 - x_j$이고 나머지 항이 $1$인 열"을 항마다 곱한 것이다. 뒤의 열의 곱은 유한 곱의 (6)과 (4)에 의해 $1 - x_j$이다. 따라서 유한 곱의 (3)에 의해 $Q_{S \cup \{j\}} = (1 - x_j)\,Q_S$이다.

$S \subseteq T$라 하고 $T - S$의 원소를 하나씩 $S$에 더해 가자. 단계마다 $0 \le 1 - x_j \le 1$이 곱해지므로, 더한 원소의 개수에 대한 [[mathematical-induction|귀납법]]에 의해 $S = \emptyset$에서 시작하면 $0 \le Q_T \le 1$이고, 일반적인 $S$에서 시작하면 $Q_T \le Q_S$이다. 모든 $x_i$가 $x$이면 $\emptyset$에서 시작하는 같은 귀납법으로 $Q_S = (1 - x)^{|S|}$이다.

**(가) 하나 더하기.** $S \subseteq L$이고 $j \in L - S$라 하자. $N_{S \cup \{j\}} = N_S - A_j$이므로 [[properties-of-probability|확률의 기본 성질]]의 (4)에 의해 $P(N_{S \cup \{j\}}) = P(N_S) - P(A_j \cap N_S)$이다. 따라서 이 $j$와 $S$에 대하여 (2)의 부등식이 성립하면
$$
P(N_{S \cup \{j\}}) \ge (1 - x_j)\,P(N_S)
$$
이다.

**2의 증명.** $0$ 이상인 정수 $k$에 대하여 "$S \subseteq L$이고 $|S| = k$이며 $i \in L - S$이면 $P(A_i \cap N_S) \le x_i\,P(N_S)$이다"라는 명제를 $H_k$라 하고, [[strong-induction|강한 귀납법]]으로 모든 $H_k$를 보인다.

$H_0$: $S = \emptyset$이면 $N_S = \Omega$이고 $P(N_S) = 1$이다. (크기)와 (1)에 의해 $P(A_i) \le x_i\,Q_{J_i} \le x_i$이다.

$k \ge 1$이고 $H_0, \dots, H_{k-1}$이 참이라 하자. $S \subseteq L$, $|S| = k$, $i \in L - S$를 잡고
$$
S_1 = S \cap J_i, \qquad S_2 = S - J_i
$$
로 두자.

첫째, $i \notin S$이므로 $S_2 \subseteq L - (J_i \cup \{i\})$이다. (독립)에 의해 $P(A_i \cap N_{S_2}) = P(A_i)\,P(N_{S_2})$이다. $S_2 = \emptyset$이면 이 등식은 $P(A_i) = P(A_i)$이다. $N_S \subseteq N_{S_2}$이고 $S_1 \subseteq J_i$이므로, (크기)와 (1)에 의해
$$
\begin{aligned}
P(A_i \cap N_S) &\le P(A_i \cap N_{S_2}) \\
&= P(A_i)\,P(N_{S_2}) \\
&\le x_i\,Q_{J_i}\,P(N_{S_2}) \\
&\le x_i\,Q_{S_1}\,P(N_{S_2})
\end{aligned}
$$
이다.

둘째, $Q_{S_1}\,P(N_{S_2}) \le P(N_S)$임을 보인다. $r = |S_1|$이라 하고 $S_1$의 원소를 $j_1, \dots, j_r$로 늘어놓자. $0 \le t \le r$인 정수 $t$에 대하여 $D_t = \{j_1, \dots, j_t\}$, $U_t = S_2 \cup D_t$로 두면 $U_0 = S_2$, $U_r = S$이다. $t$에 대한 귀납법으로 $P(N_{U_t}) \ge Q_{D_t}\,P(N_{S_2})$임을 보인다. $t = 0$이면 $Q_\emptyset = 1$이므로 등호가 성립한다. $t < r$이고 $t$에서 참이라 하자. $|U_t| = |S_2| + t < |S_2| + r = k$이고 $j_{t+1} \in L - U_t$이므로, $H_{|U_t|}$와 (가)와 (1)에 의해
$$
\begin{aligned}
P(N_{U_{t+1}}) &\ge (1 - x_{j_{t+1}})\,P(N_{U_t}) \\
&\ge (1 - x_{j_{t+1}})\,Q_{D_t}\,P(N_{S_2}) \\
&= Q_{D_{t+1}}\,P(N_{S_2})
\end{aligned}
$$
이다. $t = r$이면 보이려는 부등식이다. $S_1 = \emptyset$이면 $r = 0$이고, 이때 귀납 가정을 쓰지 않는다.

두 부등식을 이으면 $x_i \ge 0$이므로 $P(A_i \cap N_S) \le x_i\,P(N_S)$이다. 이것이 $H_k$이다.

**3의 증명.** $T - S$의 원소를 $S$에 하나씩 더해 가며 (2)와 (가)를 쓴다. 더한 원소의 개수에 대한 귀납법과 (1)에 의해 $P(N_T) \ge Q_{T - S}\,P(N_S)$이다. $P(N_\emptyset) = P(\Omega) = 1$이고 $Q_L = (1 - x_1) \cdots (1 - x_n)$이다.

**4의 증명.** 모든 $i$에서 $1 - x_i > 0$이면 유한 곱의 (5)와 (1)에 의해 $Q_L > 0$이므로 (3)에 의해 $P(N_L) > 0$이다. [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $P(\emptyset) = 0$이므로 $N_L$은 공집합이 아니다. $n = 0$이면 $N_L = \Omega$이고 $Q_L = 1$이다.
:::

## 예시와 반례

:::example[이웃한 두 번의 성공이 없을 확률]
성공 확률이 $1/3$인 베르누이 시행([[product-probability-space|곱 확률공간과 베르누이 시행]])을 $r$번 합시다($r \ge 2$). $n = r - 1$로 두고 $1 \le i \le n$에서 $A_i$를 $i$번째와 $i + 1$번째가 모두 성공인 사건이라 하면 $P(A_i) = 1/9$입니다. $A_i$는 $\{i, i + 1\}$의 좌표로 정해지므로, $|i - j| = 1$인 $j$들을 이웃으로 하면 [[independence-from-a-family-of-events|사건들의 모임 전체와 독립인 사건]]의 (4)에 의해 (독립)이 성립합니다. 모든 $x_i$를 $1/3$로 두면 이웃이 둘 이하이므로 $x_i\,Q_{J_i} \ge \frac{1}{3}\bigl(\frac{2}{3}\bigr)^2 = \frac{4}{27} \ge \frac{1}{9}$입니다. (3)에 의해 이웃한 두 번이 모두 성공인 곳이 없을 확률은 $(2/3)^{r-1}$ 이상입니다. $r = 4$이면 어림은 $8/27$, 약 $0.296$이고 실제 확률은 $20/27$, 약 $0.741$입니다. $r = 11$이면 확률 $1/9$을 $10$번 더한 값이 $1$을 넘으므로, 확률을 더하는 방법은 이런 경우가 있다는 것조차 알려 주지 못합니다.
:::

:::counterexample[하나씩 독립인 것만으로는 모자란 예]
공정한 동전 두 개를 던져 $A_1$을 첫째가 앞면인 사건, $A_2$를 둘째가 앞면인 사건, $A_3$을 두 면이 같은 사건이라 합시다. 어느 두 사건도 독립이고 확률은 모두 $1/2$입니다. 이웃을 모두 공집합으로, $x_i$를 모두 $1/2$로 두면 (크기)는 성립합니다. 그런데 $A_1$과 $A_2$가 일어나지 않으면 둘 다 뒷면이어서 $A_3$이 일어나므로 $P(N_L) = 0$이고, $(1 - x_1)(1 - x_2)(1 - x_3) = 1/8$보다 작습니다. $A_3$이 나머지 두 사건의 모임 전체와 독립이 아니어서 (독립)이 깨진 것입니다.
:::

:::counterexample[(크기)에서 이웃의 곱을 빼면 안 되는 예]
공정한 동전 하나를 던져 $A_1$을 앞면, $A_2$를 뒷면인 사건이라 하고 $J_1 = \{2\}$, $J_2 = \{1\}$로 두면 (독립)은 저절로 성립합니다. $x_1 = x_2 = 1/2$이면 $P(A_i) \le x_i$이지만 $P(A_i) \le x_i\,Q_{J_i} = 1/4$은 아닙니다. 둘 가운데 하나는 반드시 일어나므로 $P(N_L) = 0$이고, 결론의 $1/4$ 이상이라는 어림은 거짓입니다.
:::

## 역사와 맥락

Irfan Alam 의 글은 이 결과의 가장 단순한 꼴을 에르되시와 로바스가 집합족(hypergraph)의 색칠에 관한 결과를 증명하려고 처음 내놓았다고 적고 있습니다.

## 확인 질문

:::check[$J_i$가 모두 공집합이면 정리는 무엇을 말하는가?]
$Q_{J_i} = 1$이므로 $x_i = P(A_i)$로 둘 수 있고, (3)은 $P(N_L) \ge (1 - P(A_1)) \cdots (1 - P(A_n))$이 됩니다. $n \ge 1$이면 [[independence-from-a-family-of-events|사건들의 모임 전체와 독립인 사건]]의 (3)에 의해 사건들은 서로 독립이고, 실제로는 [[mutually-independent-events|여러 사건의 독립]]의 (4)에 의해 등호가 성립합니다.
:::

:::check[어떤 $x_i$가 $1$이면 (2)와 (3)은 여전히 참인가?]
참입니다. (2)는 $P(A_i \cap N_S) \le P(N_S)$라는 당연한 부등식이 되고, (3)의 둘째 식은 오른쪽이 $0$이 됩니다. 하지만 (4)는 쓸 수 없습니다. 예컨대 $n = 1$이고 $A_1 = \Omega$이면 $x_1 = 1$이어야 하고, $A_1$을 피할 수 없습니다.
:::
