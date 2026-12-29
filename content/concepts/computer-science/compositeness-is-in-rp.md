---
title: 합성수 판정과 RP
title_en: Compositeness Is in RP
aliases: [합성수 판정은 RP, 밀러–라빈 판정과 RP, 소수 판정과 coRP, compositeness testing, COMPOSITES, PRIMES in coRP, Miller–Rabin test]
kind: theorem
field: computer-science
msc: ["68Q15", "11Y11"]
level: undergrad
summary: 홀수 n 의 이진 표기와 길이가 같은 동전 단어를 밑으로 삼아 강한 판정을 한 번 하면, n 이 소수일 때는 한 번도 걸리지 않고 합성수일 때는 3/8 이상의 확률로 걸린다. 이 판정이 다항 시간에 된다는 것을 확인하여, 합성수를 이진 표기로 적은 언어는 RP 에, 소수를 적은 언어는 coRP 에 속하고 둘 다 BPP 에 속한다는 것을 증명한다.
requires: [randomized-polynomial-time, error-reduction-for-bpp, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, polynomial-time-binary-arithmetic, time-and-space-of-a-turing-machine, class-np, strong-probable-prime, miller-rabin-bound, integers-modulo-n, residues-modulo-n, congruence-modulo-n, greatest-common-divisor, disjoint-union-count, prime-number, prime-power-divisors, well-ordering-principle, carmichael-number, carmichael-number-examples]
sources:
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:32959–32972 (15 와 13 의 페르마 판정), 32974–32978 (카마이클 수), 32980 (Miller–Rabin one-sided error), 32998–33038 (합성수 판정이 RP 에 속함), 33040 (PRIMES is in P), 33233–33237 (연습문제)"
    checked: original
    note: "합성수를 걸러 내는 밑이 절반 이상이라는 정리를 증명의 줄거리와 함께 적고, 그것으로 합성수의 언어가 RP 에, 소수의 언어가 coRP 와 BPP 에 속한다고 설명한다. 출처는 밑을 1 이상 n − 1 이하에서 고르게 고른다. 이 항목은 동전 단어를 이진 표기로 읽어 밑으로 삼으므로 범위를 벗어난 단어가 있고, 그래서 비율이 3/8 이다. 소수의 언어가 P 에 속한다는 것은 출처도 증명하지 않고 적는다. 반례 '페르마 판정으로 바꾸면'의 561 은 출처가 페르마 판정의 약점을 보이는 수와 같다. 예시 '몇 번 되풀이하면 될까'는 밑을 여러 번 골라 놓칠 확률을 줄이는 33029 줄의 설명과 연습문제(33233 줄)와 같은 발상이다. 확인 질문 'n = 15 에서 한 번의 판정으로 걸러 낼 확률은 얼마일까요?'의 15 는 32959 줄의 예에도 나오는데, 출처는 밑 2 의 페르마 판정을 쓴다."
  - ref: barak-introduction-tcs
    loc: "lec_10_efficient_alg.md:467–480 (Primality testing)"
    checked: original
    note: "1970년대의 확률적 소수 판정과 2002년의 결정적 다항 시간 판정을 증명 없이 소개한다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Problems/Primes.lean:47 (primes_mem_P)"
    checked: original
    note: "소수의 언어가 P 에 속한다는 것의 형식 증명이 있다. 이 항목은 이 사실을 쓰지 않는다."
