---
title: RSA 함수
title_en: The RSA Function
aliases: [RSA, RSA 암호, RSA 순열, 교과서 RSA, RSA function, RSA permutation, textbook RSA, Rivest–Shamir–Adleman]
kind: definition
field: information-theory
msc: ["94A60", "11A07", "11Y05"]
level: undergrad
summary: 서로 다른 두 소수의 곱 N 을 법으로 e 제곱하는 함수이다. e 가 φ(N) 과 서로소이면 나머지들의 순열이고, 되돌리는 지수 d 는 e 와 φ(N) 으로 구한다. 되돌리는 지수를 아는 것은 N 의 인수를 아는 것과 같다는 것, 무작위 입력에서 되돌리는 방법이 모든 단원에서 되돌리는 방법을 준다는 것, 같은 수를 여러 번 보낼 때의 약점을 증명한다.
requires: [prime-number, greatest-common-divisor, inverse-modulo-n, congruence-modulo-n, residues-modulo-n, integers-modulo-n, group-of-units-modulo-n, group, power-in-a-group, laws-of-exponents, prime-power-divisors, chinese-remainder-theorem, euler-phi-function, euler-phi-is-multiplicative, squarefree-number, unique-kth-roots-modulo-n, power-map-on-squarefree-modulus, factoring-from-exponent-multiple, injective-surjective-bijective, discrete-probability-space, uniform-distribution, product-probability-space, random-variable-and-its-distribution, adversary-with-queries, one-way-function, pohlig-hellman-algorithm]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "14.2절 RSA, pp. 95–96; 14.3절 Trapdoor Permutations and Encryption, pp. 96–97, Definition 61 (p. 96); 15.1절, pp. 100–101; 16.1절, p. 109"
    checked: original
    note: "출처는 함수, 되돌리는 지수 d, 순열이라는 것을 싣고, 결정적이므로 그대로는 암호로 쓸 수 없다고 적는다. 출처는 서로 다른 두 소수의 곱을 N 으로 두고 증명을 중국인의 나머지 정리와 페르마의 작은 정리로 하는 계산이라고만 적는다. 이 항목은 소수에 2 도 허락하고 (3)의 뒷부분에서만 N 이 홀수라고 가정한다. (2)를 서명에 쓰는 공격, 곧 두 서명의 곱이 곱의 서명이 되고 M 을 무작위 m₁ 과 M/m₁ 으로 나누어 서명을 얻는 공격이 p. 100–101 에 있다. 입력에 무작위 수를 곱해 바꾸는 (4)도 같은 성질을 쓴다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "The RSA and Rabin functions, lec_11_concrete_pkc.md:151–177, #RSAfuncdef, #RSAonetoonelem, #plainrsarem"
    checked: original
    note: "출처는 함수를 법 N 의 단원 위에서 정하고 단사라는 것을 보인다. RSA 함수를 되돌리는 일이 인수분해만큼 어렵다는 결과는 알려져 있지 않다고 적는다. 결정적인 함수를 그대로 암호로 쓰면 안전하지 않다는 말은 #plainrsarem 에 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$p$, $q$가 서로 다른 [[prime-number|소수]]이고 $N = pq$라 하자. $\varphi$는 [[euler-phi-function|오일러 피 함수]]이고 $\varphi(N) = (p - 1)(q - 1)$이다. $\mathbb{Z}_N$과 동치류 $[x]$는 [[integers-modulo-n|법 n의 정수]], $U(N)$은 [[group-of-units-modulo-n|법 n의 단원군]]의 것이다. $e$가 $\gcd(e, \varphi(N)) = 1$인 자연수일 때 함수
$$
\begin{aligned}
f_{N,e} &: \mathbb{Z}_N \to \mathbb{Z}_N, \\
f_{N,e}([x]) &= [x^e]
\end{aligned}
$$
를 $(N, e)$의 **RSA 함수**(RSA function)라 한다. $N$을 **법**, $e$를 **공개 지수**라 하고, $ed \equiv 1 \pmod{\varphi(N)}$인 자연수 $d$를 **비밀 지수**라 한다.

**거꾸로 풀기.** $n \ge 1$이고 $\mathcal{K}$가 $N \le 2^n$인 위와 같은 $(N, e)$로 된 공집합이 아닌 유한집합이며, $K$가 $\mathcal{K}$에 값을 갖는 [[random-variable-and-its-distribution|확률변수]]라 하자. $(N, e)$를 길이가 정해진 단어로 단사로 나타내고, $\mathbb{Z}_N$의 원소를 $0$ 이상 $N - 1$ 이하인 대표의 길이 $n$인 이진 표기로 나타낸다. 이렇게 본 $(f_{N,e})_{(N, e) \in \mathcal{K}}$가 $K$에 대한 [[one-way-function|(s, ε)-일방향 함수족]]일 때, $K$에서 RSA 함수를 거꾸로 푸는 문제가 **$(s, \varepsilon)$-어렵다**고 한다.

