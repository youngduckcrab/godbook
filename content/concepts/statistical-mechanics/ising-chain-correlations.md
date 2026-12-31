---
title: 1차원 이징 모형의 상관
title_en: Correlations in the One-Dimensional Ising Model
aliases: [이징 사슬의 상관, 상관의 지수적 감소, 상관 길이, 1차원의 경계 영향, correlations of the Ising chain, exponential decay of correlations, correlation length]
kind: proposition
field: statistical-mechanics
msc: ["82B20", "60K35"]
level: undergrad
summary: 외부장이 없는 한 줄의 이징 모형에서는 이웃한 두 스핀의 곱들이 서로 독립이다. 따라서 두 스핀의 곱의 기댓값은 그 사이 변들의 쌍곡탄젠트의 곱이고, 상호작용이 일정하면 거리에 따라 지수적으로 줄어든다. 양 끝의 바깥 스핀을 1로 고정한 줄에서 가운데 스핀의 기댓값도 식으로 구하고, 줄이 길어지면 0으로 간다는 것을 보인다.
requires: [set, function, injective-surjective-bijective, order-properties-of-reals, absolute-value, power-of-a-real-number, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, geometric-sequence-limit, limit-of-sequence, limit-of-sum-and-product, graph, spectra-of-cycles-and-paths, number-of-functions, sum-over-a-finite-set, product-over-a-finite-set-in-a-commutative-ring, product-of-finite-sums, independent-random-variables, conditional-probability, expectation, ising-model-on-a-finite-graph]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.1.1 소절의 Exercise 1 (p.5)"
    checked: original
    note: "출처의 연습문제는 정수 격자 위의 이징 모형에서 임계 역온도가 모두 무한대라는 것을 증명하라는 것이고 풀이는 싣지 않는다. (3)과 (4)가 그 내용을 유한한 줄의 식으로 적은 것이다. 이웃한 스핀의 곱으로 변수를 바꾸는 증명은 이 사이트에서 적었다."
  - ref: hohm-statistical-physics-notes
    loc: "3.3절의 식 (3.55)와 그 아래 문장 (p.24)"
    checked: original
    note: "출처는 상관 길이를, 스핀이 무한히 많은 극한에서 두 스핀의 곱의 기댓값이 거리를 상관 길이로 나눈 것에 음의 부호를 붙인 지수함수와 같다는 식으로 정한다. (3)은 1차원에서 이 식이 유한한 줄에서도 정확히 성립한다는 것이다. PDF의 쪽은 인쇄된 쪽보다 하나 크다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
