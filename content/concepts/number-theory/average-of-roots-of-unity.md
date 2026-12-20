---
title: 1 의 거듭제곱근의 평균
title_en: Averages of Roots of Unity
aliases: [절댓값이 1 인 복소수의 합, 삼각부등식의 등호 경우, 1 의 거듭제곱근의 합의 절댓값, sum of roots of unity, average of complex numbers of modulus one]
kind: theorem
field: number-theory
msc: ["11R18", "30A10"]
level: undergrad
summary: 절댓값이 1 인 복소수 n 개의 합의 절댓값은 n 이하이고, n 인 것은 정확히 n 개가 모두 같을 때이다. 그래서 그 평균의 절댓값은 1 이하이고, 모두 같지 않으면 1 보다 작다. 1 의 거듭제곱근은 절댓값이 1 이므로 이것이 그대로 성립한다.
requires: [mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, ring, field, finite-sums-in-a-ring, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-finite-sum, unit-circle-parametrization, roots-of-unity]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "16장 Burnside’s pq Theorem, Lemma 16.2 의 증명, p.73–74"
    checked: original
    note: "출처는 χ_i(g_j) = ω_1 + ⋯ + ω_{n_i} 의 ω_k 가 1 의 거듭제곱근이라는 데서 '|ω1 + · · · + ωni| ≤ 1 + · · · + 1 = ni' 라 적고(p.73) |χ_i(g_j)/n_i| ≤ 1 을 얻는다. (1)과 (3)의 부등식을 지표의 값에 쓴 것이다. 이어서 |χ_i(g_j)/n_i| = 1 인 경우에 'we must have ω1 = ω2 = . . . = ωni' 라고 적는다(p.74). (2)의 ⇒ 방향인데, 출처의 이 증명은 그 근거를 적지 않는다. 이 항목의 증명은 복소수의 삼각부등식의 (3)(두 수의 등호 경우)과 n 에 대한 귀납으로 썼다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "11장 Main Theorem of Character Theory, Exercise 11.25 의 힌트, p.53"
    checked: original
    note: "힌트는 χ(g) = λ_1 + ⋯ + λ_n 의 λ_i 가 1 의 거듭제곱근이므로 '|χ(g)| ≤ n' 이라 하고 'When can equality occur gives the answer' 라고 묻는다. 등호가 언제 성립하는지가 (2)이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.5 Burnside’s Theorem, Lemma 4.22 의 증명, p.53"
    checked: original
    note: "출처는 a = (ε_1 + ⋯ + ε_n)/n 으로 두고 'If not all εi are equal, then |a| < 1' 이라고만 적는다. (3)의 마지막 문장이다. 출처는 |a| ≤ 1 의 등호 경우를 따로 증명하지 않는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
복소수와 체 $\mathbb{C}$의 연산, 함수 $\iota : \mathbb{R} \to \mathbb{C}$, 실수를 복소수 자리에 쓰는 약속은 [[complex-number|복소수]]와 [[complex-field|복소수체]]의 것이고, 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], 원 $\mathbb{T} = \{z \in \mathbb{C} : |z| = 1\}$은 [[unit-circle-parametrization|원 𝕋 의 매개화]], $\mu_m$은 [[roots-of-unity|1 의 n제곱근]]의 것이다. 합 $\sum_{k=1}^{n}$은 체 $\mathbb{C}$를 환으로 보고 쓴 [[finite-sums-in-a-ring|환의 유한 합]]이다.

아래에서 $n$은 자연수이고, $z_1, \dots, z_n$은 모든 $k$에서 $|z_k| = 1$인 복소수의 열이며,
$$
s = \sum_{k=1}^{n} z_k, \qquad \alpha = \iota(n)^{-1} s
$$
이다($\iota(n) \ne 0$이므로 $\alpha$가 정해진다). "$z_1 = \cdots = z_n$"은 $1 \le k \le n$인 모든 $k$에서 $z_k = z_1$이라는 뜻이다.

