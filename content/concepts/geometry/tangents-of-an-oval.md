---
title: 오벌의 접선과 중심점
title_en: Tangents and the Nucleus of an Oval
aliases: [오벌의 중심점, 오벌의 접선, nucleus of an oval, knot of an oval, tangents of an oval]
kind: theorem
field: geometry
msc: ["51E21", "05B25"]
level: undergrad
summary: 오벌에는 점마다 접선이 정확히 하나 있다. 위수가 짝수이면 모든 접선이 한 점(중심점)을 지나고 그 점을 더하면 초오벌이 된다. 위수가 홀수이면 오벌 밖의 점을 지나는 접선은 없거나 둘이다.
proof: full
requires: [set-operations, number-of-elements-is-unique, disjoint-union-count, even-and-odd, well-ordering-principle, counting-by-fibres, sum-over-a-finite-set, finite-projective-plane, field, projective-transformation, arc-in-a-projective-plane]
sources:
  - ref: browne-dougherty-o-cathain-segre-theorem
    loc: "1절의 Definition 9와 Proposition 10, p.6–7; 3절 The main theorem 의 첫 문단, p.9"
    checked: original
    note: "Proposition 10 과 그 증명은 oval 의 점의 개수의 한계를 다루고, 점이 q + 2 개이면 접선이 없다고 적는다. 이 항목의 증명은 같은 셈, 곧 한 점을 지나는 직선들이 오벌의 점을 하나나 둘씩 나누는 것을 점이 n + 1 개일 때에 쓴다. p.9 는 세그레의 원래 증명이 접선의 교점에 관한 Qvist 의 결과를 썼다고만 적고 그 내용은 적지 않는다. 짝수 위수에서 접선이 한 점을 지난다는 (2)와 홀수 위수에 관한 (4)는 이 글에 진술되어 있지 않다. p.10 의 Lemma 15 의 증명은 점마다 접선이 하나라는 (1)을 쓴다. '위수 3에서 한 점을 지나지 않는 접선'의 앞의 세 접선은 p.9 의 Example 14 에 나오는 세 직선 x₁ + x₂ = 0, x₁ + x₃ = 0, x₂ + x₃ = 0 과 같다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.5절 Codes and finite geometries, Theorem 1.10 뒤의 문단, p.19"
    checked: original
    note: "짝수 위수의 평면에서 점이 n + 2 개인 집합의 이름 hyperoval 이 나온다. 접선과 중심점은 이 문단에 나오지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$이 $2$ 이상인 자연수이고 $(X, \mathcal{L})$이 위수 $n$인 [[finite-projective-plane|유한 사영평면]]이며 $K \subseteq X$가 오벌이라 하자. 오벌, 초오벌, 접선, 할선은 [[arc-in-a-projective-plane|유한 사영평면의 아크와 오벌]]의 것이다. 곧 $K$는 어느 세 점도 한 직선에 있지 않은 $n + 1$개의 점의 집합이다. 다음이 성립한다.

1. (점마다 하나) $P \in K$이면 $P$에서 $K$의 접선은 정확히 하나이다. $K$의 서로 다른 점에서의 접선은 서로 다르고, $K$의 접선은 모두 $n + 1$개이다.
2. (짝수 위수) $n$이 짝수이면 $K$의 접선이 모두 지나는 점 $N \in X$가 정확히 하나 있다. $N \notin K$이고, $N$을 지나는 직선은 정확히 $K$의 접선들이다. 이 점 $N$을 오벌 $K$의 **중심점**(nucleus)이라 한다.
3. (초오벌과 오벌) $n$이 짝수이고 $N$이 $K$의 중심점이면 $K \cup \{N\}$은 초오벌이고, $K$를 포함하는 초오벌은 이것뿐이다. 또 $H \subseteq X$가 초오벌이고 $Q \in H$이면 $H - \{Q\}$는 오벌이고 그 중심점은 $Q$이다.
4. (홀수 위수) $n$이 홀수이고 $Q \in X - K$이면 $Q$를 지나는 $K$의 접선은 없거나 정확히 둘이다. 따라서 $K$의 서로 다른 어느 세 접선도 한 점을 함께 지나지 않는다.
5. (사영변환) $k$가 원소가 짝수 개인 유한한 [[field|체]]이고 $K$가 $\mathbb{P}^2(k)$의 오벌이며 $N$이 그 중심점이라 하자. $M \in GL_3(k)$이면 오벌 $MK$의 중심점은 $MN$이다. $MK$와 $MN$은 [[projective-transformation|사영변환]]의 것이다.
:::

