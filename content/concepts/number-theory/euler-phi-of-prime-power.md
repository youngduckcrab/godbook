---
title: 소수의 거듭제곱의 오일러 피 함수
title_en: Euler's Phi Function of a Prime Power
aliases: [φ(pⁿ), 소수 거듭제곱의 오일러 함수, Euler's phi of a prime power]
kind: theorem
field: number-theory
msc: ["11A25"]
level: undergrad
summary: 소수 p와 자연수 n에 대하여, 정수 a가 pⁿ과 서로소인 것은 정확히 p가 a를 나누지 않을 때이고, 1 이상 pⁿ 이하인 p의 배수는 pⁿ⁻¹개이므로 φ(pⁿ) = pⁿ − pⁿ⁻¹ = pⁿ⁻¹(p − 1)이다.
requires: [even-and-odd, set, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, prime-number, well-ordering-principle, divisibility, division-theorem, integer-cancellation, greatest-common-divisor, euler-phi-function, prime-power-divisors]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.2.1절 Multiplicative Functions, 식 (2.2.2)와 그 앞뒤 문장, p.31; 2.3절 Quickly Computing Inverses and Huge Powers, Example 2.3.14, p.35; 2.5.2절 Existence of Primitive Roots, Example 2.5.13, p.43; 2.1.2절, Definition 2.1.18 뒤, p.26; 2.6절, 연습문제 2.15, 2.20, p.46; Answers and Hints, 2장의 15번 (p.150), 20번 (p.151)"
    checked: original
    note: "출처는 2.2.1절에서 n ≥ 1 에 대하여 식 (2.2.2) ϕ(pⁿ) = pⁿ − pⁿ/p = pⁿ − p^{n−1} = p^{n−1}(p − 1) 을 적고, 그 근거로 'ϕ(pⁿ) is the number of numbers less than pⁿ minus the number of those that are divisible by p' 라는 한 문장만 든다. p 의 배수가 p^{n−1} 개라는 것과 pⁿ 과 서로소인 수가 정확히 p 의 배수가 아닌 수라는 것은 따로 보이지 않는다. 이 사이트는 그 둘을 (1)과 (2)로 증명하고 (3)을 차집합의 원소의 개수로 얻는다. 출처의 식은 pⁿ/p 처럼 나눗셈으로 쓰지만 이 사이트는 pⁿ = p^{n−1}·p 로 쓴다. 출처 문장의 'less than pⁿ' 를 글자대로 세면 1 이상 pⁿ 미만의 수 pⁿ − 1 개에서 그 가운데 p 의 배수 p^{n−1} − 1 개를 빼게 되고, 차는 식과 같다. 출처 Example 2.3.14(p.35)는 ϕ(100) = ϕ(2²·5²) = (2² − 2)·(5² − 5) 에서, Example 2.5.13(p.43)은 ϕ(16) = 2⁴ − 2³ 에서 이 식을 쓴다. 예시 '법 49에서 7의 배수'와 확인 질문 '$\\varphi(81)$은 얼마인가?'는 이 식에 소수의 거듭제곱 하나를 넣는 계산이고 Example 2.3.14 의 5² − 5 와 같은 발상이다. 예시 '2의 거듭제곱'은 Example 2.5.13 의 ϕ(16) = 2⁴ − 2³ 과 Example 2.3.14 의 2² − 2 를 일반 n 으로 쓴 것이다. 식 (2.2.2) 바로 뒤(p.31)의 ϕ(389 · 11²) = 388 · (11² − 11) 도 이 식을 쓴다. 연습문제 2.20(p.46, ϕ(n) 을 소인수분해로 나타내라)의 답(p.151)은 식 (2.2.2)와 곱셈성으로 ϕ(n) = ∏ p_i^{e_i−1}(p_i − 1) 을 얻고, 연습문제 2.15 의 답(p.150)은 2^e − 2^{e−1} 과 p^e − p^{e−1} 이 ϕ(n) 을 나눈다고 하며 이 식을 쓴다. 확인 질문 '소수 $p$와 자연수 $n$에 대하여 $\\varphi(p^n) = p^n - 1$인 것은 언제인가?'의 n = 1 인 경우는 출처 Definition 2.1.18 뒤(p.26)의 ϕ(p) = #{1, 2, …, p − 1} = p − 1 과 같다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(ord 5 법 2ⁿ 의 n = 2, 3 경계, 출처 검색 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 [[prime-number|소수]]이고 $n$이 자연수라 하자. $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $p^k$($p^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 나누어떨어짐 $a \mid b$는 [[divisibility|나누어떨어짐]], 최대공약수와 서로소는 [[greatest-common-divisor|최대공약수]], $P_m$과 $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. 원소를 $N$개 갖는다, 유한집합, 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 뜻이다. 소수의 거듭제곱과 그 약수의 (1)과 (2)에 의해 $p^n$과 $p^{n-1}$은 자연수이고 $p^n = p^{n-1} \cdot p$이다.

1. (서로소일 조건) 정수 $a$에 대하여 $\gcd(a, p^n) = 1$인 것은 정확히 $p \nmid a$일 때이다.
2. ($p$의 배수의 개수) $M = \{a \in \mathbb{Z} : 1 \le a \le p^n \text{이고 } p \mid a\}$라 하자. 각 $j \in \{1, \dots, p^{n-1}\}$에 정수 $pj$를 대응시키는 함수 $f : \{1, \dots, p^{n-1}\} \to M$이 정해지고 전단사이다. 따라서 $M$은 원소를 $p^{n-1}$개 갖는다.
3. (오일러 피 함수의 값) $P_{p^n} = \{1, \dots, p^n\} - M$이고
   $$\varphi(p^n) = p^n - p^{n-1} = p^{n-1}(p - 1)$$
   이다. $n = 1$이면 이것은 $\varphi(p) = p - 1$이다.
:::

:::english
Let $p$ be a prime and let $n$ be a natural number. For an integer $k \ge 0$ the integer power $p^k$ ($p^0 = 1$) is that of the entry on prime powers and their divisors. Divisibility $a \mid b$ is that of the entry on divisibility, greatest common divisors and coprimality are those of the entry on the greatest common divisor, and $P_m$ and $\varphi$ are those of the entry on Euler's phi function. "Has $N$ elements", finite sets and the number of elements $|A|$ are meant as in the entries on finite sets and on the number of elements. By (1) and (2) of the entry on prime powers, $p^n$ and $p^{n-1}$ are natural numbers and $p^n = p^{n-1} \cdot p$.

1. (When $a$ is coprime to $p^n$) For an integer $a$, $\gcd(a, p^n) = 1$ exactly when $p \nmid a$.
2. (Number of multiples of $p$) Let $M = \{a \in \mathbb{Z} : 1 \le a \le p^n \text{ and } p \mid a\}$. Assigning to each $j \in \{1, \dots, p^{n-1}\}$ the integer $pj$ defines a function $f : \{1, \dots, p^{n-1}\} \to M$, and it is a bijection. Hence $M$ has $p^{n-1}$ elements.
3. (Value of Euler's phi function) $P_{p^n} = \{1, \dots, p^n\} - M$ and
   $$\varphi(p^n) = p^n - p^{n-1} = p^{n-1}(p - 1).$$
   For $n = 1$ this is $\varphi(p) = p - 1$.
:::

## 직관

$1$부터 $p^n$까지의 정수를 $p$개씩 끊어 한 줄에 놓으면 $p^{n-1}$줄이 생기고, 각 줄의 마지막 수 $p, 2p, 3p, \dots$가 $p$의 배수입니다((2)). $p^n$의 양의 약수는 $p$의 거듭제곱뿐이므로, $p^n$과 $1$보다 큰 공약수를 갖는 수는 $p$로 나누어떨어지는 수이고 그 밖의 수는 $p^n$과 서로소입니다((1)). 그래서 줄마다 마지막 수 하나를 지우면 남는 수가 $P_{p^n}$의 원소이고, 줄마다 $p - 1$개씩 남아 모두 $p^{n-1}(p - 1)$개입니다((3)).

비유의 각 부분은 증명의 한 단계에 대응합니다. "$p^{n-1}$줄"은 (2)의 전단사 $f$의 정의역 $\{1, \dots, p^{n-1}\}$이고, 줄 번호 $j$의 마지막 수가 $f(j) = pj$입니다. "지운다"는 차집합 $\{1, \dots, p^n\} - M$입니다.

밑이 소수라는 가정은 (1)에서 쓰입니다. 밑이 합성수이면 밑으로 나누어떨어지지 않아도 밑과 $1$보다 큰 공약수를 가질 수 있어서, 지울 수가 밑의 배수만이 아닙니다(아래 반례).

## 증명

:::idea
$p^n$과 서로소인 것은 정확히 $p$의 배수가 아닌 것이고, $1$ 이상 $p^n$ 이하인 $p$의 배수는 $j$를 $pj$로 보내는 전단사로 $p^{n-1}$개임을 센다. 그 차가 $\varphi(p^n)$이다.
:::

:::hint
$p \nmid a$이면 소수의 거듭제곱과 그 약수의 (4)가 서로소를 준다. $p \mid a$이면 $p$가 $a$와 $p^n$의 공약수이다.
:::

:::hint
$1 \le pj \le p^n$에서 $1 \le j \le p^{n-1}$을 얻으려면 $j \le 0$과 $j \ge p^{n-1} + 1$인 경우를 부등식으로 막는다.
:::

:::proof
아래에서 (Z1)–(Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z7)과 (L1)은 [[well-ordering-principle|정렬 원리]]의 진술의 것이고, "거듭제곱의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($k$)이다. 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다. 거듭제곱의 (2)에 의해 $p \ge 2$이므로 $p > 0$이고, (Z6)과 $1 < 2$에 의해 $p > 1$이다. 거듭제곱의 (1)의 (iv)에 의해 $p^{n-1}$은 자연수이고, (1)의 (i)를 $k = n - 1$에 쓰면 $p^n = p^{n-1} \cdot p$이다. $N = p^{n-1}$로 쓴다.

**(1)** 거듭제곱의 (2)에 의해 $p^n \ge 1$이므로 $p^n \ne 0$이고, $\gcd(a, p^n)$이 정해진다.

$p \nmid a$라 하자. 거듭제곱의 (4)를 $b = a$, $r = n$에 쓰면 $\gcd(p^n, a) = 1$이고, [[greatest-common-divisor|최대공약수]]의 (ii)에 의해 $\gcd(a, p^n) = \gcd(p^n, a) = 1$이다.

거꾸로 $p \mid a$라 하자. $n \ge 1$이므로 거듭제곱의 (2)에 의해 $p \mid p^n$이다. 따라서 $p$는 $a$와 $p^n$의 공약수이고, 최대공약수의 정의의 조건 2에 의해 $p \le \gcd(a, p^n)$이다. $1 < p$이므로 (Z6)에 의해 $1 < \gcd(a, p^n)$이고, (Z5)에 의해 $\gcd(a, p^n) \ne 1$이다. 두 문단을 합치면, $\gcd(a, p^n) = 1$이면 $p \mid a$일 수 없으므로 $p \nmid a$이고, $p \nmid a$이면 $\gcd(a, p^n) = 1$이다.

**(2)** 먼저 $f$의 값이 $M$에 들어감을 본다. $j \in \{1, \dots, N\}$이면 $1 \le j \le N$이다. $p > 0$이므로 (Z3)에 의해 $p \cdot 1 \le pj$이고 $pj \le pN = p^n$이다. $1 < p$이므로 (Z6)에 의해 $1 \le pj$이다. $pj = p \cdot j$이므로 [[divisibility|나누어떨어짐]]의 정의에 의해 $p \mid pj$이다. 따라서 $pj \in M$이고, 각 $j$에 $M$의 원소 하나가 정해지므로 $f$는 $\{1, \dots, N\}$에서 $M$으로의 [[function|함수]]이다.

단사. $f(j) = f(j')$, 곧 $pj = pj'$이면 $p \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 2에 의해 $j = j'$이다.

전사. $a \in M$이라 하자. $p \mid a$이므로 $a = pj$인 정수 $j$가 있다. $j \le 0$이면 (Z2)에 의해 $pj \le 0$이어서 $1 \le a$와 함께 성립할 수 없으므로((L1)) (Z5)에 의해 $j > 0$이고, (Z1)에 의해 $j \ge 1$이다. $j > N$이면 (Z1)에 의해 $j \ge N + 1$이고, (Z3)에 의해 $a = pj \ge p(N + 1) = p^n + p$이다. $p > 0$이므로 (Z7)에 의해 $p^n < p^n + p$이고, (Z6)에 의해 $p^n < a$가 되어 $a \le p^n$과 함께 성립할 수 없다((L1)). 따라서 (Z5)에 의해 $j \le N$이고, $j \in \{1, \dots, N\}$이며 $f(j) = a$이다.

$f$는 단사이고 전사이므로 [[injective-surjective-bijective|전단사]]이다. [[finite-set|유한집합]]의 정의에 의해 $M$은 원소를 $N$개 갖는다.

**(3)** $A = \{1, \dots, p^n\}$이라 하자. $M$의 원소는 $1 \le a \le p^n$을 만족하는 정수이므로 $M \subseteq A$이다.

$P_{p^n} = A - M$임을 보인다. [[euler-phi-function|오일러 피 함수]]의 정의에 의해 정수 $a$가 $P_{p^n}$의 원소인 것은 정확히 $a \in A$이고 $\gcd(a, p^n) = 1$일 때이고, (1)에 의해 이것은 정확히 $a \in A$이고 $p \nmid a$일 때이다. $a \in A$일 때 $a \in M$인 것은 정확히 $p \mid a$일 때이므로, 앞의 조건은 정확히 $a \in A$이고 $a \notin M$일 때, 곧 $a \in A - M$일 때이다([[set-operations|집합 연산]]의 차집합).

[[finite-set|유한집합]]의 (F2)에 의해 $A$는 원소를 $p^n$개 갖고, (2)에 의해 $M$은 원소를 $N$개 갖는다. [[number-of-elements-is-unique|원소의 개수]]에 의해 $|A| = p^n$, $|M| = N$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $A - M$은 유한집합이고 $|A - M| = |A| - |M| = p^n - N$이다. 오일러 피 함수의 (1)에 의해 $\varphi(p^n) = |P_{p^n}| = |A - M|$이므로
$$
\begin{aligned}
\varphi(p^n) &= p^n - p^{n-1} \\
&= p^{n-1} \cdot p - p^{n-1} \cdot 1 \\
&= p^{n-1}(p - 1)
\end{aligned}
$$
이다. $n = 1$이면 거듭제곱의 $0$제곱의 정의에 의해 $p^{n-1} = p^0 = 1$이므로 $\varphi(p) = p - 1$이고, 이것은 오일러 피 함수의 (4)와 같다.
:::

## 예시와 반례

:::example[법 49에서 7의 배수]
$p = 7$, $n = 2$입니다. $7$의 양의 약수 $d$는 $1 \le d \le 7$이고 $2, 3, 4, 5, 6$은 $7$을 나누지 않으므로($7 = 2 \cdot 3 + 1 = 3 \cdot 2 + 1 = 4 \cdot 1 + 3 = 5 \cdot 1 + 2 = 6 \cdot 1 + 1$, [[division-theorem|나눗셈 정리]]의 유일성) $7$은 소수입니다. (2)의 $M$은 $7, 14, 21, 28, 35, 42, 49$의 일곱 개이고, $f(j) = 7j$($1 \le j \le 7$)가 그 전단사입니다. (3)에 의해 $\varphi(49) = 49 - 7 = 7 \cdot 6 = 42$입니다. 예를 들어 $35 = 7 \cdot 5$는 $49$와 공약수 $7$을 갖고, $36$은 $7 \cdot 5 + 1$이어서 $7$로 나누어떨어지지 않으므로 (1)에 의해 $\gcd(36, 49) = 1$입니다.
:::

:::example[2의 거듭제곱]
$p = 2$이면 (1)에 의해 정수 $a$가 $2^n$과 서로소인 것은 정확히 $2 \nmid a$일 때입니다. [[even-and-odd|짝수와 홀수]]의 정의에 의해 $2 \mid a$인 것은 정확히 $a$가 짝수일 때이고, 모든 정수는 짝수이거나 홀수이며 둘 다는 아니므로 이것은 정확히 $a$가 홀수일 때입니다. 따라서 $P_{2^n}$은 $1$ 이상 $2^n$ 이하인 홀수 전체이고, (3)에 의해 $\varphi(2^n) = 2^{n-1}(2 - 1) = 2^{n-1}$입니다. $n = 5$이면 $P_{32} = \{1, 3, 5, \dots, 31\}$이고 $\varphi(32) = 16$입니다.
:::

:::counterexample[밑이 4인 거듭제곱]
밑을 합성수 $4$로 바꾸면 (1)과 (3)이 맞지 않습니다. $4 \nmid 2$이지만 $2$는 $2$와 $4$의 공약수이므로 $\gcd(2, 4) = 2 \ne 1$입니다. 실제로 $P_4 = \{1, 3\}$이어서 $\varphi(4) = 2$인데, (3)의 식에 $p = 4$, $n = 1$을 넣은 값은 $4^0(4 - 1) = 3$입니다. $4$의 배수 $4$ 하나만 지우면 $1, 2, 3$이 남지만, $4$와 서로소가 아닌 $2$도 지워야 합니다. ($4 = 2^2$이므로 $\varphi(4)$는 $p = 2$, $n = 2$인 (3)으로 $2^1 \cdot 1 = 2$입니다.)
:::

## 확인 질문

:::check[$\varphi(81)$은 얼마인가?]
$54$입니다. $81 = 3^4$이고 $3$은 소수이므로 (3)에 의해 $\varphi(81) = 3^3(3 - 1) = 27 \cdot 2 = 54$입니다. $1$ 이상 $81$ 이하인 $3$의 배수가 $27$개이므로 $81 - 27 = 54$로 세어도 같습니다.
:::

:::check[소수 $p$와 자연수 $n$에 대하여 $\varphi(p^n) = p^n - 1$인 것은 언제인가?]
정확히 $n = 1$일 때입니다. (3)에 의해 $\varphi(p^n) = p^n - p^{n-1}$이므로 $\varphi(p^n) = p^n - 1$인 것은 정확히 $p^{n-1} = 1 = p^0$일 때이고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 이것은 $n - 1 = 0$일 때입니다.
:::