1. (합의 절댓값) $|s| \le n$이다.
2. (등호) $|s| = n$인 것은 정확히 $z_1 = \cdots = z_n$일 때이다. 이때 $s = \iota(n)\,z_1$이다.
3. (평균) $|\alpha| \le 1$이다. $|\alpha| = 1$인 것은 정확히 $z_1 = \cdots = z_n$일 때이고, 이때 $\alpha = z_1$이다. 따라서 $z_1 = \cdots = z_n$이 아니면 $|\alpha| < 1$이다.
4. (1 의 거듭제곱근) $m$이 자연수이면 모든 $z \in \mu_m$에서 $|z| = 1$이다. 따라서 $z_1, \dots, z_n$이 모두 $\mu_m$의 원소이면 (1)–(3)이 성립한다.
:::

:::english
Let $n$ be a positive integer and $z_1, \dots, z_n$ complex numbers with $|z_k| = 1$ for all $k$. Put $s = z_1 + \dots + z_n$ and $\alpha = s/n$.

1. (Modulus of the sum) $|s| \le n$.
2. (Equality) $|s| = n$ if and only if $z_1 = \dots = z_n$; in that case $s = n z_1$.
3. (Average) $|\alpha| \le 1$, with equality if and only if $z_1 = \dots = z_n$, in which case $\alpha = z_1$. Hence if the $z_k$ are not all equal, then $|\alpha| < 1$.
4. (Roots of unity) Every $m$th root of unity has modulus $1$, so (1)–(3) hold when all $z_k$ lie in $\mu_m$.
:::

## 직관

복소수 $n$개를 화살표로 보고 끝과 끝을 이어 붙이면, 그 합은 처음 화살표의 시작점에서 마지막 화살표의 끝점까지의 화살표입니다. 길이가 $1$인 화살표 $n$개를 이어 붙였으니 전체 길이는 $n$을 넘지 못합니다. 이것이 (1)입니다.

길이가 정확히 $n$이 되려면 한 번도 방향을 틀지 않아야 합니다. 화살표가 하나라도 다른 방향을 가리키면 그곳에서 거리를 손해 봅니다. 그래서 등호는 모든 화살표가 같은 방향, 곧 길이가 모두 $1$이므로 모든 수가 같을 때뿐입니다. 이것이 (2)이고, $n$으로 나누면 (3)이 됩니다.

두 화살표의 경우는 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (3)이 이미 말해 줍니다. $n$개의 경우는 앞의 $n - 1$개를 먼저 한 화살표로 모은 뒤 그 경우를 쓰는 귀납입니다.

## 증명

:::idea
$n$에 대한 귀납입니다. $|s| = n + 1$이면 앞의 $n$개의 합 $s'$에 대하여 $|s'| = n$이어야 하고(그렇지 않으면 전체가 $n + 1$에 못 미칩니다), 두 수 $s'$, $z_{n+1}$에 대해서도 삼각부등식이 등호여야 합니다. 앞의 것에서 귀납 가정으로 $z_1 = \cdots = z_n = c$, 뒤의 것에서 $s' = \iota(n)c$가 $z_{n+1}$의 $0$ 이상인 실수배라는 것이 나오고, 절댓값을 비교하면 그 실수배가 정확히 $n$배여서 $c = z_{n+1}$입니다.
:::

:::hint
$|s' + z_{n+1}| \le |s'| + 1 \le n + 1$에서 양쪽이 모두 등호여야 합니다.
:::

