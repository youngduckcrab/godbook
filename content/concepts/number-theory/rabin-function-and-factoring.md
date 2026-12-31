---
title: 라빈 함수와 소인수분해
title_en: The Rabin Function and Factoring
aliases: [라빈 함수, 라빈 암호, 제곱근 구하기와 인수분해, 법 pq 의 제곱 함수, Rabin function, Rabin cryptosystem, square roots and factoring]
kind: theorem
field: number-theory
msc: ["11Y05", "94A60", "11A07"]
level: undergrad
summary: 서로 다른 두 홀수인 소수의 곱 N 을 법으로 제곱하는 함수를 다룬다. 고르게 고른 단원의 제곱에서 제곱근을 δ 의 확률로 찾는 방법은 어떤 것이든 N 의 인수를 δ/2 의 확률로 찾아 준다는 것을 증명하고, 거꾸로 두 소수를 알면 제곱근을 구할 수 있음을 보인다. 두 소수가 모두 4 로 나누어 3 이 남으면 제곱은 이차잉여들의 순열이다.
requires: [prime-number, greatest-common-divisor, prime-power-divisors, congruence-modulo-n, chinese-remainder-theorem, integers-modulo-n, group-of-units-modulo-n, group, euler-phi-function, euler-phi-is-multiplicative, quadratic-residue, euler-criterion, legendre-symbol, legendre-symbol-of-minus-one, square-roots-modulo-n, congruence-of-squares-factoring, discrete-probability-space, uniform-distribution, product-probability-space, sum-over-a-finite-set, laws-of-exponents-for-integers, injective-surjective-bijective]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "19.1절 The Quadratic Residuosity Problem, pp. 129–131, Theorem 79 (p. 130)"
    checked: original
    note: "출처는 단원의 제곱이 제곱근을 넷 갖고 이차잉여가 (p − 1)(q − 1)/4 개라는 것을 중국인의 나머지 정리로 보이고, 제곱근을 찾는 알고리즘에서 N 을 인수분해하는 알고리즘을 만든다(Theorem 79). 출처의 이차잉여는 법 N 의 제곱인 단원이다. 이 항목은 소수가 아닌 법에서는 그 말을 쓰지 않고 집합 Q 로 쓴다. 출처는 실행 시간과 확률의 아래 어림을 적고, 이 항목은 단원에서 고를 때의 확률이 정확히 δ/2 라는 것을 적는다. 출처는 인수분해를 알면 제곱근을 구할 수 있다고 문장으로 적고, (4)는 p ≡ q ≡ 3 (mod 4) 인 경우에 그 방법을 준다. 알고리즘의 답이 네 제곱근 가운데 어느 것을 골랐는지와 상관없다는 말이 p. 131 에 있고, '$u$를 고르게 고르지 않으면 인수가 나오지 않는 예'는 그 말이 필요한 까닭을 보인다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Chinese remainder theorem, lec_11_concrete_pkc.md:126–145, #squarerootfactthm; The RSA and Rabin functions, lec_11_concrete_pkc.md:155–161, #Rabinfuncdef; B.B.S., lec_03_pseudorandom-generators.md:508–520"
    checked: original
    note: "출처는 모든 입력에서 제곱근을 찾는 알고리즘으로 인수를 찾고, 일부 입력에서만 맞는 알고리즘으로도 된다고 이어 적는다. 라빈 함수라는 이름과 단원 위에서 제곱하는 함수라는 정의가 여기 있다. P, Q ≡ 3 (mod 4) 이면 네 제곱근 가운데 하나만 이차잉여이고 제곱이 이차잉여의 순열이라는 (5)의 내용은 lec_03_pseudorandom-generators.md 의 생성기 B.B.S. 를 설명하는 곳에 증명 없이 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$p$, $q$가 서로 다른 홀수인 [[prime-number|소수]]이고 $N = pq$라 하자. $U(N)$과 동치류 $[a]$는 [[group-of-units-modulo-n|법 n의 단원군]]의 것이고, 원소의 개수는 $\varphi(N) = (p - 1)(q - 1)$이다. 각 $u \in U(N)$에 $u^2$을 대응시키는 함수 $U(N) \to U(N)$을 법 $N$의 **라빈 함수**(Rabin function)라 하고, 그 값 전체의 집합을 $Q = \{u^2 : u \in U(N)\}$라 하자. $v \in Q$에 대하여 $w^2 = v$인 $w \in U(N)$을 $v$의 **제곱근**이라 부르기로 한다. 정수 $a$에 대한 $\gcd(a, N)$은 $a$를 법 $N$으로 합동인 정수로 바꾸어도 같다. 그래서 $w \in \mathbb{Z}_N$일 때 $w$의 원소 $a$ 아무것에서나 구한 $\gcd(a, N)$을 $\gcd(w, N)$으로 쓴다.

