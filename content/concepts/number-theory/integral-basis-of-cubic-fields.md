---
title: 삼차체의 정수 기저
title_en: Integral Bases of Some Cubic Fields
aliases: [cubic field, pure cubic field, Eisenstein polynomial and index, "ring of integers of ℚ(∛2)", 삼차 수체의 정수환, 아이젠슈타인 다항식과 지표]
kind: proposition
field: number-theory
msc: ["11R16", "11R04", "11R29"]
level: undergrad
summary: "소수 p 에 대한 아이젠슈타인 다항식의 근의 거듭제곱이 만드는 부분환은 정수환에서 지표가 p 로 나누어떨어지지 않는다. 이것으로 X³ − X − 1, X³ − 2, X³ + X² − 2X − 1, X³ − 3X + 1 의 근을 붙인 삼차 수체의 정수 기저와 판별식, 매장의 유형을 구한다."
requires: [number-field, ring-of-integers-of-a-number-field, integral-basis, discriminant-of-a-number-field, signature-of-a-number-field, discriminant-of-a-power-basis, discriminant-and-index, splitting-fields-in-complex-numbers, eisenstein-criterion, norm-and-trace-in-a-number-field, euclids-lemma, gauss-lemma, irreducible-polynomial, discriminant-of-a-cubic]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "6.2절 Discriminants, Example 6.2.9 p.74; 2.3.2절 Number fields, rings of integers, and orders, Example 2.3.16 p.30; 20장 Exercises, 19 (c) p.203, 27 p.205"
    checked: original
    note: "출처는 2 의 세제곱근의 거듭제곱의 열에서 판별식을 셈하고, 지표가 6 의 약수이므로 2 와 3 을 살피면 정수환이 ℤ[2 의 세제곱근] 임을 알 수 있다고 적는다. (3)과 같은 수체이다. 출처가 2 와 3 을 살피는 방법으로 가리키는 것은 4.3.3절이고, 이 항목은 (1)을 쓴다. 출처는 판별식을 108 로 적으나 적혀 있는 대각합의 행렬의 행렬식은 −108 이다. Example 2.3.16 은 9 의 세제곱근을 붙인 체의 정수환이 3 의 세제곱근으로 만들어진다고 적는다. 상수항이 소수의 제곱인 세제곱근을 다룬다는 점에서 '상수항이 소수의 제곱으로 나누어떨어지면 지표가 그 소수의 배수일 수 있다'와 같은 발상이다. 연습문제 19 (c)는 삼차 수체의 정수환의 예를 증명과 함께 들라고 하고, 27 은 정수환이 원소 하나로 만들어지지 않는 차수 4 이상의 수체를 찾으라고 한다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "7장 Integral Bases, Lemma 34 와 증명 pp.39–42, Proposition 37 뒤의 N.B. p.43"
    checked: original
    note: "출처는 p 번째 원분체에서 λ = 1 − ω 의 거듭제곱이 정수 기저라는 것을 보인다. 정수환의 원소를 λ 의 거듭제곱의 정수 계수 일차결합을 p 로 나눈 꼴로 쓰고, p 로 나누어떨어지지 않는 첫 계수 b 만 남겨 b/λ 가 대수적 정수라는 모순을 얻는다. 가장 낮은 차수의 계수 하나만 남긴다는 점에서 (1)의 증명과 같은 발상이다. 출처는 b/λ 의 최소다항식을 구해 정수가 아님을 보이고, 이 항목은 노름을 쓴다. p.43 의 N.B. 는 원시원 하나의 거듭제곱으로 된 정수 기저가 늘 있지는 않다고 적는다."
  - ref: chen-napkin
    loc: "Properties of the ring of integers 장, On monogenic extensions 절 alg-NT/norm-trace.tex:421–464; Minkowski bound and class groups 장, 예 [Basic examples of signatures] (d) alg-NT/classgrp.tex:305–315"
    checked: original
    note: "On monogenic extensions 절은 정수환이 원소 하나의 거듭제곱으로 된 ℤ-기저를 갖는 수체를 monogenic 이라 하고, 그렇지 않은 삼차 수체의 다항식을 하나 든다. (2)–(5)의 수체는 모두 그런 기저를 갖는다. classgrp.tex 의 예는 2 의 세제곱근을 붙인 수체의 유형이 (1, 1) 이라는 것으로 (3)에 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 원시원은 [[number-field|수체]]의 것이고, 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 정수 기저는 [[integral-basis|정수 기저의 존재]], $\Delta_K$는 [[discriminant-of-a-number-field|수체의 판별식]], 매장의 유형 $(r, s)$는 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]], $\iota(\mathbb{Z})[\gamma]$는 [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (6)의 것이다. 지표에 관한 것은 [[discriminant-and-index|판별식과 지표]], $\iota$, $g^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다. $\mathbb{Z}[X] \subseteq \mathbb{Q}[X]$로 본다.

