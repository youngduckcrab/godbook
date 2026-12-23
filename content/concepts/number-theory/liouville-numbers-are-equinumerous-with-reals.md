---
title: 리우빌 수의 개수
title_en: Cardinality of the Set of Liouville Numbers
aliases: [리우빌 수 전체의 크기, 초월수 전체의 크기, cardinality of Liouville numbers, cardinality of transcendental numbers]
kind: theorem
field: number-theory
msc: ["11J81", "03E10"]
level: undergrad
summary: "자연수의 부분집합마다 소수 자리에 1 과 2 를 놓은 리우빌 수를 하나씩 만들면 서로 다른 부분집합에서 서로 다른 수가 나온다. 따라서 리우빌 수 전체의 집합은 실수 전체와 크기가 같고, 초월수인 실수 전체의 집합도 실수 전체와 크기가 같다."
requires: [real-number-arithmetic, order-properties-of-reals, well-ordering-principle, injective-surjective-bijective, power-set, equal-cardinality, equal-cardinality-is-an-equivalence, comparing-cardinalities, cantor-bernstein-theorem, countably-infinite-set, reals-and-power-set-of-naturals, power-of-a-real-number, factorial, sum-of-a-series, algebraic-number, existence-of-transcendental-numbers, liouville-number, arithmetic-of-liouville-numbers, liouville-constant]
proof: full
sources:
  - ref: kumar-thangadurai-waldschmidt-liouville
    loc: "1절 Introduction, Example (p.2), Theorem 2 (p.3); 4절 Proof of Theorem 2 (p.8–10)"
    checked: original
    note: "출처의 Example 은 실수 t > 1 마다 리우빌 수 하나를 급수로 정하고, t 가 다르면 수도 다르다는 데서 그 전체가 'the power of continuum' 을 갖는다고 적는다. 리우빌 수 전체가 실수 전체와 크기가 같다는 (2)는 여기서도 나온다. 이 항목은 실수 t 대신 자연수의 부분집합으로 수를 만들고, 앞 항목 '리우빌 상수' 의 수를 쓴다. Theorem 2 는 리우빌 수로 된 집합 S_{q,u} 가 공집합이 아니면 연속체의 크기를 갖는다는 것이고, 그 증명은 −1 과 1 의 열마다 서로 다른 리우빌 수를 급수로 만든다. 자연수의 부분집합마다 수를 만드는 이 항목의 방법과 닮았다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
리우빌 수는 [[liouville-number|리우빌 수]]의 것, 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이다. $|A| = |B|$는 [[equal-cardinality|크기가 같다는 정의]]의 것이고, $\mathscr{P}(\mathbb{N})$은 [[power-set|멱집합]], 비가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 급수의 합은 [[sum-of-a-series|급수의 합의 기호]]의 것이다.

$\mathbb{N}$의 부분집합 $S$에 대하여 $k \in S$이면 $a_k^S = 2$, $k \notin S$이면 $a_k^S = 1$로 두고
$$
x_S = \sum_{k=1}^{\infty} \frac{a_k^S}{10^{k!}}
$$
로 정한다. [[liouville-constant|리우빌 상수]]의 (3)을 $b = 10$에 쓰면 $x_S$는 리우빌 수이다.

1. (서로 다른 수) $S$, $T$가 $\mathbb{N}$의 서로 다른 부분집합이고, $S$와 $T$ 가운데 한쪽에만 속하는 자연수 가운데 가장 작은 것 $k$가 $S$에 속한다고 하자. 그러면
   $$
   x_S - x_T \ge \frac{4}{5} \cdot \frac{1}{10^{k!}} > 0
   $$
   이다. 따라서 $S$에 $x_S$를 대응시키는 함수는 $\mathscr{P}(\mathbb{N})$에서 리우빌 수 전체의 집합으로의 [[injective-surjective-bijective|단사]]이다.
2. (리우빌 수의 개수) 리우빌 수 전체의 집합은 $\mathbb{R}$과 크기가 같고, $\mathscr{P}(\mathbb{N})$과도 크기가 같다. 특히 비가산이다.
3. (초월수의 개수) 초월수인 실수 전체의 집합은 $\mathbb{R}$과 크기가 같다.
:::

:::english
For a subset $S$ of $\mathbb{N}$ put $a_k^S = 2$ if $k \in S$ and $a_k^S = 1$ if $k \notin S$, and let
$$
x_S = \sum_{k=1}^{\infty} \frac{a_k^S}{10^{k!}}.
$$
By part (3) of the theorem on Liouville's constant with $b = 10$, the number $x_S$ is a Liouville number.

