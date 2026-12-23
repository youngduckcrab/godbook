---
title: 수체
title_en: Number Field
aliases: [number field, algebraic number field, 대수적 수체, 유리수체의 유한 확대, "ℚ 의 유한 확대", 수체의 차수]
kind: definition
field: field-theory
msc: ["11R04", "12F05"]
level: undergrad
summary: "복소수체의 부분체로서 유리수를 옮긴 체 ι(ℚ) 의 유한 확대인 것을 수체라 하고, 그 확대의 차수를 수체의 차수라 한다. ι(ℚ) 에 대수적인 복소수를 유한 개 붙이면 수체가 되고, 모든 수체는 대수적 정수 하나를 붙여 얻는다. 수체의 부분체는 수체이고, 이차 수체와 원분체가 그 예이다."
requires: [complex-field, subfield, splitting-fields-in-complex-numbers, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, finite-extension-is-algebraic, primitive-element, algebraic-integer, quadratic-field, cyclotomic-field, euler-phi-function, rational-numbers-field, finite-sums-in-a-ring, primitive-element-theorem, tower-law, quadratic-fields-are-distinct, eisenstein-criterion]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "3장 Extensions of Complex Number Fields, 수체의 정의와 예 pp.15–16; 4장 The Primitive Element Theorem, 원시원의 정의 p.18, Lemma 13 p.19, Exercise p.20; 6장 Algebraic Integers and Number Rings, Lemma 28 과 그 뒤 문단 p.36"
    checked: original
    note: "출처는 수체를 복소수체의 부분체 가운데 ℚ 의 유한 확대인 것으로 정의한다. 이 항목의 정의와 같은 꼴이고, 이 항목은 ℚ 대신 ι 로 옮긴 ι(ℚ) 를 쓴다. Lemma 13 은 F 위에서 대수적인 원소를 유한 개 붙인 체가 단순 확대라는 것이다. 이 항목의 (4)의 (i)은 이것을 앞 강의의 원시원 정리로 얻는다. Lemma 28 은 ℚ 위에서 대수적인 수에 0 이 아닌 정수를 곱해 대수적 정수로 만들 수 있다는 것이고, 출처는 증명을 연습으로 남긴다. 그 뒤 문단은 원시원을 대수적 정수로 잡을 수 있다고 적는다. (3)과 (4)의 (ii)에 해당한다. p.20 의 연습은 √2 와 3 의 세제곱근을 함께 붙인 체의 차수를 묻는다. '세제곱근과 제곱근을 함께 붙인 체'와 같은 발상이다. pp.15–16 은 수체의 예로 이차 수체와 원분체를 든다. (6)의 (i)과 겹친다."
  - ref: stein-algebraic-number-theory
    loc: "2.3.2절 Number fields, rings of integers, and orders, Definition 2.3.12 p.30; Lemma 2.3.19 p.32"
    checked: original
    note: "Definition 2.3.12 는 수체를 ℚ 를 포함하고 ℚ 위의 벡터공간으로서 차원이 유한한 체로 정의한다. ℂ 의 부분체일 것을 요구하지 않으므로 이 항목의 정의보다 넓다. Lemma 2.3.19 는 정수환 O_K 에 대하여 ℚO_K = K 를 진술한다. 이 항목의 (3)과 같은 내용을 담고 있다."
  - ref: chen-napkin
    loc: "Algebraic integers 장, Number fields 절, definition alg-NT/numfield.tex:187–191, example [Adjoining an algebraic number] :212–217, example [Non-examples of number fields] :218–221; Primitive element theorem, and monogenic extensions 절, Theorem [Artin's primitive element theorem] :231–236; The ring of integers 장, The ring of integers 절, Theorem alg-NT/norm-trace.tex:319–324; Algebraic integers 장, 끝의 문제 절, Problem alg-NT/numfield.tex:251–254"
    checked: original
    note: "출처의 정의도 ℚ 를 부분체로 포함하고 ℚ 위에서 유한차원인 체이다. 출처는 ℝ 과 ℂ 가 'there is no finite ℚ-basis' 이므로 수체가 아니라고 적고, 유한한 기저가 없다는 것은 증명하지 않는다. 이 항목의 반례 '복소수체와 실수를 옮긴 체'는 이것을 기약 다항식의 차수로 증명한다. norm-trace.tex 의 정리는 수체의 원소마다 어떤 정수 n 에서 nx 가 정수환에 든다는 것이고, 증명은 연습으로 남긴다. (3)과 같은 내용이다. 251–254행의 문제는 √2 와 3 의 세제곱근의 합을 근으로 갖는 정수 계수 다항식을 찾는 것이다. 제곱근과 세제곱근을 함께 다룬다는 점에서 '세제곱근과 제곱근을 함께 붙인 체'와 이어진다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
