---
title: 디리클레 지표의 예
title_en: Examples of Dirichlet Characters
aliases: [법 3 의 디리클레 지표, 법 4 의 디리클레 지표, 법 5 의 디리클레 지표, 법 8 의 디리클레 지표, "Dirichlet characters modulo 3, 4, 5 and 8"]
kind: proposition
field: number-theory
msc: ["11A25"]
level: undergrad
summary: 법 3, 4, 5, 8 의 디리클레 지표를 모두 구한다. 법 3 과 법 4 에는 주 지표가 아닌 지표가 하나씩 있고 값은 −1, 0, 1 이다. 법 5 의 지표는 2 에서의 값이 1, i, −1, −i 인 넷이고, i 와 −i 인 둘은 실수값이 아니며 서로 켤레이다. 법 8 의 지표는 3 과 5 에서의 값이 각각 1 이나 −1 인 넷이고 모두 실수값이다.
requires: [function, finite-set, subset-of-finite-set, image-of-finite-set, cartesian-product, greatest-common-divisor, prime-number, euler-phi-function, congruence-modulo-n, congruence-arithmetic, residues-modulo-n, integers-modulo-n, group-of-units-modulo-n, cyclic-subgroup, complex-field, complex-conjugate, roots-of-unity, linear-characters, characters-of-finite-abelian-groups, legendre-symbol, dirichlet-character, products-and-conjugates-of-dirichlet-characters, orthogonality-of-dirichlet-characters, real-dirichlet-characters, legendre-and-jacobi-symbols-as-dirichlet-characters]
proof: full
sources:
  - ref: dirichlet-1837-arithmetic-progressions
    loc: "§. 1, main.tex:90–107, 111–135 (p.2–3); §. 7, main.tex:843–882 (p.15–16)"
    checked: original
    note: "출처(main.tex:848–853, p.15)는 법 4 에서 원시근 −1 을 두고 홀수 n 의 지수 α_n 을 (−1)^{α_n} ≡ n (mod 4) 로 정하며, n 이 4μ + 1 꼴이면 α_n = 0, 4μ + 3 꼴이면 α_n = 1 이라고 적는다. (−1)^{α_n} 은 이 항목의 (2)의 주 지표가 아닌 지표의 홀수에서의 값이다. 출처(main.tex:855–882, p.15–16)는 법 2^λ (λ ≥ 3) 에서 5 를 밑으로 5^{β_n} ≡ ±n (mod 2^λ) 인 지수 β_n 을 두고, β_n 은 n 이 8μ ± 1 꼴이면 짝수, 8μ ± 5 꼴이면 홀수라고 적는다. λ = 3 이면 (−1)^{α_n} 은 n = 1, 3, 5, 7 에서 1, −1, 1, −1 이고 (−1)^{β_n} 은 1, −1, −1, 1 이므로, 이 항목의 (4)의 네 지표는 (−1)^{aα_n + bβ_n} (a, b 는 0 이나 1) 꼴이다. 출처 § 1(main.tex:90–107, 111–135, p.2–3)은 홀수인 소수 p 와 원시근 c 에서 n 의 지수 γ_n 을 두고, ω^{p−1} = 1 인 ω 마다 ω^{γ_n} 을 계수로 하는 급수를 만들며, γ_n 이 짝수인지 홀수인지가 르장드르 기호 (n/p) 가 +1 인지 −1 인지와 같다고 적는다. (3)의 법 5 의 네 지표는 p = 5, c = 2 로 둔 ω^{γ_n} 과 같은 꼴이고, (1)과 (3)의 르장드르 기호의 지표는 ω = −1 인 경우와 같다."
  - ref: avigad-morris-dirichlet-character
    loc: "3.4절 Contemporary proofs of Dirichlet's theorem, main.tex:357–361 (p.19); 5절 Dirichlet's original proof, main.tex:414 (p.22), main.tex:420–428 (p.23)"
    checked: original
    note: "출처(main.tex:357–361, p.19)는 디리클레 지표를 주 지표, 주 지표가 아니면서 값이 실수(0 이나 ±1)뿐인 것, 실수가 아닌 값을 하나라도 갖는 것의 세 부류로 나눈다. 이 항목의 (1), (2), (4)의 주 지표가 아닌 지표는 둘째 부류이고, (3)의 2 에서의 값이 i 나 −i 인 두 지표는 셋째 부류이다. 출처 5절(main.tex:414, p.22)은 법이 소수 p 일 때 원시근 c 를 고정하면 지표가 χ(c) = ω 로 정해져 χ(n) = ω^{γ_n} 이라고 적는다. (3)의 법 5 의 네 지표가 c = 2 로 둔 같은 꼴이다. 출처(main.tex:420–428, p.23)는 λ ≥ 3 이면 법 2^λ 에 원시근이 없고 (ℤ/2^λ)* 가 두 순환군의 곱이어서 n ≡ (−1)^{α_n}5^{β_n} (mod 2^λ) 로 쓰며, 지표를 χ(n) = θ^{α_n}φ^{β_n}ω₁^{γ_{1,n}}⋯ 로 만든다고 적는다. (4)의 법 8 의 네 지표가 λ = 3 이고 θ, φ 가 ±1 인 경우와 같은 꼴이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 부분합 상수의 경계 경우와 지표표의 수치 확인"