1. (아이젠슈타인 다항식과 지표) $p$가 소수이고 $n$이 자연수이며, $g = X^n + a_{n-1}X^{n-1} + \cdots + a_0 \in \mathbb{Z}[X]$가 $0 \le k \le n - 1$인 모든 $k$에서 $p \mid a_k$이고 $p^2 \nmid a_0$을 만족한다고 하자. 복소수 $\gamma$가 $g^{\iota}$의 근이고 $K = \iota(\mathbb{Q})(\gamma)$이면, $K$는 차수가 $n$인 수체이고 $\gamma \in \mathcal{O}_K$이며 $g^{\iota}$는 $\gamma$의 최소다항식이다. 또
   $$
   p \nmid [\mathcal{O}_K : \iota(\mathbb{Z})[\gamma]]
   $$
   이다.

(2)–(5)에서 $g$는 주어진 정수 계수 다항식이고, $\gamma$는 $g^{\iota}$의 아무 복소수 근이며, $K = \iota(\mathbb{Q})(\gamma)$이다. 어느 경우에나 $K$는 차수가 $3$인 수체이고 $1, \gamma, \gamma^2$은 $K$의 정수 기저이다. 곧 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이다.

2. $g = X^3 - X - 1$이면 $\Delta_K = -23$이고 유형은 $(1, 1)$이다.
3. $g = X^3 - 2$이면 $\Delta_K = -108$이고 유형은 $(1, 1)$이다. 특히 $\gamma = \iota(\sqrt[3]{2})$이면
   $$
   \begin{aligned}
   \mathcal{O}_K = \{&\iota(x) + \iota(y\sqrt[3]{2}) \\
   &+ \iota(z\sqrt[3]{4}) : x, y, z \in \mathbb{Z}\}
   \end{aligned}
   $$
   이다.
4. $g = X^3 + X^2 - 2X - 1$이면 $\Delta_K = 49$이고 유형은 $(3, 0)$이다.
5. $g = X^3 - 3X + 1$이면 $\Delta_K = 81$이고 유형은 $(3, 0)$이다.
:::

:::english
Number fields, primitive elements, the ring of integers $\mathcal{O}_K$, integral bases, the discriminant $\Delta_K$, the signature $(r, s)$ and $\iota(\mathbb{Z})[\gamma]$ are as in the corresponding entries.

1. (Eisenstein polynomials and the index) Let $p$ be a prime, $n$ a natural number, and let $g = X^n + a_{n-1}X^{n-1} + \cdots + a_0 \in \mathbb{Z}[X]$ satisfy $p \mid a_k$ for all $0 \le k \le n - 1$ and $p^2 \nmid a_0$. If a complex number $\gamma$ is a root of $g^{\iota}$ and $K = \iota(\mathbb{Q})(\gamma)$, then $K$ is a number field of degree $n$, $\gamma \in \mathcal{O}_K$, and $g^{\iota}$ is the minimal polynomial of $\gamma$. Moreover
   $$
   p \nmid [\mathcal{O}_K : \iota(\mathbb{Z})[\gamma]] .
   $$

In (2)–(5), $g$ is the given polynomial with integer coefficients, $\gamma$ is any complex root of $g^{\iota}$, and $K = \iota(\mathbb{Q})(\gamma)$. In each case $K$ is a number field of degree $3$ and $1, \gamma, \gamma^2$ is an integral basis of $K$; that is, $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$.

2. If $g = X^3 - X - 1$, then $\Delta_K = -23$ and the signature is $(1, 1)$.
3. If $g = X^3 - 2$, then $\Delta_K = -108$ and the signature is $(1, 1)$. In particular, for $\gamma = \iota(\sqrt[3]{2})$,
   $$
   \begin{aligned}
   \mathcal{O}_K = \{&\iota(x) + \iota(y\sqrt[3]{2}) \\
   &+ \iota(z\sqrt[3]{4}) : x, y, z \in \mathbb{Z}\} .
   \end{aligned}
   $$
4. If $g = X^3 + X^2 - 2X - 1$, then $\Delta_K = 49$ and the signature is $(3, 0)$.
5. If $g = X^3 - 3X + 1$, then $\Delta_K = 81$ and the signature is $(3, 0)$.
:::

## 직관

