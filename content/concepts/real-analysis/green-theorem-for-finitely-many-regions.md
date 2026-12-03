---
title: 유한 개의 단순 영역과 그린 정리
title_en: Green's Theorem for Finitely Many Simple Regions
aliases: [여러 단순 영역의 그린 정리, 잘라서 쓰는 그린 정리, Green's theorem for a union of simple regions]
kind: theorem
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "평면의 열린집합 U 에 들어 있는 유한 개의 세로 단순 영역 또는 가로 단순 영역 K₁, …, K_N 에 대하여, 경계 곡선열들을 따른 P dx + Q dy 의 적분의 합은 ∂₁Q − ∂₂P 의 K_i 위의 적분의 합과 같다. 서로 다른 두 영역의 교집합이 모두 부피가 0 이면, 합집합 K 는 조르당 가측이고 오른쪽은 ∂₁Q − ∂₂P 의 K 위의 적분이다."
requires: [set, subset, function, set-operations, real-number-arithmetic, real-function-space, finite-sum-of-reals, linearity-and-order-of-finite-sums, open-set-in-metric-space, partial-derivative, continuously-differentiable-map, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, curve-on-a-closed-interval, chain-of-curves, vector-field-and-line-integral, properties-of-line-integrals, simple-regions-in-the-plane, green-theorem]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Theorem 10.6.4 뒤 문단 (p.129), Example 10.6.5 (p.131)"
    checked: original
    note: "출처는 Theorem 10.6.4 뒤에서 일반 영역의 Green's theorem 이 'cutting up the general domain into smaller domains on which to apply the special case' 로 특수한 경우에서 따른다고 적고, Example 10.6.5 에서 직사각형과 원 사이의 영역을 축을 따라 네 조각으로 잘라 'The dashed lines are oriented in opposite directions for the two U_j that share them, and so when we integrate along both, the integrals cancel' 이라고 적은 뒤 네 조각의 경계 적분의 합에 Green's theorem 을 쓴다. 이 항목의 (1)은 조각마다 그린 정리를 쓴 것을 더한 것이고, (2)는 조각들의 교집합이 부피가 0 일 때 오른쪽을 합집합 위의 적분으로 모은 것이다. 이 항목은 지워지는 곡선의 쌍이나 남는 곡선열이 합집합의 경계라는 것을 진술하지 않는다. 예시 '세로 선으로 둘로 자른 직사각형'은 자른 선 위의 두 적분이 지워지는 것을 출처의 이 문장처럼 직접 보인다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 값(꺾인 그래프의 7/3, 가로 영역의 1/3, 2/3)과 출처 위치(Trench Example 7.2.6)를 표본 확인했고, 이름 '그린 등식'을 쓰지 않게 한 고침을 word-diff 로 읽었다."
added: 2026-12-03
---

:::statement
세로 단순 영역, 가로 단순 영역, 그 자료와 경계 곡선열은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 것이고, 표기 $\int_\Gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이며, $\int_K (\partial_1 Q - \partial_2 P)$는 [[green-theorem|그린 정리]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 유한 개의 합집합 $K_1 \cup \dots \cup K_N$과 그것이 조르당 가측이라는 것은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)의 것이다. 유한 합은 [[finite-sum-of-reals]]의 것이다.

$U$를 $\mathbb{R}^2$의 열린집합, $P, Q : U \to \mathbb{R}$를 연속미분가능한 함수라 하자. $N$이 자연수이고, $1 \le i \le N$인 정수 $i$마다 $K_i \subseteq U$가 어떤 자료의 세로 단순 영역이거나 어떤 자료의 가로 단순 영역이며 $\Gamma_i$가 그 자료의 경계 곡선열이라 하자.

1. (경계 적분의 합) 
   $$
   \begin{aligned}
   &\sum_{i=1}^{N} \int_{\Gamma_i} P\,dx + Q\,dy \\
   &\quad = \sum_{i=1}^{N} \int_{K_i} (\partial_1 Q - \partial_2 P)
   \end{aligned}
   $$
   이다.
2. (합집합 위의 적분) $i \ne j$인 $\{1, \dots, N\}$의 모든 원소 $i$, $j$에서 $K_i \cap K_j$가 부피가 $0$이라 하고 $K = K_1 \cup \dots \cup K_N$이라 하자. 그러면 $K$는 조르당 가측이고, $z$에서의 값이 $\partial_1 Q(z) - \partial_2 P(z)$인 함수를 $K$로 제한한 함수는 $K$ 위에서 리만 적분가능하며
   $$
   \begin{aligned}
   &\sum_{i=1}^{N} \int_{\Gamma_i} P\,dx + Q\,dy \\
   &\quad = \int_K (\partial_1 Q - \partial_2 P)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open, $P, Q : U \to \mathbb{R}$ continuously differentiable, and $K_1, \dots, K_N \subseteq U$ vertically or horizontally simple regions with boundary chains $\Gamma_1, \dots, \Gamma_N$.

1. $\sum_i \int_{\Gamma_i} P\,dx + Q\,dy = \sum_i \int_{K_i} (\partial_1 Q - \partial_2 P)$.
2. If $K_i \cap K_j$ has content zero whenever $i \ne j$, then $K = K_1 \cup \dots \cup K_N$ is Jordan measurable and $\sum_i \int_{\Gamma_i} P\,dx + Q\,dy = \int_K (\partial_1 Q - \partial_2 P)$.
:::

## 직관

하나의 단순 영역으로 쓸 수 없는 집합도 몇 개의 단순 영역으로 자르면 조각마다 그린 정리를 쓸 수 있습니다. 조각들의 경계 적분을 모두 더하면 오른쪽은 조각 위의 적분의 합이고, 조각들이 부피가 $0$인 곳(자른 선)에서만 겹치면 그것이 전체 위의 적분입니다.

왼쪽에서는 자른 선이 두 조각의 경계 곡선열에 모두 나타나곤 합니다. 예시 '세로 선으로 둘로 자른 직사각형'과 확인 질문의 두 삼각형에서는 한 조각의 경계 곡선열이 자른 선을 한 방향으로, 이웃 조각의 경계 곡선열이 반대 방향으로 지나므로, 두 적분이 [[properties-of-line-integrals|선적분의 성질]]의 (5)(뒤집기)에 의해 지워지고 바깥 둘레를 따른 적분만 남습니다. 자른 선이 한 곡선의 일부일 때는 먼저 그 곡선을 쪼개야 하는 등, 어느 곡선이 어느 곡선과 지워지는지는 자르는 방법마다 다릅니다. 그래서 이 항목은 그것을 진술에 넣지 않고 쓰는 자리에서 하나하나 밝히게 둡니다.

(2)의 가정이 빠지면 같은 부분을 두 번 세게 됩니다(반례 '같은 정사각형을 두 번 쓴 경우').

## 증명

:::idea
조각마다 그린 정리를 쓰고 더한 뒤, 영역 위의 적분의 유한 가법성으로 오른쪽을 모읍니다.
:::

:::proof
**1의 증명.** [[green-theorem|그린 정리]]의 (1)에 의해 모든 $i$에서 $z$에서의 값이 $\partial_1 Q(z) - \partial_2 P(z)$인 함수를 $K_i$로 제한한 함수는 $K_i$ 위에서 리만 적분가능하고 $\int_{\Gamma_i} P\,dx + Q\,dy = \int_{K_i} (\partial_1 Q - \partial_2 P)$이다. 항마다 같은 두 유한 합은 같다.

**2의 증명.** 이 함수를 $h : U \to \mathbb{R}$라 하자. [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (2)에 의해 모든 $K_i$는 조르당 가측이므로 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)에 의해 $K$는 조르당 가측이다. $h$를 $K$로 제한한 함수를 다시 $K_i$로 제한한 것은 $h$를 $K_i$로 제한한 함수이고, 1의 증명에서 이것은 $K_i$ 위에서 리만 적분가능하다. [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (5)에 의해 $h$를 $K$로 제한한 함수는 $K$ 위에서 리만 적분가능하고 $\int_K h = \sum_{i=1}^{N} \int_{K_i} h$이다. 이것과 (1)을 합치면 된다.
:::

## 예시와 반례

:::example[세로 선으로 둘로 자른 직사각형]
$E = \{(x, y) : 0 \le x \le 2,\ 0 \le y \le 1\}$, $E_1 = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le 1\}$, $E_2 = \{(x, y) : 1 \le x \le 2,\ 0 \le y \le 1\}$을 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)의 세로 자료 $(0, 2, \{0, 2\}, 0, 1)$, $(0, 1, \{0, 1\}, 0, 1)$, $(1, 2, \{1, 2\}, 0, 1)$의 세로 단순 영역이라 하고, 경계 곡선열을 $\Gamma$, $\Gamma_1$, $\Gamma_2$라 하자. 세 자료의 아래·위 그래프는 값이 $0$, $1$인 상수함수이므로 세로 변은 모두 $\lambda_x = \sigma_{(x, 0), (x, 1)}$ 꼴이고
$$
\begin{aligned}
\Gamma &= (\beta, \lambda_2, \theta^-, \lambda_0^-), \\
\Gamma_1 &= (\beta^1, \lambda_1, (\theta^1)^-, \lambda_0^-), \\
\Gamma_2 &= (\beta^2, \lambda_2, (\theta^2)^-, \lambda_1^-)
\end{aligned}
$$
입니다. 여기서 $\beta(x) = (x, 0)$, $\theta(x) = (x, 1)$은 $[0, 2]$ 위의 곡선이고, $\beta^1$, $\theta^1$과 $\beta^2$, $\theta^2$는 같은 식의 $[0, 1]$, $[1, 2]$ 위의 곡선, 곧 $\beta$, $\theta$를 그 구간으로 제한한 곡선입니다.