---

:::statement
법 $q$의 디리클레 지표, $\mathfrak{X}_q$, 주 지표 $\chi_0$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]], 켤레 $\overline{\chi}$는 [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]], 실수값 디리클레 지표는 [[real-dirichlet-characters|실수값 디리클레 지표]], 르장드르 기호는 [[legendre-symbol|르장드르 기호]], $\mu_4 = \{1, i, -1, -i\}$는 [[roots-of-unity|1 의 거듭제곱근]]의 (5)의 것이다. 아래에서 정수 $n$이 "법 $q$로 $r$"이라는 것은 $n \equiv r \pmod q$라는 것이다.

다음이 성립한다.

1. (법 3) $\mathfrak{X}_3 = \{\chi_0, \chi\}$이고 $\chi \ne \chi_0$이다. 여기서 $\chi(n)$은 $n$이 법 $3$으로 $1$이면 $1$, $2$이면 $-1$, $0$이면 $0$이다. $\chi$는 실수값 디리클레 지표이고, 모든 정수 $n$에서 $\chi(n) = \iota\bigl(\left(\frac{n}{3}\right)\bigr)$이다.
2. (법 4) $\mathfrak{X}_4 = \{\chi_0, \chi\}$이고 $\chi \ne \chi_0$이다. 여기서 $\chi(n)$은 $n$이 법 $4$로 $1$이면 $1$, $3$이면 $-1$, $n$이 짝수이면 $0$이다. $\chi$는 실수값 디리클레 지표이다.
3. (법 5) $\omega \in \mu_4$마다 $\chi(2) = \omega$인 $\chi \in \mathfrak{X}_5$가 정확히 하나 있고, 그 값은 $n$이 법 $5$로 $1, 2, 3, 4, 0$이면 차례로 $1, \omega, \omega^3, \omega^2, 0$이다. $\mathfrak{X}_5$는 이 네 지표로 이루어진다. $\omega = 1$인 것은 $\chi_0$이고, $\omega = -1$인 것은 모든 정수 $n$에서 값이 $\iota\bigl(\left(\frac{n}{5}\right)\bigr)$인 실수값 디리클레 지표이다. $\omega = i$인 것과 $\omega = -i$인 것은 실수값이 아닌 디리클레 지표이고, 서로가 서로의 켤레이다.
4. (법 8) $\varepsilon, \varepsilon' \in \{1, -1\}$마다 $\chi(3) = \varepsilon$이고 $\chi(5) = \varepsilon'$인 $\chi \in \mathfrak{X}_8$이 정확히 하나 있고, 그 값은 $n$이 법 $8$로 $1, 3, 5, 7$이면 차례로 $1, \varepsilon, \varepsilon', \varepsilon\varepsilon'$이며 $n$이 짝수이면 $0$이다. $\mathfrak{X}_8$은 이 네 지표로 이루어지고, 넷 모두 실수값 디리클레 지표이다. $\varepsilon = \varepsilon' = 1$인 것은 $\chi_0$이고, $\varepsilon = -1$, $\varepsilon' = 1$인 것은 (2)의 $\chi$와 같은 함수 $\mathbb{Z} \to \mathbb{C}$이다.
:::

