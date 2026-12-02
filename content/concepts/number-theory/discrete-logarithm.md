---
title: 이산로그
title_en: Discrete Logarithm
aliases: [이산 로그, discrete logarithm, discrete log]
kind: definition
field: number-theory
msc: ["11A07", "11Y16"]
level: undergrad
summary: 법 n의 원시근 g가 있으면 U(n)은 [g]가 생성하는 순환군이고, 법 n과 서로소인 정수 x의 이산로그 log_g x를 순환군의 분류의 동형 ℤ_φ(n) → U(n)의 역으로 정해지는 ℤ_φ(n)의 원소로 정의한다. log_g x = [k]인 것은 g의 k제곱이 x와 합동일 때이고, 곱은 합으로, 거듭제곱은 정수배로 옮겨지며, n ≥ 3이면 −1의 이산로그는 φ(n)의 절반의 동치류이다.
requires: [even-and-odd, prime-number, well-ordering-principle, divisibility, integer-cancellation, greatest-common-divisor, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, coprime-to-modulus, euler-phi-function, prime-power-divisors, inverse-function, integers-modulo-n, group, power-in-a-group, cyclic-subgroup, number-groups, group-isomorphism, classification-of-cyclic-groups, group-of-units-modulo-n, order-modulo-n, primitive-root-modulo-n, euler-phi-is-multiplicative]
sources:
  - ref: stein-elementary-number-theory
    loc: "3.2.1절 The Discrete Log Problem, 실수의 log_b 를 되새기는 문단, p.52; Problem 3.2.2 (Discrete Log Problem)와 그 앞 문단, 법 23 의 예, SAGE Example 3.2.3, p.53; Figure 3.2, p.54; 2.5절, SAGE Example 2.5.2, p.40; 2.5.2절, Theorem 2.5.8 의 증명 첫 문장, p.42"
    checked: original
    note: "출처는 이산로그를 정의로 두지 않고 Problem 3.2.2 로 둔다: 유한군 G(예: (Z/pZ)*)와 b ∈ G, b 의 거듭제곱 a 가 주어질 때 bⁿ = a 인 양의 정수 n 을 찾는 문제이다. 출처 p.53 은 이것을 'the analog of computing log_b(a) but where both b and a are elements of a finite group' 이라 적고, p.52 는 실수의 log_b(a) = n 이 정확히 a = bⁿ 일 때라는 것을 되새긴다. 출처의 문제에서 b 는 생성원이 아니어도 되고 n 은 하나로 정해지지 않는다. 이 사이트는 밑을 원시근으로 정하고, 값을 정수가 아니라 ℤ_φ(n) 의 원소, 곧 순환군의 분류 (2)의 동형의 역으로 정의한다. 그러면 값이 하나로 정해지고 (3)의 계산 법칙이 동형이라는 것에서 나온다. 출처 SAGE Example 3.2.3(p.53)과 Figure 3.2(p.54)는 '(minimum) logarithm of a number mod n' 을 법 53 에서 그래프로 그리고, 그 코드(p.54)는 지수 n 을 range(p-1), 곧 0 이상 p − 2 이하에서 잡으므로 그 값은 (2)의 대표 정수 k 와 같다. 출처의 Problem 3.2.2 는 양의 정수 n 을 찾으므로, 그 가운데 가장 작은 것을 고르면 x ≡ 1 일 때 φ(n) 이 되고 (2)의 대표는 0 이다. 기호 log_g 와 이름 '이산로그'는 출처의 'discrete log', 'discrete logarithm' 을 옮긴 것이고, 출처는 기호를 두지 않는다. 예시 '법 14에서 밑 5'는 출처 p.53 이 법 23 에서 5 의 거듭제곱 5¹, 5², 5³, … 을 차례로 구해 5¹² ≡ 18 에서 n = 12 를 얻는 것과 같은 발상(거듭제곱을 차례로 늘어놓아 이산로그를 읽는다)이다. 확인 질문 '$1$은 법 $2$의 원시근이다. 밑이 $1$인 법 $2$의 이산로그는 무엇인가?'에서 1 이 법 2 의 원시근이라는 것은 출처 Theorem 2.5.8 의 증명 첫 문장(p.42, 'since 1 is a primitive root')과 SAGE Example 2.5.2(p.40)가 p = 2 에서 1 을 내는 것과 같다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(일차 합동식의 해의 개수가 출처에 없다는 것을 출처 2.1.1·2.3절 검색으로 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$이 자연수이고 $g$가 [[primitive-root-modulo-n|법 n의 원시근]]이라 하자. $\varphi$는 [[euler-phi-function|오일러 피 함수]], $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]], $\operatorname{ord}_n$은 [[order-modulo-n|법 n에서의 위수]]의 것이고, $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $g^k$($g^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 군의 거듭제곱 $[g]^k$와 정수배 $j \cdot P$는 [[power-in-a-group|군의 거듭제곱]]의 것이다. 이 항목에서는 두 법의 동치류를 함께 쓰므로, 법 $n$의 동치류는 $[x]$로, 법 $\varphi(n)$의 동치류는 $[k]_{\varphi(n)}$으로 쓴다. $\mathbb{Z}_{\varphi(n)}$과 그 덧셈은 [[integers-modulo-n|법 n의 정수]]를 법 $\varphi(n)$에 쓴 것이고, $(\mathbb{Z}_{\varphi(n)}, +)$는 [[number-groups|수로 이루어진 군]]의 (4)의 군이다.

