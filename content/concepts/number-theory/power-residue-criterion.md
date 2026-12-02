---
title: 거듭제곱 잉여 판정법
title_en: Criterion for Power Residues
aliases: [k제곱 잉여, 거듭제곱 잉여, k제곱 잉여 판정, power residue, k-th power residue, criterion for k-th power residues]
kind: theorem
field: number-theory
msc: ["11A15", "11A07"]
level: undergrad
summary: 법 n의 원시근이 있고 k가 자연수이며 d = gcd(k, φ(n)), φ(n) = dm이라 하자. 법 n과 서로소인 a에 대하여 xᵏ ≡ a (mod n)인 정수 x가 있는 것은 정확히 d가 a의 이산로그의 대표 정수를 나눌 때이고, 정확히 aᵐ ≡ 1 (mod n)일 때이다. 그때 해는 0 이상 n − 1 이하에 정확히 d개 있고, 0 이상 n − 1 이하의 k제곱 잉여는 m개이다.
requires: [even-and-odd, prime-number, well-ordering-principle, division-theorem, divisibility, integer-cancellation, greatest-common-divisor, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, residues-modulo-n, coprime-to-modulus, euler-phi-function, prime-power-divisors, linear-congruence-solvability, function, function-composition, injective-surjective-bijective, composition-preserves-injectivity-and-surjectivity, finite-set, number-of-elements-is-unique, subset-of-finite-set, order-of-a-power, order-modulo-n, primitive-root-modulo-n, euler-phi-is-multiplicative, no-primitive-root-modulo-power-of-two, moduli-with-primitive-roots, primitive-roots-modulo-prime-powers-examples, linear-congruence-solution-count, unique-kth-roots-modulo-n, discrete-logarithm]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.5.1절 Polynomials over Z/pZ, Proposition 2.5.5, p.41; 2.5.1절 끝 문단의 Z/15Z[x] 의 예, p.42; 2.6절, 연습문제 2.31, p.47; 4.2절 Euler's Criterion, 첫 문단과 Proposition 4.2.1 (Euler's Criterion)과 그 증명, pp.73–74, Example 4.2.4, pp.74–75; 4.1절, Lemma 4.1.4 와 그 증명, Remark 4.1.5, p.71; 1.3절, 연습문제 1.13, p.20; 4.6절, 연습문제 4.7, p.90; Answers and Hints, 4장의 7번 (p.152), 9번 (p.153)"
    checked: original
    note: "이 항목의 일반 n, k 에 대한 진술과 증명은 이 사이트가 쓴 것이고, 출처에서 같은 내용을 찾은 곳은 다음과 같다. 출처 4.2절 첫 문단(p.73)은 오일러가 원시근의 존재를 써서 르장드르 기호가 a^{(p−1)/2} 와 합동임을 보였다고 적고, 출처 Proposition 4.2.1(Euler's Criterion, p.73)은 홀수인 소수 p 와 p 로 나누어떨어지지 않는 a 에서 a 가 법 p 의 제곱인 것이 정확히 a^{(p−1)/2} ≡ 1 (mod p) 일 때라고 진술한다. 이것은 (1)의 (i)과 (iii)의 동치에서 n = p, k = 2 인 경우와 같은 내용이고, 출처의 증명(p.74)은 a ↦ a^{(p−1)/2} 와 르장드르 기호의 두 준동형의 핵을 비교하고, 그 증명이 쓰는 Lemma 4.1.4 의 증명(p.71)은 원시근 g 로 (Z/pZ)* 의 제곱이 정확히 짝수 지수의 거듭제곱 gⁿ 이라는 것을 보인다. 이것은 (1)의 (i)과 (ii)의 동치에서 n = p, k = 2 인 경우와 같은 발상이고, Remark 4.1.5(p.71)는 그것을 제곱 전체의 부분군의 지수가 2 라는 것으로 다시 적는다((3)에서 n = p, k = 2 이면 m = (p − 1)/2). 출처 Example 4.2.4(pp.74–75)는 법 11 에서 제곱 잉여 {1, 3, 4, 5, 9} 와 a⁵ 의 값을 늘어놓아 Proposition 4.2.1 을 확인하고, 연습문제 4.7(p.90)과 그 답(p.152)은 소수 2¹³ − 1 을 법으로 x² ≡ 5 의 해가 둘이거나 없다고 하며, 이것은 (2)에서 n = p, k = 2 인 경우와 같은 셈이다. 출처 Proposition 2.5.5(p.41)는 소수 p 와 p − 1 의 약수 d 에서 x^d − 1 이 Z/pZ 에서 근을 정확히 d 개 갖는다고 진술하고, 이것은 (2)에서 n = p, a = 1, k = d 인 경우와 같은 내용이다(출처는 다항식의 근의 개수로 증명한다). 출처 연습문제 2.31(p.47, 0 ≤ a < 113 이고 102^{70} + 1 ≡ a^{37} (mod 113) 인 a 를 구하라)은 법 113 에서 37제곱근을 구하는 물음이고, 113 은 소수여서 φ(113) = 112 는 37 과 서로소이므로 d = 1 인 경우에 해당한다. 반례 '법 15에서 네제곱'은 출처 2.5.1절 끝 문단(p.42)이 Proposition 2.5.5 의 유사가 합성수에서는 거짓이라며 x² − 1 이 Z/15Z[x] 에서 근 1, 4, 11, 14 의 넷을 갖는다고 드는 것과 같은 발상(법 15 에서 해가 지수보다 많다)이고, 지수와 결론이 다르다. 확인 질문 '법 $4$에서 $x^2 \\equiv 3$인 정수 $x$가 있는가?'는 출처 연습문제 1.13 (a)(p.20, 4k + 3 꼴의 수는 제곱수가 아니다)와 4장 연습문제 9 의 답(p.153, 19 는 법 4 의 제곱이 아니다)과 같은 대상을 다룬다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(일차 합동식의 해의 개수가 출처에 없다는 것을 출처 2.1.1·2.3절 검색으로 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$이 자연수이고 $g$가 [[primitive-root-modulo-n|법 n의 원시근]]이며 $k$가 자연수라 하자. $\varphi$는 [[euler-phi-function|오일러 피 함수]], 이산로그 $\log_g$와 법 $\varphi(n)$의 동치류 $[t]_{\varphi(n)}$은 [[discrete-logarithm|이산로그]]의 것이고, $0$ 이상인 정수 $j$에 대한 정수의 거듭제곱 $x^j$($x^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 원소의 개수 $|X|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 뜻이다.

