---
title: 작은 이징 모형과 하드코어 모형
title_en: Small Ising Models and the Hard-Core Model
aliases: [유한 깁스 분포의 예, 하드코어 모형, hard-core model, frustration, examples of finite Gibbs distributions]
kind: proposition
field: statistical-mechanics
msc: ["82B20", "82B05"]
level: undergrad
summary: 꼭짓점이 하나, 둘, 셋인 그래프 위의 이징 모형의 분배함수와 스핀의 곱의 기댓값을 식으로 구한다. 세 점이 서로 이웃하고 이웃끼리 어긋나려 하면 세 변을 모두 만족시키는 배열이 없다. 그래프의 안정집합 위의 분포인 하드코어 모형도 유한 깁스 분포이고, 매개변수를 키우면 가장 큰 안정집합들 위의 균등 분포로 다가간다.
requires: [set, function, finite-set, number-of-elements-is-unique, order-properties-of-reals, power-of-a-real-number, graph, graph-homogeneous-set, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, limit-at-infinity, limits-of-exponential-logarithm-and-powers, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, conditional-probability, expectation, finite-gibbs-distribution, log-partition-function, ising-model-on-a-finite-graph]
proof: full
sources:
  - ref: hohm-statistical-physics-notes
    loc: "2.3절의 스핀 유리와 frustration 부분, 식 (2.62)–(2.65)와 그림 2의 설명 (p.13)"
    checked: original
    note: "출처는 상호작용의 부호가 섞이면 모든 변의 에너지를 한꺼번에 가장 작게 할 수 없는 경우가 있다는 것을 꼭짓점 넷인 정사각형으로 설명한다. (3)은 같은 현상을 세 점이 서로 이웃한 그래프에서 계산한 것이다. (1)–(4)의 식과 증명은 이 사이트에서 적었다. PDF의 쪽은 인쇄된 쪽보다 하나 크다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
이징 모형, $Z$, $\mu$, $\langle \cdot \rangle$, $\sigma_x$는 [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 것이고, 에너지와 역온도는 [[finite-gibbs-distribution|유한 깁스 분포와 분배함수]]의 것이다. $\cosh$, $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], $\tanh$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트]]이다. 안정집합과 $\alpha(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. 다음이 성립한다.

1. (한 점) $V = \{x\}$이고 외부장이 $h \in \mathbb{R}$이면 $Z = 2\cosh h$이고
   $$
   \begin{aligned}
   \mu(\sigma_x = 1) &= \frac{\exp(h)}{2\cosh h}, \\
   \langle \sigma_x \rangle &= \tanh h
   \end{aligned}
   $$
   이다.
2. (이웃한 두 점) $V = \{1, 2\}$, $E = \{\{1, 2\}\}$이고 상호작용이 $J \in \mathbb{R}$, 외부장이 $h_1, h_2 \in \mathbb{R}$이면
   $$
   \begin{aligned}
   Z &= 2\exp(J)\cosh(h_1 + h_2) \\
   &\quad + 2\exp(-J)\cosh(h_1 - h_2)
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\langle \sigma_1\sigma_2 \rangle - \langle \sigma_1 \rangle\langle \sigma_2 \rangle \\
   &\quad = \frac{8\sinh(2J)}{Z^2}
   \end{aligned}
   $$
   이다. 특히 $h_1 = h_2 = 0$이면 $Z = 4\cosh J$이고 $\langle \sigma_1\sigma_2 \rangle = \tanh J$이다.
3. (서로 이웃한 세 점) $V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}, \{1, 3\}\}$이고 모든 변의 상호작용이 $J \in \mathbb{R}$, 외부장이 $0$이라 하자.
   - (i) $\sigma_1\sigma_2 + \sigma_2\sigma_3 + \sigma_1\sigma_3$은 세 스핀이 모두 같으면 $3$, 아니면 $-1$이다. 따라서 $\sigma_1\sigma_2 = \sigma_2\sigma_3 = \sigma_1\sigma_3 = -1$인 스핀 배열은 없다.
   - (ii) $Z = 2\exp(3J) + 6\exp(-J)$이고
     $$
     \langle \sigma_1\sigma_2 \rangle = \frac{\exp(4J) - 1}{\exp(4J) + 3}
     $$
     이다.
   - (iii) $J$가 $\infty$로 가면 $\langle \sigma_1\sigma_2 \rangle$는 $1$로, $-\infty$로 가면 $-1/3$로 수렴한다. $J$가 $-\infty$로 갈 때 $\mu$는 세 스핀이 모두 같지는 않은 여섯 배열 위의 균등 분포로 배열마다 수렴한다.