원시근의 (1)에 의해 $U(n) = \langle [g] \rangle$이고, 단원군의 (5)에 의해 $U(n)$은 원소가 $\varphi(n)$개인 유한군이다. [[classification-of-cyclic-groups|순환군의 분류]]의 (2)를 $G = U(n)$과 생성원 $[g]$에 쓰면, 함수 $\bar\gamma : \mathbb{Z}_{\varphi(n)} \to U(n)$으로서 모든 정수 $k$에서 $\bar\gamma([k]_{\varphi(n)}) = [g]^k$인 것이 정확히 하나 있고, $\bar\gamma$는 $(\mathbb{Z}_{\varphi(n)}, +)$에서 $U(n)$으로의 동형사상이다. [[group-isomorphism|군의 동형]]의 (1)에 의해 역함수 $\bar\gamma^{-1} : U(n) \to \mathbb{Z}_{\varphi(n)}$이 있다.

$\gcd(x, n) = 1$인 정수 $x$에 대하여 단원군의 (1)에 의해 $[x] \in U(n)$이다. $\mathbb{Z}_{\varphi(n)}$의 원소
$$\log_g x = \bar\gamma^{-1}([x])$$
를 **밑이 $g$인 $x$의 이산로그**(discrete logarithm of $x$ to the base $g$)라 한다. 값은 정수가 아니라 $\mathbb{Z}_{\varphi(n)}$의 원소이다. 다음이 성립한다. 아래에서 $x$, $y$는 $\gcd(x, n) = 1$, $\gcd(y, n) = 1$인 정수이다.

1. (거듭제곱으로 읽기) 모든 정수 $k$에 대하여 $\log_g x = [k]_{\varphi(n)}$인 것은 정확히 $U(n)$에서 $[g]^k = [x]$일 때이다. $k \ge 0$이면 이것은 정확히 $g^k \equiv x \pmod n$일 때이다.
2. (대표 정수) $0 \le k \le \varphi(n) - 1$이고 $g^k \equiv x \pmod n$인 정수 $k$가 정확히 하나 있고, $\log_g x = [k]_{\varphi(n)}$이다. 이 $k$와 $0$ 이상인 정수 $j$에 대하여, $\log_g x = [j]_{\varphi(n)}$인 것은 정확히 $j \equiv k \pmod{\varphi(n)}$일 때이다.
3. (계산 법칙)
   - (i) $\log_g 1 = [0]_{\varphi(n)}$이고 $\log_g g = [1]_{\varphi(n)}$이다.
   - (ii) $\gcd(xy, n) = 1$이고 $\log_g(xy) = \log_g x + \log_g y$이다. 오른쪽은 $\mathbb{Z}_{\varphi(n)}$의 덧셈이다.
   - (iii) $0$ 이상인 정수 $j$에 대하여 $\gcd(x^j, n) = 1$이고 $\log_g(x^j) = j \cdot \log_g x$이다. 오른쪽은 군 $(\mathbb{Z}_{\varphi(n)}, +)$에서 $\log_g x$의 $j$배이고, $\log_g x = [k]_{\varphi(n)}$이면 $j \cdot \log_g x = [jk]_{\varphi(n)}$이다.
   - (iv) $\log_g x = \log_g y$인 것은 정확히 $x \equiv y \pmod n$일 때이다.