다음이 성립한다.

1. (순열) $f_{N,e}$는 $\mathbb{Z}_N$에서 $\mathbb{Z}_N$으로의 전단사이고, 비밀 지수 $d$가 있으며, 어느 비밀 지수에서나 $f_{N,e}^{-1}([y]) = [y^d]$이다. $f_{N,e}$를 $U(N)$으로 제한한 것은 $U(N)$에서 $U(N)$으로의 전단사이다.
2. (곱을 곱으로) 모든 $u, v \in \mathbb{Z}_N$에서 $f_{N,e}(uv) = f_{N,e}(u) f_{N,e}(v)$이다.
3. (비밀 지수와 인수) $p$, $q$를 알면 $\varphi(N)$과 $e$에서 비밀 지수를 구할 수 있다. 거꾸로 $\varphi(N)$을 알면 $p$, $q$를 구할 수 있다. $N$이 홀수이고 $d$가 $ed \ge 2$인 비밀 지수이면, $M = ed - 1$로 [[factoring-from-exponent-multiple|모든 단원에 통하는 지수로 인수분해하기]]의 (2)의 절차를 $1$ 이상 $N - 1$ 이하의 고르고 독립인 밑 $t$개에 하여 $p$, $q$를 찾지 못할 확률은 $2^{-t}$ 이하이다($t$는 자연수).
4. (무작위 입력에서 모든 단원으로) $(\Omega, m)$이 유한한 [[discrete-probability-space|이산 확률공간]]이고 $A : U(N) \times \Omega \to \mathbb{Z}_N$이 함수라 하자. $u$를 $U(N)$에서 고르게, $\omega$를 그와 독립으로 골랐을 때 $A(u^e, \omega) = u$일 확률을 $\delta$라 하자. 그러면 $v \in U(N)$이 무엇이든, $r$을 $U(N)$에서 고르게, $\omega$를 그와 독립으로 골랐을 때
   $$
   \bigl(A(v r^e, \omega)\, r^{-1}\bigr)^e = v
   $$
   일 확률은 $\delta$이다. 이것을 서로 독립으로 $k$번 하여 한 번도 성립하지 않을 확률은 $(1 - \delta)^k$이다($k$는 자연수).
