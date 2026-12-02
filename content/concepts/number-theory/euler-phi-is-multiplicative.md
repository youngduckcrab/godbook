---
title: 오일러 피 함수의 곱셈성
title_en: Multiplicativity of Euler's Phi Function
aliases: [φ의 곱셈성, 오일러 함수의 곱셈성, multiplicativity of phi, Euler's phi function is multiplicative]
kind: theorem
field: number-theory
msc: ["11A25"]
level: undergrad
summary: 서로소인 자연수 m, n에 대하여, mn과 서로소인 수를 m과 n으로 나눈 나머지의 순서쌍이 전단사를 이루어 φ(mn) = φ(m)φ(n)이다. 따라서 홀수 n에서 φ(2n) = φ(n)이고, n ≥ 3이면 법 n에서 −1의 위수가 2여서 φ(n)은 짝수이다.
requires: [even-and-odd, set, function, injective-surjective-bijective, cartesian-product, finite-set, number-of-elements-is-unique, number-of-elements-of-finite-vector-space, prime-number, well-ordering-principle, divisibility, division-theorem, greatest-common-divisor, congruence-modulo-n, congruence-is-an-equivalence-relation, residues-modulo-n, coprime-to-modulus, chinese-remainder-theorem, euler-phi-function, prime-power-divisors, order-modulo-n, euler-phi-of-prime-power]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.1.2절 Euler’s Theorem, Definition 2.1.18 뒤 문단, p.26; 2.2.1절 Multiplicative Functions, Lemma 2.2.5 와 그 증명, pp.30–31, Definition 2.2.6 (Multiplicative Function), Proposition 2.2.7 (Multiplicativity of ϕ)와 그 증명, 그 뒤 문단, p.31; 2.3절, Example 2.3.14, p.35; 3.3.3절 Some Complete Examples, p.60; 2.6절, 연습문제 2.15, 2.16, 2.19, p.46, 그 답, pp.150–151; 3.3.1절 How RSA works, 단계 2, p.57"
    checked: original
    note: "출처 Lemma 2.2.5 는 gcd(m, n) = 1 일 때 ψ(c) = (c mod m, c mod n) 이 (Z/mnZ)* 에서 (Z/mZ)* × (Z/nZ)* 로의 전단사라고 진술하고, 단사는 m | c − c′, n | c − c′ 이면 gcd(n, m) = 1 이므로 nm | c − c′ 라는 것으로, 전사는 Theorem 2.2.2(중국인의 나머지 정리)로 c 를 잡은 뒤 'since gcd(a, m) = 1 and gcd(b, n) = 1, we must have gcd(c, nm) = 1' 이라고만 적어 보인다. Proposition 2.2.7 은 ψ 가 전단사이므로 두 집합의 크기가 같다는 것으로 ϕ(mn) = ϕ(m)·ϕ(n) 을 얻는다. 이 사이트는 잉여류 대신 집합 P_k 와 나머지로 쓰고((2)), 출처가 'we must have' 로만 적는 'gcd(c, m) = 1 이고 gcd(c, n) = 1 이면 gcd(c, mn) = 1' 을 (1)로 증명한다. 나머지가 0 이 되어 P_1 = {1} 에 들지 않으므로 (2)는 m, n ≥ 2 에서 진술하고 (3)의 m = 1 이나 n = 1 인 경우는 따로 보인다. 출처 연습문제 2.16(p.46)과 그 답(p.150)은 환 준동형 Z/mnZ → Z/mZ × Z/nZ 의 단사와 원소의 개수로 같은 결론을 얻는 다른 길이다. (5)는 출처 연습문제 2.15(p.46, 'For what values of n is ϕ(n) odd?')와 같은 내용이다. 그 답(p.150)은 n > 2 이면 n 이 홀수인 소수나 4 로 나누어떨어진다는 것과 짝수 p^e − p^{e−1} 이 ϕ(n) 을 나눈다는 것으로 보이고, 이 사이트는 법 n 에서 −1 의 위수가 2 라는 것과 위수가 φ(n) 을 나눈다는 것으로 보인다. 확인 질문 '$\\varphi(n)$이 홀수인 자연수 $n$은 무엇인가?'는 연습문제 2.15 와 같은 물음이다. 출처 p.26 은 Definition 2.1.18 뒤에서 'In Section 2.2.1, we prove that if gcd(m, r) = 1, then ϕ(mr) = ϕ(m)ϕ(r)' 라고 미리 적고, p.31 의 ϕ(12) = ϕ(2²)·ϕ(3), Example 2.3.14(p.35)의 ϕ(100) = ϕ(2²·5²), 3.3.1절 단계 2(p.57)의 ϕ(n) = ϕ(p)·ϕ(q), 3.3.3절의 예(p.60)의 ϕ(17·19) = (17 − 1)(19 − 1) 에서 곱셈성을 쓴다. 예시 '법 28에서 나머지의 짝'은 p.31 의 ϕ(12) = ϕ(2²)·ϕ(3) 과 같은 꼴(2² 과 홀수인 소수의 곱)을 다룬다. 확인 질문 '$\\varphi(98)$은 얼마인가?'는 Example 2.3.14 의 ϕ(100) 처럼 곱셈성과 소수의 거듭제곱의 값을 함께 쓴다. 반례 '법 9에서 나머지의 짝'은 연습문제 2.19 (b)(p.46)와 그 답(p.151, m = 2, n = 4)과 같은 발상이고 수가 다르다. 반례 '법 9에서 나머지의 짝'은 출처 연습문제 2.16 (b)(p.46, gcd(m, n) > 1 이면 자연스러운 사상 Z/mnZ → Z/mZ × Z/nZ 가 동형이 아니다)와 그 답(p.150)과도 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(ord 5 법 2ⁿ 의 n = 2, 3 경계, 출처 검색 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$m$, $n$이 자연수라 하자. 집합 $P_m$, $P_n$, $P_{mn}$과 $\varphi$는 [[euler-phi-function|오일러 피 함수]], 정수를 자연수로 나눈 나머지는 [[residues-modulo-n|법 n에 대한 나머지]], 최대공약수와 서로소는 [[greatest-common-divisor|최대공약수]], 곱집합 $A \times B$는 [[cartesian-product|곱집합]], 법 $n$에서의 위수 $\operatorname{ord}_n$은 [[order-modulo-n|법 n에서의 위수]], 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다. $mn$은 자연수이다(증명에서 보인다).

1. (곱과 서로소) 정수 $c$에 대하여 $\gcd(c, mn) = 1$인 것은 정확히 $\gcd(c, m) = 1$이고 $\gcd(c, n) = 1$일 때이다.
2. (나머지로 만든 전단사) $\gcd(m, n) = 1$이고 $m \ge 2$, $n \ge 2$라 하자. $c \in P_{mn}$이면 $c$를 $m$으로 나눈 나머지 $r$은 $P_m$의 원소이고 $c$를 $n$으로 나눈 나머지 $s$는 $P_n$의 원소이다. 각 $c \in P_{mn}$에 순서쌍 $(r, s)$를 대응시키는 함수 $\psi : P_{mn} \to P_m \times P_n$은 전단사이다.
3. (곱셈성) $\gcd(m, n) = 1$이면 $\varphi(mn) = \varphi(m)\varphi(n)$이다.
4. (홀수의 두 배) $n$이 홀수이면 $\gcd(2, n) = 1$이고 $\varphi(2) = 1$이며 $\varphi(2n) = \varphi(n)$이다.
5. ($\varphi$의 홀짝) $n \ge 3$이면 $\gcd(-1, n) = 1$이고 $\operatorname{ord}_n(-1) = 2$이며, $\varphi(n) = 2k$인 자연수 $k$가 있다. $n = 1$이거나 $n = 2$이면 $\varphi(n) = 1$이다.

(2)는 $m \ge 2$, $n \ge 2$에서만 말한다. $m = 1$이면 모든 정수를 $1$로 나눈 나머지는 $0$이고 $0 \notin P_1 = \{1\}$이다.
:::

:::english
Let $m$, $n$ be natural numbers. The sets $P_m$, $P_n$, $P_{mn}$ and $\varphi$ are those of the entry on Euler's phi function, the remainder of an integer on division by a natural number is that of the entry on residues modulo $n$, greatest common divisors and coprimality are those of the entry on the greatest common divisor, the Cartesian product $A \times B$ is that of the entry on Cartesian products, the order modulo $n$, $\operatorname{ord}_n$, is that of the entry on the order modulo $n$, and the number of elements $|A|$ is that of the entry on the number of elements. The product $mn$ is a natural number (shown in the proof).

1. (Coprime to a product) For an integer $c$, $\gcd(c, mn) = 1$ exactly when $\gcd(c, m) = 1$ and $\gcd(c, n) = 1$.
2. (The bijection given by remainders) Suppose $\gcd(m, n) = 1$, $m \ge 2$ and $n \ge 2$. If $c \in P_{mn}$, then the remainder $r$ of $c$ on division by $m$ is an element of $P_m$, and the remainder $s$ of $c$ on division by $n$ is an element of $P_n$. The function $\psi : P_{mn} \to P_m \times P_n$ assigning to each $c \in P_{mn}$ the ordered pair $(r, s)$ is a bijection.
3. (Multiplicativity) If $\gcd(m, n) = 1$, then $\varphi(mn) = \varphi(m)\varphi(n)$.
4. (Twice an odd number) If $n$ is odd, then $\gcd(2, n) = 1$, $\varphi(2) = 1$ and $\varphi(2n) = \varphi(n)$.
5. (Parity of $\varphi$) If $n \ge 3$, then $\gcd(-1, n) = 1$, $\operatorname{ord}_n(-1) = 2$, and there is a natural number $k$ with $\varphi(n) = 2k$. If $n = 1$ or $n = 2$, then $\varphi(n) = 1$.

Statement (2) is made only for $m \ge 2$ and $n \ge 2$. If $m = 1$, the remainder of every integer on division by $1$ is $0$, and $0 \notin P_1 = \{1\}$.
:::

## 직관

$m$과 $n$이 서로소이면, $1$ 이상 $mn$ 이하의 정수 $c$는 "$m$으로 나눈 나머지"와 "$n$으로 나눈 나머지"의 짝으로 하나씩 구별됩니다. 중국인의 나머지 정리가 바로 이 말입니다. $c$가 $mn$과 서로소인 것은 $c$가 $m$과도 $n$과도 서로소인 것과 같고((1)), 그것은 두 나머지가 각각 $m$, $n$과 서로소인 것과 같습니다. 그래서 $m$, $n$이 둘 다 $2$ 이상이면 $P_{mn}$의 원소와 $P_m \times P_n$의 순서쌍이 하나씩 짝지어지고((2)), 원소의 개수를 세면 $\varphi(mn) = \varphi(m)\varphi(n)$입니다((3)).

시간표에 비유할 수 있습니다. 요일이 $m$가지, 교시가 $n$가지이고 $m$과 $n$이 서로소이면, 수업을 $1$번부터 차례로 "요일은 번호를 $m$으로 나눈 나머지, 교시는 $n$으로 나눈 나머지"인 칸에 넣을 때 $mn$번까지 모든 칸이 꼭 한 번씩 찹니다. 그 가운데 쓸 수 있는 요일과 쓸 수 있는 교시가 함께 맞는 칸의 수가 $\varphi(m)\varphi(n)$입니다. 서로소라는 가정은 단사와 전사 양쪽에서 중국인의 나머지 정리를 쓸 때 들어가고, 이 가정이 없으면 서로 다른 두 수가 같은 나머지의 짝을 가질 수 있습니다(아래 반례).

$n \ge 3$이면 $-1$은 법 $n$에서 $1$과 합동이 아니고 제곱하면 $1$이므로 위수가 $2$입니다. 위수는 $\varphi(n)$을 나누므로 $\varphi(n)$은 짝수입니다((5)). $n = 1, 2$에서는 $-1 \equiv 1$이어서 이 논법이 쓰이지 않고, 실제로 $\varphi(1) = \varphi(2) = 1$입니다.

## 증명

:::idea
서로소 쪽은 최대공약수의 성질로, 전단사는 단사와 전사를 각각 중국인의 나머지 정리의 유일성과 존재로 보인다. 곱셈성은 전단사로 원소의 개수를 옮긴 것이다.
:::

:::hint
$\gcd(c, m) = 1$이고 $\gcd(c, n) = 1$이면 $\gcd(mn, c) = 1$은 법과 서로소인 수의 성질의 (2)를, $c$가 양수이면 법 $c$에, 음수이면 법 $-c$에 쓰면 나온다. $c = 0$은 따로 본다.
:::

:::hint
전사를 보일 때 중국인의 나머지 정리의 (4)로 얻은 $x$가 $0$이 아님은 $\gcd(0, mn) = mn$으로 확인한다.
:::

:::proof
아래에서 (Z1)–(Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z7)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술의 것이다. 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다. "최대공약수의 (i)–(iv)"는 [[greatest-common-divisor|최대공약수]]의 진술의 (i)–(iv), "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$), "서로소의 ($k$)"는 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 ($k$), "피 함수의 ($k$)"는 [[euler-phi-function|오일러 피 함수]]의 ($k$)이다. 합동의 반사성·대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 1–3이다. 자연수 $k$의 양의 약수 $d$는 $1 \le d \le k$를 만족한다는 것은 소수의 진술에 있다.

$m \ge 1$이고 $n > 0$이므로 (Z3)에 의해 $mn \ge n \ge 1$이고, $mn$은 자연수이다.

**(1)** $\gcd(c, mn) = 1$이라 하자. $mn = m \cdot n$이므로 $m \mid mn$이고 $n \mid mn$이다([[divisibility|나누어떨어짐]]). 위수의 (7)을 법 $mn$, 정수 $x = c$와 약수 $m$에 쓰면 $\gcd(c, m) = 1$이고, 약수 $n$에 쓰면 $\gcd(c, n) = 1$이다.

거꾸로 $\gcd(c, m) = 1$이고 $\gcd(c, n) = 1$이라 하자. $c = 0$이면 최대공약수의 (iv)에 의해 $\gcd(0, m) = m$, $\gcd(0, n) = n$이므로 $m = n = 1$이고 $mn = 1$이며, (iv)에 의해 $\gcd(0, 1) = 1$이다. $c \ne 0$이면 (Z5)에 의해 $c > 0$이거나 $c < 0$이고, $c' = c$($c > 0$일 때) 또는 $c' = -c$($c < 0$일 때, (Z7)에 의해 $-c > 0$)로 두면 $c'$은 자연수이다. 최대공약수의 (iii)과 (ii)에 의해 $\gcd(m, c') = \gcd(c', m) = \gcd(c, m) = 1$이고, 같은 이유로 $\gcd(n, c') = 1$이다. 서로소의 (2)를 법 $c'$과 두 정수 $m$, $n$에 쓰면 $\gcd(mn, c') = 1$이다. 최대공약수의 (ii)와 (iii)에 의해 $\gcd(c, mn) = \gcd(c', mn) = \gcd(mn, c') = 1$이다.