:::english
Let $n \ge 2$ be a natural number, let $(X, \mathcal{L})$ be a finite projective plane of order $n$, and let $K \subseteq X$ be an oval, that is, a set of $n + 1$ points no three of which lie on a common line. The following hold.

1. (One at each point) If $P \in K$, there is exactly one tangent of $K$ at $P$. Tangents at distinct points of $K$ are distinct, and $K$ has exactly $n + 1$ tangents.
2. (Even order) If $n$ is even, there is exactly one point $N \in X$ through which all tangents of $K$ pass. We have $N \notin K$, and the lines through $N$ are exactly the tangents of $K$. The point $N$ is called the **nucleus** of the oval $K$.
3. (Hyperovals and ovals) If $n$ is even and $N$ is the nucleus of $K$, then $K \cup \{N\}$ is a hyperoval, and it is the only hyperoval containing $K$. Moreover, if $H \subseteq X$ is a hyperoval and $Q \in H$, then $H - \{Q\}$ is an oval and its nucleus is $Q$.
4. (Odd order) If $n$ is odd and $Q \in X - K$, then the number of tangents of $K$ through $Q$ is zero or exactly two. Hence no three distinct tangents of $K$ pass through a common point.
5. (Projective transformations) Let $k$ be a finite field with an even number of elements, let $K$ be an oval of $\mathbb{P}^2(k)$ and let $N$ be its nucleus. If $M \in GL_3(k)$, then the nucleus of the oval $MK$ is $MN$.
:::

## 직관

원의 접선이 모두 한 점을 지나는 일은 없습니다. 위수가 짝수인 유한 사영평면에서는 오벌의 접선이 언제나 모두 한 점에서 만납니다. 우산살이 꼭지 하나에 모이는 모양이고, 꼭지가 중심점, 살이 접선, 살마다 하나씩 달린 끝이 오벌의 점에 해당합니다.

까닭은 홀짝입니다. 오벌의 점은 $n + 1$개이고, $n$이 짝수이면 이 수는 홀수입니다. 오벌 밖의 점 $Q$에서 볼 때 할선은 오벌의 점을 둘씩 묶으므로, 홀수 개의 점을 할선만으로 나눌 수 없습니다. 그래서 $Q$마다 접선이 적어도 하나 지납니다. 그런데 할선 하나에는 점이 $n + 1$개 있고 접선도 $n + 1$개뿐이므로, 할선 위의 점마다 접선이 딱 하나씩 돌아갑니다. 접선 두 개가 만난 점은 이미 하나를 넘겼으니 어떤 할선 위에도 있을 수 없습니다. 이 점에서 오벌을 보면 모든 방향이 접선입니다.

$n$이 홀수이면 같은 셈이 반대 결론을 줍니다. 이번에는 밖의 점을 지나는 접선이 짝수 개이고, 하나의 접선 위에서 세어 보면 $0$개 아니면 $2$개입니다. 원 밖의 점에서 접선을 둘 긋고 안의 점에서는 긋지 못하는 것과 같은 모양입니다.

## 증명

