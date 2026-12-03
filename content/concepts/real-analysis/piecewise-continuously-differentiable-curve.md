---
title: 조각마다 연속미분가능한 곡선
title_en: Piecewise Continuously Differentiable Curves
aliases: [조각마다 연속미분가능, 조각 곡선열, piecewise continuously differentiable curve, piecewise smooth curve]
kind: definition
field: real-analysis
msc: ["26B05", "26B15"]
level: undergrad
summary: "곡선 γ : [a, b] → ℝⁿ 과 [a, b] 의 분할 P 에 대하여, P 의 작은 구간마다 γ 의 제한이 연속미분가능할 때 γ 를 P 에 대해 조각마다 연속미분가능하다고 하고, 그 제한들의 곡선열 γ_P 를 정한다. 연속을 가정하지 않아도 γ 는 연속이고, γ_P 는 γ(a) 에서 γ(b) 로 가는 곡선열이며 상이 γ([a, b]) 이다. 연속미분가능한 곡선은 모든 분할에 대해 조각마다 연속미분가능하고, 분할을 세분해도 조각마다 연속미분가능하며, 점 하나를 더한 분할의 곡선열을 명시적으로 적는다."
requires: [function, prime-number, adding-or-removing-an-element, finite-set, image-and-preimage, interval, real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, partition-of-an-interval, refinement-of-a-partition, euclidean-metric-on-rn, continuous-map, continuity-in-metric-spaces, curves-and-mean-value-inequality, curve-on-a-closed-interval, chain-of-curves]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2절 Path integrals, 9.2.1소절 Definition 9.2.1 의 둘째 문단과 Example 9.2.2 (p.71), Example 9.2.2 뒤 문단 (pp.71–72); 9.2.2소절 Definition 9.2.9 의 둘째 문단과 Proposition 9.2.10 (pp.74–75); 9.2.4소절 Exercise 9.2.1, 9.2.3 (pp.80–81)"
    checked: original
    note: "출처 Definition 9.2.1 은 유한 개의 점 t_0 = a < t_1 < ⋯ < t_k = b 가 있어 모든 j 에서 제한 γ|[t_{j−1}, t_j] 가 매끄러운 경로(γ′ ≠ 0 인 연속미분가능)일 때 γ 를 조각마다 매끄러운 경로(piecewise smooth path)라 한다. 이 항목은 제한이 연속미분가능하기만 하면 되고(γ′ ≠ 0 을 요구하지 않는다), 점들을 [a, b] 의 분할 P(partition-of-an-interval)로 적는다. 출처는 Example 9.2.2 뒤 문단에서 이 정의가 연속을 함의한다고 적고 그것을 연습문제로 두며(Exercise 9.2.1, p.80), 이 항목은 연속을 정의에 넣지 않고 (1)에서 증명한다. 같은 문단은 일반 함수에 대해서는 여러 저자가 piecewise smooth 라는 말에 유한 개의 불연속을 허락하므로 이 책의 정의는 연속인 조각마다 매끄러운 함수를 정한 것이라 할 수 있다고 적는다. 반례 '열린 조각에서만 상수인 끊긴 함수'는 이 구별(조각마다의 조건이 닫힌 작은 구간에 대한 것이어서 불연속인 함수가 빠진다)을 다룬다. 출처는 적분을 정할 때 γ 가 t_1, …, t_{k−1} 에서 미분가능하지 않게 잡은 분할(Definition 9.2.9 의 둘째 문단)을 쓰고, 어떤 분할을 써도 된다는 것을 Proposition 9.2.10 과 그 증명인 Exercise 9.2.3 에 맡긴다. 이 항목은 그런 분할을 정하지 않고, 분할을 세분해도 조각마다 연속미분가능하다는 것((3))을 둔다. 예시 '단위 정사각형의 둘레를 한 함수로'는 출처 Example 9.2.2 의 γ : [0, 4] → ℝ² 와 같은 함수이고 분할 {0, 1, 2, 3, 4} 도 그 예와 같다. 반례 '이음매에서 미분가능하지 않은 곡선'은 같은 예의 문장(γ|[1,2] 와 γ|[0,1] 의 1 에서의 도함수가 (0, 1) 과 (1, 0) 으로 달라 γ′(1) 이 없고, 모서리에서 γ 는 미분가능하지 않다)과 같은 내용이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 길이 계산과 출처 정의를 표본 확인했다."
