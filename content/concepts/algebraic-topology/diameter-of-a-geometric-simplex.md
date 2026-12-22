---
title: 볼록 껍질의 지름과 무게중심
title_en: Diameter and Barycenter of a Convex Hull
aliases: [기하적 단체의 지름, 단체의 지름, 유한집합의 무게중심, diameter of a simplex, barycenter of a finite set]
kind: lemma
proof: full
field: algebraic-topology
msc: ["55U10", "51M04"]
level: undergrad
summary: ℝⁿ 의 공집합이 아닌 유한집합 A 의 볼록 껍질은 지름이 A 의 지름, 곧 A 의 두 점 사이의 거리의 최댓값이다. A 의 원소가 k 개이면 A 의 무게중심에서 볼록 껍질의 점까지의 거리는 A 의 지름의 (k − 1)/k 배를 넘지 않고, 한쪽이 다른 쪽을 품는 두 부분집합의 무게중심 사이의 거리에도 같은 꼴의 부등식이 성립한다. A 는 기하적으로 독립이 아니어도 된다.
requires: [real-function-space, euclidean-metric-on-rn, norm-in-inner-product-space, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, maximum-of-finite-set, open-ball, convex-set, diameter, geometric-simplex]
sources:
  - ref: ivanov-alexander-sperner
    loc: "A.1. Barycentric subdivisions, 소제목 Barycentric subdivisions 의 첫째 Lemma, p. 48; 둘째 Lemma, p. 49"
    checked: original
    note: "p. 48 의 Lemma 는 ℝᵈ 의 n-단체 σ 의 꼭짓점이 w₀, …, wₙ 일 때 모든 x ∈ ℝᵈ 와 a ∈ σ 에서 |x − a| ≤ maxᵢ |x − wᵢ| 이고 σ 의 지름이 maxᵢ,ⱼ |wᵢ − wⱼ| 라는 것이다. 이 항목의 (1)과 (2)이다. 출처는 (1)을 볼록 결합에 삼각부등식을 써서 얻고, 이 항목은 닫힌 공이 볼록이라는 것으로 얻는다. (3)과 (4)는 출처에서 따로 떼어 진술하지 않고, 무게중심 세분의 단체의 지름이 원래 지름의 n/(n + 1) 배 이하라는 p. 49 의 Lemma 의 증명 안에 들어 있다. 거기서 출처는 꼭짓점 w₀, …, w_p 의 무게중심과 w₀, …, w_q (p ≤ q) 의 무게중심 사이의 거리를 q/(q + 1) 과 지름의 곱으로 어림한다. 출처는 꼭짓점과 무게중심의 차를 합으로 풀어 삼각부등식을 쓰고, 이 항목은 꼭짓점 하나를 뺀 집합의 무게중심으로 나타내 (2)를 쓴다. 출처는 단체, 곧 꼭짓점이 아핀 독립인 경우만 말하고 이 항목은 아무 유한집합에서 진술한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $x, y \in \mathbb{R}^n$ 사이의 거리는 $\lVert x - y \rVert$이고 $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|노름]]이다. 볼록 계수, 볼록 껍질 $\operatorname{conv} A$, 기하적 독립, 기하적 단체, 무게중심 좌표는 [[geometric-simplex|기하적 단체]]의 것이고, 유계와 지름 $\operatorname{diam}$은 [[diameter]]의 것이며, 최댓값 $\max$는 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다. $\mathbb{R}^n$의 원소의 합 $\sum_{a \in A} a$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]이다.

**유한집합의 무게중심.** $A \subseteq \mathbb{R}^n$이 공집합이 아닌 유한집합일 때
$$
b_A = \frac{1}{|A|} \sum_{a \in A} a \in \mathbb{R}^n
$$
를 $A$의 **무게중심**(barycenter)이라 한다. 모든 $a \in A$에서 값이 $1/|A|$인 함수는 $A$ 위의 볼록 계수이므로 $b_A \in \operatorname{conv} A$이다. $A$가 기하적으로 독립이면 $b_A$는 기하적 단체 $\operatorname{conv} A$의 점 가운데 무게중심 좌표가 모두 같은 점이고, 그런 점은 $b_A$ 하나뿐이다.

