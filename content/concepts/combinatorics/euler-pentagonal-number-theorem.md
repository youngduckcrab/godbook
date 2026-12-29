---
title: 오일러의 오각수 정리
title_en: Euler's Pentagonal Number Theorem
aliases: ["오각수 정리", "오일러의 오각수 등식", "pentagonal number theorem", "Euler's pentagonal number theorem"]
kind: theorem
field: combinatorics
msc: ["11P81", "05A17", "05A15"]
level: undergrad
summary: "무한곱 (1 − q)(1 − q²)(1 − q³)⋯ 을 펼치면 오각수 자리에만 1 이나 −1 이 남는다는 정리를 프랭클린의 대합으로 증명한다."
requires: [ring, formal-power-series, q-shifted-factorial, generalized-pentagonal-numbers, summable-family-of-power-series, franklin-involution, partition-generating-function, rescaling-substitution-of-power-series]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.2. Euler’s pentagonal number theorem, Theorem 4.2.2, pp. 224–225; 4.3.2. Jacobi implies Euler, pp. 228–230"
    checked: original
    note: "진술이 같다. 출처는 야코비 삼중곱에 q = x³, z = −x 를 넣어 x² 의 멱급수로 된 등식을 얻고, x² 을 x 로 바꾸어 증명한다. 이 항목의 증명은 다른 길(프랭클린의 대합)이다. 출처의 225쪽도 처음 항들을 x²⁶ 까지 적는다."
  - ref: chapman-franklin-argument-zagier
    loc: "1 Introduction, (1), pp. 1–2; 2 Proof of Theorem 1, (3), pp. 2–3"
    checked: original
    note: "이 항목의 증명과 같은 길이다. 무한곱을 항이 서로 다른 분할 위의 부호 있는 합으로 쓰고((3)), 예외가 아닌 분할의 몫이 지워진다는 것에서 (1)을 얻는다."
  - ref: afp-partitions-and-q-series
    loc: "pentagonal_number_theorem_complex, Pentagonal_Number_Theorem/Pentagonal_Number_Theorem.thy:19; fps_Partition'_eq, 같은 파일:242"
    checked: original
    note: "242 행은 분할의 생성함수와 오각수 자리의 급수가 형식적 멱급수로서 서로 역원이라는 꼴이다. 절댓값이 1 보다 작은 복소수에 대한 등식(19 행)을 삼중곱에서 먼저 얻고 멱급수의 등식으로 옮긴다."
  - ref: mathlib4-integer-partitions
    loc: "Combinatorics/Enumerative/Pentagonal/PowerSeries.lean, coeff_prod_one_sub_X_pow_eventually_eq, 169행, hasProd_one_sub_X_pow, 183행, tprod_one_sub_X_pow, 190행"
    checked: original
    note: "아무 가환환 위의 멱급수환에서 증명한다. 169 행은 유한한 곱의 계수가 어느 번호부터 (2)의 값과 같다는 꼴이다. 증명은 대합이 아니라 보조 급수의 점화식을 되풀이해 쓰는 것이다(Pentagonal/Ring.lean)."
  - ref: cohen-introduction-modular-forms
    loc: "3.7 Product Expansions and the Dedekind Eta Function, Corollary 3.28, pp. 23–24"
    checked: original
    note: "(1)을 |q| < 1 인 수렴하는 급수로, 데데킨트 에타 함수의 전개로 적는다. 출처의 증명은 삼중곱에 (1/q, q³) 을 넣는 것이고 이 항목의 길과 다르다. 24쪽은 처음 항들을 −q¹⁵ 까지 적는다."
  - ref: gnang-zeilberger-ramanujan-congruences
    loc: "Preamble, p. 1"
    checked: original
    note: "(1)을 정수 전체에 걸친 합으로, 지수를 (3n² + n)/2 로 적는다. 증명은 적지 않는다."
  - ref: bal-bhatnagar-partition-frequency
    loc: "1. Introduction, p. 1; Example 3.2 뒤의 (3.9), p. 13"
    checked: original
    note: "(1)과 (2)를 증명 없이 적는다. (2)의 계수를 ϵ(n) 으로 쓴다. 1쪽은 처음 항들을 −q¹⁵ 까지 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$은 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $R[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이다. $(q; q)_{\infty} = \prod_{k \ge 1} (1 - q^k)$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이고, $\omega(j) = j(3j - 1)/2$는 [[generalized-pentagonal-numbers|오각수]]의 것이다. $\mathbb{Z}$나 자연수 전체에 걸친 합은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이다.