4. (하드코어 모형) $G = (V, E)$가 그래프이고 $\mathcal{I}$가 $G$의 안정집합 전체의 집합이며 $\lambda > 0$이라 하자. $\emptyset \in \mathcal{I}$이다. $S \in \mathcal{I}$에서
   $$
   \begin{aligned}
   \rho_\lambda(S) &= \frac{\lambda^{|S|}}{\Xi(\lambda)}, \\
   \Xi(\lambda) &= \sum_{S \in \mathcal{I}} \lambda^{|S|}
   \end{aligned}
   $$
   로 정한 $\rho_\lambda$를 매개변수 $\lambda$의 **하드코어 모형**(hard-core model)이라 한다.
   - (i) $\rho_\lambda$는 $S$에서의 에너지가 $-|S|$이고 역온도가 $\ln \lambda$인 $\mathcal{I}$ 위의 유한 깁스 분포이다.
   - (ii) $x \in V$이고 $T \in \mathcal{I}$, $x \notin T$라 하자. $S - \{x\} = T$라는 조건에서 $x \in S$일 조건부 확률은, $x$의 이웃이 $T$에 없으면 $\lambda/(1 + \lambda)$이고 있으면 $0$이다.
   - (iii) $\lambda$가 $\infty$로 가면 $\rho_\lambda$는 원소가 $\alpha(G)$개인 안정집합 전체의 집합 위의 균등 분포로 안정집합마다 수렴한다.
   - (iv) $|S|$의 기댓값은 $\lambda$의 순증가함수이다.
:::

:::english
We use the notation of the Ising model on a finite graph and of finite Gibbs distributions. The following hold.

1. (One point) If $V = \{x\}$ and the field is $h \in \mathbb{R}$, then $Z = 2\cosh h$, $\mu(\sigma_x = 1) = \exp(h)/(2\cosh h)$ and $\langle \sigma_x \rangle = \tanh h$.
2. (Two adjacent points) If $V = \{1, 2\}$, $E = \{\{1, 2\}\}$, the coupling is $J \in \mathbb{R}$ and the fields are $h_1, h_2 \in \mathbb{R}$, then $Z = 2\exp(J)\cosh(h_1 + h_2) + 2\exp(-J)\cosh(h_1 - h_2)$ and $\langle \sigma_1\sigma_2 \rangle - \langle \sigma_1 \rangle\langle \sigma_2 \rangle = 8\sinh(2J)/Z^2$. In particular, for $h_1 = h_2 = 0$, $Z = 4\cosh J$ and $\langle \sigma_1\sigma_2 \rangle = \tanh J$.
3. (Three mutually adjacent points) Let $V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}, \{1, 3\}\}$, with coupling $J \in \mathbb{R}$ on every edge and field $0$.
   - (i) $\sigma_1\sigma_2 + \sigma_2\sigma_3 + \sigma_1\sigma_3$ is $3$ if the three spins are equal and $-1$ otherwise. Hence no configuration has $\sigma_1\sigma_2 = \sigma_2\sigma_3 = \sigma_1\sigma_3 = -1$.
   - (ii) $Z = 2\exp(3J) + 6\exp(-J)$ and $\langle \sigma_1\sigma_2 \rangle = (\exp(4J) - 1)/(\exp(4J) + 3)$.
   - (iii) $\langle \sigma_1\sigma_2 \rangle$ tends to $1$ as $J \to \infty$ and to $-1/3$ as $J \to -\infty$. As $J \to -\infty$, $\mu$ converges, at each configuration, to the uniform distribution on the six configurations whose three spins are not all equal.