**(2)** $c \in P_{mn}$이라 하자. 피 함수의 정의에 의해 $\gcd(c, mn) = 1$이고, (1)에 의해 $\gcd(c, m) = 1$, $\gcd(c, n) = 1$이다. $m \ge 2$이므로 서로소의 (4)에 의해 $c$를 $m$으로 나눈 나머지 $r$은 $c \equiv r \pmod m$이고 $r \in P_m$이다. 같은 이유로 $c$를 $n$으로 나눈 나머지 $s$는 $c \equiv s \pmod n$이고 $s \in P_n$이다. [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 $r$과 $s$는 $c$마다 하나로 정해지므로 $\psi(c) = (r, s) \in P_m \times P_n$으로 [[function|함수]] $\psi$가 정해진다.

$m \ge 2$이고 $n \ge 1$이므로 (Z3)에 의해 $mn \ge 2n \ge 2$이다(곧 $2n = n + n \ge 1 + 1$, (Z7)).

단사. $c, c' \in P_{mn}$이고 $\psi(c) = \psi(c') = (r, s)$라 하자. 위 문단에 의해 $c \equiv r$, $c' \equiv r \pmod m$이고 $c \equiv s$, $c' \equiv s \pmod n$이다. 곧 $c$와 $c'$은 둘 다 합동식 $x \equiv r \pmod m$, $x \equiv s \pmod n$을 만족하므로, $\gcd(m, n) = 1$이고 [[chinese-remainder-theorem|중국인의 나머지 정리]]의 (2)에 의해 $c \equiv c' \pmod{mn}$이다. $mn \ge 2$이고 $c, c' \in P_{mn}$이므로 서로소의 (5)에 의해 $c = c'$이다.

