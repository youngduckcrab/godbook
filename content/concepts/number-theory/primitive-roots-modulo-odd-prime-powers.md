---
title: 홀수인 소수의 거듭제곱 법의 원시근
title_en: Primitive Roots Modulo Odd Prime Powers
aliases: [법 pⁿ의 원시근, 법 2pⁿ의 원시근, 홀수 소수 거듭제곱의 원시근, primitive roots modulo p^n, primitive roots modulo 2p^n]
kind: theorem
field: number-theory
msc: ["11A07"]
level: undergrad
summary: 홀수인 소수 p와 자연수 n에 대하여, 법 p의 원시근 g에서 h = g^(pⁿ⁻¹)을 만들면 법 pⁿ에서 h의 위수는 p − 1이고 h(1 + p)는 법 pⁿ의 원시근이다. 또 법 2pⁿ의 원시근은 정확히 법 pⁿ의 원시근 가운데 홀수인 것이고, 그런 수가 있다.
requires: [even-and-odd, prime-number, well-ordering-principle, divisibility, greatest-common-divisor, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, division-theorem, fermats-little-theorem, prime-power-divisors, euler-phi-function, integers-modulo-n, group, group-of-units-modulo-n, order-of-an-element, commuting-elements-of-coprime-order, order-modulo-n, primitive-root-modulo-n, primitive-root-modulo-prime, euler-phi-of-prime-power, euler-phi-is-multiplicative, binomial-lifting-modulo-prime-powers]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.1.2절 Euler’s Theorem, SAGE Example 2.1.17, pp.25–26; 2.5절 The Structure of (Z/pZ)*, Definition 2.5.1 뒤 둘째 문단과 SAGE Example 2.5.2, p.40; 2.5.2절 Existence of Primitive Roots, Lemma 2.5.7, p.42, Example 2.5.10, Theorem 2.5.11 (Primitive Roots mod pⁿ)과 그 뒤 문장, Example 2.5.13, p.43; 2.6절, 연습문제 2.28, 2.29, p.47; Answers and Hints, 2장의 28·29번, p.151; 2.5.1절 Polynomials over Z/pZ, 첫 문장, p.40"
    checked: original
    note: "출처 Theorem 2.5.11 은 '홀수인 소수의 거듭제곱 pⁿ 을 법으로 하는 원시근이 있다'고 진술하고 'The proof is left as Exercise 2.28' 이라고만 적는다. 연습문제 2.28 은 (a) 법 p² 의 원시근의 존재를 묻고 힌트로 '위수가 n, m 이고 gcd(n, m) = 1 이면 ab 의 위수는 nm' 을 쓰라고 하며(출처 Lemma 2.5.7, p.42 와 같은 내용), (b) 모든 n, (c) 법 125 의 원시근을 묻는다. 답(p.151)은 (c)에 '2 is a primitive root modulo 125' 만 적는다. 출처 2.5절의 Definition 2.5.1 뒤 둘째 문단(p.40)은 'If n is an odd prime power, then there is a primitive root modulo n (see Exercise 2.28)' 이라고 적는다. 이 사이트는 증명을 힌트의 길로 쓴다: 위수가 p − 1 인 h = g^{p^{n−1}} 와 위수가 p^{n−1} 인 1 + p(이 사이트의 '법 pⁿ으로 올리는 보조정리' (5))를 곱한다. 법 2pⁿ 은 출처 본문에 없고 연습문제 2.29 의 답(p.151)의 결론 'twice an odd prime power' 에만 나온다. (3)의 증명은 이 사이트가 쓴 것이다. 예시 '법 49에서 3'에서 3 이 법 7 의 원시근이라는 것과 확인 질문 '법 $10$의 원시근을 (3)으로 하나 찾으면 무엇인가?'에서 2 가 법 5 의 원시근이라는 것은 출처 SAGE Example 2.5.2(p.40)가 내는 가장 작은 원시근(법 7 에서 3, 법 5 에서 2)과 같다. 이 예시는 출처 Example 2.5.13(p.43)이 법 9 = 3² 의 원시근 2, 5 를 드는 것과 같은 대상(홀수인 소수의 제곱)을 다룬다. 반례 '법 8에서 같은 만들기'의 결론(법 8 에서 3 의 위수가 2)은 출처 Example 2.5.10(p.43, (Z/8Z)* 의 네 원소의 위수가 모두 2 를 나눈다)의 한 경우이고, 출처 2.5.1절 첫 문장(p.40)이 x² − 1 의 Z/8Z 에서의 근으로 드는 1, 3, 5, 7 에 3 이 있다. 확인 질문 '법 $10$의 원시근을 (3)으로 하나 찾으면 무엇인가?'는 법 10 에서 3 의 위수가 4 라는 SAGE Example 2.1.17(pp.25–26)과 같은 법을 다룬다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(예의 원시근 재계산, 출처의 n = 1, 2 누락 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 [[prime-number|소수]]이고 $p \ne 2$이며 $n$이 자연수라 하자. $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $a^k$($a^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고, $\varphi$는 [[euler-phi-function|오일러 피 함수]], $\operatorname{ord}_m$은 [[order-modulo-n|법 n에서의 위수]], 법 $m$의 원시근은 [[primitive-root-modulo-n|법 n의 원시근]], $U(m)$은 [[group-of-units-modulo-n|법 n의 단원군]]의 것이다.