4. (Hard-core model) Let $G = (V, E)$ be a graph, $\mathcal{I}$ the set of all stable sets of $G$ and $\lambda > 0$. Note $\emptyset \in \mathcal{I}$. The function $\rho_\lambda(S) = \lambda^{|S|}/\Xi(\lambda)$ on $\mathcal{I}$, where $\Xi(\lambda) = \sum_{S \in \mathcal{I}} \lambda^{|S|}$, is called the **hard-core model** with parameter $\lambda$.
   - (i) $\rho_\lambda$ is the finite Gibbs distribution on $\mathcal{I}$ with energy $-|S|$ at $S$ and inverse temperature $\ln \lambda$.
   - (ii) Let $x \in V$, $T \in \mathcal{I}$ and $x \notin T$. Given $S - \{x\} = T$, the conditional probability of $x \in S$ is $\lambda/(1 + \lambda)$ if no neighbour of $x$ lies in $T$, and $0$ otherwise.
   - (iii) As $\lambda \to \infty$, $\rho_\lambda$ converges, at each stable set, to the uniform distribution on the set of stable sets with $\alpha(G)$ elements.
   - (iv) The expectation of $|S|$ is a strictly increasing function of $\lambda$.
:::

## 직관

(2)는 두 스핀의 얽힘의 부호가 상호작용의 부호와 같다는 것을 외부장이 무엇이든 성립하는 꼴로 말합니다. $J > 0$이면 한 스핀이 $1$이라는 소식은 다른 스핀이 $1$일 확률을 높입니다.

(3)은 $J < 0$일 때 새로운 일을 보여 줍니다. 두 점만 있으면 서로 반대로 놓아 만족시킬 수 있지만, 세 점이 서로 이웃하면 셋 가운데 둘은 반드시 같습니다. 어떤 변은 반드시 불만족으로 남고, 어느 변을 희생할지 고르는 방법이 여럿이어서 온도를 아무리 낮춰도 배열 하나로 정해지지 않습니다. 이런 상황을 영어로 frustration 이라 합니다.

(4)의 하드코어 모형은 입자들을 꼭짓점에 놓되 이웃한 두 꼭짓점에는 함께 놓지 못하게 한 것입니다. 스핀 배열이 아니라 안정집합 위의 분포이고, $\lambda$가 클수록 입자를 많이 놓은 배치의 확률이 커집니다. 유한 깁스 분포의 틀이 이징 모형보다 넓다는 것을 보여 주는 예입니다.

## 증명

:::idea
배열을 하나하나 적어 더한다. (4)는 $\lambda^{|S|} = \exp(|S| \ln \lambda)$로 쓰면 유한 깁스 분포의 일반 성질에서 나온다.
:::

:::hint
(2)의 둘째 식은 네 배열의 확률을 $a$, $b$, $c$, $d$로 두고 $a + b + c + d = 1$을 써서 $4(ad - bc)$꼴로 바꾸어 보자.
:::