1. (제곱근은 넷) 모든 $v \in Q$는 제곱근을 정확히 $4$개 갖고, $4\,|Q| = \varphi(N)$이다. $u$가 $v$의 제곱근이면 네 제곱근은 $u$, $-u$, $w$, $-w$의 꼴이고, $\gcd(u - w, N)$과 $\gcd(u + w, N)$은 하나가 $p$, 다른 하나가 $q$이다. $\gcd(c, N) = 1$인 정수 $c$에 대하여, $[c] \in Q$인 것은 정확히 $c$가 법 $p$와 법 $q$의 [[quadratic-residue|이차잉여]]일 때이다.
2. (제곱근을 찾으면 인수를 찾는다) $(\Omega, m)$이 유한한 [[discrete-probability-space|이산 확률공간]]이고 $A : Q \times \Omega \to \mathbb{Z}_N$이 함수라 하자. $u$를 $U(N)$에서 고르게, $\omega$를 그와 독립으로 $(\Omega, m)$에서 고른다. 곧 $U(N)$ 위의 [[uniform-distribution|균등 확률공간]]과 $(\Omega, m)$의 [[product-probability-space|곱 확률공간]]을 생각한다. $A(u^2, \omega)^2 = u^2$일 확률을 $\delta$라 하면, $A(u^2, \omega)^2 = u^2$이고 $\gcd(u - A(u^2, \omega), N)$이 $p$이거나 $q$일 확률은 정확히 $\delta/2$이다.
3. (정수에서 고르기) (2)의 $A$에 대하여 $1 \le a \le N - 1$인 정수 $a$를 고르게, $\omega$를 그와 독립으로 고르고 다음과 같이 한다. $\gcd(a, N) > 1$이면 이것을 출력한다. $\gcd(a, N) = 1$이면 $\gcd([a] - A([a]^2, \omega), N)$을 출력한다. 출력이 $p$이거나 $q$일 확률은 $\delta/2$ 이상이다. $k$가 자연수일 때 이것을 서로 독립으로 $k$번 하여 $p$, $q$가 한 번도 나오지 않을 확률은 $(1 - \delta/2)^k$ 이하이다.
4. (두 소수를 알 때 제곱근 구하기) $p \equiv q \equiv 3 \pmod 4$이고 $p = 4k - 1$, $q = 4l - 1$이라 하자. $a$가 $[a] \in Q$인 정수이면, $b \equiv a^k \pmod p$이고 $b \equiv a^l \pmod q$인 정수 $b$에서 $[b]^2 = [a]$이다.
5. (이차잉여의 순열) $p \equiv q \equiv 3 \pmod 4$이면, 모든 $v \in Q$의 네 제곱근 가운데 정확히 하나가 $Q$에 속한다. 따라서 라빈 함수를 $Q$로 제한한 것은 $Q$에서 $Q$로의 전단사이고, (4)의 $[b]$가 $Q$에 속하는 바로 그 제곱근이다.
:::

:::english
Let $p$, $q$ be distinct odd primes and $N = pq$. The number of elements of $U(N)$, the group of units modulo $N$, is $\varphi(N) = (p - 1)(q - 1)$. The function $U(N) \to U(N)$ sending each $u \in U(N)$ to $u^2$ is called the **Rabin function** modulo $N$; let $Q = \{u^2 : u \in U(N)\}$ be the set of its values. For $v \in Q$, an element $w \in U(N)$ with $w^2 = v$ is called a **square root** of $v$. Since $\gcd(a, N)$ for an integer $a$ does not change when $a$ is replaced by an integer congruent to it modulo $N$, we write $\gcd(w, N)$ for the number $\gcd(a, N)$ computed from any element $a$ of $w \in \mathbb{Z}_N$.