이징 모형, $Z$, $\mu$, $\langle \cdot \rangle$는 [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 것이고, 경로 그래프는 [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 것이다. $N \ge 2$이고 $J_1, \dots, J_{N-1}$은 실수이며, 꼭짓점 $N$개인 경로 그래프 위에서 변 $\{j, j+1\}$의 상호작용이 $J_j$이고 외부장이 $0$인 이징 모형을 생각한다. $1 \le j \le N - 1$에서 $\tau_j(\sigma) = \sigma_j\sigma_{j+1}$로 두자. 그러면 다음이 성립한다.

1. (이웃한 스핀의 곱은 독립) $\tau_1, \dots, \tau_{N-1}$은 [[independent-random-variables|서로 독립]]이고, $a \in \{-1, 1\}$에서
   $$
   \begin{aligned}
   \mu(\tau_j = a) &= \frac{\exp(aJ_j)}{2\cosh J_j} \\
   &= \tfrac{1}{2}(1 + a\tanh J_j)
   \end{aligned}
   $$
   이다. 또 $Z = 2\prod_{j=1}^{N-1} (2\cosh J_j)$이다.
2. (두 스핀의 상관) $1 \le x \le y \le N$이면
   $$
   \langle \sigma_x\sigma_y \rangle = \prod_{j=x}^{y-1} \tanh J_j
   $$
   이다. $x = y$이면 오른쪽은 빈 곱 $1$이다.
3. (지수적 감소) 모든 $J_j$가 $\beta$이면 $1 \le x, y \le N$에서
   $$
   \langle \sigma_x\sigma_y \rangle = (\tanh\beta)^{|x - y|}
   $$
   이다. $\beta > 0$이고 $\xi = -1/\ln\tanh\beta$이면 $\xi$는 양의 실수이고 $\langle \sigma_x\sigma_y \rangle = \exp(-|x - y|/\xi)$이다. $\xi$를 **상관 길이**(correlation length)라 한다.
4. (끝의 스핀을 고정한 줄) $\beta$가 실수이고 $n \ge 0$이 정수라 하자. 꼭짓점이 $-n \le j \le n$인 정수 $j$이고 변이 $\{j, j+1\}$ ($-n \le j \le n - 1$)인 그래프 위에서 모든 상호작용이 $\beta$인 이징 모형을 생각한다. 외부장은, $n \ge 1$이면 두 꼭짓점 $-n$과 $n$에서 $\beta$이고 나머지에서 $0$이며, $n = 0$이면 하나뿐인 꼭짓점에서 $2\beta$이다. 이것은 $-n - 1$과 $n + 1$까지 늘인 줄에서 양 끝의 스핀이 $1$이라는 조건을 준 것이다. $t = \tanh\beta$로 두면
   $$
   \langle \sigma_0 \rangle = \frac{2t^{n+1}}{1 + t^{2n+2}}
   $$
   이고, $n$이 $\infty$로 가면 이 수는 $0$으로 수렴한다.
:::

:::english
Let $N \ge 2$, let $J_1, \dots, J_{N-1}$ be real numbers, and consider the Ising model on the path graph with vertices $1, \dots, N$, with coupling $J_j$ on the edge $\{j, j+1\}$ and field $0$. Put $\tau_j(\sigma) = \sigma_j\sigma_{j+1}$ for $1 \le j \le N - 1$. The following hold.

1. (Products of neighbouring spins are independent) $\tau_1, \dots, \tau_{N-1}$ are mutually independent, and $\mu(\tau_j = a) = \exp(aJ_j)/(2\cosh J_j) = \tfrac{1}{2}(1 + a\tanh J_j)$ for $a \in \{-1, 1\}$. Moreover $Z = 2\prod_{j=1}^{N-1}(2\cosh J_j)$.
2. (Correlation of two spins) If $1 \le x \le y \le N$, then $\langle \sigma_x\sigma_y \rangle = \prod_{j=x}^{y-1}\tanh J_j$; for $x = y$ the right side is the empty product $1$.
3. (Exponential decay) If all $J_j$ equal $\beta$, then $\langle \sigma_x\sigma_y \rangle = (\tanh\beta)^{|x-y|}$ for $1 \le x, y \le N$. If $\beta > 0$ and $\xi = -1/\ln\tanh\beta$, then $\xi$ is a positive real number and $\langle \sigma_x\sigma_y \rangle = \exp(-|x-y|/\xi)$. We call $\xi$ the **correlation length**.
4. (Chain with fixed end spins) Let $\beta$ be real and $n \ge 0$ an integer. Consider the Ising model on the graph whose vertices are the integers $j$ with $-n \le j \le n$ and whose edges are $\{j, j+1\}$, $-n \le j \le n - 1$, with coupling $\beta$ on every edge. If $n \ge 1$, the field is $\beta$ at the two vertices $-n$ and $n$ and $0$ elsewhere; if $n = 0$, it is $2\beta$ at the only vertex. This is the chain extended to $-n-1$ and $n+1$, conditioned on both end spins being $1$. With $t = \tanh\beta$ we have $\langle \sigma_0 \rangle = 2t^{n+1}/(1 + t^{2n+2})$, and this converges to $0$ as $n \to \infty$.
:::

## 직관

한 줄에서는 스핀의 배열 대신 "이웃과 같은가 다른가"를 적어도 됩니다. 첫 스핀과 이 기록만 있으면 배열이 되살아납니다. 외부장이 없으면 가중치는 이 기록의 자리마다의 인수로 나뉘므로, 자리마다 따로 동전을 던지는 것과 같습니다. 고리가 없는 모양이라서 되는 일이고, 원으로 이으면 기록들을 모두 곱한 것이 $1$이어야 한다는 조건이 생겨 독립이 깨집니다.

$x$의 스핀이 $y$의 스핀에 주는 영향은 사이의 변을 하나씩 건너며 전해지고, 건널 때마다 $\tanh J_j$배로 약해집니다. $|\tanh\beta| < 1$이므로 $\beta$가 아무리 커도 먼 곳에서는 영향이 사라집니다. $\beta$가 크면 $\xi$가 커서 더 멀리 가지만, 끝없이 가지는 못합니다.

(4)는 같은 이야기를 경계에서 봅니다. $\beta > 0$일 때 양 끝의 바깥에 $1$을 세워 두면 가운데 스핀은 $1$ 쪽으로 기울지만, 줄이 길어지면 그 기울기가 사라집니다. 줄에서는 변 하나만 어긋나도 경계의 소식이 끊기기 때문입니다. 1차원에서는 어떤 온도에서도 경계의 기억이 남지 않습니다.

## 증명

:::idea
$\sigma$를 $(\sigma_1, \tau_1, \dots, \tau_{N-1})$로 바꾸면 가중치가 $\prod \exp(J_j\tau_j)$이고 새 변수들은 자유롭게 고를 수 있다. $\sigma_x\sigma_y$는 $x$부터 $y$ 앞까지의 $\tau_j$의 곱이다.
:::

:::hint
$\sigma_x\sigma_y$를 $\tau_j$들로 나타내어 보자. 가운데의 스핀들은 두 번씩 나온다.
:::

:::hint
(4)에서는 양 끝을 하나씩 늘인 줄에서 $\sigma_{-n-1}$, $\sigma_0$, $\sigma_{n+1}$의 값이 정해질 확률을 스핀의 곱의 기댓값으로 써 보자.
:::

:::proof
**(1)의 증명.** $\sigma$를 $(\sigma_1, (\tau_1(\sigma), \dots, \tau_{N-1}(\sigma)))$로 보내는 함수는 $\{-1, 1\}^{\{1, \dots, N\}}$에서 $\{-1, 1\} \times \{-1, 1\}^{\{1, \dots, N-1\}}$로의 전단사이다. $\sigma_{j+1} = \sigma_j\tau_j$이므로 $\sigma_1$과 $\tau_1, \dots, \tau_{N-1}$에서 $\sigma$가 차례로 하나씩 정해지고, $\sigma_1$과 $\tau_j$를 어떻게 골라도 이렇게 만든 $\sigma$에서 $\sigma_j\sigma_{j+1} = \tau_j$이기 때문이다. $\sigma$의 가중치는 $\prod_{j=1}^{N-1} \exp(J_j\tau_j)$이고 $\sigma_1$에 달려 있지 않다. 따라서 $a_1, \dots, a_{N-1} \in \{-1, 1\}$이면
$$
\begin{aligned}
&\mu(\tau_1 = a_1, \dots, \tau_{N-1} = a_{N-1}) \\
&\quad = \frac{2}{Z}\prod_{j=1}^{N-1} \exp(J_ja_j)
\end{aligned}
$$
이다. 모든 $a$에서 더하면 [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (2)에 의해
$$
\begin{aligned}
1 &= \frac{2}{Z}\prod_{j=1}^{N-1} \bigl(\exp(J_j) + \exp(-J_j)\bigr) \\
&= \frac{2}{Z}\prod_{j=1}^{N-1} (2\cosh J_j)
\end{aligned}
$$
이므로 $Z$의 식이 나오고, 앞의 확률은 $\prod_j \rho_j(a_j)$, $\rho_j(a) = \exp(aJ_j)/(2\cosh J_j)$이다. $\rho_j(1) + \rho_j(-1) = 1$이므로 $j$번째를 뺀 나머지 $a_i$에서 더하면 $\mu(\tau_j = a_j) = \rho_j(a_j)$이다. 따라서 결합 확률이 각각의 확률의 곱이고, 값이 $\{-1, 1\}$에 있으므로 [[independent-random-variables|독립인 확률변수]]의 (1)의 (ii)에 의해 서로 독립이다. $\exp(aJ_j) = \cosh J_j + a\sinh J_j$이므로 $\rho_j(a) = \frac{1}{2}(1 + a\tanh J_j)$이다.

**(2)의 증명.** $x \le y$이면 $\prod_{j=x}^{y-1} \tau_j = \prod_{j=x}^{y-1} \sigma_j\sigma_{j+1} = \sigma_x\sigma_y$이다. $x < j < y$인 $\sigma_j$는 두 번 나오고 $\sigma_j^2 = 1$이기 때문이다. (1)의 결합 확률과 유한 합들의 곱의 전개의 (2)에 의해
$$
\begin{aligned}
&\langle \sigma_x\sigma_y \rangle \\
&= \sum_{a} \prod_{j=x}^{y-1} a_j \prod_{j=1}^{N-1} \rho_j(a_j) \\
&= \prod_{j=x}^{y-1} \bigl(\rho_j(1) - \rho_j(-1)\bigr) \\
&= \prod_{j=x}^{y-1} \tanh J_j
\end{aligned}
$$
이다. 합은 $a \in \{-1, 1\}^{\{1, \dots, N-1\}}$ 위의 합이고, 곱 $\prod_{j=x}^{y-1}$에 들지 않는 $j$의 인수는 $\rho_j(1) + \rho_j(-1) = 1$이다.

**(3)의 증명.** $x \le y$이면 (2)에서 바로 나오고, $x > y$이면 $\sigma_x\sigma_y = \sigma_y\sigma_x$이다. $\beta > 0$이면 $0 < \tanh\beta < 1$([[hyperbolic-tangent-and-inverses|쌍곡탄젠트]]의 (3))이므로 $\ln\tanh\beta < 0$이고 $\xi > 0$이다. $(\tanh\beta)^k = \exp(k\ln\tanh\beta) = \exp(-k/\xi)$이다.

**(4)의 증명.** $L$을 꼭짓점이 $-n-1 \le j \le n+1$인 정수이고 변이 $\{j, j+1\}$인 그래프라 하고, 그 위에서 상호작용이 $\beta$, 외부장이 $0$인 이징 모형을 $\mu_L$, $\langle \cdot \rangle_L$로 쓰자. $j$를 $j + n + 2$로 바꾸면 꼭짓점 $2n + 3$개인 경로 그래프이므로 (3)을 쓸 수 있다. 유한 그래프 위의 이징 모형의 (3)을 $W = \{-n, \dots, n\}$, 바깥의 배열 $\eta$, $\eta_{-n-1} = \eta_{n+1} = 1$에 쓰면, $W$ 바깥의 점과 이웃한 $W$의 점은 $-n$과 $n$이고 이웃 하나마다 외부장에 $\beta$가 더해지므로, 진술의 모형은 $\mu_L$에서 $\sigma_{-n-1} = \sigma_{n+1} = 1$이라는 조건을 준 것이다. $n = 0$이면 $0$이 두 바깥 점과 모두 이웃하므로 외부장이 $2\beta$이다.

$b \in \{-1, 1\}$라 하고 $\sigma_{-n-1} = 1$, $\sigma_0 = b$, $\sigma_{n+1} = 1$일 확률을 $P_b$라 하자. 유한 그래프 위의 이징 모형의 (5)의 (i)을 $F = \{-n-1, 0, n+1\}$에 쓴다. 외부장이 $0$이므로 같은 항목의 (1)에 의해 $|A|$가 홀수인 항은 $0$이고, (3)에 의해
$$
\begin{aligned}
8P_b &= 1 + b\langle \sigma_{-n-1}\sigma_0 \rangle_L \\
&\quad + b\langle \sigma_0\sigma_{n+1} \rangle_L + \langle \sigma_{-n-1}\sigma_{n+1} \rangle_L \\
&= 1 + 2bt^{n+1} + t^{2n+2}
\end{aligned}
$$
이다. 조건부 확률의 정의에 의해
$$
\begin{aligned}
\langle \sigma_0 \rangle &= \frac{P_1 - P_{-1}}{P_1 + P_{-1}} \\
&= \frac{2t^{n+1}}{1 + t^{2n+2}}
\end{aligned}
$$
이다. $|t| < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $t^{n+1}$은 $0$으로 수렴하고, 분모는 $1$ 이상이므로 $|\langle \sigma_0 \rangle| \le 2|t|^{n+1}$도 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[$\tanh\beta = 1/2$인 경우]
$\beta = \tfrac{1}{2}\ln 3$이면 $\tanh\beta = \tfrac{1}{2}$입니다. $\langle \sigma_1\sigma_4 \rangle = \tfrac{1}{8}$이고, 상관 길이는 $1/\ln 2$로 약 $1.44$입니다. 양 끝을 고정한 줄에서 가운데 스핀의 기댓값은 $n = 0, 1, 2$에서 차례로
$$
\tfrac{4}{5}, \quad \tfrac{8}{17}, \quad \tfrac{16}{65}
$$
입니다.
:::

:::example[변 하나를 끊은 줄]
어떤 $j$에서 $J_j = 0$이면 $\tanh J_j = 0$이므로 (2)에 의해 $x \le j < y$인 모든 $x$, $y$에서 $\langle \sigma_x\sigma_y \rangle = 0$입니다. 상호작용이 없는 변을 지우면 줄이 두 조각으로 나뉘고, 두 조각은 서로 독립입니다.
:::

:::counterexample[원으로 이으면 (2)의 식이 맞지 않는 예]
꼭짓점 셋이 서로 이웃하고 상호작용이 모두 $\beta$, $t = \tanh\beta$이면
$$
\langle \sigma_1\sigma_2 \rangle = \frac{t + t^2}{1 + t^3}
$$
입니다. $\beta > 0$이면 $0 < t < 1$이고 이 수는 $t$보다 큽니다. $1$에서 $2$로 가는 길이 직접 가는 것과 $3$을 거치는 것 둘이기 때문입니다.
:::

## 확인 질문

:::check[$\beta < 0$이면 상관은 어떤 모양인가?]
$\tanh\beta < 0$이므로 $\langle \sigma_x\sigma_y \rangle$의 부호는 $|x - y|$가 짝수이면 양, 홀수이면 음입니다. 절댓값은 $(\tanh|\beta|)^{|x - y|}$로 같은 빠르기로 줄어듭니다.
:::

:::check[(1)에서 $\sigma_1$은 $\tau_1, \dots, \tau_{N-1}$과 어떤 관계인가?]
가중치가 $\sigma_1$에 달려 있지 않으므로 $\sigma_1$은 $1$과 $-1$을 $\tfrac{1}{2}$씩의 확률로 갖고, $\sigma_1, \tau_1, \dots, \tau_{N-1}$은 서로 독립입니다. 그래서 이 모형의 배열은 첫 스핀을 동전으로 정하고, 차례로 확률 $\tfrac{1}{2}(1 + \tanh J_j)$로 앞의 스핀을 그대로 두거나 뒤집어 만들 수 있습니다.
:::
