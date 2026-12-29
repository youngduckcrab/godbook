---
title: 인수분해 정리
title_en: The Factorization Theorem
aliases: [피셔–네이만 인수분해 정리, 네이만 인수분해 정리, 충분통계량의 인수분해, factorization theorem, Neyman–Fisher factorization]
kind: theorem
field: statistics
msc: ["62B05"]
level: undergrad
summary: 이산형 통계모형에서 통계량이 충분통계량인 것은 정확히 확률 질량 함수가 두 인수로 갈라질 때이다. 한 인수는 모수와 통계량의 값만으로 정해지고 다른 인수는 모수와 상관없다. 이 판정으로 조건부 확률을 구하지 않고 식만 보고 충분통계량을 찾는다. 통계량의 값이 같은 두 점만 비교하는 판정도 함께 보인다.
requires: [statistical-model, sufficient-statistic, conditional-probability, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "9.2절 Main Theorems and Proofs, Theorem 9.5 (p.70, 증명은 p.71); 9.3절 Example 9.10, Example 9.12 (p.72), Example 9.13 (p.73); 10.3절, Example 10.13 (p.79)"
    checked: original
    note: "(1)이 Theorem 9.5 의 이산형 부분이고 증명의 뼈대도 같다. 출처의 증명은 조건부 확률 P(X = x | T = T(x)) 를 h(x) 로 쓰고, 이 항목은 모든 모수에서 T = T(x) 의 확률이 0 인 점에서 h(x) = 0 으로 정한다. 거꾸로의 방향에서 이 항목은 h 의 합이 양수이고 유한하다는 것을 따로 보인다. 출처는 연속형의 증명에 측도론의 도구가 필요하다고 적는다. 이 항목은 이산형만 다룬다. Example 9.12 는 연속인 균등분포 (0, θ) 에서 최댓값의 인수분해와, 지시함수를 빠뜨리는 실수를 다룬다. 이 항목의 예와 반례는 자연수 위의 균등 분포에서 같은 점을 본다. 예시 '베르누이 표본과 포아송 표본을 식만 보고 다시 보기'의 두 모형은 Example 9.10(p.72)과 Example 9.13 의 표(p.73)에도 있다. Example 10.13(p.79)은 일련번호의 최댓값으로 개수를 추정하는 문제를 비복원으로 뽑는 경우로 적으며, 예시 '1부터 θ 까지의 번호를 고르게 뽑기'와 같은 발상이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "4강 2절, Theorem 1 (p.3)과 그 뒤의 문단 (p.4)"
    checked: original
    note: "Theorem 1 도 같은 인수분해 정리이고 증명은 이산형에서 한다. 증명에서 조건부 확률을 h(x) 를 같은 값의 점들의 h 의 합으로 나눈 것으로 적으며, (3)과 같은 계산이다. p.4 는 충분통계량에 통계량을 덧붙여도 충분하다고 적고, (4)가 이것을 포함한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산형 통계모형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$, 통계량, $P_\theta$는 [[statistical-model|통계모형과 통계량]]의 것이고, 충분통계량과 공통 조건부 확률 $q_T(x \mid t)$는 [[sufficient-statistic|충분통계량]]의 것이다. 조건부 확률은 [[conditional-probability|조건부 확률]]의 것이고, $[0, \infty)$는 [[extended-nonnegative-reals]]의 것이며, $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set]]의 것이다. $(p_\theta)$는 이산형 통계모형이고 $T : \mathcal{X} \to S$는 통계량이다.

함수 $g : \Theta \times S \to [0, \infty)$와 $h : \mathcal{X} \to [0, \infty)$가 모든 $\theta \in \Theta$와 $x \in \mathcal{X}$에서
$$
p_\theta(x) = g(\theta, T(x))\,h(x)
$$
를 만족할 때, 순서쌍 $(g, h)$를 $T$에 대한 $(p_\theta)$의 **인수분해**(factorization)라 하자. $h$는 $\theta$와 상관없는 함수 하나이고, $g$는 $x$를 $T(x)$를 거쳐서만 쓴다.

다음이 성립한다.

1. (인수분해 정리) $T$가 충분통계량인 것은 정확히 $T$에 대한 $(p_\theta)$의 인수분해가 있을 때이다.
2. (정해진 인수분해) $T$가 충분통계량이면
   $$
   \begin{gathered}
   g(\theta, t) = P_\theta(T = t), \\
   h(x) = q_T(x \mid T(x))
   \end{gathered}
   $$
   로 정한 $(g, h)$는 인수분해이다.
3. (인수분해에서 조건부 확률 읽기) $(g, h)$가 $T$에 대한 $(p_\theta)$의 인수분해라 하고, $t \in S$마다 $\{T = t\}$ 위의 합 $H(t) = \sum_{y \in \{T = t\}} h(y) \in [0, \infty]$를 생각하자. $P_\theta(T = t) > 0$이면 $H(t)$는 양의 실수이고
   $$
   P_\theta(T = t) = g(\theta, t)\,H(t)
   $$
   이며, $T(x) = t$인 모든 $x$에서 $P_\theta(\{x\} \mid T = t) = h(x)/H(t)$이다.
4. (더 자세한 통계량) $U : \mathcal{X} \to S'$이 통계량이고 함수 $r : S' \to S$가 있어 $T = r \circ U$라 하자. $T$가 충분통계량이면 $U$도 충분통계량이다.
5. (두 점의 비교) $T$가 충분통계량인 것은 정확히 $T(x) = T(y)$인 모든 $x, y \in \mathcal{X}$와 모든 $\theta, \theta' \in \Theta$에서
   $$
   p_\theta(x)\,p_{\theta'}(y) = p_{\theta'}(x)\,p_\theta(y)
   $$
   일 때이다.
:::

:::english
Statistical models of discrete type, the parameter space $\Theta$, the sample space $\mathcal{X}$, statistics and $P_\theta$ are those of the entry on statistical models, and sufficient statistics and the common conditional probability $q_T(x \mid t)$ are those of the entry on sufficient statistics. Conditional probability, $[0, \infty)$, and sums of nonnegative terms are those of the corresponding entries. Let $(p_\theta)$ be a statistical model of discrete type and $T : \mathcal{X} \to S$ a statistic.

If functions $g : \Theta \times S \to [0, \infty)$ and $h : \mathcal{X} \to [0, \infty)$ satisfy
$$
p_\theta(x) = g(\theta, T(x))\,h(x)
$$
for all $\theta \in \Theta$ and $x \in \mathcal{X}$, call the pair $(g, h)$ a **factorization** of $(p_\theta)$ with respect to $T$. Here $h$ is one function independent of $\theta$, and $g$ uses $x$ only through $T(x)$.

The following hold.

1. (Factorization theorem) $T$ is a sufficient statistic exactly when there is a factorization of $(p_\theta)$ with respect to $T$.
2. (A definite factorization) If $T$ is a sufficient statistic, then the pair $(g, h)$ given by
   $$
   \begin{gathered}
   g(\theta, t) = P_\theta(T = t), \\
   h(x) = q_T(x \mid T(x))
   \end{gathered}
   $$
   is a factorization.
3. (Reading the conditional probability from a factorization) Let $(g, h)$ be a factorization of $(p_\theta)$ with respect to $T$, and for $t \in S$ consider the sum $H(t) = \sum_{y \in \{T = t\}} h(y) \in [0, \infty]$ over $\{T = t\}$. If $P_\theta(T = t) > 0$, then $H(t)$ is a positive real number,
   $$
   P_\theta(T = t) = g(\theta, t)\,H(t),
   $$
   and $P_\theta(\{x\} \mid T = t) = h(x)/H(t)$ for every $x$ with $T(x) = t$.
4. (Finer statistics) Let $U : \mathcal{X} \to S'$ be a statistic and suppose $T = r \circ U$ for some function $r : S' \to S$. If $T$ is a sufficient statistic, so is $U$.
5. (Comparing two points) $T$ is a sufficient statistic exactly when
   $$
   p_\theta(x)\,p_{\theta'}(y) = p_{\theta'}(x)\,p_\theta(y)
   $$
   for all $x, y \in \mathcal{X}$ with $T(x) = T(y)$ and all $\theta, \theta' \in \Theta$.
:::

## 직관

충분통계량의 정의를 그대로 확인하려면 $T$의 분포를 구하고 조건부 확률을 셈해야 합니다. 인수분해 정리는 그 수고를 덜어 줍니다. $p_\theta(x)$의 식을 놓고 $\theta$가 들어 있는 부분을 한쪽으로 모읍니다. 그 부분이 $x$를 $T(x)$를 거쳐서만 쓰면 $T$는 충분합니다.

왜 그럴까요? $T(x) = t$인 점들만 모아 보면 $g(\theta, t)$는 모두에게 같은 수입니다. 조건부 확률은 이 조각 안에서 확률을 비율로 바꾼 것이므로 공통 인수 $g(\theta, t)$가 약분되고 $h$만 남습니다. (3)이 이 계산입니다.

(5)는 같은 말을 인수분해 없이 합니다. 한 조각에 든 두 점 $x$, $y$의 확률의 비 $p_\theta(x) : p_\theta(y)$가 $\theta$에 따라 바뀌지 않는다는 것입니다. 비를 분수로 쓰면 분모가 $0$일 수 있어서 곱한 꼴로 적었습니다.

## 증명

:::idea
한쪽 방향은 공통 조건부 확률의 성질 $p_\theta(x) = P_\theta(T = T(x))\,q_T(x \mid T(x))$가 이미 인수분해라는 것입니다. 다른 방향은 조각 $\{T = t\}$ 위에서 $p_\theta$를 더해 공통 인수를 밖으로 꺼냅니다.
:::

:::hint[힌트 1]
충분통계량일 때 $p_\theta(x)$를 "$T$의 값이 $T(x)$일 확률"과 "그때 $x$일 조건부 확률"의 곱으로 써 보세요. 어느 쪽에 $\theta$가 남나요?
:::

:::hint[힌트 2]
인수분해가 있을 때 $P_\theta(T = t)$를 $\{T = t\}$ 위의 합으로 쓰세요. 이 집합 위에서 $g(\theta, T(y))$는 어떤 수인가요?
:::

:::hint[힌트 3]
$P_\theta(T = t) = g(\theta, t)H(t)$가 양의 실수라는 것에서, $H(t)$가 $0$도 $\infty$도 아니라는 것을 끌어내세요. 그러면 $h(x)/H(t)$를 쓸 수 있습니다.
:::

:::proof
**2의 증명.** $g$와 $h$의 값은 $0$ 이상인 실수이다. [[sufficient-statistic|충분통계량]]의 (2)의 (iii)에 의해 모든 $\theta$와 $x$에서 $p_\theta(x) = P_\theta(T = T(x))\,q_T(x \mid T(x)) = g(\theta, T(x))\,h(x)$이다.

**3의 증명.** $\theta \in \Theta$와 $t \in S$를 잡자. $\{T = t\}$의 모든 점 $y$에서 $p_\theta(y) = g(\theta, t)\,h(y)$이므로 [[sum-of-nonnegative-terms-over-a-set]]의 (4)에 의해 $[0, \infty]$에서
$$
\begin{aligned}
P_\theta(T = t) &= \sum_{y \in \{T = t\}} g(\theta, t)\,h(y) \\
&= g(\theta, t)\,H(t)
\end{aligned}
$$
이다. 이제 $P_\theta(T = t) > 0$이라 하자. $H(t) = 0$이면 오른쪽이 $0$이므로 $H(t) \ne 0$이고, 같은 까닭으로 $g(\theta, t) > 0$이다. $H(t) = \infty$이면 오른쪽이 $\infty$인데 왼쪽은 실수이므로 $H(t)$는 실수이다. $T(x) = t$이면
$$
\begin{aligned}
P_\theta(\{x\} \mid T = t) &= \frac{p_\theta(x)}{P_\theta(T = t)} \\
&= \frac{g(\theta, t)\,h(x)}{g(\theta, t)\,H(t)} \\
&= \frac{h(x)}{H(t)}
\end{aligned}
$$
이다.

**1의 증명.** $T$가 충분통계량이면 (2)에 의해 인수분해가 있다. 거꾸로 인수분해 $(g, h)$가 있다고 하고 $t \in S$, $x \in \mathcal{X}$라 하자. $P_\theta(T = t) > 0$인 모든 $\theta$에서, $T(x) = t$이면 (3)에 의해 $P_\theta(\{x\} \mid T = t) = h(x)/H(t)$이고 $T(x) \ne t$이면 [[conditional-probability|조건부 확률]]의 (2)에 의해 $P_\theta(\{x\} \mid T = t) = 0$이다. 두 값에 모두 $\theta$가 나오지 않으므로 $T$는 충분통계량이다.

**4의 증명.** (1)에 의해 $T$에 대한 인수분해 $(g, h)$가 있다. $\theta \in \Theta$, $u \in S'$에서 $g'(\theta, u) = g(\theta, r(u))$로 정하면 모든 $\theta$와 $x$에서 $p_\theta(x) = g(\theta, r(U(x)))\,h(x) = g'(\theta, U(x))\,h(x)$이다. 따라서 $(g', h)$는 $U$에 대한 인수분해이고, (1)에 의해 $U$는 충분통계량이다.