$\varphi(n)$은 자연수이므로 $d = \gcd(k, \varphi(n))$이 정해지고, [[order-of-a-power|거듭제곱의 위수]]의 (2)에 의해 $\varphi(n) = d \cdot m$인 자연수 $m$이 하나 있다. $\gcd(a, n) = 1$인 정수 $a$가 **법 $n$의 $k$제곱 잉여**($k$-th power residue modulo $n$)인 것은 정확히 $x^k \equiv a \pmod n$인 정수 $x$가 있을 때이다.

1. (판정) $a$가 $\gcd(a, n) = 1$인 정수이고, $t$가 이산로그의 (2)의 대표 정수, 곧 $0 \le t \le \varphi(n) - 1$이고 $g^t \equiv a \pmod n$인 하나뿐인 정수라 하자. 다음 세 조건은 서로 동치이다.
   - (i) $a$는 법 $n$의 $k$제곱 잉여이다.
   - (ii) $d \mid t$이다.
   - (iii) $a^m \equiv 1 \pmod n$이다.
2. (해의 개수) (1)의 $a$가 법 $n$의 $k$제곱 잉여이면
   $$
   \begin{aligned}
   X = \{&x \in \mathbb{Z} : 0 \le x \le n - 1 \\
   &\text{이고 } x^k \equiv a \pmod n\}
   \end{aligned}
   $$
   는 유한집합이고 $|X| = d$이다.
3. ($k$제곱 잉여의 개수) $0 \le a \le n - 1$인 정수 $a$ 가운데 법 $n$의 $k$제곱 잉여인 것 전체의 집합 $R$은 유한집합이고 $|R| = m$이다.
:::

:::english
Let $n$ be a natural number, let $g$ be a primitive root modulo $n$, and let $k$ be a natural number. The function $\varphi$ is Euler's phi function, the discrete logarithm $\log_g$ and the classes $[t]_{\varphi(n)}$ modulo $\varphi(n)$ are those of the entry on the discrete logarithm, and for an integer $j \ge 0$ the integer power $x^j$ ($x^0 = 1$) is that of the entry on prime powers and their divisors. The number of elements $|X|$ is as in the entries on finite sets and on the uniqueness of the number of elements.

