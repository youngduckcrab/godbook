---
title: 최소충분통계량
title_en: Minimal Sufficient Statistics
aliases: [최소충분통계량, 최소 충분통계량, 최소충분성의 판정, 비례하는 표본점, minimal sufficient statistic, minimal sufficiency]
kind: theorem
field: statistics
msc: ["62B05"]
level: undergrad
summary: 모든 충분통계량의 함수로 쓸 수 있는 충분통계량을 최소충분통계량이라 한다. 이산형 통계모형에서 통계량이 최소충분인 것은 정확히 값이 같은 두 점의 확률이 모든 모수에서 같은 비로 비례하고 그 거꾸로도 성립할 때이다. 이 판정으로 최소충분통계량이 언제나 있고 일대일 대응을 빼면 하나뿐임을 보인다.
requires: [statistical-model, sufficient-statistic, image-and-preimage, equivalence-relation, equivalence-class, injective-surjective-bijective, binomial-distribution, poisson-distribution, factorization-theorem, equivalence-classes-equal-iff-related, function, power-of-a-real-number]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "9.1절 Definition 9.3 (p.70); 9.2절 Theorem 9.6, Theorem 9.7 (p.71); 9.3절 Example 9.13 (p.73); 9.7절 Exercise 9.2 (p.75)"
    checked: original
    note: "Definition 9.3 은 충분하고 다른 모든 충분통계량 U 에 대하여 T = h(U) 인 함수 h 가 있는 T 를 최소충분이라 한다. 이 항목은 어떤 모수에서도 확률이 양수가 아닌 점을 빼고 이 조건을 묻는다. 마지막 반례가 그 까닭을 보인다. Theorem 9.6 은 우도의 비가 모수와 상관없는 것과 T(x) = T(y) 가 같은 말이면 T 가 최소충분이라는 것이고, (4)의 한 방향이다. 출처의 증명은 T 의 값마다 대표 점을 하나씩 고르고, 'ignoring “almost sure” details' 라고 밝힌다. 이 항목은 대표를 고르지 않고, 비 대신 비례 상수로 관계를 정한다. Exercise 9.2 는 (θ, θ + 1) 위의 연속인 균등분포에서 최솟값과 최댓값의 쌍이 최소충분임을 보이게 한다. 이 항목의 '이웃한 세 정수 가운데 하나를 고르게 뽑기'는 이것을 정수로 옮긴 꼴이다. Theorem 9.7(p.71)은 지수족의 최소충분통계량이고 Example 9.13(p.73)은 분포마다 그것을 표로 적는다. (7)의 두 모형이 거기에 든다."
  - ref: kolesar-eco517-lecture-notes
    loc: "4강 2절, Example 4 (p.4); 3절, Definition 2, Theorem 2, Example 4 (continued), 각주 1 (p.5)"
    checked: original
    note: "Definition 2 와 Theorem 2 는 같은 정의와 판정이고, 증명은 확률이 양수라고 두고 값마다 점 하나를 고정한다. p.5 는 최소충분통계량의 일대일 함수도 최소충분이라고 적으며, (6)이 이것에 해당한다. 각주 1 은 최소충분통계량이 없는 경우가 있다고 적는다. (5)는 이산형에서는 언제나 있음을 보인다. Example 4 는 [θ, 1 + θ] 위의 연속인 균등분포이고 이 항목의 정수의 예와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산형 통계모형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$, 통계량, 표본의 모형은 [[statistical-model|통계모형과 통계량]]의 것이고, 충분통계량은 [[sufficient-statistic|충분통계량]]의 것이다. 상 $T(A)$는 [[image-and-preimage|상과 역상]]의 것이고, 동치관계와 동치류는 [[equivalence-relation|동치관계]]와 [[equivalence-class|동치류]]의 것이며, 단사와 전단사는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. $(p_\theta)$는 표본공간이 $\mathcal{X}$인 이산형 통계모형이고
