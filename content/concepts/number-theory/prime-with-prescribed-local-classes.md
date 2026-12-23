---
title: 유한 개의 소수에서 종류를 정한 정수
title_en: Integers with Prescribed Classes at Finitely Many Primes
aliases: [종류를 정한 정수, 같은 종류의 p진수, 종류를 정하는 소수, prime with prescribed local classes, integers with prescribed square classes]
kind: theorem
field: number-theory
msc: ["11E08", "11N13", "11A07"]
level: undergrad
summary: "0 이 아닌 두 p진수의 비가 제곱이면 두 수를 같은 종류라 한다. 2 를 포함한 유한 개의 소수마다 0 이 아닌 정수를 목표로 주고 부호를 정하면, 그 소수들의 거듭제곱의 곱에 새로운 소수 하나를 곱한 정수로서 정한 부호를 갖고 주어진 소수마다 목표와 같은 종류인 것이 있다. 새로운 소수는 중국인의 나머지 정리와 디리클레 정리로 찾는다."
requires: [prime-number, well-ordering-principle, divisibility, euclids-lemma, prime-factorization-exists, prime-power-divisors, finite-product, finite-product-of-products, greatest-common-divisor, coprime-to-modulus, congruence-modulo-n, congruence-arithmetic, inverse-modulo-n, chinese-remainder-theorem, quadratic-residue, equivalence-relation, mathematical-induction, absolute-value, exponent-of-a-prime-in-a-rational-number, p-adic-numbers, p-adic-integers, squares-in-p-adic-numbers, squares-in-2-adic-numbers, dirichlet-theorem-on-primes-in-arithmetic-progressions]
proof: full
sources:
  - ref: hasse-principle-blueprint
    loc: "Approximation and Existence Theorem 절, thm:approximation 과 증명, blueprint/src/hilbert_symbol.tex:396–422; thm:existence 와 증명, blueprint/src/hilbert_symbol.tex:425–496"
    checked: original
    note: "출처의 thm:existence 는 유한 개의 유리수와의 힐베르트 기호의 값을 미리 정하고 그 값을 갖는 유리수를 찾는 정리이다. 증명은 주어진 소수들의 곱을 법으로 하는 등차수열에서 새로운 소수 p 를 하나 잡아 곱하고(459–467줄), 제곱이라는 것은 법 ℓ 과 법 8 의 합동으로 확인하며(471–474줄), 일반적인 경우는 thm:approximation 의 유리수 x′ 을 먼저 잡고 'x'/x_v is a square' 가 되게 한다(486–488줄). (2)는 이 두 단계를 합쳐, 힐베르트 기호를 쓰지 않고 합동식 하나로 소수를 잡아 비가 제곱이라는 것까지 얻는다. 출처의 thm:approximation 은 유리수를 근사하는 정리라 (2)와 진술이 다르다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.1절 The local-global-principle of Minkowski and Hasse, Theorem 6.1 의 증명 가운데 약한 근사 정리의 진술(p.74)과 n > 4 인 단계(p.74–75)"
    checked: original
    note: "출처의 증명은 유한 개의 소수마다 정한 p진수 c_v 에 가까운 유리수 c 를 'weak approximation theorem' 으로 찾고, 충분히 가까우면 c 가 c_v 에 제곱을 곱한 수라는 것을 쓴다. 유한 개의 곳에서 종류를 맞춘 유리수를 찾는다는 점이 (4)와 같다. 출처의 방법은 다른 소수에서 c 의 지수가 어떻게 되는지를 말하지 않고, (3)은 소수 하나만 남는다는 것까지 말한다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "exists_rat_local_squares, HasseMinkowski/HilbertSymbol/Existence.lean:718–821; exists_rat_hilbertSym, 884–1089"
    checked: original
    note: "exists_rat_local_squares 는 유한 개의 소수에서 정한 p진수와의 비가 제곱이고 부호도 정한 대로인 유리수가 있다는 진술이다. (4)와 같은 결론이고, 근사 정리로 얻으며 다른 소수에서의 지수는 진술에 없다. exists_rat_hilbertSym 은 힐베르트 기호의 값을 미리 정한 유리수의 존재이고, 증명 끝에서 디리클레 정리로 법 M 의 합동식을 만족하는 큰 소수 하나를 잡는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$, $p$진수에서 $p$의 지수, 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, $\widehat{\mathbb{Z}}_p^{\times}$는 [[p-adic-integers|p진 정수환]]의 것이다. $0$이 아닌 유리수에서 $p$의 지수는 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 것이고, 정수의 거듭제곱은 $a^0 = 1$까지 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다.

