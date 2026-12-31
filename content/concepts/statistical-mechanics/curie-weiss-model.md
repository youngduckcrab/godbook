---
title: 퀴리–바이스 모형
title_en: The Curie–Weiss Model
aliases: [퀴리–바이스 모형, 평균장 이징 모형, 완전그래프 위의 이징 모형, Curie–Weiss model, mean-field Ising model]
kind: definition
field: statistical-mechanics
msc: ["82B20", "82B26"]
level: undergrad
summary: 모든 스핀이 서로 같은 세기로 영향을 주는 이징 모형인 퀴리–바이스 모형을 정의한다. 스핀 배열의 확률은 스핀의 합만으로 정해지고, 합이 정해진 값을 갖는 배열의 개수는 이항계수이다. 분배함수를 이항계수의 합으로 쓰고, 외부장의 부호를 바꾸는 대칭과 한 스핀의 조건부 확률, 매개변수에 대한 미분을 구한다.
requires: [set, function, finite-set, order-properties-of-reals, graph, sum-over-a-finite-set, laws-of-exponential-function, binomial-coefficient, number-of-subsets-of-given-size, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, conditional-probability, expectation, convex-function, derivative, finite-gibbs-distribution, log-partition-function, ising-model-on-a-finite-graph]
sources:
  - ref: hohm-statistical-physics-notes
    loc: "2.4절의 Curie–Weiss Model, 식 (2.41)–(2.44) (p.10), 식 (2.45)–(2.48) (p.11)"
    checked: original
    note: "출처는 서로 다른 두 스핀의 쌍에 대한 합으로 에너지를 정하고, 이것을 스핀의 평균으로 고쳐 쓴 뒤 이항계수의 합 (2.48)을 얻는다. 이 항목은 스핀의 합의 제곱으로 쓴 꼴을 정의로 삼고, 쌍의 합과의 차이를 (1)에 적는다. 출처의 외부장에는 역온도가 곱해지고 이 항목의 외부장에는 곱해지지 않는다. PDF의 쪽은 인쇄된 쪽보다 하나 크다."
  - ref: guerra-mean-field-spin-glasses
    loc: "2절, 식 (1) (p.4), 식 (2)–(7) (p.5)"
    checked: original
    note: "출처도 대각의 항을 더하고 빼서 스핀의 평균의 제곱으로 고쳐 쓴다. 식 (7)이 이 항목의 분배함수에서 외부장을 역온도의 배수로 쓴 것이다. (7)의 첫 지수함수는 음의 부호로 인쇄되어 있고, (5)를 (2)에 넣으면 이 항목과 같은 양의 부호가 된다."
  - ref: levin-luczak-peres-curie-weiss
    loc: "1.1절, 식 (1.2) (p.1), 식 (1.3) (p.2), 1.3절의 식 (1.6) (p.3), 2.1절의 식 (2.1a) (p.5)"
    checked: original
    note: "출처는 상호작용을 역온도를 꼭짓점의 개수로 나눈 것으로 두고 외부장 없이 다룬다. (4)에서 외부장이 0인 경우가 식 (1.3)이고, 이것을 쌍곡탄젠트로 쓴 것이 (2.1a)이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