:::idea
오벌 밖의 점 $Q$를 지나는 할선이 $s$개, 접선이 $t$개이면 $2s + t = n + 1$이다. $n$이 짝수이면 $t$는 홀수여서 $1$ 이상이고, $n$이 홀수이면 $t$는 짝수이다. 접선이 모두 $n + 1$개라는 것을 할선 하나, 또는 접선 하나 위에서 세어 $t$의 값을 정한다.
:::

:::hint
$n$이 짝수일 때 할선 $L$을 하나 잡으세요. $L$의 점마다 접선이 적어도 하나 지나고, 접선은 $L$과 한 점에서만 만납니다. $L$의 점의 개수와 접선의 개수를 비교하세요.
:::

:::hint
두 접선의 교점이 할선 위에 있으면 무엇이 어긋납니까? 할선 위에 있지 않은 점과 오벌의 점을 잇는 직선은 무엇입니까?
:::

:::proof
$m = n + 1$로 두고 유한 사영평면의 아크와 오벌의 (1)–(4)를 쓴다. 점 $Q \in X$를 지나는 $K$의 접선의 개수를 $t_Q$로 쓴다. 홀짝에 관해서는 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 사실을, 정수의 계산에는 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을 쓴다.

**세는 식.** $L \in \mathcal{L}$이고 $\mathcal{T}$가 $L$과 다른 접선 전체의 집합이라 하자. 유한 사영평면의 (4)에 의해 $T \in \mathcal{T}$는 $L$과 정확히 한 점에서 만난다. $T$를 이 점으로 보내는 함수 $\mathcal{T} \to L$의 $Q \in L$ 위의 섬유는 $Q$를 지나는 $\mathcal{T}$의 원소 전체이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $|\mathcal{T}|$는 $L$의 점마다 그 점을 지나는 $\mathcal{T}$의 원소의 개수를 더한 것이다. 이것을 $L$에서의 셈이라 하자.

**(1)의 증명.** 아크와 오벌의 (2)의 (i)에 의해 $P$에서의 접선은 $n + 2 - (n + 1) = 1$개이다. 접선은 $K$와 한 점에서만 만나므로 서로 다른 점에서의 접선은 서로 다르다. 따라서 접선은 $|K| = n + 1$개이다.

**(2)의 증명.** $n$이 짝수라 하자. $Q \in K$이면 (1)에 의해 $t_Q = 1$이다. $Q \notin K$이면 아크와 오벌의 (2)의 (ii)에 의해 $2s + t_Q = n + 1$인 정수 $s \ge 0$이 있다. $n + 1$은 홀수이므로 $t_Q$는 짝수일 수 없고, 특히 $t_Q \ne 0$이다. 그러므로 모든 $Q \in X$에서 $t_Q \ge 1$이다.

$L$이 할선이라 하자. $L$은 접선이 아니므로 $L$에서의 셈에서 $\mathcal{T}$는 접선 전체이고, (1)에 의해
$$
n + 1 = \sum_{Q \in L} t_Q
$$
이다. $L$의 점은 $n + 1$개이고 항은 모두 $1$ 이상이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)에 의해 $0$ 이상인 수 $t_Q - 1$의 합이 $0$이다. 같은 항목의 (5)의 (iii)에 의해 항 하나는 이 합 이하이므로 모든 $Q \in L$에서 $t_Q = 1$이다. 곧 할선 위의 점을 지나는 접선은 정확히 하나이다.

$n + 1 \ge 3$이므로 서로 다른 두 접선 $T$, $T'$이 있고, 유한 사영평면의 (4)에 의해 둘은 한 점 $N$에서 만난다. $t_N \ge 2$이므로 $N$은 어떤 할선 위에도 있지 않고, (1)에 의해 $N \notin K$이다. $P \in K$라 하자. $N$과 $P$를 지나는 직선은 $K$의 점 $P$를 지나고 할선이 아니므로 $P$에서의 접선이다. 따라서 $K$의 모든 점에서의 접선이 $N$을 지난다. 접선이 모두 지나는 점은 두 접선 $T$, $T'$의 교점이므로 $N$뿐이다. 유한 사영평면의 (2)에 의해 $N$을 지나는 직선은 $n + 1$개이고, 접선 $n + 1$개가 모두 여기에 들므로 $N$을 지나는 직선은 정확히 접선들이다.