체 $\mathbb{C}$와 함수 $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]]의 것이고, 부분체는 [[subfield|부분체]]의 것이다. $\iota(\mathbb{Q})$와 환 동형사상 $\iota_{\mathbb{Q}} : \mathbb{Q} \to \iota(\mathbb{Q})$, $g \in \mathbb{Q}[X]$의 계수를 옮긴 $g^{\iota} \in \iota(\mathbb{Q})[X]$, $\iota(\mathbb{Q})$에 $f$의 근을 모두 붙인 체 $\iota(\mathbb{Q})(R)$은 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다. 유한 확대와 차수 $[E : F]$는 [[extension-field|확대체]], 대수적과 최소다항식과 원소의 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], $F(\alpha)$는 [[simple-algebraic-extension|단순 대수적 확대]], $F(\alpha_1, \dots, \alpha_k)$는 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]], 원시원은 [[primitive-element|원시원]]의 것이다. 대수적 정수는 [[algebraic-integer|대수적 정수]], $\sqrt{d}$와 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$는 [[quadratic-field|이차 수체]], $\omega_n$과 $n$번째 원분체 $\iota(\mathbb{Q})(\omega_n)$은 [[cyclotomic-field|원분체]]의 것이다.

**정의.** $K$가 **수체**(number field)인 것은 정확히 $K$가 $\mathbb{C}$의 부분체이고 $\iota(\mathbb{Q})$의 유한 확대일 때이다. ℂ 안의 분해체의 (1)의 (i)에 의해 $\mathbb{C}$의 부분체 $K$는 언제나 $\iota(\mathbb{Q})$를 포함하고, 부분체의 (5)의 (i)에 의해 $\iota(\mathbb{Q})$는 $K$의 부분체이다. 차수 $[K : \iota(\mathbb{Q})]$를 수체 $K$의 **차수**(degree)라 한다. 수체를 벡터공간으로 볼 때는 $\iota(\mathbb{Q})$ 위의 벡터공간으로 보고, 원소의 차수, 최소다항식, 원시원도 따로 말하지 않으면 $\iota(\mathbb{Q})$ 위의 것이다.

다음이 성립한다. 아래에서 $K$는 차수가 $n$인 수체이다.

1. (차수와 원소) $n \ge 1$이고, $n = 1$인 것은 정확히 $K = \iota(\mathbb{Q})$일 때이다. $K$의 모든 원소는 $\iota(\mathbb{Q})$ 위에서 대수적이고 그 차수는 $n$을 나눈다.
2. (대수적인 수를 붙인 체) $k$가 $0$ 이상인 정수이고 $\alpha_1, \dots, \alpha_k$가 $\iota(\mathbb{Q})$ 위에서 대수적인 복소수의 열이면 $\iota(\mathbb{Q})(\alpha_1, \dots, \alpha_k)$는 수체이다. 대수적 정수는 $\iota(\mathbb{Q})$ 위에서 대수적이다.
3. (분모를 없애기) 복소수 $z$가 $\iota(\mathbb{Q})$ 위에서 대수적이면, $\iota(c)\,z$가 대수적 정수인 자연수 $c$가 있다.
4. (원시원)
   - (i) $K$의 원시원이 있다. $\gamma$가 $K$의 원시원이면 $\gamma$의 차수는 $n$이고 $K = \iota(\mathbb{Q})(\gamma)$이며, $1, \gamma, \dots, \gamma^{n-1}$은 $K$의 $\iota(\mathbb{Q})$ 위의 기저이다.
   - (ii) $K$의 원시원 가운데 대수적 정수인 것이 있다.