**같은 종류.** $0$이 아닌 $x, x' \in \mathbb{Q}_p$가 **$\mathbb{Q}_p$에서 같은 종류**(same class in $\mathbb{Q}_p$)인 것은 정확히 $x' = xy^2$인 $y \in \mathbb{Q}_p$가 있을 때이다.

1. (종류의 대표)
   - (i) "$\mathbb{Q}_p$에서 같은 종류"는 $0$이 아닌 $p$진수 전체의 집합 위의 [[equivalence-relation|동치관계]]이다.
   - (ii) $p$가 홀수이면 법 $p$의 [[quadratic-residue|이차비잉여]]인 자연수가 있다. 그 가운데 가장 작은 것을 $\varepsilon_p$라 하자. $p$가 홀수이면 네 정수 $1$, $\varepsilon_p$, $p$, $\varepsilon_p p$를, $p = 2$이면 여덟 정수 $1$, $-1$, $5$, $-5$, $2$, $-2$, $10$, $-10$을 $p$의 **대표**라 하자. $0$이 아닌 $x \in \mathbb{Q}_p$마다, $\mathbb{Q}_p$에서 $x$와 같은 종류인 $p$의 대표가 정확히 하나 있다. 모든 대표에서 $p$의 지수는 $0$이거나 $1$이다.

아래에서 $s$는 자연수이고 $p_1, \dots, p_s$는 서로 다른 소수의 열이며 $p_1 = 2$이다. $\sigma$는 $1$이거나 $-1$이다.

2. (종류를 정한 정수) $e_1, \dots, e_s$가 $0$이 아닌 정수의 열이고, $1 \le i \le s$인 $i$마다 $k_i$가 $e_i$에서 $p_i$의 지수라 하자. 모든 실수 $y$에 대하여, $y < \ell$이고 $p_1, \dots, p_s$ 어느 것과도 다른 소수 $\ell$이 있어, 정수
   $$
   e = \sigma\, p_1^{k_1} p_2^{k_2} \cdots p_s^{k_s}\, \ell
   $$
   이 $1 \le i \le s$인 모든 $i$에서 $e_i$와 $\mathbb{Q}_{p_i}$에서 같은 종류이다.
3. (부호와 지수) $k_1, \dots, k_s$가 $0$ 이상인 정수이고, $\ell$이 $p_1, \dots, p_s$ 어느 것과도 다른 소수이며, $e = \sigma\, p_1^{k_1} \cdots p_s^{k_s}\, \ell$이라 하자.
   - (i) $\sigma = 1$이면 $e > 0$이고 $\sigma = -1$이면 $e < 0$이다.
   - (ii) $e$에서 $p_i$의 지수는 $k_i$이고 $\ell$의 지수는 $1$이다. $p_1, \dots, p_s, \ell$ 어느 것과도 다른 소수 $p$에 대하여 $e$에서 $p$의 지수는 $0$이고, $e \in \widehat{\mathbb{Z}}_p^{\times}$이다.
4. ($p$진수인 목표) $1 \le i \le s$인 $i$마다 $0$이 아닌 $x_i \in \mathbb{Q}_{p_i}$가 주어졌다고 하자. 모든 실수 $y$에 대하여, $0$이거나 $1$인 정수의 열 $k_1, \dots, k_s$와, $y < \ell$이고 $p_1, \dots, p_s$ 어느 것과도 다른 소수 $\ell$이 있어, $e = \sigma\, p_1^{k_1} \cdots p_s^{k_s}\, \ell$이 모든 $i$에서 $x_i$와 $\mathbb{Q}_{p_i}$에서 같은 종류이다.
:::