1. (Four square roots) Every $v \in Q$ has exactly $4$ square roots, and $4\,|Q| = \varphi(N)$. If $u$ is a square root of $v$, the four square roots have the form $u$, $-u$, $w$, $-w$, and of $\gcd(u - w, N)$ and $\gcd(u + w, N)$ one is $p$ and the other is $q$. For an integer $c$ with $\gcd(c, N) = 1$, $[c] \in Q$ exactly when $c$ is a quadratic residue modulo $p$ and modulo $q$.
2. (Finding square roots finds factors) Let $(\Omega, m)$ be a finite discrete probability space and let $A : Q \times \Omega \to \mathbb{Z}_N$ be a function. Choose $u$ uniformly from $U(N)$ and, independently of it, $\omega$ from $(\Omega, m)$; that is, consider the product of the uniform probability space on $U(N)$ and $(\Omega, m)$. If $\delta$ is the probability that $A(u^2, \omega)^2 = u^2$, then the probability that $A(u^2, \omega)^2 = u^2$ and $\gcd(u - A(u^2, \omega), N)$ is $p$ or $q$ is exactly $\delta/2$.
3. (Choosing among integers) For the $A$ of (2), choose an integer $a$ with $1 \le a \le N - 1$ uniformly and $\omega$ independently of it, and proceed as follows. If $\gcd(a, N) > 1$, output it. If $\gcd(a, N) = 1$, output $\gcd([a] - A([a]^2, \omega), N)$. The probability that the output is $p$ or $q$ is at least $\delta/2$. If $k$ is a natural number and this is done $k$ times independently, the probability that $p$ and $q$ never appear is at most $(1 - \delta/2)^k$.
4. (Computing square roots when the two primes are known) Let $p \equiv q \equiv 3 \pmod 4$ and $p = 4k - 1$, $q = 4l - 1$. If $a$ is an integer with $[a] \in Q$, then $[b]^2 = [a]$ for every integer $b$ with $b \equiv a^k \pmod p$ and $b \equiv a^l \pmod q$.
5. (A permutation of $Q$) If $p \equiv q \equiv 3 \pmod 4$, then exactly one of the four square roots of each $v \in Q$ belongs to $Q$. Hence the restriction of the Rabin function to $Q$ is a bijection from $Q$ to $Q$, and the $[b]$ of (4) is exactly the square root that belongs to $Q$.
:::

## 직관

네 장의 카드가 한 봉투에 들어 있고, 봉투 겉에는 네 장에 공통인 수 하나만 적혀 있다고 합시다. 내가 네 장 가운데 하나를 몰래 고르고 봉투만 상대에게 건넵니다. 상대가 봉투 안의 카드 하나를 맞게 꺼내더라도, 내가 고른 것이 무엇인지는 봉투에 적혀 있지 않으므로 상대의 카드가 내 것과 어떤 관계인지는 우연에 달려 있습니다. 봉투가 $v = u^2$이고 네 장이 $v$의 네 제곱근입니다.

상대의 제곱근이 $u$나 $-u$이면 새로 얻은 것이 없습니다. 나머지 두 제곱근 가운데 하나이면 $u$와 그 차이가 $N$의 한 소인수로만 나누어지므로 최대공약수가 인수를 줍니다. 네 가지 가운데 둘이 쓸모 있으므로 확률이 반으로 줄어듭니다. (2)가 이 이야기이고, 상대가 어떤 방법을 쓰는지는 묻지 않습니다. 그래서 (2)는 "제곱근 구하기는 적어도 인수분해만큼 어렵다"고 읽을 수 있습니다. 인수분해가 어렵다는 것 자체는 여기서 말하지 않습니다.

(4)는 반대 방향입니다. $p$가 $4$로 나누어 $3$이 남는 소수이면 법 $p$의 제곱근은 거듭제곱 한 번으로 나옵니다. 두 소수에서 따로 구해 [[chinese-remainder-theorem|중국인의 나머지 정리]]로 합치면 됩니다. 두 소수를 모르면 이 길을 갈 수 없습니다. $4$로 나누어 $1$이 남는 소수에서는 [[tonelli-shanks-algorithm|토넬리–샹크스 알고리즘]]이나 [[cipolla-algorithm|치폴라의 알고리즘]]을 쓸 수 있습니다.

