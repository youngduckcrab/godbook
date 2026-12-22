---
title: 두 단체 근사는 인접한다
title_en: Simplicial Approximations Are Contiguous
aliases: [단체 근사의 인접성, contiguity of simplicial approximations]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 한 연속함수를 같은 횟수만큼 세분한 두 단체 근사는 인접하고, 따라서 호몰로지에서 같은 준동형을 유도한다. 세분한 횟수가 다른 두 단체 근사도 마지막 꼭짓점 사상을 합성해 횟수를 맞추면 인접한다.
requires: [subset, function, function-composition, image-and-preimage, continuous-map, module, module-homomorphism, abstract-simplicial-complex, simplicial-complex-examples, simplicial-map, geometric-realization, simplicial-homology, augmentation-and-reduced-homology, chain-map-of-a-simplicial-map, contiguous-simplicial-maps, barycentric-subdivision-examples, iterated-barycentric-subdivision, open-star-of-a-vertex, last-vertex-map, simplicial-approximation]
sources:
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "4절 Review of Simplicial Approximation, Theorem 4.8, 진술 p.7, 증명 p.8; Example 4.9, p.8"
    checked: original
    note: "Theorem 4.8 은 한 연속함수의 단체 근사 여러 개가 서로 인접한다는 것이고, (1)은 둘인 경우이다. 출처는 단체 σ 마다 열린 단체의 점 하나를 고르고('choose a point') 그 점의 상을 품는 단체를 쓴다. 이 항목은 고르는 대신 무게중심을 쓴다. 출처는 정의역의 복합체를 고정하고, 세분한 횟수 N 을 적지 않는다. 확인 질문 '한 연속함수의 단체 근사가 될 수 없는 짝' 의 두 사상은 Example 4.9 의 f, g 와 같다. 출처는 거기서 두 사상이 인접하지 않는 것을 보인다. 확인 질문 '단체 하나에서 쓴 점' 은 Theorem 4.8 의 증명이 고른 점에 관한 것이다."
  - ref: ivanov-alexander-sperner
    loc: "6. Homology groups and their topological invariance 절, p. 28 의 Lemma (ivanov.txt:1292–1299)"
    checked: original
    note: "출처는 단체 근사 φ 가 호몰로지에 유도하는 사상이 φ 를 고르는 데 달려 있지 않다는 것을, f 가 위상동형사상이라는 가정에서 다른 단체 근사와의 합성으로 보인다. (2)는 아무 연속함수에서 세분한 횟수가 같은 두 단체 근사를 견준 것이고 인접을 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체와 꼭짓점 집합 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 단체 사상은 [[simplicial-map|단체 사상]]의 것이며, 두 단체 사상이 인접한다는 말은 [[contiguous-simplicial-maps|인접한 단체 사상]]의 것이다. 실현 $X_K$는 [[geometric-realization|기하적 실현]]의 것이다. $\operatorname{Sd}^N K$와 $\beta_K^N$은 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것, $\ell_K^N$은 [[last-vertex-map|마지막 꼭짓점 사상]]의 것, 단체 근사는 [[simplicial-approximation|단체 근사]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것, 축약 호몰로지 $\tilde{H}_p(K; R)$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것, 단체 사상 $f$가 유도하는 $H_p(f_\#)$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것이다. 아래에서 $K$, $L$은 단체 복합체이고 $M$, $N$은 $0$ 이상인 정수이며, $\varphi : X_K \to X_L$은 연속함수이다.

1. (인접) $g$와 $g'$이 둘 다 $\varphi$의 $N$번 세분한 단체 근사이면, 단체 사상 $g, g' : \operatorname{Sd}^N K \to L$은 인접한다.
2. (같은 유도 준동형) (1)의 $g$, $g'$과 모든 정수 $p$에서 $H_p(g_\#) = H_p(g'_\#)$이다. $K \ne \emptyset$이면 인접한 단체 사상의 (4)의 (ii)가 $g$와 $g'$에 대하여 주는 두 $R$-준동형 $\tilde{H}_p(\operatorname{Sd}^N K; R) \to \tilde{H}_p(L; R)$도 같다.
3. (횟수가 다를 때) $g$가 $\varphi$의 $N$번 세분한 단체 근사이고 $h$가 $\varphi$의 $M + N$번 세분한 단체 근사이면, $g \circ \ell_{\operatorname{Sd}^N K}^M$과 $h$는 인접한다.
:::