1. (원시근 만들기) $g$가 법 $p$의 원시근이고 $h = g^{p^{n-1}}$이라 하자. 그러면 $h \equiv g \pmod p$이고, $\gcd(h, p^n) = 1$이며 $\operatorname{ord}_{p^n}(h) = p - 1$이다. 또 $h(1 + p)$는 법 $p^n$의 원시근이다.
2. (존재) 법 $p^n$의 원시근이 있다. 곧 $U(p^n)$은 순환군이다.
3. (법 $2p^n$) $p^n$은 홀수이다. 정수 $g$가 법 $2p^n$의 원시근인 것은 정확히 $g$가 홀수이고 법 $p^n$의 원시근일 때이다. $g$가 법 $p^n$의 원시근이면 $g$와 $g + p^n$ 가운데 적어도 하나는 홀수이고, 그것은 법 $2p^n$의 원시근이다. 따라서 법 $2p^n$의 원시근이 있고 $U(2p^n)$은 순환군이다.
:::

:::english
Let $p$ be a prime with $p \ne 2$ and let $n$ be a natural number. For an integer $k \ge 0$ the integer power $a^k$ ($a^0 = 1$) is that of the entry on prime powers and their divisors; $\varphi$ is Euler's phi function, $\operatorname{ord}_m$ is the order modulo $m$, primitive roots modulo $m$ are those of the entry on primitive roots modulo $n$, and $U(m)$ is the group of units modulo $m$.

1. (Constructing a primitive root) Let $g$ be a primitive root modulo $p$ and let $h = g^{p^{n-1}}$. Then $h \equiv g \pmod p$, $\gcd(h, p^n) = 1$ and $\operatorname{ord}_{p^n}(h) = p - 1$. Moreover, $h(1 + p)$ is a primitive root modulo $p^n$.
2. (Existence) There is a primitive root modulo $p^n$; that is, $U(p^n)$ is cyclic.
3. (Modulus $2p^n$) $p^n$ is odd. An integer $g$ is a primitive root modulo $2p^n$ exactly when $g$ is odd and a primitive root modulo $p^n$. If $g$ is a primitive root modulo $p^n$, then at least one of $g$ and $g + p^n$ is odd, and that one is a primitive root modulo $2p^n$. Hence there is a primitive root modulo $2p^n$, and $U(2p^n)$ is cyclic.
:::

## 직관

법 $p^n$의 단원군은 원소가 $\varphi(p^n) = p^{n-1}(p - 1)$개이고, 두 인수 $p - 1$과 $p^{n-1}$은 서로소입니다. 그래서 위수가 $p - 1$인 원소 하나와 위수가 $p^{n-1}$인 원소 하나를 찾아 곱하면, 위수가 두 위수의 곱 $\varphi(p^n)$인 원소, 곧 원시근이 됩니다((1)). 위수가 $p^{n-1}$인 원소는 앞 항목의 올리는 보조정리가 주는 $1 + p$입니다. 위수가 $p - 1$인 원소는 법 $p$의 원시근 $g$를 $p^{n-1}$제곱해 얻습니다. 페르마의 소정리에 의해 $p$제곱해도 법 $p$로는 그대로이므로 $h$는 법 $p$에서 여전히 원시근이고, 위수가 $p - 1$ 아래로 내려가지 않습니다.