1. (오각수 정리) $R[[{q}]]$에서 다음이 성립한다.
   $$
   \begin{aligned}
   &(q; q)_{\infty} = \sum_{j \in \mathbb{Z}} (-1)^j q^{\omega(j)} \\
   &\quad = 1 + \sum_{j \ge 1} (-1)^j \bigl( q^{j(3j-1)/2} \\
   &\qquad\qquad + q^{j(3j+1)/2} \bigr)
   \end{aligned}
   $$
2. (계수) $n \ge 0$인 정수에 대하여, $(q; q)_{\infty}$의 $n$차 계수는 $n = \omega(j)$인 정수 $j$가 있으면 $(-1)^j$이고 없으면 $0$이다.
3. (밑이 $q^k$인 꼴) $k \ge 1$인 정수이면 $(q^k; q^k)_{\infty} = \sum_{j \in \mathbb{Z}} (-1)^j q^{k\omega(j)}$이다.
:::

:::english
$R$ is a commutative ring with unity (in the sense of the entry on rings) and $R[[{q}]]$ is the ring of formal power series with the indeterminate written $q$. $(q; q)_{\infty} = \prod_{k \ge 1} (1 - q^k)$ is as in the entry on the $q$-Pochhammer symbol, and $\omega(j) = j(3j - 1)/2$ is as in the entry on pentagonal numbers. Sums over $\mathbb{Z}$ or over all positive integers are sums of summable families of power series.

1. (The pentagonal number theorem) In $R[[{q}]]$,
   $$
   \begin{aligned}
   &(q; q)_{\infty} = \sum_{j \in \mathbb{Z}} (-1)^j q^{\omega(j)} \\
   &\quad = 1 + \sum_{j \ge 1} (-1)^j \bigl( q^{j(3j-1)/2} \\
   &\qquad\qquad + q^{j(3j+1)/2} \bigr).
   \end{aligned}
   $$
2. (Coefficients) For an integer $n \ge 0$, the coefficient of degree $n$ of $(q; q)_{\infty}$ is $(-1)^j$ if there is an integer $j$ with $n = \omega(j)$, and $0$ otherwise.
3. (Base $q^k$) For an integer $k \ge 1$, $(q^k; q^k)_{\infty} = \sum_{j \in \mathbb{Z}} (-1)^j q^{k\omega(j)}$.
:::

## 직관

$(1 - q)(1 - q^2)(1 - q^3) \cdots$를 펼칠 때는 괄호마다 $1$이나 $-q^k$를 고릅니다. $-q^k$를 고른 $k$들이 항이 서로 다른 분할을 이루고, 고른 개수만큼 $-1$이 곱해집니다. 그래서 $q^n$의 계수는 항이 서로 다른 $n$의 분할을 짝수 개로 나눈 것과 홀수 개로 나눈 것으로 갈라 센 차입니다.

$n$이 커지면 항이 서로 다른 분할도 많아지므로 이 차가 클 수도 있을 것 같습니다. 실제로 $(1 + q)(1 + q^2)(1 + q^3) \cdots$의 $20$차 계수는 $64$입니다. 그런데 부호를 붙이면 [[franklin-involution|프랭클린의 대합]]이 거의 모든 분할을 부호가 반대인 것끼리 짝지어 지웁니다. 남는 것은 $n$이 오각수일 때의 분할 하나뿐입니다.

## 증명

:::idea
길이까지 세는 생성함수에 $z = -1$을 넣어 무한곱을 부호 있는 합으로 쓰고, 그 계수를 프랭클린의 대합에서 읽는다.
:::

:::hint
[[partition-generating-function|분할의 개수와 생성함수]]의 (4)의 둘째 등식에 $z = -1$을 넣는다.
:::