4. ($-1$의 이산로그) $n \ge 3$이면 $\varphi(n) = 2h$인 자연수 $h$가 있고 $\log_g(-1) = [h]_{\varphi(n)}$이다.
5. (법 $1$과 법 $2$) $n = 1$이거나 $n = 2$이면 $\varphi(n) = 1$이고 $\mathbb{Z}_{\varphi(n)} = \{[0]_{\varphi(n)}\}$이어서 $\log_g x = [0]_{\varphi(n)}$이다.
:::

:::english
Let $n$ be a natural number and let $g$ be a primitive root modulo $n$. The function $\varphi$ is Euler's phi function, $U(n)$ is the group of units modulo $n$, and $\operatorname{ord}_n$ is the order modulo $n$; for an integer $k \ge 0$ the integer power $g^k$ ($g^0 = 1$) is that of the entry on prime powers and their divisors. The group power $[g]^k$ and the multiple $j \cdot P$ are those of the entry on powers in a group. Since this entry uses classes for two moduli, a class modulo $n$ is written $[x]$ and a class modulo $\varphi(n)$ is written $[k]_{\varphi(n)}$. The set $\mathbb{Z}_{\varphi(n)}$ and its addition are those of the entry on integers modulo $n$ applied to the modulus $\varphi(n)$, and $(\mathbb{Z}_{\varphi(n)}, +)$ is the group of (4) of the entry on groups of numbers.

By (1) of the entry on primitive roots, $U(n) = \langle [g] \rangle$, and by (5) of the entry on the group of units, $U(n)$ is a finite group with $\varphi(n)$ elements. Applying (2) of the classification of cyclic groups to $G = U(n)$ with generator $[g]$, there is exactly one function $\bar\gamma : \mathbb{Z}_{\varphi(n)} \to U(n)$ with $\bar\gamma([k]_{\varphi(n)}) = [g]^k$ for every integer $k$, and $\bar\gamma$ is an isomorphism from $(\mathbb{Z}_{\varphi(n)}, +)$ to $U(n)$. By (1) of the entry on group isomorphisms, the inverse function $\bar\gamma^{-1} : U(n) \to \mathbb{Z}_{\varphi(n)}$ exists.

For an integer $x$ with $\gcd(x, n) = 1$ we have $[x] \in U(n)$ by (1) of the entry on the group of units. The element
$$\log_g x = \bar\gamma^{-1}([x])$$
of $\mathbb{Z}_{\varphi(n)}$ is called the **discrete logarithm of $x$ to the base $g$**. Its value is an element of $\mathbb{Z}_{\varphi(n)}$, not an integer. The following hold, where $x$, $y$ are integers with $\gcd(x, n) = 1$ and $\gcd(y, n) = 1$.