열쇠 두 개로 여는 자물쇠에 비유할 수 있습니다. 법 $p^n$에서 $1$과 합동이 되려면 "법 $p$로 본 부분"과 "법 $p$로는 $1$인 부분"이 둘 다 맞아야 합니다. $h$는 앞의 부분만, $1 + p$는 뒤의 부분만 돌리는 열쇠이고, 두 부분의 주기 $p - 1$과 $p^{n-1}$이 서로소이므로 두 열쇠를 함께 돌리면 주기가 곱이 됩니다.

법 $2p^n$에서는 홀수 $x$가 언제나 법 $2$로 $1$과 합동이므로, $p^n$과 서로소인 홀수 $x$의 법 $2p^n$에서의 위수는 법 $p^n$에서의 위수와 같고 $\varphi(2p^n) = \varphi(p^n)$입니다. 그래서 법 $p^n$의 원시근 가운데 홀수인 것이 법 $2p^n$의 원시근입니다((3)). $p = 2$이면 (1)의 길이 막힐 수 있습니다. $1 + 2 = 3$은 법 $2^n$에서 위수가 $2^{n-1}$이 아닐 수 있습니다(아래 반례).

## 증명

:::idea
$h$의 위수가 $p - 1$임은 $h \equiv g \pmod p$와 $h^{p-1} = g^{\varphi(p^n)}$에서 두 방향의 나눔으로 보인다. 위수가 서로소인 $[h]$와 $[1 + p]$를 아벨군 $U(p^n)$에서 곱한다. 법 $2p^n$은 법 $2$와 법 $p^n$으로 나누어 본다.
:::

:::hint
$g^{p^k} \equiv g \pmod p$를 $k$에 대한 귀납으로 보인다. 페르마의 소정리의 2가 귀납 단계이다.
:::

:::hint
$\operatorname{ord}_p(h)$는 $\operatorname{ord}_{p^n}(h)$를 나누고, $\operatorname{ord}_{p^n}(h)$는 $p - 1$을 나눈다.
:::