전사. $(r, s) \in P_m \times P_n$이라 하자. 중국인의 나머지 정리의 (4)에 의해 $x \equiv r \pmod m$, $x \equiv s \pmod n$이고 $0 \le x \le mn - 1$인 정수 $x$가 있다. $r \in P_m$이므로 $\gcd(r, m) = 1$이고, 대칭성에 의해 $r \equiv x \pmod m$이므로 서로소의 (1)에 의해 $\gcd(x, m) = 1$이다. 같은 이유로 $\gcd(x, n) = 1$이고, (1)에 의해 $\gcd(x, mn) = 1$이다. $x = 0$이면 최대공약수의 (iv)에 의해 $\gcd(0, mn) = mn \ge 2 > 1$이어서((Z6)) $\gcd(x, mn) = 1$과 함께 성립할 수 없으므로((Z5)) $x \ne 0$이고, $0 \le x$와 (Z5), (Z1)에 의해 $1 \le x$이다. (L3)과 (Z6)에 의해 $x \le mn - 1 < mn$이다. 따라서 $x \in P_{mn}$이다. $x$를 $m$으로 나눈 나머지 $r'$은 $x \equiv r' \pmod m$이고 $0 \le r' \le m - 1$이다. 피 함수의 (3)에 의해 $P_m \subseteq \{1, \dots, m - 1\}$이므로 $0 \le r \le m - 1$이고, 대칭성과 추이성에 의해 $r' \equiv x \equiv r \pmod m$이므로 서로소의 (5)에 의해 $r' = r$이다. 같은 이유로 $x$를 $n$으로 나눈 나머지는 $s$이다. 따라서 $\psi(x) = (r, s)$이다.

