---
title: e 의 연분수 전개(오일러)
title_en: "The Continued Fraction Expansion of e (Euler)"
aliases: [e 의 연분수, 오일러의 연분수, continued fraction of e, simple continued fraction expansion of e]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: "e 의 연분수 전개는 2, 1, 2, 1, 1, 4, 1, 1, 6, … 이다. 첫 항 2 뒤에 1, 2n, 1 의 세 항이 n = 1, 2, 3, … 에서 차례로 이어진다. 수렴분수의 분자와 분모로 만든 수 qe − p 가 세 적분과 같다는 것을 점화식으로 보이고, 적분이 0 으로 간다는 것에서 얻는다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, division-theorem, mathematical-induction, archimedean-property, limit-of-sequence, limit-is-unique, factorial-from-zero, real-power, continued-fraction-convergents, infinite-continued-fraction, continued-fraction-algorithm, uniqueness-of-continued-fraction-expansion, integrals-for-continued-fraction-of-e]
proof: full
sources:
  - ref: cohn-continued-fraction-of-e
    loc: "1절 INTRODUCTION, 오일러와 에르미트에 관한 문장, 식 (1)과 수렴분수의 점화식 (PDF p.1), 2절 PROOF OF THE EXPANSION, p_i, q_i 의 표와 Proposition 1 (PDF p.2), Theorem 1 (PDF p.3)"
    checked: original
    note: "진술과 증명의 길은 출처의 것이다. 번호가 다르다. 출처는 첫 항 2 를 1, 0, 1 로 바꾼 열 [1, 0, 1, 1, 2, 1, 1, 4, …] 를 쓰고 a_{3i+1} = 2i, a_{3i} = a_{3i+2} = 1 로 적는다. 이 열은 1번째 항이 0 이어서 이 사이트의 무한 단순 연분수가 아니다. 이 항목은 2 에서 시작하는 열을 쓴다. 출처의 p_i, q_i 는 i ≥ 1 에서 이 항목의 p_{i−2}, q_{i−2} 와 같고(출처의 q_1 = 0 이 이 항목의 q_{−1} = 0 이다), 출처의 p_0 = q_0 = 1 에 맞는 번호는 없다. 그래서 출처의 Proposition 1 은 n ≥ 0 에서 A_n = q_{3n}e − p_{3n} 이고, 이 항목의 (1)은 A_n 의 식을 n ≥ 1 에서만 적고 번호를 3n − 2 로 쓴다. (3)의 위 끝은 출처에 식으로 적혀 있지 않다. 출처의 문장은 A_n, B_n, C_n 이 0 으로 간다는 것이다. 역사와 맥락 절에서 리카티 방정식과 에르미트를 말하는 문장의 근거도 1절이다."
  - ref: stein-elementary-number-theory
    loc: "5.4절 The Continued Fraction of e (pp.107–110), Table 5.1 (p.109); 5.3절, 5.3.1 소절, Example 5.3.4 (p.103); 5.5절 Quadratic Irrationals, Example 5.5.2 (p.111)"
    checked: original
    note: "출처의 5.4절은 증명이 Cohn 의 글에 크게 기댄다고 밝히고, 세 적분 가운데 하나만 써서 p_{3n−2}/q_{3n−2} 에 해당하는 열만 다룬다. Table 5.1 의 분수 3/1, 19/7, 193/71, 2721/1001 은 이 항목의 c_1, c_4, c_7, c_10 이다. 첫머리는 오일러가 1737년에 이 규칙을 증명했다고 적고, 연분수가 끝나지 않는다는 것에서 e 가 무리수라는 증명을 얻었다고 적는다. Example 5.3.4 는 e 의 소수 값에 연분수 절차를 써서 처음 항들을 구하고 87/32 = 2.71875 를 든다. 예시 '처음 아홉 개의 수렴분수' 의 표에 3/1, 19/7, 193/71 과 87/32 가 나온다. Example 5.5.2 에서 √389 의 연분수를 50비트로 계산한 결과의 마지막 항은 100비트로 계산한 것의 그 자리 항과 다르며, 반례 '소수로 자른 값의 연분수' 와 같은 현상이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 例题 절의 문제 'June Challenge 2017 - Euler Sum', continued-fraction.md:1783–1786, 1912"
    checked: original
    note: "출처는 ⌊ex⌋ 의 합을 구하는 문제의 도움말로 e 의 연분수 전개를 [2, 1, 2, 1, 1, 4, 1, 1, 6, 1, …, 1, 2n, 1, …] 로 적고, 증명은 각주에서 다른 웹 문서로 미룬다. (2)의 전개와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