거듭제곱 기저의 판별식을 구한 뒤에 할 일은 판별식을 나누는 제곱마다 그 소수가 지표를 나누는지 살피는 것입니다. $X^3 - 2$의 판별식은 $-108 = -2^2 \cdot 3^3$이므로 의심할 소수는 $2$와 $3$입니다. 원소를 하나하나 살필 수도 있지만, 다항식의 꼴만 보고 답을 아는 경우가 있습니다.

$X^3 - 2$는 소수 $2$에 대해 아이젠슈타인 판정법의 조건을 만족합니다. (1)은 그때 $2$가 지표를 나누지 않는다고 말합니다. $3$은 어떨까요? $X^3 - 2$는 $3$에 대해 그 조건을 만족하지 않지만, $\gamma$ 대신 $\gamma + 1$을 쓰면 최소다항식이 $X^3 - 3X^2 + 3X - 3$이 되어 만족합니다. $\gamma$와 $\gamma + 1$은 같은 부분환을 만들므로 지표가 같습니다. 원소를 정수만큼 옮기는 것만으로 두 소수를 모두 물리칩니다.

(1)이 성립하는 까닭은 노름에 있습니다. $\gamma$의 노름은 $p$로 꼭 한 번 나누어떨어집니다. $\gamma$의 다항식을 $p$로 나눈 원소가 정수환에 있다면, $\gamma$의 거듭제곱을 알맞게 곱하여 노름의 분모에 $p$가 남는 원소를 만들 수 있습니다.

## 증명

:::idea
$p$가 지표를 나누면 $\iota(p)$로 나눈 원소 $y$가 정수환에 있다. $y$에 $\gamma$의 거듭제곱을 곱하고 정수환의 원소를 빼면 $\iota(c)\gamma^{n-1}/\iota(p)$($p \nmid c$)만 남는데, 그 노름은 정수가 아니다. (2)–(5)는 판별식을 셈하고 의심스러운 소수에 (1)을 쓴다.
:::

:::hint
$\gamma^n$은 정수환에서 $\iota(p)$의 배수이다. (4)에서는 $\gamma - 2$, (5)와 (3)에서는 $\gamma + 1$의 최소다항식을 본다.
:::

:::proof
**(1)** [[eisenstein-criterion|아이젠슈타인 판정법]]의 (1)에 의해 $g$는 $\mathbb{Q}$ 위에서 기약이고, ℂ 안의 분해체의 (2)의 (ii)에 의해 $g^{\iota}$는 $\iota(\mathbb{Q})$ 위에서 기약인 모닉 다항식이다. 따라서 $g^{\iota}$는 $\gamma$의 최소다항식이고 $K$는 차수가 $n$인 수체이다. $\gamma$는 대수적 정수이므로 $\mathcal{O}_K$에 속하는 $K$의 원시원이다.