:::proof
아래에서 (Z1)–(Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z7)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술의 것이고, 자연수 $k$의 양의 약수 $d$가 $1 \le d \le k$를 만족한다는 것은 소수의 진술에 있다. 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다. "거듭제곱의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($k$), "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$), "원시근의 ($k$)"는 [[primitive-root-modulo-n|법 n의 원시근]]의 ($k$)이다. 합동의 반사성·대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 1–3이다. 거듭제곱의 (2)에 의해 $p \ge 2$이고, $p \ne 2$이므로 (Z5)와 (Z1)에 의해 $p \ge 3$이어서 $p - 1$은 자연수이다. $N = p^{n-1}$로 쓰면 거듭제곱의 (1)의 (iv)에 의해 $N$은 자연수이고, [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(p^n) = N(p - 1)$이다.

**보조 사실 (가)** 자연수 $a$, $b$가 $a \mid b$이고 $b \mid a$이면 $a = b$이다. $a$는 $b$의 양의 약수이므로 $a \le b$이고, 같은 이유로 $b \le a$이므로 (L2)에 의해 $a = b$이다.

**보조 사실 (나)** 정수 $x$와 자연수 $A$, $B$가 $\gcd(x, A) = 1$, $\gcd(x, B) = 1$이고, $0$ 이상인 모든 정수 $k$에 대하여 $x^k \equiv 1 \pmod A$인 것이 정확히 $x^k \equiv 1 \pmod B$일 때라 하자. 그러면 $\operatorname{ord}_A(x) = \operatorname{ord}_B(x)$이다. 위수의 (1)에 의해 $x^{\operatorname{ord}_A(x)} \equiv 1 \pmod A$이므로 가정에 의해 $x^{\operatorname{ord}_A(x)} \equiv 1 \pmod B$이고, 위수의 (1)에 의해 $\operatorname{ord}_B(x) \le \operatorname{ord}_A(x)$이다. $A$와 $B$를 바꾸어 같은 논법으로 $\operatorname{ord}_A(x) \le \operatorname{ord}_B(x)$이고, (L2)에 의해 둘은 같다.

**(1)** 원시근의 정의에 의해 $\gcd(g, p) = 1$이고 $\operatorname{ord}_p(g) = \varphi(p) = p - 1$이다([[euler-phi-function|오일러 피 함수]]의 (4)). 소수의 거듭제곱의 오일러 피 함수의 (1)을 지수 $1$에 쓰면 $p \nmid g$이고, 지수 $n$에 쓰면 $\gcd(g, p^n) = 1$이다. 위수의 (6)을 법 $p^n$과 지수 $N$에 쓰면 $\gcd(h, p^n) = 1$이다.

$0$ 이상인 모든 정수 $k$에 대하여 $g^{p^k} \equiv g \pmod p$임을 $k$에 대한 귀납으로 보인다. $k = 0$이면 $p^0 = 1$이고 $g^1 = g$이므로 반사성에 의해 성립한다. $g^{p^k} \equiv g \pmod p$라 하자. 거듭제곱의 (1)의 (iii)과 (i)에 의해 $g^{p^{k+1}} = (g^{p^k})^p$이다. $p$는 자연수이므로 [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $(g^{p^k})^p \equiv g^p \pmod p$이고, [[fermats-little-theorem|페르마의 소정리]]의 2에 의해 $g^p \equiv g \pmod p$이다. 추이성에 의해 $g^{p^{k+1}} \equiv g \pmod p$이다. $k = n - 1$로 두면 $h \equiv g \pmod p$이다.

$e = \operatorname{ord}_{p^n}(h)$라 하자. 위수의 (5)를 법 $p$에 쓰면($\gcd(g, p) = 1$, $h \equiv g$) $\operatorname{ord}_p(h) = \operatorname{ord}_p(g) = p - 1$이다. $n \ge 1$이므로 거듭제곱의 (2)에 의해 $p \mid p^n$이고, 위수의 (7)을 법 $p^n$, 약수 $p$, 정수 $h$에 쓰면 $p - 1 = \operatorname{ord}_p(h) \mid e$이다. 한편 거듭제곱의 (1)의 (iii)에 의해 $h^{p-1} = g^{N(p-1)} = g^{\varphi(p^n)}$이고, 위수의 (4)에 의해 $\operatorname{ord}_{p^n}(g) \mid \varphi(p^n)$이므로 위수의 (2)에 의해 $g^{\varphi(p^n)} \equiv 1 \pmod{p^n}$이다. 곧 $h^{p-1} \equiv 1 \pmod{p^n}$이고, 위수의 (2)에 의해 $e \mid p - 1$이다. 보조 사실 (가)에 의해 $e = p - 1$이다.

[[binomial-lifting-modulo-prime-powers|법 pⁿ으로 올리는 보조정리]]의 (5)의 (i)에 의해 $\gcd(1 + p, p^n) = 1$이고 $\operatorname{ord}_{p^n}(1 + p) = N$이다. $p \mid p - 1$이라면 $p - 1 = pc$인 정수 $c$가 있어 $1 = p(1 - c)$이므로 $p$가 $1$의 양의 약수가 되어 $p \le 1$인데, 이것은 $p \ge 3$과 함께 성립할 수 없다((L1)). 따라서 $p \nmid p - 1$이고, 거듭제곱의 (4)를 $b = p - 1$, $r = n - 1$에 쓰면 $\gcd(N, p - 1) = 1$이며, [[greatest-common-divisor|최대공약수]]의 (ii)에 의해 $\gcd(p - 1, N) = 1$이다.

[[group-of-units-modulo-n|법 n의 단원군]]의 (1)에 의해 $[h], [1 + p] \in U(p^n)$이고, (2)에 의해 $U(p^n)$은 아벨군이므로 $[h][1 + p] = [1 + p][h]$이다. 위수의 정의에 의해 군 $U(p^n)$에서 $[h]$의 위수는 $\operatorname{ord}_{p^n}(h) = p - 1$이고 $[1 + p]$의 위수는 $N$이다. [[commuting-elements-of-coprime-order|서로소인 위수와 교환되는 원소]]의 (3)에 의해 $[h][1 + p]$의 위수는 $(p - 1)N = \varphi(p^n)$이다. [[integers-modulo-n|법 n의 정수]]의 곱셈에 의해 $[h][1 + p] = [h(1 + p)]$이고, [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (2)에 의해 $\gcd(h(1 + p), p^n) = 1$이다. 따라서 $\operatorname{ord}_{p^n}(h(1 + p)) = \operatorname{ord}([h(1 + p)]) = \varphi(p^n)$이고, 원시근의 정의에 의해 $h(1 + p)$는 법 $p^n$의 원시근이다.

**(2)** [[primitive-root-modulo-prime|소수 법의 원시근]]의 (1)에 의해 법 $p$의 원시근 $g$가 있다. (1)에 의해 $h(1 + p)$는 법 $p^n$의 원시근이고, 원시근의 (2)에 의해 $U(p^n)$은 순환군이다.

**(3)** 먼저 $2$는 소수이다. $2$의 양의 약수 $d$는 $1 \le d \le 2$이고 $d \ne 1$이면 (Z5)와 (Z1)에 의해 $d \ge 2$이므로 (L2)에 의해 $d = 2$이기 때문이다. 따라서 소수의 거듭제곱의 오일러 피 함수의 (1)을 소수 $2$와 지수 $1$에 쓰면, 정수 $x$에 대하여 $\gcd(x, 2) = 1$인 것은 정확히 $2 \nmid x$일 때이다. [[divisibility|나누어떨어짐]]과 [[even-and-odd|짝수와 홀수]]의 정의에 의해 $2 \mid x$인 것은 정확히 $x$가 짝수일 때이고, 짝수와 홀수에서 받아들인 사실에 의해 $2 \nmid x$인 것은 정확히 $x$가 홀수일 때이다. 이것을 (다)라 부른다.

$p^n$이 홀수임을 본다. $2 \mid p^n$이라면 $2$는 $p^n$의 양의 약수이므로 거듭제곱의 (3)에 의해 $2 = p^j$이고 $0 \le j \le n$인 정수 $j$가 있다. $p^0 = 1 \ne 2$이므로 $j \ge 1$이고, 거듭제곱의 (2)에 의해 $p \mid 2$이다. 그러면 $p$는 $2$의 양의 약수이므로 위 문단에 의해 $p = 1$이거나 $p = 2$인데, $p \ge 3$이므로 어느 쪽도 아니다((Z5)). 따라서 $2 \nmid p^n$이고 (다)에 의해 $p^n$은 홀수이다. [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (4)에 의해 $\gcd(2, p^n) = 1$이고 $\varphi(2p^n) = \varphi(p^n)$이다.

홀수 $x$에 대하여 다음을 본다. (다)에 의해 $\gcd(x, 2) = 1$이고 위수의 (9)에 의해 $\operatorname{ord}_2(x) = 1$이므로, $0$ 이상인 모든 정수 $k$에서 $1 \mid k$이어서 위수의 (2)에 의해 $x^k \equiv 1 \pmod 2$이다. 따라서 $\gcd(x, p^n) = 1$인 홀수 $x$에 대하여, 위수의 (8)을 법 $2p^n$과 $a = 2$, $b = p^n$에 쓸 수 있으면 $x^k \equiv 1 \pmod{2p^n}$인 것은 정확히 $x^k \equiv 1 \pmod{p^n}$일 때이다. 위수의 (8)을 쓰려면 $\gcd(x, 2p^n) = 1$이 필요한데, 이것은 곱셈성의 (1)에 의해 $\gcd(x, 2) = 1$과 $\gcd(x, p^n) = 1$에서 나온다. 보조 사실 (나)에 의해 이때 $\operatorname{ord}_{2p^n}(x) = \operatorname{ord}_{p^n}(x)$이다.

($\Rightarrow$) $g$가 법 $2p^n$의 원시근이라 하자. $\gcd(g, 2p^n) = 1$이므로 곱셈성의 (1)에 의해 $\gcd(g, 2) = 1$, $\gcd(g, p^n) = 1$이고, (다)에 의해 $g$는 홀수이다. 위 문단에 의해 $\operatorname{ord}_{p^n}(g) = \operatorname{ord}_{2p^n}(g) = \varphi(2p^n) = \varphi(p^n)$이므로 $g$는 법 $p^n$의 원시근이다.

($\Leftarrow$) $g$가 홀수이고 법 $p^n$의 원시근이라 하자. $\gcd(g, p^n) = 1$이므로 위 문단에 의해 $\gcd(g, 2p^n) = 1$이고 $\operatorname{ord}_{2p^n}(g) = \operatorname{ord}_{p^n}(g) = \varphi(p^n) = \varphi(2p^n)$이다. 따라서 $g$는 법 $2p^n$의 원시근이다.

이제 $g$가 법 $p^n$의 원시근이라 하자. $g$가 홀수이면 $g$가 그런 수이다. $g$가 짝수이면 $g = 2a$이고 $p^n = 2b + 1$인 정수 $a$, $b$가 있어 $g + p^n = 2(a + b) + 1$은 홀수이다. $(g + p^n) - g = p^n \cdot 1$이므로 $g + p^n \equiv g \pmod{p^n}$이고, 원시근의 (4)에 의해 $g + p^n$도 법 $p^n$의 원시근이다. 어느 경우든 홀수인 그 수는 ($\Leftarrow$)에 의해 법 $2p^n$의 원시근이다. (2)에 의해 법 $p^n$의 원시근이 있으므로 법 $2p^n$의 원시근이 있고, 원시근의 (2)에 의해 $U(2p^n)$은 순환군이다.
:::

## 예시와 반례

:::example[법 49에서 3]
$p = 7$, $n = 2$로 둡니다. $7$의 양의 약수 가운데 $2, \dots, 6$은 $7 = 2 \cdot 3 + 1 = 3 \cdot 2 + 1 = 4 \cdot 1 + 3 = 5 \cdot 1 + 2 = 6 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $7$을 나누지 않고, $7$은 소수입니다. 법 $7$에서 $3$의 거듭제곱은 $3, 2, 6, 4, 5, 1$이므로 $3^1, \dots, 3^5$은 $1$과 합동이 아니고 $3^6 \equiv 1$이어서 [[order-modulo-n|법 n에서의 위수]]의 (1)에 의해 $\operatorname{ord}_7(3) = 6 = \varphi(7)$, 곧 $3$은 법 $7$의 원시근입니다.

(1)의 $h$는 $3^7 = 2187 = 49 \cdot 44 + 31$에서 $h \equiv 31 \pmod{49}$이고, $31 \equiv 3 \pmod 7$입니다. (1)에 의해 $\operatorname{ord}_{49}(31) = 6$이고, 원시근은 $h(1 + p) = 3^7 \cdot 8$입니다. $31 \cdot 8 = 248 = 49 \cdot 5 + 3$이므로 이 원시근은 법 $49$로 $3$과 합동이고, [[primitive-root-modulo-n|법 n의 원시근]]의 (4)에 의해 $3$ 자신이 법 $49$의 원시근입니다. $3$은 홀수이므로 (3)에 의해 법 $98$의 원시근이기도 합니다.
:::

:::counterexample[법 8에서 같은 만들기]
$p = 2$, $n = 3$이면 (1)의 길을 따를 수 없습니다. $1$은 법 $2$의 원시근이고([[primitive-root-modulo-n|법 n의 원시근]]의 (5)) $h = 1^{4} = 1$, $1 + p = 3$이어서 $h(1 + p) = 3$입니다. 그런데 $3^2 = 9 = 8 + 1$이므로 $\operatorname{ord}_8(3) \le 2$이고, $\varphi(8) = 2^2 = 4$이어서 $3$은 법 $8$의 원시근이 아닙니다. (1)의 증명에서 $\operatorname{ord}_{p^n}(1 + p) = p^{n-1}$을 쓰는 곳이 $p = 2$에서 깨집니다.
:::

## 확인 질문

:::check[법 $10$의 원시근을 (3)으로 하나 찾으면 무엇인가?]
$7$입니다. $10 = 2 \cdot 5$입니다. $5 = 2 \cdot 2 + 1 = 3 \cdot 1 + 2 = 4 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2, 3, 4$는 $5$를 나누지 않고, $5$는 소수이며 $5 \ne 2$입니다. $2^2 = 4$, $2^3 = 8 \equiv 3$, $2^4 = 16 \equiv 1 \pmod 5$이므로 $\operatorname{ord}_5(2) = 4 = \varphi(5)$, 곧 $2$는 법 $5$의 원시근입니다. $2$는 짝수이므로 (3)에 의해 $2 + 5 = 7$이 법 $10$의 원시근입니다. 실제로 법 $10$에서 $7$의 거듭제곱은 $7, 9, 3, 1$입니다.
:::

:::check[$g$가 법 $p^n$의 원시근이면 $g$와 $g + p^n$이 둘 다 법 $2p^n$의 원시근일 수 있는가?]
아닙니다. $p^n$은 홀수이므로 $g$와 $g + p^n$ 가운데 하나는 짝수입니다($g = 2a + 1$이면 $g + p^n = 2a + 1 + 2b + 1 = 2(a + b + 1)$). (3)에 의해 법 $2p^n$의 원시근은 홀수이므로, 짝수인 쪽은 원시근이 아닙니다.
:::