added: 2026-12-03
---

:::statement
닫힌구간은 [[interval]]의 것이고, $[a, b]$의 분할, 그 점, $i$번째 작은 구간은 [[partition-of-an-interval|구간의 분할]]의 것이며, 세분은 [[refinement-of-a-partition|분할의 세분]]의 것이다. 함수의 제한 $\gamma|_A$는 [[adding-or-removing-an-element]]의 것이다. $n$은 자연수이고, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 주며, 곡선은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이다. 연속미분가능한 곡선과 그 시작점, 끝점, 상은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 곡선열과 그 시작점, 끝점, 상, 닫힌 곡선열은 [[chain-of-curves|곡선열]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다.

**조각마다 연속미분가능한 곡선.** $a < b$인 실수 $a$, $b$와 곡선 $\gamma : [a, b] \to \mathbb{R}^n$, 점이 $x_0, \dots, x_m$인 $[a, b]$의 분할 $P$가 있다고 하자. $1 \le i \le m$인 모든 정수 $i$에서 제한 $\gamma|_{[x_{i-1}, x_i]}$가 $[x_{i-1}, x_i]$ 위의 연속미분가능한 곡선일 때, $\gamma$가 **$P$에 대해 조각마다 연속미분가능하다**(piecewise continuously differentiable with respect to $P$)고 한다. 이때 $1 \le i \le m$에서 $i$를 $\gamma|_{[x_{i-1}, x_i]}$로 보내는 함수를 $\gamma_P$로 쓴다. 곧
$$
\gamma_P = \bigl(\gamma|_{[x_0, x_1]}, \dots, \gamma|_{[x_{m-1}, x_m]}\bigr)
$$
이다. 어떤 분할 $P$에 대해 조각마다 연속미분가능한 곡선을 $[a, b]$ 위의 **조각마다 연속미분가능한 곡선**이라 한다. $\gamma$가 연속이라는 것은 정의에 넣지 않는다. $\gamma_P$의 아래첨자는 분할이고, 성분 함수 $\gamma_k$의 아래첨자(정수)와 다른 것이다.

다음이 성립한다. 아래에서 $\gamma : [a, b] \to \mathbb{R}^n$은 곡선이고 $P$는 점이 $x_0, \dots, x_m$인 $[a, b]$의 분할이다.

1. (곡선열과 연속) $\gamma$가 $P$에 대해 조각마다 연속미분가능하면 $\gamma_P$는 $\gamma(a)$에서 $\gamma(b)$로 가는 곡선열이고, 그 상은 $\gamma([a, b])$이다. $\gamma_P$가 닫힌 곡선열인 것은 정확히 $\gamma(a) = \gamma(b)$일 때이다. 또 $\gamma$는 연속이다.
2. (연속미분가능한 곡선) $\gamma$가 $[a, b]$ 위의 연속미분가능한 곡선이면 $\gamma$는 $[a, b]$의 모든 분할에 대해 조각마다 연속미분가능하고, $\gamma_{\{a, b\}} = (\gamma)$이다. 거꾸로 $\gamma$가 $\{a, b\}$에 대해 조각마다 연속미분가능하면 $\gamma$는 연속미분가능한 곡선이다.
3. (세분) $\gamma$가 $P$에 대해 조각마다 연속미분가능하다고 하자.
   - (i) (점 하나 더하기) $y \in [a, b] - P$이고 $x_{k-1} < y < x_k$라 하자([[refinement-of-a-partition|분할의 세분]]의 (3)의 (i)의 $k$). 그러면 $\gamma$는 $P \cup \{y\}$에 대해 조각마다 연속미분가능하고, $\gamma_{P \cup \{y\}}$는 $\gamma_P$의 $k$번째 곡선 $\gamma|_{[x_{k-1}, x_k]}$ 자리에 두 곡선 $\gamma|_{[x_{k-1}, y]}$, $\gamma|_{[y, x_k]}$를 차례로 넣은 곡선열
      $$
      \begin{aligned}
      \bigl(&\gamma|_{[x_0, x_1]}, \dots, \gamma|_{[x_{k-2}, x_{k-1}]}, \\
      &\gamma|_{[x_{k-1}, y]}, \gamma|_{[y, x_k]}, \\
      &\gamma|_{[x_k, x_{k+1}]}, \dots, \gamma|_{[x_{m-1}, x_m]}\bigr)
      \end{aligned}
      $$
      이다. 곧 $1 \le i \le k - 1$이면 그 $i$번째 곡선은 $\gamma_P$의 $i$번째 곡선이고, $k$번째와 $(k + 1)$번째 곡선은 $\gamma|_{[x_{k-1}, y]}$와 $\gamma|_{[y, x_k]}$이며, $k + 1 \le i \le m$이면 $(i + 1)$번째 곡선은 $\gamma_P$의 $i$번째 곡선이다. $\gamma|_{[x_{k-1}, y]}$와 $\gamma|_{[y, x_k]}$는 $\gamma_P$의 $k$번째 곡선을 $[x_{k-1}, y]$와 $[y, x_k]$로 제한한 것이다.
   - (ii) (세분) $Q$가 $P$의 세분이고 그 점이 $y_0, \dots, y_l$이면, $1 \le j \le l$인 모든 $j$에 대하여 $[y_{j-1}, y_j] \subseteq [x_{i-1}, x_i]$인 정수 $i$($1 \le i \le m$)가 있다. 그런 $i$에서 $\gamma_Q$의 $j$번째 곡선은 $\gamma_P$의 $i$번째 곡선을 $[y_{j-1}, y_j]$로 제한한 것이다. 따라서 $\gamma$는 $Q$에 대해 조각마다 연속미분가능하다.
:::

:::english
Closed intervals, partitions of $[a, b]$, their points and $i$-th subintervals, refinements, and restrictions are as before. $n$ is a natural number and $\mathbb{R}^n$ carries the Euclidean metric. Continuously differentiable curves and chains of curves are those of the previous entries.

**Piecewise continuously differentiable curves.** Let $a < b$, let $\gamma : [a, b] \to \mathbb{R}^n$ be a curve, and let $P$ be a partition of $[a, b]$ with points $x_0, \dots, x_m$. If every restriction $\gamma|_{[x_{i-1}, x_i]}$ ($1 \le i \le m$) is a continuously differentiable curve on $[x_{i-1}, x_i]$, then $\gamma$ is **piecewise continuously differentiable with respect to $P$**, and $\gamma_P = (\gamma|_{[x_0, x_1]}, \dots, \gamma|_{[x_{m-1}, x_m]})$. A curve that is piecewise continuously differentiable with respect to some partition is a **piecewise continuously differentiable curve** on $[a, b]$. Continuity of $\gamma$ is not part of the definition. The subscript of $\gamma_P$ is a partition, not the integer index of a component function $\gamma_k$.

The following hold, where $\gamma : [a, b] \to \mathbb{R}^n$ is a curve and $P$ is a partition of $[a, b]$ with points $x_0, \dots, x_m$.

1. (Chain and continuity) If $\gamma$ is piecewise continuously differentiable with respect to $P$, then $\gamma_P$ is a chain of curves from $\gamma(a)$ to $\gamma(b)$ with image $\gamma([a, b])$; it is closed exactly when $\gamma(a) = \gamma(b)$. Moreover $\gamma$ is continuous.
2. (Continuously differentiable curves) A continuously differentiable curve on $[a, b]$ is piecewise continuously differentiable with respect to every partition, and $\gamma_{\{a, b\}} = (\gamma)$. Conversely, if $\gamma$ is piecewise continuously differentiable with respect to $\{a, b\}$, then $\gamma$ is continuously differentiable.
3. (Refinement) Suppose $\gamma$ is piecewise continuously differentiable with respect to $P$. (i) (Adding one point) If $y \in [a, b] - P$ and $x_{k-1} < y < x_k$, then $\gamma$ is piecewise continuously differentiable with respect to $P \cup \{y\}$, and $\gamma_{P \cup \{y\}}$ is obtained from $\gamma_P$ by replacing its $k$-th curve $\gamma|_{[x_{k-1}, x_k]}$ with the two curves $\gamma|_{[x_{k-1}, y]}$, $\gamma|_{[y, x_k]}$ in this order. (ii) (Refinement) If $Q$ is a refinement of $P$ with points $y_0, \dots, y_l$, then for every $j$ there is $i$ with $[y_{j-1}, y_j] \subseteq [x_{i-1}, x_i]$, and for such $i$ the $j$-th curve of $\gamma_Q$ is the restriction of the $i$-th curve of $\gamma_P$ to $[y_{j-1}, y_j]$. Hence $\gamma$ is piecewise continuously differentiable with respect to $Q$.
:::

## 직관

정사각형의 둘레를 도는 점처럼 모서리에서 방향을 갑자기 바꾸는 움직임을 한 함수로 적으면 모서리에서 미분가능하지 않을 수 있습니다(아래 반례 '이음매에서 미분가능하지 않은 곡선'). 그러나 모서리와 모서리 사이의 조각마다는 연속미분가능합니다. 조각마다 연속미분가능한 곡선은 이런 함수이고, 이 강의에서는 그 조각들을 늘어놓은 곡선열 $\gamma_P$로 바꾸어 다룹니다. 그러면 곡선열에 대해 정한 것(길이, 선적분)을 그대로 쓸 수 있습니다.

정의에 연속을 넣지 않아도 되는 까닭은 이웃한 두 조각이 이음매의 점 $x_i$를 함께 가지기 때문입니다. 두 조각의 제한은 같은 함수 $\gamma$를 제한한 것이라 $x_i$에서 같은 값 $\gamma(x_i)$를 갖고, 둘 다 연속이므로 $\gamma$는 이음매에서도 끊기지 않습니다((1)). 그래서 $\gamma_P$는 저절로 곡선열이 됩니다.

분할을 고르는 방법은 여럿입니다. 연속미분가능한 곡선에서는 아무 분할이나 되고((2)), 조각마다 연속미분가능하게 하는 분할을 더 잘게 나누어도 됩니다((3)). 두 분할 $P$, $Q$에 대해 조각마다 연속미분가능하면 둘의 공통 세분 $P \cup Q$에 대해서도 그렇습니다(아래 확인 질문).

## 증명

:::idea
(1)의 연속은 한 점 $t$에서 따집니다. $t$가 분할의 점이 아니면 한 조각의 안쪽에 있고, 분할의 점이면 많아야 두 조각의 끝점입니다. 그 조각들의 연속에서 얻은 $\delta$와 이웃한 분할의 점까지의 거리 가운데 가장 작은 것을 잡습니다. (3)의 (ii)는 $Q$의 작은 구간의 가운데 점이 $P$의 어느 작은 구간 안쪽에 있는지 봅니다.
:::

:::hint
(3)의 (ii)에서 $u = (y_{j-1} + y_j)/2$로 두면 $y_{j-1} < u < y_j$입니다. $u$가 $P$의 원소이면 $Q$의 원소이기도 하므로 $Q$의 점 가운데 $y_{j-1}$과 $y_j$ 사이에 있는 것이 생깁니다.
:::

:::proof
"분할 (n)"은 [[partition-of-an-interval|구간의 분할]]의 번호, "세분 (n)"은 [[refinement-of-a-partition|분할의 세분]]의 번호, "곡선 (n)"은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 번호이다. 분할 (2)에 의해 $1 \le i \le m$이면 $x_{i-1} < x_i$이므로 $[x_{i-1}, x_i]$는 닫힌구간이고, $[a, b]$의 부분집합이다.

**1의 증명.** 곡선열: 각 $\gamma|_{[x_{i-1}, x_i]}$는 가정에 의해 연속미분가능한 곡선이고 시작점은 $\gamma(x_{i-1})$, 끝점은 $\gamma(x_i)$이다. $1 \le i < m$이면 $\gamma|_{[x_{i-1}, x_i]}$의 끝점 $\gamma(x_i)$는 $\gamma|_{[x_i, x_{i+1}]}$의 시작점이므로 $\gamma_P$는 곡선열이다. 분할 (1)에 의해 $x_0 = a$, $x_m = b$이므로 시작점은 $\gamma(a)$, 끝점은 $\gamma(b)$이다. 상: 각 $[x_{i-1}, x_i] \subseteq [a, b]$이므로 $\gamma_P$의 상은 $\gamma([a, b])$의 부분집합이다. 거꾸로 $t \in [a, b]$이면 분할 (3)의 (i)에 의해 $t \in [x_{i-1}, x_i]$인 $i$가 있으므로 $\gamma(t)$는 $\gamma|_{[x_{i-1}, x_i]}$의 상에 든다. 닫힌 곡선열의 조건은 정의에서 바로 나온다.

연속: [[continuity-in-metric-spaces|거리공간의 연속]]의 (2)에 의해, $[a, b]$의 모든 점 $t$와 모든 양수 $\varepsilon$에 대하여 "$s \in [a, b]$이고 $|s - t| < \delta$인 모든 $s$에서 $\lVert \gamma(s) - \gamma(t) \rVert < \varepsilon$"인 양수 $\delta$가 있음을 보이면 된다($[a, b]$의 거리는 $|s - t|$이고 $\mathbb{R}^n$의 거리는 $\lVert y - z \rVert$이다). 먼저 다음을 본다.

(가) $1 \le i \le m$이고 $t \in [x_{i-1}, x_i]$이면, 양수 $\delta_i$가 있어 $s \in [x_{i-1}, x_i]$이고 $|s - t| < \delta_i$인 모든 $s$에서 $\lVert \gamma(s) - \gamma(t) \rVert < \varepsilon$이다. 곡선 (1)에 의해 $\gamma|_{[x_{i-1}, x_i]}$는 연속이고, 거리공간의 연속의 (1)의 (c)를 그 함수와 점 $t$에 쓰면 된다.

이제 두 경우로 나눈다.

$t \notin P$인 경우. 분할 (3)의 (iii)에 의해 $x_{i-1} < t < x_i$인 $i$가 있다. (가)의 $\delta_i$를 잡고, 원소가 셋 이하인 유한집합 $\{\delta_i, t - x_{i-1}, x_i - t\}$의 최솟값을 $\delta$라 하자. 세 원소가 모두 양수이므로 [[maximum-of-finite-set|유한집합의 최댓값]]의 (1), (5)에 의해 $\delta$는 양수이고 세 원소 이하이다. $s \in [a, b]$이고 $|s - t| < \delta$이면 $x_{i-1} = t - (t - x_{i-1}) < s < t + (x_i - t) = x_i$이므로 $s \in [x_{i-1}, x_i]$이고, $|s - t| < \delta_i$이므로 (가)에 의해 $\lVert \gamma(s) - \gamma(t) \rVert < \varepsilon$이다.

$t \in P$인 경우. 분할 (1)에 의해 $t = x_j$인 정수 $j$($0 \le j \le m$)가 있다. 유한집합 $D$를 다음과 같이 정한다. $j \ge 1$이면 (가)를 $i = j$에 써서 $\delta_j$를 잡고 $\delta_j$와 $x_j - x_{j-1}$을 $D$에 넣는다. $j \le m - 1$이면 (가)를 $i = j + 1$에 써서 $\delta_{j+1}$을 잡고 $\delta_{j+1}$과 $x_{j+1} - x_j$를 $D$에 넣는다. $m \ge 1$이므로 두 조건 가운데 적어도 하나가 성립하고, $D$는 원소가 넷 이하인 양수의 집합으로 공집합이 아니다. $\delta = \min D$로 두면 위와 같이 $\delta$는 양수이고 $D$의 원소 이하이다. $s \in [a, b]$이고 $|s - t| < \delta$라 하자. $s = t$이면 $\lVert \gamma(s) - \gamma(t) \rVert = 0 < \varepsilon$이다. $s < t$이면 $a \le s < t = x_j$이므로 $x_j \ne a = x_0$이고 $j \ge 1$이다. 그러면 $x_{j-1} = t - (x_j - x_{j-1}) \le t - \delta < s < x_j$이므로 $s \in [x_{j-1}, x_j]$이고, $|s - t| < \delta \le \delta_j$이므로 (가)에 의해 $\lVert \gamma(s) - \gamma(t) \rVert < \varepsilon$이다. $s > t$이면 $x_j < s \le b = x_m$이므로 $j \le m - 1$이고, 같은 방식으로 $x_j < s < t + \delta \le x_{j+1}$이므로 $s \in [x_j, x_{j+1}]$이고 $|s - t| < \delta_{j+1}$이어서 (가)에 의해 같은 부등식이 성립한다. 따라서 $\gamma$는 연속이다.

**2의 증명.** $\gamma$가 연속미분가능한 곡선이고 $P$가 $[a, b]$의 분할이면, 각 $i$에서 $a \le x_{i-1} < x_i \le b$(분할 (1), (2))이므로 곡선 (5)에 의해 $\gamma|_{[x_{i-1}, x_i]}$는 연속미분가능한 곡선이다. 분할 (4)에 의해 $\{a, b\}$의 점은 $x_0 = a$, $x_1 = b$이고, $\gamma|_{[a, b]} = \gamma$이므로 $\gamma_{\{a, b\}} = (\gamma)$이다. 거꾸로 $\gamma$가 $\{a, b\}$에 대해 조각마다 연속미분가능하면 정의에 의해 $\gamma|_{[a, b]} = \gamma$가 연속미분가능한 곡선이다.

**3의 증명.** (ii)를 먼저 보인다. $1 \le j \le l$이라 하고 $u = (y_{j-1} + y_j)/2$로 두자. 분할 (2)에 의해 $y_{j-1} < y_j$이므로 [[order-properties-of-reals|실수의 순서 성질]]에 의해 $y_{j-1} < u < y_j$이고 $u \in [a, b]$이다. $u \in P$라 하면 $P \subseteq Q$이므로 $u \in Q$이고, 분할 (1)을 $Q$에 쓰면 $u = y_r$인 $r$이 있으며 $y_{j-1} < y_r < y_j$에서 $j - 1 < r < j$이다. [[prime-number|소수]]의 (Z1)에 의해 $j - 1 < r$이면 $j \le r$이므로 $r < j$와 함께 성립할 수 없다. 그러므로 그런 정수 $r$은 없고 $u \notin P$이다. 분할 (3)의 (iii)에 의해 $x_{i-1} < u < x_i$인 $i$가 있다. $x_{i-1} \in P \subseteq Q$이므로 분할 (1)에 의해 $x_{i-1} = y_r$인 $r$이 있고, $y_r < u < y_j$에서 $y_r < y_j$이므로 $r < j$, 곧 (Z1)에 의해 $r + 1 \le j$이므로 $r \le j - 1$이고 $x_{i-1} = y_r \le y_{j-1}$이다. 같은 방식으로 $x_i = y_{r'}$인 $r'$이 있고 $y_{j-1} < u < y_{r'}$에서 $j - 1 < r'$, 곧 (Z1)에 의해 $j \le r'$이며 $y_j \le x_i$이다. 따라서 $[y_{j-1}, y_j] \subseteq [x_{i-1}, x_i]$이다. 이런 $i$에서 $\gamma|_{[y_{j-1}, y_j]}$는 $\gamma|_{[x_{i-1}, x_i]}$를 $[y_{j-1}, y_j]$로 제한한 것과 같은 함수이고, 곡선 (5)를 $[x_{i-1}, x_i]$ 위의 연속미분가능한 곡선 $\gamma|_{[x_{i-1}, x_i]}$에 쓰면 연속미분가능한 곡선이다. 모든 $j$에서 그러므로 $\gamma$는 $Q$에 대해 조각마다 연속미분가능하다.

(i) 세분 (3)의 (ii)에 의해 $P \cup \{y\}$는 $P$의 세분이므로 (ii)에 의해 $\gamma$는 $P \cup \{y\}$에 대해 조각마다 연속미분가능하다. 세분 (3)의 (iii)에 의해 $P \cup \{y\}$의 작은 구간은 $1 \le i \le k - 1$이면 $i$번째가 $[x_{i-1}, x_i]$이고, $k$번째와 $(k + 1)$번째가 $[x_{k-1}, y]$와 $[y, x_k]$이며, $k + 1 \le i \le m$이면 $(i + 1)$번째가 $[x_{i-1}, x_i]$이다. $\gamma_{P \cup \{y\}}$의 각 곡선은 $\gamma$를 그 작은 구간으로 제한한 것이므로 진술의 곡선열과 같다. $[x_{k-1}, y]$와 $[y, x_k]$는 $[x_{k-1}, x_k]$의 부분집합이므로 마지막 문장도 성립한다. $\blacksquare$
:::

## 예시와 반례

:::example[단위 정사각형의 둘레를 한 함수로]
$\gamma : [0, 4] \to \mathbb{R}^2$를 $0 \le t \le 1$이면 $(t, 0)$, $1 < t \le 2$이면 $(1, t - 1)$, $2 < t \le 3$이면 $(3 - t, 1)$, $3 < t \le 4$이면 $(0, 4 - t)$로 정합시다. $P = \{0, 1, 2, 3, 4\}$의 작은 구간 $[1, 2]$로 제한한 것은 $t = 1$에서도 값이 $(1, 0) = (1, t - 1)$이므로 모든 점에서 $(1, t - 1)$이고, 연속미분가능합니다. 다른 세 조각도 같습니다. 그래서 $\gamma$는 $P$에 대해 조각마다 연속미분가능하고, $\gamma_P$의 상은 단위 정사각형의 네 변의 합집합입니다. $\gamma(0) = \gamma(4) = (0, 0)$이므로 $\gamma_P$는 닫힌 곡선열입니다.
:::

:::counterexample[이음매에서 미분가능하지 않은 곡선]
위의 $\gamma$는 $t = 1$에서 미분가능하지 않습니다. 첫째 성분이 $t \le 1$에서 $t$, $t \ge 1$에서 $1$이어서, $1$보다 작은 쪽에서 다가가는 차분몫은 $1$이고 큰 쪽에서 다가가는 차분몫은 $0$이기 때문입니다. 그래서 $\gamma$는 $[0, 4]$ 위의 연속미분가능한 곡선이 아니고, (2)의 마지막 문장에 의해 $\{0, 4\}$에 대해 조각마다 연속미분가능하지도 않습니다.
:::

:::counterexample[열린 조각에서만 상수인 끊긴 함수]
$0 \le t < 1$이면 $(0, 0)$, $1 \le t \le 2$이면 $(1, 0)$인 함수 $\beta : [0, 2] \to \mathbb{R}^2$를 봅시다. $\beta$는 $[0, 1)$ 위에서도 $[1, 2]$ 위에서도 상수입니다. 그러나 $0 \le s < 1$이면 $\lVert \beta(s) - \beta(1) \rVert = 1$이므로, $\varepsilon = 1/2$에 대하여 어떤 양수 $\delta$를 잡아도 $|s - 1| < \delta$인 $s \in [0, 1)$에서 거리가 $\varepsilon$보다 큽니다. 곧 $\beta$는 $1$에서 연속이 아니고, (1)에 의해 어떤 분할에 대해서도 조각마다 연속미분가능하지 않습니다. 정의는 닫힌 작은 구간으로 제한한 것을 묻기 때문입니다. 예컨대 분할 $\{0, 1, 2\}$의 작은 구간 $[0, 1]$로 제한한 $\beta|_{[0, 1]}$은 $1$에서 연속이 아닙니다.
:::

## 확인 질문

:::check[$\gamma$가 $P$에 대해 조각마다 연속미분가능하고 $Q$에 대해서도 그렇다면, $P \cup Q$에 대해서는?]
[[refinement-of-a-partition|분할의 세분]]의 (2)에 의해 $P \cup Q$는 $P$의 세분이므로 (3)의 (ii)에 의해 조각마다 연속미분가능합니다.
:::

:::check[$\gamma_P$의 곡선의 개수는?]
$P$의 점이 $x_0, \dots, x_m$이면 작은 구간이 $m$개이므로 $m$개, 곧 $P$의 원소의 개수보다 하나 적습니다.
:::