$p$가 지표를 나눈다고 하자. 판별식과 지표의 (4)를 $a_i = \gamma^{i-1}$에 쓰면, $0 \le c_i < p$이고 모두 $0$은 아닌 정수 $c_0, \dots, c_{n-1}$이 있어 $y = \iota\bigl(\tfrac{1}{p}\bigr) \sum_{i=0}^{n-1} \iota(c_i)\gamma^i$이 $\mathcal{O}_K$에 속한다. $c_k \ne 0$인 가장 작은 $k$를 잡고 $y$에 $\gamma^{n-1-k} \in \mathcal{O}_K$를 곱하면
$$
\begin{aligned}
&y\,\gamma^{n-1-k} \\
&\quad = \iota\Bigl(\frac{1}{p}\Bigr) \bigl(\iota(c_k)\gamma^{n-1} + \gamma^n \beta\bigr), \\
&\beta = \sum_{i=k+1}^{n-1} \iota(c_i)\gamma^{i-k-1} \in \mathcal{O}_K
\end{aligned}
$$
이다. $p$가 모든 $a_j$를 나누므로 $\gamma^n = -\sum_{j=0}^{n-1} \iota(a_j)\gamma^j = \iota(p)\,\delta$인 $\delta \in \mathcal{O}_K$가 있다. 그러므로
$$
\begin{aligned}
z &= \iota\Bigl(\frac{c_k}{p}\Bigr)\gamma^{n-1} \\
&= y\,\gamma^{n-1-k} - \delta\beta \in \mathcal{O}_K
\end{aligned}
$$
이고, [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (6)의 (i)에 의해 $\operatorname{Nm}_K(z)$는 정수이다. 같은 항목의 (5)의 (ii)에 의해 $\operatorname{Nm}_K(\gamma) = (-1)^n a_0$이고 $a_0 = pu$, $p \nmid u$이므로, 그 항목의 (2)의 (i)에 의해
$$
\begin{aligned}
|\operatorname{Nm}_K(z)| &= \frac{c_k^n\,|a_0|^{n-1}}{p^n} \\
&= \frac{c_k^n\,|u|^{n-1}}{p}
\end{aligned}
$$
이다. $0 < c_k < p$이므로 $p \nmid c_k$이고 [[euclids-lemma|유클리드 보조정리]]에 의해 $p$는 $c_k^n |u|^{n-1}$을 나누지 않는다. 이것은 $\operatorname{Nm}_K(z)$가 정수라는 것과 어긋난다.

**(2)–(5)의 공통 부분** $g$의 유리수 근은 [[gauss-lemma|가우스 보조정리]]의 (3)에 의해 상수항의 약수인 정수이다. (2), (4), (5)에서 후보는 $1$과 $-1$이고 값은 차례로 $-1, -1$; $-1, 1$; $-1, 3$이다. (3)에서 후보는 $\pm 1$, $\pm 2$이고 값은 $-1$, $-3$, $6$, $-10$이다. 어느 것도 근이 아니므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $g$는 $\mathbb{Q}$ 위에서 기약이고, $K$는 차수가 $3$인 수체이며 $\gamma$는 $\mathcal{O}_K$에 속하는 원시원이다. $D = \operatorname{disc}_K(1, \gamma, \gamma^2)$, $m = [\mathcal{O}_K : \iota(\mathbb{Z})[\gamma]]$라 하자. 거듭제곱 기저의 판별식의 (5)의 (iii)에 의해 $D = \mathfrak{D}(g)$이고, 차례로
$$
\begin{aligned}
-4(-1)^3 - 27(-1)^2 &= -23, \\
-27(-2)^2 &= -108, \\
4 + 32 + 4 + 36 - 27 &= 49, \\
-4(-3)^3 - 27 \cdot 1^2 &= 81
\end{aligned}
$$
이다. 셋째 줄은 [[discriminant-of-a-cubic|삼차식의 판별식]]의 정의에 $a = 1$, $b = -2$, $c = -1$을 넣은 것이다. $m = 1$임을 보이면 판별식과 지표의 (2)에 의해 $1, \gamma, \gamma^2$이 정수 기저이고 $\Delta_K = D$이다. 유형 $(r, s)$는 $r + 2s = 3$이므로 $(3, 0)$이거나 $(1, 1)$이고, 매장의 유형과 판별식의 부호의 (3)에 의해 $D > 0$이면 $(3, 0)$, $D < 0$이면 $(1, 1)$이다.

판별식과 지표의 (3)에 의해 $m$을 나누는 소수 $p$는 $p^2 \mid D$를 만족한다. 또 정수 $c$에 대하여 $\iota(\mathbb{Z})[\gamma + \iota(c)] = \iota(\mathbb{Z})[\gamma]$이다. 두 부분환은 정수 계수 다항식의 값 전체이고 $\gamma$와 $\gamma + \iota(c)$가 서로의 부분환에 속하기 때문이다.

**(2)** $23$은 소수이므로 $p^2 \mid 23$인 소수 $p$가 없고 $m = 1$이다.

**(3)** $108 = 2^2 \cdot 3^3$이므로 $m$을 나눌 수 있는 소수는 $2$와 $3$뿐이다. $X^3 - 2$와 $p = 2$에 (1)을 쓰면 $2 \nmid m$이다. $\gamma + 1$은 $(X - 1)^3 - 2 = X^3 - 3X^2 + 3X - 3$을 옮긴 다항식의 근이므로 $p = 3$에 (1)을 쓰면 $3 \nmid m$이다. 따라서 $m = 1$이다.

**(4)** $49 = 7^2$이므로 $7$만 보면 된다. $\gamma - 2$는
$$
\begin{aligned}
&(X + 2)^3 + (X + 2)^2 \\
&\qquad - 2(X + 2) - 1 \\
&\quad = X^3 + 7X^2 + 14X + 7
\end{aligned}
$$
을 옮긴 다항식의 근이고 $49 \nmid 7$이므로 (1)에 의해 $7 \nmid m$이다.

**(5)** $81 = 3^4$이므로 $3$만 보면 된다. $\gamma + 1$은 $(X - 1)^3 - 3(X - 1) + 1 = X^3 - 3X^2 + 3$을 옮긴 다항식의 근이므로 (1)에 의해 $3 \nmid m$이다.
:::

## 예시와 반례

:::example[(1)을 원소로 확인하기]
$\theta = \iota(\sqrt[3]{2})$일 때 $\frac{\theta^2}{2}$은 정수환에 들지 않습니다. 노름이 $\frac{2^2}{2^3} = \frac{1}{2}$이기 때문입니다. $\frac{\theta + \theta^2}{2}$은 어떨까요? (1)의 증명대로 $\theta$를 곱하면 $\frac{\theta^2 + 2}{2} = \frac{\theta^2}{2} + 1$입니다. 이것이 정수환에 든다면 $\frac{\theta^2}{2}$도 들어야 하므로 모순입니다. 가장 낮은 차수의 항을 $\theta^2$까지 밀어 올리면 나머지 항은 정수환으로 떨어집니다.
:::

:::example[(5)의 수체의 세 근]
$\gamma^3 - 3\gamma + 1 = 0$이면 $\gamma^2 - 2$도 같은 식의 근입니다. $\gamma^3 - 3\gamma = -1$을 써서
$$
\begin{aligned}
&(\gamma^2 - 2)^3 - 3(\gamma^2 - 2) + 1 \\
&\quad = \gamma^6 - 6\gamma^4 + 9\gamma^2 - 1 \\
&\quad = (\gamma^3 - 3\gamma)^2 - 1 = 0
\end{aligned}
$$
입니다. $\gamma^2 - 2 \ne \gamma$인 것은 $1, \gamma, \gamma^2$이 일차독립이기 때문입니다. 두 근이 $K$에 들고 세 근의 합이 $0$이므로 셋째 근도 $K$에 듭니다. 그래서 이 수체는 세 매장의 상이 모두 $K$ 자신입니다. (3)의 수체는 그렇지 않습니다.
:::

:::counterexample[상수항이 소수의 제곱으로 나누어떨어지면 지표가 그 소수의 배수일 수 있다]
(1)에서 $p^2 \nmid a_0$을 빼면 결론이 거짓일 수 있습니다. $\gamma = \iota(\sqrt[3]{4})$는 $X^3 - 4$를 옮긴 다항식의 근이고 $2$가 모든 $a_k$를 나누지만 $2^2 \mid 4$입니다. $\gamma^2 = \iota(2\sqrt[3]{2})$이므로 $\frac{\gamma^2}{2} = \iota(\sqrt[3]{2})$은 정수환의 원소이지만 $\iota(\mathbb{Z})[\gamma]$에는 들지 않습니다. 판별식으로도 볼 수 있습니다. $\operatorname{disc}_K(1, \gamma, \gamma^2) = -27 \cdot 16 = -432 = 2^2 \cdot (-108)$이므로 지표는 $2$입니다.
:::

:::counterexample[정수를 더하는 것으로 판별식의 제곱 인수가 없어지지는 않는다]
(3)에서 $\gamma$를 $\gamma + 1$로 바꾸어도 판별식은 $-108$ 그대로입니다. 바뀐 것은 다항식의 꼴뿐입니다. $\Delta_K$ 자체가 $2^2$과 $3^2$으로 나누어떨어지므로, 정수환의 원소로 된 어떤 기저를 잡아도 판별식의 절댓값이 제곱 인수가 없는 수가 되지 않습니다. 이런 수체에서는 판별식과 지표의 (3)만으로 정수 기저임을 알 수 없습니다.
:::

## 확인 질문

:::check[(4)의 다항식은 7 에 대해 바로 아이젠슈타인 판정법의 조건을 만족할까요?]
그렇지 않습니다. $X^3 + X^2 - 2X - 1$의 계수 $1$, $-2$, $-1$은 $7$로 나누어떨어지지 않습니다. $\gamma - 2$의 최소다항식 $X^3 + 7X^2 + 14X + 7$이 만족합니다. 법 $7$로 보면 원래 다항식이 $(X - 2)^3$이 되기 때문에 $2$만큼 옮긴 것입니다.
:::

:::check[X³ − 5 의 근을 붙인 수체에서 (1)로 물리칠 수 있는 소수는 무엇일까요?]
판별식은 $-27 \cdot 25 = -3^3 \cdot 5^2$이므로 $3$과 $5$를 보아야 합니다. $5$는 $X^3 - 5$에 바로 (1)을 쓰면 됩니다. $3$은 $\gamma + 1$의 다항식 $(X - 1)^3 - 5 = X^3 - 3X^2 + 3X - 6$을 쓰면 $3 \mid 6$이고 $9 \nmid 6$이므로 (1)을 쓸 수 있습니다. 그래서 이 수체에서도 $1, \gamma, \gamma^2$이 정수 기저입니다.
:::
