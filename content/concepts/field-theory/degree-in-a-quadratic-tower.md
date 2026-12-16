---
title: 이차 탑의 차수
title_en: Degrees in a Quadratic Tower
aliases: [이차 탑의 꼭대기의 차수, 차수는 2의 거듭제곱, 이차 탑 안의 원소의 차수, degree of an iterated quadratic extension, degree is a power of two]
kind: theorem
field: field-theory
msc: ["12F05"]
level: undergrad
summary: "ℂ 의 부분체 F 의 길이 r 인 이차 탑에서 꼭대기 F_r 의 F 위의 차수는 0 ≤ k ≤ r 인 정수 k 에 대한 2^k 이고, 2^r 인 것은 정확히 모든 단계의 차수가 2 일 때이다. 따라서 F 위의 이차 탑 안에 있는 복소수는 F 위에서 대수적이고 그 차수는 2 의 거듭제곱이다. 차수가 2 의 거듭제곱이 아니면 어떤 이차 탑 안에도 없다."
requires: [divisibility, prime-number, mathematical-induction, prime-power-divisors, ring, field, subfield, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, finite-extension-is-algebraic, tower-law, complex-number, complex-field, splitting-fields-in-complex-numbers, square-root-exists, rational-and-irrational-numbers, radical-extension, degree-two-extension, quadratic-tower]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Theorem 5.3.10 과 그 증명 (p.81)"
    checked: original
    note: "(3)은 출처 Theorem 5.3.10 의 증명(p.81, 'Then [M : Q] = 2^n for some n ≥ 0, by the tower law. But then deg_Q(x) = [Q(x) : Q] divides 2^n by Corollary 5.1.19, and is therefore a power of 2')과 같은 논법이다. 출처의 iterated quadratic 은 단계마다 차수가 정확히 2 이므로 꼭대기의 차수가 바로 2^n 이고, 이 항목의 이차 탑은 차수가 1 인 단계를 허락하므로 (1)에서 0 ≤ k ≤ r 인 2^k 로 진술한다. 출처는 밑체가 ℚ 인 ℝ 의 부분체에서 진술한다."
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Theorem 21.43 과 그 증명 (p.273)"
    checked: original
    note: "출처 Theorem 21.43(p.273)의 끝 문장은 'In particular, there exists an integer k > 0 such that [Q(α) : Q] = 2^k' 이고, 증명은 '[F_k : Q] = [F_k : F_{k−1}][F_{k−1} : F_{k−2}] ⋯ [F_1 : Q] = 2^k' 이다. 출처의 열은 F_i = F_{i−1}(√α_i) 이고 √α_i 가 F_{i−1} 에 이미 있을 수 있으므로 단계의 차수는 1 일 수 있고, 그러면 [F_k : Q] = 2^k 가 성립하지 않는다(이 항목의 (2)). 또 α ∈ ℚ 이면 [Q(α) : Q] = 1 = 2^0 이므로 'k > 0' 은 성립하지 않고, [Q(α) : Q] 는 꼭대기의 차수를 나누지만 그것과 같을 필요는 없다. 이 항목의 (3)은 'j ≥ 0 이고 [F(z) : F] = 2^j, 이것은 [F_r : F] 를 나눈다' 로 진술한다. 예시 '꼭대기의 차수보다 작은 원소의 차수' 가 차수가 꼭대기와 다른 원소의 예이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(차수 진술의 r = 0 경계, 출처 위치·강의 소개 대조)"
updated: 2026-12-16
---

