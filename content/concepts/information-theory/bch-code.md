---
title: BCH 부호
title_en: BCH Code
aliases: [BCH 부호, 설계 거리, BCH code, Bose–Chaudhuri–Hocquenghem code, designed distance]
kind: definition
proof: full
field: information-theory
msc: ["94B15"]
level: undergrad
summary: 유한체 F 를 넓힌 유한체에서 위수가 n 인 원소 ω 와 0 이상인 정수 b, 2 이상 n 이하인 정수 δ 를 잡아, ω^b 부터 ω^{b+δ−2} 까지의 최소다항식의 최소공배수가 생성하는 길이 n 인 순환 부호를 BCH 부호라 하고 δ 를 그 설계 거리라 한다. 부호어는 정확히 다항식이 그 δ − 1 개의 거듭제곱을 모두 근으로 갖는 단어이고, 설계 거리를 늘리면 부호는 그 부분집합이 된다. 같은 b, δ 라도 ω 를 바꾸면 다른 순환 부호가 될 수 있고, δ ≤ n 이어도 영부호일 수 있다.
requires: [set, function, injective-surjective-bijective, ring, field, ring-homomorphism, integers-modulo-n, finite-integral-domain-is-a-field, characteristic-of-a-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, irreducible-polynomial, finite-products-in-a-commutative-ring, order-of-a-finite-field, element-of-order-n-in-extension-of-finite-field, least-common-multiple-of-polynomials, vector-space-over-a-field, block-code-and-minimum-distance, linear-code, cyclic-shift-and-cyclic-code, vectors-as-residues-mod-xn-minus-one, generator-polynomial-of-cyclic-code, dimension-of-cyclic-code, cyclic-code-examples, roots-of-cyclic-code, bch-bound]
sources:
  - ref: judson-abstract-algebra
    loc: "22장 Finite Fields, 22.2절 Polynomial Codes 의 BCH Codes 소절, 정의 문단, p.287; 같은 소절 Theorem 22.22, p.288; Example 22.23, pp.288–289; 22.4절 Exercise 11, p.289; Hints and Answers 의 22.4.11, p.334"
    checked: original
    note: "출처의 정의(p.287)는 d = 2r + 1(r ≥ 0)과 ℤ₂ 위의 primitive nth root of unity ω 를 잡고, ω^i 의 ℤ₂ 위의 최소다항식 m_i(x) 로 g(x) = lcm[m₁(x), m₂(x), …, m_{2r}(x)] 를 두어, R_n 의 순환 부호 ⟨g(t)⟩ 를 'the bch code of length n and distance d' 라 부른다. 이 항목의 정의는 이것을 아무 유한체 F, ι : F → E, 지수 b ≥ 0, 2 ≤ δ ≤ n 으로 넓힌 것이고, 출처의 경우는 F = ℤ₂, b = 1, δ = 2r + 1 이다. 출처의 r = 0 이면 lcm 을 잡을 m_i 가 하나도 없는데, 출처는 이 경우를 따로 말하지 않는다. 출처는 d 를 부호의 이름에 붙여 'distance d' 라 하고, 'By Theorem 22.21, the minimum distance of C is at least d' 라고 덧붙인다. 출처에서 designed, design, narrow 를 찾으면 22장에는 나오지 않으므로(design 은 16.5절 등 다른 장의 뜻), '설계 거리'(designed distance)라는 이름은 출처의 것이 아니다. 같은 소절의 머리 문단은 BCH 부호를 1959년의 A. Hocquenghem 과 1960년의 R. C. Bose, D. V. Ray-Chaudhuri 가 따로 찾았다고 적는다. (2)의 부호어 판정은 Theorem 22.22 의 (1)⇔(2)(p.288)를 이 정의로 옮긴 것이다. Example 22.23(pp.288–289)은 길이 15, d = 5 인 이진 BCH 부호를 만들고, 22.4절 Exercise 11(p.289)은 길이 7 과 15 인 BCH 부호를 모두 만들라고 한다. 예시 '같은 b와 δ에서 ω를 바꾸기'는 길이 7 인 이진 BCH 부호를 다루므로 그 연습문제와 같은 대상이고, 그 연습문제의 힌트(p.334)는 예시가 쓰는 분해 x⁷ − 1 = (x + 1)(x³ + x + 1)(x³ + x² + 1) 을 쓰라고 한다. 예시 '설계 거리 4인 길이 7인 이진 BCH 부호'와 반례 'δ ≤ n이어도 영부호인 BCH 부호'도 길이 7 인 이진 BCH 부호여서 같은 연습문제의 대상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$F$와 $E$는 [[order-of-a-finite-field|유한체]]이고 $\iota : F \to E$는 $\iota(1) = 1$인 단사인 [[ring-homomorphism|환 준동형]]이다($E = F$, $\iota$가 항등함수인 경우도 허락한다). 위수가 $n$인 원소와 $n \cdot 1$은 [[element-of-order-n-in-extension-of-finite-field|유한체의 확대에서 위수가 n인 원소]]의 것이고, $F$ 위의 최소다항식 $m_\beta$와 그 성질은 [[roots-of-cyclic-code|근으로 정한 순환 부호]]의 것이며, 최소공배수 $\operatorname{lcm}$은 [[least-common-multiple-of-polynomials|다항식의 최소공배수]]의 것이다. $\operatorname{pol}$은 [[vectors-as-residues-mod-xn-minus-one|단어와 Xⁿ − 1 로 나눈 나머지의 대응]]의 것이고, 순환 부호, 생성 다항식, "$g$가 생성하는 길이 $n$인 순환 부호"는 [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]의 것이다.