:::english
Dirichlet characters modulo $q$, $\mathfrak{X}_q$, the principal character $\chi_0$ and their numbered facts, the conjugate, real Dirichlet characters, the Legendre symbol and $\mu_4 = \{1, i, -1, -i\}$ are those of the corresponding entries. Below, "$n$ is $r$ modulo $q$" means $n \equiv r \pmod q$.

The following hold.

1. (Modulus 3) $\mathfrak{X}_3 = \{\chi_0, \chi\}$ with $\chi \ne \chi_0$, where $\chi(n)$ is $1$, $-1$, $0$ according as $n$ is $1$, $2$, $0$ modulo $3$. $\chi$ is a real Dirichlet character and $\chi(n) = \iota\bigl(\left(\frac{n}{3}\right)\bigr)$ for every integer $n$.
2. (Modulus 4) $\mathfrak{X}_4 = \{\chi_0, \chi\}$ with $\chi \ne \chi_0$, where $\chi(n)$ is $1$ if $n$ is $1$ modulo $4$, $-1$ if $n$ is $3$ modulo $4$, and $0$ if $n$ is even. $\chi$ is a real Dirichlet character.
3. (Modulus 5) For each $\omega \in \mu_4$ there is exactly one $\chi \in \mathfrak{X}_5$ with $\chi(2) = \omega$; its values are $1, \omega, \omega^3, \omega^2, 0$ according as $n$ is $1, 2, 3, 4, 0$ modulo $5$. $\mathfrak{X}_5$ consists of these four characters. The one with $\omega = 1$ is $\chi_0$, and the one with $\omega = -1$ is the real Dirichlet character with value $\iota\bigl(\left(\frac{n}{5}\right)\bigr)$ at every integer $n$. The ones with $\omega = i$ and $\omega = -i$ are non-real Dirichlet characters and are conjugates of each other.
4. (Modulus 8) For each $\varepsilon, \varepsilon' \in \{1, -1\}$ there is exactly one $\chi \in \mathfrak{X}_8$ with $\chi(3) = \varepsilon$ and $\chi(5) = \varepsilon'$; its values are $1, \varepsilon, \varepsilon', \varepsilon\varepsilon'$ according as $n$ is $1, 3, 5, 7$ modulo $8$, and $0$ for even $n$. $\mathfrak{X}_8$ consists of these four characters, and all four are real Dirichlet characters. The one with $\varepsilon = \varepsilon' = 1$ is $\chi_0$, and the one with $\varepsilon = -1$, $\varepsilon' = 1$ is the same function $\mathbb{Z} \to \mathbb{C}$ as the $\chi$ of (2).
:::

## 직관

법 $q$의 디리클레 지표는 $\varphi(q)$개이므로, 그만큼의 서로 다른 지표를 찾으면 전부를 찾은 것입니다. 법 $3$과 법 $4$는 $\varphi(q) = 2$이므로 주 지표 말고 하나만 찾으면 되고, 그 값은 $q$와 서로소인 두 잉여류에서 $1$과 $-1$입니다.

법 $5$에서는 $U(5)$가 $[2]$ 하나로 생성되므로 지표가 $2$에서의 값 하나로 정해지고, 그 값은 $4$제곱이 $1$인 수 넷 가운데 하나입니다. 그래서 값이 $i$나 $-i$인, 실수값이 아닌 지표가 처음 나타납니다. 법 $8$에서는 $U(8)$의 모든 원소가 제곱하면 $[1]$이 되므로 지표의 값은 모두 $1$이나 $-1$이고, $3$과 $5$에서의 값을 정하면 나머지가 정해집니다.