$U \supseteq E$가 열린집합이고 $G$가 $U$ 위의 벡터장이라 하자. [[properties-of-line-integrals|선적분의 성질]]의 (3)(쪼개기, $c = 1$)에 의해 $\int_\beta G = \int_{\beta^1} G + \int_{\beta^2} G$이고, $\theta$도 같으므로 같은 항목의 (5)에 의해 $\int_{\theta^-} G = \int_{(\theta^1)^-} G + \int_{(\theta^2)^-} G$입니다. 자른 선 $\lambda_1$은 $\Gamma_1$에 그대로, $\Gamma_2$에 뒤집혀 나타나므로 같은 (5)에 의해 두 적분의 합이 $0$입니다. 따라서
$$
\int_{\Gamma_1} G + \int_{\Gamma_2} G = \int_\Gamma G
$$
입니다.

한편 $E_1 \cap E_2 = \{(1, y) : 0 \le y \le 1\}$은 $\sigma_{(1, 0), (1, 1)}$의 상이므로 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (9)에 의해 부피가 $0$이고, $E_1 \cup E_2 = E$입니다. 그래서 $P$, $Q$가 $U$ 위에서 연속미분가능하면 (2)는 $\int_{\Gamma_1} + \int_{\Gamma_2} = \int_E (\partial_1 Q - \partial_2 P)$를 주고, 이것은 위의 등식과 [[green-theorem|그린 정리]]의 (1)이 $E$에 대해 주는 값과 같습니다.
:::