:::english
Let $K$, $L$ be simplicial complexes, $M$, $N$ integers $\ge 0$, $\varphi : X_K \to X_L$ a continuous map, and $R$ a commutative ring with identity.

1. (Contiguity) If $g$ and $g'$ are both simplicial approximations of $\varphi$ after $N$ subdivisions, then the simplicial maps $g, g' : \operatorname{Sd}^N K \to L$ are contiguous.
2. (Same induced homomorphism) For $g$, $g'$ as in (1) and every integer $p$, we have $H_p(g_\#) = H_p(g'_\#)$. If $K \ne \emptyset$, the two $R$-homomorphisms $\tilde{H}_p(\operatorname{Sd}^N K; R) \to \tilde{H}_p(L; R)$ given for $g$ and $g'$ by (4)(ii) of the entry on contiguous simplicial maps are also equal.
3. (Different numbers of subdivisions) If $g$ is a simplicial approximation of $\varphi$ after $N$ subdivisions and $h$ is a simplicial approximation of $\varphi$ after $M + N$ subdivisions, then $g \circ \ell_{\operatorname{Sd}^N K}^M$ and $h$ are contiguous.
:::

## 직관

단체 근사는 하나로 정해지지 않습니다. 그래도 두 단체 근사가 멀리 떨어질 수는 없습니다. 세분한 복합체의 단체 $s$를 잡고 그 가운데 점을 $\varphi$로 보내면 $L$의 어떤 단체 $\tau$의 안쪽에 놓입니다. 단체 근사는 $\varphi$의 값이 놓인 단체를 벗어나지 않으므로, 두 단체 근사는 $s$를 모두 $\tau$ 안으로 보냅니다. 두 상을 합친 것이 $\tau$ 안에 있다는 것이 바로 인접한다는 말입니다.

호몰로지는 인접한 두 단체 사상을 구별하지 못합니다. 그래서 연속함수에 단체 근사를 하나 붙여 호몰로지의 준동형을 만들 때, 같은 횟수로 세분한 단체 근사라면 어느 것을 써도 결과가 같습니다.

(3)은 세분한 횟수가 다른 두 단체 근사를 견주는 방법입니다. 덜 세분한 쪽에 마지막 꼭짓점 사상을 합성하면 정의역이 같아지고, 그다음은 (1)과 같습니다.

## 증명

:::idea
(1)은 단체마다 그 무게중심에 [[simplicial-approximation|단체 근사]]의 (2)의 (나)를 두 번 쓰는 것이다. (2)는 인접한 단체 사상의 성질을 인용한다. (3)은 마지막 꼭짓점 사상으로 횟수를 맞추고 (1)을 쓰는 것이다.
:::

:::hint
$s$가 $\operatorname{Sd}^N K$의 단체일 때 $g(s)$와 $g'(s)$를 함께 품는 $L$의 단체를 $\varphi$의 값 하나로 나타내 보십시오.
:::

:::proof
$J = \operatorname{Sd}^N K$로 쓴다.

**(1)의 증명.** 단체 근사의 (1)에 의해 $g$와 $g'$은 단체 사상이다. $s \in J$라 하자. 그러면 $K \ne \emptyset$이고, [[open-star-of-a-vertex|꼭짓점의 열린 별]]의 (3)의 (iii)에 의해 $b = \sum_{w \in s} |s|^{-1} e_{J,w}$는 운반 단체가 $s$인 $X_J$의 점이다. $\tau = \operatorname{car}_L(\varphi(\beta_K^N(b)))$는 $L$의 단체이고, 단체 근사의 (2)의 (나)에 의해 $g(s) \subseteq \tau$, $g'(s) \subseteq \tau$이다. $g(s) \cup g'(s)$는 $\tau$의 공집합이 아닌 부분집합이므로 $L$의 단체이다. $s$가 임의였으므로 $g$와 $g'$은 인접한다. $K = \emptyset$이면 $J$에 단체가 없으므로 조건이 저절로 성립한다.

