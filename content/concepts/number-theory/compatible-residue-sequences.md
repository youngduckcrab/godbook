---
title: 맞물린 잉여류의 열
title_en: Compatible Sequences of Residue Classes
aliases: [맞물린 열, 잉여류의 역극한, compatible sequence of residues, projective limit of Z/p^n, inverse limit]
kind: definition
field: number-theory
msc: ["11S99", "13J10"]
level: undergrad
summary: 소수 p 에 대하여, 법 p, 법 p², 법 p³, … 의 동치류를 하나씩 늘어놓되 뒤의 것이 앞의 것에 포함되는 열을 맞물린 열이라 한다. 맞물린 열 전체는 성분마다 더하고 곱하여 단위원을 갖는 가환환이 되고, 정수는 모든 법에서의 동치류를 늘어놓은 열로 이 환 안에 단사로 들어간다.
requires: [set, subset, power-set, function, recursion-theorem, mathematical-induction, prime-number, divisibility, congruence-modulo-n, congruence-arithmetic, residues-modulo-n, equivalence-classes-equal-iff-related, integers-modulo-n, prime-power-divisors, number-groups, power-in-a-group, ring, ring-examples, ring-basic-properties, ring-homomorphism, injective-surjective-bijective]
sources:
  - ref: caruso-p-adic-computations
    loc: "1.1.2절 Second definition: projective limits (p.5)"
    checked: original
    note: "출처는 1.1.1절에서 자릿수의 열로 정의한 p진 정수의 환이, 앞의 것과 법 pⁿ 으로 합동이라는 조건을 만족하는 열 전체의 부분환과 같다는 것을 보이고 뒤의 것을 둘째 정의로 삼는다. 출처의 기호는 lim Z/pⁿZ 와 Z_p 이고, 성분을 꺼내는 사상을 π_n 이라 한다. 이 항목은 자릿수의 열을 거치지 않고 이 환을 바로 정하며, 기호 𝖲_p 를 쓴다. 출처는 이 열들이 곱환의 부분환이라고 적고, 이 항목은 (3)에서 그것을 확인한다. 같은 절은 거꾸로 맞물린 열의 성분마다 0 이상 pⁿ 미만의 정수를 대표로 잡는다. (2)의 (ii)와 같은 대표이다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Algebraic perspective 절, Definition of ℤ_p 소절의 정의 [Introducing ℤ_p], 예 [Some 3-adic integers] 와 그 뒤의 문장, tex/calculus/p-adic.tex:117–148"
    checked: original
    note: "출처는 이런 열을 p-adic integer 라 부르고, 성분별 연산으로 환을 이룬다고 적는다. 정수를 보내는 사상이 단사이고 전사가 아니라는 것도 증명 없이 적는다. 출처의 예는 p = 3 에서 50 이 주는 열과 1, 4, 13, 40, … 의 열이다. 예시 '1, 6, 31, 156 으로 이어지는 열'은 뒤의 것과 같은 발상을 p = 5 에서 쓴 것이다."
  - ref: stein-algebraic-number-theory
    loc: "14.2.1절 p-adic Numbers 의 첫 문단 (p.148)"
    checked: original
    note: "출처는 p진 정수를 주는 것이 거듭제곱 p^r 마다 ℤ/p^rℤ 의 원소 a_r 을, s ≤ r 이면 a_s 가 a_r 을 법 p^s 로 줄인 것이 되도록 주는 것과 같다고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. 거듭제곱 $p^n$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고, $m$이 자연수일 때 $\mathbb{Z}_m$과 그 연산은 [[integers-modulo-n|법 m의 정수]]의 것이다. 여러 법을 함께 다루므로, 이 항목부터 $\mathbb{Z}_m$의 원소 $[a]$를 법을 밝혀 $[a]_m$으로도 쓴다. 곧
$$
[a]_m = \{b \in \mathbb{Z} : b \equiv a \pmod m\}
$$
이고, $\mathbb{Z}_m$의 원소는 $\mathbb{Z}$의 부분집합이다. 환과 정수배 $a \cdot x$는 [[ring|환]], 환 준동형은 [[ring-homomorphism|환 준동형]]의 것이다. $\mathscr{P}(\mathbb{Z})$는 $\mathbb{Z}$의 [[power-set|멱집합]]이다.

**맞물린 열.** 함수 $x : \mathbb{N} \to \mathscr{P}(\mathbb{Z})$가 **맞물린 잉여류의 열**(compatible sequence of residue classes), 줄여서 **맞물린 열**인 것은 정확히 모든 자연수 $n$에서 다음 두 조건이 성립할 때이다.