Since $\varphi(n)$ is a natural number, $d = \gcd(k, \varphi(n))$ is defined, and by (2) of the entry on the order of a power there is a unique natural number $m$ with $\varphi(n) = d \cdot m$. An integer $a$ with $\gcd(a, n) = 1$ is a **$k$-th power residue modulo $n$** exactly when there is an integer $x$ with $x^k \equiv a \pmod n$.

1. (Criterion) Let $a$ be an integer with $\gcd(a, n) = 1$, and let $t$ be the representative integer of (2) of the entry on the discrete logarithm, that is, the unique integer with $0 \le t \le \varphi(n) - 1$ and $g^t \equiv a \pmod n$. The following three conditions are equivalent.
   - (i) $a$ is a $k$-th power residue modulo $n$.
   - (ii) $d \mid t$.
   - (iii) $a^m \equiv 1 \pmod n$.
2. (Number of solutions) If $a$ in (1) is a $k$-th power residue modulo $n$, then
   $$
   \begin{aligned}
   X = \{&x \in \mathbb{Z} : 0 \le x \le n - 1 \\
   &\text{and } x^k \equiv a \pmod n\}
   \end{aligned}
   $$
   is a finite set and $|X| = d$.
3. (Number of $k$-th power residues) The set $R$ of integers $a$ with $0 \le a \le n - 1$ that are $k$-th power residues modulo $n$ is a finite set and $|R| = m$.
:::

## 직관

법 $n$의 원시근 $g$가 있으면 법 $n$과 서로소인 수는 모두 어떤 $g^y$와 합동이고, $(g^y)^k = g^{ky}$이므로 $x^k \equiv a$를 푸는 것은 지수에 대한 일차 합동식 $ky \equiv t \pmod{\varphi(n)}$을 푸는 것이 됩니다. 여기서 $t$는 $a$의 이산로그의 대표입니다. 그래서 [[linear-congruence-solvability|일차 합동식이 풀릴 조건]]이 그대로 $d \mid t$라는 판정이 되고((1)의 (ii)), [[linear-congruence-solution-count|일차 합동식의 해의 개수]]가 해의 개수 $d$를 줍니다((2)).

(iii)은 이산로그를 몰라도 확인할 수 있는 꼴입니다. $a^m \equiv g^{tm}$이고, 이것이 $1$과 합동인 것은 $\varphi(n) = dm$이 $tm$을 나눌 때, 곧 $d \mid t$일 때입니다. 시계에 비유하면 한 바퀴가 $\varphi(n)$칸이고 $k$제곱은 칸 수를 $k$배하는 것이므로, $k$제곱으로 갈 수 있는 자리는 $d$칸마다 하나씩인 $m$개뿐입니다((3)). $m$배하면 그 자리들은 모두 한 바퀴의 배수가 되어 처음 자리로 돌아옵니다.

원시근이 있다는 가정은 $x$와 $a$를 원시근의 거듭제곱과 합동인 꼴로 쓰고, 그 원시근의 위수 $\varphi(n)$으로 지수를 비교하는 데 쓰입니다. 원시근이 없는 법에서는 판정과 개수가 둘 다 틀릴 수 있습니다(아래 반례 '법 15에서 네제곱'). $k$가 $\varphi(n)$과 서로소이면 $d = 1$, $m = \varphi(n)$이어서 서로소인 모든 수가 $k$제곱 잉여이고 해가 하나씩인데, 이것은 [[unique-kth-roots-modulo-n|지수가 φ(n)과 서로소인 거듭제곱근]]이 원시근 없이 보인 것과 같습니다.

## 증명

:::idea
$x$를 $g^y$($0 \le y \le \varphi(n) - 1$)로 쓰면 $x^k \equiv a$는 $ky \equiv t \pmod{\varphi(n)}$과 같다. 판정과 개수는 일차 합동식의 해의 개수에서, (iii)은 $g^{tm} \equiv 1$인 것이 $dm \mid tm$일 때라는 것에서 나온다. 해의 집합과 지수의 집합 사이에는 $y$에 $g^y$의 나머지를 대응시키는 전단사가 있다.
:::