:::english
Let $p$ be a prime. The field $\mathbb{Q}_p$ of $p$-adic numbers, the exponent of $p$ in a $p$-adic number, and the convention for reading rational numbers as elements of $\mathbb{Q}_p$ are those of the entry on $p$-adic numbers, and $\widehat{\mathbb{Z}}_p^{\times}$ is that of the entry on $p$-adic integers. The exponent of $p$ in a nonzero rational number is that of the entry on the exponent of a prime in a rational number, and powers of integers, including $a^0 = 1$, are those of the entry on prime powers and their divisors.

Nonzero elements $x, x' \in \mathbb{Q}_p$ are of the **same class in $\mathbb{Q}_p$** if and only if there is $y \in \mathbb{Q}_p$ with $x' = xy^2$.

1. (Representatives of the classes)
   - (i) Being of the same class in $\mathbb{Q}_p$ is an equivalence relation on the set of all nonzero $p$-adic numbers.
   - (ii) If $p$ is odd, there is a natural number that is a quadratic nonresidue modulo $p$. Let $\varepsilon_p$ be the least such number. Call the four integers $1$, $\varepsilon_p$, $p$, $\varepsilon_p p$ for odd $p$, and the eight integers $1$, $-1$, $5$, $-5$, $2$, $-2$, $10$, $-10$ for $p = 2$, the **representatives** for $p$. For every nonzero $x \in \mathbb{Q}_p$ there is exactly one representative for $p$ of the same class as $x$ in $\mathbb{Q}_p$. In every representative the exponent of $p$ is $0$ or $1$.

Below, $s$ is a natural number and $p_1, \dots, p_s$ is a list of distinct primes with $p_1 = 2$. The number $\sigma$ is $1$ or $-1$.

2. (Integers with prescribed classes) Let $e_1, \dots, e_s$ be a list of nonzero integers, and for each $i$ with $1 \le i \le s$ let $k_i$ be the exponent of $p_i$ in $e_i$. For every real number $y$ there is a prime $\ell$ with $y < \ell$, different from each of $p_1, \dots, p_s$, such that the integer
   $$
   e = \sigma\, p_1^{k_1} p_2^{k_2} \cdots p_s^{k_s}\, \ell
   $$
   is of the same class as $e_i$ in $\mathbb{Q}_{p_i}$ for every $i$ with $1 \le i \le s$.
3. (Sign and exponents) Let $k_1, \dots, k_s$ be nonnegative integers, let $\ell$ be a prime different from each of $p_1, \dots, p_s$, and let $e = \sigma\, p_1^{k_1} \cdots p_s^{k_s}\, \ell$.
   - (i) If $\sigma = 1$ then $e > 0$, and if $\sigma = -1$ then $e < 0$.
   - (ii) The exponent of $p_i$ in $e$ is $k_i$, and the exponent of $\ell$ is $1$. For every prime $p$ different from each of $p_1, \dots, p_s, \ell$, the exponent of $p$ in $e$ is $0$, and $e \in \widehat{\mathbb{Z}}_p^{\times}$.
4. ($p$-adic targets) For each $i$ with $1 \le i \le s$ let a nonzero $x_i \in \mathbb{Q}_{p_i}$ be given. For every real number $y$ there are a list $k_1, \dots, k_s$ of integers, each $0$ or $1$, and a prime $\ell$ with $y < \ell$, different from each of $p_1, \dots, p_s$, such that $e = \sigma\, p_1^{k_1} \cdots p_s^{k_s}\, \ell$ is of the same class as $x_i$ in $\mathbb{Q}_{p_i}$ for every $i$.
:::

## 직관

부호가 양수이고, $\mathbb{Q}_2$에서는 $5$와, $\mathbb{Q}_3$에서는 $2$와 제곱을 곱한 만큼만 다른 정수가 있을까요? 소수마다 따로 물으면 쉬운 물음입니다. 어려운 점은 정수 하나로 모든 조건을 한꺼번에 맞추어야 한다는 것입니다.

$0$이 아닌 $p$진수는 $p$의 거듭제곱과 가역원의 곱입니다. 종류를 맞추려면 두 가지를 맞추면 됩니다. 하나는 $p$의 지수이고, 하나는 가역원을 $p$로 나눈 나머지($p = 2$이면 $8$로 나눈 나머지)입니다. 지수는 $p_1^{k_1} \cdots p_s^{k_s}$을 곱하면 바로 맞습니다. 나머지는 아직 맞지 않는데, 이미 곱한 소수들로는 더 손댈 데가 없습니다. 그래서 새로운 소수 $\ell$을 하나 더 곱합니다. $\ell$이 만족해야 할 조건은 $p_i$마다 합동식 하나씩이고, 중국인의 나머지 정리로 합동식 하나로 묶을 수 있습니다. 그 합동식을 만족하는 소수가 있다는 것이 디리클레 정리입니다.