- (i) $x(n) \in \mathbb{Z}_{p^n}$이다.
- (ii) $x(n+1) \subseteq x(n)$이다.

맞물린 열 전체의 집합을 $\mathsf{S}_p$로 쓰고, $x(n)$을 $x$의 $n$번째 **성분**이라 한다. $x$, $y \in \mathsf{S}_p$이면 $x = y$인 것은 정확히 모든 자연수 $n$에서 $x(n) = y(n)$일 때이다.

다음이 성립한다. 아래에서 $n$, $m$은 자연수이고 $a$, $b$는 정수이다.

1. (포함의 뜻)
   - (i) $n \le m$일 때, $[b]_{p^m} \subseteq [a]_{p^n}$인 것은 정확히 $b \equiv a \pmod{p^n}$일 때이다.
   - (ii) $x \in \mathsf{S}_p$이고 $n \le m$이면 $x(m) \subseteq x(n)$이다. $b \in x(m)$이면 $x(n) = [b]_{p^n}$이다.
2. (정수의 열로 나타내기)
   - (i) $(a_n)$이 정수의 수열이고 모든 $n$에서 $a_{n+1} \equiv a_n \pmod{p^n}$이면, 모든 $n$에서 $x(n) = [a_n]_{p^n}$인 $x \in \mathsf{S}_p$가 정확히 하나 있다.
   - (ii) $x \in \mathsf{S}_p$이면, 모든 $n$에서 $x(n) = [a_n]_{p^n}$이고 $0 \le a_n < p^n$인 정수의 수열 $(a_n)$이 정확히 하나 있다. 이 수열은 모든 $n$에서 $a_{n+1} \equiv a_n \pmod{p^n}$을 만족한다.
3. (환) $x$, $y \in \mathsf{S}_p$에 대하여 $n$번째 성분이 $x(n) + y(n)$인 함수 $x + y$와 $n$번째 성분이 $x(n)\,y(n)$인 함수 $xy$는 $\mathsf{S}_p$의 원소이다. 이 두 연산으로 $\mathsf{S}_p$는 단위원을 갖는 가환환이다. $0$의 $n$번째 성분은 $[0]_{p^n}$, 단위원 $1$의 $n$번째 성분은 $[1]_{p^n}$이고, $-x$의 $n$번째 성분은 $-x(n)$이다.
4. (성분 사상) 각 $n$에서, $x$를 $x(n)$으로 보내는 함수 $\mathsf{S}_p \to \mathbb{Z}_{p^n}$은 전사인 환 준동형이고 $1$을 $[1]_{p^n}$으로 보낸다.
5. (정수의 자리) 정수 $a$에 대하여 $\theta(a)$를 모든 $n$에서 $\theta(a)(n) = [a]_{p^n}$인 $\mathsf{S}_p$의 원소라 하자.
   - (i) $\theta : \mathbb{Z} \to \mathsf{S}_p$는 단사인 환 준동형이고 $\theta(1) = 1$이다.
   - (ii) $x \in \mathsf{S}_p$이면 $\theta(a)\,x = a \cdot x$이다. $x(n) = [b]_{p^n}$이면 $(a \cdot x)(n) = [ab]_{p^n}$이다.
:::

:::english
Let $p$ be a prime number. The powers $p^n$ are as in the entry on powers of a prime, and for a natural number $m$ the set $\mathbb{Z}_m$ with its operations is as in the entry on integers modulo $m$. Since several moduli occur together, from this entry on the element $[a]$ of $\mathbb{Z}_m$ is also written $[a]_m$ to show the modulus. That is,
$$
[a]_m = \{b \in \mathbb{Z} : b \equiv a \pmod m\},
$$
and the elements of $\mathbb{Z}_m$ are subsets of $\mathbb{Z}$. Rings and integer multiples $a \cdot x$ are as in the entry on rings, and ring homomorphisms are as in the entry on ring homomorphisms. $\mathscr{P}(\mathbb{Z})$ is the power set of $\mathbb{Z}$.

**Compatible sequences.** A function $x : \mathbb{N} \to \mathscr{P}(\mathbb{Z})$ is a **compatible sequence of residue classes**, or a **compatible sequence** for short, exactly when the following two conditions hold for every natural number $n$.

- (i) $x(n) \in \mathbb{Z}_{p^n}$.
- (ii) $x(n+1) \subseteq x(n)$.