**(2)의 증명.** 첫 등식은 (1)과 [[contiguous-simplicial-maps|인접한 단체 사상]]의 (3)이다. $K \ne \emptyset$이면 $J \ne \emptyset$이므로([[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 (1)의 (ii)) 인접한 단체 사상의 (4)의 (ii)를 쓸 수 있고, 그 마지막 문장이 뒤의 말이다.

**(3)의 증명.** 단체 근사의 (5)에 의해 $g \circ \ell_J^M$은 $\varphi$의 $M + N$번 세분한 단체 근사이다. 이것과 $h$에 (1)을 쓴다.
:::

## 예시와 반례

:::example[변의 항등함수의 두 단체 근사]
$K$를 $\{0, 1\}$ 위의 [[simplicial-complex-examples|꽉 찬 단체]]라 합시다. $\operatorname{Sd} K$의 꼭짓점은 $1$, $4$, $5$이고 변은 $\{1, 5\}$, $\{4, 5\}$입니다([[barycentric-subdivision-examples|무게중심 세분의 예]]의 (1)). $g(1) = 0$, $g(4) = 1$, $g(5) = 0$인 함수 $g$를 봅시다. $\beta_K$로 옮기면 $1$과 $5$의 열린 별은 $e_{K,1}$을 품지 않고 $4$의 열린 별은 $e_{K,0}$을 품지 않으므로, $g$는 $X_K$의 항등함수의 $1$번 세분한 단체 근사입니다. $\ell_K$도 그렇고, 두 함수의 값이 다른 곳은 $5$뿐입니다. 변 $\{1, 5\}$에서 두 상은 $\{0\}$과 $\{0, 1\}$, 변 $\{4, 5\}$에서 두 상은 $\{0, 1\}$과 $\{1\}$이고, 합집합은 모두 $K$의 단체 $\{0, 1\}$입니다.
:::

:::counterexample[횟수를 맞추지 않은 두 단체 근사]
위의 $K$에서 $V(K)$의 항등함수는 $X_K$의 항등함수의 $0$번 세분한 단체 근사이고 $\ell_K$는 $1$번 세분한 단체 근사입니다. 둘은 정의역이 $V(K) = \{0, 1\}$과 $V(\operatorname{Sd} K) = \{1, 4, 5\}$로 다르므로 인접하는지를 물을 수 없습니다. 두 집합에 함께 있는 정수 $1$도 한쪽에서는 꼭짓점 $1$이고 다른 쪽에서는 단체 $\{0\}$의 번호입니다. (3)처럼 앞의 것에 $\ell_K$를 합성해 횟수를 맞춘 다음에 견주어야 하고, 여기서는 맞춘 것이 $\ell_K$ 자신입니다.
:::

## 확인 질문

:::check[한 연속함수의 단체 근사가 될 수 없는 짝]
$P$를 $\{0, 1, 2\}$ 위의 단체의 둘레라 하고, 단체 사상 $f, f' : P \to P$를 $f(0) = f'(0) = 0$, $f(1) = 1$, $f'(1) = 2$, $f(2) = f'(2) = 0$으로 정합시다. $f$와 $f'$을 둘 다 $0$번 세분한 단체 근사로 갖는 연속함수 $X_P \to X_P$가 있습니까?

---

없습니다. 있다면 (1)에 의해 $f$와 $f'$이 인접해야 합니다. 그런데 변 $\{0, 1\}$에서 $f(\{0, 1\}) \cup f'(\{0, 1\}) = \{0, 1, 2\}$이고 이것은 $P$의 단체가 아닙니다.
:::

:::check[단체 하나에서 쓴 점]
(1)의 증명에서 $s$의 무게중심 대신 운반 단체가 $s$인 다른 점을 써도 됩니까? 무게중심을 쓴 까닭은 무엇입니까?

---

운반 단체가 $s$인 점이면 어느 점이든 됩니다. 증명이 그 점에 관하여 쓴 것은 운반 단체가 $s$라는 것뿐입니다. 무게중심은 $s$에서 식 하나로 정해지는 점이어서, 단체마다 점을 하나씩 고르는 일을 하지 않아도 됩니다.
:::