$$
\begin{aligned}
\mathcal{X}_+ = \{&x \in \mathcal{X} : p_\theta(x) > 0\text{인} \\
&\theta \in \Theta\text{가 있다}\}
\end{aligned}
$$
로 둔다. $\mathcal{X}_+$에 들지 않는 점은 모든 모수에서 확률이 $0$이다.

**최소충분통계량.** 통계량 $T : \mathcal{X} \to S$가 **최소충분통계량**(minimal sufficient statistic)인 것은 정확히 $T$가 충분통계량이고, 모든 충분통계량 $U$와 $U(x) = U(y)$인 모든 $x, y \in \mathcal{X}_+$에서 $T(x) = T(y)$일 때이다.

**비례하는 점.** $x, y \in \mathcal{X}_+$에 대하여, 실수 $c > 0$이 있어 모든 $\theta \in \Theta$에서 $p_\theta(y) = c\,p_\theta(x)$일 때 $x \sim y$로 쓴다.

다음이 성립한다. $T : \mathcal{X} \to S$는 통계량이다.

1. (함수로 쓴 꼴) $T$가 충분통계량이라 하자. $T$가 최소충분통계량인 것은 정확히 모든 충분통계량 $U$마다, 모든 $x \in \mathcal{X}_+$에서 $T(x) = r(U(x))$인 함수 $r : U(\mathcal{X}_+) \to S$가 있을 때이다. 이때 그런 $r$는 하나뿐이다.
2. (비례하는 점) $\sim$은 $\mathcal{X}_+$ 위의 동치관계이다. $x \sim y$이면 정의의 $c$는 하나뿐이다. $x, y \in \mathcal{X}_+$에서 $x \sim y$인 것은 정확히 모든 $\theta, \theta' \in \Theta$에서 $p_\theta(x)\,p_{\theta'}(y) = p_{\theta'}(x)\,p_\theta(y)$일 때이다.
3. (충분통계량의 판정) $T$가 충분통계량인 것은 정확히 $T(x) = T(y)$인 모든 $x, y \in \mathcal{X}_+$에서 $x \sim y$일 때이다.
4. (최소충분통계량의 판정) $T$가 최소충분통계량인 것은 정확히 모든 $x, y \in \mathcal{X}_+$에서 $T(x) = T(y)$와 $x \sim y$가 같은 말일 때이다.
5. (존재) $x \in \mathcal{X}_+$에서의 값이 $\sim$에 대한 $x$의 동치류 $[x]$이고 $x \notin \mathcal{X}_+$에서의 값이 $\emptyset$인 통계량 $T_*$는 최소충분통계량이다. 곧 모든 이산형 통계모형에는 최소충분통계량이 있다.
6. (유일성) $T$가 최소충분통계량이라 하자. 통계량 $T' : \mathcal{X} \to S'$이 최소충분통계량인 것은 정확히 모든 $x \in \mathcal{X}_+$에서 $T'(x) = \rho(T(x))$인 전단사 $\rho : T(\mathcal{X}_+) \to T'(\mathcal{X}_+)$가 있을 때이다.
7. (베르누이 표본과 포아송 표본)
   - (i) $\Theta \subseteq [0, 1]$이 $0$보다 크고 $1$보다 작은 서로 다른 두 수를 원소로 가지면, 성공 확률이 $\theta$인 [[binomial-distribution|베르누이 분포]]의 크기 $n$인 표본의 모형에서 합 $x(1) + \cdots + x(n)$은 최소충분통계량이다.
   - (ii) $\Theta \subseteq [0, \infty)$가 서로 다른 두 양수를 원소로 가지면, 모수가 $\theta$인 [[poisson-distribution|포아송분포]]의 크기 $n$인 표본의 모형에서 합 $x(1) + \cdots + x(n)$은 최소충분통계량이다.
:::

:::english
Statistical models of discrete type, the parameter space $\Theta$, the sample space $\mathcal{X}$, statistics and the model of a sample are those of the entry on statistical models, and sufficient statistics are those of the entry on sufficient statistics. The image $T(A)$, equivalence relations, equivalence classes, injections and bijections are those of the corresponding entries. Let $(p_\theta)$ be a statistical model of discrete type with sample space $\mathcal{X}$, and let
$$
\begin{aligned}
\mathcal{X}_+ = \{&x \in \mathcal{X} : p_\theta(x) > 0 \\
&\text{for some } \theta \in \Theta\}.
\end{aligned}
$$
A point outside $\mathcal{X}_+$ has probability $0$ for every parameter.

**Minimal sufficient statistic.** A statistic $T : \mathcal{X} \to S$ is a **minimal sufficient statistic** exactly when $T$ is a sufficient statistic and, for every sufficient statistic $U$ and all $x, y \in \mathcal{X}_+$ with $U(x) = U(y)$, we have $T(x) = T(y)$.

**Proportional points.** For $x, y \in \mathcal{X}_+$ write $x \sim y$ if there is a real number $c > 0$ with $p_\theta(y) = c\,p_\theta(x)$ for all $\theta \in \Theta$.

The following hold. Here $T : \mathcal{X} \to S$ is a statistic.

1. (In terms of functions) Let $T$ be a sufficient statistic. Then $T$ is a minimal sufficient statistic exactly when for every sufficient statistic $U$ there is a function $r : U(\mathcal{X}_+) \to S$ with $T(x) = r(U(x))$ for all $x \in \mathcal{X}_+$. In that case there is only one such $r$.
2. (Proportional points) $\sim$ is an equivalence relation on $\mathcal{X}_+$. If $x \sim y$, the $c$ in the definition is unique. For $x, y \in \mathcal{X}_+$ we have $x \sim y$ exactly when $p_\theta(x)\,p_{\theta'}(y) = p_{\theta'}(x)\,p_\theta(y)$ for all $\theta, \theta' \in \Theta$.
3. (Criterion for sufficiency) $T$ is a sufficient statistic exactly when $x \sim y$ for all $x, y \in \mathcal{X}_+$ with $T(x) = T(y)$.
4. (Criterion for minimal sufficiency) $T$ is a minimal sufficient statistic exactly when, for all $x, y \in \mathcal{X}_+$, $T(x) = T(y)$ is equivalent to $x \sim y$.
5. (Existence) The statistic $T_*$ whose value at $x \in \mathcal{X}_+$ is the equivalence class $[x]$ of $x$ under $\sim$ and whose value at $x \notin \mathcal{X}_+$ is $\emptyset$ is a minimal sufficient statistic. Thus every statistical model of discrete type has a minimal sufficient statistic.
6. (Uniqueness) Let $T$ be a minimal sufficient statistic. A statistic $T' : \mathcal{X} \to S'$ is a minimal sufficient statistic exactly when there is a bijection $\rho : T(\mathcal{X}_+) \to T'(\mathcal{X}_+)$ with $T'(x) = \rho(T(x))$ for all $x \in \mathcal{X}_+$.
7. (Bernoulli and Poisson samples)
   - (i) If $\Theta \subseteq [0, 1]$ has two different elements greater than $0$ and less than $1$, then in the model of a sample of size $n$ from the Bernoulli distribution with success probability $\theta$ the sum $x(1) + \cdots + x(n)$ is a minimal sufficient statistic.
   - (ii) If $\Theta \subseteq [0, \infty)$ has two different positive elements, then in the model of a sample of size $n$ from the Poisson distribution with parameter $\theta$ the sum $x(1) + \cdots + x(n)$ is a minimal sufficient statistic.
:::

## 직관

충분통계량은 하나가 아닙니다. 표본 전체도 충분하고, 베르누이 표본에서는 첫 결과와 합의 쌍도, 합만도 충분합니다. 이 가운데 가장 많이 줄인 것은 합입니다. 최소충분통계량은 이렇게 더 줄이면 충분함을 잃는 지점까지 줄인 통계량입니다. 다른 어떤 충분통계량을 알아도 그것에서 계산할 수 있다는 것이 "가장 많이 줄였다"의 뜻입니다.

어디까지 줄일 수 있을까요? 두 점 $x$, $y$를 한 조각에 묶어도 되는 것은 확률의 비 $p_\theta(y) : p_\theta(x)$가 $\theta$에 따라 바뀌지 않을 때입니다. 바뀐다면 $x$와 $y$ 가운데 어느 것이 나왔는지가 $\theta$에 대해 무엇인가를 말해 주므로 묶을 수 없습니다. 그러니 묶을 수 있는 것을 모두 묶은 것이 최소충분통계량이고, 그것이 $T_*$입니다. (3)은 "묶은 점은 비례해야 한다", (4)는 "비례하는 점은 모두 묶어야 한다"를 더한 것입니다.

$\mathcal{X}_+$ 밖의 점은 어떤 모수에서도 나오지 않습니다. 그런 점에 통계량이 어떤 값을 주는지는 충분함과 상관없으므로, 비교에서 뺐습니다. 빼지 않으면 무엇이 잘못되는지는 마지막 반례에 있습니다.

## 증명

:::idea
충분통계량을 두 점의 비교로 판정하는 [[factorization-theorem|인수분해 정리]]의 (5)를 비례 관계 $\sim$의 말로 바꿉니다. 그러면 충분함은 "값이 같으면 비례한다"가 되고, 가장 거친 충분통계량은 비례하는 점을 모두 묶은 $T_*$입니다. 이것과 견주면 판정이 나옵니다.
:::

:::hint[힌트 1]
곱한 꼴의 등식에서 비례 상수를 만들어 보세요. $p_{\theta_0}(x) > 0$인 $\theta_0$에서 $p_{\theta_0}(y)$도 양수임을 먼저 보여야 합니다.
:::

:::hint[힌트 2]
$x \notin \mathcal{X}_+$이면 인수분해 정리의 (5)의 등식은 저절로 성립합니다. 그래서 충분함은 $\mathcal{X}_+$의 점만 보고 판정할 수 있습니다.
:::

:::hint[힌트 3]
(4)에서 $T$가 최소충분이면 $x \sim y$일 때 $T(x) = T(y)$임을 보이려면, 비례하는 점을 모두 묶은 $T_*$가 충분통계량이라는 것을 쓰세요.
:::

:::proof
**2의 증명.** $c = 1$로 두면 $x \sim x$이다. $p_\theta(y) = c\,p_\theta(x)$가 모든 $\theta$에서 성립하면 $p_\theta(x) = c^{-1}\,p_\theta(y)$이고, 이에 더해 $p_\theta(z) = c'\,p_\theta(y)$이면 $p_\theta(z) = c'c\,p_\theta(x)$이다. 따라서 $\sim$은 동치관계이다. $x \in \mathcal{X}_+$이므로 $p_{\theta_0}(x) > 0$인 $\theta_0 \in \Theta$가 있고, $c = p_{\theta_0}(y)/p_{\theta_0}(x)$이어야 하므로 $c$는 하나뿐이다.

$x \sim y$이면 $p_\theta(x)\,p_{\theta'}(y)$와 $p_{\theta'}(x)\,p_\theta(y)$는 모두 $c\,p_\theta(x)\,p_{\theta'}(x)$이다. 거꾸로 등식이 모든 $\theta$, $\theta'$에서 성립한다고 하자. $p_{\theta_0}(x) > 0$인 $\theta_0$과 $p_{\theta_1}(y) > 0$인 $\theta_1$이 있다. 등식에 의해
$$
\begin{aligned}
&p_{\theta_1}(x)\,p_{\theta_0}(y) \\
&\quad = p_{\theta_0}(x)\,p_{\theta_1}(y) > 0
\end{aligned}
$$
이므로 $p_{\theta_0}(y) > 0$이다. $c = p_{\theta_0}(y)/p_{\theta_0}(x)$는 양수이고, 모든 $\theta$에서 $p_\theta(x)\,p_{\theta_0}(y) = p_{\theta_0}(x)\,p_\theta(y)$를 $p_{\theta_0}(x)$로 나누면 $p_\theta(y) = c\,p_\theta(x)$이다. 곧 $x \sim y$이다.

**3의 증명.** [[factorization-theorem|인수분해 정리]]의 (5)에 의해 $T$가 충분통계량인 것은 정확히 $T(x) = T(y)$인 모든 $x, y \in \mathcal{X}$와 모든 $\theta$, $\theta'$에서 $p_\theta(x)\,p_{\theta'}(y) = p_{\theta'}(x)\,p_\theta(y)$일 때이다. $x$와 $y$ 가운데 하나가 $\mathcal{X}_+$에 들지 않으면 두 쪽이 모두 $0$이므로, 이 조건은 $x, y \in \mathcal{X}_+$에서만 확인하면 된다. (2)에 의해 그때 이 조건은 $x \sim y$이다.

**5의 증명의 첫 부분.** $T_*$가 충분통계량임을 보인다. $\mathcal{X}_+$의 두 점에서 $[x] = [y]$이면 [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]에 의해 $x \sim y$이므로 (3)에 의해 $T_*$는 충분통계량이다.

**4의 증명.** 모든 $x, y \in \mathcal{X}_+$에서 $T(x) = T(y)$와 $x \sim y$가 같은 말이라 하자. (3)에 의해 $T$는 충분통계량이다. $U$가 충분통계량이고 $x, y \in \mathcal{X}_+$, $U(x) = U(y)$이면 (3)에 의해 $x \sim y$이고, 따라서 $T(x) = T(y)$이다. 곧 $T$는 최소충분통계량이다.

거꾸로 $T$가 최소충분통계량이고 $x, y \in \mathcal{X}_+$라 하자. $T$는 충분통계량이므로 $T(x) = T(y)$이면 (3)에 의해 $x \sim y$이다. $x \sim y$이면 $T_*(x) = T_*(y)$이고, $T_*$가 충분통계량이므로 최소충분통계량의 정의에 의해 $T(x) = T(y)$이다.

**5의 증명의 끝.** 모든 $x, y \in \mathcal{X}_+$에서 $T_*(x) = T_*(y)$와 $x \sim y$가 같은 말이므로 (4)에 의해 $T_*$는 최소충분통계량이다.

**1의 증명.** $U$를 충분통계량이라 하자. $T = r \circ U$가 $\mathcal{X}_+$에서 성립하는 $r$가 있으면, $U(x) = U(y)$인 $x, y \in \mathcal{X}_+$에서 $T(x) = r(U(x)) = r(U(y)) = T(y)$이다. 거꾸로 $U(x) = U(y)$인 모든 $x, y \in \mathcal{X}_+$에서 $T(x) = T(y)$라 하자. 관계
$$
r = \{(U(x), T(x)) : x \in \mathcal{X}_+\}
$$
를 생각하면, $U(\mathcal{X}_+)$의 원소마다 그것을 첫째 성분으로 하는 순서쌍이 있고, 첫째 성분이 같은 두 순서쌍은 가정에 의해 둘째 성분도 같다. 따라서 $r$는 [[function|함수]] $U(\mathcal{X}_+) \to S$이고, 모든 $x \in \mathcal{X}_+$에서 $T(x) = r(U(x))$이다. $U(\mathcal{X}_+)$의 모든 원소가 $U(x)$ 꼴이므로 이 조건은 $r$의 값을 모두 정한다. 그래서 $r$는 하나뿐이다.

**6의 증명.** $T'$이 최소충분통계량이라 하자. (4)에 의해 $x, y \in \mathcal{X}_+$에서 $T(x) = T(y)$, $x \sim y$, $T'(x) = T'(y)$는 모두 같은 말이다. (1)의 증명에서와 같이 $\rho = \{(T(x), T'(x)) : x \in \mathcal{X}_+\}$는 함수 $T(\mathcal{X}_+) \to T'(\mathcal{X}_+)$이고, $T'(x) = T'(y)$이면 $T(x) = T(y)$이므로 단사이며, 치역은 $T'(\mathcal{X}_+)$이다. 곧 전단사이다. 거꾸로 그런 전단사 $\rho$가 있으면 $x, y \in \mathcal{X}_+$에서 $T'(x) = T'(y)$와 $T(x) = T(y)$는 같은 말이고, 뒤의 것은 (4)에 의해 $x \sim y$와 같은 말이다. 다시 (4)에 의해 $T'$은 최소충분통계량이다.

