---
title: 가우스의 제곱수와 삼각수 등식
title_en: Gauss's Identities for Squares and Triangular Numbers
aliases: ["가우스의 제곱수 등식", "가우스의 삼각수 등식", "가우스의 무한곱 등식", "Gauss's square power identity", "Gauss's triangular number identity"]
kind: theorem
field: combinatorics
msc: ["05A30", "11F27", "33D15"]
level: undergrad
summary: "제곱수 자리에만 항이 있는 멱급수와 삼각수 자리에만 항이 있는 멱급수를 무한곱으로 쓰는 등식을 야코비 삼중곱에서 얻는다."
requires: [ring, formal-power-series, summable-family-of-power-series, q-shifted-factorial, rescaling-substitution-of-power-series, jacobi-triple-product, coefficientwise-limit]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "A.3.3. Jacobi’s triple product identity, Exercise A.3.3.1, p. 551"
    checked: original
    note: "(a)가 (1)이고 (b)가 (3)이다. (a)는 인수마다의 몫 (1 − x^m)/(1 + x^m)의 곱으로 적는다. 출처는 삼중곱에 알맞은 값을 넣으라는 힌트를 주고 증명은 적지 않는다."
  - ref: gasper-q-series-lecture-notes
    loc: "2.2 Jacobi’s triple product identity and theta functions, (2.2.4), (2.2.5), (2.2.8), (2.2.9), pp. 10–11"
    checked: original
    note: "세타 함수 ϑ₃, ϑ₄ 의 무한합과 무한곱이다. 거기에서 x = 0 으로 두면 (2)와 (1)의 왼쪽의 합이 되고, 무한곱은 (2)의 오른쪽과 (1)의 증명에 나오는 곱이다. 출처는 수렴하는 급수로 다룬다."
  - ref: bal-bhatnagar-partition-frequency
    loc: "Example 4.5, (4.7), p. 20; Example 6.3, p. 25"
    checked: original
    note: "(4.7)이 (2)이다. 삼중곱에 z = 1 을 넣은 것이라고 하고 가우스의 등식이라 부른다. 25쪽은 (2)의 왼쪽을 φ(q), (3)의 왼쪽을 ψ(q) 로 쓰고, 그 거듭제곱의 계수가 제곱수나 삼각수의 합으로 쓰는 방법의 개수라고 적는다. (3)의 무한곱은 그 자리에 적혀 있지 않다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$은 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $R[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이다. 무한한 집합 위의 합은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이고, $(a; q^m)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이다. $f$가 가역이면 $\frac{g}{f}$는 $g f^{-1}$이다. 아래의 분모는 모두 상수항이 $1$이어서 가역이다. $R[[{q}]]$에서 다음이 성립한다.

1. (부호가 번갈아 나오는 제곱수)
   $$
   \sum_{n \in \mathbb{Z}} (-1)^n q^{n^2} = \frac{(q; q)_{\infty}}{(-q; q)_{\infty}}
   $$
2. (제곱수)
   $$
   \sum_{n \in \mathbb{Z}} q^{n^2} = (q^2; q^2)_{\infty}\, (-q; q^2)_{\infty}^2
   $$
3. (삼각수)
   $$
   \sum_{n \ge 0} q^{n(n+1)/2} = \frac{(q^2; q^2)_{\infty}}{(q; q^2)_{\infty}}
   $$
