---
title: 체비쇼프 항등식
title_en: Chebyshev's Identity
aliases: [계승의 로그와 폰 망골트 함수, ln N! 의 체비쇼프 꼴, Chebyshev's identity for log factorial, ln N! = Σ Λ(n)⌊x/n⌋]
kind: theorem
field: number-theory
msc: ["11N05", "11A25"]
level: undergrad
summary: x ≥ 1 이고 N = ⌊x⌋ 이면 ln N! 은 N 이하인 자연수 n 에 걸친 Λ(n)⌊x/n⌋ 의 합과 같고, 또 x/n 에서의 체비쇼프 함수 ψ 의 값의 합과도 같다. 바닥을 없애 어림하면 ln N! 은 x 와 Λ(n)/n 의 합의 곱에서 ψ(x) 이내에 있다.
requires: [set, function, injective-surjective-bijective, cartesian-product, finite-set, number-of-elements-is-unique, prime-number, factorial, real-number-arithmetic, real-order-axioms, order-properties-of-reals, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-over-a-finite-set, natural-logarithm, floor-function, multiples-up-to-n, prime-power-divisors, sum-of-two-squares-theorem, legendre-formula-for-factorials, bounds-for-log-factorial, prime-counting, arithmetic-function, divisor-pairs, dirichlet-convolution, von-mangoldt-function, chebyshev-psi]
proof: full
sources:
  - ref: villarino-mertens-proof
    loc: 3.5절 'Proof the the Grossehilfsatz 1', Theorem 11 의 증명 첫머리 (3.5.3), (3.5.4) 와 르장드르 정리의 쓰임, p. 14
    checked: original
    note: "출처는 θ(x) < 2x 의 증명을 ln(1 · 2 · 3 ⋯ [x]) 이 u = 1, 2, 3, … 마다 θ(x/u) + θ(√(x/u)) + θ(∛(x/u)) + ⋯ 를 더한 것이라는 등식 (3.5.3)에서 시작한다. 그 등식의 까닭으로 χ(x) := θ(x) + θ(√x) + θ(∛x) + ⋯ 를 두고((3.5.4)), 소수 p 가 n! 을 ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + ⋯ 번 나눈다는 르장드르의 정리로 ln([x]!) = Σ_{p⩽x} (⌊x/p⌋ + ⌊x/p²⌋ + ⋯) ln p 를 적은 뒤, 이것을 격자점 위의 ln p 의 합으로 보아 u 마다 묶으면 χ(x/u) 가 된다고 말한다. 출처의 χ 가 이 항목의 ψ 와 같은 수이므로 (3.5.3)이 이 항목의 (3)이고, 르장드르 정리로 쓴 식이 (2)의 둘째 등식이다. 출처는 Λ 를 쓰지 않으므로 (2)의 첫 등식은 출처에 그 꼴로 적혀 있지 않다."
  - ref: oi-wiki-arithmetic-functions
    loc: 莫比乌斯反演 (mobius.md), 莫比乌斯反演 절의 例题 'Luogu P5221 Product' 의 解答二 mobius.md:787–808; 阶乘取模 (factorial.md), 幂次的计算 절의 Legendre 公式 소절 factorial.md:297–323
    checked: original
    note: "출처의 解答二는 Σ_{i=1}^n Σ_{j=1}^n log gcd(i, j) 를 gcd 가 k 인 쌍마다 묶고 뫼비우스 함수로 바꾼 뒤 ℓ = kd 마다 다시 묶어 Σ_ℓ Λ(ℓ)⌊n/ℓ⌋² 로 만든다(mobius.md:787–808). 마지막 단계는 Σ_{d|ℓ} μ(d) log(ℓ/d) 를 Λ(ℓ) 로 바꾸는 것으로, 폰 망골트 함수의 (3)이다. 이 항목의 (2)의 첫 등식은 변수가 하나인 같은 꼴의 식이다. Σ_{m=1}^N ln m 을 폰 망골트 함수의 (2)로 Λ 의 약수 위의 합으로 바꾼 뒤, 약수 d 마다 다시 묶어 Λ(d)⌊N/d⌋ 를 얻는다. 출처의 'Legendre 公式'는 n! 에서 소수 p 의 지수 ν_p(n!) 이 Σ_{i≥1} ⌊n/p^i⌋ 이고 (n − S_p(n))/(p − 1) 과 같다고 적고(S_p(n) 은 n 의 p 진법 자릿수의 합), 앞의 등식은 ν_p(n!) = ⌊n/p⌋ + ν_p(⌊n/p⌋!) 를 펼쳐 증명한다(factorial.md:301–323). 이것에 ln p 를 곱해 소수마다 더한 것이 (2)의 둘째 등식이다. 확인 질문 '$x = 20$에서 (2)의 둘째 식의 $p = 2$ 부분은?'의 지수 18 은 출처가 적는 ν_2(n!) = n − S_2(n) 을 n = 20 에 쓴 것과 같은 수이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. ψ(16) = ln 720720, Σ_{p≤13} 1/p 재계산, Villarino 의 Λ·Mangoldt 검색 재확인."
added: 2026-12-15
---

:::statement
$\Lambda$와 $c_p(x)$는 [[von-mangoldt-function|폰 망골트 함수]]의 것이고, $\psi$는 [[chebyshev-psi|체비쇼프 함수 ψ]]의 것이다. 계승 $N!$은 [[factorial|계승]]의 것이고, **$n$에서 $p$의 지수**는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것이며, 소수 위의 합 $\sum_{p \le x}$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]의 것이고, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이며, 실수의 유한 합 $\sum_{n=1}^{N}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