5. (부분체와 더 큰 수체)
   - (i) $M$이 $\mathbb{C}$의 부분체이고 $M \subseteq K$이면, $M$은 수체이고 $K$는 $M$의 유한 확대이며 $n = [K : M]\,[M : \iota(\mathbb{Q})]$이다.
   - (ii) $L$이 수체이면 $K \subseteq E$이고 $L \subseteq E$인 수체 $E$가 있다.
   - (iii) $\gamma$가 $K$의 원시원이고 $f$가 그 최소다항식이며 $R$이 $f$의 $\mathbb{C}$ 안의 근 전체의 집합이면, $\iota(\mathbb{Q})(R)$은 $K$를 포함하는 수체이고 $\iota(\mathbb{Q})$ 위에서 $f$의 분해체이다.
6. (예)
   - (i) $\iota(\mathbb{Q})$는 차수가 $1$인 수체이고, 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$는 차수가 $2$인 수체이며, $m$이 자연수이면 $\iota(\mathbb{Q})(\omega_m)$은 차수가 $\varphi(m)$인 수체이다. $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다.
   - (ii) $n = 2$이면 $K = \iota(\mathbb{Q})(\sqrt{d})$인 $1$이 아닌 제곱 인수가 없는 정수 $d$가 정확히 하나 있다.
:::

:::english
The field $\mathbb{C}$ and the map $\iota : \mathbb{R} \to \mathbb{C}$ are as in the entry on the field of complex numbers; the field $\iota(\mathbb{Q})$, the ring isomorphism $\iota_{\mathbb{Q}} : \mathbb{Q} \to \iota(\mathbb{Q})$ and $\iota(\mathbb{Q})(R)$ are as in the entry on splitting fields inside $\mathbb{C}$.

**Definition.** $K$ is a **number field** exactly when $K$ is a subfield of $\mathbb{C}$ and a finite extension of $\iota(\mathbb{Q})$. (Every subfield of $\mathbb{C}$ contains $\iota(\mathbb{Q})$.) The degree $[K : \iota(\mathbb{Q})]$ is called the **degree** of the number field $K$. Unless stated otherwise, a number field is regarded as a vector space over $\iota(\mathbb{Q})$, and degrees and minimal polynomials of elements and primitive elements are taken over $\iota(\mathbb{Q})$.

Let $K$ be a number field of degree $n$.

1. (Degree and elements) $n \ge 1$, and $n = 1$ exactly when $K = \iota(\mathbb{Q})$. Every element of $K$ is algebraic over $\iota(\mathbb{Q})$ and its degree divides $n$.
2. (Adjoining algebraic numbers) If $k \ge 0$ is an integer and $\alpha_1, \dots, \alpha_k$ is a sequence of complex numbers algebraic over $\iota(\mathbb{Q})$, then $\iota(\mathbb{Q})(\alpha_1, \dots, \alpha_k)$ is a number field. Algebraic integers are algebraic over $\iota(\mathbb{Q})$.
3. (Clearing denominators) If a complex number $z$ is algebraic over $\iota(\mathbb{Q})$, then there is a natural number $c$ such that $\iota(c)\,z$ is an algebraic integer.
4. (Primitive elements)
   - (i) $K$ has a primitive element. If $\gamma$ is a primitive element of $K$, then $\gamma$ has degree $n$, $K = \iota(\mathbb{Q})(\gamma)$, and $1, \gamma, \dots, \gamma^{n-1}$ is a basis of $K$ over $\iota(\mathbb{Q})$.
   - (ii) $K$ has a primitive element that is an algebraic integer.
5. (Subfields and larger number fields)
   - (i) If $M$ is a subfield of $\mathbb{C}$ with $M \subseteq K$, then $M$ is a number field, $K$ is a finite extension of $M$, and $n = [K : M]\,[M : \iota(\mathbb{Q})]$.
   - (ii) If $L$ is a number field, there is a number field $E$ with $K \subseteq E$ and $L \subseteq E$.
   - (iii) If $\gamma$ is a primitive element of $K$ with minimal polynomial $f$, and $R$ is the set of all roots of $f$ in $\mathbb{C}$, then $\iota(\mathbb{Q})(R)$ is a number field containing $K$ and is a splitting field of $f$ over $\iota(\mathbb{Q})$.
6. (Examples)
   - (i) $\iota(\mathbb{Q})$ is a number field of degree $1$, a quadratic field $\iota(\mathbb{Q})(\sqrt{d})$ is a number field of degree $2$, and for a natural number $m$ the cyclotomic field $\iota(\mathbb{Q})(\omega_m)$ is a number field of degree $\varphi(m)$, where $\varphi$ is Euler's function.
   - (ii) If $n = 2$, there is exactly one squarefree integer $d \ne 1$ with $K = \iota(\mathbb{Q})(\sqrt{d})$.