4. ((1)과 (2)의 관계) (2)의 왼쪽을 $P$라 하면 (1)의 왼쪽은 [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 뜻으로 $P(-q)$이다. 따라서 (1)과 (2)는 $q$에 $-q$를 넣어 서로 옮겨 간다.
:::

:::english
$R$ is a commutative ring with unity (in the sense of the entry on rings) and $R[[{q}]]$ is the ring of formal power series with the indeterminate written $q$. Sums over infinite sets are sums of summable families of power series, and $(a; q^m)_{\infty}$ is as in the entry on the $q$-Pochhammer symbol. For a unit $f$, $\frac{g}{f}$ means $g f^{-1}$. All denominators below have constant term $1$ and are therefore units. The following hold in $R[[{q}]]$.

1. (Squares with alternating signs)
   $$
   \sum_{n \in \mathbb{Z}} (-1)^n q^{n^2} = \frac{(q; q)_{\infty}}{(-q; q)_{\infty}}
   $$
2. (Squares)
   $$
   \sum_{n \in \mathbb{Z}} q^{n^2} = (q^2; q^2)_{\infty}\, (-q; q^2)_{\infty}^2
   $$
3. (Triangular numbers)
   $$
   \sum_{n \ge 0} q^{n(n+1)/2} = \frac{(q^2; q^2)_{\infty}}{(q; q^2)_{\infty}}
   $$
4. (Relation between (1) and (2)) If $P$ is the left-hand side of (2), then the left-hand side of (1) is $P(-q)$ in the sense of the entry on substituting $cq^k$ for $q$. Hence (1) and (2) go over into each other when $-q$ is substituted for $q$.
:::

## 직관

야코비 삼중곱의 오른쪽 지수 $\frac{kn(n+1)}{2} + ln$은 $k$와 $l$에 따라 여러 이차식이 됩니다. $k = 2$, $l = -1$이면 $n(n + 1) - n = n^2$, 곧 제곱수입니다. $k = 1$, $l = 0$이면 $\frac{n(n+1)}{2}$, 곧 삼각수입니다. 이 항목은 두 경우의 왼쪽을 짧은 꼴로 정리한 것입니다.

$\sum_{n \in \mathbb{Z}}$로 쓰면 제곱수는 $0$을 빼고 두 번씩 나옵니다. (2)의 왼쪽은 $1 + 2q + 2q^4 + 2q^9 + \cdots$입니다. 이 멱급수를 거듭제곱하면 어떤 수를 제곱수 몇 개의 합으로 쓰는 방법의 수가 계수로 나옵니다. 삼각수도 $\mathbb{Z}$ 전체에서 더하면 두 번씩 나오는데, $n$과 $-n - 1$이 같은 값을 주기 때문입니다. (3)은 한 번씩만 더한 꼴입니다.

## 증명

:::idea
야코비 삼중곱의 (3)에 $(k, l, u) = (2, -1, -1)$, $(2, -1, 1)$, $(1, 0, 1)$을 넣고 왼쪽의 곱을 묶는다.
:::

:::hint
$(q; q^2)_{\infty} (-q; q)_{\infty} = 1$과 $(q; q)_{\infty} = (q; q^2)_{\infty} (q^2; q^2)_{\infty}$를 쓴다.
:::

:::hint
(3)에서는 $(-1; q)_{\infty} = 2(-q; q)_{\infty}$이므로 양쪽에 $2$가 나온다. $2$로 나누는 일은 $\mathbb{Z}[[{q}]]$에서 한다.
:::

:::proof
**1과 2의 증명.** [[jacobi-triple-product|야코비 삼중곱]]의 (3)에서 $k = 2$, $l = -1$이라 하자. 지수는 $n(n + 1) - n = n^2$이고, $R$의 가역원 $u$에 대하여
$$
\begin{aligned}
&(q^2; q^2)_{\infty}\, (-uq; q^2)_{\infty}\, (-u^{-1}q; q^2)_{\infty} \\
&\quad = \sum_{n \in \mathbb{Z}} u^n q^{n^2}
\end{aligned}
$$
이다. $u = 1$이면 (2)이다. $u = -1$이면 왼쪽은 $(q^2; q^2)_{\infty} (q; q^2)_{\infty}^2$이다. [[q-shifted-factorial|q-포흐하머 기호]]의 (4)에 의해 $(q^2; q^2)_{\infty} (q; q^2)_{\infty} = (q; q)_{\infty}$이고, (5)에 의해 $(q; q^2)_{\infty} = \frac{1}{(-q; q)_{\infty}}$이므로 (1)을 얻는다.

**3의 증명.** 먼저 $R = \mathbb{Z}$라 하자. 야코비 삼중곱의 (1)에서 $z = 1$로 두면
$$
\begin{aligned}
&(q; q)_{\infty}\, (-q; q)_{\infty}\, (-1; q)_{\infty} \\
&\quad = \sum_{n \in \mathbb{Z}} q^{n(n+1)/2}
\end{aligned}
$$
이다. $n$에 $-n - 1$을 대응시키는 함수는 $n \ge 0$인 정수 전체에서 $n < 0$인 정수 전체로의 전단사이고 $\frac{(-n-1)(-n)}{2} = \frac{n(n+1)}{2}$이므로, [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (4)와 (3)의 (i)에 의해 오른쪽은 $2 \sum_{n \ge 0} q^{n(n+1)/2}$이다. 왼쪽에서 q-포흐하머 기호의 (1)에 의해 $(-1; q)_{\infty} = 2(-q; q)_{\infty}$이다. $\mathbb{Z}[[{q}]]$에서 $2f = 2g$이면 계수마다 비교해 $f = g$이므로
$$
(q; q)_{\infty}\, (-q; q)_{\infty}^2 = \sum_{n \ge 0} q^{n(n+1)/2}
$$
이다. q-포흐하머 기호의 (5)에 의해 $(q; q)_{\infty} (-q; q)_{\infty} = (q^2; q^2)_{\infty}$이고 $(-q; q)_{\infty} = \frac{1}{(q; q^2)_{\infty}}$이므로 $\mathbb{Z}$에서 (3)이 성립한다.

일반 $R$에서는 정수 $c$를 $c \cdot 1$로 보내는 환 준동형 $\varphi : \mathbb{Z} \to R$로 계수를 옮긴다. $f$에 $f^{\varphi}$를 대응시키는 함수는 환 준동형이고 역원을 역원으로 보내며([[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (8)의 (ii)), 합산 가능한 족의 합과 $q$-포흐하머 기호를 같은 꼴의 것으로 옮긴다(합산 가능한 족의 (8), q-포흐하머 기호의 (7)).

**4의 증명.** 대입의 (2)의 (ii)에 의해 $P(-q) = \sum_{n \in \mathbb{Z}} (-1)^{n^2} q^{n^2}$이다. $n^2$과 $n$은 홀짝이 같으므로 이것은 (1)의 왼쪽이다. $-q$를 두 번 넣으면 처음의 멱급수이다(대입의 (4)).
:::

## 예시와 반례

:::example[(1)의 처음 몇 계수]
오른쪽을 직접 계산해 보겠습니다. $4$차까지 $(q; q)_{\infty}$는 $1 - q - q^2$이고, $\frac{1}{(-q; q)_{\infty}} = (q; q^2)_{\infty}$는 $(1 - q)(1 - q^3) = 1 - q - q^3 + q^4$입니다. 곱하면 $4$차까지 $1 - 2q + 0q^2 + 0q^3 + 2q^4$입니다. 왼쪽의 $n = 0$, $n = \pm 1$, $n = \pm 2$인 항과 같습니다.
:::

:::example[(3)의 처음 몇 계수]
(3)의 왼쪽은 $1 + q + q^3 + q^6 + q^{10} + \cdots$입니다. 오른쪽은 $(q; q)_{\infty} (-q; q)_{\infty}^2 = (q^2; q^2)_{\infty} (-q; q)_{\infty}$이고, $3$차까지 $(1 - q^2)(1 + q + q^2 + 2q^3)$입니다. 펼치면 $1 + q + 0q^2 + q^3$입니다.
:::

:::counterexample[$\mathbb{Z}_2$에서 $2$로 나누기]
(3)의 증명에서 $2$를 지우는 단계는 $R = \mathbb{Z}_2$에서 바로 할 수 없습니다. $\mathbb{Z}_2$에서는 $2f = 2g$가 언제나 $0 = 0$이어서 $f = g$를 말해 주지 않습니다. 그래도 (3)은 $\mathbb{Z}_2$에서 성립합니다. $\mathbb{Z}$에서 증명한 등식의 계수를 $\mathbb{Z}_2$로 옮기기 때문입니다.
:::

:::counterexample[(2)와 (3)의 합의 범위]
(2)의 합을 $n \ge 0$으로 줄이면 오른쪽과 맞지 않습니다. $\sum_{n \ge 0} q^{n^2}$의 $1$차 계수는 $1$이지만, (2)의 오른쪽의 $1$차 계수는 $(-q; q^2)_{\infty}^2 = (1 + q)^2 \cdots$에서 나오는 $2$입니다. 거꾸로 (3)의 합을 $\mathbb{Z}$ 전체로 넓히면 왼쪽이 두 배가 됩니다.
:::

## 확인 질문

:::check[$R = \mathbb{Z}_2$이면 (1)은 무엇을 말하는가?]
왼쪽은 $1 + 2(\cdots)$이므로 $1$입니다. 오른쪽도 $-1 = 1$이어서 $(q; q)_{\infty} = (-q; q)_{\infty}$이므로 $1$입니다. 양쪽이 모두 $1$이라는 말이 됩니다.
:::

:::check[(2)의 오른쪽에서 $4$차 계수를 구하고 왼쪽과 견주어라.]
$4$차까지 $(q^2; q^2)_{\infty} = 1 - q^2 - q^4$이고 $(-q; q^2)_{\infty} = (1 + q)(1 + q^3) = 1 + q + q^3 + q^4$입니다. 뒤의 것의 제곱은 $1 + 2q + q^2 + 2q^3 + 4q^4$이고, 곱의 $4$차 계수는 $4 - 1 - 1 = 2$입니다. 왼쪽에서 $n = 2$와 $n = -2$가 주는 $2$와 같습니다.
:::
