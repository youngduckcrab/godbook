---
title: 짝수 위수의 오벌
title_en: Ovals in Planes of Even Order
aliases: [이차곡선이 아닌 오벌, 점이 일곱 개인 평면의 오벌, ovals that are not conics, ovals in planes of even order]
kind: proposition
field: geometry
msc: ["51E21"]
level: undergrad
summary: 원소가 2개나 4개인 체에서는 오벌이 모두 이차곡선의 점 전체이다. 원소가 짝수 개이고 8개 이상이면 이차곡선의 점 하나를 중심점으로 바꾸어 이차곡선이 아닌 오벌을 만들 수 있다.
proof: full
requires: [set-operations, number-of-elements-is-unique, disjoint-union-count, subset-of-finite-set, double-counting, field, order-of-a-finite-field, polynomial-ring-in-several-variables, finite-projective-plane, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, plane-algebraic-curve, parametrization-of-a-conic, five-points-determine-a-conic, arc-in-a-projective-plane, tangents-of-an-oval, conics-are-ovals, segre-theorem]
sources:
  - ref: browne-dougherty-o-cathain-segre-theorem
    loc: "1절, Corollary 11 뒤의 둘째 문단, p.7"
    checked: original
    note: "짝수 위수의 유한 평면에 점이 q + 2 개인 가장 큰 oval 이 있고 그 모두를 이차곡선으로 만들 수 있는 것은 아니라고 적으며, 예나 증명은 적지 않는다. 이 뜻에서 세그레의 결과가 best possible 이라고 하는데, '원소가 여덟 개인 체에서 세그레의 정리'도 홀수라는 가정을 뺄 수 없다는 것을 보인다. 이 항목은 점이 q + 1 개인 오벌에 대해 진술하고, 이차곡선의 점 하나를 중심점과 바꾸어 예를 만든다. 이 만드는 방법은 이 글에 나오지 않는다. '원소가 두 개나 네 개인 체에서 점을 바꾸기'의 이차곡선 X² − YZ 는 p.4–5 의 Example 4 와 p.5–6 의 Example 8 의 곡선과 같다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.5절 Codes and finite geometries, Theorem 1.10 뒤의 문단과 Theorem 1.11, p.19; 1.3.2절 Example 1.8, p.12"
    checked: original
    note: "hyperoval 이라는 이름과 짝수 위수의 평면에 그런 집합이 있다는 것이 나온다. Theorem 1.11 은 위수 n 을 4로 나눈 나머지가 2일 때 결합행렬의 행이 생성하는 이진 부호에서 해밍 무게 n + 2 인 부호어가 hyperoval 에 대응한다는 것이다. n = 2 이면 이 부호는 Example 1.8 의 [7, 4, 3] 해밍 부호이고 해밍 무게 4 인 부호어가 7개이므로, (2)의 초오벌의 개수와 맞는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 원소가 $q$개인 유한한 [[field|체]]이고 $q$가 짝수라 하자. $S = k[X, Y, Z]$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. $\mathbb{P}^2(k)$의 오벌과 초오벌은 [[arc-in-a-projective-plane|유한 사영평면의 아크와 오벌]], 중심점은 [[tangents-of-an-oval|오벌의 접선과 중심점]], 이차곡선과 "매개화한다"는 [[parametrization-of-a-conic|기약 이차곡선의 매개화]], $\mathbf{Z}_{\mathbb{P}}(F)$는 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이다. $C$를 매개화하는 행렬이 있으면 [[conics-are-ovals|이차곡선으로 된 오벌]]의 (2)에 의해 $\mathbf{Z}_{\mathbb{P}}(C)$는 오벌이다. 다음이 성립한다.