$\psi$는 단사이고 전사이므로 [[injective-surjective-bijective|전단사]]이다.

**(3)** $m = 1$이면 $mn = n$이고 피 함수의 (3)에 의해 $\varphi(1) = 1$이므로 $\varphi(mn) = \varphi(n) = \varphi(1)\varphi(n)$이다. $n = 1$이면 같은 이유로 $\varphi(mn) = \varphi(m) = \varphi(m)\varphi(1)$이다. 이제 $m \ne 1$, $n \ne 1$이라 하자. $m \ge 1$이므로 (Z5)에 의해 $m > 1$이고 (Z1)에 의해 $m \ge 2$이며, 같은 이유로 $n \ge 2$이다. 피 함수의 (1)에 의해 $P_{mn}$은 원소를 $\varphi(mn)$개 갖고, (2)의 $\psi$가 전단사이므로 [[finite-set|유한집합]]의 (F4)에 의해 $P_m \times P_n$도 원소를 $\varphi(mn)$개 갖는다. 한편 [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (1)에 의해 $P_m \times P_n$은 원소를 $|P_m| \cdot |P_n| = \varphi(m)\varphi(n)$개 갖는다. [[number-of-elements-is-unique|원소의 개수]]의 1에 의해 $\varphi(mn) = \varphi(m)\varphi(n)$이다.

**(4)** 먼저 $2$가 소수임을 본다. $2$의 양의 약수 $d$는 $1 \le d \le 2$이고, $d \ne 1$이면 (Z5)에 의해 $1 < d$이므로 (Z1)에 의해 $2 \le d$이고 (L2)에 의해 $d = 2$이다. 따라서 $2$의 양의 약수는 $1$과 $2$뿐이고 $2$는 소수이다. 피 함수의 (4)에 의해 $\varphi(2) = 2 - 1 = 1$이다.

$g = \gcd(2, n)$이라 하자. 최대공약수의 (i)에 의해 $g \ge 1$이고 $g \mid 2$이므로 $g$는 $2$의 양의 약수이고, 위 문단에 의해 $g = 1$이거나 $g = 2$이다. $g = 2$이면 $g \mid n$이므로 $n = 2a$인 정수 $a$가 있어 $n$이 짝수이다. $n$은 홀수이므로 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실(둘 다인 정수는 없다)에 어긋난다. 따라서 $\gcd(2, n) = 1$이다. (3)을 $2$와 $n$에 쓰면 $\varphi(2n) = \varphi(2)\varphi(n) = \varphi(n)$이다.

**(5)** $n = 1$이면 피 함수의 (3)에 의해 $\varphi(1) = 1$이고, $n = 2$이면 (4)의 첫 문단에 의해 $\varphi(2) = 1$이다.

$n \ge 3$이라 하자. $\gcd(1, n)$은 최대공약수의 (i)에 의해 $1$ 이상이고 $1$의 양의 약수이므로 $1$ 이하이다. (L2)에 의해 $\gcd(1, n) = 1$이고, 최대공약수의 (iii)에 의해 $\gcd(-1, n) = \gcd(1, n) = 1$이다. 따라서 $\operatorname{ord}_n(-1)$이 정해진다. $d = \operatorname{ord}_n(-1)$이라 하자.

[[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 지수법칙 (1)의 (i)에 의해 $(-1)^2 = (-1)(-1) = 1$이므로 반사성에 의해 $(-1)^2 \equiv 1 \pmod n$이다. 위수의 (2)에 의해 $d \mid 2$이고, $d$는 자연수이므로 (4)의 첫 문단에 의해 $d = 1$이거나 $d = 2$이다. $d = 1$이면 위수의 (9)에 의해 $-1 \equiv 1 \pmod n$이고, [[congruence-modulo-n|합동]]의 정의에 의해 $-2 = nc$인 정수 $c$가 있다. 그러면 $2 = n \cdot (-c)$이므로 $n$은 $2$의 양의 약수이고 $n \le 2$이다. 이것은 $2 < 3 \le n$, 곧 (Z6)에 의한 $2 < n$과 함께 성립할 수 없다((L1)). 따라서 $d = 2$이다.

위수의 (4)에 의해 $2 \mid \varphi(n)$이므로 $\varphi(n) = 2k$인 정수 $k$가 있다. $k \le 0$이면 (Z2)에 의해 $\varphi(n) = 2k \le 0$이어서 피 함수의 (2)($\varphi(n) \ge 1$)와 함께 성립할 수 없으므로((L1)), (Z5)에 의해 $k > 0$이고 $k$는 자연수이다.
:::

## 예시와 반례

:::example[법 28에서 나머지의 짝]
$m = 4$, $n = 7$로 둡니다. $7$의 양의 약수 $d$는 $1 \le d \le 7$이고, $7 = 2 \cdot 3 + 1 = 3 \cdot 2 + 1 = 4 \cdot 1 + 3 = 5 \cdot 1 + 2 = 6 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2, \dots, 6$은 $7$을 나누지 않습니다. 따라서 $7$은 소수이고 [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(7) = 6$입니다. $4 = 2^2$이므로 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(4) = 2$입니다. $4$와 $7$의 양의 공약수는 $7$의 양의 약수 $1$, $7$ 가운데 $4$를 나누는 것이고 $7 > 4$인 $7$은 $4$의 양의 약수가 아니므로 $\gcd(4, 7) = 1$입니다. (1)에 의해 $c$가 $28$과 서로소인 것은 $4$와 $7$에 각각 서로소일 때이고, 소수의 거듭제곱의 오일러 피 함수의 (1)에 의해 그것은 $2 \nmid c$, $7 \nmid c$일 때, 곧 $c$가 홀수이고 $7$의 배수가 아닐 때입니다. 그래서 $P_{28}$은 $1, 3, 5, 9, 11, 13, 15, 17, 19, 23, 25, 27$입니다. $\psi$는 이 수들을 차례로
$$
\begin{aligned}
&(1, 1), (3, 3), (1, 5), (1, 2), \\
&(3, 4), (1, 6), (3, 1), (1, 3), \\
&(3, 5), (3, 2), (1, 4), (3, 6)
\end{aligned}
$$
으로 보냅니다. $P_4 \times P_7 = \{1, 3\} \times \{1, \dots, 6\}$의 열두 순서쌍이 꼭 한 번씩 나오므로 $\varphi(28) = 12 = 2 \cdot 6$입니다.
:::

:::counterexample[법 9에서 나머지의 짝]
$m = n = 3$이면 $\gcd(3, 3) = 3 \ne 1$입니다. $P_9 = \{1, 2, 4, 5, 7, 8\}$이고, $1$과 $4$는 $3$으로 나눈 나머지가 둘 다 $1$이어서 같은 짝 $(1, 1)$로 갑니다. 그래서 (2)의 단사가 성립하지 않고, 개수도 $\varphi(9) = 6$인데 $\varphi(3)\varphi(3) = 2 \cdot 2 = 4$입니다. 중국인의 나머지 정리의 유일성이 법 $9$에서 쓰이지 않는 것입니다.
:::

## 확인 질문

:::check[$\varphi(98)$은 얼마인가?]
$42$입니다. $98 = 2 \cdot 49$이고 $49 = 2 \cdot 24 + 1$은 홀수이므로 (4)에 의해 $\varphi(98) = \varphi(49)$입니다. $7$의 양의 약수 가운데 $2, \dots, 6$은 [[division-theorem|나눗셈 정리]]로 $7$을 나누지 않으므로($7 = 2 \cdot 3 + 1$ 등) $7$은 소수이고, $49 = 7^2$이므로 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(49) = 7 \cdot 6 = 42$입니다.
:::

:::check[$\varphi(n)$이 홀수인 자연수 $n$은 무엇인가?]
$n = 1$과 $n = 2$뿐입니다. (5)에 의해 $n \ge 3$이면 $\varphi(n) = 2k$로 짝수이므로, [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 홀수가 아닙니다. $n = 1, 2$이면 $\varphi(n) = 1 = 2 \cdot 0 + 1$로 홀수입니다.
:::
