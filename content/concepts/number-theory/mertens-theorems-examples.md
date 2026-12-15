---
title: 메르텐스의 정리들의 작은 예
title_en: Small Examples for Mertens' Theorems
aliases: [메르텐스 정리의 검산, N = 2, 3 에서의 메르텐스 정리, small cases of Mertens' theorems]
kind: proposition
field: number-theory
msc: ["11N05"]
level: undergrad
summary: N = 2, 3 에서 메르텐스의 제1 정리의 나머지와 c_N, 제2 정리의 유한 합의 등식, 곱 정리의 로그 등식, 체비쇼프의 조건부 정리의 수 q_n 을 정확한 식으로 계산해, 각 진술이 작은 경우에 실제로 성립함을 확인한다.
requires: [prime-number, real-number-arithmetic, real-order-axioms, order-properties-of-reals, finite-sum-of-reals, natural-logarithm, laws-of-logarithm, prime-counting, euler-product-inequality, mertens-first-theorem, mertens-second-theorem, mertens-product-theorem, chebyshev-conditional-prime-number-theorem]
proof: full
sources:
  - ref: villarino-mertens-proof
    loc: 1.3절 'Mertens' (p. 4), 2.3절 'The First Grossehilfsatz' 의 (2.3.3) (p. 6), 2.3절의 Theorem 6 (p. 7), 3.5절 'Proof the the Grossehilfsatz 1' 의 끝 (pp. 17–18)
    checked: original
    note: "출처의 Grossehilfsatz 1 은 Σ_{p⩽x} ln p/p = ln x + R(x), |R(x)| < 2 이고, Theorem 6 은 Σ_{p⩽x} 1/p = ln ln x + B + δ 이다. (1)의 R(2), R(3) 은 Grossehilfsatz 1 의 R(x) 를 x = 2, 3 에서 계산한 것이고, (2)의 S(3) − ln ln 3 은 Theorem 6 의 B + δ 에 해당하는 수를 메르텐스의 제2 정리의 (1)의 꼴로 x = 3 에서 쓴 것이다. 출처는 Grossehilfsatz 1 의 증명에서 1 ⩽ n ⩽ 4 를 따로 다룬다(p. 17). 예시 'N 이 커질 때의 나머지'의 R(N) 은 출처가 3.5절 끝에 Dusart 의 결과로 극한이 −1.3325822757… 이라고 적는 수(p. 18)와 같은 대상이다. 반례 '작은 N 에서 B 에 가깝다고 보기 어려운 차'가 쓰는 B ≈ 0.2615 는 출처가 메르텐스의 계산값으로 적는 B ≈ 0.2614972128(p. 4)이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. N = 2…10⁵ 에서 세 정리의 어림 재계산, 조건부 정리의 출처 주장 원문 검색."
added: 2026-12-15
---

:::statement
소수 위의 합은 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, 곱 $\prod_{p \le N}\bigl(1 - \frac1p\bigr)$은 [[euler-product-inequality|오일러 곱의 부등식]]의 것이며, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 아래의 이름은 이 진술 안에서 쓰는 이름이고, 각각 괄호 안 항목의 같은 이름과 같은 식으로 정한다. $N$, $n$은 $2$ 이상인 정수이다.

- $A(N) = \sum_{p \le N} \frac{\ln p}{p}$, $c_N = \sum_{p \le N} \frac{\ln p}{p(p-1)}$, $R(n) = A(n) - \ln n$ ([[mertens-first-theorem|메르텐스의 제1 정리]], [[mertens-second-theorem|메르텐스의 제2 정리]]).
- $S(N) = \sum_{p \le N} \frac1p$, $w_n = \frac{1}{\ln n} - \frac{1}{\ln(n+1)}$, $u_n = 1 - \frac{\ln n}{\ln(n+1)}$, $v_n = \ln \ln(n+1) - \ln \ln n$ (메르텐스의 제2 정리).
- 소수 $p$에서 $h_p = -\ln\bigl(1 - \frac1p\bigr) - \frac1p$ ([[mertens-product-theorem|메르텐스의 곱 정리]]).
- $q_n = \frac{|\operatorname{Pr}(n)| \ln n}{n}$ ([[chebyshev-conditional-prime-number-theorem|체비쇼프의 조건부 정리]]).

다음이 성립한다.

1. (제1 정리의 수) $R(2) = -\frac{\ln 2}{2}$, $R(3) = \frac{\ln 2}{2} - \frac{2 \ln 3}{3}$이고, $c_2 = \frac{\ln 2}{2}$, $c_3 = \frac{\ln 2}{2} + \frac{\ln 3}{6}$이다.
2. (제2 정리의 등식을 $N = 3$에서) 메르텐스의 제2 정리의 (1)의 오른쪽은 $N = 3$에서
   $$
   \begin{aligned}
   &1 - \ln \ln 2 + \frac{R(3)}{\ln 3} \\
   &\quad - (v_2 - u_2) + R(2)\, w_2 \\
   &\quad = \frac56 - \ln \ln 3
   \end{aligned}
   $$
   이고, 이것은 왼쪽 $S(3) - \ln \ln 3$과 같다.
3. (곱 정리의 수) $h_2 = \ln 2 - \frac12$, $h_3 = \ln 3 - \ln 2 - \frac13$이다. $\prod_{p \le 2}\bigl(1 - \frac1p\bigr) \cdot \ln 2 = \frac{\ln 2}{2}$이고 $\prod_{p \le 3}\bigl(1 - \frac1p\bigr) \cdot \ln 3 = \frac{\ln 3}{3}$이다. 또 $\ln \frac{\ln 2}{2} = -\bigl(S(2) - \ln \ln 2\bigr) - h_2$이다.
4. (체비쇼프의 조건부 정리의 수) $q_2 = \frac{\ln 2}{2}$, $q_3 = \frac{2 \ln 3}{3}$, $q_4 = \ln 2$이고 $q_2 < q_4 < q_3$이다.
:::

:::english
Sums over primes are as in the entry on the set and number of primes up to $x$, the product $\prod_{p \le N}\bigl(1 - \frac1p\bigr)$ is as in the entry on the Euler product inequality, and $\ln$ is the natural logarithm. The names below are used only within this statement, and each is defined by the same formula as the same name in the entry in parentheses. $N$ and $n$ are integers with $N, n \ge 2$.

- $A(N) = \sum_{p \le N} \frac{\ln p}{p}$, $c_N = \sum_{p \le N} \frac{\ln p}{p(p-1)}$, $R(n) = A(n) - \ln n$ (Mertens' first theorem, Mertens' second theorem).
- $S(N) = \sum_{p \le N} \frac1p$, $w_n = \frac{1}{\ln n} - \frac{1}{\ln(n+1)}$, $u_n = 1 - \frac{\ln n}{\ln(n+1)}$, $v_n = \ln \ln(n+1) - \ln \ln n$ (Mertens' second theorem).
- For a prime $p$, $h_p = -\ln\bigl(1 - \frac1p\bigr) - \frac1p$ (Mertens' product theorem).
- $q_n = \frac{|\operatorname{Pr}(n)| \ln n}{n}$ (Chebyshev's conditional theorem).

Then the following hold.

1. (Numbers of the first theorem) $R(2) = -\frac{\ln 2}{2}$, $R(3) = \frac{\ln 2}{2} - \frac{2 \ln 3}{3}$, $c_2 = \frac{\ln 2}{2}$, and $c_3 = \frac{\ln 2}{2} + \frac{\ln 3}{6}$.
2. (The identity of the second theorem at $N = 3$) At $N = 3$ the right-hand side of (1) of Mertens' second theorem is
   $$
   \begin{aligned}
   &1 - \ln \ln 2 + \frac{R(3)}{\ln 3} \\
   &\quad - (v_2 - u_2) + R(2)\, w_2 \\
   &\quad = \frac56 - \ln \ln 3,
   \end{aligned}
   $$
   which equals the left-hand side $S(3) - \ln \ln 3$.
3. (Numbers of the product theorem) $h_2 = \ln 2 - \frac12$ and $h_3 = \ln 3 - \ln 2 - \frac13$. Moreover $\prod_{p \le 2}\bigl(1 - \frac1p\bigr) \cdot \ln 2 = \frac{\ln 2}{2}$, $\prod_{p \le 3}\bigl(1 - \frac1p\bigr) \cdot \ln 3 = \frac{\ln 3}{3}$, and $\ln \frac{\ln 2}{2} = -\bigl(S(2) - \ln \ln 2\bigr) - h_2$.
4. (Numbers of Chebyshev's conditional theorem) $q_2 = \frac{\ln 2}{2}$, $q_3 = \frac{2 \ln 3}{3}$, $q_4 = \ln 2$, and $q_2 < q_4 < q_3$.
:::

## 직관

정리의 부등식은 큰 $N$을 위한 것이지만 등식은 모든 $N \ge 2$에서 정확히 성립해야 합니다. 작은 $N$에서 식을 손으로 풀어 보면 증명의 각 단계가 무엇을 하는지 보입니다. 예를 들어 (2)에서는 $\ln \ln 2$가 지워지고 $\ln 2/\ln 3$의 항들이 서로 지워져, 남는 것은 $\frac12 + \frac13$과 $-\ln \ln 3$뿐입니다.

$N \le 4$에서 쓰는 소수는 $2$와 $3$뿐입니다. [[prime-counting|x 이하인 소수의 집합과 개수]]의 (4)의 (ii)에 의해 소수 위의 합은 소수가 나올 때마다 한 항씩 늘고, $4$는 소수가 아니므로 $N = 4$의 합은 $N = 3$의 합과 같습니다.

## 증명

:::proof
$\operatorname{Pr}(2) = \{2\}$, $\operatorname{Pr}(3) = \{2, 3\}$, $\operatorname{Pr}(4) = \{2, 3\}$이다. 소수 위의 합은 [[prime-counting|x 이하인 소수의 집합과 개수]]의 (4)의 (i), (ii)로 한 항씩 계산한다. 아래 계산에서 [[laws-of-logarithm|로그의 성질]]의 (1), (2), (3)으로 $\ln 4 = 2 \ln 2$, $\ln \frac12 = -\ln 2$, $\ln \frac23 = \ln 2 - \ln 3$을 쓴다.

**(1)** $A(2) = \frac{\ln 2}{2}$이므로 $R(2) = \frac{\ln 2}{2} - \ln 2 = -\frac{\ln 2}{2}$이다. $A(3) = \frac{\ln 2}{2} + \frac{\ln 3}{3}$이므로 $R(3) = \frac{\ln 2}{2} + \frac{\ln 3}{3} - \ln 3 = \frac{\ln 2}{2} - \frac{2\ln 3}{3}$이다. $c_2 = \frac{\ln 2}{2 \cdot 1}$이고 $c_3 = c_2 + \frac{\ln 3}{3 \cdot 2}$이다.

**(2)** $\ell = \frac{\ln 2}{\ln 3}$으로 두자($0 < \ln 2 < \ln 3$, [[natural-logarithm|자연로그]]의 (3)). (1)에 의해
$$
\frac{R(3)}{\ln 3} = \frac{\ell}{2} - \frac23
$$
이고,
$$
\begin{aligned}
R(2)\, w_2 &= -\frac{\ln 2}{2}\Bigl(\frac{1}{\ln 2} - \frac{1}{\ln 3}\Bigr) \\
&= -\frac12 + \frac{\ell}{2}
\end{aligned}
$$
이며, $u_2 = 1 - \ell$, $v_2 = \ln \ln 3 - \ln \ln 2$이므로 $v_2 - u_2 = \ln \ln 3 - \ln \ln 2 - 1 + \ell$이다. 이것들을 진술 (2)의 등식의 왼쪽 식에 넣고 [[real-number-arithmetic|실수의 계산 법칙]]으로 항을 세 무리로 모은다. 상수항은 $1 - \frac23 + 1 - \frac12 = \frac56$이고, $\ell$의 계수는 $\frac12 - 1 + \frac12 = 0$이며, $\ln \ln$의 항은 $-\ln \ln 2 - \ln \ln 3 + \ln \ln 2 = -\ln \ln 3$이다. 따라서 그 식은 $\frac56 - \ln \ln 3$이다. $S(3) = \frac12 + \frac13 = \frac56$이므로 왼쪽과 같다.

**(3)** $h_2 = -\ln \frac12 - \frac12 = \ln 2 - \frac12$이고 $h_3 = -\ln \frac23 - \frac13 = \ln 3 - \ln 2 - \frac13$이다. 오일러 곱의 부등식의 재귀 정의에 의해 $\prod_{p \le 2}\bigl(1 - \frac1p\bigr) = \frac12$, $\prod_{p \le 3}\bigl(1 - \frac1p\bigr) = \frac12 \cdot \frac23 = \frac13$이므로 두 곱셈의 값이 나온다. 마지막으로 로그의 성질의 (2)에 의해 $\ln \frac{\ln 2}{2} = \ln \ln 2 - \ln 2$이고, $-\bigl(S(2) - \ln \ln 2\bigr) - h_2 = -\frac12 + \ln \ln 2 - \ln 2 + \frac12 = \ln \ln 2 - \ln 2$이다.

**(4)** $|\operatorname{Pr}(2)| = 1$, $|\operatorname{Pr}(3)| = |\operatorname{Pr}(4)| = 2$이므로 $q_2 = \frac{\ln 2}{2}$, $q_3 = \frac{2 \ln 3}{3}$, $q_4 = \frac{2 \ln 4}{4} = \ln 2$이다. $0 < \ln 2$이므로 $q_2 < q_4$이다. $q_4 < q_3$은 $3 \ln 2 < 2 \ln 3$, 곧 로그의 성질의 (3)에 의해 $\ln 8 < \ln 9$와 같고, 이것은 자연로그의 (3)(순증가)과 $8 < 9$에서 나온다.
:::

## 예시와 반례

:::example[N 이 커질 때의 나머지]
(1)의 $R(2) \approx -0.3466$, $R(3) \approx -0.3858$에서 시작해 계산하면 $R(100) \approx -1.2357$, $R(1000) \approx -1.2982$이고, $N \le 300000$에서 $R(N)$은 $-1.3318$과 $-0.3466$ 사이에 있습니다. 메르텐스의 제1 정리의 (4)가 주는 $|R(N)| < 3$은 이 범위를 넉넉히 덮습니다.
:::

:::counterexample[작은 N 에서 B 에 가깝다고 보기 어려운 차]
$S(N) - \ln \ln N$은 $N = 2$에서 $\frac12 - \ln \ln 2 \approx 0.8665$, $N = 3$에서 (2)의 $\frac56 - \ln \ln 3 \approx 0.7393$이고, 상수 $B \approx 0.2615$와 꽤 떨어져 있습니다. 메르텐스의 제2 정리의 (4)는 그 차를 $8/\ln N$보다 작다고만 말하고, $N = 3$에서 $8/\ln 3 \approx 7.28$이므로 이 차는 그 안에 들어갑니다. 정리가 말하는 가까움은 $N$이 클 때의 것입니다.
:::

## 확인 질문

:::check[(3)의 $h_2$ 는 메르텐스의 곱 정리의 (1)의 범위 $0 < h_2 < \frac12$ 안에 있는가?]
$h_2 = \ln 2 - \frac12$입니다. [[natural-logarithm|자연로그]]의 (6)에 의해 $\frac12 < \ln 2 < 1$이므로 $0 < h_2 < \frac12$입니다. 실제 값은 약 $0.1931$입니다.
:::

:::check[$N = 4$ 에서 $S(4) - \ln \ln 4$ 는 $S(3) - \ln \ln 3$ 보다 큰가 작은가?]
$4$는 소수가 아니므로 $S(4) = S(3)$이고, $\ln \ln 4 > \ln \ln 3$이므로 작습니다. 차는 $-v_3$입니다.
:::
