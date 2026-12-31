---
title: 저온 전개
title_en: Low-Temperature Expansion
aliases: [저온 전개, 윤곽 전개, 페이얼스 어림, low-temperature expansion, contour expansion, Peierls estimate]
kind: proposition
field: statistical-mechanics
msc: ["82B20"]
level: undergrad
summary: 바깥의 스핀이 모두 +1 인 평면 상자의 이징 모형을 짝수 변 집합 위의 합으로 적는다. 역온도가 크면 변이 적은 집합의 몫이 크고, 정해진 닫힌 윤곽이 나타날 확률은 길이에 대하여 지수적으로 작다.
requires: [lattice-ising-model, ising-model-on-a-finite-graph, finite-gibbs-distribution, even-edge-sets-in-a-box, sum-over-a-finite-set, maximum-matching-and-augmenting-path, discrete-probability-space, exponential-function]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "4.2절, Exercise 33 의 1, 2, p.40"
    checked: original
    note: "출처의 연습문제는 바깥 면에 + 를 준 쌍대 그래프의 분배함수를 짝수 부분그래프로 나타내라고 하고 답을 싣지 않는다. (1)과 (2)는 상자에서 그 답을 적은 것이다."
  - ref: bonati-peierls-argument
    loc: "2절, 윤곽 안의 스핀을 뒤집는 문단과 식 (11)–(12), pp.6–7"
    checked: original
    note: "(3)의 어림과 증명은 출처의 (12)와 같다. 출처는 모서리를 잘라 정한 윤곽을 쓰고, 여기서는 변의 집합 M 이 닫힌 윤곽을 포함한다는 말로 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