**(3)의 증명.** $H' = K \cup \{N\}$이라 하자. $N \notin K$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1에 의해 $|H'| = n + 2$이다. 어떤 직선이 $H'$의 서로 다른 세 점을 지난다고 하자. $K$가 아크이므로 세 점 가운데 하나는 $N$이고, 나머지 두 점은 $K$의 점이므로 이 직선은 $N$을 지나는 할선이다. 이것은 (2)에 어긋난다. 따라서 $H'$은 초오벌이다.

$H$가 초오벌이고 $Q \in H$라 하자. $H - \{Q\}$는 아크와 오벌의 (1)에 의해 아크이고 원소가 $n + 1$개이므로 오벌이다. $P \in H - \{Q\}$이면 $P$와 $Q$를 지나는 직선은 $H$의 다른 점을 지나지 않으므로 $P$에서 $H - \{Q\}$의 접선이다. (1)에 의해 $P$에서의 접선은 이것뿐이므로 $H - \{Q\}$의 접선은 모두 $Q$를 지난다. 초오벌이 있으므로 아크와 오벌의 (3)에 의해 $n$은 짝수이고, (2)에 의해 $Q$는 $H - \{Q\}$의 중심점이다.

$H$가 $K$를 포함하는 초오벌이면 $H - K$는 원소가 하나이다. 그 원소를 $Q$라 하면 $K = H - \{Q\}$이고, 방금 보인 것에 의해 $Q$는 $K$의 중심점 $N$이다. 따라서 $H = K \cup \{N\}$이다.

**(4)의 증명.** $n$이 홀수이고 $Q \in X - K$라 하자. $2s + t_Q = n + 1$이고 $n + 1$은 짝수이므로 $t_Q$는 짝수이다. $t_Q \ne 0$이라 하고 $Q$를 지나는 접선 $T$를 하나 잡자. $T$가 $P \in K$에서의 접선이면 $T \cap K = \{P\}$이고 $T - \{P\}$의 점은 $n$개이며 모두 $K$ 밖에 있다. $R \in T - \{P\}$이면 $T$가 $R$을 지나므로 $t_R \ge 1$이고, $t_R$은 짝수이므로 $t_R \ge 2$이다. 따라서 $R$을 지나고 $T$와 다른 접선은 $t_R - 1 \ge 1$개이다. $P$를 지나는 접선은 $T$뿐이다. $T$에서의 셈에 의해
$$
n = \sum_{R \in T - \{P\}} (t_R - 1)
$$
이다. 항이 $n$개이고 모두 $1$ 이상이므로 (2)의 증명에서와 같이 모든 항이 $1$이다. 특히 $t_Q = 2$이다.

서로 다른 세 접선이 한 점 $Q$를 지나면 $t_Q \ge 3$이다. $Q \in K$이면 (1)에, $Q \notin K$이면 방금 보인 것에 어긋난다.

**(5)의 증명.** $\mathbb{P}^2(k)$의 위수는 $k$의 원소의 개수이므로 짝수이고, 중심점이 정해진다. 아크와 오벌의 (5)에 의해 $MK$는 오벌이고, 그 접선은 정확히 $K$의 접선 $\ell$로 만든 $M\ell$이다. $\ell$이 $N$을 지나므로 $M\ell$은 $MN$을 지난다. (2)에 의해 $MK$의 접선이 모두 지나는 점은 하나뿐이므로 $MN$이 $MK$의 중심점이다.
:::

## 예시와 반례