:::

## 직관

유리수에 $\sqrt[3]{2}$ 같은 수를 붙이면 사칙연산을 마음껏 할 수 있는 더 큰 수의 세계가 생깁니다. 이때 붙인 수가 유리수 계수 다항식의 근이면, 새로 생긴 수를 모두 유한 개의 기준이 되는 수의 유리수 배의 합으로 적을 수 있습니다. 이렇게 정해진 개수의 유리수로 원소 하나를 적을 수 있는 체가 수체이고, 필요한 유리수의 개수가 차수입니다.

(4)는 여러 수를 붙여 만든 수체도 알맞은 수 하나만 붙여 만들 수 있다고 말합니다. 그래서 수체를 다룰 때는 원소 하나 $\gamma$와 그 최소다항식만 들고 있으면 됩니다. 게다가 (3)에 의해 $\gamma$에 자연수를 곱해 분모를 없앨 수 있으므로, 최소다항식의 계수를 모두 정수로 잡을 수 있습니다.

수체를 복소수체의 부분체로 정한 것은 이 강의의 선택입니다. 그 덕분에 수체의 원소는 처음부터 복소수이고, 두 수체를 한 자리에서 견줄 수 있습니다.

## 증명

:::idea
유한 확대에 관한 앞 강의의 사실을 $F = \iota(\mathbb{Q})$, $E = \mathbb{C}$에 옮겨 적는다. 새로 계산할 것은 (3)뿐이다. $z$의 최소다항식에 공통분모 $c$의 거듭제곱을 곱하면 $\iota(c)\,z$의 정수 계수 모닉 다항식이 된다.
:::

:::hint
(3)은 $z^m + \iota(a_{m-1})z^{m-1} + \cdots + \iota(a_0) = 0$의 양변에 $\iota(c)^m$을 곱하고 $\iota(c)z$의 식으로 다시 묶는다. (4)의 (ii)는 $\gamma$와 $\iota(c)\gamma$가 같은 체를 만든다는 것을 쓴다.
:::

:::proof
**(1)** 확대체의 (2)의 (i), (ii)에 의해 $n \ge 1$이고, $n = 1$인 것은 정확히 $K = \iota(\mathbb{Q})$일 때이다. 유한 확대와 대수적 확대의 (3)에 의해 $K$의 모든 원소는 $\iota(\mathbb{Q})$ 위에서 대수적이고 그 차수는 $n$을 나눈다.

**(2)** 유한 확대와 대수적 확대의 (1), (4)를 $E = \mathbb{C}$, $F = \iota(\mathbb{Q})$에 쓰면 $\iota(\mathbb{Q})(\alpha_1, \dots, \alpha_k)$는 $\mathbb{C}$의 부분체이고 $\iota(\mathbb{Q})$의 유한 확대이다. $z$가 대수적 정수이면 $g^{\iota}(z) = 0$인 모닉 $g \in \mathbb{Z}[X]$가 있다. [[rational-numbers-field|유리수체]]의 (4)에 의해 $g \in \mathbb{Q}[X]$이고, ℂ 안의 분해체의 (2)의 (ii)에 의해 $g^{\iota}$는 $\iota(\mathbb{Q})[X]$의 영이 아닌 원소이다. 따라서 $z$는 $\iota(\mathbb{Q})$ 위에서 대수적이다.

**(3)** $h$를 $z$의 최소다항식, $m$을 그 차수라 하자. ℂ 안의 분해체의 (2)의 (ii)에 의해 $h = g^{\iota}$인 모닉 $g \in \mathbb{Q}[X]$가 있고 $\deg g = m$이다. $a_k = \operatorname{coef}_k(g)$로 두자. 유리수체의 (3)에 의해 $cg \in \mathbb{Z}[X]$인 자연수 $c$가 있다. $0 \le k \le m - 1$이면 $m - k - 1 \ge 0$이므로 $c^{m-k}a_k = c^{m-k-1}(ca_k)$는 정수이다. 따라서
$$
f = X^m + \sum_{k=0}^{m-1} c^{m-k} a_k X^k
$$
는 $\mathbb{Z}[X]$의 모닉 다항식이고([[finite-sums-in-a-ring|환의 유한 합]]), $w = \iota(c)\,z$에 대하여
$$
\begin{aligned}
f^{\iota}(w) &= \iota(c)^m z^m \\
&\quad + \sum_{k=0}^{m-1} \iota(c)^{m-k} \iota(a_k)\, \iota(c)^k z^k \\
&= \iota(c)^m\, h(z) = 0
\end{aligned}
$$
이다. 곧 $w$는 대수적 정수이다.