무한 단순 연분수와 그 항, 값, 수렴분수 $c_k = p_k/q_k$는 [[infinite-continued-fraction|무한 단순 연분수]]의 것이고, $p_k$, $q_k$($k \ge -1$)는 [[continued-fraction-convergents|수렴분수와 점화식]]의 것이다. 특히 $p_{-1} = 1$, $q_{-1} = 0$이다. 실수의 연분수 전개는 [[continued-fraction-algorithm|실수의 연분수 전개]]의 것, 수 $e$는 [[real-power|양수의 실수 거듭제곱]]의 것, $A_n$, $B_n$, $C_n$은 [[integrals-for-continued-fraction-of-e|e 의 연분수에 쓰는 세 적분]]의 것이다.

$a_0 = 2$로 두고, 자연수 $n$마다
$$
a_{3n-2} = 1, \quad a_{3n-1} = 2n, \quad a_{3n} = 1
$$
로 정한다. $1$ 이상인 정수는 $3n - 2$, $3n - 1$, $3n$($n$은 자연수) 가운데 꼭 하나의 꼴로, 꼭 한 가지로 쓰이므로 이것은 무한 단순 연분수
$$
2, 1, 2, 1, 1, 4, 1, 1, 6, 1, 1, 8, 1, \dots
$$
를 정한다. $p_k$, $q_k$, $c_k$는 이 연분수의 것이다.

1. (적분으로 쓴 수렴분수)
   - (i) $n \ge 1$이면 $A_n = q_{3n-2}\,e - p_{3n-2}$이다.
   - (ii) $n \ge 0$이면 $B_n = p_{3n-1} - q_{3n-1}\,e$이다.
   - (iii) $n \ge 0$이면 $C_n = p_{3n} - q_{3n}\,e$이다.
2. (오일러의 전개)
   $$
   \begin{aligned}
   &e = [2; 1, 2, 1, 1, 4, 1, 1, 6, \dots] \\
   &\quad = [a_0; a_1, a_2, a_3, \dots]
   \end{aligned}
   $$
   이다. 곧 $e$의 연분수 전개는 $a_0, a_1, a_2, \dots$이다.
3. (오차의 크기) $n \ge 1$이고 $k$가 $3n - 2$, $3n - 1$, $3n$ 가운데 하나이면
   $$
   |q_k e - p_k| \le \frac{e}{n!}
   $$
   이다.
:::

:::english
Infinite simple continued fractions, their values and convergents $c_k = p_k/q_k$ (with $p_{-1} = 1$, $q_{-1} = 0$), and the continued fraction expansion of a real number are as in the corresponding entries, and $A_n$, $B_n$, $C_n$ are the three integrals of the preceding entry.

Put $a_0 = 2$ and, for each natural number $n$,
$$
a_{3n-2} = 1, \quad a_{3n-1} = 2n, \quad a_{3n} = 1 .
$$
Every integer $\ge 1$ has exactly one of the forms $3n - 2$, $3n - 1$, $3n$ with $n$ a natural number, and in exactly one way, so this defines the infinite simple continued fraction $2, 1, 2, 1, 1, 4, 1, 1, 6, 1, 1, 8, 1, \dots$. Let $p_k$, $q_k$, $c_k$ belong to it.