:::hint
$x^k \equiv a$이면 $\gcd(x, n) = 1$이므로 $x \equiv g^y$인 $y$가 있다. $(g^y)^k \equiv a$인 것은 같은 거듭제곱의 조건에 의해 $ky \equiv t \pmod{\operatorname{ord}_n(g)}$일 때이다.
:::

:::hint
(3)에서는 $j \in \{1, \dots, m\}$에 $g^{d(j-1)}$을 $n$으로 나눈 나머지를 대응시킨다.
:::

:::proof
아래에서 (Z1)–(Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z7)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술의 것이고, 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다. "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$), "원시근의 ($k$)"는 [[primitive-root-modulo-n|법 n의 원시근]]의 ($k$), "거듭제곱의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($k$), "이산로그의 ($k$)"는 [[discrete-logarithm|이산로그]]의 ($k$)이다. 합동의 반사성·대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 것이다. 원시근의 정의에 의해 $\operatorname{ord}_n(g) = \varphi(n)$이다. $d$와 $m$은 자연수이므로 $d > 0$, $m > 0$이다.

(1), (2)의 $a$, $t$를 잡고 두 사실을 먼저 보인다.

**(가)** $0$ 이상인 정수 $y$에 대하여 $(g^y)^k \equiv a \pmod n$인 것은 정확히 $ky \equiv t \pmod{\varphi(n)}$일 때이다. 거듭제곱의 (1)의 (iii)과 곱셈의 교환법칙에 의해 $(g^y)^k = g^{yk} = g^{ky}$이다. $g^t \equiv a$이므로 대칭성과 추이성에 의해 $g^{ky} \equiv a$인 것은 정확히 $g^{ky} \equiv g^t \pmod n$일 때이다. $ky$와 $t$는 $0$ 이상인 정수이므로 위수의 (3)에 의해 이것은 정확히 $ky \equiv t \pmod{\operatorname{ord}_n(g)}$, 곧 $ky \equiv t \pmod{\varphi(n)}$일 때이다.