다음이 성립한다. 아래에서 $A$는 $\mathbb{R}^n$의 공집합이 아닌 유한집합이고, 기하적으로 독립이 아니어도 된다.

1. (볼록 껍질의 점까지의 거리) $x \in \mathbb{R}^n$이고 $y \in \operatorname{conv} A$이면
   $$
   \begin{aligned}
   &\lVert x - y \rVert \\
   &\quad \le \max\{\lVert x - a \rVert : a \in A\}
   \end{aligned}
   $$
   이다.
2. (볼록 껍질의 지름) $A$와 $\operatorname{conv} A$는 유계이고
   $$
   \begin{aligned}
   &\operatorname{diam} \operatorname{conv} A = \operatorname{diam} A \\
   &\quad = \max\{\lVert a - a' \rVert : a, a' \in A\}
   \end{aligned}
   $$
   이다. 특히 $|A| = 1$이면 이 수는 $0$이다.
3. (무게중심에서의 거리) 모든 $y \in \operatorname{conv} A$에서
   $$
   \lVert b_A - y \rVert \le \frac{|A| - 1}{|A|} \operatorname{diam} A
   $$
   이다.
4. (두 무게중심 사이의 거리) $B_0 \subseteq B \subseteq A$이고 $B_0 \ne \emptyset$이면
   $$
   \begin{aligned}
   \lVert b_{B_0} - b_B \rVert &\le \frac{|B| - 1}{|B|} \operatorname{diam} B \\
   &\le \frac{|A| - 1}{|A|} \operatorname{diam} A
   \end{aligned}
   $$
   이다. $m \ge 0$이 정수이고 $|B| \le m + 1$이면 $\lVert b_{B_0} - b_B \rVert \le \dfrac{m}{m + 1} \operatorname{diam} A$이다.
:::

:::english
Let $A$ be a nonempty finite subset of $\mathbb{R}^n$ with the Euclidean metric; $A$ need not be geometrically independent. The *barycenter* of $A$ is $b_A = |A|^{-1} \sum_{a \in A} a$, a point of the convex hull $\operatorname{conv} A$. (1) If $x \in \mathbb{R}^n$ and $y \in \operatorname{conv} A$, then $\lVert x - y \rVert \le \max\{\lVert x - a \rVert : a \in A\}$. (2) $A$ and $\operatorname{conv} A$ are bounded and $\operatorname{diam} \operatorname{conv} A = \operatorname{diam} A = \max\{\lVert a - a' \rVert : a, a' \in A\}$. (3) $\lVert b_A - y \rVert \le \frac{|A| - 1}{|A|} \operatorname{diam} A$ for every $y \in \operatorname{conv} A$. (4) If $\emptyset \ne B_0 \subseteq B \subseteq A$, then $\lVert b_{B_0} - b_B \rVert \le \frac{|B| - 1}{|B|} \operatorname{diam} B \le \frac{|A| - 1}{|A|} \operatorname{diam} A$; if moreover $|B| \le m + 1$ for an integer $m \ge 0$, then $\lVert b_{B_0} - b_B \rVert \le \frac{m}{m + 1} \operatorname{diam} A$.
:::

## 직관

삼각형 안의 두 점은 가장 긴 변보다 멀리 떨어질 수 없습니다. 한 점 $x$를 붙잡아 두고 삼각형 안에서 $x$로부터 가장 먼 점을 찾으면 꼭짓점 가운데에서 찾을 수 있기 때문입니다. $x$를 중심으로 꼭짓점을 모두 품는 닫힌 공을 그리면, 공이 볼록이므로 볼록 껍질 전체가 그 안에 듭니다. 이것이 (1)이고, 두 점에 한 번씩 쓰면 (2)입니다. 그래서 볼록 껍질의 지름은 유한 개의 거리만 재면 알 수 있습니다.

무게중심에서 재면 거리가 줄어듭니다. 원소가 $k$개인 $A$의 무게중심은, 꼭짓점 $a$에서 나머지 $k - 1$개의 무게중심으로 가는 선분을 $a$에서 재어 $(k - 1)/k$만큼 간 자리에 있습니다. 그 선분의 길이는 지름을 넘지 않으므로 $a$까지의 거리는 지름의 $(k - 1)/k$배를 넘지 않습니다. $k = 2$이면 절반이고, $k$가 크면 이 비율은 $1$에 가까워지지만 늘 $1$보다 작습니다.