1. (Reading off a power) For every integer $k$, $\log_g x = [k]_{\varphi(n)}$ exactly when $[g]^k = [x]$ in $U(n)$. If $k \ge 0$, this holds exactly when $g^k \equiv x \pmod n$.
2. (Representative integer) There is exactly one integer $k$ with $0 \le k \le \varphi(n) - 1$ and $g^k \equiv x \pmod n$, and $\log_g x = [k]_{\varphi(n)}$. For this $k$ and an integer $j \ge 0$, $\log_g x = [j]_{\varphi(n)}$ exactly when $j \equiv k \pmod{\varphi(n)}$.
3. (Rules of computation)
   - (i) $\log_g 1 = [0]_{\varphi(n)}$ and $\log_g g = [1]_{\varphi(n)}$.
   - (ii) $\gcd(xy, n) = 1$ and $\log_g(xy) = \log_g x + \log_g y$, where the right side is the addition of $\mathbb{Z}_{\varphi(n)}$.
   - (iii) For an integer $j \ge 0$, $\gcd(x^j, n) = 1$ and $\log_g(x^j) = j \cdot \log_g x$. The right side is the $j$-th multiple of $\log_g x$ in the group $(\mathbb{Z}_{\varphi(n)}, +)$, and if $\log_g x = [k]_{\varphi(n)}$ then $j \cdot \log_g x = [jk]_{\varphi(n)}$.
   - (iv) $\log_g x = \log_g y$ exactly when $x \equiv y \pmod n$.
4. (Discrete logarithm of $-1$) If $n \ge 3$, there is a natural number $h$ with $\varphi(n) = 2h$, and $\log_g(-1) = [h]_{\varphi(n)}$.
5. (Moduli $1$ and $2$) If $n = 1$ or $n = 2$, then $\varphi(n) = 1$ and $\mathbb{Z}_{\varphi(n)} = \{[0]_{\varphi(n)}\}$, so $\log_g x = [0]_{\varphi(n)}$.
:::

## 직관

원시근 $g$가 있으면 법 $n$과 서로소인 모든 수가 $g$의 거듭제곱 $g^0, g^1, \dots, g^{\varphi(n)-1}$ 가운데 꼭 하나와 합동입니다(원시근의 (3)). 이산로그는 그 지수를 읽는 것입니다((2)). 실수에서 $\log_b a$가 $b$를 몇 번 곱해야 $a$가 되는지를 묻는 것과 닮았습니다. 다만 $g^{\varphi(n)} \equiv 1$이어서 지수를 $\varphi(n)$만큼 바꾸어도 같은 수가 나오므로, 지수는 정수 하나가 아니라 법 $\varphi(n)$의 동치류로만 정해집니다. 그래서 값을 $\mathbb{Z}_{\varphi(n)}$의 원소로 둡니다.

시계에 비유할 수 있습니다. 바늘이 한 번에 한 칸씩, 곧 $g$를 한 번씩 곱하며 움직이고 $\varphi(n)$칸을 가면 처음 자리 $1$로 돌아옵니다. $x$의 이산로그는 $1$에서 $x$의 자리까지 몇 칸을 왔는지를 시계의 눈금, 곧 법 $\varphi(n)$으로 읽은 것입니다. 두 수를 곱하는 것은 칸 수를 더하는 것이 되고((3)의 (ii)), $k$제곱은 칸 수를 $k$배하는 것이 됩니다((3)의 (iii)). 이것은 $\bar\gamma^{-1}$이 곱셈을 덧셈으로 옮기는 동형이라는 것을 정수의 말로 적은 것입니다.

정수 하나로 읽은 대표 $k$들끼리는 이 법칙이 맞지 않을 수 있습니다(아래 반례 '법 14에서 대표 정수의 합'). 원시근이 없는 법(예: $8$, $12$)에서는 이산로그를 정의하지 않습니다. 밑 $g$를 바꾸면 값이 달라질 수 있습니다.

:::remark[(1)–(3)의 증명]
아래에서 "원시근의 ($k$)"는 [[primitive-root-modulo-n|법 n의 원시근]]의 ($k$), "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$), "거듭제곱의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($k$)이다. 합동의 반사성·대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 것이다. 원시근의 정의에 의해 $\gcd(g, n) = 1$이다. [[euler-phi-function|오일러 피 함수]]의 (2)에 의해 $\varphi(n)$은 자연수이다.