**(4)** (i) 유한 확대와 대수적 확대의 (5)에 의해 $\iota(\mathbb{Q})$ 위에서 대수적인 $K$의 원소의 열 $\alpha_1, \dots, \alpha_k$가 있어 $K = \iota(\mathbb{Q})(\alpha_1, \dots, \alpha_k)$이다. $k = 0$이면 원소 $0$을 덧붙여도 체가 그대로이므로 $k \ge 1$이라 해도 된다. [[primitive-element-theorem|원시원 정리]]의 (3)에 의해 $K$는 $\iota(\mathbb{Q})$의 단순 확대이고, 원시원의 (1)에 의해 원시원이 있다. $\gamma$가 원시원이면 정의에 의해 $K = \iota(\mathbb{Q})(\gamma)$이고, 원시원의 (2)에 의해 $\gamma$의 차수는 $n$이며, 단순 대수적 확대의 (3)의 (iii)에 의해 $1, \gamma, \dots, \gamma^{n-1}$은 기저이다.

(ii) $\gamma$를 원시원이라 하고 (3)으로 $\iota(c)\gamma$가 대수적 정수인 자연수 $c$를 잡는다. $\iota(c)$와 $\iota(c)^{-1} = \iota(c^{-1})$은 $\iota(\mathbb{Q})$의 원소이므로, $\iota(\mathbb{Q})$를 포함하는 $\mathbb{C}$의 부분체가 $\gamma$를 원소로 갖는 것은 정확히 $\iota(c)\gamma$를 원소로 가질 때이다. 단순 대수적 확대의 (1)에 의해 $\iota(\mathbb{Q})(\iota(c)\gamma) = \iota(\mathbb{Q})(\gamma) = K$이고, $\iota(c)\gamma$는 $K$의 원시원이다.

**(5)** (i) 부분체의 (5)의 (i)에 의해 $\iota(\mathbb{Q})$는 $M$의 부분체이고 $M$은 $K$의 부분체이다. [[tower-law|차수의 곱셈 공식]]의 (3)의 (i)에 의해 $M$은 $\iota(\mathbb{Q})$의 유한 확대, $K$는 $M$의 유한 확대이고 $n = [K : M][M : \iota(\mathbb{Q})]$이다.

(ii) (4)로 $K = \iota(\mathbb{Q})(\gamma)$, $L = \iota(\mathbb{Q})(\delta)$라 쓰고 $E = \iota(\mathbb{Q})(\gamma, \delta)$로 두면, (2)에 의해 $E$는 수체이고, 단순 대수적 확대의 (1)에 의해 $K \subseteq E$, $L \subseteq E$이다.

(iii) ℂ 안의 분해체의 (3)의 (iii)에 의해 $\iota(\mathbb{Q})(R)$은 $\iota(\mathbb{Q})$ 위에서 $f$의 분해체이고 $\iota(\mathbb{Q})$의 유한 확대이다. $\gamma \in R$이므로 단순 대수적 확대의 (1)에 의해 $K = \iota(\mathbb{Q})(\gamma) \subseteq \iota(\mathbb{Q})(R)$이다.

**(6)** (i) 확대체의 (2)의 (ii), 이차 수체의 (2), 원분체의 (2)이다. 이 체들은 모두 $\mathbb{C}$의 부분체이다.

(ii) [[quadratic-fields-are-distinct|서로 다른 d 의 이차 수체]]의 (2)의 (ii)이다.
:::

## 예시와 반례