치르는 값은 $\ell$ 하나입니다. $p_1, \dots, p_s$와 $\ell$을 뺀 모든 소수에서 $e$는 가역원입니다. $\mathbb{Q}_{\ell}$에서 $e$가 어떤 종류인지는 이 정리가 정해 주지 않습니다. 그것까지 알아야 한다면 다른 근거가 있어야 합니다.

$2$를 늘 목록에 넣은 것은 (2)의 $m = 8p_2 \cdots p_s$ 꼴을 한 가지로 적기 위해서입니다. $2$에서 바라는 것이 없으면 $e_1 = 1$처럼 아무 목표나 주면 됩니다.

## 증명

:::idea
$e_i = p_i^{k_i}u_i$로 쓰고 $P = p_1^{k_1} \cdots p_s^{k_s}$에서 $p_i$의 거듭제곱을 뺀 나머지를 $P_i$라 한다. $\sigma P_i \ell$이 $u_i$와 법 $p_i$($p_i = 2$이면 법 $8$)로 합동이면 $e/e_i$가 $1$에 가까워 제곱이 된다. 이 합동식들을 만족하는 정수 $r$을 귀납으로 찾고 $r$과 합동인 소수 $\ell$을 잡는다.
:::

:::hint
$e$와 $e_i$에서 $p_i$의 지수가 같으므로 $e/e_i$는 $p_i$진 가역원입니다. 이것이 제곱이려면 무엇과 합동이면 충분합니까?
:::

:::hint
$\sigma P_i r \equiv u_i$를 푸는 $r$은 법 $p_i$의 역원으로 바로 나옵니다. 여러 합동식은 [[chinese-remainder-theorem|중국인의 나머지 정리]]로 하나씩 붙입니다.
:::

:::hint
디리클레 정리를 쓰려면 $r$이 법과 서로소여야 합니다. $p_i \mid r$이면 $u_i$는 어떻게 됩니까?
:::

:::proof
**(1)의 증명.** (i) $x = x \cdot 1^2$이다. $x' = xy^2$이면 $x' \ne 0$이므로 $y \ne 0$이고 $x = x'(y^{-1})^2$이다. $x' = xy^2$이고 $x'' = x'z^2$이면 $x'' = x(yz)^2$이다.

(ii) $p$가 홀수이면 [[quadratic-residue|이차잉여]]의 (6)의 (iii)에 의해 $\{1, \dots, p - 1\}$ 안에 법 $p$의 이차비잉여가 있다. 따라서 그런 자연수 가운데 가장 작은 $\varepsilon_p$가 있고([[well-ordering-principle|정렬 원리]]), 이차비잉여의 정의에 의해 $p \nmid \varepsilon_p$이다. $x$와 같은 종류인 대표가 정확히 하나라는 것은 $p$가 홀수이면 $\varepsilon = \varepsilon_p$로 둔 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (3)이고, $p = 2$이면 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (5)이다. 대표에서 $p$의 지수는 홀수인 $p$에서 차례로 $0$, $0$, $1$, $1$이고, $p = 2$에서는 $1$, $-1$, $5$, $-5$에서 $0$, $2$, $-2$, $10$, $-10$에서 $1$이다.