라빈 함수는 네 원소를 하나로 보내므로 그대로는 되돌릴 수 없습니다. (5)는 정의역을 $Q$로 줄이면 되돌릴 수 있는 함수가 된다는 것이고, 거기서 $p \equiv q \equiv 3 \pmod 4$라는 가정이 쓰입니다.

## 증명

:::idea
법 $N$의 네 제곱근은 법 $p$의 부호와 법 $q$의 부호를 따로 고른 것이다. $u$의 제곱만 보고 만든 값 $A(u^2, \omega)$는 네 제곱근 가운데 어느 것이 $u$였는지와 상관없으므로, 네 경우를 나란히 놓고 세면 정확히 둘에서 인수가 나온다.
:::

:::hint
$v$와 $\omega$를 고정하고 $A(v, \omega)$가 $v$의 제곱근이라 하자. $u$가 $v$의 네 제곱근을 지날 때 $\gcd(u - A(v, \omega), N)$은 어떤 값들을 갖는가?
:::

:::hint
$p \equiv 3 \pmod 4$이면 $-1$은 법 $p$의 이차비잉여이다. $r$과 $-r$ 가운데 이차잉여는 몇 개인가?
:::

:::proof
[[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)과 [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(N) = (p - 1)(q - 1)$이다. $N$은 홀수이고 서로 다른 소인수는 $p$, $q$의 두 개이다.

**(1)** $v = [c] \in Q$라 하자. [[square-roots-modulo-n|법 n의 제곱근의 개수]]의 (4)에 의해 $0 \le x \le N - 1$, $x^2 \equiv c \pmod N$인 정수 $x$는 $2^2 = 4$개이다. $\gcd(c, N) = 1$이므로 이런 $x$는 $N$과 서로소이고, 따라서 $v$의 제곱근은 정확히 $4$개이다. $U(N)$을 $v \in Q$마다의 제곱근의 집합으로 나누면 $\varphi(N) = 4\,|Q|$이다.

$u = [y]$가 $v$의 제곱근이라 하자. [[congruence-of-squares-factoring|제곱의 합동에서 얻는 인수]]의 (2)에 의해 네 제곱근 가운데 $u$나 $-u$와 같은 것이 정확히 둘이고, 나머지 둘 가운데 하나를 $w = [x]$라 하면 $x \not\equiv y$, $x \not\equiv -y \pmod N$이다. $-w$도 제곱근이고 $u$, $-u$가 아니다. $N$이 홀수이고 $\gcd(x, N) = 1$이므로 $2x \not\equiv 0$, 곧 $w \ne -w$이다. 따라서 네 제곱근은 $u$, $-u$, $w$, $-w$이다. 같은 항목의 (1)에 의해 $\gcd(y - x, N)$과 $\gcd(y + x, N)$은 $1$보다 크고 $N$보다 작은 $pq$의 약수이므로 각각 $p$이거나 $q$이다. 둘이 모두 $p$라면 $p \mid (y - x) + (y + x) = 2y$이고, $p$는 홀수인 소수이므로 $p \mid y$가 되어 $\gcd(y, N) = 1$에 어긋난다. 둘이 모두 $q$일 수도 없다. 그러므로 하나는 $p$, 다른 하나는 $q$이다.

$\gcd(c, N) = 1$이라 하자. $c \equiv r^2 \pmod N$이면 $p$와 $q$를 법으로도 합동이고 $p \nmid c$, $q \nmid c$이므로 $c$는 법 $p$와 법 $q$의 이차잉여이다. 거꾸로 $c \equiv r^2 \pmod p$, $c \equiv t^2 \pmod q$이면 [[chinese-remainder-theorem|중국인의 나머지 정리]]에 의해 $x \equiv r \pmod p$, $x \equiv t \pmod q$인 정수 $x$가 있고 $x^2 \equiv c \pmod N$이다. $\gcd(x^2, N) = \gcd(c, N) = 1$이므로 $x$는 $N$과 서로소이고 $[c] = [x]^2 \in Q$이다.

**(2)** $u \in U(N)$, $\omega \in \Omega$에서 곱 확률공간의 확률 질량은 $m(\omega)/\varphi(N)$이다. $v \in Q$와 $\omega \in \Omega$를 고정하고 $v$의 네 제곱근 $u$를 본다. $A(v, \omega)^2 \ne v$이면 네 개의 $(u, \omega)$ 가운데 어느 것도 두 사건에 들지 않는다. $A(v, \omega)^2 = v$이면 $v \in U(N)$이므로 $w = A(v, \omega)$도 $U(N)$의 원소이고 $v$의 제곱근이다. 이때 네 개의 $(u, \omega)$가 모두 확률이 $\delta$인 사건에 들고, $u = w$이면 $\gcd(u - w, N) = \gcd(0, N) = N$이며, $u = -w$이면 $\gcd(-2w, N) = 1$이고, 나머지 두 $u$에서는 (1)에 의해 $\gcd(u - w, N)$이 $p$이거나 $q$이다. 곧 네 개 가운데 정확히 둘이 둘째 사건에 든다. 네 개의 확률 질량은 모두 $m(\omega)/\varphi(N)$으로 같으므로, 모든 $(v, \omega)$에 대해 더하면 둘째 사건의 확률은 $\delta/2$이다.

**(3)** $1 \le a \le N - 1$이고 $\gcd(a, N) > 1$이면 $\gcd(a, N)$은 $1$보다 크고 $N$보다 작은 $pq$의 약수이므로 $p$이거나 $q$이다. $\gcd(a, N) = 1$인 $a$는 $\varphi(N)$개이고 $[a]$가 $U(N)$의 원소를 한 번씩 지난다. 이런 $a$가 나올 확률을 $\theta = \varphi(N)/(N - 1)$라 하면, (2)에 의해 $p$이거나 $q$가 출력될 확률은
$$
(1 - \theta) + \theta \cdot \frac{\delta}{2} \ge \frac{\delta}{2}
$$
이상이다. $0 \le \theta \le 1$이고 $\delta/2 \le 1$이기 때문이다. 서로 독립인 $k$번에서 모두 실패할 확률은 한 번의 실패 확률의 $k$제곱이므로(곱 확률공간의 (3)) $(1 - \delta/2)^k$ 이하이다.

**(4)** (1)에 의해 $a$는 법 $p$와 법 $q$의 이차잉여이다. $p = 2(2k - 1) + 1$이므로 [[euler-criterion|오일러 판정법]]의 (2)에 의해 $a^{2k - 1} \equiv 1 \pmod p$이고
$$
(a^k)^2 = a^{2k - 1} \cdot a \equiv a \pmod p
$$
이다. 마찬가지로 $(a^l)^2 \equiv a \pmod q$이다. 진술의 $b$는 중국인의 나머지 정리에 의해 있고 $b^2 \equiv a$가 법 $p$와 법 $q$에서 성립하므로 법 $N$에서도 성립한다.

**(5)** $v \in Q$이고 $[y]$가 $v$의 제곱근이라 하자. $\varepsilon, \eta \in \{1, -1\}$마다 $x \equiv \varepsilon y \pmod p$, $x \equiv \eta y \pmod q$인 정수의 동치류 $[x]$가 하나 있고 이것은 $v$의 제곱근이다. $p$, $q$가 홀수이고 $y$를 나누지 않으므로 네 쌍 $(\varepsilon, \eta)$에서 얻는 동치류는 서로 다르고, (1)에 의해 이것이 제곱근 전부이다. $p \equiv 3 \pmod 4$이므로 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)과 [[legendre-symbol|르장드르 기호]]의 (4)에 의해 $\left(\frac{-y}{p}\right) = -\left(\frac{y}{p}\right)$이다. 따라서 $\varepsilon y$가 법 $p$의 이차잉여인 $\varepsilon$은 정확히 하나이고, 마찬가지로 $\eta y$가 법 $q$의 이차잉여인 $\eta$도 정확히 하나이다. 그러므로 (1)에 의해 네 제곱근 가운데 $Q$에 속하는 것은 정확히 하나이다.

라빈 함수를 $Q$로 제한하면 값이 $Q$에 속하고, 방금 보인 것에 의해 $Q$의 원소마다 $Q$ 안의 제곱근이 정확히 하나 있으므로 전단사이다. (4)에서 $a$가 법 $p$의 이차잉여이면 $a \equiv c^2$에서 $a^k \equiv (c^k)^2 \pmod p$이므로 $b$는 법 $p$의 이차잉여이고, 마찬가지로 법 $q$의 이차잉여이다. $b$는 $N$과 서로소이므로 (1)에 의해 $[b] \in Q$이다.
:::

## 예시와 반례

:::example[$N = 133$에서 $100$의 네 제곱근]
$133 = 7 \cdot 19$이고 $7$과 $19$는 모두 $4$로 나누어 $3$이 남습니다. $u = [10]$에서 $u^2 = [100]$입니다. $10$은 법 $7$로 $3$, 법 $19$로 $10$입니다. 부호를 따로 고르면 네 제곱근은 $[10]$, $[123]$, $[66]$, $[67]$입니다. $66$은 법 $7$로 $3$, 법 $19$로 $9 \equiv -10$이므로 한쪽 부호만 바뀐 것입니다.

누가 $[100]$만 보고 $[66]$을 내놓으면 $\gcd(10 - 66, 133) = \gcd(56, 133) = 7$입니다. $[67]$을 내놓으면 $\gcd(57, 133) = 19$입니다. $[10]$이나 $[123]$을 내놓으면 최대공약수는 $133$이나 $\gcd(113, 133) = 1$이어서 얻는 것이 없습니다.

두 소수를 아는 사람은 (4)로 구합니다. $k = 2$, $l = 5$이고 $100^2 \equiv 2^2 = 4 \pmod 7$, $100^5 \equiv 5^5 = 3125 \equiv 9 \pmod{19}$입니다. $b \equiv 4 \pmod 7$, $b \equiv 9 \pmod{19}$인 것은 $123$입니다. (5)에 의해 넷 가운데 $Q$에 속하는 것은 $[123]$입니다. 실제로 $16^2 = 256 \equiv 123 \pmod{133}$입니다.
:::

:::counterexample[$4$로 나누어 $1$이 남는 소수가 있는 $N = 15$]
$N = 3 \cdot 5$이면 $U(15)$의 제곱은 $[1]$과 $[4]$뿐이므로 $Q = \{[1], [4]\}$입니다. $[1]^2 = [1]$, $[4]^2 = [16] = [1]$이므로 라빈 함수를 $Q$로 제한하면 단사가 아닙니다. $[1]$의 네 제곱근 $[1]$, $[4]$, $[11]$, $[14]$ 가운데 둘이 $Q$에 있고, $[4]$의 네 제곱근 $[2]$, $[7]$, $[8]$, $[13]$은 하나도 $Q$에 없습니다.
:::

:::counterexample[$u$를 고르게 고르지 않으면 인수가 나오지 않는 예]
$N = 133$에서 $A$가 $v \in Q$마다 $1$ 이상 $66$ 이하인 정수로 나타나는 두 제곱근 가운데 작은 것을 내놓는다고 합시다. $u$를 언제나 그 작은 제곱근으로 고르면 $A(u^2) = u$이므로 $\delta = 1$이어도 최대공약수는 늘 $133$입니다. (2)에서 $u$를 $U(N)$ 전체에서 고르게 고른다는 가정이 빠지면 결론이 거짓일 수 있습니다.
:::

## 확인 질문

:::check[$N = 21$에서 (5)를 확인해 보세요. $Q$의 원소는 무엇이고 라빈 함수는 그것들을 어떻게 옮깁니까?]
$U(21)$의 원소는 $12$개이므로 $|Q| = 3$이고, $1^2 = 1$, $2^2 = 4$, $4^2 = 16$에서 $Q = \{[1], [4], [16]\}$입니다. $3$과 $7$은 모두 $4$로 나누어 $3$이 남습니다. $[1]^2 = [1]$, $[4]^2 = [16]$, $[16]^2 = [256] = [4]$이므로 $[1]$은 그대로 있고 $[4]$와 $[16]$이 자리를 바꿉니다.
:::

:::check[누군가 모든 $v \in Q$에서 제곱근을 언제나 내놓는다면, (3)을 $10$번 되풀이해 인수를 한 번도 얻지 못할 확률은 얼마 이하입니까?]
$\delta = 1$이므로 $(1 - 1/2)^{10} = 1/1024$ 이하입니다.
:::
