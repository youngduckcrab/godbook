---
title: 회전극의 등식의 풀이
title_en: Solutions of the Pole Equation
aliases: [회전극 등식의 해, 단위분수의 부등식과 회전군, pole equation, Klein's equation for rotation groups]
kind: lemma
field: group-theory
msc: ["20H15", "11D68"]
level: undergrad
summary: "유한 회전군의 위수와 회전극의 위수가 만족하는 등식을 자연수에서 푼다. 해는 두 개의 무한한 줄과 군의 위수가 12, 24, 60 인 세 개뿐이다."
requires: [order-properties-of-reals, finite-sums-in-a-ring]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7c. Klein subgroups, Theorem 7.17 의 증명 (5)–(7), p.169–170"
    checked: original
    note: "출처는 등식의 왼쪽이 2 보다 작고 오른쪽의 각 항이 1/2 이상이라는 것에서 궤도가 둘이나 셋이라고 적고, 두 경우의 해를 나열한다. 여기서는 등식을 군과 떼어 자연수의 문제로 진술하고, 해가 그것뿐이라는 것을 항의 크기로 증명한다."
  - ref: martelli-geometric-topology
    loc: "6.2.7 Lie subgroups of SO(3), Proposition 6.2.15 의 증명, p.168; 6.2.5 Geometrisation of orbifolds, Theorem 6.2.10 의 증명, p.164"
    checked: original
    note: "출처는 궤도가 하나, 둘, 셋인 경우로 나누어, 셋이면 안정자의 위수의 역수의 합이 1 보다 크다는 것에서 (2, 2, n), (2, 3, 3), (2, 3, 4), (2, 3, 5)를 적고 위수와 궤도의 크기를 등식에서 계산한다. (ii)와 (iii)의 N/rᵢ 가 (n, n, 2)와 (6, 4, 4)로 적혀 있다. p.164 의 오비폴드의 목록에는 역수의 합이 1 인 (2, 3, 6), (2, 4, 4), (3, 3, 3)이 있고, 등식의 왼쪽이 정확히 2 인 경우를 묻는 확인 질문의 답과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N \ge 2$와 $k \ge 0$이 정수이고, $r_1 \le \dots \le r_k$가 $2 \le r_i \le N$인 정수의 열이라 하자. 등식
$$
2\Bigl(1 - \frac{1}{N}\Bigr) = \sum_{i=1}^{k}\Bigl(1 - \frac{1}{r_i}\Bigr)
$$
이 성립하는 것은 정확히 $N$과 $(r_1, \dots, r_k)$가 다음 다섯 줄 가운데 하나일 때이다. 이 다섯 줄은 서로 겹치지 않는다. 오른쪽 칸은 $N/r_1, \dots, N/r_k$이다.

| | $(r_1, \dots, r_k)$ | $N$ | $N/r_i$ |
|---|---|---|---|
| (i) | $(N, N)$ | $N \ge 2$ | $1, 1$ |
| (ii) | $(2, 2, n)$, $n \ge 2$ | $2n$ | $n, n, 2$ |
| (iii) | $(2, 3, 3)$ | $12$ | $6, 4, 4$ |
| (iv) | $(2, 3, 4)$ | $24$ | $12, 8, 6$ |
| (v) | $(2, 3, 5)$ | $60$ | $30, 20, 12$ |
:::

:::english
Let $N \ge 2$ and $k \ge 0$ be integers and let $r_1 \le \dots \le r_k$ be a list of integers with $2 \le r_i \le N$. The equation
$$
2\Bigl(1 - \frac{1}{N}\Bigr) = \sum_{i=1}^{k}\Bigl(1 - \frac{1}{r_i}\Bigr)
$$
holds exactly when $N$ and $(r_1, \dots, r_k)$ are as in one of the following five rows. No two of the five rows overlap. The last column lists $N/r_1, \dots, N/r_k$.

| | $(r_1, \dots, r_k)$ | $N$ | $N/r_i$ |
|---|---|---|---|
| (i) | $(N, N)$ | $N \ge 2$ | $1, 1$ |
| (ii) | $(2, 2, n)$, $n \ge 2$ | $2n$ | $n, n, 2$ |
| (iii) | $(2, 3, 3)$ | $12$ | $6, 4, 4$ |
| (iv) | $(2, 3, 4)$ | $24$ | $12, 8, 6$ |
| (v) | $(2, 3, 5)$ | $60$ | $30, 20, 12$ |
:::

## 직관

왼쪽은 $1$ 이상이고 $2$보다 작습니다. 오른쪽은 $\tfrac12$ 이상이고 $1$보다 작은 수를 $k$개 더한 것입니다. 하나로는 모자라고 넷이면 넘칩니다. 그래서 더하는 수는 둘이거나 셋입니다.

셋일 때가 재미있습니다. 등식을 고쳐 쓰면 세 단위분수의 합이 $1$보다 조금 커야 한다는 조건이 됩니다. $\tfrac13 + \tfrac13 + \tfrac13$은 벌써 $1$이므로 적어도 하나는 $\tfrac12$이어야 하고, $\tfrac12 + \tfrac14 + \tfrac14$도 $1$이므로 그다음은 $\tfrac12$이거나 $\tfrac13$이어야 합니다. $\tfrac12 + \tfrac13 + \tfrac16$도 $1$이므로 $\tfrac12$과 $\tfrac13$ 다음에 올 수 있는 것은 $\tfrac13$, $\tfrac14$, $\tfrac15$뿐입니다. 넘치는 양이 $2/N$이므로 $N$도 함께 정해집니다.

이 보조정리에는 군이 나오지 않습니다. 해가 있다고 해서 그런 군이 있다는 뜻은 아닙니다.

## 증명

:::idea
항이 모두 $\tfrac12$ 이상이고 $1$보다 작다는 것으로 $k$를 $2$나 $3$으로 좁히고, 작은 $r_i$부터 차례로 정한다.
:::

:::hint
$k = 3$일 때 등식을 $\tfrac{1}{r_1} + \tfrac{1}{r_2} + \tfrac{1}{r_3} = 1 + \tfrac{2}{N}$로 고쳐 써라. $r_1 \ge 3$일 수 있는가?
:::

:::proof
등식의 왼쪽을 $L$이라 하자. $N \ge 2$이므로 $1 \le L < 2$이다. $r_i \ge 2$이므로 오른쪽의 각 항은 $\tfrac12$ 이상이고 $1$보다 작다. 역수를 취하면 양수의 대소가 뒤집힌다는 것을 쓴다([[order-properties-of-reals|실수의 순서의 성질]]).

등식이 성립한다고 하자. $k \le 1$이면 오른쪽은 $1$보다 작아 $L$과 다르다. $k \ge 4$이면 오른쪽은 $2$ 이상이어서 $L$과 다르다. 따라서 $k = 2$이거나 $k = 3$이다.

**$k = 2$일 때.** 등식은 $\tfrac{1}{r_1} + \tfrac{1}{r_2} = \tfrac{2}{N}$이다. $r_i \le N$이므로 $\tfrac{1}{r_i} \ge \tfrac{1}{N}$이고, 합이 $\tfrac{2}{N}$이므로 둘 다 $\tfrac{1}{N}$이다. (i)이다.

**$k = 3$일 때.** 등식은
$$
\frac{1}{r_1} + \frac{1}{r_2} + \frac{1}{r_3} = 1 + \frac{2}{N}
$$
이고 오른쪽은 $1$보다 크다. $r_1 \ge 3$이면 왼쪽은 $1$ 이하이므로 $r_1 = 2$이다. 그러면 $\tfrac{1}{r_2} + \tfrac{1}{r_3} = \tfrac12 + \tfrac{2}{N}$이고 이것은 $\tfrac12$보다 크다. $r_2 \ge 4$이면 왼쪽은 $\tfrac12$ 이하이므로 $r_2$는 $2$이거나 $3$이다.

$r_2 = 2$이면 $\tfrac{1}{r_3} = \tfrac{2}{N}$, 곧 $N = 2r_3$이고 (ii)이다. $r_2 = 3$이면 $\tfrac{1}{r_3} = \tfrac16 + \tfrac{2}{N} > \tfrac16$이므로 $r_3 < 6$이고 $r_3$은 $3$, $4$, $5$ 가운데 하나이다. 차례로 $\tfrac{2}{N}$은 $\tfrac16$, $\tfrac1{12}$, $\tfrac1{30}$이고 $N$은 $12$, $24$, $60$이다. (iii), (iv), (v)이다.

거꾸로 다섯 줄은 모두 $2 \le r_i \le N$이고 위에서 고쳐 쓴 등식을 만족한다. (i)은 $\tfrac{1}{N} + \tfrac{1}{N} = \tfrac{2}{N}$이다. 나머지에서 $\tfrac1{r_1} + \tfrac1{r_2} + \tfrac1{r_3} - 1$은 차례로 $\tfrac{1}{n}$, $\tfrac16$, $\tfrac1{12}$, $\tfrac1{30}$이고 이것은 $\tfrac{2}{N}$이다. (i)은 길이가 $2$이고, (ii)는 $r_2 = 2$이며, (iii)–(v)는 $r_2 = 3$이고 $r_3$이 서로 다르므로 줄은 겹치지 않는다.
:::

## 예시와 반례

:::example[위수가 12 인 해]
$N = 12$인 해는 셋입니다. (i)의 $(12, 12)$, (ii)에서 $n = 6$인 $(2, 2, 6)$, 그리고 (iii)의 $(2, 3, 3)$입니다. 위수만으로는 형이 정해지지 않습니다. $N = 24$와 $N = 60$에서도 해가 셋씩입니다.
:::

:::counterexample[N 이하라는 조건을 뺀 해]
$r_i \le N$이라는 조건을 빼면 다른 해가 생깁니다. $N = 3$, $(r_1, r_2) = (2, 6)$이면 왼쪽은 $2 \cdot \tfrac23 = \tfrac43$이고 오른쪽은 $\tfrac12 + \tfrac56 = \tfrac43$입니다. 회전군에서는 $r_i$가 $N$의 약수이므로 이런 해는 나타나지 않습니다.
:::

## 확인 질문

:::check[$N$이 홀수이면 해는 무엇인가?]
$(N, N)$뿐입니다. 나머지 네 줄의 $N$은 모두 짝수입니다.
:::

:::check[등식의 왼쪽이 정확히 $2$이면, 곧 $\tfrac1{r_1} + \tfrac1{r_2} + \tfrac1{r_3} = 1$이면 $r_i \ge 2$인 해는 무엇인가?]
같은 방법으로 $(2, 3, 6)$, $(2, 4, 4)$, $(3, 3, 3)$ 셋입니다. $r_1 \ge 4$이면 합이 $1$보다 작습니다. $r_1 = 3$이면 $r_2 = r_3 = 3$이어야 합니다. $r_1 = 2$이면 $\tfrac{1}{r_2} + \tfrac{1}{r_3} = \tfrac12$이므로 $r_2$는 $3$이나 $4$입니다.
:::
