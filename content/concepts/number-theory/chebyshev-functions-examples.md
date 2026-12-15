---
title: 체비쇼프 함수의 예
title_en: Examples of the Chebyshev Functions
aliases: [Λ 의 값표, ψ(16), 체비쇼프 항등식의 예, 소수의 역수 합의 부분합 꼴의 예, examples of the von Mangoldt function]
kind: proposition
field: number-theory
msc: ["11N05", "11A25"]
level: undergrad
summary: 1 부터 16 까지의 폰 망골트 함수의 값을 구하고, ψ(16) = ln 720720, ϑ(16) = ln 30030, ψ(16) − ϑ(16) = ln 24 를 확인한다. x = 12.5 에서 체비쇼프 항등식으로 12! = 2¹⁰ · 3⁵ · 5² · 7 · 11 을 얻고, N = 13 에서 소수의 역수의 합 40361/30030 을 부분합 꼴로 다시 계산한다.
requires: [set, finite-set, number-of-elements-is-unique, prime-number, divisibility, factorial, real-number-arithmetic, real-order-axioms, order-properties-of-reals, finite-sum-of-reals, natural-logarithm, laws-of-logarithm, floor-function, prime-power-divisors, prime-counting, chebyshev-theta, chebyshev-bounds-examples, von-mangoldt-function, chebyshev-psi, chebyshev-identity, summation-by-parts-over-primes]
proof: full
sources:
  - ref: mathlib4-prime-estimates
    loc: Mathlib/NumberTheory/Chebyshev.lean 의 psi_eq_log_lcmUpto (Chebyshev.lean:310–313), lcmUpto_eq_prod_pow_log (256)
    checked: original
    note: "출처는 자연수 n 에서 ψ n 이 1 부터 n 까지의 최소공배수의 로그라는 것을 증명한다(310). 이 항목의 (2)의 720720 은 1 부터 16 까지의 최소공배수이고, ψ(16) = ln 720720 은 그 정리의 n = 16 인 경우이다. 출처의 lcmUpto_eq_prod_pow_log 는 그 최소공배수를 n 이하인 소수 p 마다 p^{p.log n} 을 곱한 것으로 쓰며(256), 이 항목의 (2)의 2⁴ · 3² · 5 · 7 · 11 · 13 이 n = 16 에서의 그 곱이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. ψ(16) = ln 720720, Σ_{p≤13} 1/p 재계산, Villarino 의 Λ·Mangoldt 검색 재확인."
added: 2026-12-15
---

:::statement
$\Lambda$와 $c_p(x)$는 [[von-mangoldt-function|폰 망골트 함수]]의 것이고, $\psi$는 [[chebyshev-psi|체비쇼프 함수 ψ]]의 것이며, $\vartheta$는 [[chebyshev-theta|체비쇼프 함수 ϑ]]의 것이다. $\operatorname{Pr}(x)$와 $|\operatorname{Pr}(x)|$은 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이며, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

다음이 성립한다.

1. ($16$까지의 $\Lambda$)
   - (i) $\Lambda(n) = \ln 2$인 것은 $n = 2, 4, 8, 16$, $\Lambda(n) = \ln 3$인 것은 $n = 3, 9$이고, $\Lambda(5) = \ln 5$, $\Lambda(7) = \ln 7$, $\Lambda(11) = \ln 11$, $\Lambda(13) = \ln 13$이다.
   - (ii) $n = 1, 6, 10, 12, 14, 15$에서 $\Lambda(n) = 0$이다.
2. ($x = 16$) $c_2(16) = 4$, $c_3(16) = 2$이고 $p = 5, 7, 11, 13$에서 $c_p(16) = 1$이다.
   $$
   \begin{aligned}
   \psi(16) &= \ln 720720, \\
   \vartheta(16) &= \ln 30030, \\
   \psi(16) - \vartheta(16) &= \ln 24
   \end{aligned}
   $$
   이고, $720720 = 2^4 \cdot 3^2 \cdot 5 \cdot 7 \cdot 11 \cdot 13$, $30030 = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13$이다. [[chebyshev-psi|체비쇼프 함수 ψ]]의 (4)의 가운데 어림은 $x = 16$에서 $|\operatorname{Pr}(4)| \ln 16 = \ln 256$이다.