이징 모형, 스핀 배열, $\sigma_i$는 [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. $n$은 자연수, $\beta$는 $0$ 이상인 실수, $h$는 실수이다.

**퀴리–바이스 모형.** $\Omega_n = \{-1, 1\}^{\{1, \dots, n\}}$이라 하고 $\sigma \in \Omega_n$에서
$$
M(\sigma) = \sum_{i=1}^{n} \sigma_i
$$
로 두자. 가중치
$$
\exp\Bigl(\frac{\beta}{2n} M(\sigma)^2 + h M(\sigma)\Bigr)
$$
가 [[finite-gibbs-distribution|유한 깁스 분포와 분배함수]]의 (5)로 정하는 $\Omega_n$ 위의 유한 깁스 분포를 $\mu^{\mathrm{cw}}_{n;\beta,h}$로 쓰고, 역온도 $\beta$, 외부장 $h$의 스핀 $n$개인 **퀴리–바이스 모형**(Curie–Weiss model)이라 한다. 가중치의 합을 $Z^{\mathrm{cw}}_n(\beta, h)$, 이 분포에 대한 기댓값을 $\langle \cdot \rangle^{\mathrm{cw}}_{n;\beta,h}$로 쓴다. 문맥에서 분명한 첨자는 줄인다. $M/n$은 스핀의 평균이고 값은 $-1$ 이상 $1$ 이하이다.

다음이 성립한다.

1. (완전그래프 위의 이징 모형) $M(\sigma)^2 = n + 2\sum_{1 \le i < j \le n} \sigma_i\sigma_j$이다. 따라서 $\mu^{\mathrm{cw}}_{n;\beta,h}$는 $\{1, \dots, n\}$ 위의 완전그래프에서 모든 상호작용이 $\beta/n$이고 모든 외부장이 $h$인 이징 모형의 분포와 같고, $Z^{\mathrm{cw}}_n(\beta, h)$는 그 분배함수의 $\exp(\beta/2)$배이다.
2. (스핀의 합의 분포) $M$의 값은 $0 \le k \le n$인 정수 $k$에 대한 $2k - n$이고, $M(\sigma) = 2k - n$인 $\sigma$는 정확히 $C(n, k)$개이다. $a_k = 2k - n$으로 두면
   $$
   \begin{aligned}
   &Z^{\mathrm{cw}}_n(\beta, h) \\
   &= \sum_{k=0}^{n} C(n, k) \exp\Bigl(\frac{\beta a_k^2}{2n} + h a_k\Bigr)
   \end{aligned}
   $$
   이고, $M = a_k$일 확률은 이 합의 $k$번째 항을 $Z^{\mathrm{cw}}_n(\beta, h)$로 나눈 것이다.
3. (대칭) $Z^{\mathrm{cw}}_n(\beta, -h) = Z^{\mathrm{cw}}_n(\beta, h)$이고, 외부장이 $-h$일 때 $M = a$일 확률은 외부장이 $h$일 때 $M = -a$일 확률과 같다. 특히 $\langle M \rangle^{\mathrm{cw}}_{n;\beta,0} = 0$이다.
4. (한 스핀의 조건부 확률) $1 \le i \le n$이고 $i$가 아닌 자리의 스핀을 정해 그 합이 $S$이면, 그 조건에서 $\sigma_i = 1$일 확률은
   $$
   \tfrac{1}{2}\Bigl(1 + \tanh\Bigl(\frac{\beta S}{n} + h\Bigr)\Bigr)
   $$
   이다. $n = 1$이면 $S = 0$이다.
5. (외부장에 대한 미분) $\beta$를 고정하면 $n^{-1}\ln Z^{\mathrm{cw}}_n(\beta, h)$는 $h$의 함수로 무한 번 미분가능한 볼록함수이고, $h$에서의 미분계수는 $\langle M/n \rangle^{\mathrm{cw}}_{n;\beta,h}$이다. $\langle M/n \rangle^{\mathrm{cw}}_{n;\beta,h}$는 $h$의 순증가인 연속함수이다.
:::

:::english
Let $n$ be a natural number, $\beta \ge 0$ and $h$ real. $C(n, k)$ is the binomial coefficient.

Curie–Weiss model. Put $\Omega_n = \{-1, 1\}^{\{1, \dots, n\}}$ and $M(\sigma) = \sum_{i=1}^{n} \sigma_i$. The finite Gibbs distribution on $\Omega_n$ given by the weights $\exp(\frac{\beta}{2n}M(\sigma)^2 + hM(\sigma))$ is written $\mu^{\mathrm{cw}}_{n;\beta,h}$ and called the **Curie–Weiss model** with $n$ spins, inverse temperature $\beta$ and external field $h$. The sum of the weights is $Z^{\mathrm{cw}}_n(\beta, h)$ and expectations are written $\langle \cdot \rangle^{\mathrm{cw}}_{n;\beta,h}$. Subscripts clear from the context are dropped. $M/n$ is the average of the spins and lies between $-1$ and $1$.

The following hold.

1. (Ising model on the complete graph) $M(\sigma)^2 = n + 2\sum_{1 \le i < j \le n}\sigma_i\sigma_j$. Hence $\mu^{\mathrm{cw}}_{n;\beta,h}$ equals the distribution of the Ising model on the complete graph on $\{1, \dots, n\}$ with every coupling $\beta/n$ and every field $h$, and $Z^{\mathrm{cw}}_n(\beta, h)$ is $\exp(\beta/2)$ times its partition function.
2. (Distribution of the sum) The values of $M$ are the numbers $a_k = 2k - n$ for integers $0 \le k \le n$, and exactly $C(n, k)$ configurations have $M(\sigma) = a_k$. We have $Z^{\mathrm{cw}}_n(\beta, h) = \sum_{k=0}^{n} C(n, k)\exp(\beta a_k^2/(2n) + ha_k)$, and the probability of $M = a_k$ is the $k$th term of this sum divided by $Z^{\mathrm{cw}}_n(\beta, h)$.
3. (Symmetry) $Z^{\mathrm{cw}}_n(\beta, -h) = Z^{\mathrm{cw}}_n(\beta, h)$, and the probability of $M = a$ for the field $-h$ equals that of $M = -a$ for the field $h$. In particular $\langle M \rangle^{\mathrm{cw}}_{n;\beta,0} = 0$.
4. (Conditional probability of one spin) Let $1 \le i \le n$ and fix the spins at all places other than $i$, with sum $S$. Under this condition $\sigma_i = 1$ has probability $\tfrac{1}{2}(1 + \tanh(\beta S/n + h))$. For $n = 1$, $S = 0$.
5. (Derivative in the field) For fixed $\beta$, $n^{-1}\ln Z^{\mathrm{cw}}_n(\beta, h)$ is an infinitely differentiable convex function of $h$ whose derivative at $h$ is $\langle M/n \rangle^{\mathrm{cw}}_{n;\beta,h}$. The latter is a strictly increasing continuous function of $h$.
:::

## 직관

격자 위의 이징 모형에서는 스핀이 가까운 이웃의 영향만 받습니다. 퀴리–바이스 모형에서는 모든 스핀이 다른 모든 스핀의 영향을 똑같이 받습니다. (4)를 보면 한 스핀이 느끼는 힘은 나머지 스핀의 합에 $\beta/n$을 곱하고 $h$를 더한 것입니다. $n$이 크면 앞부분은 거의 $\beta$ 곱하기 전체의 평균입니다. 곧 스핀 하나하나가 이웃이 아니라 여론을 따릅니다.

상호작용을 $n$으로 나누는 까닭은 균형을 맞추기 위해서입니다. 쌍은 약 $n^2/2$개이지만 자유롭게 고르는 스핀은 $n$개뿐입니다. 쌍마다의 세기를 $n$으로 나누면 에너지의 크기도, 배열의 개수의 로그도 $n$에 비례하게 되어 둘이 겨룹니다.

배열의 확률이 $M$만으로 정해지므로 배열 $2^n$개의 합이 $n + 1$개의 합으로 줄어듭니다. 이 모형을 끝까지 풀 수 있는 것은 이 때문입니다.

## 증명

:::idea
$M^2$을 전개하면 대각의 항은 모두 $1$이고 나머지는 쌍마다 두 번씩 나온다. 그러면 유한 그래프 위의 이징 모형에서 보인 성질을 그대로 쓸 수 있다.
:::

:::hint
$\sigma_i = 1$인 $i$의 개수를 $k$라 하면 $M(\sigma)$는 얼마인가?
:::

:::proof
**(1)의 증명.** $\sigma_i^2 = 1$이므로 $M(\sigma)^2 = \sum_{i, j} \sigma_i\sigma_j = n + 2\sum_{i < j} \sigma_i\sigma_j$이다. 따라서 가중치는
$$
\exp\Bigl(\frac{\beta}{2}\Bigr) \exp\Bigl(\sum_{i < j} \frac{\beta}{n}\sigma_i\sigma_j + \sum_{i} h\sigma_i\Bigr)
$$
이고, 뒤의 인수는 완전그래프 위의 이징 모형의 가중치이다. 모든 가중치에 같은 양수를 곱해도 분포는 같다.

**(2)의 증명.** $\sigma_i = 1$인 $i$가 $k$개이면 $M(\sigma) = k - (n - k) = 2k - n$이다. 이런 $\sigma$는 $\{1, \dots, n\}$의 원소 $k$개인 부분집합과 하나씩 대응하므로 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $C(n, k)$개이다. 가중치는 $M$의 값으로 정해지므로, $M$의 값이 같은 배열끼리 묶어 더하면([[sum-over-a-finite-set|유한집합 위의 합]]의 (6)) 된다.

**(3)의 증명.** (1)에 의해 유한 그래프 위의 이징 모형의 (1)을 쓸 수 있다. $M(-\sigma) = -M(\sigma)$이므로 외부장이 $-h$일 때 $M = a$일 확률은 외부장이 $h$일 때 $M = -a$일 확률이다. $h = 0$이면 $\langle M \rangle = -\langle M \rangle$이다.

**(4)의 증명.** (1)과 유한 그래프 위의 이징 모형의 (2)에서 $b = h + \sum_{j \ne i} (\beta/n)\sigma_j = \beta S/n + h$이다.

**(5)의 증명.** [[log-partition-function|분배함수의 로그]]를 가중치 $\exp(\beta M(\sigma)^2/(2n))$과 $X = M$에 쓰면, 그 (1)에 의해 $\ln Z^{\mathrm{cw}}_n(\beta, h)$는 $h$의 함수로 무한 번 미분가능한 볼록함수이고 미분계수는 $\langle M \rangle$이다. $M$은 $n$과 $-n$을 모두 값으로 가지므로 상수함수가 아니고, 같은 항목의 (3)에 의해 $\langle M \rangle$은 순증가이다. $\langle M \rangle$은 미분가능하므로 연속이다. 양수 $n$으로 나누어도 이 성질들은 그대로이다.
:::

## 예시와 반례

:::example[스핀이 하나나 둘인 경우]
$n = 1$이면 $M^2 = 1$이므로 $Z^{\mathrm{cw}}_1 = 2\exp(\beta/2)\cosh h$이고 $\langle M \rangle = \tanh h$입니다. $\beta$는 분포에 영향을 주지 않습니다. 영향을 줄 다른 스핀이 없기 때문입니다. $n = 2$이면 $M$의 값은 $-2$, $0$, $2$이고
$$
Z^{\mathrm{cw}}_2 = 2 + 2\exp(\beta)\cosh(2h)
$$
입니다.
:::

:::example[스핀 넷, $h = 0$]
$n = 4$, $\beta = 2\ln 2$이면 $\exp(\beta M^2/8) = 2^{M^2/4}$입니다. $M = \pm 4$의 가중치는 $16$, $M = \pm 2$는 $2$, $M = 0$은 $1$이고 배열의 수는 $1, 4, 6, 4, 1$이므로
$$
\begin{aligned}
Z^{\mathrm{cw}}_4 &= 16 + 8 + 6 + 8 + 16 \\
&= 54
\end{aligned}
$$
입니다. $M = \pm 4$의 확률은 $\tfrac{8}{27}$씩이고 $M = 0$의 확률은 $\tfrac{1}{9}$입니다. 배열의 수는 가운데가 가장 많지만 확률은 두 끝이 가장 큽니다.
:::

:::counterexample[상호작용을 $n$으로 나누지 않으면]
모든 쌍의 상호작용을 $n$과 관계없는 $b > 0$으로 두고 $h = 0$이라 합시다. 스핀이 모두 같은 두 배열 가운데 하나와, 정해진 한 자리만 다른 배열의 가중치의 비는 $\exp(2b(n - 1))$입니다. 어긋난 스핀이 있는 배열의 확률의 합은 $n$이 커지면 $0$으로 갑니다. 뒤집힌 스핀이 $k$개인 배열은 많아야 $n^k$개이고, $1 \le k \le n/2$일 때 가중치의 비는 $\exp(-2bk(n - k)) \le \exp(-bkn)$이기 때문입니다. $b$가 아무리 작아도 그러하므로 온도에 따른 변화를 볼 수 없습니다.
:::

## 확인 질문

:::check[$\beta = 0$이면 $M$의 분포는 무엇인가?]
스핀들이 서로 독립이고 각각 $1$일 확률이 $q = \tfrac{1}{2}(1 + \tanh h)$이므로, $k = (M + n)/2$는 시행 $n$번, 성공 확률 $q$의 이항분포를 따릅니다. $h = 0$이면 $M = 2k - n$일 확률은 $C(n, k)/2^n$입니다.
:::

:::check[$n$이 홀수이면 $M = 0$일 수 있는가?]
없습니다. (2)에 의해 $M$의 값은 $2k - n$이므로 $n$과 홀짝이 같습니다. 그래서 $n$이 홀수이면 $h = 0$이어도 스핀의 합은 늘 한쪽으로 기울어 있고, 대칭은 두 쪽의 확률이 같다는 뜻일 뿐입니다.
:::