(4)의 마지막 문장처럼 한 함수가 두 법의 디리클레 지표일 수 있습니다. 법 $4$의 지표는 법 $8$로 합동인 정수에서도 값이 같고, $8$과 서로소가 아닌 정수, 곧 짝수에서 $0$이므로 법 $8$의 판정 조건도 만족합니다. 디리클레 지표는 함수 하나만으로는 법이 정해지지 않고, "법 $q$의"를 늘 함께 말해야 합니다.

## 증명

:::idea
(1)과 (2)는 주 지표가 아닌 지표 하나를 [[legendre-and-jacobi-symbols-as-dirichlet-characters|디리클레 지표인 르장드르·야코비 기호]]와 [[dirichlet-character|법 q 의 디리클레 지표]]의 (5)의 판정으로 만들고, 원소의 개수가 $2$라는 것으로 끝냅니다. (3)은 순환군의 1차원 지표가 생성원에서의 값으로 정해진다는 것을 씁니다. (4)는 값이 $3$과 $5$에서의 값으로 정해진다는 것과 원소의 개수를 맞대어 셉니다.
:::

:::hint
- 두 디리클레 지표가 $1, \dots, q$에서 값이 같으면 법 $q$로 합동인 정수에서 값이 같으므로 모든 정수에서 같습니다.
- 원소가 $k$개인 유한집합의 부분집합이 원소를 $k$개 가지면 전체와 같습니다([[subset-of-finite-set|유한집합의 부분집합]]의 (2)).
:::