3. ($x = 12.5$에서 체비쇼프 항등식)
   $$
   \begin{aligned}
   \ln 12! &= 6 \ln 2 + 4 \ln 3 + 3 \ln 2 \\
   &\quad + 2 \ln 5 + \ln 7 + \ln 2 \\
   &\quad + \ln 3 + \ln 11
   \end{aligned}
   $$
   이고, 따라서 $12! = 2^{10} \cdot 3^5 \cdot 5^2 \cdot 7 \cdot 11 = 479001600$이다.
4. ($N = 13$에서 소수의 역수의 합)
   $$
   \sum_{p \le 13} \frac{1}{p} = \frac{40361}{30030}
   $$
   이고, [[summation-by-parts-over-primes|소수 위에서 부분합으로 바꾸어 더하기]]의 (3)의 두 항은
   $$
   \begin{aligned}
   \frac{|\operatorname{Pr}(13)|}{13} &= \frac{6}{13}, \\
   \sum_{n=2}^{12} \frac{|\operatorname{Pr}(n)|}{n(n+1)} &= \frac{26501}{30030}
   \end{aligned}
   $$
   이다.
:::

:::english
$\Lambda$ and $c_p(x)$ are as in the entry on the von Mangoldt function, $\psi$ and $\vartheta$ are the Chebyshev functions, $\operatorname{Pr}(x)$ and $|\operatorname{Pr}(x)|$ are as in the entry on the set and number of primes up to $x$, $\ln$ is the natural logarithm and $\lfloor x \rfloor$ the floor.

The following hold.

1. ($\Lambda$ up to $16$)
   - (i) $\Lambda(n) = \ln 2$ exactly for $n = 2, 4, 8, 16$, $\Lambda(n) = \ln 3$ for $n = 3, 9$, and $\Lambda(5) = \ln 5$, $\Lambda(7) = \ln 7$, $\Lambda(11) = \ln 11$, $\Lambda(13) = \ln 13$.
   - (ii) $\Lambda(n) = 0$ for $n = 1, 6, 10, 12, 14, 15$.
2. ($x = 16$) $c_2(16) = 4$, $c_3(16) = 2$, and $c_p(16) = 1$ for $p = 5, 7, 11, 13$.
   $$
   \begin{aligned}
   \psi(16) &= \ln 720720, \\
   \vartheta(16) &= \ln 30030, \\
   \psi(16) - \vartheta(16) &= \ln 24,
   \end{aligned}
   $$
   where $720720 = 2^4 \cdot 3^2 \cdot 5 \cdot 7 \cdot 11 \cdot 13$ and $30030 = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13$. The middle bound in (4) of the entry on the Chebyshev function $\psi$ is $|\operatorname{Pr}(4)| \ln 16 = \ln 256$ at $x = 16$.