## 증명

:::idea
(1)은 $x$를 중심으로 $A$를 품는 닫힌 공이 볼록이라는 것이다. (2)는 (1)을 두 번 쓴다. (3)은 (1)에 의해 $y = a \in A$일 때만 보면 되고, $b_A$를 $a$와 $b_{A - \{a\}}$의 볼록 결합으로 써서 (2)를 쓴다. (4)는 $A$ 대신 $B$에 쓴 (3)이다.
:::

:::hint
$k = |A| \ge 2$이고 $a \in A$일 때 $b_A$를 $a$와 $b_{A - \{a\}}$로 나타내 본다. $b_A - a$는 $b_{A - \{a\}} - a$의 몇 배인가?
:::

:::proof
*무게중심.* $k = |A| \ge 1$이라 하자. 모든 $a \in A$에서 값이 $1/k$인 함수는 값이 $0$ 이상이고 그 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)에 의해 $k \cdot (1/k) = 1$이므로 $A$ 위의 볼록 계수이다. 아벨군 값의 유한집합 위의 합의 (6)의 (ii)에 의해 $b_A = \sum_{a \in A} (1/k)\,a$이므로 $b_A \in \operatorname{conv} A$이다. $A$가 기하적으로 독립이면 $b_A$의 무게중심 좌표는 모두 $1/k$이다. 거꾸로 $\operatorname{conv} A$의 점의 무게중심 좌표가 모두 같은 수 $r$이면 합이 $1$이므로 $kr = 1$이고, 그 점은 $\sum_{a \in A} (1/k)\,a = b_A$이다.

**(1)** $A$가 공집합이 아닌 유한집합이므로 $\{\lVert x - a \rVert : a \in A\}$도 공집합이 아닌 유한집합이고, 유한집합의 최댓값과 최솟값의 (1)에 의해 최댓값 $M \ge 0$이 있다. $M = 0$이면 모든 $a \in A$에서 $\lVert x - a \rVert = 0$이므로 $a = x$이고, $A = \{x\}$이며 [[geometric-simplex|기하적 단체]]의 (1)의 (iii)에 의해 $\operatorname{conv} A = \{x\}$이다. 따라서 $y = x$이고 $\lVert x - y \rVert = 0 = M$이다. $M > 0$이면 $A$는 [[open-ball|닫힌 공]] $C(x, M)$의 부분집합이고, [[convex-set|볼록집합]]의 (3)에 의해 $C(x, M)$은 볼록이다. 기하적 단체의 (1)의 (ii)에 의해 $\operatorname{conv} A \subseteq C(x, M)$이므로 $\lVert x - y \rVert \le M$이다.

**(2)** $\delta = \max\{\lVert a - a' \rVert : a, a' \in A\}$로 두자. 이 집합은 공집합이 아닌 유한집합이므로 최댓값이 있다. $x, y \in \operatorname{conv} A$라 하자. $a \in A$이면 (1)을 $x$ 자리에 $a$, $y$ 자리에 $x$로 쓰면 $\lVert a - x \rVert \le \max\{\lVert a - a' \rVert : a' \in A\} \le \delta$이다. 이것이 모든 $a \in A$에서 성립하므로 다시 (1)에 의해 $\lVert x - y \rVert \le \max\{\lVert x - a \rVert : a \in A\} \le \delta$이다. 따라서 $\delta$는 $\operatorname{conv} A$의 두 점 사이의 거리의 상계이고, [[diameter|지름]]의 (1)과 (2)의 (iii)에 의해 $\operatorname{conv} A$는 유계이며 $\operatorname{diam} \operatorname{conv} A \le \delta$이다. 기하적 단체의 (1)의 (i)에 의해 $A \subseteq \operatorname{conv} A$이므로 지름의 (4)에 의해 $A$는 유계이고 $\operatorname{diam} A \le \operatorname{diam} \operatorname{conv} A$이다. $\delta = \lVert a - a' \rVert$인 $a, a' \in A$가 있으므로 지름의 (2)의 (ii)에 의해 $\delta \le \operatorname{diam} A$이다. 세 부등식에서 세 수가 모두 같다. $|A| = 1$이면 $\delta = 0$이다.

