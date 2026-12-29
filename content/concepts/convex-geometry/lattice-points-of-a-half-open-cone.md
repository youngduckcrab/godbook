---
title: 반열린 단체 뿔의 격자점
title_en: Lattice Points of a Half-Open Simplicial Cone
aliases: [반열린 뿔, 반열린 평행육면체, 기본 평행육면체의 격자점, half-open simplicial cone, half-open parallelepiped, fundamental parallelepiped]
kind: theorem
field: convex-geometry
msc: ["52B20", "52C07"]
level: undergrad
summary: "일차독립인 정수 벡터들이 생성하는 뿔에서 몇 개의 계수를 양수로 제한한 반열린 뿔을 생각한다. 이 뿔의 격자점은 유한 개의 격자점을 가진 반열린 평행육면체의 점에 생성원을 0 번 이상 더한 것으로 정확히 한 가지로 쓰인다. 생성원의 합에서 빼는 함수는 평행육면체의 격자점을, 열린 쪽과 닫힌 쪽을 맞바꾼 평행육면체의 격자점과 일대일로 짝짓는다."
requires: [linear-independence, dimension-of-subspace, dimension, floor-function, number-of-functions, subset-of-finite-set, sum-over-a-finite-set, linear-map, injective-surjective-bijective]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4 절 Theorem 5.4.1 의 증명 개요, Step 1, p.89–90"
    checked: original
    note: "출처는 계수를 모두 0 이상 1 미만으로 한 평행육면체와 모두 0 초과 1 이하로 한 평행육면체의 두 경우를 다루고, 앞의 평행육면체를 생성원의 정수 결합만큼 옮긴 것들이 뿔을 덮는다는 것과 뒤의 평행육면체가 앞의 평행육면체에 −1 을 곱해 생성원의 합만큼 옮긴 것이라는 것을 말한다. 이 항목의 (1)과 (3)은 이 두 문장을 자리마다 열리고 닫힌 쪽이 다른 평행육면체로 넓힌 것이다. 출처의 생성원은 (v, 1) 꼴이고, 이 항목은 일차독립인 정수 벡터이면 된다."
  - ref: koppe-verdoolaege-half-open
    loc: "3.1 절, 식 (27)과 그 뒤 문단과 Lemma 9, p.11–12"
    checked: original
    note: "출처는 반열린 단체 뿔의 생성함수를 적으면서 평행육면체의 부등식 가운데 몇 개의 열린 쪽과 닫힌 쪽을 바꾼다. 이 항목의 평행육면체 Π_I 가 이것에 해당한다. Lemma 9 는 닫힌 쪽의 계수에는 x − ⌊x⌋ 를, 열린 쪽의 계수에는 x − ⌈x − 1⌉ 을 써서 평행육면체의 점을 얻는다. 예시 '정수인 계수에서 두 방법이 갈리는 곳' 이 이 구별과 같은 발상이다."
  - ref: beck-haase-sottile-brion
    loc: "'Proofs' 절, 뿔 ℝ≥0(0, 1) + ℝ≥0(2, 1) 의 예, p.4; 단체 뿔의 생성함수, p.5"
    checked: original
    note: "출처는 계수가 모두 0 이상 1 미만인 평행육면체를 생성원의 정수 결합만큼 옮긴 것들이 뿔을 덮는다고 적는다. (1)에서 I 가 공집합인 경우이다. 예시 '평면의 반열린 평행육면체' 의 첫 평행육면체는 p.4 의 예처럼 격자점이 (0, 0) 과 (1, 1) 의 두 개이고, 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$은 자연수, $d \ge 0$은 정수이고 $w_0, \dots, w_d \in \mathbb{Z}^N$은 $\mathbb{R}^N$에서 [[linear-independence|일차독립]]이다. 이때 $d + 1 \le N$이다. $D = \{0, 1, \dots, d\}$로 두고 $I \subseteq D$라 하자. $I = \emptyset$이나 $I = D$여도 된다.

**반열린 뿔과 반열린 평행육면체.** $\mathbb{R}^N$의 부분집합 $K_I$와 $\Pi_I$를 다음과 같이 정한다.