:::proof
아래에서 다음을 여러 번 쓴다. 두 함수 $f, g : \mathbb{Z} \to \mathbb{C}$가 모두 "법 $q$로 합동인 정수에서 값이 같다"를 만족하고 $n = 1, \dots, q$에서 값이 같으면 $f = g$이다. [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 모든 정수는 법 $q$로 $0, 1, \dots, q - 1$ 가운데 하나와 합동이고, $0 \equiv q \pmod q$이기 때문이다. 디리클레 지표는 [[dirichlet-character|법 q 의 디리클레 지표]]의 (2)의 (ii)에 의해 이 조건을 만족한다. 이것을 (가)라 부른다. 또 $\mathfrak{X}_q$가 원소를 $\varphi(q)$개 갖고(디리클레 지표의 (1)) $\mathfrak{X}_q$의 서로 다른 원소 $\varphi(q)$개를 찾으면, 그것들의 집합은 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\mathfrak{X}_q$이다. 이것을 (나)라 부른다.

**1의 증명.** $3$은 소수이므로 [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(3) = 2$이다. [[legendre-and-jacobi-symbols-as-dirichlet-characters|디리클레 지표인 르장드르·야코비 기호]]의 (1), (2)에 의해 정수 $n$에서의 값이 $\iota\bigl(\left(\frac{n}{3}\right)\bigr)$인 함수 $\chi$는 법 $3$의 실수값 디리클레 지표이고 $\chi_0$가 아니다. (나)에 의해 $\mathfrak{X}_3 = \{\chi_0, \chi\}$이다. [[legendre-symbol|르장드르 기호]]의 (5)에 의해 $\left(\frac{1}{3}\right) = 1$이고, (1)에 의해 $\left(\frac{3}{3}\right) = 0$이며, (6)에 의해 $\left(\frac{1}{3}\right) + \left(\frac{2}{3}\right) = 0$이므로 $\left(\frac{2}{3}\right) = -1$이다. 르장드르 기호의 (2)에 의해 이 값들이 법 $3$으로 $1$, $2$, $0$인 정수에서의 값이다.

**2의 증명.** 진술의 $\chi$가 디리클레 지표의 (5)의 네 조건을 만족함을 보인다. 홀수 $n$은 법 $4$로 $1$이나 $3$이다. 법 $4$의 나머지 $0, 1, 2, 3$ 가운데 홀수는 $1$, $3$이고, $n$과 그 나머지는 차가 $4$의 배수라 짝홀이 같기 때문이다.

- (i) $1$은 법 $4$로 $1$이므로 $\chi(1) = 1$이다.
- (ii) $m \equiv n \pmod 4$이면 $m$과 $n$은 짝홀이 같고, 홀수이면 같은 나머지를 가지므로 $\chi(m) = \chi(n)$이다.
- (iii) $m$이나 $n$이 짝수이면 $mn$도 짝수이므로 $\chi(mn) = 0 = \chi(m)\chi(n)$이다. 둘 다 홀수이면 $m \equiv r$, $n \equiv r' \pmod 4$인 $r, r' \in \{1, 3\}$이 있고 [[congruence-arithmetic|합동식의 계산]]의 (2)에 의해 $mn \equiv rr' \pmod 4$이다. $1 \cdot 1 = 1$, $1 \cdot 3 = 3$, $3 \cdot 3 = 9 \equiv 1$이고 값의 곱도 $1 \cdot 1 = 1$, $1 \cdot (-1) = -1$, $(-1)(-1) = 1$이므로 $\chi(mn) = \chi(m)\chi(n)$이다.
- (iv) $\gcd(n, 4) \ne 1$이면 $n$과 $4$를 모두 나누는 $1$보다 큰 수가 있고, 그 수는 $4$의 약수 $2$나 $4$이므로 $n$은 짝수이고 $\chi(n) = 0$이다.

따라서 $\chi \in \mathfrak{X}_4$이다. 값이 $-1$, $0$, $1$뿐이므로 [[real-dirichlet-characters|실수값 디리클레 지표]]의 (1)에 의해 실수값 디리클레 지표이다. $\gcd(3, 4) = 1$이므로 $\chi_0(3) = 1 \ne -1 = \chi(3)$이고 $\chi \ne \chi_0$이다. $P_4 = \{1, 3\}$이므로 $\varphi(4) = 2$이고, (나)에 의해 $\mathfrak{X}_4 = \{\chi_0, \chi\}$이다.

**3의 증명.** $5$는 소수이므로 [[group-of-units-modulo-n|법 n 의 단원군]]의 (6)에 의해 $U(5) = \{[1], [2], [3], [4]\}$이고, $[2]^2 = [4]$, $[2]^3 = [8] = [3]$, $[2]^4 = [16] = [1]$이므로 $U(5)$는 $[2]$로 생성되는 [[cyclic-subgroup|순환군]]이다. [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (i)에 의해 $\omega \in \mu_4$마다 $\lambda([2]) = \omega$인 $U(5)$의 1차원 지표 $\lambda$가 정확히 하나 있고 모든 정수 $j$에서 $\lambda([2]^j) = \omega^j$이다. $\chi = \chi_\lambda$로 두면 $\chi(1) = \lambda([2]^4) = \omega^4 = 1$, $\chi(2) = \omega$, $\chi(3) = \lambda([2]^3) = \omega^3$, $\chi(4) = \lambda([2]^2) = \omega^2$, $\chi(5) = 0$이고, 디리클레 지표의 (2)의 (ii)에 의해 법 $5$로 합동인 정수에서 같은 값을 갖는다. $\chi' \in \mathfrak{X}_5$이고 $\chi'(2) = \omega$이면 $\chi' = \chi_{\lambda'}$에서 $\lambda'([2]) = \omega$이므로 위의 유일성에 의해 $\lambda' = \lambda$이고 $\chi' = \chi$이다. 서로 다른 $\omega$ 넷에서 $2$에서의 값이 다른 지표 넷을 얻고, [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(5) = 4$이므로 (나)에 의해 이것이 $\mathfrak{X}_5$ 전체이다.

$\omega = 1$이면 $n = 1, \dots, 5$에서 값이 $1, 1, 1, 1, 0$으로 디리클레 지표의 (4)의 $\chi_0$와 같으므로 (가)에 의해 $\chi = \chi_0$이다. $\omega = -1$이면 값이 $1, -1, -1, 1, 0$이다. 르장드르 기호의 (5)에 의해 $\left(\frac{1}{5}\right) = 1$이고 $\left(\frac{4}{5}\right) = \left(\frac{2^2}{5}\right) = 1$이다. 르장드르 기호의 (6)의 합이 $0$이므로 $\left(\frac{2}{5}\right) + \left(\frac{3}{5}\right) = -2$이고, (1)에 의해 두 값이 모두 $-1$ 이상이므로 둘 다 $-1$이다. 또 $\left(\frac{5}{5}\right) = 0$이다. 디리클레 지표인 르장드르·야코비 기호의 (1)에 의해 값이 $\iota\bigl(\left(\frac{n}{5}\right)\bigr)$인 함수는 법 $5$의 디리클레 지표이므로 (가)에 의해 이 둘은 같다.

$\omega = i$나 $\omega = -i$이면 $\chi(2) = \omega$는 허수부가 $1$이나 $-1$이어서 실수인 복소수가 아니므로([[complex-field|복소수체]]의 (3)) $\chi$는 실수값이 아닌 디리클레 지표이다. [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 (1)에 의해 $\overline{\chi} \in \mathfrak{X}_5$이고 $\overline{\chi}(2) = \overline{\omega}$이며, [[complex-conjugate|켤레복소수]]의 (1)에 의해 $\overline{i} = -i$, $\overline{-i} = i$이다. 위의 유일성에 의해 $\omega = i$인 지표의 켤레는 $\omega = -i$인 지표이고, 거꾸로도 그렇다.

**4의 증명.** $n = 1, \dots, 8$ 가운데 $8$과 서로소인 것은 홀수 $1, 3, 5, 7$이므로 $\varphi(8) = 4$이다. $\chi \in \mathfrak{X}_8$이라 하자. $9 \equiv 1$, $25 \equiv 1 \pmod 8$이므로 디리클레 지표의 (2)에 의해 $\chi(3)^2 = \chi(9) = \chi(1) = 1$이고 $\chi(5)^2 = \chi(25) = 1$이다. 따라서 $\chi(3)$과 $\chi(5)$는 $\mu_2 = \{1, -1\}$([[roots-of-unity|1 의 거듭제곱근]]의 (5))의 원소이다. $15 \equiv 7 \pmod 8$이므로 $\chi(7) = \chi(15) = \chi(3)\chi(5)$이고, $\chi(1) = 1$이며, 짝수 $n$에서는 $\gcd(n, 8) \ne 1$이므로 $\chi(n) = 0$이다. 곧 $\chi$의 $1, \dots, 8$에서의 값은 $(\chi(3), \chi(5))$로 정해지고, (가)에 의해 $\chi$ 자체가 정해진다.

$\chi$에 순서쌍 $(\chi(3), \chi(5))$를 대응시키는 함수 $\mathfrak{X}_8 \to \{1, -1\} \times \{1, -1\}$은 방금 본 것에 의해 단사이다. [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 그 상은 원소가 $|\mathfrak{X}_8| = 4$개이고, 원소가 $4$개인 공역의 부분집합이므로 유한집합의 부분집합의 (2)에 의해 공역 전체이다. 따라서 $\varepsilon, \varepsilon' \in \{1, -1\}$마다 $\chi(3) = \varepsilon$, $\chi(5) = \varepsilon'$인 $\chi$가 정확히 하나 있고, 그 값은 위에서 본 대로이다. 값이 모두 $-1$, $0$, $1$이므로 실수값 디리클레 지표의 (1)에 의해 넷 모두 실수값 디리클레 지표이다.

$\varepsilon = \varepsilon' = 1$이면 값이 홀수에서 $1$, 짝수에서 $0$이므로 디리클레 지표의 (4)에 의해 $\chi_0$이다. $\varepsilon = -1$, $\varepsilon' = 1$이면 법 $8$로 $1, 3, 5, 7$인 정수에서 값이 $1, -1, 1, -1$이고 짝수에서 $0$이다. 법 $8$로 $1$이나 $5$인 정수는 법 $4$로 $1$이고 $3$이나 $7$인 정수는 법 $4$로 $3$이므로, 이 값은 모든 정수에서 (2)의 $\chi$의 값과 같다. $\blacksquare$
:::

## 예시와 반례

:::example[법 8 의 네 지표의 표]
(4)의 네 지표의 $n = 1, 3, 5, 7$에서의 값은 다음과 같습니다(짝수에서는 모두 $0$입니다).

| $(\varepsilon, \varepsilon')$ | $1$ | $3$ | $5$ | $7$ |
|---|---|---|---|---|
| $(1, 1)$ | $1$ | $1$ | $1$ | $1$ |
| $(-1, 1)$ | $1$ | $-1$ | $1$ | $-1$ |
| $(1, -1)$ | $1$ | $1$ | $-1$ | $-1$ |
| $(-1, -1)$ | $1$ | $-1$ | $-1$ | $1$ |

주 지표가 아닌 세 줄은 각각 값의 합이 $0$이어서 [[orthogonality-of-dirichlet-characters|디리클레 지표의 직교 관계]]의 (1)과 맞습니다. 또 주 지표가 아닌 서로 다른 두 줄을 칸마다 곱하면 주 지표가 아닌 남은 한 줄이 나옵니다. 예컨대 둘째 줄과 셋째 줄의 곱은 $1, -1, -1, 1$로 넷째 줄입니다. 이것은 [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 (2)의 군 $\mathfrak{X}_8$의 곱입니다.
:::

:::counterexample[3, 5, 7 에서 모두 −1 인 함수는 법 8 의 지표가 아니다]
(4)의 값 $1, \varepsilon, \varepsilon', \varepsilon\varepsilon'$에서 $7$의 값은 $3$과 $5$의 값으로 정해집니다. 법 $8$로 $1, 3, 5, 7$인 정수에서 값이 $1, -1, -1, -1$이고 짝수에서 $0$인 함수 $f$는 $f(3)f(5) = 1$인데 $f(15) = f(7) = -1$이므로 [[dirichlet-character|법 q 의 디리클레 지표]]의 (5)의 (iii)을 어기고, 법 $8$의 디리클레 지표가 아닙니다.
:::

## 확인 질문

:::check[법 5 에서 $\omega = i$인 지표 $\chi$와 법 5 의 르장드르 기호의 지표는 어떤 관계인가?]
(3)에 의해 $\chi$의 값은 $1, i, -i, -1, 0$이고, 그 제곱 $\chi^2$의 값은 $1, -1, -1, 1, 0$입니다. 이것은 $\omega = -1$인 지표, 곧 르장드르 기호 $\left(\frac{n}{5}\right)$의 지표의 값입니다. 따라서 군 $\mathfrak{X}_5$에서 $\chi^2$이 르장드르 기호의 지표이고, 이것은 [[real-dirichlet-characters|실수값 디리클레 지표]]의 예 '법 5 의 실수값이 아닌 두 지표'와 같은 계산입니다.
:::

:::check[법 $3$의 주 지표가 아닌 지표는 법 $6$의 디리클레 지표인가?]
아닙니다. 법 $3$의 그 지표 $\chi$는 $\chi(2) = -1 \ne 0$인데, $\gcd(2, 6) = 2 \ne 1$이므로 법 $6$의 디리클레 지표라면 [[dirichlet-character|법 q 의 디리클레 지표]]의 (2)의 (iii)에 의해 $2$에서 $0$이어야 합니다. 법 $4$의 지표가 법 $8$의 지표도 된 것은, $4$와 서로소인 정수와 $8$과 서로소인 정수가 똑같이 홀수 전체이기 때문입니다.
:::