5. (같은 법과 서로소인 두 지수) $e$, $e'$이 모두 $\varphi(N)$과 서로소인 자연수이고 $ae + be' = 1$인 정수 $a$, $b$가 있다고 하자. 그러면 모든 $u \in U(N)$에서 $(u^e)^a (u^{e'})^b = u$이다.
6. (여러 법으로 보낸 같은 수) $e$가 자연수이고 $N_1, \dots, N_e$가 둘씩 서로소인 자연수이며, $m$이 $0$ 이상이고 모든 $N_i$보다 작은 정수라 하자. $0 \le c \le N_1 \cdots N_e - 1$이고 모든 $i$에서 $c \equiv m^e \pmod{N_i}$인 정수 $c$는 하나뿐이고, 정수로서 $c = m^e$이다.
:::

:::english
Let $p$, $q$ be distinct primes and $N = pq$; then $\varphi(N) = (p - 1)(q - 1)$. For a natural number $e$ with $\gcd(e, \varphi(N)) = 1$, the function
$$
\begin{aligned}
f_{N,e} &: \mathbb{Z}_N \to \mathbb{Z}_N, \\
f_{N,e}([x]) &= [x^e]
\end{aligned}
$$
is called the **RSA function** of $(N, e)$. We call $N$ the **modulus**, $e$ the **public exponent**, and a natural number $d$ with $ed \equiv 1 \pmod{\varphi(N)}$ a **secret exponent**.

**Inverting.** Let $n \ge 1$, let $\mathcal{K}$ be a nonempty finite set of pairs $(N, e)$ as above with $N \le 2^n$, and let $K$ be a random variable with values in $\mathcal{K}$. Represent $(N, e)$ injectively by words of a fixed length, and the elements of $\mathbb{Z}_N$ by the binary notation of length $n$ of their representatives from $0$ to $N - 1$. If $(f_{N,e})_{(N, e) \in \mathcal{K}}$, viewed in this way, is an $(s, \varepsilon)$-one-way family of functions for $K$, we say that the problem of inverting the RSA function for $K$ is **$(s, \varepsilon)$-hard**.

The following hold.

1. (Permutation) $f_{N,e}$ is a bijection from $\mathbb{Z}_N$ to $\mathbb{Z}_N$, a secret exponent $d$ exists, and $f_{N,e}^{-1}([y]) = [y^d]$ for every secret exponent. The restriction of $f_{N,e}$ to $U(N)$ is a bijection from $U(N)$ to $U(N)$.
2. (Products to products) $f_{N,e}(uv) = f_{N,e}(u) f_{N,e}(v)$ for all $u, v \in \mathbb{Z}_N$.
3. (Secret exponents and factors) If $p$ and $q$ are known, a secret exponent can be computed from $\varphi(N)$ and $e$. Conversely, if $\varphi(N)$ is known, $p$ and $q$ can be computed. If $N$ is odd and $d$ is a secret exponent with $ed \ge 2$, then the procedure of (2) of factoring from an exponent that works for all units, with $M = ed - 1$, applied to $t$ uniform independent bases from $1$ to $N - 1$, fails to find $p$ and $q$ with probability at most $2^{-t}$ ($t$ a natural number).
4. (From random inputs to all units) Let $(\Omega, m)$ be a finite discrete probability space and $A : U(N) \times \Omega \to \mathbb{Z}_N$ a function. Let $\delta$ be the probability that $A(u^e, \omega) = u$ when $u$ is chosen uniformly from $U(N)$ and $\omega$ independently of it. Then for every $v \in U(N)$, when $r$ is chosen uniformly from $U(N)$ and $\omega$ independently of it, the probability that
   $$
   \bigl(A(v r^e, \omega)\, r^{-1}\bigr)^e = v
   $$
   is $\delta$. If this is done $k$ times independently, the probability that it never holds is $(1 - \delta)^k$ ($k$ a natural number).
5. (One modulus and two coprime exponents) Let $e$, $e'$ be natural numbers both coprime to $\varphi(N)$ and let $a$, $b$ be integers with $ae + be' = 1$. Then $(u^e)^a (u^{e'})^b = u$ for all $u \in U(N)$.
6. (The same number sent under several moduli) Let $e$ be a natural number, let $N_1, \dots, N_e$ be pairwise coprime natural numbers, and let $m$ be an integer that is at least $0$ and smaller than every $N_i$. There is exactly one integer $c$ with $0 \le c \le N_1 \cdots N_e - 1$ and $c \equiv m^e \pmod{N_i}$ for all $i$, and $c = m^e$ as integers.
:::

## 직관

원판에 $0$부터 $N - 1$까지 적혀 있고, 누구나 돌릴 수 있는 손잡이가 숫자들을 뒤섞는다고 합시다. 뒤섞는 규칙은 "$e$제곱해 $N$으로 나눈 나머지"로 공개되어 있습니다. 되돌리는 규칙도 같은 모양의 "$d$제곱"입니다. 다만 $d$를 구하려면 $\varphi(N)$이 필요하고, (3)은 $\varphi(N)$이나 $d$를 아는 것이 $N$을 두 소수로 나누는 것과 사실상 같은 일임을 말합니다. $p$와 $q$를 만든 사람만 가진 이 지름길을 뒷문이라 부릅니다.

여기서 조심할 것이 있습니다. (3)은 비밀 지수를 찾는 일에 관한 것이지, 주어진 $y$ 하나를 되돌리는 일에 관한 것이 아닙니다. 비밀 지수를 거치지 않고 되돌리는 다른 길이 없다는 것은 이 항목이 말하지 않습니다. 그래서 RSA 함수를 쓰는 암호는 "거꾸로 풀기가 $(s, \varepsilon)$-어렵다"는 것을 가정으로 둡니다. 제곱하는 함수에서는 사정이 달라서, 되돌리는 방법이 곧 인수를 줍니다([[rabin-function-and-factoring|라빈 함수와 소인수분해]]).

(4)는 어려운 입력과 쉬운 입력이 따로 있지 않다는 말입니다. 되돌리고 싶은 $v$에 무작위 $r^e$을 곱하면 고른 원소가 되고, 그 답에서 $r$을 나누면 $v$의 답이 됩니다. 이때 (2)가 쓰입니다.

RSA 함수는 같은 입력에 늘 같은 값을 내므로 그대로 암호로 쓰면 안 됩니다. 보낼 수의 후보가 몇 개뿐이면 하나씩 $e$제곱해 견주면 됩니다. (5)와 (6)은 같은 수를 두 번 이상 보낼 때 생기는 더 나쁜 일입니다. 둘 다 비밀 지수나 인수를 찾지 않고 보낸 수를 알아냅니다. 함수의 값에 무작위를 섞어 암호를 만드는 방법은 [[trapdoor-permutation-encryption|뒷문이 있는 순열로 만든 암호]]에 있습니다.

## 성질의 증명

:::proof
$p \ne q$이므로 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)과 오일러 피 함수의 (4)에 의해 $\varphi(N) = (p - 1)(q - 1)$이다. $N$은 서로 다른 두 소수의 곱이므로 [[squarefree-number|제곱 인수가 없는 수]]이다. $x \equiv y \pmod N$이면 $x^e \equiv y^e$이므로 $f_{N,e}$는 잘 정의된다.

**(1)** [[unique-kth-roots-modulo-n|지수가 φ(n)과 서로소인 거듭제곱근]]의 (2)에 의해 $ed \equiv 1 \pmod{\varphi(N)}$인 자연수 $d$가 있다. [[power-map-on-squarefree-modulus|제곱 인수가 없는 법에서 거듭제곱 되돌리기]]의 (3)에 의해 모든 정수 $y$에서 $x^e \equiv y \pmod N$인 것은 정확히 $x \equiv y^d \pmod N$일 때이다. 곧 $f_{N,e}([x]) = [y]$인 $[x]$는 정확히 하나이고 $[y^d]$이다. $\gcd(x^e, N) = 1$인 것은 정확히 $\gcd(x, N) = 1$일 때이므로(지수가 φ(n)과 서로소인 거듭제곱근의 (1)) $f_{N,e}$는 $U(N)$의 원소를 $U(N)$의 원소로, 그 밖의 원소를 그 밖의 원소로 보낸다. 따라서 $U(N)$으로 제한한 것도 $U(N)$으로의 전단사이다.

**(2)** 정수의 거듭제곱에서 $(xy)^e = x^e y^e$이다.

**(3)** $p$, $q$를 알면 $\varphi(N) = (p - 1)(q - 1)$을 구하고, $\gcd(e, \varphi(N)) = 1$이므로 [[inverse-modulo-n|법 n의 곱셈 역원]]을 구해 $d$를 얻는다. $\varphi(N)$을 알 때 $p$, $q$를 구하는 것은 모든 단원에 통하는 지수로 인수분해하기의 (1)이다($p$, $q$ 가운데 큰 것을 그 항목의 $p$로 둔다). $N$이 홀수이고 $ed \ge 2$이면 $N \ge 3$이므로 같은 항목의 (5)에 의해 $M = ed - 1$이 (2)의 가정을 만족하고, $N$의 서로 다른 소인수가 두 개이므로 (3)에 의해 $t$개의 밑이 모두 실패할 확률은 $2^{-t}$ 이하이다. 실패하지 않은 밑은 $1 < g < N$이고 $g \mid pq$인 $g$를 주므로 $g$는 $p$이거나 $q$이다.

**(4)** (1)에 의해 $v = w^e$인 $w \in U(N)$이 하나 있다. $r$이 $U(N)$에서 고르면 $u = wr$도 $U(N)$에서 고르고($r$에 $wr$을 대응시키는 함수는 $U(N)$에서 $U(N)$으로의 전단사이다) $\omega$와 독립이며, (2)에 의해 $v r^e = u^e$이다. $z = A(u^e, \omega)$라 하자. $z = u$이면 $(z r^{-1})^e = w^e = v$이다. 거꾸로 $(z r^{-1})^e = v = w^e$이면 (1)에 의해 $z r^{-1} = w$이고 $z = u$이다. 따라서 두 사건의 확률은 같고 $\delta$이다. $k$번을 서로 독립으로 하면 모두 성립하지 않을 확률은 [[product-probability-space|곱 확률공간]]의 (3)에 의해 $(1 - \delta)^k$이다.

**(5)** $U(N)$은 군이므로 [[laws-of-exponents|지수법칙]]의 (1), (2)에 의해 $(u^e)^a (u^{e'})^b = u^{ae + be'} = u$이다.

**(6)** [[pohlig-hellman-algorithm|폴리그–헬먼 알고리즘]]의 (가)에 의해 그런 $c$는 하나뿐이다. $0 \le m \le N_i - 1$이므로 $0 \le m^e$이고, $m = 0$이면 $m^e = 0 \le N_1 \cdots N_e - 1$이다. $m \ge 1$이면 $m^e < N_1 N_2 \cdots N_e$이다. 인수의 개수가 $e$개로 같고 $m < N_i$이기 때문이다. 따라서 정수 $m^e$은 $c$가 만족할 조건을 모두 만족하고, $c = m^e$이다.
:::

## 예시와 반례

:::example[$N = 2747$, $e = 7$]
$2747 = 41 \cdot 67$이고 $\varphi(2747) = 40 \cdot 66 = 2640$입니다. $7 \cdot 2263 = 15841 = 6 \cdot 2640 + 1$이므로 $d = 2263$은 비밀 지수입니다. $100^7 \equiv 324 \pmod{2747}$이고 $324^{2263} \equiv 100 \pmod{2747}$입니다.

비밀 지수로 인수를 찾아 봅시다. $M = 15840 = 2^5 \cdot 495$이고 밑 $2$에서 $2^{495} \equiv 870$, $870^2 \equiv 1475$, $1475^2 \equiv 1 \pmod{2747}$입니다. $1475$는 $1$도 $2746$도 아니므로 $\gcd(1474, 2747) = 67$이 인수입니다.
:::

:::example[같은 법에 지수만 다르게 하여 보낸 같은 수]
위의 $N = 2747$에서 한 사람은 $e = 7$, 다른 사람은 $e' = 13$을 쓴다고 합시다. $\gcd(13, 2640) = 1$입니다. $100$을 두 사람에게 보내면 $100^7 \equiv 324$, $100^{13} \equiv 830$이 보입니다. $2 \cdot 7 - 1 \cdot 13 = 1$이므로 (5)에 의해 $324^2 \cdot 830^{-1}$이 보낸 수입니다. $830^{-1} \equiv 652$이고 $324^2 \cdot 652 \equiv 100 \pmod{2747}$입니다.
:::

:::example[지수 $3$으로 세 사람에게 보낸 같은 수]
$N_1 = 33 = 3 \cdot 11$, $N_2 = 85 = 5 \cdot 17$, $N_3 = 667 = 23 \cdot 29$는 둘씩 서로소이고, $\varphi$의 값 $20$, $64$, $616$은 모두 $3$과 서로소입니다. $29$를 $3$제곱해 세 법으로 보내면 $2$, $79$, $377$이 보입니다. 세 합동식을 만족하는 $0$ 이상 $33 \cdot 85 \cdot 667 - 1$ 이하의 수는 $24389$이고, 이것은 정수로서 $29^3$입니다. 정수의 세제곱근을 구하면 $29$가 나옵니다.
:::

:::counterexample[$e$가 $\varphi(N)$과 서로소가 아니면 순열이 아닌 예]
$N = 15$이면 $\varphi(15) = 8$입니다. $e = 2$이면 $[1]^2 = [4]^2 = [1]$이므로 $[x]$에 $[x^2]$을 대응시키는 함수는 단사가 아닙니다. 그래서 RSA 함수의 정의는 $\gcd(e, \varphi(N)) = 1$을 요구합니다. $N$이 홀수이면 $\varphi(N)$이 짝수이므로 $e$는 홀수여야 합니다.
:::

:::counterexample[되돌리기 쉬운 값]
$[0]$, $[1]$, $[-1]$의 값은 $N$이 홀수일 때 $[0]$, $[1]$, $[-1]$이므로 누구나 되돌립니다. 또 $1 \le x$이고 $x^e < N$인 정수 $x$의 값은 정수 $x^e$ 그대로이므로 정수의 $e$제곱근을 구하면 됩니다. (4)는 이런 예와 어긋나지 않습니다. (4)의 $\delta$는 모든 단원에 걸친 확률이고, 몇 개의 쉬운 값은 $\delta$를 조금만 키웁니다.
:::

## 확인 질문

:::check[$N = 6$이면 RSA 함수로 어떤 것이 있습니까?]
$\varphi(6) = 2$이므로 $e$는 홀수입니다. $x^3 - x = (x - 1)x(x + 1)$은 $2$와 $3$으로 나누어떨어집니다. 곧 모든 정수 $x$에서 $x^3 \equiv x \pmod 6$이고 이것을 되풀이하면 홀수인 모든 지수에서 $x^e \equiv x$이므로, 홀수인 $e$마다 $f_{6,e}$는 항등함수입니다. 정의에는 맞지만 아무것도 숨기지 못합니다.
:::

:::check[(6)에서 $m$이 어떤 $N_i$ 이상이면 결론은 어떻게 됩니까?]
$c \equiv m^e$는 성립하지만 $c = m^e$는 거짓일 수 있습니다. $e = 1$, $N_1 = 5$, $m = 7$이면 $c = 2$입니다. $m < N_i$라는 가정은 $m^e < N_1 \cdots N_e$를 얻는 데 쓰입니다.
:::