상자 격자 그래프 $G_{a,b} = (V, E)$, 면의 집합 $F$, 바깥 면 $\infty$, 양쪽 면, 둘레 $D(A)$, 짝수 변 집합, 닫힌 윤곽은 [[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]의 것이고, 격자 위의 이징 모형과 $+$ 경계 조건은 [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 것이다. $a$, $b$는 자연수이고 $\beta \ge 0$이다. $F \subseteq \mathbb{Z}^2$을 스핀이 놓이는 자리의 집합으로 보고, 외부장이 $0$이고 $F$ 밖의 스핀이 모두 $1$인 이징 모형의 분배함수와 확률을 $Z^+_F(\beta)$, $\mu^+_F$로 쓴다. $\sigma \in \{-1, 1\}^F$에 대하여
$$
\begin{aligned}
N(\sigma) &= \{f \in F : \sigma_f = -1\}, \\
M(\sigma) &= D(N(\sigma))
\end{aligned}
$$
로 쓴다. 다음이 성립한다.

1. (변의 개수로 적은 가중치) $\sigma$를 $M(\sigma)$로 보내는 함수는 $\{-1, 1\}^F$에서 짝수 변 집합 전체의 집합으로의 전단사이다. 스핀 배열 $\sigma$의 가중치는
   $$
   \exp(\beta|E|)\exp(-2\beta|M(\sigma)|)
   $$
   이다.
2. (저온 전개)
   $$
   \begin{aligned}
   &Z^+_F(\beta) \\
   &= \exp(\beta|E|)\sum_{M}\exp(-2\beta|M|)
   \end{aligned}
   $$
   이다. $M$은 짝수 변 집합 전체를 움직인다.
3. (윤곽 하나의 확률) $\gamma \subseteq E$가 닫힌 윤곽이면
   $$
   \mu^+_F(\gamma \subseteq M(\sigma)) \le \exp(-2\beta|\gamma|)
   $$
   이다.
:::

:::english
The box grid graph $G_{a,b} = (V, E)$, the set $F$ of faces, the outer face $\infty$, the two sides of an edge, boundaries $D(A)$, even edge sets and closed contours, the Ising model on the lattice and the $+$ boundary condition are as defined earlier. Let $a$, $b$ be natural numbers and $\beta \ge 0$. Regard $F \subseteq \mathbb{Z}^2$ as the set of sites carrying spins, and write $Z^+_F(\beta)$ and $\mu^+_F$ for the partition function and the probability of the Ising model with zero external field in which all spins outside $F$ are $1$. For $\sigma \in \{-1, 1\}^F$ put
$$
\begin{aligned}
N(\sigma) &= \{f \in F : \sigma_f = -1\}, \\
M(\sigma) &= D(N(\sigma)).
\end{aligned}
$$
The following hold.

1. (Weights by numbers of edges) The function sending $\sigma$ to $M(\sigma)$ is a bijection from $\{-1, 1\}^F$ onto the set of all even edge sets. The weight of the spin configuration $\sigma$ is
   $$
   \exp(\beta|E|)\exp(-2\beta|M(\sigma)|).
   $$
2. (Low-temperature expansion)
   $$
   \begin{aligned}
   &Z^+_F(\beta) \\
   &= \exp(\beta|E|)\sum_{M}\exp(-2\beta|M|),
   \end{aligned}
   $$
   where $M$ runs over all even edge sets.
3. (Probability of one contour) If $\gamma \subseteq E$ is a closed contour, then
   $$
   \mu^+_F(\gamma \subseteq M(\sigma)) \le \exp(-2\beta|\gamma|).
   $$
:::

## 직관

스핀을 모눈의 칸마다 하나씩 놓고, 스핀이 다른 두 칸 사이의 선을 긋습니다. 상자 밖의 스핀은 모두 $+1$로 봅니다. 그은 선 하나는 이웃한 두 스핀이 어긋난 곳 하나이고, 어긋날 때마다 가중치에 $\exp(-2\beta)$가 곱해집니다. 모든 스핀이 $+1$일 때와 견주어 $\sigma_x\sigma_y$가 $1$에서 $-1$로 $2$만큼 줄기 때문입니다.

그은 선의 모양은 아무것이나 될 수 없습니다. 짝수 변 집합이어야 하고, 그것이면 됩니다. 그래서 분배함수는 짝수 변 집합 위의 합이 됩니다. $\beta$가 크면 선이 긴 항은 아주 작으므로 이 식은 저온에서 쓸모가 있습니다.

(3)의 증명은 뒤집기입니다. 닫힌 윤곽 $\gamma$가 나타난 배열에서 $\gamma$가 둘러싸는 칸의 스핀을 모두 뒤집으면 $\gamma$의 선만 지워집니다. 새 배열의 가중치는 $\exp(2\beta|\gamma|)$배이므로, 처음 배열들의 확률의 합은 그만큼 작아야 합니다.

## 증명

:::idea
변마다 양쪽 면의 스핀의 곱을 적으면, 스핀이 다른 변에서만 $-1$이다.
:::

:::hint
$N(\sigma)$를 $N(\sigma) \mathbin{\triangle} A_\gamma$로 바꾸면 둘레가 어떻게 바뀌는가?
:::

:::proof
$\sigma_\infty = 1$로 쓴다. 상자의 짝수 변 집합과 면의 (1)의 (ii)에 의해, $F$ 안의 이웃한 두 자리의 쌍은 양쪽 면이 $F$에 드는 변과 하나씩 대응하고, $f \in F$와 $F$ 밖의 이웃의 쌍은 양쪽 면이 $f$와 $\infty$인 변과 하나씩 대응한다. 따라서 변 $e$의 양쪽 면을 $s_e$, $t_e$로 쓰면 스핀 배열 $\sigma$의 가중치는
$$
\exp\Bigl(\beta\sum_{e \in E}\sigma_{s_e}\sigma_{t_e}\Bigr)
$$
이다.

**(1)** $\sigma$를 $N(\sigma)$로 보내는 함수는 $\{-1, 1\}^F$에서 $\mathscr{P}(F)$로의 전단사이고, $A$를 $D(A)$로 보내는 함수는 $\mathscr{P}(F)$에서 짝수 변 집합 전체의 집합으로의 전단사이다(상자의 짝수 변 집합과 면의 (2)). $\sigma_{s_e}\sigma_{t_e} = -1$인 것은 정확히 양쪽 면 가운데 하나만 $N(\sigma)$에 들 때, 곧 $e \in M(\sigma)$일 때이고, 아니면 $\sigma_{s_e}\sigma_{t_e} = 1$이다. 따라서 $\sum_{e \in E}\sigma_{s_e}\sigma_{t_e} = |E| - 2|M(\sigma)|$이다.

**(2)** (1)의 가중치를 모든 $\sigma$에서 더하고 전단사로 옮긴 것이다.

**(3)** $\gamma$가 둘러싸는 면의 집합을 $A_\gamma$라 하면 $D(A_\gamma) = \gamma$이다. $\sigma$에 대하여 $A_\gamma$에서 스핀을 뒤집은 배열을 $\sigma'$이라 하면 $N(\sigma') = N(\sigma) \mathbin{\triangle} A_\gamma$이므로 $M(\sigma') = M(\sigma) \mathbin{\triangle} \gamma$이다. $\gamma \subseteq M(\sigma)$이면 $|M(\sigma')| = |M(\sigma)| - |\gamma|$이고, (1)에 의해 $\mu^+_F(\sigma) = \exp(-2\beta|\gamma|)\mu^+_F(\sigma')$이다. $\sigma$를 $\sigma'$으로 보내는 함수는 두 번 하면 제자리로 오므로 단사이다. $\gamma \subseteq M(\sigma)$인 모든 $\sigma$에서 더하면
$$
\begin{aligned}
&\mu^+_F(\gamma \subseteq M(\sigma)) \\
&= \exp(-2\beta|\gamma|)\sum_{\sigma:\,\gamma \subseteq M(\sigma)}\mu^+_F(\sigma') \\
&\le \exp(-2\beta|\gamma|)
\end{aligned}
$$
이다. 서로 다른 배열의 확률을 더한 것은 $1$ 이하이기 때문이다.
:::

## 예시와 반례

:::example[자리가 둘인 상자]
$a = 2$, $b = 1$이면 $|E| = 7$이고 짝수 변 집합은 $\emptyset$, 길이 $4$인 윤곽 둘, 길이 $6$인 윤곽 하나입니다. 따라서
$$
\begin{aligned}
&Z^+_F(\beta) \\
&= \exp(7\beta) \\
&\quad \cdot \bigl(1 + 2\exp(-8\beta) + \exp(-12\beta)\bigr)
\end{aligned}
$$
입니다. 직접 세어도 같습니다. 두 자리는 저마다 상자 밖의 이웃이 셋이므로, 스핀이 $(1, 1)$이면 지수가 $7\beta$, 하나만 $-1$이면 $-\beta$, $(-1, -1)$이면 $-6\beta + \beta = -5\beta$입니다.
:::

:::example[자리가 하나일 때의 (3)]
$a = b = 1$이면 $\mu^+_F(\sigma_f = -1) = \dfrac{\exp(-8\beta)}{1 + \exp(-8\beta)}$이고, 이것은 하나뿐인 닫힌 윤곽이 나타날 확률입니다. (3)의 어림 $\exp(-8\beta)$보다 조금 작습니다. $\beta = 0$이면 확률은 $\frac{1}{2}$이고 어림은 $1$입니다.
:::

:::counterexample[두 윤곽이 나타나는 사건은 독립이 아닐 수 있다]
자리가 둘인 상자에서 $\beta = 0$이면 네 배열의 확률이 모두 $\frac{1}{4}$입니다. 두 면의 윤곽을 $\gamma_1$, $\gamma_2$라 하면 두 윤곽은 변 하나를 함께 가지므로, $\gamma_1 \subseteq M(\sigma)$이고 $\gamma_2 \subseteq M(\sigma)$인 배열은 없습니다. $\gamma_1 \cup \gamma_2$는 짝수 변 집합이 아니기 때문입니다. 각각의 확률은 $\frac{1}{4}$이지만 함께 나타날 확률은 $0$입니다.
:::

## 확인 질문

:::check[바깥의 스핀이 모두 −1 이면 분배함수가 달라지는가?]
달라지지 않습니다. 모든 스핀의 부호를 바꾸면 이웃한 스핀의 곱은 그대로이므로, 바깥이 모두 $-1$인 모형은 바깥이 모두 $+1$인 모형을 뒤집은 것입니다. $M$은 이때 스핀이 $+1$인 자리의 집합의 둘레가 됩니다.
:::

:::check[바깥에 조건을 두지 않으면 같은 식이 성립하는가?]
그대로는 성립하지 않습니다. 바깥의 스핀이 없으면 양쪽 면이 모두 $F$에 드는 변만 가중치에 나타나므로 $D(N(\sigma))$의 바깥쪽 변은 세지 않아야 합니다. 또 $\sigma$와 $-\sigma$가 같은 변들에서 어긋나므로 대응도 일대일이 아닙니다.
:::