**BCH 부호.** $n$이 자연수이고 $\omega$가 $E$의 위수가 $n$인 원소이며, $b$가 $0$ 이상인 정수이고 $\delta$가 $2 \le \delta \le n$인 정수라 하자.
$$
g = \operatorname{lcm}\{m_{\omega^i} : b \le i \le b + \delta - 2\}
$$
가 생성하는 길이 $n$인 순환 부호를 $\omega$, $b$, $\delta$로 정한 $F$ 위의 길이 $n$인 **BCH 부호**(BCH code)라 하고, $\delta$를 그 **설계 거리**(designed distance)라 한다. 아래 (2)에 의해 이 $g$는 $X^n - 1$을 나누는 모닉 다항식이어서 이 순환 부호가 정해진다. 설계 거리는 $\omega$, $b$, $\delta$를 정할 때의 수이고, 같은 순환 부호가 다른 $\delta$로도 정해질 수 있다.

다음이 성립한다. 아래에서 $C$는 $\omega$, $b$, $\delta$로 정한 BCH 부호이고 $g$는 위의 최소공배수이다.

1. (위수가 $n$인 원소가 있을 조건) $E$에 위수가 $n$인 원소가 있으면 $F$에서 $n \cdot 1 \ne 0$이다. 거꾸로 $F$에서 $n \cdot 1 \ne 0$이면, 위수가 $n$인 원소를 갖는 유한체 $E$와 $\iota(1) = 1$인 단사인 환 준동형 $\iota : F \to E$가 있다.
2. (생성 다항식과 부호어)
   - (i) $g$는 모닉이고 $X^n - 1$을 나누며, $b \le i \le b + \delta - 2$인 모든 $i$에서 $g^{\iota}(\omega^i) = 0$이다. $C$의 생성 다항식은 $g$이고, $C$의 차원은 $n - \deg g$이다.
   - (ii) $x \in F^n$에 대하여 $x \in C$인 것은 정확히 $b \le i \le b + \delta - 2$인 모든 $i$에서 $\operatorname{pol}(x)^{\iota}(\omega^i) = 0$일 때, 곧 $\sum_{k=1}^{n} \iota(x_k)\,(\omega^i)^{k-1} = 0$일 때이다.
   - (iii) $C'$이 $F$ 위의 길이 $n$인 순환 부호이면, $C' \subseteq C$인 것은 정확히 $C'$의 생성 다항식이 $\omega^b, \dots, \omega^{b+\delta-2}$를 모두 근으로 가질 때(곧 그 계수를 $\iota$로 옮긴 다항식의 값이 모두 $0$일 때)이다. 따라서 $C$는 생성 다항식이 이 $\delta - 1$개의 원소를 모두 근으로 갖는 길이 $n$인 순환 부호 가운데 가장 크다.