:::example[세제곱근과 제곱근을 함께 붙인 체]
$a$를 $a^3 = 5$인 양의 실수를 옮긴 복소수라 하고, $K = \iota(\mathbb{Q})(a, \sqrt{2})$라 합시다. $X^3 - 5$는 [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 $\mathbb{Q}$ 위에서 기약이고, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (ii)에 의해 $X^3 - \iota(5)$는 $\iota(\mathbb{Q})$ 위에서 기약입니다. 그래서 $a$의 차수는 $3$이고, $\sqrt{2}$의 차수는 $2$입니다. (2)에 의해 $K$는 수체입니다. (1)에 의해 $K$의 차수는 $3$과 $2$로 모두 나누어떨어지므로 $6$의 배수이고, [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (4)에 의해 $3 \cdot 2 = 6$ 이하입니다. 따라서 차수는 $6$입니다.

$K$의 부분체 $\iota(\mathbb{Q})(a)$와 $\iota(\mathbb{Q})(\sqrt{2})$는 (5)의 (i)대로 수체이고, $K$는 각각의 위에서 차수가 $2$, $3$입니다.
:::

:::example[분모를 없애 대수적 정수로 만들기]
복소수 $z$가 $z^2 - \iota\bigl(\tfrac{1}{6}\bigr)z + \iota\bigl(\tfrac{3}{4}\bigr) = 0$을 만족한다고 합시다. 공통분모로 $c = 12$를 잡으면 $w = \iota(12)z$는
$$
w^2 - \iota(2)\,w + \iota(108) = 0
$$
을 만족합니다. $12 \cdot \tfrac{1}{6} = 2$이고 $12^2 \cdot \tfrac{3}{4} = 108$이기 때문입니다. $c = 6$으로도 충분합니다. 이때는 $w^2 - w + \iota(27) = 0$입니다. (3)은 그런 $c$가 있다는 것만 말하고, 공통분모가 가장 작은 답이라고는 하지 않습니다.
:::

:::counterexample[복소수체와 실수를 옮긴 체]
$\mathbb{C}$는 $\iota(\mathbb{Q})$를 포함하는 체이지만 수체가 아닙니다. 차수가 $n$인 수체 $K$는 어느 것이든 빠뜨리는 복소수가 있기 때문입니다. [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 $X^{n+1} - 2$는 $\mathbb{Q}$ 위에서 기약이고, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (ii)와 (3)의 (i)에 의해 $X^{n+1} - \iota(2)$는 $\iota(\mathbb{Q})$ 위에서 기약이며 복소수 근 $c$를 갖습니다. [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (5)에 의해 $c$의 차수는 $n + 1$입니다. $n + 1 > n \ge 1$이므로 $n + 1$은 $n$을 나누지 않고, (1)에 의해 $c \notin K$입니다.

$\iota(\mathbb{R})$도 수체가 아닙니다. 모든 복소수가 $\iota(x) + \iota(y)i$ 꼴이므로 $\mathbb{C} = \iota(\mathbb{R})(i)$는 $\iota(\mathbb{R})$의 유한 확대입니다. $\iota(\mathbb{R})$가 $\iota(\mathbb{Q})$의 유한 확대라면 [[tower-law|차수의 곱셈 공식]]의 (2)에 의해 $\mathbb{C}$도 $\iota(\mathbb{Q})$의 유한 확대가 되는데, 이것은 방금 본 것과 어긋납니다.
:::

## 확인 질문

:::check[차수가 3 인 수체에 √2 가 들어 있을 수 있을까요?]
없습니다. $\sqrt{2}$의 차수는 $2$인데, (1)에 의해 차수가 $3$인 수체의 원소의 차수는 $3$의 약수인 $1$이나 $3$입니다. 같은 까닭으로 차수가 $3$인 수체는 이차 수체를 부분체로 갖지 않습니다.
:::

:::check[수체의 원소이면 모두 원시원이 될 수 있을까요?]
$K = \iota(\mathbb{Q})$일 때만 그렇습니다. 이때는 $\iota(\mathbb{Q})$에 $\iota(\mathbb{Q})$의 어느 원소를 붙여도 체가 그대로입니다. 차수 $n$이 $2$ 이상이면 $0$이나 $1$ 같은 $\iota(\mathbb{Q})$의 원소는 차수가 $1$이므로 [[primitive-element|원시원]]의 (3)에 의해 원시원이 아닙니다. 그 밖에도 차수가 $n$보다 작은 원소가 있을 수 있습니다. 예컨대 $\iota(\mathbb{Q})(\omega_8)$은 차수가 $4$이고, 그 원소 $\omega_8^2 = i$는 차수가 $2$입니다.
:::