**(1)** $\bar\gamma^{-1}$은 [[inverse-function|역관계와 역함수]]의 역관계이므로, $P \in \mathbb{Z}_{\varphi(n)}$에 대하여 $\bar\gamma^{-1}([x]) = P$인 것은 정확히 $([x], P) \in \bar\gamma^{-1}$, 곧 $(P, [x]) \in \bar\gamma$일 때이고, 이것은 정확히 $\bar\gamma(P) = [x]$일 때이다. $P = [k]_{\varphi(n)}$으로 두면 $\bar\gamma([k]_{\varphi(n)}) = [g]^k$이므로 첫 문장을 얻는다. $k \ge 0$이면 위수의 (10)에 의해 $[g]^k = [g^k]$이고, $[g^k] = [x]$인 것은 정확히 $g^k \equiv x \pmod n$일 때이다.

**(2)** 원시근의 (3)의 (ii)에 의해 $x \equiv g^k \pmod n$이고 $0 \le k \le \varphi(n) - 1$인 정수 $k$가 정확히 하나 있다. 대칭성에 의해 $x \equiv g^k$인 것과 $g^k \equiv x$인 것은 같으므로 첫 문장의 $k$는 하나뿐이고, (1)에 의해 $\log_g x = [k]_{\varphi(n)}$이다. $0$ 이상인 정수 $j$에 대하여 (1)에 의해 $\log_g x = [j]_{\varphi(n)}$인 것은 정확히 $g^j \equiv x$, 곧 $x \equiv g^j \pmod n$일 때이고, 원시근의 (3)의 (iii)에 의해 이것은 정확히 $j \equiv k \pmod{\varphi(n)}$일 때이다.

**(3)** (i) $1$과 $n$의 공약수는 $1$을 나누므로 [[prime-number|소수]]의 진술에 의해 $1$ 이하이고 $1 \mid 1$, $1 \mid n$이므로 $\gcd(1, n) = 1$이다. 거듭제곱의 $0$제곱의 정의에 의해 $g^0 = 1$이고 반사성에 의해 $g^0 \equiv 1 \pmod n$이므로 (1)에 의해 $\log_g 1 = [0]_{\varphi(n)}$이다. 거듭제곱의 (1)의 (i)에 의해 $g^1 = g$이므로 같은 방법으로 $\log_g g = [1]_{\varphi(n)}$이다.

(ii) [[coprime-to-modulus|법과 서로소인 수의 성질]]의 2에 의해 $\gcd(xy, n) = 1$이다. (2)에 의해 $g^k \equiv x$, $g^l \equiv y \pmod n$이고 $\log_g x = [k]_{\varphi(n)}$, $\log_g y = [l]_{\varphi(n)}$인 $0$ 이상인 정수 $k$, $l$이 있다. [[congruence-arithmetic|합동의 계산]]의 (2)와 거듭제곱의 (1)의 (ii)에 의해 $g^{k+l} = g^k g^l \equiv xy \pmod n$이고, $k + l \ge 0$이므로 (1)에 의해 $\log_g(xy) = [k + l]_{\varphi(n)}$이다. [[integers-modulo-n|법 n의 정수]]의 (2)의 덧셈의 정의에 의해 $[k + l]_{\varphi(n)} = [k]_{\varphi(n)} + [l]_{\varphi(n)} = \log_g x + \log_g y$이다.

(iii) 위수의 (6)에 의해 $\gcd(x^j, n) = 1$이다. (2)에 의해 $g^k \equiv x \pmod n$이고 $\log_g x = [k]_{\varphi(n)}$인 $0$ 이상인 정수 $k$가 있다. $j \ge 1$이면 합동의 계산의 (5)에 의해 $(g^k)^j \equiv x^j \pmod n$이고, $j = 0$이면 $0$제곱의 정의에 의해 양변이 $1$이므로 반사성에 의해 같은 합동이 성립한다. 거듭제곱의 (1)의 (iii)에 의해 $(g^k)^j = g^{kj}$이고 $kj \ge 0$이므로, (1)에 의해 $\log_g(x^j) = [kj]_{\varphi(n)} = [jk]_{\varphi(n)}$이다. [[power-in-a-group|군의 거듭제곱]]의 (7)을 법 $\varphi(n)$에 쓰면 $j \cdot [k]_{\varphi(n)} = [jk]_{\varphi(n)}$이다. 이 등식은 $\log_g x = [k]_{\varphi(n)}$인 모든 정수 $k$에서 성립하므로 진술의 끝 문장도 얻는다.