:::counterexample[같은 정사각형을 두 번 쓴 경우]
$N = 2$이고 $K_1 = K_2 = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le 1\}$(두 자료 모두 $(0, 1, \{0, 1\}, 0, 1)$)이라 하자. $U = \mathbb{R}^2$, $P(x, y) = -y$, $Q(x, y) = x$이면 $\partial_1 Q - \partial_2 P$는 값이 $2$인 상수함수이므로 (1)의 오른쪽은 $2 + 2 = 4$입니다([[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)와 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (2)의 $\operatorname{vol}(K_1) = \int_0^1 (1 - 0)\,dx = 1$). 그런데 $K_1 \cup K_2 = K_1$ 위의 적분은 $2$입니다. $K_1 \cap K_2 = K_1$은 부피가 $1$이라 부피가 $0$인 집합이 아니므로([[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3)) (2)의 가정이 성립하지 않고, 결론도 깨집니다.
:::

## 확인 질문

:::check[$N = 1$이면 (1)과 (2)는 무엇을 말하는가?]
(1)은 [[green-theorem|그린 정리]]의 (1) 그대로입니다. (2)의 가정은 $i \ne j$인 쌍이 없어 저절로 성립하고, $K = K_1$이므로 결론도 같은 것입니다.
:::

:::check[정사각형을 대각선으로 자른 두 삼각형에서, 대각선을 따라 가는 두 곡선의 적분의 합은?]
$K_1 = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le x\}$(자료 $(0, 1, \{0, 1\}, f, g)$, $f(x) = 0$, $g(x) = x$)와 $K_2 = \{(x, y) : 0 \le x \le 1,\ x \le y \le 1\}$(자료 $(0, 1, \{0, 1\}, g, h)$, $h(x) = 1$)이라 합시다. $\Gamma_1$의 위 그래프는 뒤집혀 들어가므로 $\Gamma_1$에는 $g$의 그래프 곡선, 곧 $x$에서의 값이 $(x, x)$인 곡선의 뒤집은 곡선이 있고, $\Gamma_2$의 아래 그래프는 같은 그래프 곡선 그대로입니다. [[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해 두 적분의 합은 $0$입니다. 또 $K_1 \cap K_2 = \{(x, x) : 0 \le x \le 1\}$은 $\sigma_{(0, 0), (1, 1)}$의 상이므로 부피가 $0$이고([[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (9)), (2)를 쓸 수 있습니다.
:::