proof: full
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\Pr_{|r| = m}$, 동전 단어, $\mathsf{RP}$, $\mathsf{coRP}$, $\mathsf{BPP}$는 [[randomized-polynomial-time|RP 와 BPP]], $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 수는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. 이진 표기 $\operatorname{bin}(n)$과 이진 표기로 읽은 값 $\operatorname{val}(r)$는 [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 것이다. 소수와 합성수는 [[prime-number|소수]]의 것이고, 홀수 $n \ge 3$이 정수 $a$를 밑으로 한 강한 판정을 통과한다는 것은 [[strong-probable-prime|강한 판정과 강한 유사소수]]의 것이다.

$n \ge 3$이 홀수이고 $r \in \{0, 1\}^*$이라 하자. $a = \operatorname{val}(r)$에 대하여 $1 \le a \le n - 1$이고 $n$이 밑 $a$의 강한 판정을 통과하지 못하면, $r$가 $n$을 **걸러 낸다**고 하자. 다음이 성립한다.

1. (한 번의 판정) $n \ge 3$이 홀수이고 $b = |\operatorname{bin}(n)|$이라 하자.
   - (i) $n$이 소수이면 $n$을 걸러 내는 $r \in \{0, 1\}^b$는 없다.
   - (ii) $n$이 합성수이면 $n$을 걸러 내는 $r \in \{0, 1\}^b$는 $\dfrac{3(n - 1)}{4}$개 이상이고
     $$
     \Pr_{|r| = b}[r\text{가 } n\text{을 걸러 낸다}] \ge \frac{3}{8}
     $$
     이다.
2. (다항 시간) $x, r \in \{0, 1\}^*$에 대하여, "$n = \operatorname{val}(x)$라 할 때 $x = \operatorname{bin}(n)$이고, $n$은 $4$ 이상인 짝수이거나, $3$ 이상인 홀수이고 $r$가 $n$을 걸러 낸다"는 관계 $W(x, r)$는 $\mathsf{P}$에 속한다.
3. (합성수) 언어 $\{\operatorname{bin}(n) : n\text{은 합성수이다}\}$는 $\mathsf{RP}$에 속한다.
4. (소수) 언어 $\{\operatorname{bin}(n) : n\text{은 소수이다}\}$는 $\mathsf{coRP}$에 속한다.
5. ($\mathsf{BPP}$) (3)과 (4)의 두 언어는 모두 $\mathsf{BPP}$에 속한다.

(4)의 언어가 $\mathsf{P}$에 속한다는 것이 알려져 있으나 이 강의에서 증명하지 않는다.
:::

:::english
$\Pr_{|r| = m}$, random strings, $\mathsf{RP}$, $\mathsf{coRP}$ and $\mathsf{BPP}$ are as in "the classes RP and BPP", $\mathsf{P}$ as in "polynomial-time function", and numbers as in "time and space of a Turing machine". The binary representation $\operatorname{bin}(n)$ and the value $\operatorname{val}(r)$ of a word read in binary are as in "arithmetic on binary words". Primes and composite numbers are as in "prime number", and passing the strong test to base $a$, for odd $n \ge 3$ and an integer $a$, is as in "strong probable prime".

Let $n \ge 3$ be odd and $r \in \{0, 1\}^*$. We say that $r$ **exposes** $n$ if $a = \operatorname{val}(r)$ satisfies $1 \le a \le n - 1$ and $n$ does not pass the strong test to base $a$. The following hold.

1. (A single test) Let $n \ge 3$ be odd and $b = |\operatorname{bin}(n)|$.
   - (i) If $n$ is prime, no $r \in \{0, 1\}^b$ exposes $n$.
   - (ii) If $n$ is composite, at least $\dfrac{3(n - 1)}{4}$ words $r \in \{0, 1\}^b$ expose $n$, and
     $$
     \Pr_{|r| = b}[r \text{ exposes } n] \ge \frac{3}{8}.
     $$
2. (Polynomial time) For $x, r \in \{0, 1\}^*$ let $W(x, r)$ be the relation "with $n = \operatorname{val}(x)$, we have $x = \operatorname{bin}(n)$, and either $n$ is even and at least $4$, or $n$ is odd and at least $3$ and $r$ exposes $n$". Then $W$ is in $\mathsf{P}$.
3. (Composites) The language $\{\operatorname{bin}(n) : n \text{ is composite}\}$ is in $\mathsf{RP}$.
4. (Primes) The language $\{\operatorname{bin}(n) : n \text{ is prime}\}$ is in $\mathsf{coRP}$.
5. ($\mathsf{BPP}$) Both languages in (3) and (4) are in $\mathsf{BPP}$.

It is known that the language in (4) is in $\mathsf{P}$, but this is not proved in this course.
:::

## 직관

아주 큰 수가 합성수라는 것을 보이려면 약수를 찾아야 할 것 같습니다. 그런데 약수를 전혀 모르면서 합성수라고 확신할 수 있는 방법이 있습니다. 소수라면 반드시 지켜야 할 규칙을 하나 정하고, 그 규칙을 어기는 밑 $a$를 찾는 것입니다. 강한 판정이 그런 규칙입니다. 소수 $n$은 $1$부터 $n - 1$까지의 어떤 밑에서도 이 판정을 통과하므로, 그 가운데 통과하지 못하는 밑이 하나라도 나오면 합성수입니다.

문제는 그런 밑을 어떻게 찾느냐입니다. [[miller-rabin-bound|강한 판정을 통과하는 밑은 넷 가운데 하나를 넘지 않는다]]는 정리는 $n$이 홀수인 합성수이면 $1$부터 $n - 1$까지의 밑 가운데 통과하는 것이 넷에 하나를 넘지 않는다고 말합니다. 찾는 것이 넘치도록 많으니 아무 밑이나 골라 보면 됩니다. $\mathsf{RP}$의 정의가 요구하는 모양과 꼭 맞습니다.

두 가지를 맞추어야 합니다. 첫째, 동전으로는 $0$부터 $2^b - 1$까지의 수를 고르게 얻을 수 있을 뿐, $1$부터 $n - 1$까지의 수를 고르게 얻는 것이 아닙니다. 범위를 벗어난 수가 나오면 그냥 "모르겠다"고 하기로 합니다. $b$는 $n$의 이진 표기의 길이이므로 $2^b$는 $n - 1$의 두 배를 넘지 않고, 잃는 것은 많아야 절반입니다. 그래서 $\frac{3}{4}$의 절반인 $\frac{3}{8}$이 남습니다. 둘째, $\frac{3}{8}$은 $\frac{1}{2}$보다 작지만, 앞에서 본 대로 몇 번 되풀이하면 $\frac{1}{2}$을 넘깁니다.

입력의 길이도 잊지 말아야 합니다. 입력은 $n$이 아니라 $n$의 이진 표기이고 그 길이는 $b$입니다. $2$부터 차례로 나누어 보는 방법은 $n$이 소수일 때 $n$에 비례하는 만큼의 나눗셈을 하는데, 이것은 $b$로 보면 지수적으로 큽니다. 강한 판정은 거듭제곱의 나머지를 $b$개 이하 구하는 것으로 끝납니다.

## 증명

:::idea
(1)은 강한 판정을 통과하는 밑의 개수의 어림을 길이 $b$인 동전 단어의 비율로 옮긴 것이다. (2)는 판정에 나오는 계산을 이진 단어의 산술로 하나씩 적는다. (3)과 (4)는 이 둘을 $(\frac{3}{8}, 0)$-판정으로 묶고, 문턱을 바꾸어도 $\mathsf{RP}$가 같다는 것을 쓴다.
:::

:::hint
$n$이 홀수이고 $b$가 이진 표기의 길이이면 $2^{b-1} \le n$이다. 등호가 성립할 수 있는가? 여기에서 $2^b$와 $n - 1$을 견주어 보라.
:::

:::hint
소수의 언어의 여집합에는 합성수의 이진 표기 말고 무엇이 더 들어 있는가? 그런 단어는 동전 없이 알아볼 수 있다.
:::

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", 이진 단어의 산술의 번호는 "BA", [[randomized-polynomial-time|RP 와 BPP]]의 번호는 "RB", 강한 판정과 강한 유사소수의 번호는 "SP"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 합동은 [[congruence-modulo-n|합동]], $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이고, 거듭제곱의 지수법칙은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)이다.

**(1)** BA (1)의 (iii)과 (iv)에 의해 $\operatorname{val}$은 $\{0, 1\}^b$에서 $0 \le a < 2^b$인 정수 $a$ 전체로 가는 전단사이고 $n < 2^b$이다. 그러므로 $1 \le a \le n - 1$인 정수 $a$마다 $\operatorname{val}(r) = a$인 $r \in \{0, 1\}^b$가 정확히 하나 있고, $n$을 걸러 내는 $r \in \{0, 1\}^b$의 개수는 $1 \le a \le n - 1$이고 $n$이 밑 $a$의 강한 판정을 통과하지 못하는 $a$의 개수와 같다.

(i) $n$이 소수이고 $1 \le a \le n - 1$이면 $n \nmid a$이므로 SP (4)에 의해 $n$은 밑 $a$의 강한 판정을 통과한다.

(ii) $B(n)$은 SP (1)의 집합이다. $1 \le a \le n - 1$인 $a$에 [[integers-modulo-n|법 n의 정수]]의 동치류 $[a]$를 대응시키면, [[residues-modulo-n|법 n에 대한 나머지]]의 (3)에 의해 $[0]$이 아닌 동치류 전체로 가는 전단사이다. $\gcd(0, n) = n \ne 1$이므로 SP (1)에 의해 $[0] \notin B(n)$이다. 따라서 SP (1)에 의해 $1 \le a \le n - 1$이고 $n$이 밑 $a$의 강한 판정을 통과하는 $a$는 정확히 $|B(n)|$개이다. [[miller-rabin-bound|강한 판정을 통과하는 밑은 넷 가운데 하나를 넘지 않는다]]의 (6)에 의해 $4|B(n)| \le n - 1$이므로, 걸러 내는 $r$의 개수는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해
$$
(n - 1) - |B(n)| \ge \frac{3(n - 1)}{4}
$$
이다.

BA (1)의 (iii)에 의해 $2^{b-1} \le n$이다. $3 \le n < 2^b$이므로 $b \ge 2$이고 $2^{b-1}$은 짝수이다. $n$은 홀수이므로 $2^{b-1} \ne n$이고, 따라서 $2^{b-1} \le n - 1$, 곧 $2^b \le 2(n - 1)$이다. 그러므로 확률은
$$
\frac{3(n - 1)}{4} \cdot \frac{1}{2(n - 1)} = \frac{3}{8}
$$
이상이다.

**(2)** 합성과 논리 연산은 CL (1), (2), (4)에 의하고, 정해 둔 수의 이진 표기는 PF (6)의 (i)에 의해 상수함수이다. $n = \operatorname{val}(x)$, $a = \operatorname{val}(r)$로 쓴다.

BA (1)의 (ii)에 의해 관계 $x = \operatorname{bin}(\operatorname{val}(x))$는 $\mathsf{P}$에 속한다. $n$이 홀수인 것은 $x$의 마지막 글자가 $1$일 때이므로 BF (1)의 (i)로, $n \ge 4$, $n \ge 3$, $1 \le a$, $a < n$은 BA (2)로 알 수 있다.

BA (2)와 BA (6)에 의해, $n - 1 \ge 1$이면 $n - 1 = 2^k m$이고 $m$이 홀수인 $k$, $m$의 $1^k$과 $\operatorname{bin}(m)$을 $x$에서 얻는 함수 $\kappa(x)$, $\mu(x)$가 $\mathsf{FP}$의 원소이다. $n \le 1$이면 두 값은 $\varepsilon$이다. $n \ge 3$이 홀수이면 $k \ge 1$이고, 이 $k$, $m$은 강한 판정에 나오는 것이다. BA (6)에 의해 $\operatorname{val}(\mu(x) 0^i) = 2^i m$이고, $1^i$에서 $\mu(x) 0^i$을 얻는 것은 BF (1)의 (iii)과 PF (6)의 (iii)에 의해 $\mathsf{FP}$의 원소이다. BA (5)를 밑 $r$, 지수 $\mu(x)0^i$, 법 $x$로 쓰면
$$
\begin{aligned}
g(1^i, x, r) = \operatorname{bin}(&a^{2^i m}\text{을 } n\text{으로} \\
&\text{나눈 나머지})
\end{aligned}
$$
인 함수 $g$는 $\mathsf{FP}$의 원소이다($n = 0$이면 값은 $\varepsilon$이다).

$n \ge 3$이 홀수라 하자. [[residues-modulo-n|법 n에 대한 나머지]]의 (2)에 의해 $a^m \equiv 1 \pmod n$인 것은 $g(1^0, x, r) = \operatorname{bin}(1)$인 것과 같고, $a^{2^i m} \equiv -1 \pmod n$인 것은 $g(1^i, x, r) = \operatorname{bin}(n - 1)$인 것과 같다. 그러므로 $n$이 밑 $a$의 강한 판정을 통과하는 것은 정확히
$$
\begin{aligned}
&g(1^0, x, r) = \operatorname{bin}(1)\text{이거나,} \\
&g(1^i, x, r) = \operatorname{bin}(n - 1)\text{인} \\
&i < |\kappa(x)|\text{가 있을}
\end{aligned}
$$
때이다. 이 조건은 모든 $(x, r)$에서 뜻이 있고, CL (4)와 LO (4)의 (i)에 의해 $\mathsf{P}$에 속하는 관계이다($n = 0$에서는 $\operatorname{bin}(n - 1)$ 대신 $\operatorname{bin}(n \mathbin{\dot{-}} 1)$로 읽는다). 이 관계의 여집합과 앞의 관계들을 "이고"와 "이거나"로 이은 것이 $W$이므로 $W \in \mathsf{P}$이다.

**(3)** $x$와 길이가 같은 동전 단어 $s$를 보자. 이 언어를 $L$이라 하고
$$
\Pr_{|s| = |x|}[W(x, s)]
$$
를 어림한다. $x \in L$이고 $n = \operatorname{val}(x)$가 짝수이면, $n$은 짝수인 합성수이므로 $n \ge 4$이고($2$는 소수이다) 모든 $s$에서 $W(x, s)$이다. 확률은 $1$이다. $x \in L$이고 $n$이 홀수이면, $1$은 합성수가 아니므로 $n \ge 3$이고 (1)의 (ii)에 의해 확률은 $\frac{3}{8}$ 이상이다. $x \notin L$이라 하자. $W(x, s)$인 $s$가 있으면 $x = \operatorname{bin}(n)$이고, $n$은 $4$ 이상인 짝수이거나 $3$ 이상인 홀수이면서 $s$가 걸러 내는 수이다. 앞의 경우 $1$, $2$, $n$이 서로 다른 양의 약수이므로 $n$은 합성수이고, 뒤의 경우 (1)의 (i)에 의해 $n$은 $3$ 이상이고 소수가 아니므로 합성수이다. 어느 쪽이든 $x \in L$이 되어 모순이다. 따라서 확률은 $0$이다.

BF (2)의 (i)에 의해 $\lambda(x) = 1^{|x|}$은 $\mathsf{FP}$의 원소이므로, RB (1)을 $S = W$로 쓰면 $\{0, 1\}$ 위의 언어 $L$의 $(\frac{3}{8}, 0)$-판정을 얻는다. [[error-reduction-for-bpp|오류 확률 줄이기]]의 (6)의 (i)에 의해 $L \in \mathsf{RP}$이다.

**(4)** 이 언어를 $L'$이라 하고 $K = \{0, 1\}^* - L'$이라 하자. $x \in K$인 것은 정확히 $x$가 (3)의 $L$에 속하거나, $x \ne \operatorname{bin}(\operatorname{val}(x))$이거나, $\operatorname{val}(x) \le 1$일 때이다. $2$ 이상인 수는 소수이거나 합성수이기 때문이다. $W'(x, s)$를 "$W(x, s)$이거나 $x \ne \operatorname{bin}(\operatorname{val}(x))$이거나 $\operatorname{val}(x) \le 1$이다"로 두면 BA (1)의 (ii)와 BA (2)에 의해 $W' \in \mathsf{P}$이다. $|s| = |x|$인 $s$에서 $W'(x, s)$의 확률은, $x \in L$이면 (3)에서처럼 $\frac{3}{8}$ 이상이고, $x \in K - L$이면 $1$이다. $x \in L'$이면 $x \notin L$이므로 $W(x, s)$인 $s$가 없고 나머지 두 조건도 거짓이어서 확률은 $0$이다. (3)과 같이 $K \in \mathsf{RP}$이고, 정의에 의해 $L' \in \mathsf{coRP}$이다.

**(5)** RB (5)에 의해 $\mathsf{RP} \cup \mathsf{coRP} \subseteq \mathsf{BPP}$이다.
:::

## 예시와 반례

:::example[9 에서는 확률이 정확히 3/8]
$n = 9$이면 $\operatorname{bin}(9) = 1001$이고 $b = 4$입니다. $9 - 1 = 2^3 \cdot 1$이고, $1$부터 $8$까지의 밑 가운데 강한 판정을 통과하는 것은 $1$과 $8$뿐입니다. 걸러 내는 동전 단어는 $2, 3, 4, 5, 6, 7$을 네 글자로 적은 여섯 개이므로 확률은 $\frac{6}{16} = \frac{3}{8}$입니다. $0$과 $9$부터 $15$까지를 적은 여덟 개는 범위를 벗어나 아무것도 말해 주지 않습니다. (1)의 (ii)의 $\frac{3}{8}$은 더 크게 할 수 없습니다.
:::

:::example[몇 번 되풀이하면 될까]
한 번에 걸러 낼 확률이 $\frac{3}{8}$ 이상이면, 새 동전으로 $K$번 했을 때 모두 놓칠 확률은 $(\frac{5}{8})^K$ 이하입니다. $K = 2$이면 $\frac{25}{64}$이므로 걸러 낼 확률이 $\frac{39}{64}$ 이상이 되어 $\frac{1}{2}$을 넘습니다. $K = 20$이면 놓칠 확률은 $0.0001$보다 작습니다. $n$이 얼마나 큰 수이든 이 어림은 같습니다.
:::

:::counterexample[통과했다고 소수인 것은 아니다]
$n = 65$는 밑 $8$의 강한 판정을 통과합니다. $64 = 2^6 \cdot 1$이고 $8^2 = 64 \equiv -1 \pmod{65}$이기 때문입니다. 그러나 $65 = 5 \cdot 13$은 합성수입니다. 동전 단어 $0001000$ 하나로는 $65$를 걸러 내지 못합니다. 걸러 내지 못했다는 것은 "소수이다"가 아니라 "아직 모른다"는 뜻입니다.
:::

:::counterexample[페르마 판정으로 바꾸면]
강한 판정 대신 "$a^{n-1} \equiv 1 \pmod n$이 아니다"로 걸러 내기로 하면 $\frac{3}{8}$이 보장되지 않습니다. $n = 561$은 [[carmichael-number-examples|카마이클 수의 예]]의 (1)에 의해 [[carmichael-number|카마이클 수]]이므로, $561$과 서로소인 밑에서는 모두 $a^{560} \equiv 1 \pmod{561}$입니다. $1$부터 $560$까지에서 이런 밑이 $320$개이고 걸러 내는 밑은 많아야 $240$개입니다. $561$의 이진 표기의 길이는 $10$이므로 확률은 $\frac{240}{1024}$, 곧 약 $0.234$ 이하입니다.
:::

## 확인 질문

:::check[n = 15 에서 한 번의 판정으로 걸러 낼 확률은 얼마일까요?]
$\operatorname{bin}(15) = 1111$이므로 $b = 4$입니다. $14 = 2 \cdot 7$이므로 $k = 1$, $m = 7$이고, 강한 판정을 통과하는 것은 $a^7 \equiv 1$이거나 $a^7 \equiv -1 \pmod{15}$인 밑입니다. $1$부터 $14$까지에서 $1$과 $14$뿐이므로 걸러 내는 단어는 $12$개, 확률은 $\frac{12}{16} = \frac{3}{4}$입니다.
:::

:::check[합성수의 언어가 NP 에 속한다는 것과 RP 에 속한다는 것은 어떻게 다를까요?]
[[class-np|증명서와 NP]]의 (7)의 (i)에서는 곱해서 $n$이 되는 두 수를 증명서로 썼습니다. 그런 증명서는 아주 드물 수 있어 무작위로 골라서는 만나기 어렵습니다. (3)에서는 $n$을 걸러 내는 밑이 증명서의 구실을 하고, 이런 밑은 늘 많습니다. $\mathsf{RP} \subseteq \mathsf{NP}$이므로 (3)이 더 강한 결론입니다. 다만 걸러 내는 밑을 알아도 $n$의 약수를 바로 알게 되는 것은 아닙니다.
:::