(iv) [[group-isomorphism|군의 동형]]의 (1)에 의해 $\bar\gamma^{-1}$은 동형사상이므로 동형사상의 정의에 의해 전단사이고, 특히 단사이다. 따라서 $\bar\gamma^{-1}([x]) = \bar\gamma^{-1}([y])$인 것은 정확히 $[x] = [y]$일 때이고, 위수의 (10)의 둘째 문장에 의해 이것은 정확히 $x \equiv y \pmod n$일 때이다.
:::

:::remark[(4)와 (5)의 증명]
**(4)** $n \ge 3$이므로 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (5)에 의해 $\gcd(-1, n) = 1$이고 $\varphi(n) = 2h$인 자연수 $h$가 있다. (2)에 의해 $g^k \equiv -1 \pmod n$이고 $0 \le k \le 2h - 1$인 정수 $k$가 있고 $\log_g(-1) = [k]_{\varphi(n)}$이다. 합동의 계산의 (5)와 거듭제곱의 (1)의 (iii)에 의해 $g^{2k} = (g^k)^2 \equiv (-1)^2 = 1 \pmod n$이다. 원시근의 정의에 의해 $\operatorname{ord}_n(g) = \varphi(n) = 2h$이므로, 위수의 (2)에 의해 $2h \mid 2k$이고 $2k = 2ht$인 정수 $t$가 있다. $2 \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 2에 의해 $k = ht$이다.