The set of all compatible sequences is written $\mathsf{S}_p$, and $x(n)$ is called the $n$th **component** of $x$. For $x$, $y \in \mathsf{S}_p$, we have $x = y$ exactly when $x(n) = y(n)$ for every natural number $n$.

The following hold. Below, $n$, $m$ are natural numbers and $a$, $b$ are integers.

1. (Meaning of the inclusions)
   - (i) If $n \le m$, then $[b]_{p^m} \subseteq [a]_{p^n}$ exactly when $b \equiv a \pmod{p^n}$.
   - (ii) If $x \in \mathsf{S}_p$ and $n \le m$, then $x(m) \subseteq x(n)$. If $b \in x(m)$, then $x(n) = [b]_{p^n}$.
2. (Description by integer sequences)
   - (i) If $(a_n)$ is a sequence of integers with $a_{n+1} \equiv a_n \pmod{p^n}$ for every $n$, then there is exactly one $x \in \mathsf{S}_p$ with $x(n) = [a_n]_{p^n}$ for every $n$.
   - (ii) If $x \in \mathsf{S}_p$, there is exactly one sequence $(a_n)$ of integers with $x(n) = [a_n]_{p^n}$ and $0 \le a_n < p^n$ for every $n$. This sequence satisfies $a_{n+1} \equiv a_n \pmod{p^n}$ for every $n$.
3. (Ring) For $x$, $y \in \mathsf{S}_p$, the function $x + y$ with $n$th component $x(n) + y(n)$ and the function $xy$ with $n$th component $x(n)\,y(n)$ are elements of $\mathsf{S}_p$. With these two operations $\mathsf{S}_p$ is a commutative ring with unity. The $n$th component of $0$ is $[0]_{p^n}$, the $n$th component of the unity $1$ is $[1]_{p^n}$, and the $n$th component of $-x$ is $-x(n)$.
4. (Component maps) For each $n$, the function $\mathsf{S}_p \to \mathbb{Z}_{p^n}$ sending $x$ to $x(n)$ is a surjective ring homomorphism, and it sends $1$ to $[1]_{p^n}$.
5. (The place of the integers) For an integer $a$ let $\theta(a)$ be the element of $\mathsf{S}_p$ with $\theta(a)(n) = [a]_{p^n}$ for every $n$.
   - (i) $\theta : \mathbb{Z} \to \mathsf{S}_p$ is an injective ring homomorphism and $\theta(1) = 1$.
   - (ii) If $x \in \mathsf{S}_p$, then $\theta(a)\,x = a \cdot x$. If $x(n) = [b]_{p^n}$, then $(a \cdot x)(n) = [ab]_{p^n}$.
:::

## 직관

어떤 수를 직접 보여 주지 않고 나머지만 알려 준다고 해 봅시다. 처음에는 $3$으로 나눈 나머지, 다음에는 $9$로 나눈 나머지, 그다음에는 $27$로 나눈 나머지를 알려 줍니다. 한 단계 갈 때마다 그 수에 대해 더 많이 알게 됩니다. 단, 말이 앞뒤가 맞아야 합니다. $9$로 나눈 나머지가 $5$라고 했다면 $3$으로 나눈 나머지는 $2$여야 합니다. 맞물린 열은 이렇게 앞뒤가 맞는 나머지의 목록입니다.

$[a]_{p^n}$은 $a$에서 $p^n$씩 건너뛴 정수들의 집합입니다. 다음 단계의 집합 $x(n+1)$은 $x(n)$에서 $p$개 가운데 하나꼴로 정수를 남긴 것입니다. 그래서 앞뒤가 맞는다는 조건을 포함 $x(n+1) \subseteq x(n)$으로 적을 수 있습니다.

정수 $a$를 하나 정하면 목록 $\theta(a)$가 하나 생깁니다. 거꾸로는 그렇지 않습니다. 앞뒤가 맞는 목록이라도 거기에 꼭 맞는 정수가 없을 수 있습니다. 아래의 예시가 그런 목록입니다. 목록끼리는 성분마다 더하고 곱하면 되므로, 정수가 아닌 목록까지 모아도 환이 됩니다.

$\mathsf{S}_p$는 새 수의 체계를 만드는 재료입니다. 아래첨자의 모양이 닮은 $\mathbb{Z}_p$는 이 사이트에서 원소가 $p$개인 잉여류의 환이고, $\mathsf{S}_p$와는 다른 것입니다.

## 성질의 증명