1. (Distinct numbers) Let $S$ and $T$ be distinct subsets of $\mathbb{N}$, and suppose that the least natural number $k$ belonging to exactly one of them belongs to $S$. Then
   $$
   x_S - x_T \ge \frac{4}{5} \cdot \frac{1}{10^{k!}} > 0.
   $$
   Hence the function sending $S$ to $x_S$ is an injection from $\mathscr{P}(\mathbb{N})$ into the set of all Liouville numbers.
2. (Cardinality of the Liouville numbers) The set of all Liouville numbers has the same cardinality as $\mathbb{R}$, and as $\mathscr{P}(\mathbb{N})$. In particular it is uncountable.
3. (Cardinality of the transcendental numbers) The set of all transcendental real numbers has the same cardinality as $\mathbb{R}$.
:::

## 직관

리우빌 상수의 소수점 아래에는 $1$번째, $2$번째, $6$번째, $24$번째 자리마다 $1$이 있습니다. 그 $1$을 자리마다 $2$로 바꿀지 그대로 둘지 마음대로 정해도 여전히 리우빌 수입니다. 끝없이 많은 스위치를 하나씩 켜거나 끄는 셈이고, 스위치의 상태 하나가 $\mathbb{N}$의 부분집합 하나입니다. 상태가 다르면 처음으로 다른 자리에서 소수의 숫자가 다르므로 수도 다릅니다. 그러니 리우빌 수는 적어도 $\mathbb{N}$의 부분집합만큼 많습니다.

숫자를 $1$과 $2$로 잡은 데에는 까닭이 있습니다. $0.0999\dots = 0.1$처럼 표시가 달라도 같은 수가 되는 일은 $9$가 끝없이 이어질 때 생깁니다. $1$과 $2$, 그리고 그 사이의 $0$만 쓰면 뒤쪽 자리를 모두 바꾸어도 앞자리의 차이를 메울 수 없습니다. (1)의 부등식이 이것을 정확히 적은 것입니다.

초월수인 실수 전체가 비가산이라는 것은 [[existence-of-transcendental-numbers|초월수의 존재]]에서 이미 알았습니다. (3)은 그보다 자세합니다. 비가산이라는 말은 자연수로 셀 수 없다는 뜻일 뿐, 실수 전체와 짝을 지을 수 있다는 것까지 말해 주지는 않습니다.

## 증명

:::idea
$\mathscr{P}(\mathbb{N})$에서 리우빌 수 전체로 가는 단사를 식으로 만들고, 리우빌 수 전체가 $\mathbb{R}$의 부분집합이라는 것과 $|\mathbb{R}| = |\mathscr{P}(\mathbb{N})|$을 칸토어–베른슈타인 정리로 합친다.
:::

:::hint
$x_S - x_T$를 $k$번째 항과 그 뒤의 항으로 나눈다. $k$번째 항은 $1/10^{k!}$이고, 뒤의 항들은 모두 $-1/10^{j!}$ 이상이다.
:::

:::proof
리우빌 수 전체의 집합을 $A$, 초월수인 실수 전체의 집합을 $B$라 하자.