:::example[원소가 네 개인 체에서 본 중심점]
$k = \{0, 1, \omega, \omega + 1\}$이 원소가 네 개인 체이고 $\omega^2 = \omega + 1$이라 합시다. $1 + 1 = 0$이고 $\omega(\omega + 1) = 1$입니다. $\mathbb{P}^2(k)$의 다섯 점
$$
\begin{gathered}
{}[1 : 0 : 0],\ [0 : 1 : 0],\ [0 : 0 : 1], \\
[1 : 1 : 1],\ [1 : \omega : \omega + 1]
\end{gathered}
$$
은 어느 셋도 한 직선 위에 있지 않으므로 오벌입니다. 앞의 세 점에서의 접선은 차례로 $y = \omega z$, $z = \omega x$, $x = \omega y$입니다. 예컨대 $y = \omega z$는 $[1 : 0 : 0]$을 지나고 나머지 네 점은 지나지 않습니다. $1 \ne \omega$이고 $\omega(\omega + 1) = 1 \ne \omega$이기 때문입니다. $y = \omega z$와 $z = \omega x$에서 교점은 $[1 : \omega^2 : \omega] = [1 : \omega + 1 : \omega]$이고, $\omega(\omega + 1) = 1$이므로 $x = \omega y$도 이 점을 지납니다. 이 점이 중심점이고, 이것을 더한 여섯 점이 초오벌입니다.
:::

:::counterexample[위수 3에서 한 점을 지나지 않는 접선]
$n$이 짝수라는 가정은 (2)에서 뺄 수 없습니다. $\mathbb{P}^2(\mathbb{Z}_3)$의 오벌 $\{[1 : 0 : 0], [0 : 1 : 0], [0 : 0 : 1], [1 : 1 : 1]\}$의 접선은 $y + z = 0$, $x + z = 0$, $x + y = 0$, $x + y + z = 0$입니다. 앞의 세 식을 모두 만족하면 $2x = (x + y) + (x + z) - (y + z) = 0$이므로 $x = 0$이고 $y = z = 0$입니다. 따라서 이 세 접선이 함께 지나는 점은 없습니다. 두 접선씩 만나는 점은 여섯 개이고, 오벌 밖의 나머지 $13 - 4 - 6 = 3$개의 점을 지나는 접선은 없습니다.
:::

:::counterexample[점이 하나 모자란 아크]
(2)의 결론은 짝수 위수의 아크 전체로 넓혀지지 않습니다. 첫 예에서 $[1 : \omega : \omega + 1]$을 뺀 네 점도 아크이지만, 유한 사영평면의 아크와 오벌의 (2)의 (i)에 의해 점마다 접선이 $4 + 2 - 4 = 2$개씩 있습니다. 같은 점에서의 두 접선은 그 점에서만 만나므로, 여덟 접선이 모두 한 점을 지날 수는 없습니다.
:::

## 확인 질문

:::check[위수가 8인 평면의 오벌 $K$와 그 중심점 $N$이 있습니다. $K$에도 속하지 않고 $N$도 아닌 점을 지나는 접선은 몇 개입니까?]
하나입니다. 그 점을 $Q$라 하면 (2)에 의해 $N$을 지나는 직선이 정확히 접선들이므로, $Q$를 지나는 접선은 $N$과 $Q$를 모두 지나는 직선입니다. 그런 직선은 하나뿐입니다. $Q$를 지나는 나머지 여덟 직선 가운데 넷이 할선이고 넷은 $K$와 만나지 않습니다.
:::

:::check[위수가 홀수 $n$인 평면의 오벌에서 접선이 둘 지나는 점은 모두 몇 개입니까?]
$n(n + 1)/2$개입니다. 접선은 $n + 1$개이고 서로 다른 두 접선은 한 점에서 만납니다. (1)에 의해 그 점은 오벌 위에 있지 않고, (4)에 의해 한 점을 지나는 접선이 셋 이상일 수 없으므로 접선의 쌍마다 교점이 다릅니다. 따라서 점의 개수는 접선의 쌍의 개수와 같습니다.
:::