**(3)** $k = |A|$라 하자. (1)을 $x = b_A$에 쓰면, 모든 $a \in A$에서 $\lVert b_A - a \rVert \le ((k - 1)/k) \operatorname{diam} A$임을 보이면 된다. $k = 1$이면 $A = \{a\}$이고 $b_A = a$이므로 양변이 $0$이다. $k \ge 2$라 하고 $a \in A$를 잡아 $A' = A - \{a\}$로 두자. $A'$은 원소가 $k - 1 \ge 1$개인 유한집합이고, 아벨군 값의 유한집합 위의 합의 (7)의 (ii)와 (1)의 (iii)에 의해
$$
\begin{aligned}
b_A &= \frac{1}{k}\Bigl(a + \sum_{a' \in A'} a'\Bigr) \\
&= \frac{1}{k}\,a + \frac{k - 1}{k}\,b_{A'}
\end{aligned}
$$
이다. 따라서 $b_A - a = ((k - 1)/k)(b_{A'} - a)$이다. $b_{A'} \in \operatorname{conv} A' \subseteq \operatorname{conv} A$이고(기하적 단체의 (1)의 (ii)) $a \in \operatorname{conv} A$이므로 (2)와 지름의 (2)의 (ii)에 의해 $\lVert b_{A'} - a \rVert \le \operatorname{diam} A$이다. 노름의 (3)에 의해 원하는 부등식을 얻는다.

**(4)** $B$는 공집합이 아닌 유한집합이고, 기하적 단체의 (1)의 (ii)에 의해 $b_{B_0} \in \operatorname{conv} B_0 \subseteq \operatorname{conv} B$이다. (3)을 $A$ 대신 $B$, $y = b_{B_0}$에 쓰면 첫째 부등식이다. 정수 $1 \le j \le k$에서 $(j - 1)/j = 1 - 1/j \le 1 - 1/k = (k - 1)/k$이고, 지름의 (4)에 의해 $0 \le \operatorname{diam} B \le \operatorname{diam} A$이므로 $|B| \le |A|$에서 둘째 부등식이, $|B| \le m + 1$에서 마지막 부등식이 나온다.
:::

## 예시와 반례

:::example[직각이등변삼각형의 지름과 무게중심]
$\mathbb{R}^2$에서 $A = \{(0, 0), (2, 0), (0, 2)\}$라 합시다. 두 점 사이의 거리는 $2$, $2$, $2\sqrt{2}$이므로 (2)에 의해 삼각형 $\operatorname{conv} A$의 지름은 $2\sqrt{2}$입니다. 무게중심은 $b_A = (2/3, 2/3)$이고, $b_A$에서 $(0, 0)$까지의 거리는 $2\sqrt{2}/3$, 나머지 두 꼭짓점까지의 거리는 $2\sqrt{5}/3$입니다. (3)이 주는 한계는 $(2/3) \cdot 2\sqrt{2} = 4\sqrt{2}/3$이고, $(2\sqrt{5}/3)^2 = 20/9 < 32/9 = (4\sqrt{2}/3)^2$이므로 두 거리 모두 한계보다 작습니다.

$B = \{(2, 0), (0, 2)\}$, $B_0 = \{(2, 0)\}$이면 $b_B = (1, 1)$, $b_{B_0} = (2, 0)$이고 두 점 사이의 거리는 $\sqrt{2}$입니다. $|B| = 2$이고 $\operatorname{diam} B = 2\sqrt{2}$이므로 (4)의 첫째 부등식에서 등호가 성립합니다.
:::

:::example[한 직선 위의 세 점]
$\mathbb{R}^1$에서 좌표가 $0$, $1$, $2$인 세 점의 집합을 $A$라 합시다. $A$는 기하적으로 독립이 아닙니다. 좌표가 $1$인 점이 나머지 두 점의 볼록 결합이기 때문입니다. 그래도 (2)와 (3)은 성립합니다. $\operatorname{conv} A$는 좌표가 $0$ 이상 $2$ 이하인 점 전체이고 지름은 $2$입니다. $b_A$의 좌표는 $1$이고, $b_A$에서 $\operatorname{conv} A$의 점까지의 거리는 $1$을 넘지 않으므로 (3)의 한계 $(2/3) \cdot 2 = 4/3$보다 작습니다.
:::

:::counterexample[선분에서 한쪽 끝에 치우친 점]
(3)의 $b_A$를 $\operatorname{conv} A$의 다른 점으로 바꾸면 부등식이 깨질 수 있습니다. $\mathbb{R}^2$에서 $A = \{(0, 0), (1, 0)\}$이면 $\operatorname{diam} A = 1$이고 (3)의 한계는 $1/2$입니다. 점 $(1/4, 0) \in \operatorname{conv} A$에서 $(1, 0)$까지의 거리는 $3/4$이므로 $1/2$보다 큽니다.
:::

:::counterexample[서로 포함하지 않는 두 부분집합의 무게중심]
(4)의 가정 $B_0 \subseteq B$를 빼면 부등식이 깨질 수 있습니다. 위의 $A = \{(0, 0), (1, 0)\}$에서 $B_0 = \{(0, 0)\}$, $B = \{(1, 0)\}$으로 두면 $B_0 \not\subseteq B$입니다. $b_{B_0}$와 $b_B$ 사이의 거리는 $1$인데, (4)의 세 한계는 차례로 $0$, $1/2$, 그리고 $m = 0$일 때 $0$입니다.
:::

## 확인 질문

:::check[$|A| \ge 3$일 때 (3)에서 등호가 성립할 수 있는가?]
성립하지 않습니다. (1)에 의해 $\lVert b_A - y \rVert$는 $a \in A$에서의 $\lVert b_A - a \rVert$ 가운데 가장 큰 것을 넘지 않고 $A$는 유한집합이므로, 모든 $a \in A$에서 $\lVert b_A - a \rVert < ((k - 1)/k) \operatorname{diam} A$임을 보이면 됩니다. 여기서 $k = |A|$입니다.

(3)의 증명에서 $A' = A - \{a\}$이면 $\lVert b_A - a \rVert = ((k - 1)/k) \lVert b_{A'} - a \rVert$이므로 $\lVert b_{A'} - a \rVert < \operatorname{diam} A$이면 충분합니다. $a' \in A'$마다 [[norm-in-inner-product-space|노름]]의 (5)로 $\lVert a - a' \rVert^2 = \lVert (a - b_{A'}) + (b_{A'} - a') \rVert^2$을 펼쳐 더하면, $\sum_{a' \in A'} (b_{A'} - a')$이 영벡터이므로 내적의 항이 사라지고
$$
\begin{aligned}
&\sum_{a' \in A'} \lVert a - a' \rVert^2 \\
&\quad = (k - 1) \lVert a - b_{A'} \rVert^2 \\
&\qquad + \sum_{a' \in A'} \lVert b_{A'} - a' \rVert^2
\end{aligned}
$$
입니다. $A'$은 원소가 $2$개 이상이므로 $b_{A'}$과 다른 $a' \in A'$이 있고 마지막 합은 양수입니다. 왼쪽은 $(k - 1)(\operatorname{diam} A)^2$을 넘지 않으므로 $\lVert a - b_{A'} \rVert < \operatorname{diam} A$입니다.
:::

:::check[볼록 껍질이 같은 두 유한집합은 무게중심도 같은가?]
같지 않을 수 있습니다. $\mathbb{R}^1$에서 좌표가 $0$, $2$인 두 점의 집합과 좌표가 $0$, $1/2$, $2$인 세 점의 집합은 볼록 껍질이 같지만, 무게중심의 좌표는 각각 $1$과 $5/6$입니다. 그래서 $b_A$는 $\operatorname{conv} A$가 아니라 $A$로 정한 점입니다. $A$가 기하적으로 독립이면 기하적 단체의 (2)의 (iv)에 의해 꼭짓점 집합 $A$가 $\operatorname{conv} A$로 정해지므로, 기하적 단체에서는 무게중심이 도형으로 정해집니다.
:::