3. (설계 거리를 늘리면) $\delta \le \delta' \le n$이고 $C'$이 $\omega$, $b$, $\delta'$로 정한 BCH 부호이면 $C' \subseteq C$이다.
4. ($q$제곱으로 같아지는 지수) $q = |F|$라 하자. $b \le i \le b + \delta - 2$이고 $b \le i' \le b + \delta - 2$인 두 지수가 $0$ 이상인 정수 $k$에 대하여 $i' \equiv q^k i \pmod n$을 만족하면 $m_{\omega^{i'}} = m_{\omega^i}$이다. 따라서 그런 $i'$를 위 집합에서 빼도 최소공배수 $g$는 같다.
:::

:::english
Let $F$ and $E$ be finite fields and $\iota : F \to E$ an injective ring homomorphism with $\iota(1) = 1$ (possibly $E = F$, $\iota$ the identity). Elements of order $n$, $m_\beta$, $\operatorname{lcm}$, $\operatorname{pol}$, cyclic codes and generator polynomials are those of the cited entries.

**BCH codes.** Let $n$ be a natural number, $\omega$ an element of order $n$ of $E$, $b \ge 0$ an integer and $\delta$ an integer with $2 \le \delta \le n$. The cyclic code of length $n$ generated by
$$
g = \operatorname{lcm}\{m_{\omega^i} : b \le i \le b + \delta - 2\}
$$
is called the **BCH code** of length $n$ over $F$ determined by $\omega$, $b$, $\delta$, and $\delta$ is its **designed distance**. By (2), $g$ is a monic divisor of $X^n - 1$, so this cyclic code is defined. The designed distance belongs to the data $(\omega, b, \delta)$; the same cyclic code may arise from a different $\delta$.

Below $C$ is the BCH code determined by $\omega$, $b$, $\delta$ and $g$ is the lcm above.

1. (When an element of order $n$ exists) If $E$ has an element of order $n$, then $n \cdot 1 \ne 0$ in $F$. Conversely, if $n \cdot 1 \ne 0$ in $F$, there are a finite field $E$ with an element of order $n$ and an injective ring homomorphism $\iota : F \to E$ with $\iota(1) = 1$.
2. (Generator polynomial and codewords)
   - (i) $g$ is monic, divides $X^n - 1$, and $g^{\iota}(\omega^i) = 0$ for $b \le i \le b + \delta - 2$. The generator polynomial of $C$ is $g$, and $\dim C = n - \deg g$.
   - (ii) For $x \in F^n$, $x \in C$ exactly when $\operatorname{pol}(x)^{\iota}(\omega^i) = 0$, i.e. $\sum_{k=1}^{n} \iota(x_k)(\omega^i)^{k-1} = 0$, for all $b \le i \le b + \delta - 2$.
   - (iii) If $C'$ is a cyclic code of length $n$ over $F$, then $C' \subseteq C$ exactly when the generator polynomial of $C'$ has $\omega^b, \dots, \omega^{b+\delta-2}$ as roots (after moving its coefficients by $\iota$). Hence $C$ is the largest cyclic code of length $n$ whose generator polynomial has all these $\delta - 1$ roots.
3. (Increasing the designed distance) If $\delta \le \delta' \le n$ and $C'$ is the BCH code determined by $\omega$, $b$, $\delta'$, then $C' \subseteq C$.
4. (Exponents identified by $q$-th powers) Let $q = |F|$. If two exponents $i$, $i'$ in $[b, b + \delta - 2]$ satisfy $i' \equiv q^k i \pmod n$ for some integer $k \ge 0$, then $m_{\omega^{i'}} = m_{\omega^i}$; so removing $i'$ from the index set does not change $g$.
:::

## 직관

[[roots-of-cyclic-code|근으로 정한 순환 부호]]는 위수가 $n$인 원소 $\omega$의 거듭제곱 몇 개를 근으로 정해 순환 부호를 만드는 방법입니다. BCH 부호는 그 거듭제곱을 **연속한** 것 $\omega^b, \omega^{b+1}, \dots, \omega^{b+\delta-2}$로 고른 경우입니다. 연속하게 고르는 까닭은 [[bch-bound|BCH 한계]]가 연속한 근 $\delta - 1$개에서 $0$이 아닌 부호어의 무게가 $\delta$ 이상이라는 것을 주기 때문입니다. 그래서 $\delta$는 "이 정도의 최소 거리를 얻으려고 설계한 값"이고, 이름도 설계 거리입니다. 실제 최소 거리는 $\delta$보다 클 수 있습니다.

생성 다항식은 근 하나마다 그 최소다항식을 모아 최소공배수를 잡은 것입니다. 최소다항식은 $\beta$와 $\beta^q$에서 같으므로((4)), 이진($q = 2$)이고 $b = 1$이면 $\omega^1$과 $\omega^2$, $\omega^2$와 $\omega^4$가 같은 최소다항식을 갖습니다. 그래서 짝수 지수의 근은 거의 덤으로 따라오고, $\delta - 1$개의 근을 요구해도 생성 다항식의 차수는 그만큼 커지지 않습니다. 출처가 $d = 2r + 1$로 두고 $m_1, \dots, m_{2r}$의 최소공배수를 잡는 것이 이 경우입니다.

BCH 부호는 $\omega$에 따라 정해집니다. 위수가 $n$인 원소는 보통 여럿이고, $\omega$를 바꾸면 같은 $b$, $\delta$에서도 생성 다항식이 바뀔 수 있습니다(아래 예시).

## 증명

:::idea
모두 [[roots-of-cyclic-code|근으로 정한 순환 부호]]의 (3)을 $A = \{b, \dots, b + \delta - 2\}$에 쓴 것이다. (3)은 $A \subseteq A'$이면 최소공배수가 나누어떨어진다는 것, (4)는 $q$제곱해도 최소다항식이 같다는 것이다.
:::

:::proof
[[roots-of-cyclic-code|근으로 정한 순환 부호]]를 "근 항목", [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]을 "생성 다항식 항목", [[least-common-multiple-of-polynomials|다항식의 최소공배수]]를 "lcm 항목"으로 줄여 부른다. $A = \{i \in \mathbb{Z} : b \le i \le b + \delta - 2\}$로 둔다. $\delta \ge 2$이므로 $b \in A$이고, $A$는 $0$ 이상인 정수의 공집합이 아닌 유한집합이다. 따라서 근 항목의 (3)을 이 $A$에 쓸 수 있고, 그 $g$가 위의 $g$이다.

**(1).** $\omega$가 $E$의 위수가 $n$인 원소이면 [[element-of-order-n-in-extension-of-finite-field|위수 항목]]의 (2)의 (iv)에 의해 $E$에서 $n \cdot 1 \ne 0$이고, 위수 항목의 (1)에 의해 $\operatorname{char} E \nmid n$이다. $\iota$가 $1$을 $1$로 보내는 단사인 환 준동형이므로 [[characteristic-of-a-ring|환의 표수]]의 (5)의 (ii)에 의해 $\operatorname{char} F = \operatorname{char} E$이고, 다시 위수 항목의 (1)을 $F$에 쓰면 $F$에서 $n \cdot 1 \ne 0$이다. 거꾸로는 위수 항목의 (4)이다.

**(2).** (i)의 첫 문장은 근 항목의 (3)의 (i)이다. 따라서 생성 다항식 항목의 (4)에 의해 $C$가 정해지고 그 생성 다항식은 $g$이며, [[dimension-of-cyclic-code|순환 부호의 차원]]의 (3)에 의해 차원은 $n - \deg g$이다. (ii)는 근 항목의 (3)의 (iii)이고, (iii)의 첫 문장은 근 항목의 (3)의 (iv)이다. 둘째 문장: 생성 다항식이 그 원소들을 모두 근으로 갖는 순환 부호는 첫 문장에 의해 $C$에 들고, $C$ 자신의 생성 다항식 $g$는 (i)에 의해 그 원소들을 근으로 가진다.

**(3).** $A' = \{i : b \le i \le b + \delta' - 2\}$라 하면 $A \subseteq A'$이므로 $\{m_{\omega^i} : i \in A\} \subseteq \{m_{\omega^i} : i \in A'\}$이고, lcm 항목의 (4)의 (ii)에 의해 $g \mid g'$이다. 여기서 $g'$은 $C'$의 생성 다항식이다((2)의 (i)를 $\delta'$에 쓴 것). 생성 다항식 항목의 (3)에 의해 $C' \subseteq C$이다.

**(4).** 근 항목의 (1)의 (vi)에 의해 $m_{\omega^{iq^k}} = m_{(\omega^i)^{q^k}} = m_{\omega^i}$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (iii)). $i' \equiv q^k i \pmod n$이므로 위수 항목의 (2)의 (i)에 의해 $\omega^{i'} = \omega^{q^k i}$이고, 따라서 $m_{\omega^{i'}} = m_{\omega^i}$이다. 그러면 $i'$를 빼도 집합 $\{m_{\omega^j} : j \in A\}$는 같다($i \ne i'$이면 $m_{\omega^i}$가 남아 있고, $i = i'$이면 빼는 것이 없다고 읽는다). 따라서 최소공배수도 같다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_2$의 원소 $[0], [1]$을 $0, 1$로 줄여 씁니다. 증명에서처럼 [[roots-of-cyclic-code|근으로 정한 순환 부호]]를 "근 항목", [[least-common-multiple-of-polynomials|다항식의 최소공배수]]를 "lcm 항목"으로 줄여 부르고, [[cyclic-code-examples|순환 부호의 예]]는 번호로 인용합니다.

:::example[같은 b와 δ에서 ω를 바꾸기]
$F = \mathbb{Z}_2$, $n = 7$이라 합시다. $\mathbb{Z}_2$에서 $7 \cdot 1 \ne 0$이므로 (1)에 의해 위수가 $7$인 원소를 갖는 유한체 $E$와 $\iota$가 있고, 근 항목의 (4)의 (iii)에 의해 $m_\omega = X^3 + X + 1$인 위수가 $7$인 원소 $\omega$를 고를 수 있습니다. 같은 항목의 (4)의 (ii), (iii)에 의해 $\omega' = \omega^6$도 위수가 $7$인 원소이고 $m_{\omega'} = m_{\omega^3} = X^3 + X^2 + 1$입니다. $b = 1$, $\delta = 3$이라 하면 근 항목의 (4)의 (ii)를 $\omega$와 $\omega'$에 각각 써서
$$
\begin{aligned}
\operatorname{lcm}\{m_{\omega}, m_{\omega^2}\} &= X^3 + X + 1, \\
\operatorname{lcm}\{m_{\omega'}, m_{\omega'^2}\} &= X^3 + X^2 + 1
\end{aligned}
$$
입니다(lcm 항목의 (4)의 (i)). 따라서 $\omega$, $1$, $3$으로 정한 BCH 부호는 $X^3 + X + 1$이 생성하는 순환 부호이고, $\omega'$, $1$, $3$으로 정한 BCH 부호는 $X^3 + X^2 + 1$이 생성하는 순환 부호입니다. [[cyclic-code-examples|순환 부호의 예]]의 (2)의 (iv)에 의해 이 둘은 차원이 $4$로 같지만 서로 다른 순환 부호입니다. $\delta = 2$로 바꿔도 $\operatorname{lcm}\{m_\omega\}$가 같으므로 $\omega$, $1$, $2$로 정한 BCH 부호는 $\omega$, $1$, $3$으로 정한 것과 같습니다. 같은 순환 부호의 설계 거리가 $2$도 되고 $3$도 되는 것입니다.
:::

:::example[설계 거리 4인 길이 7인 이진 BCH 부호]
첫째 예시의 $\omega$에서 $b = 1$, $\delta = 4$이면 지수는 $1, 2, 3$이고, 근 항목의 (4)의 (ii)에 의해 $m_\omega = m_{\omega^2} = X^3 + X + 1$, $m_{\omega^3} = X^3 + X^2 + 1$입니다. 두 다항식은 서로 다른 모닉 기약 다항식이므로 lcm 항목의 (5)에 의해
$$
g = (X^3 + X + 1)(X^3 + X^2 + 1)
$$
이고, 이것은 순환 부호의 예의 (1)에서 차원 $1$인 순환 부호의 생성 다항식입니다. (3)과 맞게 이 BCH 부호는 설계 거리 $3$의 것에 듭니다.
:::

:::counterexample[δ ≤ n이어도 영부호인 BCH 부호]
첫째 예시의 $\omega$에서 $b = 0$, $\delta = 7 = n$이면 지수는 $0, 1, \dots, 5$입니다. 근 항목의 (4)에 의해 이 지수들의 최소다항식은 $X + 1$, $X^3 + X + 1$, $X^3 + X^2 + 1$의 셋이고, 서로 다른 모닉 기약 다항식이므로
$$
\begin{aligned}
g &= (X + 1)(X^3 + X + 1) \\
&\quad\cdot (X^3 + X^2 + 1) \\
&= X^7 - 1
\end{aligned}
$$
입니다(lcm 항목의 (5), 순환 부호의 예의 (1)). [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]의 (2)의 (iii)에 의해 이 BCH 부호는 $\{0\}$입니다. 정의가 $\delta \le n$을 요구해도 영부호를 막지는 못합니다. 그래서 최소 거리에 관한 진술은 [[bch-bound|BCH 한계]]의 (2)처럼 $C \ne \{0\}$일 때만 말합니다.
:::

## 확인 질문

:::check[$\delta = 2$인 BCH 부호의 생성 다항식은 무엇인가?]
지수는 $b$ 하나이므로 $g = \operatorname{lcm}\{m_{\omega^b}\} = m_{\omega^b}$이다([[least-common-multiple-of-polynomials|다항식의 최소공배수]]의 (4)의 (i), $m_{\omega^b}$는 모닉). 부호어는 정확히 다항식이 $\omega^b$를 근으로 갖는 단어이다.
:::

:::check[$\mathbb{Z}_2$ 위에서 $n = 6$인 BCH 부호가 있는가?]
없다. 위수가 $6$인 원소가 있으려면 (1)에 의해 $\mathbb{Z}_2$에서 $6 \cdot 1 \ne 0$이어야 하는데 $6 \cdot [1] = [0]$이다. 표수 $2$인 체에는 위수가 $6$인 원소가 없다([[element-of-order-n-in-extension-of-finite-field|유한체의 확대에서 위수가 n인 원소]]의 (5)).
:::