아래에서 (Z1), (Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z7), (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술의 것이다. $t < 0$이면 (Z1)에 의해 $t \le -1$이고, $h > 0$이므로 (Z3)에 의해 $k = ht \le -h < 0$이어서 $0 \le k$와 함께 성립하지 않는다((L1)). $t > 1$이면 (Z1)에 의해 $t \ge 2$이고, (Z3)에 의해 $k = ht \ge 2h$이고 (L3)과 (Z6)에 의해 $k > 2h - 1$이어서 $k \le 2h - 1$과 함께 성립하지 않는다. (Z5)에 의해 $0 \le t \le 1$이고, (Z1)과 (L2)에 의해 $t = 0$이거나 $t = 1$이다. $t = 0$이면 $k = 0$이고 $g^0 = 1$이므로 $1 \equiv -1 \pmod n$, 곧 $n \mid 2$이다. 그러면 $n$은 $2$의 양의 약수이므로 소수의 진술에 의해 $n \le 2$인데, 이것은 $n \ge 3$과 함께 성립하지 않는다. 따라서 $t = 1$이고 $k = h$이며, $\log_g(-1) = [h]_{\varphi(n)}$이다.

**(5)** 오일러 피 함수의 곱셈성의 (5)에 의해 $\varphi(n) = 1$이고, 법 n의 정수의 (5)를 법 $1$에 쓰면 $\mathbb{Z}_1 = \{[0]_1\}$이다. $\log_g x$는 $\mathbb{Z}_1$의 원소이므로 $[0]_1$이다.
:::

## 예시와 반례

:::example[법 14에서 밑 5]
$5$의 거듭제곱을 차례로 $14$로 나눈 나머지를 구하면, 앞의 나머지에 $5$를 곱해 다시 나누는 방법으로($25 = 14 + 11$, $55 = 42 + 13$, $65 = 56 + 9$, $45 = 42 + 3$, $15 = 14 + 1$)
$$
\begin{aligned}
&5^0 \equiv 1,\ 5^1 \equiv 5,\ 5^2 \equiv 11, \\
&5^3 \equiv 13,\ 5^4 \equiv 9,\ 5^5 \equiv 3, \\
&5^6 \equiv 1
\end{aligned}
$$
입니다(법 $14$). 각 단계는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (i)과 [[congruence-arithmetic|합동의 계산]]의 (2)입니다. $5^6 - 1 = 14q$인 정수 $q$가 있으므로 $1 = 5 \cdot 5^5 - 14q$이고 $\gcd(5, 14) = 1$입니다. $1 \le k \le 5$에서 나머지 $5, 11, 13, 9, 3$은 $1$이 아니므로 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $5^k \not\equiv 1 \pmod{14}$이고, [[order-modulo-n|법 n에서의 위수]]의 (1)에 의해 $\operatorname{ord}_{14}(5) = 6$입니다.

$1$ 이상 $14$ 이하에서 짝수는 $2$를, $7$은 $7$을 $14$와 공약수로 가지고, 남는 $1, 3, 5, 9, 11, 13$은 $5$의 거듭제곱과 합동이므로 위수의 (6)과 법과 서로소인 수의 성질의 (1)에 의해 $14$와 서로소입니다. 그래서 $\varphi(14) = 6 = \operatorname{ord}_{14}(5)$이고 $5$는 법 $14$의 원시근입니다. 위의 표와 (1)에서
$$
\begin{aligned}
&\log_5 1 = [0]_6,\ \log_5 5 = [1]_6, \\
&\log_5 11 = [2]_6,\ \log_5 13 = [3]_6, \\
&\log_5 9 = [4]_6,\ \log_5 3 = [5]_6
\end{aligned}
$$
입니다. $-1 \equiv 13 \pmod{14}$이므로 (3)의 (iv)에 의해 $\log_5(-1) = \log_5 13 = [3]_6$이고, $\varphi(14) = 2 \cdot 3$이므로 (4)와 맞습니다.
:::

:::counterexample[법 14에서 대표 정수의 합]
위 예시의 표에서 $3$과 $9$의 (2)의 대표 정수는 $5$와 $4$이고, $3 \cdot 9 = 27 = 14 + 13$이므로 $27$의 대표 정수는 $13$의 대표 정수 $3$입니다. 대표 정수의 합 $5 + 4 = 9$는 $27$의 대표 정수 $3$과 같지 않습니다. (3)의 (ii)는 정수의 등식이 아니라 $\mathbb{Z}_6$의 등식 $[5]_6 + [4]_6 = [9]_6 = [3]_6$을 말하고, $9 - 3 = 6$이므로 이것은 맞습니다. 이산로그의 계산은 법 $\varphi(n)$으로 해야 합니다.
:::

## 확인 질문

:::check[$\varphi(n) = 6$이고 $\log_g x = [3]_6$, $\log_g y = [5]_6$일 때 $\log_g(x^2 y)$는 무엇인가?]
$[5]_6$입니다. (3)의 (iii)에 의해 $\gcd(x^2, n) = 1$이고 $\log_g(x^2) = [2 \cdot 3]_6 = [6]_6$이며, (3)의 (ii)에 의해 $\log_g(x^2 y) = [6]_6 + [5]_6 = [11]_6$입니다. $11 - 5 = 6$이므로 $[11]_6 = [5]_6$입니다.
:::

:::check[$1$은 법 $2$의 원시근이다. 밑이 $1$인 법 $2$의 이산로그는 무엇인가?]
홀수 $x$마다 $\log_1 x = [0]_1$입니다. [[primitive-root-modulo-n|법 n의 원시근]]의 (5)에 의해 법 $2$의 원시근은 정확히 홀수이므로 $1$은 원시근이고, 법 $2$와 서로소인 정수도 정확히 홀수입니다. (5)에 의해 $\varphi(2) = 1$이고 $\mathbb{Z}_1 = \{[0]_1\}$이므로 값은 $[0]_1$뿐입니다. (2)와도 맞습니다. $0 \le k \le 0$인 정수는 $k = 0$뿐이고, 홀수 $x$에 대하여 $x - 1$은 짝수이므로 $1^0 = 1 \equiv x \pmod 2$입니다.
:::
