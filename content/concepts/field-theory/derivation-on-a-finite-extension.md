---
title: 유한 확대로 늘인 미분
title_en: Extending a Derivation to a Finite Extension
aliases: [대수적 확대의 미분, 미분의 대수적 확대로의 확장, 음함수의 미분, extension of a derivation to an algebraic extension, implicit differentiation]
kind: theorem
field: field-theory
msc: ["12H05", "12F10"]
level: undergrad
summary: 표수가 0 인 미분체의 유한 확대에는 미분이 정확히 하나로 늘어난다. 대수적인 원소의 미분은 최소다항식이 정하고, 그래서 체의 준동형은 대수적인 원소에서 저절로 미분과 교환한다. 유한 확대를 갈루아 확대 안에 넣고 켤레의 합을 셈하는 도구도 마련한다.
requires: [derivation-of-a-ring, derivations-on-a-rational-function-field, subfield, extension-field, ring-homomorphism, characteristic-of-a-ring, evaluation-homomorphism, formal-derivative, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, finite-extension-is-algebraic, splitting-field, separable-polynomial, automorphism-group-of-extension, fixed-field, order-of-galois-group]
proof: full
sources:
  - ref: mathlib4-differential-fields
    loc: "Mathlib/FieldTheory/Differential/Basic.lean:135–187 (differentialFiniteDimensional, uniqueDifferentialAlgebraFiniteDimensional); Mathlib/RingTheory/Derivation/MapCoeffs.lean:155–190 (algHom_deriv, algEquiv_deriv, algHom_deriv', algEquiv_deriv')"
    checked: original
    note: "출처는 유한 확대를 원소 하나로 생성하고(Field.exists_primitive_element) 다항식환의 몫으로 옮겨 미분을 만든다. 이 항목은 원소를 하나씩 붙이는 탑을 따라 만들고, 몫환을 거치지 않고 최소다항식의 배수에서 값이 0 이라는 것을 직접 본다. (3)은 algHom_deriv 를 밑체가 옮겨지는 경우까지 넓힌 것이다."
  - ref: singer-differential-galois
    loc: "1.2절 What is a Linear Differential Equation?, p.2"
    checked: original
    note: "출처는 글 전체에서 다루는 체의 표수를 0 으로 둔다. 이 항목의 표수의 가정도 같다."
  - ref: khovanskii-comments-on-ritt
    loc: "2.3.3.1절, Lemma 2.4 와 Theorem 2.5, p.10"
    checked: original
    note: "출처는 함수로 된 미분체 K 에 다항식의 근 z 를 붙인 K(z) 가 미분에 닫혀 있다는 것을 근의 등식을 미분해 보이고, 미분체의 동형이 K(z) 로 유일하게 늘어난다는 것은 같은 논법으로 얻는다고 적는다. (2)의 (i)이 그 계산이고, (3)은 대응하는 등식을 미분해 비교한다. 이 항목은 표수가 0 인 미분체에서 진술하고, 확대에 미분이 있다는 것(1)도 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 0 이 아니라는 가정이 빠진 설명 문장, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체, 미분 부분체, 미분 확대체, $a'$, 계수를 미분한 다항식 $f^{\delta}$는 [[derivation-of-a-ring|환의 미분]]의 것이다. 부분체는 [[subfield|부분체]], 유한 확대와 차수 $[L : K]$는 [[extension-field|확대체]], 대수적과 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], $K(\alpha)$는 [[simple-algebraic-extension|단순 대수적 확대]]의 것이다. 계수를 옮긴 다항식 $f^{\sigma}$는 [[evaluation-homomorphism|대입 준동형]], $\operatorname{Aut}(E/K)$는 [[automorphism-group-of-extension|확대의 자기동형군]]의 것이다. 다항식 $m$에 대하여 $m'$은 [[formal-derivative|형식적 도함수]]이다.

$K$가 [[characteristic-of-a-ring|표수]]가 $0$인 미분체라 하자. 다음이 성립한다.

1. (늘이기) $L$이 $K$의 유한 확대이면, $K$의 미분을 늘이는 $L$의 미분이 정확히 하나 있다.
2. (대수적인 원소의 미분) $L$이 $K$의 미분 확대체이고 $\alpha \in L$이 $K$ 위에서 대수적이며 $m$이 $\alpha$의 $K$ 위의 최소다항식이라 하자.
   - (i) $m'(\alpha) \ne 0$이고
     $$
     \alpha' = -\frac{m^{\delta}(\alpha)}{m'(\alpha)}
     $$
     이다. 따라서 $\alpha' \in K(\alpha)$이고 $K(\alpha)$는 $L$의 미분 부분체이다.
   - (ii) $L$의 모든 원소가 $K$ 위에서 대수적이면, $K \subseteq F$인 $L$의 모든 부분체 $F$는 $L$의 미분 부분체이다.