**7의 증명.** 두 경우 모두 합을 $R$로 쓰자. [[sufficient-statistic|충분통계량]]의 (6)과 (7)에 의해 $R$는 충분통계량이므로 (3)에 의해, 표본의 모형의 $\mathcal{X}_+$에 드는 $x$, $y$에서 $R(x) = R(y)$이면 $x \sim y$이다. (4)에 의해 $x \sim y$일 때 $R(x) = R(y)$임을 보이면 된다. $x$와 $y$의 이름을 바꾸어도 되므로 $a = R(x)$, $b = R(y)$이고 $a \le b$라 하고 $d = b - a$로 두자. 모든 $\theta$에서 $p_\theta^{(n)}(y) = c\,p_\theta^{(n)}(x)$인 $c > 0$이 있다.

(i) $0 < \theta < 1$이면 $p_\theta^{(n)}(x) = \theta^a(1 - \theta)^{n-a}$과 $p_\theta^{(n)}(y) = \theta^b(1 - \theta)^{n-b}$은 양수이고
$$
c = \frac{p_\theta^{(n)}(y)}{p_\theta^{(n)}(x)} = \Bigl(\frac{\theta}{1 - \theta}\Bigr)^d
$$
이다. $\Theta$에 $0 < \theta < \theta' < 1$인 두 원소가 있으므로 $\bigl(\frac{\theta}{1 - \theta}\bigr)^d = \bigl(\frac{\theta'}{1 - \theta'}\bigr)^d$이다. $\theta < \theta'$이고 $1 - \theta' < 1 - \theta$이므로 $0 < \frac{\theta}{1 - \theta} < \frac{\theta'}{1 - \theta'}$이고, [[power-of-a-real-number]]의 (6)의 (ii)에 의해 $d \ge 1$일 수 없다. 따라서 $d = 0$, 곧 $a = b$이다.

(ii) 충분통계량의 (7)의 증명에서 셈한 것과 같이, $D(x) = x(1)! \cdots x(n)!$로 두면 $p_\theta^{(n)}(x) = \exp(-n\theta)\,\theta^a/D(x)$이다. $\theta > 0$이면 이 값은 양수이고 $c = \theta^d\,D(x)/D(y)$이다. $\Theta$에 $0 < \theta < \theta'$인 두 원소가 있으므로 $\theta^d = \theta'^d$이고, 같은 까닭으로 $d = 0$이다.
:::

## 예시와 반례

:::example[이웃한 세 정수 가운데 하나를 고르게 뽑기]
$\Theta = \mathcal{X} = \mathbb{Z}$이고 $p_\theta$가 $\{\theta, \theta + 1, \theta + 2\}$의 세 점에서 $1/3$, 다른 점에서 $0$이라 합시다. 크기 $2$인 표본 $x$에서 작거나 같은 값을 $a(x)$, 크거나 같은 값을 $b(x)$라 하면
$$
p_\theta^{(2)}(x) =
\begin{cases}
1/9 & (\theta \in J(x)) \\
0 & (\theta \notin J(x))
\end{cases}
$$
입니다. 여기서 $J(x)$는 $b(x) - 2 \le \theta \le a(x)$인 정수 $\theta$ 전체의 집합입니다. 따라서 $\mathcal{X}^2$의 점 가운데 확률이 양수일 수 있는 것은 $b(x) - a(x) \le 2$인 점입니다. 그런 두 점 $x$, $y$에서 확률의 양수인 값은 모두 $1/9$이므로, $x \sim y$인 것은 정확히 확률이 양수인 $\theta$의 집합이 같을 때, 곧 $a(x) = a(y)$이고 $b(x) = b(y)$일 때입니다. (4)에 의해 순서쌍 $(a, b)$가 최소충분통계량입니다.

모수는 정수 하나인데 최소충분통계량에는 수가 둘 들어 있습니다. $a$만으로는 충분하지 않습니다. $(0, 0)$과 $(0, 2)$는 $a$의 값이 같지만, 앞의 점은 $\theta$가 $-2$, $-1$, $0$일 때, 뒤의 점은 $\theta = 0$일 때만 나올 수 있기 때문입니다.
:::

:::counterexample[모수가 둘이 안 되면 합도 최소충분이 아니다]
베르누이 표본에서 $\Theta = \{1/2\}$이고 $n \ge 1$이라 합시다. 모든 점의 확률이 $(1/2)^n$이므로 모든 두 점이 비례하고, (4)에 의해 상수인 통계량이 최소충분통계량입니다. 합은 충분하지만, 비례하는 두 점에서 값이 다르므로 최소충분은 아닙니다. (7)의 (i)에서 모수 집합에 조건을 붙인 까닭입니다. 최소충분인지는 식의 모양만이 아니라 모수 집합에도 달려 있습니다.
:::

:::counterexample[나올 수 없는 점까지 비교하면 최소충분통계량이 없어질 수 있다]
$\mathcal{X} = \{0, 1, 2\}$, $\Theta = [0, 1]$이고 $p_\theta(0) = \theta$, $p_\theta(1) = 1 - \theta$, $p_\theta(2) = 0$이라 합시다. $\mathcal{X}_+ = \{0, 1\}$이고, $0$과 $1$은 비례하지 않습니다. (3)에 의해 $0$과 $1$에서 값이 다른 통계량은 모두 충분하고, 값이 같은 통계량은 충분하지 않습니다.

이제 정의를 바꾸어, $U(x) = U(y)$이면 $T(x) = T(y)$라는 조건을 $\mathcal{X}$의 모든 점에서 물어 봅시다. $U_1$은 $0$과 $2$에서 값이 $0$이고 $1$에서 $1$인 통계량, $U_2$는 $0$에서 $0$이고 $1$과 $2$에서 $1$인 통계량이라 하면 둘 다 충분합니다. $T$가 바뀐 조건을 만족하면 $U_1$에서 $T(0) = T(2)$, $U_2$에서 $T(1) = T(2)$이므로 $T(0) = T(1)$이고, $T$는 충분하지 않습니다. 바뀐 정의로는 이 모형에 최소충분통계량이 없습니다.
:::

## 확인 질문

:::check[최소충분통계량 T 에 대하여 T 와 다른 통계량을 묶은 쌍 (T, U) 는 언제나 충분한가요? 최소충분인가요?]
언제나 충분합니다. $T$는 $(T, U)$의 함수이므로 인수분해 정리의 (4)를 쓰면 됩니다. 최소충분이 아닐 수 있습니다. 베르누이 표본에서 $n = 2$, $\Theta = [0, 1]$이면 합과 첫 결과의 쌍은 $(1, 0)$과 $(0, 1)$에서 값이 다르지만 이 두 점은 비례합니다.
:::

:::check[베르누이 표본에서 Θ = {0, 1} 이고 n = 2 이면 합은 최소충분통계량인가요?]
네. $\mathcal{X}_+$는 $(0, 0)$과 $(1, 1)$ 두 점뿐이고, 둘은 비례하지 않으며 합은 $0$과 $2$로 다릅니다. (4)의 조건이 성립합니다. (7)의 (i)의 조건은 충분조건이고 필요조건이 아닙니다. 이 모형에서는 첫 결과 $x(1)$도 최소충분통계량입니다.
:::

:::check[두 통계량이 모두 최소충분이면 그 값은 같은가요?]
값은 다를 수 있습니다. 베르누이 표본에서 합과 비율은 값이 다르지만 둘 다 최소충분입니다. (6)에 의해 $\mathcal{X}_+$에서 같은 것은 값이 아니라 점을 묶는 방법입니다.
:::