**(2)의 증명.** 첫째, 기호를 정한다. $1 \le i \le s$인 $i$마다 $u_i = e_i/p_i^{k_i}$라 하자. [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (1)의 (iii)에 의해 $k_i \ge 0$이고 $p_i^{k_i} \mid e_i$이므로 $u_i$는 정수이고, $p_i^{k_i + 1} \nmid e_i$이므로 $p_i \nmid u_i$이다. $P = p_1^{k_1} \cdots p_s^{k_s}$라 하고, 이 곱에서 $i$번째 인수를 $1$로 바꾼 [[finite-product|유한 곱]]을 $P_i$라 하자. $i$번째 자리가 $p_i^{k_i}$이고 나머지 자리가 $1$인 열의 곱은 $p_i^{k_i}$이므로, [[finite-product-of-products|항끼리 곱한 열의 곱]]의 (1)에 의해 $P = p_i^{k_i}P_i$이다. $p_i \mid P_i$라 하면 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p_i$는 $1$을 나누거나, $j \ne i$이고 $k_j \ge 1$인 어떤 $j$의 $p_j^{k_j}$를 나눈다. 뒤의 경우 다시 유클리드 보조정리에 의해 $p_i \mid p_j$이고 $p_j$가 소수이므로 $p_i = p_j$이다. 둘 다 불가능하므로 $p_i \nmid P_i$이다.

$m_1 = 8$이라 하고 $i \ge 2$이면 $m_i = p_i$라 하자. $m_i$는 $p_i$의 거듭제곱이다.

둘째, 다음을 $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 증명한다. $1 \le j \le s$인 $j$마다, $1 \le i \le j$인 모든 $i$에서
$$
\sigma P_i\, r \equiv u_i \pmod{m_i}
$$
인 정수 $r$이 있다.

$1 \le i \le s$이면 $p_i \nmid \sigma P_i$이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(\sigma P_i, m_i) = 1$이다. [[inverse-modulo-n|법 n에 대한 역원]]의 (1)에 의해 $\sigma P_i v \equiv 1 \pmod{m_i}$인 정수 $v$가 있고, $vu_i$는 $i$번째 합동식을 만족한다. $j = 1$이면 $i = 1$인 이 정수로 된다. $j < s$이고 $r$이 $j$에 대한 정수라 하자. $j + 1$번째 합동식을 만족하는 정수 $w$를 위와 같이 잡는다. $i \le j$이면 $p_i \ne p_{j+1}$이므로 $p_{j+1} \nmid m_i$이고(유클리드 보조정리), $\gcd(m_i, m_{j+1}) = 1$이다. [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (3)에 의해 $\gcd(m_1 \cdots m_j, m_{j+1}) = 1$이다. [[chinese-remainder-theorem|중국인의 나머지 정리]]의 (1)에 의해
$$
\begin{aligned}
r' &\equiv r \pmod{m_1 \cdots m_j}, \\
r' &\equiv w \pmod{m_{j+1}}
\end{aligned}
$$
인 정수 $r'$이 있다. $i \le j$이면 $m_i \mid m_1 \cdots m_j$이므로 $r' \equiv r \pmod{m_i}$이다. 따라서 $r'$은 $i \le j + 1$인 모든 합동식을 만족한다.

셋째, 소수 $\ell$을 잡는다. $r$을 $j = s$에서 얻은 정수라 하고 $m = m_1 \cdots m_s$라 하자. $\gcd(r, m) = 1$이다. 아니라면 [[prime-factorization-exists|소인수분해의 존재]]에 의해 $\gcd(r, m)$을 나누는 소수 $q$가 있다. $q \mid m$이므로 유클리드 보조정리에 의해 $q$는 어떤 $m_i$를 나누고, 따라서 $q = p_i$이다. 그러면 $p_i \mid r$이고 $p_i \mid m_i$이므로 $\sigma P_i r \equiv u_i \pmod{m_i}$에서 $p_i \mid u_i$이다. 이것은 $p_i \nmid u_i$에 어긋난다.

[[dirichlet-theorem-on-primes-in-arithmetic-progressions|디리클레 정리]]의 (1)을 법 $m$과 $r$, 실수 $|y| + p_1 \cdots p_s$에 써서
$$
\begin{gathered}
|y| + p_1 \cdots p_s < \ell, \\
\ell \equiv r \pmod m
\end{gathered}
$$
인 소수 $\ell$을 얻는다. $y \le |y| < \ell$이고, 유한 곱의 (P5)에 의해 모든 $i$에서 $p_i \le p_1 \cdots p_s < \ell$이다.

넷째, 종류를 확인한다. $e = \sigma P\ell$이고 $1 \le i \le s$라 하자. $w_i = \sigma P_i \ell$이라 하면 $e = p_i^{k_i}w_i$이고 $e_i = p_i^{k_i}u_i$이므로 $e = e_i \cdot (w_i/u_i)$이다. $m_i \mid m$이므로 $\ell \equiv r \pmod{m_i}$이고
$$
w_i \equiv \sigma P_i r \equiv u_i \pmod{m_i}
$$
이다. $\mathbb{Q}_{p_i}$에서 $u_i$는 가역원이고([[p-adic-integers|p진 정수환]]의 (2)의 (iv)) $w_i$는 정수이므로 $w_i/u_i \in \widehat{\mathbb{Z}}_{p_i}$이다. 위의 합동식의 양쪽에 $u_i^{-1}$을 곱하면 그 항목의 (4)의 (i), (ii)에 의해 $w_i/u_i \equiv 1 \pmod{m_i}$이다. $i \ge 2$이면 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (1)의 (ii)에 의해, $i = 1$이면 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (1)의 (i)에서 $k = 0$인 경우에 의해, $w_i/u_i = t^2$인 $t \in \mathbb{Q}_{p_i}$가 있다. $e = e_i t^2$이므로 $e$는 $e_i$와 $\mathbb{Q}_{p_i}$에서 같은 종류이다.

**(3)의 증명.** (i) $p_1^{k_1}, \dots, p_s^{k_s}$과 $\ell$은 자연수이므로 $p_1^{k_1} \cdots p_s^{k_s}\, \ell > 0$이다.

(ii) (2)의 증명의 첫째 부분에서와 같이 $e = p_i^{k_i} \cdot \sigma P_i \ell$이고 $p_i \nmid P_i$이다. $p_i \ne \ell$이므로 $p_i \nmid \ell$이고, 유클리드 보조정리에 의해 $p_i \nmid \sigma P_i \ell$이다. 따라서 $e$에서 $p_i$의 지수는 $k_i$이다([[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (2)의 (i)). 소수 $q$가 $p_1, \dots, p_s$ 어느 것과도 다르면 유클리드 보조정리에 의해 $q \nmid p_1^{k_1} \cdots p_s^{k_s}$이다. $q = \ell$로 두면 $e = \ell \cdot \sigma p_1^{k_1} \cdots p_s^{k_s}$에서 $\ell$의 지수는 $1$이다. $q = p \ne \ell$이면 $p \nmid \ell$이기도 하므로 $p \nmid e$이다. 따라서 $e$에서 $p$의 지수는 $0$이고, [[p-adic-integers|p진 정수환]]의 (2)의 (iv)에 의해 $e \in \widehat{\mathbb{Z}}_p^{\times}$이다.

**(4)의 증명.** $1 \le i \le s$인 $i$마다 $e_i$를 $\mathbb{Q}_{p_i}$에서 $x_i$와 같은 종류인 $p_i$의 대표로 정한다. (1)의 (ii)에 의해 그런 대표는 하나뿐이고 $0$이 아닌 정수이며, $e_i$에서 $p_i$의 지수 $k_i$는 $0$이거나 $1$이다. 이 열 $e_1, \dots, e_s$에 (2)를 쓰면 소수 $\ell$이 있어 $e$가 모든 $i$에서 $e_i$와 $\mathbb{Q}_{p_i}$에서 같은 종류이다. (1)의 (i)에 의해 $e$는 $x_i$와도 같은 종류이다.
:::

## 예시와 반례

:::example[두 소수와 음의 부호]
$p_1 = 2$, $p_2 = 3$이고 목표가 $e_1 = 5$, $e_2 = 3$이며 부호는 $\sigma = -1$이라 합시다. 지수는 $k_1 = 0$, $k_2 = 1$이므로 $e = -3\ell$ 꼴을 찾습니다. $P_1 = 3$, $u_1 = 5$에서 $-3\ell \equiv 5 \pmod 8$이고, $P_2 = 1$, $u_2 = 1$에서 $-\ell \equiv 1 \pmod 3$입니다. 두 식은 $\ell \equiv 1 \pmod 8$과 $\ell \equiv 2 \pmod 3$이고, 합치면 $\ell \equiv 17 \pmod{24}$입니다. $17$이 소수이므로([[quadratic-residue|이차잉여]]의 (8)) $\ell = 17$, $e = -51$로 됩니다.

확인해 봅시다. $5 \cdot (-51) = -255$이고 $-255 \equiv 1 \pmod 8$이므로 $-255$는 $\mathbb{Q}_2$의 제곱입니다. $-51/3 = -17$이고 $-17 \equiv 1 \pmod 3$이므로 $-17$은 $\mathbb{Q}_3$의 제곱입니다. $\ell$을 더 크게 하고 싶으면 $41$, $89$를 써도 됩니다.
:::

:::example[2 하나만 있을 때]
$s = 1$이고 $e_1 = 1$이면 $\mathbb{Q}_2$의 제곱인 정수를 찾는 것입니다. $\sigma = 1$이면 조건은 $\ell \equiv 1 \pmod 8$이고 $e = 17$이 됩니다. $\sigma = -1$이면 $-\ell \equiv 1 \pmod 8$이고 $e = -7$이 됩니다. 음수인 $-7$이 $\mathbb{Q}_2$에서는 제곱입니다.
:::

:::counterexample[새로운 소수 없이 2 와 3 만으로 맞추기]
$p_1 = 2$, $p_2 = 3$, 목표 $e_1 = 1$, $e_2 = 2$, 부호 $\sigma = 1$을 생각합시다. $\ell$을 곱하지 않고 $e = 2^a 3^b$ 꼴에서 찾으면 없습니다. $\mathbb{Q}_2$에서 $1$과 같은 종류이려면 $a$가 짝수여야 하고, $\mathbb{Q}_3$에서 $2$와 같은 종류이려면 $b$가 짝수여야 합니다. 그러면 $e$는 정수의 제곱이라 $\mathbb{Q}_3$에서 $1$과 같은 종류인데, $2$는 법 $3$의 이차비잉여이므로 $1$과 다른 종류입니다. $\ell = 17$을 곱하면 됩니다. $17 \equiv 1 \pmod 8$이고 $17 \equiv 2 \pmod 3$입니다.
:::

:::counterexample[모든 소수에서 한꺼번에 종류를 정하기]
모든 소수 $p$에서 $1$과 같은 종류이면서 음수인 유리수는 없습니다. $e$가 그런 수라면 모든 $\mathbb{Q}_p$에서 $e$가 제곱이므로 $e$에서, 따라서 $-e$에서도 모든 소수의 지수가 짝수입니다. $-e$는 양의 유리수이므로 $-e = y^2$인 유리수 $y$가 있습니다([[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (6)의 (ii)). 그러면 $\mathbb{Q}_2$에서 $-1 = e/y^2$이 제곱인데, $-1 \not\equiv 1 \pmod 8$이므로 그렇지 않습니다. (2)에서 소수를 유한 개로 한정하고 $\ell$에서의 종류를 말하지 않은 것은 이 때문입니다.
:::

## 확인 질문

:::check[양의 정수 가운데 $\mathbb{Q}_2$에서 $2$와, $\mathbb{Q}_5$에서 $10$과 같은 종류인 것을 (2)의 방법으로 하나 찾으세요.]
$k_1 = 1$, $k_2 = 1$이므로 $e = 10\ell$입니다. $\mathbb{Q}_2$의 조건은 $P_1 = 5$, $u_1 = 1$에서 $5\ell \equiv 1 \pmod 8$, 곧 $\ell \equiv 5 \pmod 8$입니다. $\mathbb{Q}_5$의 조건은 $P_2 = 2$, $u_2 = 2$에서 $2\ell \equiv 2 \pmod 5$, 곧 $\ell \equiv 1 \pmod 5$입니다. 합치면 $\ell \equiv 21 \pmod{40}$입니다. $21 = 3 \cdot 7$은 소수가 아니므로 다음 수 $61$을 봅니다. $8^2 > 61$이고 $2, 3, \dots, 7$은 $61$을 나누지 않으므로 $61$은 소수입니다. $e = 610$입니다.
:::

:::check[$\mathbb{Q}_3$과 $\mathbb{Q}_7$에서만 종류를 정하고 싶습니다. $2$가 목록에 없는데 (2)를 어떻게 씁니까?]
$2$를 목록의 첫째에 넣고 $e_1 = 1$로 둡니다. $\mathbb{Q}_2$에서 종류가 $1$이라는 조건이 하나 더 붙지만, 바라던 두 조건은 그대로 성립합니다. $k_1 = 0$이므로 $e$에 $2$가 곱해지지도 않습니다.
:::