- $K_I$는 $i \in D - I$이면 $\lambda_i \ge 0$이고 $i \in I$이면 $\lambda_i > 0$인 실수 $\lambda_0, \dots, \lambda_d$로 $\sum_{i=0}^{d} \lambda_i w_i$로 쓰이는 점 전체의 집합이다.
- $\Pi_I$는 $i \in D - I$이면 $0 \le \lambda_i < 1$이고 $i \in I$이면 $0 < \lambda_i \le 1$인 실수 $\lambda_0, \dots, \lambda_d$로 $\sum_{i=0}^{d} \lambda_i w_i$로 쓰이는 점 전체의 집합이다.

$K_I$를 $w_0, \dots, w_d$와 $I$가 정하는 **반열린 단체 뿔**(half-open simplicial cone), $\Pi_I$를 그 **반열린 평행육면체**(half-open parallelepiped)라 한다. $w_0, \dots, w_d$가 일차독립이므로 점마다 계수 $\lambda_i$는 하나로 정해진다. 다음이 성립한다.

1. (한 가지로 쓰기) $z \in \Pi_I \cap \mathbb{Z}^N$이고 $k_0, \dots, k_d$가 $0$ 이상인 정수이면 $z + \sum_{i=0}^{d} k_i w_i \in K_I \cap \mathbb{Z}^N$이다. 거꾸로 $K_I \cap \mathbb{Z}^N$의 점마다 그 점을 이렇게 쓰는 $z \in \Pi_I \cap \mathbb{Z}^N$과 $0$ 이상인 정수 $k_0, \dots, k_d$가 정확히 한 벌 있다.
2. (유한하다) $\Pi_I \cap \mathbb{Z}^N$은 유한집합이다.
3. (열린 쪽과 닫힌 쪽 맞바꾸기) $w = \sum_{i=0}^{d} w_i$라 하자. $z$를 $w - z$로 보내는 함수는 $\Pi_I \cap \mathbb{Z}^N$에서 $\Pi_{D - I} \cap \mathbb{Z}^N$으로의 [[injective-surjective-bijective|전단사]]이다.
4. (두 끝의 점) $0 \in \Pi_I$인 것은 정확히 $I = \emptyset$일 때이고, $w \in \Pi_I$인 것은 정확히 $I = D$일 때이다.
5. (높이) $c > 0$이 실수이고 $h : \mathbb{R}^N \to \mathbb{R}$가 모든 $i \in D$에서 $h(w_i) = c$인 [[linear-map|선형사상]]이라 하자. $z \in \Pi_I$이면 $0 \le h(z) \le c(d + 1)$이고 $h(w - z) = c(d + 1) - h(z)$이다. $h(z) = 0$인 $z \in \Pi_I$가 있는 것은 정확히 $I = \emptyset$일 때이고 그때 $z = 0$이다. $h(z) = c(d + 1)$인 $z \in \Pi_I$가 있는 것은 정확히 $I = D$일 때이고 그때 $z = w$이다.
:::

:::english
$N$ is a natural number, $d \ge 0$ is an integer, and $w_0, \dots, w_d \in \mathbb{Z}^N$ are linearly independent in $\mathbb{R}^N$. Then $d + 1 \le N$. Put $D = \{0, 1, \dots, d\}$ and let $I \subseteq D$. $I = \emptyset$ and $I = D$ are allowed.

**Half-open cones and half-open parallelepipeds.** Define subsets $K_I$ and $\Pi_I$ of $\mathbb{R}^N$ as follows.

- $K_I$ is the set of all points written as $\sum_{i=0}^{d} \lambda_i w_i$ with real numbers $\lambda_0, \dots, \lambda_d$ such that $\lambda_i \ge 0$ for $i \in D - I$ and $\lambda_i > 0$ for $i \in I$.
- $\Pi_I$ is the set of all points written as $\sum_{i=0}^{d} \lambda_i w_i$ with real numbers $\lambda_0, \dots, \lambda_d$ such that $0 \le \lambda_i < 1$ for $i \in D - I$ and $0 < \lambda_i \le 1$ for $i \in I$.

$K_I$ is called the **half-open simplicial cone** determined by $w_0, \dots, w_d$ and $I$, and $\Pi_I$ its **half-open parallelepiped**. Since $w_0, \dots, w_d$ are linearly independent, the coefficients $\lambda_i$ are uniquely determined by the point. The following hold.