:::proof
**2의 증명.** 항이 서로 다른 분할 전체의 집합을 $\mathscr{D}$라 하자. [[partition-generating-function|분할의 개수와 생성함수]]의 (4)에 $z = -1$을 넣으면
$$
(q; q)_{\infty} = \sum_{\lambda \in \mathscr{D}} (-1)^{\ell(\lambda)} q^{|\lambda|}
$$
이다. 크기가 $n$인 분할은 유한 개이므로, [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (2)의 (ii)에 의해 오른쪽의 $n$차 계수는 $|\lambda| = n$인 $\lambda \in \mathscr{D}$에 걸친 $(-1)^{\ell(\lambda)}$의 합이다. [[franklin-involution|프랭클린의 대합]]의 (3)에 의해 이 값은 진술의 것과 같다. 이 정수는 $R$의 $1$의 정수배로 읽는다.

**1의 증명.** [[generalized-pentagonal-numbers|오각수]]의 (4)에 의해 $n \ge 0$마다 $\omega(j) = n$인 $j$는 많아야 하나이므로, 합산 가능한 족의 (2)의 (ii)에 의해 $\bigl( (-1)^j q^{\omega(j)} \bigr)_{j \in \mathbb{Z}}$는 합산 가능하고 그 합의 $n$차 계수는 (2)의 값이다. 이것이 첫 등식이다. $\mathbb{Z}$를 $\{0\}$, $j \ge 1$인 것, $j \le -1$인 것으로 나누고 마지막 부분에서 $j$를 $-j$로 바꾸면, 합산 가능한 족의 (4), (3)의 (i), (5)의 (i)과 오각수의 (1)에 의해 둘째 등식을 얻는다. $(-1)^{-j} = (-1)^j$이다.

**3의 증명.** (1)의 첫 등식에서 $q$에 $q^k$를 넣는다. q-포흐하머 기호의 (6)과 [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (2)의 (ii)를 쓴다.
:::

## 예시와 반례

:::example[처음 몇 항]
다음과 같습니다. 부호는 $+$ 하나 뒤에 $-$ 둘, $+$ 둘이 번갈아 나옵니다.
$$
\begin{aligned}
(q; q)_{\infty} &= 1 - q - q^2 + q^5 + q^7 \\
&\quad - q^{12} - q^{15} + q^{22} + q^{26} \\
&\quad - q^{35} - q^{40} + \cdots
\end{aligned}
$$
:::

:::example[$6$차 계수]
$6$의 분할 가운데 항이 서로 다른 것은 $(6)$, $(5, 1)$, $(4, 2)$, $(3, 2, 1)$입니다. 길이가 홀수인 것은 $(6)$과 $(3, 2, 1)$, 짝수인 것은 $(5, 1)$과 $(4, 2)$이므로 계수는 $2 - 2 = 0$입니다. $6$은 오각수가 아닙니다.
:::

:::counterexample[유한한 곱의 큰 계수]
유한한 곱에서는 $1$, $-1$, $0$ 말고 다른 계수도 나옵니다. $(q; q)_4 = (1 - q)(1 - q^2)(1 - q^3)(1 - q^4)$을 펼치면
$$
1 - q - q^2 + 2q^5 - q^8 - q^9 + q^{10}
$$
입니다. $4$차까지는 무한곱과 계수가 같지만 $5$차 계수는 $2$입니다. 무한곱에서는 $1 - q^5$의 $-q^5$이 이 $2$를 $1$로 바꿉니다.
:::

## 확인 질문

:::check[$(q; q)_{\infty}$의 $57$차 계수와 $58$차 계수는 얼마인가?]
$24 \cdot 57 + 1 = 1369 = 37^2$이고 $-37 = 6 \cdot (-6) - 1$이므로 $57 = \omega(-6)$이고 계수는 $(-1)^{-6} = 1$입니다. $24 \cdot 58 + 1 = 1393$은 $37^2 = 1369$와 $38^2 = 1444$ 사이에 있어 제곱수가 아니므로 $58$차 계수는 $0$입니다.
:::

:::check[$R = \mathbb{Z}_2$이면 (1)은 어떤 모양이 되는가?]
$-1 = 1$이므로 $\prod_{k \ge 1} (1 + q^k) = \sum_{j \in \mathbb{Z}} q^{\omega(j)}$입니다. 왼쪽의 계수는 항이 서로 다른 $n$의 분할의 개수를 $2$로 나눈 나머지입니다. 따라서 그 개수가 홀수인 것은 정확히 $n$이 오각수일 때입니다.
:::