**(나)** $x$가 $x^k \equiv a \pmod n$인 정수이면 $x \equiv g^y \pmod n$이고 $0 \le y \le \varphi(n) - 1$인 정수 $y$가 정확히 하나 있고, 그 $y$는 $ky \equiv t \pmod{\varphi(n)}$을 만족한다. [[coprime-to-modulus|법과 서로소인 수의 성질]]의 1에 의해 $\gcd(x^k, n) = 1$이고, [[unique-kth-roots-modulo-n|지수가 φ(n)과 서로소인 거듭제곱근]]의 (1)에 의해 $\gcd(x, n) = 1$이다. 원시근의 (3)의 (ii)에 의해 $y$가 정확히 하나 있다. [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $x^k \equiv (g^y)^k \pmod n$이므로 대칭성과 추이성에 의해 $(g^y)^k \equiv a$이고, (가)에 의해 $ky \equiv t \pmod{\varphi(n)}$이다.

**(1)** (i)이면 (ii)이다. $x^k \equiv a$인 정수 $x$가 있으면 (나)에 의해 $ky \equiv t \pmod{\varphi(n)}$인 정수 $y$가 있고, [[linear-congruence-solvability|일차 합동식이 풀릴 조건]]의 1을 법 $\varphi(n)$에 쓰면 $\gcd(k, \varphi(n)) = d$가 $t$를 나눈다.

(ii)이면 (i)이다. $d \mid t$이면 일차 합동식이 풀릴 조건의 2에 의해 $ky_0 \equiv t \pmod{\varphi(n)}$인 정수 $y_0$이 있다. [[residues-modulo-n|법 n에 대한 나머지]]의 1에 의해 $y_0 \equiv y \pmod{\varphi(n)}$이고 $0 \le y \le \varphi(n) - 1$인 정수 $y$가 있고, 합동의 계산의 (2)와 추이성에 의해 $ky \equiv ky_0 \equiv t \pmod{\varphi(n)}$이다. (가)에 의해 $x = g^y$가 $x^k \equiv a \pmod n$을 만족한다.

(ii)와 (iii)이 같다. 합동의 계산의 (5)를 $a \equiv g^t$(대칭성)와 자연수 $m$에 쓰고 거듭제곱의 (1)의 (iii)을 쓰면 $a^m \equiv (g^t)^m = g^{tm} \pmod n$이다. 대칭성과 추이성에 의해 $a^m \equiv 1$인 것은 정확히 $g^{tm} \equiv 1 \pmod n$일 때이고, $tm \ge 0$이므로 위수의 (2)에 의해 이것은 정확히 $\varphi(n) \mid tm$일 때이다. $d \mid t$이면 $t = ds$인 정수 $s$가 있고 $tm = (dm)s = \varphi(n)s$이므로 $\varphi(n) \mid tm$이다. 거꾸로 $tm = \varphi(n)s = (ds)m$인 정수 $s$가 있으면 $m \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 2에 의해 $t = ds$이고 $d \mid t$이다.

**(2)** $a$가 $k$제곱 잉여이므로 (1)에 의해 $d \mid t$이다. 
$$
\begin{aligned}
T = \{&y \in \mathbb{Z} : 0 \le y \le \varphi(n) - 1 \\
&\text{이고 } ky \equiv t \pmod{\varphi(n)}\}
\end{aligned}
$$
로 두면, [[linear-congruence-solution-count|일차 합동식의 해의 개수]]의 (4)를 법 $\varphi(n)$과 계수 $k$, $t$에 쓰면 $T$는 원소를 $d$개 갖는다. 곧 전단사 $f : \{1, \dots, d\} \to T$가 있다([[finite-set|유한집합]]의 정의).

각 $y \in T$에 $g^y$를 $n$으로 나눈 나머지 $h(y)$를 대응시킨다. 법 n에 대한 나머지의 1에 의해 $0 \le h(y) \le n - 1$이고 $h(y) \equiv g^y \pmod n$이다. 합동의 계산의 (5)에 의해 $h(y)^k \equiv (g^y)^k$이고, (가)에 의해 $(g^y)^k \equiv a$이므로 추이성에 의해 $h(y)^k \equiv a \pmod n$이다. 따라서 $h(y) \in X$이고 $h : T \to X$는 [[function|함수]]이다.

*단사.* $h(y) = h(y')$이면 대칭성과 추이성에 의해 $g^y \equiv g^{y'} \pmod n$이다. $y \ne y'$이라면 (Z5)에 의해 $y < y'$이거나 $y' < y$이고, 어느 경우에도 원시근의 (3)의 (i)에 어긋난다. 따라서 $y = y'$이다.

*전사.* $x \in X$이면 (나)에 의해 $x \equiv g^y \pmod n$이고 $0 \le y \le \varphi(n) - 1$이며 $ky \equiv t \pmod{\varphi(n)}$인 정수 $y$가 있으므로 $y \in T$이다. $h(y) \equiv g^y \equiv x \pmod n$이고 $h(y)$와 $x$는 둘 다 $0$ 이상 $n - 1$ 이하이므로, 법과 서로소인 수의 성질의 5에 의해 $h(y) = x$이다.

$h$는 [[injective-surjective-bijective|전단사]]이고, [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 3에 의해 [[function-composition|합성]] $h \circ f : \{1, \dots, d\} \to X$는 전단사이다. 따라서 $X$는 원소를 $d$개 갖는 유한집합이고, [[number-of-elements-is-unique|원소의 개수의 유일성]]에 의해 $|X| = d$이다.

**(3)** 각 $j \in \{1, \dots, m\}$에 $g^{d(j-1)}$을 $n$으로 나눈 나머지 $u(j)$를 대응시킨다. $1 \le j \le m$이므로 (Z7)과 (Z3)에 의해 $0 \le d(j - 1) \le d(m - 1) = \varphi(n) - d$이고, $1 \le d$이므로 (Z7)에 의해 $\varphi(n) - d \le \varphi(n) - 1$이다. 따라서 $s_j = d(j - 1)$은 $0 \le s_j \le \varphi(n) - 1$인 정수이다.

*$u(j) \in R$.* 법 n에 대한 나머지의 1에 의해 $0 \le u(j) \le n - 1$이고 $u(j) \equiv g^{s_j} \pmod n$이다. 위수의 (6)에 의해 $\gcd(g^{s_j}, n) = 1$이고, 법과 서로소인 수의 성질의 1에 의해 $\gcd(u(j), n) = 1$이다. 대칭성에 의해 $g^{s_j} \equiv u(j)$이므로, 이산로그의 (2)의 대표 정수의 유일성에 의해 $u(j)$의 대표 정수는 $s_j$이다. $d \mid s_j$이므로 (1)에 의해 $u(j)$는 $k$제곱 잉여이고 $u(j) \in R$이다. 따라서 $u : \{1, \dots, m\} \to R$은 함수이다.

*단사.* $u(j) = u(j')$이면 대칭성과 추이성에 의해 $g^{s_j} \equiv g^{s_{j'}} \pmod n$이고, 단사의 증명에서처럼 원시근의 (3)의 (i)과 (Z5)에 의해 $s_j = s_{j'}$, 곧 $d(j - 1) = d(j' - 1)$이다. $d \ne 0$이므로 소거 법칙의 2에 의해 $j = j'$이다.

*전사.* $a \in R$이라 하고 $t$를 그 대표 정수라 하자. (1)에 의해 $d \mid t$이고 $t = ds$인 정수 $s$가 있다. $s < 0$이면 (Z1)에 의해 $s \le -1$이고 (Z3)에 의해 $t = ds \le -d < 0$이어서 $0 \le t$와 함께 성립하지 않는다((L1)). $s > m - 1$이면 (Z1)에 의해 $s \ge m$이고 (Z3)에 의해 $t = ds \ge dm = \varphi(n)$이어서, (L3)과 (Z6)에 의해 $t > \varphi(n) - 1$이 되어 $t \le \varphi(n) - 1$과 함께 성립하지 않는다. (Z5)에 의해 $0 \le s \le m - 1$이고, $j = s + 1 \in \{1, \dots, m\}$이며 $s_j = t$이다. $u(j) \equiv g^t \equiv a \pmod n$이고 $u(j)$와 $a$는 둘 다 $0$ 이상 $n - 1$ 이하이므로, 법과 서로소인 수의 성질의 5에 의해 $u(j) = a$이다.

$u$는 전단사이므로 $R$은 원소를 $m$개 갖는 유한집합이고 $|R| = m$이다.
:::

## 예시와 반례

:::example[법 25에서 네제곱근]
[[primitive-roots-modulo-prime-powers-examples|원시근이 있는 법의 예]]의 (1)에 의해 $17$은 법 $25$의 원시근이고 $\varphi(25) = 20$이며, $\operatorname{ord}_{25}(6) = 5$, $\operatorname{ord}_{25}(7) = 4$입니다(위수가 정해지므로 $\gcd(6, 25) = \gcd(7, 25) = 1$입니다). $k = 4$이면 $4 \mid 20$이므로 [[order-of-a-power|거듭제곱의 위수]]의 (1)과 [[greatest-common-divisor|최대공약수]]의 (ii)에 의해 $d = \gcd(4, 20) = 4$이고, $20 = 4 \cdot 5$이므로 $m = 5$입니다.

[[order-modulo-n|법 n에서의 위수]]의 (1)에 의해 $6^5 \equiv 1 \pmod{25}$이므로 (1)의 (iii)에 의해 $6$은 법 $25$의 네제곱 잉여이고, (2)에 의해 $x^4 \equiv 6 \pmod{25}$의 해는 $0$ 이상 $24$ 이하에 정확히 넷입니다. 실제로 $3^4 = 81 = 75 + 6$, $4^4 = 256 = 250 + 6$이고, $21 \equiv -4$, $22 \equiv -3 \pmod{25}$이며 $(-4)^4 = 4^4$, $(-3)^4 = 3^4$이므로 [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $21^4 \equiv 22^4 \equiv 6$입니다. 서로 다른 네 수 $3, 4, 21, 22$가 원소가 넷인 $X$에 들어 있으므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $X = \{3, 4, 21, 22\}$입니다.

한편 $5 - 1 = 4$이므로 $5 \equiv 1 \pmod 4$이고, 위수의 (3)에 의해 $7^5 \equiv 7^1 = 7 \pmod{25}$입니다. $7 - 1 = 6$은 $25$로 나누어떨어지지 않으므로 $7^5 \not\equiv 1$이고, (1)에 의해 $7$은 법 $25$의 네제곱 잉여가 아닙니다. (3)에 의해 $0$ 이상 $24$ 이하의 네제곱 잉여는 $m = 5$개입니다.
:::

:::counterexample[법 15에서 네제곱]
$15 = 3 \cdot 5$이고 $3$, $5$는 $3$ 이상이며 $1 = 2 \cdot 3 - 5$이므로 서로소입니다. [[moduli-with-primitive-roots|원시근이 있는 법]]의 (1)에 의해 $\varphi(15) = 2c$인 자연수 $c$가 있고 $\gcd(x, 15) = 1$인 모든 정수 $x$에서 $x^c \equiv 1 \pmod{15}$이며, 법 $15$의 원시근은 없습니다. $3 = 2 \cdot 1 + 1$과 $5 = 2 \cdot 2 + 1 = 3 \cdot 1 + 2 = 4 \cdot 1 + 1$에서 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $3$과 $5$는 소수이므로, [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)과 [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(15) = 2 \cdot 4 = 8$이고 $c = 4$입니다([[integer-cancellation|소거 법칙]]).

$k = 4$로 두고 이 항목의 $d$, $m$을 그대로 계산하면 $d = \gcd(4, 8) = 4$, $m = 2$입니다. $4^2 = 16 \equiv 1 \pmod{15}$이므로 (iii)은 $a = 4$에서 성립하지만, $x^4 \equiv 4 \pmod{15}$인 정수는 없습니다. 그런 $x$가 있다면 $\gcd(4, 15) = 1$이므로 [[unique-kth-roots-modulo-n|지수가 φ(n)과 서로소인 거듭제곱근]]의 (1)과 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (1)에 의해 $\gcd(x, 15) = 1$이고, $x^4 \equiv 1$이어서 $1 \equiv 4$, 곧 $15 \mid 3$이 되기 때문입니다. 또 $0$ 이상 $14$ 이하에서 $x^4 \equiv 1$인 $x$는 같은 이유로 $15$와 서로소이고, $\gcd(0, 15) = 15$이므로 $x \ne 0$이어서 $P_{15}$의 원소입니다. 거꾸로 오일러 피 함수의 (3)에 의해 $P_{15} \subseteq \{1, \dots, 14\}$이고 $P_{15}$의 원소는 $15$와 서로소이므로 $x^4 \equiv 1$을 만족합니다. 그래서 $0$ 이상 $14$ 이하의 해 전체는 $P_{15}$이고, 해는 $\varphi(15) = 8$개여서 $d = 4$가 아닙니다. 원시근이 없으면 (1)과 (2)가 둘 다 맞지 않을 수 있습니다.
:::

## 확인 질문

:::check[법 $4$에서 $x^2 \equiv 3$인 정수 $x$가 있는가?]
없습니다. [[no-primitive-root-modulo-power-of-two|2의 거듭제곱 법의 원시근]]의 (3)에 의해 $3$은 법 $4$의 원시근이고, 그 (1)에 의해 $\varphi(4) = 2$이며 $3$은 홀수이므로 $\gcd(3, 4) = 1$입니다. $k = 2$이면 $d = \gcd(2, 2) = 2$이고 $m = 1$입니다. $3^1 = 3$이고 $3 - 1 = 2$는 $4$로 나누어떨어지지 않으므로 $3^m \not\equiv 1 \pmod 4$이고, (1)에 의해 $3$은 법 $4$의 $2$제곱 잉여가 아닙니다. (ii)로 보아도 $3^1 \equiv 3$이므로 대표 정수는 $t = 1$이고 $2 \nmid 1$입니다.
:::

:::check[$k$가 $\varphi(n)$의 배수이면 (1)과 (2)는 무엇을 말하는가?]
$\varphi(n) \mid k$이면 [[order-of-a-power|거듭제곱의 위수]]의 (1)과 [[greatest-common-divisor|최대공약수]]의 (ii)에 의해 $d = \varphi(n)$이고 $m = 1$입니다. (1)은 법 $n$과 서로소인 $a$가 $k$제곱 잉여인 것이 정확히 $a \equiv 1 \pmod n$일 때라고 말하고, (2)는 $x^k \equiv 1 \pmod n$의 해가 $0$ 이상 $n - 1$ 이하에 $\varphi(n)$개 있다고 말합니다. [[order-modulo-n|법 n에서의 위수]]의 (4)와 (2)에 의해 법 $n$과 서로소인 모든 $x$가 $x^k \equiv 1$을 만족하는 것과 맞습니다.
:::