:::statement
부분체, 확대체, 유한 확대, 차수 $[E : F]$는 [[subfield|부분체]]와 [[extension-field|확대체]]의 것이다. 대수적, 초월적, 원소의 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], $F(z)$는 [[simple-algebraic-extension|단순 대수적 확대]]의 것이다. 이차 탑, 그 꼭대기, "$F$ 위의 이차 탑 안에 있다"는 [[quadratic-tower|이차 탑]]의 것이다. 정수의 거듭제곱 $2^k$($2^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고, 나누어떨어짐은 [[divisibility|나누어떨어짐]]의 것이다.

**설정.** (1)–(3)에서 $F$는 $\mathbb{C}$의 부분체이고, $F_0, F_1, \dots, F_r$과 $\beta_1, \dots, \beta_r$은 $F$의 길이 $r$인 이차 탑이다.

1. (꼭대기의 차수) $0 \le i \le r$인 모든 $i$에서 $F_i$는 $F$의 유한 확대이고, $0 \le k \le i$이며 $[F_i : F] = 2^k$인 정수 $k$가 있다. 특히 $[F_r : F] = 2^k$이고 $0 \le k \le r$인 정수 $k$가 있으며, $[F_r : F]$는 $2^r$을 나눈다.
2. (차수가 $2^r$일 때) $[F_r : F] = 2^r$인 것은 정확히 $1 \le i \le r$인 모든 $i$에서 $\beta_i \notin F_{i-1}$일 때, 곧 모든 단계의 차수 $[F_i : F_{i-1}]$이 $2$일 때이다.
3. (꼭대기의 원소) $z \in F_r$이면 $z$는 $F$ 위에서 대수적이고, $[F(z) : F]$는 $[F_r : F]$를 나누며, $0 \le j \le r$이고 $[F(z) : F] = 2^j$인 정수 $j$가 있다.
4. (이차 탑 안의 수) $F$가 $\mathbb{C}$의 부분체이고 복소수 $z$가 $F$ 위의 이차 탑 안에 있으면, $z$는 $F$ 위에서 대수적이고 $[F(z) : F] = 2^j$인 $0$ 이상인 정수 $j$가 있다.
5. (대우) $F$가 $\mathbb{C}$의 부분체이고 복소수 $z$가 $F$ 위에서 초월적이거나, $F$ 위에서 대수적이지만 그 차수가 $0$ 이상인 어떤 정수 $j$에 대해서도 $2^j$가 아니면, $z$는 $F$ 위의 어떤 이차 탑 안에도 없다.
:::

:::english
Subfields, extension fields, finite extensions and the degree $[E : F]$ are as in the entries on subfields and extension fields. Algebraic and transcendental elements and the degree of an element are as in "Algebraic Elements and Minimal Polynomials", and $F(z)$ as in "Simple Algebraic Extensions". Quadratic towers, their tops and "lies in a quadratic tower over $F$" are as in "Quadratic Towers". Integer powers $2^k$ (with $2^0 = 1$) are as in "Powers of a Prime and Their Divisors", and divisibility as in "Divisibility".

**Setting.** In (1)–(3), $F$ is a subfield of $\mathbb{C}$ and $F_0, F_1, \dots, F_r$ together with $\beta_1, \dots, \beta_r$ is a quadratic tower of $F$ of length $r$.

1. (Degree of the top) For every $i$ with $0 \le i \le r$, $F_i$ is a finite extension of $F$ and there is an integer $k$ with $0 \le k \le i$ and $[F_i : F] = 2^k$. In particular $[F_r : F] = 2^k$ for some integer $k$ with $0 \le k \le r$, and $[F_r : F]$ divides $2^r$.
2. (When the degree is $2^r$) $[F_r : F] = 2^r$ exactly when $\beta_i \notin F_{i-1}$ for every $i$ with $1 \le i \le r$, that is, exactly when every step degree $[F_i : F_{i-1}]$ equals $2$.
3. (Elements of the top) If $z \in F_r$, then $z$ is algebraic over $F$, $[F(z) : F]$ divides $[F_r : F]$, and there is an integer $j$ with $0 \le j \le r$ and $[F(z) : F] = 2^j$.
4. (Numbers in a quadratic tower) If $F$ is a subfield of $\mathbb{C}$ and a complex number $z$ lies in a quadratic tower over $F$, then $z$ is algebraic over $F$ and $[F(z) : F] = 2^j$ for some integer $j \ge 0$.
5. (Contrapositive) If $F$ is a subfield of $\mathbb{C}$ and a complex number $z$ is transcendental over $F$, or is algebraic over $F$ but its degree is not $2^j$ for any integer $j \ge 0$, then $z$ lies in no quadratic tower over $F$.
:::

## 직관

이차 탑의 한 단계는 차수를 $1$배 아니면 $2$배로 만듭니다. 차수의 곱셈 공식에 의해 단계의 차수들을 곱하면 꼭대기의 차수가 되므로, 꼭대기의 차수는 $2$를 몇 번 곱한 수입니다((1)). 그 횟수는 차수가 $2$인 단계의 수이고, 길이 $r$보다 클 수 없습니다. 모든 단계가 정말로 새 원소를 붙일 때에만 $2^r$이 됩니다((2)).

꼭대기의 원소 $z$를 붙인 체 $F(z)$는 꼭대기 안의 체이므로, 그 차수는 꼭대기의 차수를 나눕니다. $2^k$의 양의 약수는 다시 $2$의 거듭제곱뿐이므로 $z$의 차수도 $2$의 거듭제곱입니다((3)). 그래서 차수가 $2$의 거듭제곱이 아닌 수, 예컨대 차수가 $3$인 수는 어떤 이차 탑 안에도 들 수 없습니다((5)). 초월적인 수도 마찬가지입니다.

## 증명

:::idea
(1)과 (2)는 $i$에 대한 귀납과 차수의 곱셈 공식이다. (3)은 원소의 차수가 꼭대기의 차수를 나눈다는 것과 $2^k$의 양의 약수가 $2^j$뿐이라는 것이다.
:::

:::hint
(2)에서 어느 단계의 차수가 $1$이면, 그 단계까지의 차수는 $2^k$이고 $k$가 단계의 번호보다 작습니다. 그 뒤로는 한 단계에 많아야 $2$배이므로 $2^r$에 닿을 수 없습니다.
:::

:::proof
아래에서 $1 \le i \le r$이면 [[quadratic-tower|이차 탑]]의 (2)에 의해 $F_i$는 $F_{i-1}$의 유한 확대이고 $e_i = [F_i : F_{i-1}]$은 $1$이거나 $2$이며, $e_i = 1$인 것은 정확히 $\beta_i \in F_{i-1}$일 때이다. 이차 탑의 (1)에 의해 $F \subseteq F_{i-1} \subseteq F_i$이고, [[subfield|부분체]]의 (5)의 (i)에 의해 $F$는 체 $F_{i-1}$의 부분체, $F_{i-1}$은 체 $F_i$의 부분체이다.

**1.** $i$에 대한 수학적 귀납법으로 보인다. $i = 0$이면 $F_0 = F$이고 [[extension-field|확대체]]의 (2)의 (ii)에 의해 $F$는 $F$의 유한 확대이며 $[F : F] = 1 = 2^0$이다.

$1 \le i \le r$이고 $F_{i-1}$이 $F$의 유한 확대이며 $0 \le k \le i - 1$이고 $[F_{i-1} : F] = 2^k$라 하자. [[tower-law|차수의 곱셈 공식]]의 (2)에 의해 $F_i$는 $F$의 유한 확대이고
$$
\begin{aligned}
[F_i : F] &= [F_i : F_{i-1}][F_{i-1} : F] \\
&= e_i \cdot 2^k
\end{aligned}
$$
이다. $e_i = 1$이면 $[F_i : F] = 2^k$이고 $0 \le k \le i$이다. $e_i = 2$이면 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (i)에 의해 $[F_i : F] = 2^{k+1}$이고 $0 \le k + 1 \le i$이다. 이것으로 귀납이 끝난다.

$[F_r : F] = 2^k$이고 $k \le r$이면, 같은 항목의 (2)에 의해 $2^k$는 $2^r$을 나눈다.

**2.** $0 \le i \le r$에 대하여 "$[F_i : F] = 2^i$인 것은 정확히 $1 \le l \le i$인 모든 $l$에서 $e_l = 2$일 때이다"를 $i$에 대한 귀납으로 보인다. $i = 0$이면 $[F_0 : F] = 1 = 2^0$이고 조건이 붙는 $l$이 없으므로 성립한다.

$1 \le i \le r$이고 $i - 1$에서 성립한다고 하자. (1)에 의해 $[F_{i-1} : F] = 2^k$이고 $0 \le k \le i - 1$인 $k$가 있고, (1)의 증명처럼 $[F_i : F] = e_i \cdot 2^k$이다.

- $1 \le l \le i$인 모든 $l$에서 $e_l = 2$이면, 귀납 가정에 의해 $[F_{i-1} : F] = 2^{i-1}$이고 $[F_i : F] = 2 \cdot 2^{i-1} = 2^i$이다.
- 거꾸로 $[F_i : F] = 2^i$라 하자. $e_i = 1$이면 $2^k = 2^i$이고, 소수의 거듭제곱과 그 약수의 (2)에 의해 $k = i$가 되어 $k \le i - 1$에 어긋난다. 따라서 $e_i = 2$이고 $2^{k+1} = 2^i$이므로 같은 (2)에 의해 $k = i - 1$, 곧 $[F_{i-1} : F] = 2^{i-1}$이다. 귀납 가정에 의해 $1 \le l \le i - 1$인 모든 $l$에서 $e_l = 2$이다.

$i = r$로 두고 $e_l = 2$가 정확히 $\beta_l \notin F_{l-1}$일 때라는 것을 쓰면 (2)가 나온다.

**3.** (1)에 의해 $F_r$은 $F$의 유한 확대이고 $[F_r : F] = 2^k$, $0 \le k \le r$이다. $z \in F_r$이므로 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)에 의해 $z$는 $F$ 위에서 대수적이고, 그 $F$ 위의 차수 $d$는 $[F_r : F]$를 나눈다. [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (iii)에 의해 $[F(z) : F] = d$이다. $d$는 최소다항식의 차수이므로 자연수이고, $2$는 [[prime-number|소수]]이므로 소수의 거듭제곱과 그 약수의 (3)에 의해 $0 \le j \le k$이고 $d = 2^j$인 정수 $j$가 있다. $k \le r$이므로 $j \le r$이다.

**4.** 꼭대기가 $z$를 원소로 갖는 $F$의 이차 탑을 잡고 (3)을 쓴다.

**5.** (4)의 대우이다. $z$가 어떤 이차 탑 안에 있다면 (4)에 의해 $z$는 $F$ 위에서 대수적이고 그 차수는 어떤 $j \ge 0$에 대한 $2^j$이다.
:::

## 예시와 반례

:::example[꼭대기의 차수보다 작은 원소의 차수]
$F = \iota(\mathbb{Q})$, $\beta_1 = \iota(\sqrt{2})$, $\beta_2 = i$, $F_1 = F(\beta_1)$, $F_2 = F_1(i)$로 두면 [[quadratic-tower|이차 탑]]의 예시 '$\sqrt{2}$와 $i$를 붙인 탑'에서처럼 이것은 $F$의 길이 $2$인 이차 탑입니다. [[square-root-exists|제곱근의 존재]]의 (3)에 의해 $\sqrt{2}$는 무리수이고 $\iota$는 단사이므로 $\beta_1 \notin F$입니다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $\iota(\mathbb{R})$는 $F$와 $\beta_1$을 포함하는 $\mathbb{C}$의 부분체이므로 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $F_1 \subseteq \iota(\mathbb{R})$이고, $\operatorname{Im} i = 1 \ne 0$이므로 [[complex-field|복소수체]]의 (2)의 (iii)에 의해 $i \notin \iota(\mathbb{R})$, 곧 $\beta_2 \notin F_1$입니다. (2)에 의해 $[F_2 : F] = 2^2 = 4$입니다. 한편 $z = \beta_1$은 $F_2$의 원소이고 [[degree-two-extension|차수가 2인 확대]]의 (2)의 (ii)에 의해 $[F(z) : F] = 2$입니다. (3)의 $[F(z) : F]$는 $[F_2 : F]$를 나누지만 같을 필요는 없습니다.
:::

:::counterexample[길이가 $r$이어도 꼭대기의 차수는 $2^r$이 아닐 수 있다]
[[quadratic-tower|이차 탑]]의 반례 '차수가 $1$인 단계가 있는 탑'은 근호 $i$, $1 + i$로 만든 $\iota(\mathbb{Q})$의 길이 $2$인 이차 탑이고, 둘째 근호 $1 + i$가 이미 $\iota(\mathbb{Q})(i)$에 있습니다. (2)에 의해 꼭대기의 차수는 $2^2$이 아니고, 실제로 꼭대기는 $\iota(\mathbb{Q})(i)$이므로 차수는 $2$입니다.
:::

## 확인 질문

:::check[$F$의 길이 $3$인 이차 탑의 꼭대기에 $[F(z) : F] = 6$인 $z$가 있을 수 있는가?]
없습니다. (3)에 의해 $[F(z) : F]$는 $0 \le j \le 3$인 $2^j$, 곧 $1$, $2$, $4$, $8$ 가운데 하나입니다.
:::

:::check[$F$의 이차 탑의 꼭대기가 $F$ 자신이면, 모든 근호가 앞 체에 이미 있어야 하는가?]
그렇습니다. [[quadratic-tower|이차 탑]]의 (1)에 의해 모든 $i$에서 $F \subseteq F_i \subseteq F_r = F$이므로 $F_i = F$입니다. 따라서 $1 \le i \le r$이면 $\beta_i \in F_i = F = F_{i-1}$입니다. 꼭대기의 차수로 말하면 $[F_r : F] = 1 = 2^0$이고, 이것이 $2^r$인 것은 $r = 0$일 때뿐입니다.
:::