1. (Unique expression) If $z \in \Pi_I \cap \mathbb{Z}^N$ and $k_0, \dots, k_d$ are integers at least $0$, then $z + \sum_{i=0}^{d} k_i w_i \in K_I \cap \mathbb{Z}^N$. Conversely, for each point of $K_I \cap \mathbb{Z}^N$ there is exactly one choice of $z \in \Pi_I \cap \mathbb{Z}^N$ and integers $k_0, \dots, k_d$ at least $0$ writing the point in this way.
2. (Finiteness) $\Pi_I \cap \mathbb{Z}^N$ is a finite set.
3. (Exchanging the open and closed sides) Let $w = \sum_{i=0}^{d} w_i$. The function sending $z$ to $w - z$ is a bijection from $\Pi_I \cap \mathbb{Z}^N$ to $\Pi_{D - I} \cap \mathbb{Z}^N$.
4. (The two end points) $0 \in \Pi_I$ exactly when $I = \emptyset$, and $w \in \Pi_I$ exactly when $I = D$.
5. (Height) Let $c > 0$ be real and let $h : \mathbb{R}^N \to \mathbb{R}$ be a linear map with $h(w_i) = c$ for all $i \in D$. If $z \in \Pi_I$, then $0 \le h(z) \le c(d + 1)$ and $h(w - z) = c(d + 1) - h(z)$. There is $z \in \Pi_I$ with $h(z) = 0$ exactly when $I = \emptyset$, and then $z = 0$. There is $z \in \Pi_I$ with $h(z) = c(d + 1)$ exactly when $I = D$, and then $z = w$.
:::

## 직관

모눈종이에 비스듬한 두 정수 벡터를 그리고, 두 벡터가 만드는 평행사변형으로 뿔을 타일처럼 덮는다고 합시다. 타일마다 격자점이 놓인 모양은 똑같습니다. 그래서 타일 하나의 격자점만 알면 뿔의 격자점을 모두 압니다. 타일의 변이 이웃한 타일과 겹치지 않으려면 마주 보는 두 변 가운데 하나만 가져야 합니다.

보통은 원점 쪽의 변을 갖습니다. 뿔의 한 면을 뺀 반열린 뿔에서는 그 면에 붙은 변을 가질 수 없으므로 맞은편 변을 갖습니다. 계수의 범위가 $0 \le \lambda < 1$에서 $0 < \lambda \le 1$로 바뀌는 것이 이것입니다.

(3)은 타일을 한가운데를 중심으로 반 바퀴 돌리는 것입니다. 마주 보는 변이 서로 자리를 바꾸므로 갖는 변과 내주는 변도 뒤바뀝니다. 꼭짓점이 정수점이므로 격자점은 격자점으로 갑니다.

## 증명

:::idea
실수 $\lambda$에서 정수 하나를 빼어 $0 \le \lambda - k < 1$로 만드는 정수 $k$는 하나뿐이고, $0 < \lambda - k \le 1$로 만드는 정수 $k$도 하나뿐이다. 앞의 것은 바닥이고, 뒤의 것은 $\lambda$보다 작은 가장 큰 정수이다. $\lambda$가 정수일 때 둘이 다르다. 계수마다 알맞은 쪽을 쓴다.
:::

:::hint
$0 < \lambda - k \le 1$인 정수 $k$를 바닥으로 적으면 $k = -\lfloor -\lambda \rfloor - 1$입니다.
:::

:::hint
(2)는 $\Pi_I$의 점의 좌표가 모두 $\sum_i \lvert w_i \text{의 좌표} \rvert$ 이하라는 것을 쓰면 됩니다.
:::

:::proof
$\mathbb{R}^N$의 차원은 $N$이고([[dimension|차원]]의 4), [[dimension-of-subspace|부분공간의 차원]]의 4와 2에 의해 일차독립인 $d + 1$개의 벡터가 있으면 $d + 1 \le N$이다.

