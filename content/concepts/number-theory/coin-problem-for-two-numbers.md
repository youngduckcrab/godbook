---
title: 두 동전의 거스름돈 문제
title_en: The Coin Problem for Two Numbers
aliases: [프로베니우스 동전 문제, 프로베니우스 수, 실베스터의 정리, 동전 문제, Frobenius coin problem, Frobenius number, Sylvester's theorem, coin-exchange problem]
kind: theorem
field: number-theory
msc: ["11D07", "11D04"]
level: undergrad
summary: "서로소인 자연수 a, b 의 0 이상인 정수 계수 결합 ax + by 로 쓸 수 있는 수를 정한다. n 과 ab − a − b − n 가운데 정확히 하나만 쓸 수 있고, 따라서 ab − a − b 보다 큰 정수는 모두 쓸 수 있으며, 쓸 수 없는 0 이상의 정수는 (a − 1)(b − 1)/2 개이다."
proof: full
requires: [function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, divisibility, even-and-odd, prime-number, well-ordering-principle, division-theorem, greatest-common-divisor, bezout-identity, coprime-divides-product]
sources:
  - ref: binner-coin-problem
    loc: "1절 Introduction, Lemma 1 (p.1), Theorem 2 (p.2), Remark 5 (pp.2–3); 4절 Examples 의 첫 예 (pp.7–8)"
    checked: original
    note: "Lemma 1 은 n ≥ (a − 1)(b − 1) 이면 표현된다는 것으로 (3)의 뒷부분과 같고((a − 1)(b − 1) = (ab − a − b) + 1), Theorem 2 는 (4)와 같다. 출처는 둘을 실베스터의 결과로 인용하고, Theorem 2 는 Remark 5 에서 표현되지 않는 수의 목록(Theorem 4)의 원소를 세어 다시 얻는다. 4절의 첫 예는 a = 7, b = 5 에서 표현되지 않는 수 12개를 모두 적는다. 예시 '4 와 9 로 만들 수 없는 수' 는 이 예와 같은 종류의 계산이고, 확인 질문 '$a = 5$, $b = 7$일 때 $16$이 표현되는지 (1)로 판정해 보세요.' 는 이 예와 같은 두 수를 다룬다. 16 은 출처의 목록에 있다."
  - ref: beck-robins-frobenius-extension
    loc: "1절 Introduction, Theorem 1 과 Theorem 2 (p.1); 2절 The restricted partition function, 첫 증명 (p.4); 3절 Elementary proofs (p.6)"
    checked: original
    note: "Theorem 1 은 (3)의 가장 큰 수, Theorem 2 는 1 부터 (a − 1)(b − 1) 까지의 정수 가운데 정확히 절반이 표현된다는 것으로 (4)와 같은 내용이다. 출처의 첫 증명은 포포비추의 공식을 쓰며, a 의 배수도 b 의 배수도 아닌 1 ≤ n ≤ ab − 1 에서 n 과 ab − n 을 짝짓는다. 이 항목은 n 과 ab − a − b − n 을 짝짓고 포포비추의 공식을 쓰지 않는다. 3절은 포포비추의 공식 대신 표현의 수의 점화식을 쓰는 증명을 따로 준다."
  - ref: bagherpour-frobenius-three-variables
    loc: "1절 Introduction, Lemma 1.2 와 Remark 1.3 (p.2)"
    checked: original
    note: "Lemma 1.2 는 양의 정수 n 이 0 < x₁ ≤ a₂ 인 정수로 n = a₁x₁ + a₂x₂ 의 꼴로 한 가지로 쓰인다는 것이고, 이 항목의 (1)은 범위를 0 ≤ x ≤ b − 1 로, n 을 모든 정수로 바꾼 것이다. 베주 항등식과 나눗셈 정리, 서로소를 쓰는 증명의 길이 같다. Remark 1.3 은 가장 큰 수의 공식이 이 보조정리에서 곧 나온다고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
서로소와 $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이고, 원소의 개수는 [[number-of-elements-is-unique|유한집합의 원소의 개수]]의 뜻이다. $a$, $b$는 $\gcd(a, b) = 1$인 자연수이다. 정수 $n$이 $a$와 $b$로 **표현된다**(representable)는 것은 정확히 $n = ax + by$인 $0$ 이상인 정수 $x$, $y$가 있을 때이다. 액면이 $a$와 $b$인 동전만으로 거스름돈 없이 $n$을 낼 수 있다는 뜻이다.

다음이 성립한다.

1. (하나로 정한 꼴) 모든 정수 $n$에 대하여 $n = ax + by$이고 $0 \le x \le b - 1$인 정수의 쌍 $(x, y)$가 정확히 하나 있다. $n$이 표현되는 것은 정확히 이 쌍에서 $y \ge 0$일 때이다.
2. (짝) 모든 정수 $n$에 대하여 $n$과 $ab - a - b - n$ 가운데 정확히 하나가 표현된다.
3. (표현되지 않는 가장 큰 정수) $ab - a - b$는 표현되지 않고, $ab - a - b$보다 큰 정수는 모두 표현된다.
4. (개수) 표현되지 않는 $0$ 이상의 정수는 유한 개이고, 그 개수를 $N$이라 하면 $2N = (a - 1)(b - 1)$이다. 곧 $N = \frac{(a - 1)(b - 1)}{2}$이다.
:::

:::english
Coprimality and $\gcd$ are as in the entry on the greatest common divisor, and the number of elements is as in the entry on finite sets. Let $a$, $b$ be natural numbers with $\gcd(a, b) = 1$. An integer $n$ is **representable** by $a$ and $b$ exactly when there are nonnegative integers $x$, $y$ with $n = ax + by$. This means that $n$ can be paid exactly with coins of denominations $a$ and $b$ only.

The following hold.

1. (A normalized form) For every integer $n$ there is exactly one pair of integers $(x, y)$ with $n = ax + by$ and $0 \le x \le b - 1$. The integer $n$ is representable exactly when $y \ge 0$ in this pair.
2. (Pairing) For every integer $n$, exactly one of $n$ and $ab - a - b - n$ is representable.
3. (The largest integer that is not representable) $ab - a - b$ is not representable, and every integer greater than $ab - a - b$ is representable.
4. (The count) There are finitely many nonnegative integers that are not representable, and if $N$ is their number, then $2N = (a - 1)(b - 1)$. That is, $N = \frac{(a - 1)(b - 1)}{2}$.
:::

## 직관

$3$원짜리와 $5$원짜리 동전만 있는 가게에서는 $4$원이나 $7$원을 꼭 맞게 낼 수 없습니다. 하지만 $8$원, $9$원, $10$원은 낼 수 있고, 여기에 $3$원을 더해 가면 $8$원부터는 모두 낼 수 있습니다. 낼 수 없는 가장 큰 금액 $7$이 $3 \cdot 5 - 3 - 5$입니다.

$n = ax + by$인 정수 쌍은 음수까지 허락하면 무한히 많습니다. $a$원 동전 $b$개를 $b$원 동전 $a$개로 바꾸어도 금액이 같기 때문입니다. 그래서 $a$원 동전을 $b$개보다 적게 쓰기로 약속하면 꼴이 하나로 정해집니다((1)). 이때 $b$원 동전이 모자라면, 곧 $y$가 음수이면 $n$은 어떻게 해도 낼 수 없습니다.

(2)는 거울입니다. $n$의 꼴이 $(x, y)$이면 $ab - a - b - n$의 꼴은 $(b - 1 - x, -1 - y)$입니다. $y$와 $-1 - y$는 하나가 $0$ 이상이면 다른 하나는 음수이므로, 두 수 가운데 꼭 하나만 낼 수 있습니다.

## 증명

:::idea
$0 \le x \le b - 1$로 맞춘 표현은 하나뿐이고, 표현되는지는 $y$의 부호로 정해진다. $(x, y)$를 $(b - 1 - x, -1 - y)$로 바꾸면 $n$이 $ab - a - b - n$으로 바뀌고 부호가 뒤집힌다.
:::

:::hint
$ax + by = a(x - qb) + b(y + qa)$입니다. $q$를 잘 고르면 $x - qb$가 $0$ 이상 $b - 1$ 이하가 됩니다.
:::

:::hint
$0$은 표현되고 음의 정수는 표현되지 않습니다. (2)에 이 수들을 넣어 보십시오.
:::

:::proof
정수의 합·차·곱이 정수라는 것([[even-and-odd]]에서 받아들임)과, 정수 $m$, $k$에 대하여 $m \le k$이거나 $m \ge k + 1$이고 둘 다는 아니라는 것([[prime-number|소수]]의 (Z1), [[well-ordering-principle|정렬 원리]]의 (Z5)와 (L3))을 쓴다. $a > 0$, $b > 0$이다.

**1의 증명.** (있음) [[bezout-identity|베주 항등식]]에 의해 $as + bt = 1$인 정수 $s$, $t$가 있고 $a(ns) + b(nt) = n$이다. [[division-theorem|나눗셈 정리]]로 $ns = qb + x$, $0 \le x \le b - 1$인 정수 $q$, $x$를 잡고 $y = nt + qa$로 두면
$$
ax + by = a(ns - qb) + b(nt + qa) = n
$$
이다.

(하나뿐) $ax + by = ax' + by'$이고 $0 \le x, x' \le b - 1$이라 하자. $a(x - x') = b(y' - y)$이므로 $b \mid a(x - x')$이고, $\gcd(b, a) = 1$이므로 [[coprime-divides-product|서로소인 수가 곱을 나누면]] $b \mid x - x'$이다. 곧 $x = x' + bk$인 정수 $k$가 있다. $x = 0 \cdot b + x$이고 $x = kb + x'$이므로 나눗셈 정리의 유일성에 의해 $x = x'$이다. 그러면 $b(y' - y) = 0$이고 $b \ne 0$이므로 $y = y'$이다.

(판정) 이 쌍에서 $y \ge 0$이면 $x \ge 0$이므로 $n$은 표현된다. 거꾸로 $n = ax_1 + by_1$이고 $x_1, y_1 \ge 0$이라 하자. $x_1 = qb + x$, $0 \le x \le b - 1$로 나누면 $q \ge 0$이다. $q \le -1$이면 $x_1 \le -b + (b - 1) = -1$이기 때문이다. $n = ax + b(y_1 + qa)$이므로 유일성에 의해 $y = y_1 + qa \ge 0$이다.

**2의 증명.** $c = ab - a - b$로 두고 (1)의 $n = ax + by$를 잡자.
$$
\begin{aligned}
&a(b - 1 - x) + b(-1 - y) \\
&\quad = ab - a - b - (ax + by) = c - n
\end{aligned}
$$
이고 $0 \le b - 1 - x \le b - 1$이므로, $(b - 1 - x, -1 - y)$가 $c - n$에 대한 (1)의 쌍이다. (1)에 의해 $n$이 표현되는 것은 정확히 $y \ge 0$일 때이고, $c - n$이 표현되는 것은 정확히 $-1 - y \ge 0$, 곧 $y \le -1$일 때이다. 둘 가운데 정확히 하나가 성립한다.

**3의 증명.** $0 = a \cdot 0 + b \cdot 0$은 표현되므로 (2)에 의해 $c - 0 = c$는 표현되지 않는다. $n > c$이면 $c - n < 0$이다. $x, y \ge 0$이면 $ax + by \ge 0$이므로 음의 정수는 표현되지 않는다. 따라서 $c - n$은 표현되지 않고, (2)에 의해 $n$은 표현된다.

**4의 증명.** $c + 1 = (a - 1)(b - 1) \ge 0$이다. $X = \{n \in \mathbb{Z} : 0 \le n \le c\}$라 하자. $i$를 $i - 1$로 보내는 함수는 $\{1, \dots, c + 1\}$에서 $X$로의 전단사이므로 $|X| = c + 1$이다($c = -1$이면 $X = \emptyset$이다). (3)에 의해 표현되지 않는 $0$ 이상의 정수는 모두 $X$에 든다. 그 전체의 집합을 $X_1$, $X$의 원소 가운데 표현되는 것 전체의 집합을 $X_0$이라 하자. 둘은 유한집합이고([[subset-of-finite-set|유한집합의 부분집합]]) 서로소이며 합집합이 $X$이다.

$n \in X$이면 $c - n \in X$이고, (2)에 의해 $n$과 $c - n$ 가운데 정확히 하나가 표현된다. 따라서 $n$을 $c - n$으로 보내는 함수는 $X_1$에서 $X_0$으로의 함수이고, 같은 식으로 정한 $X_0$에서 $X_1$로의 함수가 그 역함수이므로 전단사이다. 곧 $|X_0| = |X_1| = N$이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $2N = |X_0| + |X_1| = |X| = (a - 1)(b - 1)$이다.
:::

## 예시와 반례

:::example[4 와 9 로 만들 수 없는 수]
$a = 4$, $b = 9$이면 $ab - a - b = 23$이고 만들 수 없는 수는 $\frac{3 \cdot 8}{2} = 12$개입니다. $0$ 이상 $23$ 이하에서 표현되는 수는
$$
\begin{gathered}
0, 4, 8, 9, 12, 13, \\
16, 17, 18, 20, 21, 22
\end{gathered}
$$
의 $12$개이고, 이것들을 $23$에서 뺀
$$
\begin{gathered}
23, 19, 15, 14, 11, 10, \\
7, 6, 5, 3, 2, 1
\end{gathered}
$$
이 표현되지 않는 수 전부입니다.
:::

:::counterexample[서로소가 아닌 두 수]
$a = 6$, $b = 10$이면 $6x + 10y$는 언제나 짝수입니다. 그래서 홀수는 하나도 표현되지 않고, 표현되지 않는 가장 큰 정수도 없습니다. $\gcd(a, b) = 1$이라는 가정은 (1)에서 베주 항등식을 쓸 때와 유일성에서 쓰입니다.
:::

:::counterexample[액면 가운데 하나가 1 일 때]
$a = 1$이면 $n \ge 0$은 모두 표현됩니다. 이때 $ab - a - b = -1$입니다. (3)은 "$-1$은 표현되지 않고 $-1$보다 큰 정수는 모두 표현된다"가 되어 그대로 참이지만, $ab - a - b$를 "낼 수 없는 가장 큰 금액"이라고 읽을 수는 없습니다. $a, b \ge 2$이면 $ab - a - b = (a - 1)(b - 1) - 1 \ge 1$입니다. 서로소인 $a, b \ge 2$는 서로 다르므로 하나는 $3$ 이상이기 때문입니다.
:::

## 확인 질문

:::check[$3$과 $8$로 표현되지 않는 $0$ 이상의 정수를 모두 적어 보세요.]
가장 큰 것은 $24 - 11 = 13$이고 개수는 $\frac{2 \cdot 7}{2} = 7$입니다. $1, 2, 4, 5, 7, 10, 13$입니다. $13$에서 빼면 $12, 11, 9, 8, 6, 3, 0$으로 모두 표현되는 수입니다.
:::

:::check[$a = 5$, $b = 7$일 때 $16$이 표현되는지 (1)로 판정해 보세요.]
$16 = 5x + 7y$이고 $0 \le x \le 6$인 쌍을 찾습니다. $16 - 5x$가 $7$의 배수인 $x$는 $x = 6$이고($16 - 30 = -14$), $y = -2$입니다. $y < 0$이므로 표현되지 않습니다. (2)에 의해 $35 - 12 - 16 = 7$은 표현되고, 실제로 $7 = 5 \cdot 0 + 7 \cdot 1$입니다.
:::