3. (체의 준동형은 미분과 교환한다) $L$이 모든 원소가 $K$ 위에서 대수적인 $K$의 미분 확대체이고, $K_1$이 미분체, $L_1$이 $K_1$의 미분 확대체라 하자. $\sigma : L \to L_1$이 $\sigma(1) = 1$인 [[ring-homomorphism|환 준동형]]이고 모든 $c \in K$에서 $\sigma(c) \in K_1$이고 $\sigma(c') = \sigma(c)'$이면, 모든 $a \in L$에서 $\sigma(a') = \sigma(a)'$이다. 특히 $L_1$도 $K$의 미분 확대체이고 $\sigma$가 $K$의 원소를 고정하면 그렇고, $\operatorname{Aut}(L/K)$의 모든 원소가 그렇다.
4. (갈루아 확대 안에 넣기) $L$이 $K$의 유한 확대이고 (1)의 미분을 갖는다고 하자. $L$의 미분 확대체 $E$로서 다음을 만족하는 것이 있다.
   - (i) $E$는 $K$의 유한 확대이고, $K$ 위의 어떤 다항식의 [[splitting-field|분해체]]이다.
   - (ii) $G = \operatorname{Aut}(E/K)$는 원소가 $[E : K]$개인 유한군이다. 모든 $\sigma \in G$와 $a \in E$에서 $\sigma(a') = \sigma(a)'$이다.
   - (iii) $a \in E$이고 모든 $\sigma \in G$에서 $\sigma(a) = a$이면 $a \in K$이다. 따라서 모든 $a \in E$에서 $\sum_{\sigma \in G} \sigma(a) \in K$이고, $a \in K$이면 이 합은 $|G| \cdot a$이다.
:::

:::english
Differential fields, differential subfields, differential extension fields, $a'$ and the polynomial $f^{\delta}$ with differentiated coefficients are those of derivations of a ring. Finite extensions, the degree $[L : K]$, algebraic elements, minimal polynomials, $K(\alpha)$, the polynomial $f^{\sigma}$ with transported coefficients and $\operatorname{Aut}(E/K)$ have their usual meaning. For a polynomial $m$, the symbol $m'$ is the formal derivative.

Let $K$ be a differential field of characteristic $0$. The following hold.

1. (Extension) If $L$ is a finite extension of $K$, there is exactly one derivation of $L$ extending the derivation of $K$.
2. (Derivative of an algebraic element) Let $L$ be a differential extension field of $K$, $\alpha \in L$ algebraic over $K$, and $m$ the minimal polynomial of $\alpha$ over $K$.
   - (i) We have $m'(\alpha) \ne 0$ and
     $$
     \alpha' = -\frac{m^{\delta}(\alpha)}{m'(\alpha)}.
     $$
     Hence $\alpha' \in K(\alpha)$, and $K(\alpha)$ is a differential subfield of $L$.
   - (ii) If every element of $L$ is algebraic over $K$, then every subfield $F$ of $L$ with $K \subseteq F$ is a differential subfield of $L$.
3. (Field homomorphisms commute with the derivation) Let $L$ be a differential extension field of $K$ all of whose elements are algebraic over $K$, let $K_1$ be a differential field and $L_1$ a differential extension field of $K_1$. If $\sigma : L \to L_1$ is a ring homomorphism with $\sigma(1) = 1$, and $\sigma(c) \in K_1$ and $\sigma(c') = \sigma(c)'$ for all $c \in K$, then $\sigma(a') = \sigma(a)'$ for all $a \in L$. In particular this holds if $L_1$ is also a differential extension field of $K$ and $\sigma$ fixes the elements of $K$, and it holds for every element of $\operatorname{Aut}(L/K)$.
4. (Embedding into a Galois extension) Let $L$ be a finite extension of $K$ with the derivation of (1). There is a differential extension field $E$ of $L$ with the following properties.
   - (i) $E$ is a finite extension of $K$ and a splitting field of some polynomial over $K$.
   - (ii) $G = \operatorname{Aut}(E/K)$ is a finite group with $[E : K]$ elements. For all $\sigma \in G$ and $a \in E$ we have $\sigma(a') = \sigma(a)'$.
   - (iii) If $a \in E$ and $\sigma(a) = a$ for all $\sigma \in G$, then $a \in K$. Hence $\sum_{\sigma \in G} \sigma(a) \in K$ for all $a \in E$, and if $a \in K$ this sum is $|G| \cdot a$.
:::

## 직관

미적분에서 $y^2 = x$의 양변을 미분하면 $2yy' = 1$이고 $y' = \dfrac{1}{2y}$을 얻습니다. $y$를 $x$의 식으로 풀지 않고도 도함수를 압니다. (2)는 이 음함수의 미분을 아무 미분체에서나 하는 것입니다. 다항식 관계 $m(\alpha) = 0$ 하나가 $\alpha$의 미분을 정합니다.

기차가 선로를 벗어나지 못하는 것과 비슷합니다. 새로 붙인 원소가 대수적으로 독립이면 미분을 마음대로 정할 수 있었지만, 대수적인 원소는 자신이 만족하는 방정식이라는 선로 위에서만 움직입니다. 그래서 정할 것이 남아 있지 않습니다.

(3)은 여기서 바로 따라옵니다. $\alpha'$은 $\alpha$와 $K$의 원소로 적은 하나의 식입니다. $K$를 고정하는 준동형은 그 식을 $\sigma(\alpha)$에 대한 같은 식으로 옮기는데, 그것이 바로 $\sigma(\alpha)$의 미분입니다. 미분에 관한 조건을 하나도 두지 않았는데 미분과 교환하게 됩니다.

(4)의 쓰임은 평균을 내는 것입니다. $L$에서 성립하는 등식에 $G$의 모든 원소를 써서 더하면 양변이 $K$로 내려옵니다. (ii) 덕분에 이때 미분의 꼴이 보존됩니다.

## 증명

:::idea
원소 하나를 붙일 때는 다항식환에서 $K(\alpha)$로 가는 미분을 만들되, 최소다항식의 값이 $0$이 되도록 $X$의 값을 고른다. 유한 확대는 이것을 되풀이한 탑이다. 하나뿐이라는 것은 (2)의 식에서 나온다.
:::

:::hint
$X$를 $b$로 보내는 미분이 $m$을 $0$으로 보내려면 $m^{\delta}(\alpha) + m'(\alpha)b = 0$이어야 합니다. $m'(\alpha)$가 $0$이 아닌 까닭은 무엇입니까?
:::

:::hint
(4)에서는 먼저 $L$을 생성하는 원소들의 최소다항식을 곱하고 그 분해체를 $L$ 위에서 만든 다음, $K$ 위에서도 분해체가 되도록 줄여 보세요.
:::

:::proof
**2.** (i) $\deg m \ge 1$이고 표수가 $0$이므로 [[formal-derivative|형식적 도함수]]의 (5)에 의해 $m' \ne 0$이고 $\deg m' < \deg m$이다. 대수적 원소와 최소다항식의 (3)의 (ii)에 의해 $m'(\alpha) \ne 0$이다. [[derivation-of-a-ring|환의 미분]]의 (5)의 (i)에 의해 $0 = m(\alpha)' = m^{\delta}(\alpha) + m'(\alpha)\alpha'$이므로 식을 얻고, 오른쪽은 $K(\alpha)$에 속한다. [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (5)의 (ii)에 의해 $K(\alpha)$는 미분 부분체이다.

(ii) $a \in F$이면 (i)에 의해 $a' \in K(a)$이고, $K(a) \subseteq F$이다.

**1.** *하나뿐.* [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)에 의해 $L$의 모든 원소는 $K$ 위에서 대수적이다. $K$의 미분을 늘이는 $L$의 미분이 무엇이든 (2)의 (i)의 식이 그 값을 정한다.

*원소 하나를 붙일 때.* $F$가 $K$의 미분을 늘인 미분을 갖는 $L$의 부분체이고 $K \subseteq F$이며 $\alpha \in L$이라 하자. $\alpha$는 $F$ 위에서 대수적이다. $m$이 $\alpha$의 $F$ 위의 최소다항식이고
$$
b = -\frac{m^{\delta}(\alpha)}{m'(\alpha)}
$$
이라 하자. $m'(\alpha) \ne 0$이라는 것은 (2)의 (i)의 증명과 같다. $\varepsilon : F[X] \to F(\alpha)$가 $g$를 $g(\alpha)$로 보내는 준동형일 때, 환의 미분의 (4)에 의해 $\varepsilon$을 따르는 미분 $D_1 : F[X] \to F(\alpha)$로서
$$
D_1(g) = g^{\delta}(\alpha) + g'(\alpha)\,b
$$
인 것이 있다. $b$를 고른 방법에 의해 $D_1(m) = 0$이다. 따라서 모든 $h \in F[X]$에서
$$
\begin{aligned}
D_1(mh) &= m(\alpha)D_1(h) \\
&\quad + h(\alpha)D_1(m) = 0
\end{aligned}
$$
이다. $g(\alpha) = g_1(\alpha)$이면 $m \mid g - g_1$이므로([[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (4)) $D_1(g) = D_1(g_1)$이다. $F(\alpha) = \{g(\alpha) : g \in F[X]\}$이므로 $g(\alpha)$를 $D_1(g)$로 보내는 함수 $F(\alpha) \to F(\alpha)$가 정해지고, $\varepsilon$이 준동형이므로 이 함수는 $F(\alpha)$의 미분이다. 상수 $c \in F$는 $c'$으로 간다.

*유한 확대.* 유한 확대와 대수적 확대의 (5)에 의해 $L = K(\alpha_1, \dots, \alpha_r)$인 대수적 원소들이 있다($r \ge 0$). $K$에서 시작해 $\alpha_1, \dots, \alpha_r$을 차례로 붙이며 위의 단계를 $r$번 쓰면 $L$에 $K$의 미분을 늘이는 미분을 얻는다.

**3.** $a \in L$이고 $m$이 $a$의 $K$ 위의 최소다항식이라 하자. $\sigma(m(a)) = m^{\sigma}(\sigma(a)) = 0$이고 $m^{\sigma}$는 $K_1$ 위의 다항식이다. 가정에 의해 $m^{\delta}$의 계수를 $\sigma$로 옮긴 것은 $m^{\sigma}$의 계수를 미분한 것이고, 형식적 도함수의 (7)에 의해 $(m')^{\sigma} = (m^{\sigma})'$이다. $m^{\sigma}(\sigma(a)) = 0$을 $L_1$에서 미분하면
$$
0 = \sigma(m^{\delta}(a)) + \sigma(m'(a))\,\sigma(a)'
$$
이고, $m(a) = 0$을 $L$에서 미분하고 $\sigma$를 쓰면
$$
0 = \sigma(m^{\delta}(a)) + \sigma(m'(a))\,\sigma(a')
$$
이다. $m'(a) \ne 0$이고 $\sigma$는 단사이므로 $\sigma(m'(a)) \ne 0$이다. 두 식을 빼면 $\sigma(a') = \sigma(a)'$이다. 특별한 경우들은 $K_1 = K$로 둔 것이다.

**4.** *체를 만든다.* $L = K(\alpha_1, \dots, \alpha_r)$이고 $m_i$가 $\alpha_i$의 $K$ 위의 최소다항식이라 하자. $f = X\,m_1 \cdots m_r \in K[X]$로 두면 $\deg f \ge 1$이다. $f$를 $L[X]$의 원소로 보고 분해체의 (10)을 쓰면, 체 $E_1$과 $\iota(1) = 1$인 단사인 환 준동형 $\iota : L \to E_1$이 있어 $f^{\iota}$가 $E_1$에서 분해된다. $f^{\iota}$의 계수는 $\iota(K)$에 속한다. 분해체의 (9)에 의해, $\iota(K)$에 $E_1$ 안의 $f^{\iota}$의 근을 모두 붙인 체 $E_2$는 $\iota(K)$ 위에서 $f^{\iota}$의 분해체이다. $\iota(\alpha_i)$는 $f^{\iota}$의 근이므로 유한 확대와 대수적 확대의 (2)에 의해 $\iota(L) \subseteq E_2$이다.

유리함수체의 미분의 (2)를 $\iota : L \to E_2$에 쓰면 $L$을 부분체로 갖는 체 $E$와 환 동형사상 $g : E_2 \to E$로서 $g(\iota(a)) = a$인 것이 있다. $g(\iota(K)) = K$이고 $f^{\iota}$의 계수를 $g$로 옮기면 $f$이다. 분해체의 (5)와 유한 확대와 대수적 확대의 (2)에 의해 $f$는 $E$에서 분해되고 $E$는 $K$에 $f$의 근을 모두 붙인 체이므로, 분해체의 (6)의 (ii)에 의해 $E$는 $K$ 위에서 $f$의 분해체이다.

*(i)과 미분.* 분해체의 (6)의 (iii)에 의해 $E$는 $K$의 유한 확대이고, 분해체의 (8)에 의해 $L$ 위에서도 $f$의 분해체이므로 $L$의 유한 확대이다. (1)을 $L$과 $E$에 쓰면 $E$는 $L$의 미분을 늘이는 미분을 갖는다. 이것은 $K$의 미분도 늘인다.

*(ii).* 표수가 $0$이므로 [[separable-polynomial|근이 서로 다른 다항식]]의 (5)에 의해 $f$의 $K$ 위의 모닉 기약 인수마다 $E$에서 근이 서로 다르다. [[order-of-galois-group|분해체의 갈루아 군의 위수]]의 (1)에 의해 $|G| = [E : K]$이다. 미분과 교환한다는 것은 (3)이다.

*(iii).* 분해체의 갈루아 군의 위수의 (3)에 의해 $G$의 [[fixed-field|고정체]]는 $K$이다. $s = \sum_{\sigma \in G} \sigma(a)$이고 $\tau \in G$이면 $\tau(s) = \sum_{\sigma \in G} (\tau\sigma)(a) = s$이다. $\sigma$가 $G$를 한 번씩 지나면 $\tau\sigma$도 그렇기 때문이다. 따라서 $s \in K$이다. $a \in K$이면 모든 항이 $a$이다.
:::

## 예시와 반례

:::example[제곱근의 미분]
$K$가 표수가 $0$인 미분체이고 $P \in K$, $w^2 = P$이며 $w \notin K$라 합시다. $m = X^2 - P$이므로 $m^{\delta} = -P'$, $m' = 2X$이고
$$
w' = \frac{P'}{2w} = \frac{P'}{2P}\,w
$$
입니다. $a, b \in K$이면 $(a + bw)' = a' + \bigl(b' + \dfrac{bP'}{2P}\bigr)w$입니다. $w$를 $-w$로 보내는 자기동형을 이 식에 쓰면 $w$의 계수의 부호만 바뀌므로, (3)이 말하는 대로 미분과 교환합니다.
:::

:::example[삼차방정식의 근의 미분]
$k(z)$가 표수가 $0$인 체 $k$ 위의 $z$의 유리함수체이고 $k$의 원소는 상수, $z' = 1$이라 합시다. $k(z)$의 미분 확대체의 원소 $\alpha$가 $\alpha^3 + \alpha = z$를 만족하면, 양변을 미분해 $(3\alpha^2 + 1)\alpha' = 1$을 얻습니다. 따라서 $3\alpha^2 + 1 \ne 0$이고 $\alpha' = \dfrac{1}{3\alpha^2 + 1}$입니다. 삼차방정식을 풀지 않고 근의 미분을 알았습니다.
:::

:::example[켤레를 더해 아래로 내리기]
앞의 제곱근의 예에서 $L = K(w)$는 $X^2 - P$의 분해체이고 $G$는 항등함수와 $w$를 $-w$로 보내는 $\sigma$로 이루어집니다. $x = a + bw$이면 $x + \sigma(x) = 2a \in K$입니다. $g = x'$인 $g \in K$가 있으면 양변에 $\sigma$를 써서 더해 $2g = (2a)'$, 곧 $g = a'$을 얻습니다. $K$의 원소가 $L$에서 적분되면 이미 $K$에서 적분된다는 뜻입니다.
:::

:::counterexample[표수가 소수일 때]
$F$가 표수가 소수 $p$인 체이고 $L$이 $F$ 위의 $w$의 유리함수체라 합시다. $K = F(w^p)$이면 $w$는 $K$ 위에서 $X^p - w^p$의 근이므로 $L = K(w)$는 $K$의 유한 확대입니다. $L$의 어떤 미분에서도 $(w^p)' = p \cdot w^{p-1}w' = 0$입니다. 그런데 $K$는 $F$ 위의 $w^p$의 유리함수체이므로 $K$에는 $(w^p)' = 1$인 미분이 있고, 이것은 $L$로 늘어나지 않습니다.
:::

## 확인 질문

:::check[K 의 원소가 모두 상수일 때 K 의 유한 확대 L 의 미분은 무엇인가?]
영함수입니다. (2)의 식에서 $m^{\delta} = 0$이므로 모든 $\alpha$에서 $\alpha' = 0$입니다. (1)에 의해서도 알 수 있습니다. 영함수가 $K$의 미분을 늘이는 미분이고 그런 미분은 하나뿐입니다.
:::

:::check[표수가 0 인 미분체 K 의 원소 a ≠ 0 에 대해 α³ = a 이면 α 의 로그 미분은 무엇인가?]
$\dfrac{\alpha'}{\alpha} = \dfrac{1}{3} \cdot \dfrac{a'}{a}$입니다. $\alpha^3 = a$의 로그 미분을 취하면 $3 \cdot \dfrac{\alpha'}{\alpha} = \dfrac{a'}{a}$이기 때문입니다. $X^3 - a$가 $K$ 위에서 기약인지 따질 필요가 없습니다.
:::