(가) $\lambda$가 실수라 하자. [[floor-function|바닥 함수]]의 1에 의해 $0 \le \lambda - k < 1$인 정수 $k$는 $k = \lfloor \lambda \rfloor$ 하나이다. $0 < \lambda - k \le 1$은 $-k - 1 \le -\lambda < -k$와 같은 말이므로, 같은 1에 의해 이것을 만족하는 정수 $k$는 $-k - 1 = \lfloor -\lambda \rfloor$인 것, 곧 $k = -\lfloor -\lambda \rfloor - 1$ 하나이다. 이것은 $\lambda$보다 작은 정수 가운데 가장 큰 것이다. $\lambda \ge 0$이면 앞의 $k$는 $k > \lambda - 1 \ge -1$이므로 $k \ge 0$이다. $\lambda > 0$이면 뒤의 $k$는 $k \ge \lambda - 1 > -1$이므로 $k \ge 0$이다.

**(1)의 증명.** $z = \sum_i \mu_i w_i \in \Pi_I \cap \mathbb{Z}^N$이고 $k_i \ge 0$이면 $z + \sum_i k_i w_i$는 계수가 $\mu_i + k_i$인 정수점이다. $\mu_i + k_i \ge \mu_i$이므로 이 점은 $K_I$에 든다.

$y = \sum_i \lambda_i w_i \in K_I \cap \mathbb{Z}^N$이라 하자. $y = z + \sum_i k_i w_i$이고 $z \in \Pi_I$이며 $k_i$가 정수이면, 계수가 하나로 정해지므로 $z$의 계수는 $\lambda_i - k_i$이다. $z \in \Pi_I$라는 것은 $i \in D - I$에서 $0 \le \lambda_i - k_i < 1$이고 $i \in I$에서 $0 < \lambda_i - k_i \le 1$이라는 것이므로, (가)에 의해 $k_i$는 많아야 한 벌이고 $z = y - \sum_i k_i w_i$도 하나로 정해진다. 거꾸로 $k_i$를 (가)의 정수로 두면, $i \in D - I$에서 $\lambda_i \ge 0$이고 $i \in I$에서 $\lambda_i > 0$이므로 모든 $k_i \ge 0$이다. $z = y - \sum_i k_i w_i$는 $\Pi_I$의 점이고, $y$와 $w_i$가 정수점이므로 $z \in \mathbb{Z}^N$이다.

**(2)의 증명.** $j \in \{1, \dots, N\}$에 대하여 $w_i$의 $j$번째 좌표를 $w_{i,j}$로 쓰고 $M$을 $\sum_{i=0}^{d} |w_{i,j}|$($1 \le j \le N$)보다 모두 크거나 같은 자연수라 하자. $z = \sum_i \lambda_i w_i \in \Pi_I$이면 $0 \le \lambda_i \le 1$이므로
$$
|z_j| \le \sum_{i=0}^{d} \lambda_i |w_{i,j}| \le M
$$
이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii)와 (iii)). 따라서 $\Pi_I \cap \mathbb{Z}^N$의 원소는 $\{1, \dots, N\}$에서 유한집합 $\{-M, \dots, M\}$으로의 함수이고, 이런 함수는 유한 개이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)). 유한집합의 부분집합은 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 1).

**(3)의 증명.** $z = \sum_i \lambda_i w_i$이면 $w - z = \sum_i (1 - \lambda_i) w_i$이다. $0 \le \lambda_i < 1$인 것은 $0 < 1 - \lambda_i \le 1$인 것과 같고, $0 < \lambda_i \le 1$인 것은 $0 \le 1 - \lambda_i < 1$인 것과 같다. 따라서 $z \in \Pi_I$이면 $w - z \in \Pi_{D - I}$이고, $w \in \mathbb{Z}^N$이므로 $z$가 정수점이면 $w - z$도 정수점이다. $D - (D - I) = I$이므로 같은 식이 거꾸로 가는 함수를 주고, $w - (w - z) = z$이므로 둘은 서로 역함수이다.

**(4)의 증명.** $0$의 계수는 모두 $0$이다. 이것은 $i \in D - I$의 조건은 만족하고 $i \in I$의 조건은 만족하지 않으므로, $0 \in \Pi_I$인 것은 정확히 $I = \emptyset$일 때이다. $w$의 계수는 모두 $1$이고, 이것은 $i \in I$의 조건만 만족한다.