**(1)의 증명.** $S \ne T$이므로 한쪽에만 속하는 자연수가 있고, [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 것 $k$가 있다. $t_j = a_j^S - a_j^T$로 두면 $j < k$일 때 $t_j = 0$이고, $k \in S$, $k \notin T$이므로 $t_k = 2 - 1 = 1$이며, $j > k$일 때 $t_j \ge 1 - 2 = -1$이다. 급수의 합의 기호의 (2), (3)과 (4)의 (i)에 의해
$$
\begin{aligned}
x_S - x_T &= \sum_{j=1}^{\infty} \frac{t_j}{10^{j!}} \\
&= \frac{1}{10^{k!}} + \sum_{j=k+1}^{\infty} \frac{t_j}{10^{j!}} \\
&\ge \frac{1}{10^{k!}} - \sum_{j=k+1}^{\infty} \frac{1}{10^{j!}}
\end{aligned}
$$
이다. 리우빌 상수의 (1)에 의해 마지막 합은 $2/10^{(k+1)!}$ 이하이다. [[factorial|계승]]의 (1)과 $k + 1 \ge 2$, $k! \ge 1$에 의해 $(k+1)! \ge 2\,k! \ge k! + 1$이므로 $2/10^{(k+1)!} \le (2/10) \cdot 1/10^{k!}$이다. 따라서
$$
x_S - x_T \ge \Bigl(1 - \frac{2}{10}\Bigr) \frac{1}{10^{k!}} = \frac{4}{5} \cdot \frac{1}{10^{k!}}
$$
이다.

$S \ne T$이면 가장 작은 $k$가 $S$나 $T$에 속한다. $T$에 속하면 두 집합의 이름을 바꾸어 쓴다. 어느 쪽이든 $x_S \ne x_T$이므로 $S$에 $x_S$를 대응시키는 함수 $\mathscr{P}(\mathbb{N}) \to A$는 단사이다.

**(2)의 증명.** (1)에 의해 $|\mathscr{P}(\mathbb{N})| \le |A|$이다([[comparing-cardinalities|크기의 비교]]). [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (3)에 의해 $\mathbb{R}$에서 $\mathscr{P}(\mathbb{N})$으로의 전단사 $h$가 있다. $A \subseteq \mathbb{R}$이므로 $h$를 $A$로 제한한 함수는 $A$에서 $\mathscr{P}(\mathbb{N})$으로의 단사이고 $|A| \le |\mathscr{P}(\mathbb{N})|$이다. [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $|A| = |\mathscr{P}(\mathbb{N})|$이다. $|\mathscr{P}(\mathbb{N})| = |\mathbb{R}|$과 [[equal-cardinality-is-an-equivalence|크기가 같다는 관계의 반사·대칭·추이]]에 의해 $|A| = |\mathbb{R}|$이다.

$A$에서 $\mathbb{R}$로의 전단사가 있으므로, $A$가 유한집합이거나 가산 무한이면 $\mathbb{R}$도 그렇다. $\mathbb{R}$은 비가산이므로(실수 전체와 자연수의 멱집합의 크기의 (4)) $A$도 비가산이다.

**(3)의 증명.** 리우빌 수의 (3)에 의해 $A \subseteq B \subseteq \mathbb{R}$이다. (2)와 대칭성에서 얻는 전단사 $\mathbb{R} \to A$를 $B$로 가는 함수로 보면 단사이므로 $|\mathbb{R}| \le |B|$이고, 포함 함수 $B \to \mathbb{R}$이 단사이므로 $|B| \le |\mathbb{R}|$이다. 칸토어–베른슈타인 정리에 의해 $|B| = |\mathbb{R}|$이다.
:::

## 예시와 반례

:::example[두 부분집합의 비교]
$S = \{1, 3\}$, $T = \{1, 2, 4\}$이면 한쪽에만 속하는 자연수는 $2, 3, 4$이고 가장 작은 것은 $2$이며 $T$에 속합니다. 소수로 적으면
$$
\begin{aligned}
x_S &= 0.210002000\dots, \\
x_T &= 0.220001000\dots
\end{aligned}
$$
이고 $x_T - x_S = 0.009999000\dots$입니다. (1)이 보장하는 $\frac{4}{5} \cdot \frac{1}{100} = 0.008$보다 큽니다.
:::

:::example[가장 작은 수와 가장 큰 수]
$S = \emptyset$이면 $x_S$는 리우빌 상수 $L$이고, $S = \mathbb{N}$이면 $x_S = 2L$입니다. (1)에서 $T = \emptyset$이나 $S = \mathbb{N}$으로 두면 나머지 $x_S$는 모두 $L$과 $2L$ 사이에 있습니다. 구간 $[L, 2L]$ 안에만 해도 리우빌 수가 실수 전체만큼 있는 것입니다.
:::

:::example[밑을 2 로 바꾸고 숫자 1 과 2 를 쓰면]
밑 $10$을 $2$로 바꾸고 같은 숫자 $1$, $2$를 써 봅시다. $k = 1$에서 첫 항의 차이는 $1/2$이고, 뒤의 항들의 합 $1/2^2 + 1/2^6 + 1/2^{24} + \cdots$은 $0.27$보다 작으므로 이 경우에도 차이가 $0$이 되지는 않습니다. 그러나 (1)의 증명은 통하지 않습니다. (1)에서 쓴 어림 $2/2^{(k+1)!}$이 $k = 1$일 때 $1/2$이어서 차이의 하한이 $0$이 되기 때문입니다. $10$을 쓴 것은 계산을 간단하게 하기 위해서입니다.
:::

## 확인 질문

:::check[x_S 꼴의 수로 리우빌 수를 모두 얻는가?]
아닙니다. $x_S$는 모두 $L \le x_S \le 2L < 1$을 만족합니다. $L + 1$은 [[arithmetic-of-liouville-numbers|리우빌 수에 유리수를 더하고 곱하기]]의 (1)에 의해 리우빌 수이지만 $1$보다 큽니다. (2)의 증명에는 단사만 필요하고 전사는 필요하지 않습니다.
:::

:::check[(2)에서 리우빌 수가 아닌 실수가 가산 개뿐이라고 결론지을 수 있는가?]
없습니다. 크기가 같은 부분집합을 덜어 내도 많은 것이 남을 수 있습니다. 예를 들어 양의 실수 전체는 $\mathbb{R}$과 크기가 같지만, 나머지인 $0$ 이하의 실수 전체도 비가산입니다.
:::