1. ($q = 2$와 $q = 4$) $q = 2$이거나 $q = 4$이면 $\mathbb{P}^2(k)$의 모든 오벌 $K$에 대하여, $K = \mathbf{Z}_{\mathbb{P}}(C)$이고 매개화하는 행렬이 있는 이차곡선 $C$가 있다.
2. ($q = 2$의 개수) $q = 2$이면 $\mathbb{P}^2(k)$의 초오벌은 정확히 직선의 여집합 $\mathbb{P}^2(k) - \ell$이고 모두 $7$개이다. 오벌은 정확히 한 직선 위에 있지 않은 서로 다른 세 점의 집합이고 모두 $28$개이다.
3. (점 하나를 중심점으로 바꾸기) $C$를 매개화하는 행렬이 있고, $N$이 오벌 $\mathbf{Z}_{\mathbb{P}}(C)$의 중심점이며 $P \in \mathbf{Z}_{\mathbb{P}}(C)$라 하자. 그러면
   $$
   K = (\mathbf{Z}_{\mathbb{P}}(C) - \{P\}) \cup \{N\}
   $$
   은 오벌이고 그 중심점은 $P$이다. $q \ge 8$이면 $K = \mathbf{Z}_{\mathbb{P}}(C')$인 이차곡선 $C'$은 없다.
4. (원소가 여덟 개인 체의 예) $q = 8$이면
   $$
   \begin{aligned}
   &\{[s^2 : s : 1] : s \in k\} \\
   &\qquad \cup \{[0 : 1 : 0]\} \\
   &\quad = \mathbf{Z}_{\mathbb{P}}(X^4 - YZ^3)
   \end{aligned}
   $$
   이고, 이 집합은 오벌이지만 어떤 이차곡선의 점 전체도 아니다.
:::

:::english
Let $k$ be a finite field with $q$ elements, where $q$ is even. If some matrix parametrizes a conic $C$, then $\mathbf{Z}_{\mathbb{P}}(C)$ is an oval. The following hold.

1. ($q = 2$ and $q = 4$) If $q = 2$ or $q = 4$, then for every oval $K$ of $\mathbb{P}^2(k)$ there is a conic $C$ with $K = \mathbf{Z}_{\mathbb{P}}(C)$ which is parametrized by some matrix.
2. (Counting for $q = 2$) If $q = 2$, the hyperovals of $\mathbb{P}^2(k)$ are exactly the complements $\mathbb{P}^2(k) - \ell$ of lines, and there are $7$ of them. The ovals are exactly the sets of three distinct points not on a common line, and there are $28$ of them.
3. (Replacing a point by the nucleus) Suppose that some matrix parametrizes $C$, let $N$ be the nucleus of the oval $\mathbf{Z}_{\mathbb{P}}(C)$, and let $P \in \mathbf{Z}_{\mathbb{P}}(C)$. Then
   $$
   K = (\mathbf{Z}_{\mathbb{P}}(C) - \{P\}) \cup \{N\}
   $$
   is an oval with nucleus $P$. If $q \ge 8$, there is no conic $C'$ with $K = \mathbf{Z}_{\mathbb{P}}(C')$.
4. (An example over the field with eight elements) If $q = 8$, then
   $$
   \begin{aligned}
   &\{[s^2 : s : 1] : s \in k\} \\
   &\qquad \cup \{[0 : 1 : 0]\} \\
   &\quad = \mathbf{Z}_{\mathbb{P}}(X^4 - YZ^3),
   \end{aligned}
   $$
   and this set is an oval but is not the set of all points of any conic.
:::

## 직관

[[segre-theorem|세그레의 정리]]는 $q$가 홀수일 때 오벌이 모두 이차곡선에서 온다고 말합니다. 짝수일 때 이 말이 깨지는 까닭은 초오벌에 있습니다. 이차곡선에 중심점을 더한 초오벌에서는 $q + 2$개의 점 가운데 어느 점을 빼도 오벌이 남고, 뺀 점이 그 오벌의 중심점이 됩니다. 중심점을 빼면 처음의 이차곡선이 돌아오지만, 다른 점을 빼면 이차곡선에서 점 하나만 바꾼 집합이 됩니다.