:::proof
**합의 꼴.** [[finite-sums-in-a-ring|환의 유한 합]]의 (2)에 의해 $\sum_{k=1}^{n+1} z_k = \sum_{k=1}^{n} z_k + z_{n+1}$이다. 또 $z_1 = \cdots = z_n$이면 같은 항목의 (3)과 (6)의 (iv)에 의해 $\sum_{k=1}^{n} z_k = \sum_{k=1}^{n} z_1 = n \cdot z_1$이고, [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $n \cdot z_1 = \iota(n)\,z_1$이다.

**(1)과 (2).** 자연수 $n$에 대한 다음 명제 $P(n)$을 [[mathematical-induction|수학적 귀납법]]으로 보인다.

> $P(n)$: 모든 $k$에서 $|z_k| = 1$인 모든 복소수의 열 $z_1, \dots, z_n$에 대하여 $s = \sum_{k=1}^{n} z_k$라 하면, $|s| \le n$이고, $|s| = n$인 것은 정확히 $z_1 = \cdots = z_n$일 때이다.

*$n = 1$.* 합의 항목의 (1)에 의해 $s = z_1$이므로 $|s| = 1$이고 $1 \le 1$이다. 열의 항이 하나뿐이므로 $z_1 = \cdots = z_1$은 늘 성립하고, $|s| = 1$도 늘 성립하므로 두 조건은 동치이다.

*$P(n)$이면 $P(n + 1)$.* $z_1, \dots, z_{n+1}$이 모든 $k$에서 $|z_k| = 1$인 열이고 $s = \sum_{k=1}^{n+1} z_k$라 하자. $s' = \sum_{k=1}^{n} z_k$로 두면 합의 꼴에 의해 $s = s' + z_{n+1}$이다. $P(n)$을 $z_1, \dots, z_n$에 쓰면 $|s'| \le n$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해
$$
\begin{aligned}
|s| &\le |s'| + |z_{n+1}| \\
&= |s'| + 1 \le n + 1
\end{aligned}
$$
이다([[order-properties-of-reals|실수의 순서의 성질]]의 (2)의 (i)와 (1)의 (v)). 이것이 $|s| \le n + 1$이다.

$|s| = n + 1$이라 하자. 만약 $|s'| < n$이면 순서의 성질의 (2)의 (ii)에 의해 $|s'| + 1 < n + 1$이고, 위의 부등식과 순서의 성질의 (1)의 (v)에 의해 $|s| < n + 1$이 되어, $|s| = n + 1$과 순서의 성질의 (1)의 (i)에 어긋난다. 따라서 $|s'| < n$이 아니므로 순서의 성질의 (1)의 (iii)에 의해 $n \le |s'|$이고, $|s'| \le n$과 순서의 성질의 (1)의 (ii)에 의해 $|s'| = n$이다. 그러면 $P(n)$에 의해 $z_1 = \cdots = z_n$이다. $c = z_1$로 두면 합의 꼴에 의해 $s' = \iota(n)\,c$이다. 또
$$
\begin{aligned}
|s' + z_{n+1}| &= |s| = n + 1 \\
&= |s'| + |z_{n+1}|
\end{aligned}
$$
이고 $|z_{n+1}| = 1$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $z_{n+1} \ne 0$이다. 삼각부등식의 (3)을 $z = s'$, $w = z_{n+1}$에 쓰면 $0 \le t$이고 $s' = t\,z_{n+1}$인 실수 $t$가 있다. 양변의 절댓값을 잡으면 복소수의 절댓값의 (3), (5)와 [[absolute-value|절댓값]]의 (1)에 의해 $n = |s'| = |t|\,|z_{n+1}| = t$이다. 따라서
$$
\iota(n)\,c = s' = \iota(n)\,z_{n+1}
$$
이다. $0 < n$이므로 [[complex-field|복소수체]]의 (2)의 (i)에 의해 $\iota(n) \ne 0$이고, 체 $\mathbb{C}$에서 양변에 $\iota(n)^{-1}$을 곱하면 $c = z_{n+1}$이다. 곧 $1 \le k \le n + 1$인 모든 $k$에서 $z_k = z_1$이다.

거꾸로 $z_1 = \cdots = z_{n+1}$이라 하자. $c = z_1$로 두면 합의 꼴을 $n + 1$에 써서 $s = \iota(n + 1)\,c$이고, 복소수의 절댓값의 (3), (5)에 의해 $|s| = |n + 1|\,|c| = n + 1$이다. 이것으로 $P(n + 1)$이 성립한다.

$P(n)$의 마지막 경우에서 $s = \iota(n)\,z_1$이라는 것은 합의 꼴에서 바로 나온다. 이것으로 (1)과 (2)가 증명되었다.

**(3).** 복소수의 절댓값의 (4)와 (5), [[absolute-value|절댓값]]의 (1)에 의해 $|\iota(n)^{-1}| = |\iota(n)|^{-1} = n^{-1}$이므로 복소수의 절댓값의 (3)에 의해 $|\alpha| = n^{-1}|s|$이다. $0 < n^{-1}$이므로([[order-properties-of-reals|순서의 성질]]의 (10)) (1)과 순서의 성질의 (4)의 (iii)에 의해 $|\alpha| \le n^{-1} n = 1$이다. $n^{-1}|s| = 1$이면 양변에 $n$을 곱해 $|s| = n$이고, $|s| = n$이면 $n^{-1}|s| = n^{-1}n = 1$이다([[real-number-arithmetic|실수의 계산 법칙]]). 곧 $|\alpha| = 1$인 것은 정확히 $|s| = n$일 때이고, (2)에 의해 그것은 정확히 $z_1 = \cdots = z_n$일 때이다. 이때 (2)에 의해 $\alpha = \iota(n)^{-1}\iota(n)\,z_1 = z_1$이다. 마지막 문장은 $|\alpha| \le 1$과 $|\alpha| \ne 1$, 순서의 성질의 (1)의 (iii)과 (ii)에서 나온다.

**(4).** [[roots-of-unity|1 의 n제곱근]]의 (2)에 의해 $\mu_m \subseteq \mathbb{T}$이고, [[unit-circle-parametrization|원 𝕋]]의 정의에 의해 $\mathbb{T}$의 원소는 절댓값이 $1$이다.
:::

## 예시와 반례

:::example[1 의 세제곱근 셋과 네제곱근 둘의 평균]
$\omega = \omega_3$으로 두면 $1$, $\omega$, $\omega^2$은 서로 다른 $\mu_3$의 원소이고, [[roots-of-unity|1 의 n제곱근]]의 (6)에 의해 $1 + \omega + \omega^2 = 0$입니다. 그래서 세 수의 평균은 $0$이고, 절댓값이 $1$보다 작다는 (3)의 결론이 가장 극단적인 꼴로 나타납니다.

$\mu_4 = \{1, i, -1, -i\}$의 두 원소 $1$, $i$의 평균은 $\tfrac{1}{2} + \tfrac{1}{2}i$이고, 그 절댓값은 $\sqrt{\tfrac{1}{4} + \tfrac{1}{4}} = \tfrac{\sqrt{2}}{2}$입니다. $\bigl(\tfrac{\sqrt{2}}{2}\bigr)^2 = \tfrac{1}{2} < 1$이므로 역시 $1$보다 작습니다.
:::

:::example[같은 수를 되풀이한 열]
$z_1 = z_2 = z_3 = i$이면 $s = 3i$이고 $|s| = 3$입니다. (2)의 등호 경우이고, 평균은 $i$ 자신입니다. 항이 모두 같으면 같은 수가 몇 번 되풀이되든 평균은 그 수입니다.
:::

:::counterexample[절댓값이 1 이라는 가정을 빼면: 1 과 2]
절댓값이 $1$이라는 가정을 빼면, 같은 방향을 가리키지만 서로 다른 수로도 $|z_1 + z_2| = |z_1| + |z_2|$가 됩니다. 예를 들어 $z_1 = 1$, $z_2 = 2$이면 $|z_1 + z_2| = 3 = |z_1| + |z_2|$이지만 $z_1 \ne z_2$입니다. (2)의 "모두 같다"는 결론은 길이가 모두 $1$이라서 방향이 같으면 수도 같아진다는 데서 나옵니다.
:::

## 확인 질문

:::check[μ₄ 의 원소 넷의 평균의 절댓값이 1 이면 평균은 무엇인가?]
(3)에 의해 네 수가 모두 같고 $\alpha = z_1$입니다. 그래서 $\alpha$는 $\mu_4 = \{1, i, -1, -i\}$의 원소 가운데 하나입니다.
:::

:::check[1 과 −1 의 평균은 (3)의 어느 경우인가?]
평균은 $0$이고 절댓값은 $0$입니다. 두 수가 같지 않으므로 (3)의 마지막 경우, 곧 $|\alpha| < 1$입니다.
:::