**(5)의 증명.** $z = \sum_i \lambda_i w_i \in \Pi_I$이면 $h(z) = c\sum_i \lambda_i$이고 $0 \le \lambda_i \le 1$이므로 $0 \le h(z) \le c(d + 1)$이다. $h(w) = c(d + 1)$이므로 $h(w - z) = c(d + 1) - h(z)$이다. $h(z) = 0$이면 $0$ 이상인 수의 합이 $0$이므로 모든 $\lambda_i = 0$, 곧 $z = 0$이다. $h(z) = c(d + 1)$이면 $\sum_i (1 - \lambda_i) = 0$이고 항이 모두 $0$ 이상이므로 모든 $\lambda_i = 1$, 곧 $z = w$이다. 나머지는 (4)이다.
:::

## 예시와 반례

:::example[평면의 반열린 평행육면체]
$N = 2$, $d = 1$, $w_0 = (1, 0)$, $w_1 = (1, 2)$라 합시다. 점 $(a, b)$의 계수는 $\lambda_1 = \tfrac{b}{2}$, $\lambda_0 = a - \tfrac{b}{2}$입니다. 평행육면체마다 격자점은 두 개입니다.

- $\Pi_\emptyset$: $(0, 0)$과 $(1, 1)$. 계수는 $(0, 0)$과 $\bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$입니다.
- $\Pi_{\{0\}}$: $(1, 0)$과 $(1, 1)$.
- $\Pi_{\{1\}}$: $(1, 2)$와 $(1, 1)$.
- $\Pi_{\{0, 1\}}$: $(2, 2)$와 $(1, 1)$.

$w = (2, 2)$이므로 (3)의 함수는 $\Pi_\emptyset$의 $(0, 0)$을 $\Pi_{\{0, 1\}}$의 $(2, 2)$로, $\Pi_{\{0\}}$의 $(1, 0)$을 $\Pi_{\{1\}}$의 $(1, 2)$로 보내고, $(1, 1)$은 늘 $(1, 1)$로 보냅니다.
:::

:::example[정수인 계수에서 두 방법이 갈리는 곳]
앞의 예에서 $y = (4, 2) = 3w_0 + w_1$을 봅시다. $I = \emptyset$이면 $k_0 = 3$, $k_1 = 1$이고 $z = (0, 0)$입니다. $I = \{0\}$이면 $\lambda_0 = 3$보다 작은 가장 큰 정수를 써서 $k_0 = 2$이고, $k_1 = 1$, $z = (1, 0)$입니다. $I = \{0\}$일 때 $k_0 = \lfloor 3 \rfloor = 3$으로 두면 $z = (0, 0)$이 되는데 이 점은 $\Pi_{\{0\}}$에 들지 않습니다.
:::

:::counterexample[일차독립이 아닌 생성원]
$N = 1$에서 $w_0 = 1$, $w_1 = 2$는 일차독립이 아닙니다. $0 \le \lambda_i < 1$인 $\lambda_0 + 2\lambda_1$로 쓰이는 정수는 $0$, $1$, $2$이고, 뿔의 점 $2$는 $2 = 2 + 0w_0 + 0w_1 = 0 + 2w_0 = 0 + w_1$처럼 여러 가지로 쓰입니다. (1)의 유일성이 성립하지 않습니다.
:::

## 확인 질문

:::check[생성원이 하나일 때]
$N = 1$, $d = 0$, $w_0 = 3$입니다. $\Pi_\emptyset$과 $\Pi_{\{0\}}$의 격자점은 무엇입니까?

---

$\Pi_\emptyset$의 격자점은 $0$, $1$, $2$이고 $\Pi_{\{0\}}$의 격자점은 $1$, $2$, $3$입니다. (3)의 함수는 $z$를 $3 - z$로 보냅니다. (1)은 $0$ 이상인 정수를 $3$으로 나눈 나머지로 쓰는 것과, 양의 정수를 $1$, $2$, $3$ 가운데 하나에 $3$의 배수를 더한 것으로 쓰는 것이 됩니다.
:::

:::check[격자점이 하나뿐인 평행육면체]
$w_i = e_{i+1}$($0 \le i \le d$)이고 $N = d + 1$입니다. $\Pi_I \cap \mathbb{Z}^N$은 무엇입니까?

---

점의 계수가 곧 좌표이므로 격자점의 계수는 정수입니다. $i \in D - I$이면 $\lambda_i = 0$, $i \in I$이면 $\lambda_i = 1$이어야 하므로 격자점은 $\sum_{i \in I} e_{i+1}$ 하나입니다.
:::