이차곡선은 다섯 점으로 정해집니다. 점 하나만 바꾼 집합이 다시 이차곡선이라면, 두 이차곡선이 점 $q$개를 함께 가집니다. $q$가 $5$ 이상이면 둘은 같은 곡선이어야 하는데 점 하나가 다르니 그럴 수 없습니다. 짝수인 소수 거듭제곱 가운데 $5$보다 큰 것은 $8$부터이므로, $q = 2$와 $q = 4$에서는 이 논증이 말해 주는 것이 없습니다. 실제로 그때는 모든 오벌이 이차곡선입니다.

## 증명

:::idea
$q = 4$이면 오벌의 다섯 점을 지나는 이차곡선을 잡고, $q = 2$이면 세 점을 좌표점으로 옮긴다. $q \ge 8$이면 초오벌에서 점을 바꾸어 빼고, 다섯 점이 이차곡선을 하나로 정한다는 것과 견준다.
:::

:::hint
$q = 2$인 초오벌의 할선은 몇 개입니까? 할선이 아닌 직선은 몇 개 남습니까?
:::

:::hint
(3)에서 $K = \mathbf{Z}_{\mathbb{P}}(C')$이라고 가정하세요. $C$와 $C'$이 함께 지나는 점은 몇 개입니까?
:::

:::proof
**(1)의 증명.** $K$가 오벌이라 하자. $q = 4$이면 $K$는 어느 세 점도 한 직선 위에 있지 않은 다섯 점의 집합이다. [[five-points-determine-a-conic|다섯 점을 지나는 이차곡선]]의 (1)과 (3)의 (i)에 의해 이 다섯 점을 지나는 이차곡선 $C$가 있고 $C$를 매개화하는 행렬이 있다. 매개화의 (3)의 (i)에 의해 $\mathbf{Z}_{\mathbb{P}}(C)$의 원소도 $5$개이므로, $K \subseteq \mathbf{Z}_{\mathbb{P}}(C)$와 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $K = \mathbf{Z}_{\mathbb{P}}(C)$이다.

$q = 2$이면 $K$는 한 직선 위에 있지 않은 세 점 $P_1$, $P_2$, $P_3$의 집합이다. [[projective-transformation|사영변환]]의 (4)의 (i)에 의해 $M[e_i] = P_i$인 $M \in GL_3(k)$가 있다. $k = \{0, 1\}$이고 $C_1 = XY + YZ + ZX$라 하자. $\mathbb{P}^2(k)$의 점의 좌표 가운데 $1$이 정확히 하나이면 $C_1$의 값은 $0$, 둘이면 $1$, 셋이면 $1 + 1 + 1 = 1$이다. 따라서 $\mathbf{Z}_{\mathbb{P}}(C_1) = \{[e_1], [e_2], [e_3]\}$이다. $C = C_1 \circ M^{-1}$이라 하면 대수곡선의 (6)에 의해 $\mathbf{Z}_{\mathbb{P}}(C) = M\mathbf{Z}_{\mathbb{P}}(C_1) = K$이다. $K$가 오벌이므로 이차곡선으로 된 오벌의 (2)에 의해 $C$를 매개화하는 행렬이 있다.

**(2)의 증명.** 이 평면은 위수가 $2$이므로 [[finite-projective-plane|유한 사영평면]]의 (3)에 의해 점과 직선이 $7$개씩이고 직선마다 점이 $3$개이다. $H$가 초오벌이면 $|H| = 4$이고, 아크와 오벌의 (3)과 (4)에 의해 접선은 없고 할선은 $4 \cdot 3 / 2 = 6$개이다. 남은 한 직선 $\ell$은 $H$와 만나지 않는다. $H \subseteq \mathbb{P}^2(k) - \ell$이고 두 집합의 원소가 모두 $4$개이므로 같다. 거꾸로 $\ell$이 직선이고 $H = \mathbb{P}^2(k) - \ell$이라 하자. $\ell$ 아닌 직선은 $\ell$과 정확히 한 점에서 만나므로 $H$의 점을 정확히 둘 지나고, $\ell$은 $H$의 점을 지나지 않는다. 아크와 오벌의 (1)에 의해 $H$는 원소가 $4$개인 아크, 곧 초오벌이다. 서로 다른 직선의 여집합은 서로 다르므로 초오벌은 $7$개이다.

$q + 1 = 3$이므로 오벌은 원소가 $3$개인 아크, 곧 한 직선 위에 있지 않은 서로 다른 세 점의 집합이다. 오벌의 접선과 중심점의 (3)에 의해 오벌마다 그것을 포함하는 초오벌이 정확히 하나이고, 초오벌마다 그것에 포함되는 오벌은 점을 하나 뺀 것으로 정확히 $4$개이다. $K \subseteq H$인 오벌 $K$와 초오벌 $H$의 쌍을 두 가지로 세면 [[double-counting|두 가지로 세기]]의 (5)에 의해 오벌은 $7 \cdot 4 = 28$개이다.

**(3)의 증명.** 오벌의 접선과 중심점의 (2)와 (3)에 의해 $N \notin \mathbf{Z}_{\mathbb{P}}(C)$이고 $H = \mathbf{Z}_{\mathbb{P}}(C) \cup \{N\}$은 초오벌이다. $P \ne N$이므로 $K = H - \{P\}$이고, 같은 항목의 (3)에 의해 $K$는 오벌이며 중심점은 $P$이다.

$q \ge 8$이고 $K = \mathbf{Z}_{\mathbb{P}}(C')$인 이차곡선 $C'$이 있다고 하자. $\mathbf{Z}_{\mathbb{P}}(C) - \{P\}$는 원소가 $q \ge 5$개이고 $C$와 $C'$은 모두 그 점들을 지난다. 여기서 서로 다른 다섯 점을 잡으면 어느 세 점도 한 직선 위에 있지 않으므로 어느 네 점도 그렇다. 다섯 점을 지나는 이차곡선의 (2)에 의해 $C'$은 $C$의 $0$이 아닌 상수배이다. 그러면 $N \in K = \mathbf{Z}_{\mathbb{P}}(C') = \mathbf{Z}_{\mathbb{P}}(C)$가 되어 $N \notin \mathbf{Z}_{\mathbb{P}}(C)$에 어긋난다.

**(4)의 증명.** $C_0 = XZ - Y^2$이라 하자. $I_3$이 $C_0$을 매개화하므로 $\mathbf{Z}_{\mathbb{P}}(C_0)$은 $[s^2 : st : t^2]$ 꼴의 점 전체이다. $t = 0$이면 이 점은 $[1 : 0 : 0]$이고, $t \ne 0$이면 $t$로 나누어 $[s^2 : s : 1]$의 꼴로 적을 수 있다. 이차곡선으로 된 오벌의 (4)에 의해 중심점은 $[0 : 1 : 0]$이다. 따라서 등식의 왼쪽은 $C = C_0$, $P = [1 : 0 : 0]$, $N = [0 : 1 : 0]$일 때의 (3)의 $K$이고, $q = 8$이므로 (3)에 의해 오벌이지만 어떤 이차곡선의 점 전체도 아니다.

등식을 보이자. [[order-of-a-finite-field|유한체의 원소 개수]]의 (6)에 의해 $0$이 아닌 $a \in k$에서 $a^7 = 1$이므로 모든 $a \in k$에서 $a^8 = a$이다. $[s^2 : s : 1]$에서 $X^4 - YZ^3$의 값은 $s^8 - s = 0$이고, $[0 : 1 : 0]$에서의 값도 $0$이다. 거꾸로 $[x : y : z]$에서 값이 $0$이라 하자. $z = 0$이면 $x^4 = 0$이므로 $x = 0$이고 점은 $[0 : 1 : 0]$이다. $z \ne 0$이면 대표를 $z = 1$로 잡을 수 있고 $y = x^4$이다. $s = x^4$으로 두면 $s^2 = x^8 = x$이므로 점은 $[s^2 : s : 1]$이다.
:::

## 예시와 반례

:::example[원소가 두 개나 네 개인 체에서 점을 바꾸기]
$q = 4$이면 모든 $a \in k$에서 $a^4 = a$입니다. $C_0 = XZ - Y^2$에서 $[1 : 0 : 0]$을 빼고 중심점 $[0 : 1 : 0]$을 넣은 집합은 $[s^2 : s : 1]$ 네 개와 $[0 : 1 : 0]$이고, 모두 $X^2 = YZ$를 만족합니다. $(s^2)^2 = s^4 = s$이기 때문입니다. $X^2 - YZ$ 위의 점도 다섯 개이므로 새 오벌은 이 이차곡선의 점 전체입니다. $q = 2$에서도 새 오벌 $\{[0 : 0 : 1], [1 : 1 : 1], [0 : 1 : 0]\}$은 $X^2 - YZ$의 점 전체입니다. $q = 8$에서는 $(s^2)^2 = s^4$이 $s$와 같지 않은 $s$가 있어 이 식을 쓸 수 없고, 한 번 더 제곱한 $X^4 - YZ^3$이 나옵니다.
:::

:::example[초오벌 하나에 든 네 오벌]
$k = \mathbb{Z}_2$에서 직선 $x + y + z = 0$의 점은 $[1 : 1 : 0]$, $[1 : 0 : 1]$, $[0 : 1 : 1]$이고, 여집합은 $\{[1 : 0 : 0], [0 : 1 : 0], [0 : 0 : 1], [1 : 1 : 1]\}$입니다. 이 네 점은 초오벌이고, 하나씩 빼면 오벌 네 개가 나옵니다. $[1 : 1 : 1]$을 뺀 것은 $XY + YZ + ZX$의 점 전체이고, $[0 : 1 : 0]$을 뺀 것은 $XZ - Y^2$의 점 전체입니다.
:::

:::counterexample[원소가 여덟 개인 체에서 세그레의 정리]
세그레의 정리에서 $q$가 홀수라는 가정은 뺄 수 없습니다. (4)의 집합은 어느 세 점도 한 직선 위에 있지 않은 $9 = q + 1$개의 점이지만, 점 전체가 이 집합인 이차곡선은 없습니다. 이 아홉 점 가운데 $[0 : 1 : 0]$을 뺀 여덟 점은 이차곡선 $XZ - Y^2$ 위에 있습니다.
:::

## 확인 질문

:::check[원소가 16개인 체에서 $C_0 = XZ - Y^2$의 점 전체에 중심점을 더한 초오벌 $H$가 있습니다. 점을 하나 빼서 얻는 오벌 18개 가운데 이차곡선의 점 전체인 것은 몇 개입니까?]
하나입니다. 중심점을 빼면 $\mathbf{Z}_{\mathbb{P}}(C_0)$이 됩니다. $C_0$ 위의 점 $P$를 빼면 (3)의 $K$가 되고, $q = 16 \ge 8$이므로 이차곡선의 점 전체가 아닙니다.
:::

:::check[(3)의 뒷부분의 증명은 $q = 4$에서 어디가 막힙니까?]
$C$와 $C'$이 함께 지나는 점이 $q = 4$개뿐이라 다섯 점을 잡을 수 없습니다. 어느 세 점도 한 직선 위에 있지 않은 네 점을 지나는 이차곡선은 하나로 정해지지 않으므로 $C$와 $C'$이 다를 수 있고, 첫 예의 $XZ - Y^2$과 $X^2 - YZ$가 그렇습니다.
:::