$x$를 $x \ge 1$인 실수라 하고 $N = \lfloor x \rfloor$으로 두자. $N$은 자연수이다. 다음이 성립한다.

1. (바닥과 지수) 자연수 $n$에 대하여
   $$
   \left\lfloor \frac{x}{n} \right\rfloor = \left\lfloor \frac{N}{n} \right\rfloor
   $$
   이다. 소수 $p$에 대하여, $N!$에서 $p$의 지수는 $\sum_{k=1}^{c_p(x)} \lfloor x/p^k \rfloor$이다.
2. (**체비쇼프 항등식**)
   $$
   \begin{aligned}
   \ln N! &= \sum_{n=1}^{N} \Lambda(n) \left\lfloor \frac{x}{n} \right\rfloor \\
   &= \sum_{p \le x} \ln p \sum_{k=1}^{c_p(x)} \left\lfloor \frac{x}{p^k} \right\rfloor
   \end{aligned}
   $$
   이다.
3. ($\psi$로 쓰기)
   $$
   \ln N! = \sum_{n=1}^{N} \psi\!\left( \frac{x}{n} \right)
   $$
   이다.
4. (바닥을 없앤 어림)
   $$
   \begin{aligned}
   &x \sum_{n=1}^{N} \frac{\Lambda(n)}{n} - \psi(x) \\
   &\quad \le \ln N! \le x \sum_{n=1}^{N} \frac{\Lambda(n)}{n}
   \end{aligned}
   $$
   이다.
:::

:::english
$\Lambda$ and $c_p(x)$ are as in the entry on the von Mangoldt function, and $\psi$ is as in the entry on the Chebyshev function $\psi$. The factorial $N!$ is as in its entry, the **exponent of $p$ in $n$** is as in the first paragraph of the entry on the sum of two squares theorem, and the sum over primes $\sum_{p \le x}$ is as in the entry on the set and number of primes up to $x$. $\ln$ is the natural logarithm, $\lfloor x \rfloor$ the floor, and $\sum_{n=1}^{N}$ a finite sum of real numbers.

Let $x$ be a real number with $x \ge 1$ and let $N = \lfloor x \rfloor$, a natural number. Then:

1. (Floors and exponents) For every natural number $n$,
   $$
   \left\lfloor \frac{x}{n} \right\rfloor = \left\lfloor \frac{N}{n} \right\rfloor.
   $$
   For a prime $p$, the exponent of $p$ in $N!$ is $\sum_{k=1}^{c_p(x)} \lfloor x/p^k \rfloor$.