:::proof
**(1)의 증명.** [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (4)의 (iii)에서 $Z = 2\cosh h$이고 $\langle \sigma_x \rangle = \tanh h$이다. $\sigma_x = 1$인 배열의 가중치는 $\exp(h)$이다.

**(2)의 증명.** $(\sigma_1, \sigma_2)$가 $(1, 1)$, $(1, -1)$, $(-1, 1)$, $(-1, -1)$인 배열의 가중치는 차례로 $\exp(J + h_1 + h_2)$, $\exp(-J + h_1 - h_2)$, $\exp(-J - h_1 + h_2)$, $\exp(J - h_1 - h_2)$이다. 더하면 $Z$의 식이 나온다. 네 확률을 차례로 $a$, $b$, $c$, $d$라 하면 $a + b + c + d = 1$이므로
$$
\begin{aligned}
&\langle \sigma_1\sigma_2 \rangle - \langle \sigma_1 \rangle\langle \sigma_2 \rangle \\
&= (a + b + c + d)(a - b - c + d) \\
&\quad - (a + b - c - d)(a - b + c - d) \\
&= \bigl((a + d)^2 - (b + c)^2\bigr) \\
&\quad - \bigl((a - d)^2 - (b - c)^2\bigr) \\
&= 4ad - 4bc
\end{aligned}
$$
이다. $ad = \exp(2J)/Z^2$이고 $bc = \exp(-2J)/Z^2$이므로 이 수는 $8\sinh(2J)/Z^2$이다. $h_1 = h_2 = 0$이면 $\cosh 0 = 1$이므로 $Z = 2\exp(J) + 2\exp(-J) = 4\cosh J$이다. 이때 $\langle \sigma_1\sigma_2 \rangle = (2\exp(J) - 2\exp(-J))/(4\cosh J) = \tanh J$이다.

**(3)의 증명.** (i) $\sigma_i^2 = 1$이므로 $(\sigma_1 + \sigma_2 + \sigma_3)^2 = 3 + 2(\sigma_1\sigma_2 + \sigma_2\sigma_3 + \sigma_1\sigma_3)$이다. 세 스핀이 모두 같으면 왼쪽은 $9$, 아니면 $1$이므로 괄호 안은 $3$이거나 $-1$이다. 어느 경우에도 $-3$이 아니다.

(ii) 세 스핀이 모두 같은 배열은 둘, 아닌 배열은 여섯이므로 $Z = 2\exp(3J) + 6\exp(-J)$이다. 여섯 배열 가운데 $\sigma_1 = \sigma_2$인 것은 둘, $\sigma_1 \ne \sigma_2$인 것은 넷이므로
$$
\begin{aligned}
&\langle \sigma_1\sigma_2 \rangle \\
&= \frac{2\exp(3J) + (2 - 4)\exp(-J)}{2\exp(3J) + 6\exp(-J)} \\
&= \frac{\exp(4J) - 1}{\exp(4J) + 3}
\end{aligned}
$$
이다. 둘째 등호는 분자와 분모를 $2\exp(-J)$로 나눈 것이다.

(iii) $\mu$는 $\sigma$에서의 에너지가 $-(\sigma_1\sigma_2 + \sigma_2\sigma_3 + \sigma_1\sigma_3)$이고 역온도가 $J$인 유한 깁스 분포이다. 이 에너지의 최솟값은 $-3$, 최댓값은 $1$이고, 최댓값을 갖는 배열은 (i)에 의해 세 스핀이 모두 같지는 않은 여섯 배열이다. 유한 깁스 분포와 분배함수의 (4)에 의해 $J$가 $-\infty$로 갈 때 $\mu$는 배열마다 이 여섯 배열 위의 균등 분포로 수렴한다. 따라서 $\langle \sigma_1\sigma_2 \rangle$는 $(2 - 4)/6 = -1/3$로 수렴한다. $J$가 $\infty$로 가면 같은 (4)에 의해 세 스핀이 같은 두 배열 위의 균등 분포로 수렴하고, 거기에서 $\sigma_1\sigma_2 = 1$이다.

**(4)의 증명.** 공집합에는 서로 다른 두 원소가 없으므로 $\emptyset \in \mathcal{I}$이고, $\mathcal{I}$는 공집합이 아닌 유한집합이다.

(i) [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\lambda^{|S|} = \exp(|S| \ln \lambda) = \exp(-\ln \lambda \cdot (-|S|))$이다.

(ii) $S - \{x\} = T$인 $S$의 후보는 $T$와 $T \cup \{x\}$이다. $x$의 이웃이 $T$에 있으면 $T \cup \{x\}$는 안정집합이 아니므로 $S = T$이고 조건부 확률은 $0$이다. 이웃이 $T$에 없으면 둘 다 안정집합이고 가중치는 $\lambda^{|T|}$, $\lambda^{|T| + 1}$이므로 조건부 확률은 $\lambda/(1 + \lambda)$이다.

(iii) $\lambda$가 $\infty$로 가면 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\ln \lambda$는 $\infty$로 발산한다. 곧 실수 $K$마다 $\lambda$가 충분히 크면 역온도 $\ln \lambda$가 $K$보다 크다. 에너지 $-|S|$의 최솟값은 $-\alpha(G)$이고 최솟값을 갖는 것은 원소가 $\alpha(G)$개인 안정집합이므로, 유한 깁스 분포와 분배함수의 (4)에 의해 결론이 나온다.

(iv) $V \ne \emptyset$이므로 원소가 하나인 집합은 안정집합이고, 따라서 $|S|$는 $\mathcal{I}$에서 상수함수가 아니다. [[log-partition-function|분배함수의 로그]]의 (3)을 $w = 1$, $X(S) = |S|$에 쓰면 $|S|$의 기댓값은 $\ln \lambda$의 순증가함수이고, $\ln$은 순증가이다.
:::

## 예시와 반례

:::example[점 셋이 한 줄로 이어진 그래프의 하드코어 모형]
$V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}\}$이면 안정집합은 $\emptyset$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 3\}$이고 $\Xi(\lambda) = 1 + 3\lambda + \lambda^2$입니다. $\lambda = 1$이면 다섯 안정집합 위의 균등 분포입니다. $\lambda = 10$이면 $\{1, 3\}$의 확률은 $\tfrac{100}{131}$이고, $\lambda$가 $\infty$로 가면 $1$로 갑니다. $\alpha(G) = 2$이고 원소가 둘인 안정집합은 $\{1, 3\}$ 하나뿐이기 때문입니다.
:::