**5의 증명.** $T$가 충분통계량이라 하고 (1)의 인수분해 $(g, h)$를 쓰자. $T(x) = T(y) = t$이면 식의 두 쪽은 모두 $g(\theta, t)\,g(\theta', t)\,h(x)\,h(y)$이다.

거꾸로 (5)의 식이 늘 성립한다고 하고 $x \in \mathcal{X}$, $\theta, \theta' \in \Theta$를 잡자. 식의 두 쪽을 $T(y) = T(x)$인 모든 $y$에 걸쳐 더하면 [[sum-of-nonnegative-terms-over-a-set]]의 (4)에 의해
$$
\begin{aligned}
&p_\theta(x)\,P_{\theta'}(T = T(x)) \\
&\quad = p_{\theta'}(x)\,P_\theta(T = T(x))
\end{aligned}
$$
이다. 충분통계량의 (1)에 의해 $T$는 충분통계량이다.
:::

## 예시와 반례

:::example[베르누이 표본과 포아송 표본을 식만 보고 다시 보기]
성공 확률이 $\theta$인 베르누이 표본에서 $k(x) = x(1) + \cdots + x(n)$이라 하면
$$
p_\theta^{(n)}(x) = \theta^{k(x)}(1 - \theta)^{n - k(x)} \cdot 1
$$
입니다. $t \in \{0, \dots, n\}$에서 $g(\theta, t) = \theta^t(1 - \theta)^{n-t}$, $h(x) = 1$로 두면 인수분해이므로 $k$는 충분합니다. $H(t)$는 성공 횟수가 $t$인 점의 개수 $C(n, t)$이고, (3)은 조건부 확률이 $1/C(n, t)$라고 말합니다.

모수가 $\theta$인 포아송 표본에서는 $R(x) = x(1) + \cdots + x(n)$으로 두어
$$
\begin{aligned}
p_\theta^{(n)}(x) = {}&\exp(-n\theta)\,\theta^{R(x)} \\
&\cdot \frac{1}{x(1)! \cdots x(n)!}
\end{aligned}
$$
입니다. 첫 줄이 $g(\theta, R(x))$, 둘째 줄이 $h(x)$입니다. $R$의 분포를 몰라도 $R$가 충분하다는 것을 알 수 있습니다.
:::

:::example[1부터 θ 까지의 번호를 고르게 뽑기]
$1$번부터 $\theta$번까지 번호표가 있는데 $\theta$를 모른다고 합시다. $\Theta = \mathcal{X} = \mathbb{N}$이고, $x \le \theta$이면 $p_\theta(x) = 1/\theta$, $x > \theta$이면 $p_\theta(x) = 0$입니다. 크기 $n$인 표본에서 $M(x)$를 $x(1), \dots, x(n)$ 가운데 가장 큰 수라 합시다. 모든 $x(i)$가 $\theta$ 이하인 것은 정확히 $M(x) \le \theta$일 때이므로
$$
p_\theta^{(n)}(x) =
\begin{cases}
(1/\theta)^n & (M(x) \le \theta) \\
0 & (M(x) > \theta)
\end{cases}
$$
입니다. 오른쪽은 $\theta$와 $M(x)$만으로 정해지므로 $h(x) = 1$로 두어 인수분해가 됩니다. 가장 큰 번호 $M$은 충분통계량입니다.

여기서 $h$의 $\mathcal{X}^n$ 전체 위의 합은 $\infty$입니다. 그래도 (3)의 $H(t)$는 최댓값이 $t$인 점의 개수 $t^n - (t - 1)^n$이어서 유한합니다.
:::

:::counterexample[확률이 0 인 곳을 적지 않은 인수분해]
위의 예에서 $p_\theta^{(n)}(x) = (1/\theta)^n$이라고만 쓰면, $x$가 식에 없으므로 $g(\theta, t) = (1/\theta)^n$, $h(x) = 1$이고 값이 늘 $0$인 통계량도 충분하다는 결론이 나옵니다. 이것은 틀렸습니다. 이 식은 $M(x) \le \theta$일 때만 맞기 때문입니다.

상수인 통계량이 충분하지 않다는 것은 (5)로 바로 보입니다. 모든 자리가 $1$인 점 $x$와 모든 자리가 $2$인 점 $y$, $\theta = 1$, $\theta' = 2$를 잡으면 $p_1^{(n)}(x)\,p_2^{(n)}(y) = (1/2)^n$이고, $p_1^{(n)}(y) = 0$이므로 $p_2^{(n)}(x)\,p_1^{(n)}(y) = 0$입니다. 인수분해의 식은 모든 $x$와 모든 $\theta$에서 맞아야 합니다.
:::

## 확인 질문

:::check[g 와 h 의 값이 음수여도 된다고 하면 (1)이 틀려지나요?]
아닙니다. $p_\theta(x) = g(\theta, T(x))\,h(x)$이고 $p_\theta(x) \ge 0$이면 $p_\theta(x) = |g(\theta, T(x))|\,|h(x)|$이므로, 절댓값을 취한 것이 이 항목의 뜻의 인수분해입니다.
:::

:::check[T 에 대한 인수분해는 하나뿐인가요?]
아닙니다. $(g, h)$가 인수분해이고 $c > 0$이면 $(cg, c^{-1}h)$도 인수분해입니다. 베르누이 표본에서는 (2)의 정해진 인수분해가 $h(x) = 1/C(n, k(x))$를 쓰지만, 위의 예는 $h(x) = 1$을 썼습니다. 어느 것을 쓰든 (3)의 $h(x)/H(t)$는 같습니다.
:::

:::check[U 가 충분통계량이고 T = r ∘ U 이면 T 도 충분한가요?]
그럴 수도 있고 아닐 수도 있습니다. (4)는 반대 방향입니다. $r$이 상수함수이면 $T$는 상수인 통계량이고, $p_\theta$가 모두 같지 않은 한 충분하지 않습니다. 정보를 버리면 충분함을 잃을 수 있습니다.
:::