2. (**Chebyshev's identity**)
   $$
   \begin{aligned}
   \ln N! &= \sum_{n=1}^{N} \Lambda(n) \left\lfloor \frac{x}{n} \right\rfloor \\
   &= \sum_{p \le x} \ln p \sum_{k=1}^{c_p(x)} \left\lfloor \frac{x}{p^k} \right\rfloor.
   \end{aligned}
   $$
3. (In terms of $\psi$)
   $$
   \ln N! = \sum_{n=1}^{N} \psi\!\left( \frac{x}{n} \right).
   $$
4. (Bounds without floors)
   $$
   \begin{aligned}
   &x \sum_{n=1}^{N} \frac{\Lambda(n)}{n} - \psi(x) \\
   &\quad \le \ln N! \le x \sum_{n=1}^{N} \frac{\Lambda(n)}{n}.
   \end{aligned}
   $$
:::

## 직관

$\ln N! = \ln 1 + \ln 2 + \cdots + \ln N$이고, 각 $\ln m$은 폰 망골트 함수의 (2)에 의해 $m$의 약수 $d$에 걸친 $\Lambda(d)$의 합입니다. 이 이중 합을 $d$를 먼저 고정해서 다시 세면, $d$는 $N$ 이하인 자신의 배수 $\lfloor x/d \rfloor$개마다 한 번씩 나타나므로 (2)의 첫 식이 됩니다. 같은 이중 합을 곱 $db$가 $x$ 이하인 쌍 $(d, b)$ 위의 $\Lambda(d)$의 합으로 보고, $b$를 먼저 고정해 $d$에 걸쳐 더하면 $d \le x/b$인 $\Lambda(d)$의 합, 곧 $\psi(x/b)$가 나옵니다. 그것이 (3)입니다.

(2)의 둘째 식은 르장드르 공식을 소수마다 적어 더한 것과 같습니다. $N!$에서 $p$의 지수는 $\lfloor x/p \rfloor + \lfloor x/p^2 \rfloor + \cdots$이고, $\Lambda$가 $p, p^2, \dots$에 똑같이 $\ln p$를 주기 때문에 첫 식을 소수마다 묶으면 이 꼴이 됩니다.

(4)는 $\lfloor x/n \rfloor$을 $x/n$으로 바꾸면 항마다 많아야 $\Lambda(n)$만큼 틀린다는 것입니다($\Lambda(n) = 0$인 항은 전혀 틀리지 않습니다). 틀린 양을 모두 더해도 $\psi(x)$를 넘지 않고, 앞 항목에 의해 $\psi(x)$는 $x$의 상수배 이하이므로, 이 어림은 $\ln N!$의 크기(계승의 로그의 어림에 의해 $N \ln N - N + 1$ 이상 $N \ln N$ 이하)에서 $\sum \Lambda(n)/n$의 크기를 읽어 내는 데 쓰입니다.

## 증명

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용한다. [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $1 \le N \le x$이다. [[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (ii)에 의해 모든 자연수 $n$에서 $0 \le \Lambda(n)$이다.

**(1)** $n$이 자연수이면 [[multiples-up-to-n|x 이하인 d 의 배수의 개수]]의 (1)을 $d = n$과 실수 $x$, $N$에 각각 쓰면, 집합 $\{k \in \mathbb{N} : k \le x,\ n \mid k\}$와 $\{k \in \mathbb{N} : k \le N,\ n \mid k\}$의 원소의 개수가 각각 $\lfloor x/n \rfloor$, $\lfloor N/n \rfloor$이다. 정수 $k$에 대하여 바닥 함수의 (1)의 (i)에 의해 $k \le x$인 것은 정확히 $k \le N$일 때이므로 두 집합은 같고, 따라서 두 바닥이 같다.

소수 $p$에 대하여 $c = c_p(x)$로 두면 폰 망골트 함수의 (4)의 (i)에 의해 $N \le x < p^{c+1}$이다. [[legendre-formula-for-factorials|르장드르 공식]]의 (2)를 $L = c$에 쓰면 $N!$에서 $p$의 지수는 $\sum_{k=1}^{c} \lfloor N/p^k \rfloor$이고, 방금 보인 것을 $n = p^k$에 쓰면 이것이 $\sum_{k=1}^{c} \lfloor x/p^k \rfloor$이다.

**(2)** [[dirichlet-convolution|디리클레 곱]]의 (7)의 둘째 식을 $f = \Lambda$와 실수 $x$에 쓰면
$$
\sum_{m=1}^{N} \sum_{d \mid m} \Lambda(d) = \sum_{n=1}^{N} \Lambda(n) \left\lfloor \frac{x}{n} \right\rfloor
$$
이다. 폰 망골트 함수의 (2)에 의해 왼쪽의 항은 $\ln m$이고, [[bounds-for-log-factorial|계승의 로그의 어림]]의 (1)에 의해 $\sum_{m=1}^{N} \ln m = \ln N!$이다. 이것이 첫 등식이다. 둘째 등식은 폰 망골트 함수의 (5)를 $g(n) = \lfloor x/n \rfloor$에 쓴 것이다.

(둘째 등식은 르장드르 공식으로도 나온다. 르장드르 공식의 (4)와 이 항목의 (1)에 의해 $\ln N! = \sum_{p \le N} e_p \ln p$이고 $e_p = \sum_{k=1}^{c_p(x)} \lfloor x/p^k \rfloor$이며, x 이하인 소수의 집합과 개수의 (4)의 (iii)에 의해 $\sum_{p \le N} = \sum_{p \le x}$이다.)

**(3)** [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 (5)의 $H(x) = \{(a, b) \in \mathbb{N} \times \mathbb{N} : ab \le x\}$를 쓴다. $(a, b)$에 $(b, a)$를 대응시키는 함수 $\sigma : H(x) \to H(x)$는 $ba = ab$이므로 잘 정해지고, $\sigma \circ \sigma$가 항등함수이므로 전단사이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (3)을 $\sigma$와 $(a, b)$에서의 값이 $\Lambda(a)$인 함수에 쓰면
$$
\sum_{(a, b) \in H(x)} \Lambda(b) = \sum_{(a, b) \in H(x)} \Lambda(a)
$$
이다. 약수의 쌍과 서로소인 약수로 나누기의 (5)의 마지막 등식을 양변에 쓴다. 왼쪽은
$$
\sum_{a=1}^{N} \sum_{b=1}^{\lfloor x/a \rfloor} \Lambda(b) = \sum_{a=1}^{N} \psi\!\left( \frac{x}{a} \right)
$$
이고($x/a \ge 0$이므로 $\psi$의 정의), 오른쪽은 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (2)에 의해
$$
\sum_{a=1}^{N} \sum_{b=1}^{\lfloor x/a \rfloor} \Lambda(a) = \sum_{a=1}^{N} \Lambda(a) \left\lfloor \frac{x}{a} \right\rfloor
$$
이며, 이것은 (2)에 의해 $\ln N!$이다.

**(4)** 자연수 $n$에서 바닥 함수의 (1)에 의해 $x/n - 1 < \lfloor x/n \rfloor \le x/n$이고, $0 \le \Lambda(n)$을 곱하면(순서의 (4))
$$
\begin{aligned}
x \cdot \frac{\Lambda(n)}{n} - \Lambda(n) &\le \Lambda(n) \left\lfloor \frac{x}{n} \right\rfloor \\
&\le x \cdot \frac{\Lambda(n)}{n}
\end{aligned}
$$
이다. 이것을 $n = 1, \dots, N$에서 더하면 유한 합의 선형성과 부등식의 (3), (1)과 (2)에 의해 진술의 부등식을 얻는다. 여기서 $\sum_{n=1}^{N} \Lambda(n) = \psi(x)$는 $\psi$의 정의이다.
:::

## 예시와 반례

:::example[x = 6.5 에서 세 식]
$N = 6$이고 $\ln 6! = \ln 720$입니다. $6$ 이하인 소수의 거듭제곱은 $2, 3, 4, 5$이고 $\lfloor 6.5/2 \rfloor = 3$, $\lfloor 6.5/3 \rfloor = 2$, $\lfloor 6.5/4 \rfloor = 1$, $\lfloor 6.5/5 \rfloor = 1$이므로 (2)의 첫 식은
$$
\begin{aligned}
&3 \ln 2 + 2 \ln 3 + \ln 2 + \ln 5 \\
&\quad = \ln(2^4 \cdot 3^2 \cdot 5)
\end{aligned}
$$
이고 $2^4 \cdot 3^2 \cdot 5 = 720$입니다. (3)으로는 $\psi(6.5) = \ln 60$, $\psi(3.25) = \ln 6$, $\psi(6.5/3) = \ln 2$이고 $n = 4, 5, 6$에서는 $x/n < 2$이어서 $0$이므로 $\ln(60 \cdot 6 \cdot 2) = \ln 720$입니다.
:::

:::counterexample[(1)에서 n 이 자연수가 아니면]
$\lfloor x/n \rfloor = \lfloor \lfloor x \rfloor/n \rfloor$은 $n$이 자연수일 때의 사실입니다. $n = 1/2$이고 $x = 1.5$이면 $\lfloor x/n \rfloor = \lfloor 3 \rfloor = 3$이지만 $\lfloor \lfloor x \rfloor / n \rfloor = \lfloor 2 \rfloor = 2$입니다. 바닥을 미리 취하면 버린 소수 부분 $0.5$가 $1/n = 2$배로 커져 정수 하나만큼 다르게 되는 것입니다.
:::

## 확인 질문

:::check[(4)의 두 부등식에서 등호가 함께 성립하는 $x$는?]
두 등호가 함께 성립하면 $\psi(x) = 0$이어야 합니다. $x \ge 2$이면 $\psi(x) \ge \Lambda(2) = \ln 2 > 0$이므로 그럴 수 없고, $1 \le x < 2$이면 $N = 1$, $\Lambda(1) = 0$, $\psi(x) = 0$이어서 세 수가 모두 $0$입니다. 따라서 정확히 $1 \le x < 2$일 때입니다.
:::

:::check[$x = 20$에서 (2)의 둘째 식의 $p = 2$ 부분은?]
$2^4 = 16 \le 20 < 32$이므로 $c_2(20) = 4$이고 $\lfloor 20/2 \rfloor + \lfloor 20/4 \rfloor + \lfloor 20/8 \rfloor + \lfloor 20/16 \rfloor = 10 + 5 + 2 + 1 = 18$이므로 $18 \ln 2$입니다. (1)에 의해 $20!$에서 $2$의 지수가 $18$이기 때문입니다.
:::