3. (Chebyshev's identity at $x = 12.5$)
   $$
   \begin{aligned}
   \ln 12! &= 6 \ln 2 + 4 \ln 3 + 3 \ln 2 \\
   &\quad + 2 \ln 5 + \ln 7 + \ln 2 \\
   &\quad + \ln 3 + \ln 11,
   \end{aligned}
   $$
   and hence $12! = 2^{10} \cdot 3^5 \cdot 5^2 \cdot 7 \cdot 11 = 479001600$.
4. (Sum of reciprocals of primes at $N = 13$)
   $$
   \sum_{p \le 13} \frac{1}{p} = \frac{40361}{30030},
   $$
   and the two terms in (3) of the entry on summation by parts over primes are
   $$
   \begin{aligned}
   \frac{|\operatorname{Pr}(13)|}{13} &= \frac{6}{13}, \\
   \sum_{n=2}^{12} \frac{|\operatorname{Pr}(n)|}{n(n+1)} &= \frac{26501}{30030}.
   \end{aligned}
   $$
:::

## 직관

작은 수에서 $\Lambda$를 구하는 일은 각 수가 소수의 거듭제곱인지 보는 일입니다. $16$까지의 수 가운데 소수가 아닌 소수의 거듭제곱은 $4, 8, 16, 9$뿐이고, 이 넷이 $\psi$와 $\vartheta$를 갈라 놓습니다. 그래서 $\psi(16) - \vartheta(16)$은 $\ln 4$, $\ln 8$, $\ln 16$이 아니라 $\Lambda(4) + \Lambda(8) + \Lambda(16) + \Lambda(9) = 3 \ln 2 + \ln 3 = \ln 24$입니다.

$\psi(16)$을 로그 밖으로 꺼낸 $720720$은 $16$ 이하인 소수 $p$마다 $16$ 이하인 가장 큰 $p$의 거듭제곱 $p^{c_p(16)}$을 곱한 수입니다. (3)은 체비쇼프 항등식이 $\Lambda$의 값표와 바닥만으로 계승의 소인수분해를 주는 것을 보입니다. $2$의 지수 $10$은 $\Lambda(2)$, $\Lambda(4)$, $\Lambda(8)$의 항에서 $6 + 3 + 1$로 모입니다.

## 증명

:::proof
**(1)** [[chebyshev-bounds-examples|체비쇼프 어림의 예]]의 (1)에 의해 $20$ 이하인 소수는 $2, 3, 5, 7, 11, 13, 17, 19$이므로 $16$ 이하인 소수는 $2, 3, 5, 7, 11, 13$이다. 소수 $p$에서 $\Lambda(p) = \ln p$이다. $4 = 2^2$, $8 = 2^3$, $16 = 2^4$, $9 = 3^2$이므로 [[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (i)에 의해 그 값은 각각 $\ln 2$, $\ln 2$, $\ln 2$, $\ln 3$이다. $\Lambda(1) = 0$이고, $6 = 2 \cdot 3$, $10 = 2 \cdot 5$, $12 = 2^2 \cdot 3$, $14 = 2 \cdot 7$, $15 = 3 \cdot 5$는 서로 다른 두 소수로 나누어떨어지므로 폰 망골트 함수의 (1)의 (iii)에 의해 $\Lambda$의 값이 $0$이다. $1$부터 $16$까지의 수가 모두 나왔다.

**(2)** $2^4 = 16 \le 16 < 32 = 2^5$, $3^2 = 9 \le 16 < 27 = 3^3$이고, $p = 5, 7, 11, 13$에서 $p \le 16 < 25 \le p^2$이므로 폰 망골트 함수의 (4)의 (i)에 의해 진술의 $c_p(16)$을 얻는다. [[chebyshev-psi|체비쇼프 함수 ψ]]의 (3)의 첫 식과 [[laws-of-logarithm|로그의 성질]]의 (1), (3)에 의해
$$
\begin{aligned}
\psi(16) &= 4 \ln 2 + 2 \ln 3 + \ln 5 + \ln 7 \\
&\quad + \ln 11 + \ln 13 \\
&= \ln(2^4 \cdot 3^2 \cdot 5 \cdot 7 \cdot 11 \cdot 13)
\end{aligned}
$$
이고, $2^4 \cdot 3^2 = 144$, $144 \cdot 5 \cdot 7 = 5040$, $5040 \cdot 11 \cdot 13 = 5040 \cdot 143 = 720720$이다. $\vartheta(16)$은 [[chebyshev-theta|체비쇼프 함수 ϑ]]의 정의와 로그의 성질의 (1)에 의해 $\ln(2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13) = \ln 30030$이다($210 \cdot 143 = 30030$). 차는 체비쇼프 함수 ψ의 (3)의 둘째 식에 의해 $\sqrt{16} = 4$ 이하인 소수 $2, 3$에서 $(4 - 1) \ln 2 + (2 - 1) \ln 3 = \ln(2^3 \cdot 3) = \ln 24$이다. $\operatorname{Pr}(4) = \{2, 3\}$이므로 가운데 어림은 $2 \ln 16 = \ln 256$이다.

**(3)** $x = 12.5$이면 $\lfloor x \rfloor = 12$이다. (1)에 의해 $12$ 이하에서 $\Lambda$가 $0$이 아닌 $n$은 $2, 3, 4, 5, 7, 8, 9, 11$이고
$$
\begin{aligned}
&\lfloor 12.5/2 \rfloor = 6, \ \lfloor 12.5/3 \rfloor = 4, \\
&\lfloor 12.5/4 \rfloor = 3, \ \lfloor 12.5/5 \rfloor = 2, \\
&\lfloor 12.5/n \rfloor = 1 \ (n = 7, 8, 9, 11)
\end{aligned}
$$
이다(예를 들어 $6 \le 6.25 < 7$, $4 \le 4.1\overline{6} < 5$). [[chebyshev-identity|체비쇼프 항등식]]의 (2)의 첫 식의 항 가운데 $\Lambda(n) = 0$인 것은 $0$이므로 진술의 식을 얻는다. 로그의 성질의 (1), (3)에 의해 오른쪽은 $\ln(2^{10} \cdot 3^5 \cdot 5^2 \cdot 7 \cdot 11)$이고, [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln$은 단사이므로 $12! = 2^{10} \cdot 3^5 \cdot 5^2 \cdot 7 \cdot 11$이다. $1024 \cdot 243 = 248832$, $248832 \cdot 25 = 6220800$, $6220800 \cdot 77 = 479001600$이다.

**(4)** (1)에서 본 것처럼 $13$ 이하인 소수는 $2, 3, 5, 7, 11, 13$이고, 공통분모 $30030$으로
$$
\begin{aligned}
&\frac{1}{2} + \frac{1}{3} + \frac{1}{5} \\
&\quad + \frac{1}{7} + \frac{1}{11} + \frac{1}{13} \\
&= \frac{40361}{30030}
\end{aligned}
$$
이다. 분자는 $15015 + 10010 + 6006 + 4290 + 2730 + 2310 = 40361$이다. $|\operatorname{Pr}(n)|$은 $n = 2$에서 $1$, $n = 3, 4$에서 $2$, $n = 5, 6$에서 $3$, $n = 7, \dots, 10$에서 $4$, $n = 11, 12$에서 $5$이고, $|\operatorname{Pr}(13)| = 6$이다. 값이 $k$로 같은 $n = a, \dots, b$에서는 $1/(n(n+1)) = 1/n - 1/(n+1)$의 합이 $1/a - 1/(b+1)$이므로
$$
\begin{aligned}
\sum_{n=2}^{12} \frac{|\operatorname{Pr}(n)|}{n(n+1)} &= \frac{1}{6} + \frac{4}{15} + \frac{6}{35} \\
&\quad + \frac{16}{77} + \frac{10}{143} \\
&= \frac{26501}{30030}
\end{aligned}
$$
이다. 여기서 $1 \cdot (1/2 - 1/3) = 1/6$, $2(1/3 - 1/5) = 4/15$, $3(1/5 - 1/7) = 6/35$, $4(1/7 - 1/11) = 16/77$, $5(1/11 - 1/13) = 10/143$이고, 분모 $30030$으로 분자는 $5005 + 8008 + 5148 + 6240 + 2100 = 26501$이다. $6/13 = 13860/30030$이고 $13860 + 26501 = 40361$이므로 소수 위에서 부분합으로 바꾸어 더하기의 (3)과 맞는다.
:::

## 확인 질문

:::check[$\psi(17) - \psi(16)$과 $\psi(16) - \psi(15)$는?]
체비쇼프 함수 ψ의 (2)에 의해 각각 $\Lambda(17) = \ln 17$과 $\Lambda(16) = \ln 2$입니다. $17$은 소수이고 $16 = 2^4$입니다.
:::

:::check[$x = 12.5$에서 체비쇼프 항등식의 (3), 곧 $\sum_{n=1}^{12} \psi(12.5/n)$의 $n = 1, 2$ 두 항은?]
$\psi(12.5) = \psi(12)$이고 (1)에 의해 $\ln(2^3 \cdot 3^2 \cdot 5 \cdot 7 \cdot 11) = \ln 27720$입니다. $\psi(6.25) = \psi(6) = \ln(2^2 \cdot 3 \cdot 5) = \ln 60$입니다.
:::