:::example[서로 이웃한 두 점과 세 점의 비교]
$J = -\ln 2$, 외부장 $0$이라 합시다. 두 점이면 $\langle \sigma_1\sigma_2 \rangle = -\tanh \ln 2 = -\tfrac{3}{5}$입니다. 서로 이웃한 세 점이면
$$
\langle \sigma_1\sigma_2 \rangle = \frac{\tfrac{1}{16} - 1}{\tfrac{1}{16} + 3} = -\tfrac{15}{49}
$$
이고 $-\tfrac{1}{3}$보다 내려갈 수 없습니다. 셋째 점이 끼어들어 어긋나려는 경향이 약해집니다.
:::

:::counterexample[외부장이 있을 때 $\langle \sigma_1\sigma_2 \rangle$와 $J$의 부호가 다른 예]
(2)에서 $h_1 = h_2 = 2$이고 $J = -1$이면 $Z = 2\exp(-1)\cosh 4 + 2\exp(1)$은 약 $25.53$이고, $\langle \sigma_1\sigma_2 \rangle$는 약 $0.574$로 양수입니다. $J$의 부호와 같은 것은 $\langle \sigma_1\sigma_2 \rangle$가 아니라 $\langle \sigma_1\sigma_2 \rangle - \langle \sigma_1 \rangle\langle \sigma_2 \rangle$입니다.
:::

## 확인 질문

:::check[$n$개의 점이 모두 서로 이웃한 그래프에서 하드코어 모형은 무엇인가?]
안정집합은 공집합과 원소가 하나인 집합 $n$개뿐이므로 $\Xi(\lambda) = 1 + n\lambda$입니다. $\lambda$가 $\infty$로 가면 원소가 하나인 $n$개의 집합 위의 균등 분포로 다가갑니다.
:::

:::check[(3)에서 $J = 0$이면 두 식은 맞는가?]
$Z = 2 + 6 = 8$은 배열의 개수이고 $\langle \sigma_1\sigma_2 \rangle = 0$입니다. 균등 분포에서 스핀들이 독립이라는 것과 맞습니다.
:::