:::proof
$p^n$은 자연수이고 $p \ge 2$이다([[prime-power-divisors]]의 (1)의 (iv)와 (2)). $[a]_m = [b]_m$인 것은 정확히 $a \equiv b \pmod m$일 때이다([[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]).

**(1)의 증명.** (i) $b \in [b]_{p^m}$이므로 $[b]_{p^m} \subseteq [a]_{p^n}$이면 $b \equiv a \pmod{p^n}$이다. 거꾸로 $b \equiv a \pmod{p^n}$이라 하자. $c \in [b]_{p^m}$이면 $p^m \mid c - b$이고, $n \le m$이므로 $p^n \mid p^m$이다([[prime-power-divisors]]의 (2)). 따라서 $c \equiv b \equiv a \pmod{p^n}$이고 $c \in [a]_{p^n}$이다.

(ii) $n$을 고정하고 $m \ge n$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $m = n$이면 분명하고, $x(m) \subseteq x(n)$이면 $x(m+1) \subseteq x(m) \subseteq x(n)$이다. $b \in x(m)$이면 $b \in x(n)$이고, $x(n)$은 $b$를 원소로 갖는 법 $p^n$의 동치류이므로 $x(n) = [b]_{p^n}$이다.

**(2)의 증명.** (i) $n$에서의 값이 $[a_n]_{p^n}$인 함수가 [[recursion-theorem|재귀 정리]]의 (1)에 의해 정확히 하나 있다. 조건 (i)은 분명하고, (1)의 (i)에 의해 $[a_{n+1}]_{p^{n+1}} \subseteq [a_n]_{p^n}$이므로 조건 (ii)도 성립한다.

(ii) [[residues-modulo-n]]의 (3)에 의해 각 $n$마다 $x(n) = [a_n]_{p^n}$이고 $0 \le a_n \le p^n - 1$인 정수 $a_n$이 정확히 하나 있으므로, 재귀 정리의 (1)에 의해 그런 수열이 정확히 하나 있다. $a_{n+1} \in x(n+1) \subseteq x(n) = [a_n]_{p^n}$이므로 $a_{n+1} \equiv a_n \pmod{p^n}$이다.

**(3)의 증명.** (2)의 (ii)에 의해 $x(n) = [a_n]_{p^n}$, $y(n) = [b_n]_{p^n}$인 정수의 수열 $(a_n)$, $(b_n)$이 있고 $a_{n+1} \equiv a_n$, $b_{n+1} \equiv b_n \pmod{p^n}$이다. [[integers-modulo-n]]의 (2)에 의해
$$
\begin{gathered}
x(n) + y(n) = [a_n + b_n]_{p^n}, \\
x(n)\,y(n) = [a_n b_n]_{p^n}
\end{gathered}
$$
이고, [[congruence-arithmetic|합동의 계산]]의 (1)과 (2)에 의해 $a_{n+1} + b_{n+1} \equiv a_n + b_n$, $a_{n+1}b_{n+1} \equiv a_n b_n \pmod{p^n}$이다. (2)의 (i)에 의해 $x + y$와 $xy$는 $\mathsf{S}_p$의 원소이다. 같은 까닭으로 [[congruence-arithmetic|합동의 계산]]의 (4)에서 $-a_{n+1} \equiv -a_n \pmod{p^n}$이므로, $n$번째 성분이 $-x(n) = [-a_n]_{p^n}$인 함수도 $\mathsf{S}_p$의 원소이다. 모든 $a_n$을 $0$으로, 또 모든 $a_n$을 $1$로 두면 성분이 $[0]_{p^n}$인 열과 $[1]_{p^n}$인 열도 $\mathsf{S}_p$의 원소이다.

두 열은 모든 성분이 같을 때 같다. 덧셈과 곱셈의 결합법칙과 교환법칙, 분배법칙, 위의 두 열이 항등원이라는 것, $-x$가 덧셈의 역원이라는 것은 성분마다 $\mathbb{Z}_{p^n}$에서 성립한다([[integers-modulo-n]]의 (3), (4)). 따라서 $\mathsf{S}_p$는 곱셈의 항등원을 갖는 가환환이다. $p \nmid 1$이므로 첫째 성분에서 $[1]_p \ne [0]_p$이고 $1 \ne 0$이다. 그러므로 $\mathsf{S}_p$는 단위원을 갖는 환이다.

**(4)의 증명.** 합과 곱의 $n$번째 성분이 성분의 합과 곱이라는 것이 (3)의 정의이므로 환 준동형이고, $1(n) = [1]_{p^n}$이다. 정수 $a$에 대하여 모든 항이 $a$인 수열에 (2)의 (i)을 쓰면 $n$번째 성분이 $[a]_{p^n}$인 원소를 얻으므로 전사이다.

**(5)의 증명.** (i) $\theta(a)$는 모든 항이 $a$인 수열에 (2)의 (i)을 쓴 것이다. 각 성분에서 $[a + b]_{p^n} = [a]_{p^n} + [b]_{p^n}$, $[ab]_{p^n} = [a]_{p^n}[b]_{p^n}$이므로 $\theta$는 환 준동형이고, (3)에 의해 $\theta(1) = 1$이다. $\theta(a) = 0$이라 하자. 모든 $n$에서 $p^n \mid a$이다. $a \ne 0$이면 $a$와 $-a$ 가운데 하나가 자연수이고, 그것을 $N$이라 하면 [[prime-power-divisors]]의 (5)에 의해 $N = p^r m$이고 $p \nmid m$인 정수 $r \ge 0$과 자연수 $m$이 있어 $p^k \mid N$인 것은 $k \le r$일 때뿐이다. $p^{r+1} \mid N$이므로 모순이다. 따라서 $a = 0$이고, [[ring-homomorphism]]의 (2)에 의해 $\theta$는 단사이다.

(ii) [[power-in-a-group]]의 (6)에 의해 $\mathbb{Z}$에서 $a \cdot 1 = a$이므로 [[ring-homomorphism]]의 (1)에 의해 $\theta(a) = \theta(a \cdot 1) = a \cdot \theta(1) = a \cdot 1$이고, [[ring-basic-properties]]의 (6)에 의해 $\theta(a)\,x = (a \cdot 1)x = a \cdot x$이다. $x(n) = [b]_{p^n}$이면 $(a \cdot x)(n) = \theta(a)(n)\,x(n) = [a]_{p^n}[b]_{p^n} = [ab]_{p^n}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[1, 6, 31, 156 으로 이어지는 열]
$p = 5$라 하고 $a_1 = 1$, $a_{n+1} = a_n + 5^n$으로 정수의 수열을 정합시다. $a_{n+1} \equiv a_n \pmod{5^n}$이므로 (2)의 (i)에 의해 $x(n) = [a_n]_{5^n}$인 $x \in \mathsf{S}_5$가 있습니다. 처음 네 성분은 $[1]_5$, $[6]_{25}$, $[31]_{125}$, $[156]_{625}$입니다.

$4a_1 + 1 = 5$이고, $4a_n + 1 = 5^n$이면 $4a_{n+1} + 1 = 5^n + 4 \cdot 5^n = 5^{n+1}$입니다. 그래서 모든 $n$에서 $4a_n + 1 = 5^n$이고, $4 \cdot x + 1$의 모든 성분은 $[5^n]_{5^n} = [0]_{5^n}$입니다. 곧 $4 \cdot x + 1 = 0$입니다.

$x = \theta(a)$인 정수 $a$가 있다면 $\theta(4a + 1) = 0$이고 (5)의 (i)에 의해 $4a + 1 = 0$입니다. 그런 정수는 없습니다. 이 열은 정수가 주는 열이 아닙니다.
:::

:::counterexample[성분이 맞물리지 않는 열]
$p = 2$이고 $x(n) = [n]_{2^n}$이라 합시다. 성분은 저마다 알맞은 법의 동치류이지만 맞물린 열이 아닙니다. $x(1) = [1]_2$는 홀수의 집합이고 $x(2) = [2]_4$의 원소는 모두 짝수이므로 $x(2) \subseteq x(1)$이 아닙니다.
:::

## 확인 질문

:::check[3번째 성분만 알 때 나머지 성분은 어디까지 정해지는가?]
$p = 3$이고 $x(3) = [20]_{27}$이라 합시다. (1)의 (ii)에 의해 앞의 성분은 $x(2) = [20]_9 = [2]_9$, $x(1) = [20]_3 = [2]_3$으로 정해집니다. 뒤의 성분은 하나로 정해지지 않습니다. $x(4)$는 $[20]_{81}$, $[47]_{81}$, $[74]_{81}$ 가운데 어느 것이어도 됩니다.
:::

:::check[−1 이 주는 열 θ(−1) 의 성분을 0 이상인 수로 쓰면?]
$-1 \equiv p^n - 1 \pmod{p^n}$이므로 $\theta(-1)(n) = [p^n - 1]_{p^n}$입니다. $p = 2$이면 $1, 3, 7, 15, \dots$로 이어집니다. (2)의 (ii)의 수열 $(a_n)$은 끝없이 커지지만, 이 열이 나타내는 정수는 $-1$입니다.
:::