1. (Convergents as integrals) (i) $A_n = q_{3n-2}\,e - p_{3n-2}$ for $n \ge 1$. (ii) $B_n = p_{3n-1} - q_{3n-1}\,e$ for $n \ge 0$. (iii) $C_n = p_{3n} - q_{3n}\,e$ for $n \ge 0$.
2. (Euler's expansion) $e = [2; 1, 2, 1, 1, 4, 1, 1, 6, \dots] = [a_0; a_1, a_2, a_3, \dots]$. That is, the continued fraction expansion of $e$ is $a_0, a_1, a_2, \dots$.
3. (Size of the errors) If $n \ge 1$ and $k$ is one of $3n - 2$, $3n - 1$, $3n$, then
   $$
   |q_k e - p_k| \le \frac{e}{n!} .
   $$
:::

## 직관

연분수의 분자와 분모는 같은 점화식 $r_k = a_k r_{k-1} + r_{k-2}$를 만족합니다. 그러면 $q_k e - p_k$도 같은 점화식을 만족합니다. 두 수의 일차 결합이기 때문입니다. 앞 항목의 세 적분을 부호를 맞춰 한 줄로 늘어놓으면 곱하는 수가 $1$, $2n$, $1$로 되풀이되는 점화식이 됩니다. 처음 두 값이 같으니 두 열은 끝까지 같습니다.

이제 적분이 작다는 것만 쓰면 됩니다. $q_k e - p_k$가 $0$으로 가면 $p_k/q_k$는 $e$로 갑니다. 연분수의 항을 $e$에서 하나씩 계산해 낸 것이 아니라, 규칙을 먼저 적어 놓고 그 값이 $e$임을 확인한 것입니다. $e$가 무리수라는 것은 이 과정에서 쓰지 않습니다. 오히려 끝나지 않는 연분수의 값은 유리수일 수 없으므로 무리성이 덤으로 나옵니다.

## 증명

:::idea
(1)은 $n$에 대한 귀납이다. $B_0 = 1$과 $C_0 = 2 - e$에서 시작해, 세 적분의 점화식이 $a_{3n-2} = 1$, $a_{3n-1} = 2n$, $a_{3n} = 1$일 때의 수렴분수의 점화식과 같다는 것을 쓴다. (3)은 적분의 크기이고, (2)는 (3)을 $q_k$로 나누어 얻는다.
:::

:::hint[귀납의 시작]
$n = 0$에서 $B_0 = p_{-1} - q_{-1} e$와 $C_0 = p_0 - q_0 e$를 확인한다. $A_0 = e - 1$에 맞는 번호는 $-2$인데, 그런 번호의 $p_k$, $q_k$는 두지 않았다.
:::

:::hint[부호]
$A_n$은 $qe - p$이고 $B_n$, $C_n$은 $p - qe$이다. $p_{3n-2} - q_{3n-2}\,e = -A_n$으로 써 놓고 점화식에 넣는다.
:::

:::proof
"수렴분수"는 [[continued-fraction-convergents|수렴분수와 점화식]]을, "무한"은 [[infinite-continued-fraction|무한 단순 연분수]]를, "세 적분"은 [[integrals-for-continued-fraction-of-e|e 의 연분수에 쓰는 세 적분]]을 가리킨다.

**열이 정해진다는 것.** $k \ge 1$인 정수 $k$에 대하여 [[division-theorem|나눗셈 정리]]를 $k - 1$과 $3$에 쓰면 $k - 1 = 3m + t$이고 $0 \le t \le 2$인 정수 $m$, $t$가 하나씩 있다. $k - 1 \ge 0$이므로 $m \ge 0$이고, $n = m + 1$로 두면 $t = 0, 1, 2$에 따라 $k$는 $3n - 2$, $3n - 1$, $3n$이다. $a_0$은 정수이고 $k \ge 1$에서 $a_k$는 자연수이므로 무한 단순 연분수이다.

**(1)의 증명.** $d_k = p_k - q_k e$로 둔다($k \ge -1$). 수렴분수 (6)에 의해 $k \ge 1$이면 $p_k = a_k p_{k-1} + p_{k-2}$이고 $q_k = a_k q_{k-1} + q_{k-2}$이므로
$$
d_k = a_k d_{k-1} + d_{k-2} \qquad (*)
$$
이다. $0$ 이상인 정수 $n$에 대하여 "$B_n = d_{3n-1}$이고 $C_n = d_{3n}$"임을 [[mathematical-induction|수학적 귀납법]]으로 보이고, 그 과정에서 $n \ge 1$일 때 $A_n = -d_{3n-2}$를 얻는다.

$n = 0$이면 $d_{-1} = 1 - 0 \cdot e = 1$, $d_0 = 2 - e$이고, 세 적분 (1)에 의해 이것은 $B_0$, $C_0$이다.

$n \ge 1$이고 $n - 1$에서 성립한다고 하자. 곧 $B_{n-1} = d_{3n-4}$, $C_{n-1} = d_{3n-3}$이다. $(*)$를 $k = 3n - 2$, $3n - 1$, $3n$에 차례로 쓰고 세 적분 (2)의 (i), (ii), (iii)을 쓰면
$$
\begin{aligned}
d_{3n-2} &= d_{3n-3} + d_{3n-4} \\
&= C_{n-1} + B_{n-1} = -A_n, \\
d_{3n-1} &= 2n\, d_{3n-2} + d_{3n-3} \\
&= -2n A_n + C_{n-1} = B_n, \\
d_{3n} &= d_{3n-1} + d_{3n-2} \\
&= B_n - A_n = C_n
\end{aligned}
$$
이다. 따라서 $n$에서도 성립하고 $A_n = -d_{3n-2}$이다.

**(3)의 증명.** (1)에 의해 $|q_k e - p_k|$는 $k = 3n - 2$, $3n - 1$, $3n$에 따라 $|A_n|$, $|B_n|$, $|C_n|$이다. 세 적분 (3)에 의해 모두 $e/n!$ 이하이다.

**(2)의 증명.** $\varepsilon$을 양의 실수라 하자. [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $1/N < \varepsilon/3$인 자연수 $N$이 있다. $k \ge 3N - 2$인 정수 $k$를 $3n - 2$, $3n - 1$, $3n$ 가운데 하나로 쓰면 $3n \ge k \ge 3N - 2$이고 $n$, $N$은 정수이므로 $n \ge N$이다. 수렴분수 (5), (6)에 의해 $q_k \ge 1$이고, $n! \ge n$이며([[factorial-from-zero|0부터의 계승]]의 (1), (3)) $e < 3$이므로([[real-power|양수의 실수 거듭제곱]]의 (8)) (3)에 의해
$$
\begin{aligned}
|e - c_k| &= \frac{|q_k e - p_k|}{q_k} \le \frac{e}{n!} \\
&< \frac{3}{n} \le \frac{3}{N} < \varepsilon
\end{aligned}
$$
이다. 따라서 수열 $(c_k)_{k \ge 1}$은 $e$로 수렴한다([[limit-of-sequence|수열의 극한]]). 무한 (1)에 의해 이 수열의 극한은 $[a_0; a_1, a_2, \dots]$이므로 [[limit-is-unique|극한의 유일성]]에 의해 $e = [a_0; a_1, a_2, \dots]$이다. [[uniqueness-of-continued-fraction-expansion|무한 단순 연분수 표현의 유일성]]의 (1)에 의해 $e$의 연분수 전개는 $a_0, a_1, a_2, \dots$이다. 이 증명에서 $e$가 무리수라는 것은 쓰지 않았다.
:::

## 예시와 반례

:::example[처음 아홉 개의 수렴분수]
점화식으로 $p_k$, $q_k$를 구하면 다음과 같습니다. $e - c_k$는 유효숫자 둘로 반올림한 값입니다.

| $k$ | $a_k$ | $c_k$ | $e - c_k$ |
|---|---|---|---|
| $0$ | $2$ | $2/1$ | $0.72$ |
| $1$ | $1$ | $3/1$ | $-0.28$ |
| $2$ | $2$ | $8/3$ | $0.052$ |
| $3$ | $1$ | $11/4$ | $-0.032$ |
| $4$ | $1$ | $19/7$ | $0.0040$ |
| $5$ | $4$ | $87/32$ | $-0.00047$ |
| $6$ | $1$ | $106/39$ | $0.00033$ |
| $7$ | $1$ | $193/71$ | $-0.000028$ |
| $8$ | $6$ | $1264/465$ | $0.0000023$ |

(1)에 의해 $k = 0$은 $C_0$, 그 뒤는 차례로 $A_1$, $B_1$, $C_1$, $A_2$, $B_2$, $C_2$, $A_3$, $B_3$에 맞습니다. $k = 5$에서는 $p_5 = 4 \cdot 19 + 11 = 87$, $q_5 = 4 \cdot 7 + 4 = 32$입니다. 오차는 큰 항 $a_k$의 바로 앞, 곧 $k = 1, 4, 7$에서 분모에 견주어 특히 작습니다.
:::

:::counterexample[소수로 자른 값의 연분수]
$e$ 대신 소수 아홉째 자리까지의 값 $2.718281828$을 연분수로 전개하면
$$
\begin{gathered}
2, 1, 2, 1, 1, 4, 1, 1, 6, 1, 1, 8, \\
1, 1, 3, 1, 1, 1, 2, 10, 1, 6, 2, 2
\end{gathered}
$$
에서 끝납니다. $a_{13} = 1$까지는 $e$의 전개와 같지만 $a_{14}$는 $10$이 아니라 $3$입니다. 처음 몇 항에서 규칙이 보인다는 것은 그 규칙이 계속된다는 증명이 되지 않습니다. 계산으로 얻은 항은 처음 몇 개만 믿을 수 있고, 모든 항에 대한 주장은 (2)의 증명이 있어야 합니다.
:::

## 역사와 맥락

Stein의 교재는 오일러가 1737년에 이 규칙을 증명했고, 연분수가 끝나지 않는다는 것에서 $e$가 무리수임을 보였다고 적습니다. Cohn의 글에 따르면 오일러는 리카티 방정식을 분석해 이 전개를 얻었고, 여기에 실은 증명은 에르미트가 $e$의 초월성을 증명하다가 얻은 증명을 짧게 다듬은 것입니다.

## 확인 질문

:::check[$a_{100}$과 $a_{101}$은 얼마인가?]
$100 = 3 \cdot 34 - 2$이므로 $a_{100} = 1$이고, $101 = 3 \cdot 34 - 1$이므로 $a_{101} = 2 \cdot 34 = 68$입니다.
:::

:::check[수렴분수가 e 의 양쪽에 번갈아 놓이는 것을 적분에서 읽을 수 있는가?]
읽을 수 있습니다. $0 < x < 1$에서 $x^n(x - 1)^n$의 부호는 $(-1)^n$이고, $x$를 더 곱해도 그대로이며, $x - 1$을 더 곱하면 바뀝니다. 그래서 $n$이 짝수이면 $A_n, B_n \ge 0$이고 $C_n \le 0$이며, $n$이 홀수이면 부등호가 모두 뒤집힙니다. (1)에 넣으면 $q_k e - p_k$의 부호는 $k = 3n - 2$, $3n - 1$, $3n$에서 차례로 $(-1)^n$, $(-1)^{n+1}$, $(-1)^n$이 되고, 모두 $(-1)^k$과 같습니다. [[infinite-continued-fraction|무한 단순 연분수]]의 (2)가 말하는 위치와 맞습니다.
:::
