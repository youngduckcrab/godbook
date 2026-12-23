---
title: 데데킨트의 삼차체
title_en: Dedekind's Cubic Field
aliases: [정수환이 원소 하나로 생성되지 않는 삼차체, 공통 지표 약수, Dedekind's example, inessential discriminant divisor, common index divisor, non-monogenic field]
kind: proposition
field: number-theory
msc: ["11R16", "11R04"]
level: undergrad
summary: "X³ + X² − 2X + 8 의 근을 붙인 삼차체의 판별식은 −503 이고, 2 는 이 체에서 완전히 갈라진다. 그래서 정수환의 원소인 원시원 θ 는 모두 지표 [𝒪_K : ι(ℤ)[θ]] 가 짝수이고, 정수환은 어떤 원소 하나의 정수 계수 다항식의 값 전체로도 쓸 수 없다."
requires: [number-field, ring-of-integers-of-a-number-field, integral-basis, discriminant-of-a-number-field, discriminant-of-a-power-basis, discriminant-and-index, discriminant-of-a-cubic, norm-of-an-ideal, primes-above-a-rational-prime, dedekind-factorization-theorem, splitting-fields-in-complex-numbers, gauss-lemma, irreducible-polynomial, ring-homomorphism, first-isomorphism-theorem-for-rings, integers-modulo-n, squarefree-number, ramified-primes-and-discriminant]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "4.3.1소절 Inessential Discriminant Divisors, Definition 4.3.1 과 Example 4.3.2 (Dedekind) p.55; 4.3.4소절 General Factorization Algorithm of Buchman-Lenstra, Remark 4.3.8 p.58; 6.2절, Example 6.2.7 p.73; 20장 Exercises, 연습문제 27 p.205"
    checked: original
    note: "Example 4.3.2 가 이 체이고, 2 의 분해를 컴퓨터 프로그램 Sage 의 출력으로 적는다. 이 항목은 정수 기저의 곱셈을 셈해 ℤ₂ 로 가는 환 준동형 셋을 만들어 같은 것을 보인다. 출처는 2 가 서로 다른 세 소 아이디얼의 곱이므로 최소다항식이 법 2 로 서로 다른 일차 인수 셋의 곱이어야 하는데 일차식은 x 와 x + 1 뿐이라는 논법으로 𝒪_K 가 ℤ[a] 꼴이 아님을 보인다. (3)이 같은 논법이고, 지표가 홀수라는 가정만 쓴다. Example 6.2.7 은 이 체의 판별식이 −503 이라는 것과 503 이 소수라는 것을 적고, 그래서 원소의 판별식이 모두 4 의 배수라고 한다. 예시 '판별식은 모두 4의 배수'가 이것이다. Definition 4.3.1 의 'inessential discriminant divisor' 가 (3)의 2 와 같은 소수를 부르는 말이고, 이 항목은 그 이름을 정의하지 않는다. Remark 4.3.8 은 𝔽₂ 를 세 번 곱한 환이 원소 하나로 생성되지 않는다는 것이다. 20장의 연습문제 27 은 차수가 4 이상이고 정수환이 원소 하나로 생성되지 않는 체를 찾으라는 문제이다."
  - ref: chen-napkin
    loc: "The ring of integers 장, On monogenic extensions 절, alg-NT/norm-trace.tex:435–436, Remark [What went wrong with O_K?] :442–464"
    checked: original
    note: "X³ − X² − 2X − 8 의 근을 붙인 체를 정수환이 원소 하나로 생성되지 않는 첫 예로 든다. 근의 부호를 바꾸면 이 항목의 f 의 근이 되므로 같은 체이다. Remark 는 정수 기저 1, α, β (β = (α + α²)/2)와 지표 2 를 적고, β 의 거듭제곱으로 바꾸어도 지표가 2 라고 적는다. (1)과, 예시 '지표를 식으로 쓰기'의 θ = β 인 경우에 해당한다. 생성되지 않는다는 것의 증명은 아니라고 출처가 밝힌다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체, 원시원, 최소다항식은 [[number-field|수체]]의 것이고, 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 정수 기저는 [[integral-basis|정수 기저의 존재]], $\Delta_K$는 [[discriminant-of-a-number-field|수체의 판별식]], $\iota(\mathbb{Z})[\theta]$는 [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (6), "완전히 갈라진다"는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 것이다. $\iota$와 $f^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다.

$f = X^3 + X^2 - 2X + 8 \in \mathbb{Z}[X]$라 하고, 복소수 $\alpha$를 $f^{\iota}$의 근, $K = \iota(\mathbb{Q})(\alpha)$, $\beta = \iota\bigl(\frac{1}{2}\bigr)(\alpha^2 + \alpha)$라 하자.

1. (정수 기저) $K$는 차수가 $3$인 수체이고 $\alpha, \beta \in \mathcal{O}_K$이다. $1, \alpha, \beta$는 $K$의 정수 기저이고 $\Delta_K = -503$이며 $[\mathcal{O}_K : \iota(\mathbb{Z})[\alpha]] = 2$이다. 또
   $$
   \begin{aligned}
   \alpha^2 &= \iota(2)\beta - \alpha, \\
   \alpha\beta &= \alpha - \iota(4), \\
   \beta^2 &= \beta - \iota(2)\alpha - \iota(2)
   \end{aligned}
   $$
   이다.
2. ($2$의 분해) $2$는 $K$에서 완전히 갈라진다. 정수 $a$, $b$, $c$에 대하여 $x = \iota(a) + \iota(b)\alpha + \iota(c)\beta$를 차례로
   $$
   [a], \qquad [a + c], \qquad [a + b + c]
   $$
   로 보내는 세 함수 $\mathcal{O}_K \to \mathbb{Z}_2$는 환 준동형이고, 아래의 소수가 $2$인 소 아이디얼은 이 세 함수의 핵이다.
3. (원소 하나로 생성되지 않는다) $K$의 원시원인 모든 $\theta \in \mathcal{O}_K$에서 $[\mathcal{O}_K : \iota(\mathbb{Z})[\theta]]$는 짝수이다. 따라서 $1, \theta, \theta^2$ 꼴의 정수 기저는 없다.
:::

:::english
Number fields, primitive elements, minimal polynomials, the ring of integers $\mathcal{O}_K$, integral bases, $\Delta_K$, the subring $\iota(\mathbb{Z})[\theta]$, complete splitting, $\iota$ and $f^{\iota}$ are as in the corresponding entries.

Let $f = X^3 + X^2 - 2X + 8 \in \mathbb{Z}[X]$, let the complex number $\alpha$ be a root of $f^{\iota}$, and put $K = \iota(\mathbb{Q})(\alpha)$ and $\beta = \iota\bigl(\frac{1}{2}\bigr)(\alpha^2 + \alpha)$.

1. (Integral basis) $K$ is a number field of degree $3$ and $\alpha, \beta \in \mathcal{O}_K$. The list $1, \alpha, \beta$ is an integral basis of $K$, $\Delta_K = -503$, and $[\mathcal{O}_K : \iota(\mathbb{Z})[\alpha]] = 2$. Moreover
   $$
   \begin{aligned}
   \alpha^2 &= \iota(2)\beta - \alpha, \\
   \alpha\beta &= \alpha - \iota(4), \\
   \beta^2 &= \beta - \iota(2)\alpha - \iota(2).
   \end{aligned}
   $$
2. (Factorization of $2$) The prime $2$ splits completely in $K$. The three functions $\mathcal{O}_K \to \mathbb{Z}_2$ that send $x = \iota(a) + \iota(b)\alpha + \iota(c)\beta$, for integers $a$, $b$, $c$, to
   $$
   [a], \qquad [a + c], \qquad [a + b + c]
   $$
   respectively are ring homomorphisms, and the prime ideals whose prime below is $2$ are the kernels of these three functions.
3. (Not generated by one element) For every $\theta \in \mathcal{O}_K$ that is a primitive element of $K$, the index $[\mathcal{O}_K : \iota(\mathbb{Z})[\theta]]$ is even. Hence there is no integral basis of the form $1, \theta, \theta^2$.
:::

## 직관

이차 수체의 정수환은 언제나 원소 하나의 다항식으로 쓸 수 있었습니다. $\mathbb{Z}$에 $\sqrt{d}$나 $\frac{1 + \sqrt{d}}{2}$ 하나만 붙이면 되었습니다. 삼차체에서도 그럴까요? 앞에서 본 삼차체들은 모두 그랬지만, 이 체는 그렇지 않습니다.

막는 것은 법 $2$의 좁음입니다. 이 체의 정수환에는 $\mathbb{Z}_2$로 가는 서로 다른 환 준동형이 셋 있습니다. 정수환이 원소 $\theta$ 하나로 생성된다면 환 준동형은 $\theta$를 보내는 곳만으로 정해집니다. 그런데 보낼 곳은 $0$과 $1$ 둘뿐이므로 준동형은 많아야 둘입니다. 셋이 있다는 사실과 맞지 않습니다.

이 논법에서는 $\theta$가 무엇인지 전혀 쓰지 않았습니다. 그래서 알맞은 $\theta$를 아직 못 찾은 것이 아니라 아예 없다는 결론이 나옵니다.

## 증명

:::idea
$1, \alpha, \alpha^2$의 판별식 $-2012 = -2^2 \cdot 503$에서 $2$만큼 모자란 것을 $\beta$가 채운다. 곱셈표를 법 $2$로 보면 $\mathbb{Z}_2$로 가는 환 준동형 셋이 보인다.
:::

:::hint
$\alpha$를 $[s]$로, $\beta$를 $[t]$로 보내는 것이 곱셈을 지키려면 (1)의 세 등식이 법 $2$로 성립해야 한다.
:::

:::proof
**(1)** [[gauss-lemma|가우스 보조정리]]의 (3)에 의해 $f$의 유리수 근은 $8$의 약수인 정수이다. $f$의 값은
$$
\begin{aligned}
&f(1) = 8, & &f(-1) = 10, \\
&f(2) = 16, & &f(-2) = 8, \\
&f(4) = 80, & &f(-4) = -32, \\
&f(8) = 568, & &f(-8) = -424
\end{aligned}
$$
이므로 유리수 근이 없고, [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $f$는 $\mathbb{Q}$ 위에서 기약이다. 따라서 $f^{\iota}$는 $\alpha$의 최소다항식이고, $K$는 차수가 $3$인 수체이며 $\alpha \in \mathcal{O}_K$는 원시원이다.

첫째 등식은 $\beta$의 정의이다. $\alpha^3 = -\alpha^2 + \iota(2)\alpha - \iota(8)$이므로
$$
\begin{aligned}
\alpha\beta &= \iota\Bigl(\frac{1}{2}\Bigr)(\alpha^3 + \alpha^2) \\
&= \iota\Bigl(\frac{1}{2}\Bigr)(\iota(2)\alpha - \iota(8)) \\
&= \alpha - \iota(4)
\end{aligned}
$$
이다. 이것을 쓰면
$$
\begin{aligned}
\iota(2)\beta^2 &= (\alpha^2 + \alpha)\beta \\
&= \alpha(\alpha - \iota(4)) + \alpha - \iota(4) \\
&= \alpha^2 - \iota(3)\alpha - \iota(4) \\
&= \iota(2)\beta - \iota(4)\alpha - \iota(4)
\end{aligned}
$$
이고, $2$로 나누면 셋째 등식이다. 셋째 등식에 $\beta$를 곱하고 $\alpha\beta = \alpha - \iota(4)$를 넣으면 $\beta^3 = \beta^2 - \iota(2)\alpha + \iota(8) - \iota(2)\beta$이다. 셋째 등식에서 $\iota(2)\alpha = \beta - \beta^2 - \iota(2)$이므로
$$
\beta^3 = \iota(2)\beta^2 - \iota(3)\beta + \iota(10)
$$
이다. 곧 $\beta$는 $X^3 - 2X^2 + 3X - 10$을 옮긴 다항식의 근이므로 대수적 정수이고 $\beta \in \mathcal{O}_K$이다.

[[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (5)의 (iii)과 [[discriminant-of-a-cubic|삼차식의 판별식]]의 정의에 의해
$$
\begin{aligned}
&\operatorname{disc}_K(1, \alpha, \alpha^2) \\
&\quad = 4 + 32 - 32 - 288 - 1728 \\
&\quad = -2012
\end{aligned}
$$
이다. $1, \alpha, \beta$로 $1, \alpha, \alpha^2$을 쓰면 $\alpha^2 = -\alpha + \iota(2)\beta$이므로 바꿈 행렬의 행렬식은 $2$이다. $A = \operatorname{span}_{\mathbb{Z}}(1, \alpha, \beta)$라 하면 [[discriminant-and-index|판별식과 지표]]의 (1)의 (ii)에 의해 $[A : \iota(\mathbb{Z})[\alpha]] = 2$이고 $\operatorname{disc}_K(1, \alpha, \beta) = -2012/4 = -503$이다. $p^2 \mid 503$인 소수 $p$가 있다면 $p^2 \le 503 < 23^2$이므로 $p$는 $2, 3, 5, 7, 11, 13, 17, 19$ 가운데 하나인데, $503$을 이 수들로 나눈 나머지는 차례로 $1, 2, 3, 6, 8, 9, 10, 9$여서 $0$이 아니다. 그러므로 $503$은 제곱 인수가 없는 수이고, 판별식과 지표의 (3)에 의해 $1, \alpha, \beta$는 정수 기저이며 $\Delta_K = -503$이다. $A = \mathcal{O}_K$이므로 $[\mathcal{O}_K : \iota(\mathbb{Z})[\alpha]] = 2$이다.

**(2)** $s, t \in \{0, 1\}$에 대하여 $x = \iota(a) + \iota(b)\alpha + \iota(c)\beta$를 $[a + bs + ct]$로 보내는 함수를 $\chi_{s,t} : \mathcal{O}_K \to \mathbb{Z}_2$라 하자. (1)에 의해 $a$, $b$, $c$는 $x$로 정해지므로 이 함수는 잘 정해지고, 덧셈을 지키며 $\chi_{s,t}(1) = [1]$이다. 두 원소의 곱은 정수 기저의 원소끼리의 곱의 정수 계수 일차결합이므로, $\chi_{s,t}$가 곱셈을 지키는 것은 $\alpha^2$, $\alpha\beta$, $\beta^2$의 값이 각각 $[s^2]$, $[st]$, $[t^2]$인 것과 같다. (1)의 등식에서 이 값은 $[2t - s] = [s]$, $[s - 4] = [s]$, $[t - 2s - 2] = [t]$이다. $s, t \in \{0, 1\}$에서 $s^2 = s$, $t^2 = t$이므로 남는 조건은 $[st] = [s]$, 곧 "$s = 0$이거나 $t = 1$"이다. 따라서 $\chi_{0,0}$, $\chi_{0,1}$, $\chi_{1,1}$은 환 준동형이다. 이것이 차례로 진술의 세 함수이다.

세 함수는 $1$을 $[1]$로 보내므로 전사이고, 핵 $Q_1$, $Q_2$, $Q_3$은 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]에 의해 노름이 $2$인 아이디얼이다. [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (6)의 (ii)에 의해 이들은 소 아이디얼이고 그 아래의 소수는 $2$이다. $\alpha$는 $Q_1$과 $Q_2$에 속하고 $Q_3$에 속하지 않으며, $\beta$는 $Q_1$에 속하고 $Q_2$에 속하지 않으므로 셋은 서로 다르다. 수체의 정수환에서 소수의 분해의 (4)에 의해 아래의 소수가 $2$인 소 아이디얼은 많아야 $3$개이므로 이 셋이 전부이고, $2$는 완전히 갈라진다.

**(3)** $2 < 3$이고 (2)에 의해 $2$가 완전히 갈라지므로, [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기]]의 (6)에 의해 $[\mathcal{O}_K : \iota(\mathbb{Z})[\theta]]$는 짝수이다. $1, \theta, \theta^2$이 정수 기저이면 $K$의 기저이므로 $\theta$는 원시원이고 지표가 $1$이 되어 모순이다.
:::

## 예시와 반례

:::example[지표를 식으로 쓰기]
정수 $a$, $b$, $c$에 대하여 $\theta = \iota(a) + \iota(b)\alpha + \iota(c)\beta$가 원시원이면, $1, \theta, \theta^2$을 $1, \alpha, \beta$로 쓴 행렬의 행렬식을 셈해
$$
\begin{aligned}
&[\mathcal{O}_K : \iota(\mathbb{Z})[\theta]] \\
&\quad = |2b^3 + b^2c - bc^2 + 2c^3|
\end{aligned}
$$
을 얻습니다. $b^2c - bc^2 = bc(b - c)$는 $b$, $c$, $b - c$ 가운데 하나가 짝수이므로 언제나 짝수입니다. (3)을 계산으로 다시 본 것입니다. $\theta = \beta$이면 $b = 0$, $c = 1$이고 지표는 $2$입니다.
:::

:::example[판별식은 모두 4의 배수]
$\theta \in \mathcal{O}_K$가 원시원이면 $\operatorname{disc}_K(1, \theta, \theta^2)$은 지표의 제곱에 $-503$을 곱한 것이므로 $4$로 나누어떨어집니다. 그러나 $\Delta_K = -503$은 홀수입니다. 원소의 거듭제곱의 판별식만 모아서 최대공약수를 구해도 $\Delta_K$가 나오지 않는 체가 있는 것입니다. $\Delta_K$가 홀수이므로 [[ramified-primes-and-discriminant|분기하는 소수와 판별식]]의 (4)에 의해 $2$는 분기하지 않고, 이것은 (2)와 맞습니다.
:::

:::counterexample[$f$를 법 2로 인수분해하면]
법 $2$로 $f$는 $X^3 + X^2 = X^2(X + 1)$입니다. 데데킨트의 분해 정리를 가정을 확인하지 않고 쓰면 $2$가 분기한다는 틀린 결론을 얻습니다. 지표가 $2$이므로 $\alpha$와 $p = 2$에는 그 정리를 쓸 수 없습니다. (3)에 의해 $\alpha$를 다른 원시원으로 바꾸어도 마찬가지입니다.
:::

:::counterexample[원소 하나로 생성되지 않는다는 것과 아이디얼]
정수환이 환으로서 원소 하나로 생성되지 않는다는 것은 아이디얼이 원소 하나로 생성되지 않는다는 것과 다른 말입니다. $\iota(\mathbb{Q})(\sqrt{-5})$의 정수환은 $\iota(\mathbb{Z})[\sqrt{-5}]$이지만, 주 아이디얼이 아닌 아이디얼을 갖습니다.
:::

## 확인 질문

:::check[(2)에서 $\chi_{1,0}$, 곧 $x$를 $[a + b]$로 보내는 함수는 왜 환 준동형이 아닌가?]
$\alpha$는 $[1]$로, $\beta$는 $[0]$으로 갑니다. 곱셈을 지킨다면 $\alpha\beta$는 $[0]$으로 가야 하지만, $\alpha\beta = \alpha - \iota(4)$는 $[1 - 4] = [1]$로 갑니다.
:::

:::check[이 체에서 $3$은 어떻게 분해되는가?]
$3$은 지표 $2$를 나누지 않으므로 $\alpha$로 데데킨트의 분해 정리를 쓸 수 있습니다. 법 $3$으로 $f = X^3 + X^2 + X + 2$의 $0$, $1$, $2$에서의 값은 $2$, $5 \equiv 2$, $16 \equiv 1$이므로 근이 없습니다. 차수가 $3$이므로 기약이고, $\iota(3)\mathcal{O}_K$는 소 아이디얼입니다.
:::
