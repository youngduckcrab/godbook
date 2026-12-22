---
title: 헨젤 보조정리
title_en: Hensel's Lemma
aliases: [헨젤의 보조정리, p진 뉴턴 방법, "Hensel's lemma", p-adic Newton method]
kind: theorem
field: number-theory
msc: ["11S05", "12J25"]
level: undergrad
summary: 계수가 p진 정수인 다항식 f 와 p진 정수 a 에서 |f(a)| 가 |f′(a)|² 보다 작으면, a 에서 |f′(a)| 보다 가까운 곳에 f 의 근이 정확히 하나 있음을 뉴턴 방법으로 증명한다. 근과 a 의 거리는 |f(a)| 를 |f′(a)| 로 나눈 값이다. 뉴턴 방법이 만드는 수열의 오차를 식으로 적고, 가정의 부등호를 등호로 바꾸면 근이 없을 수 있음을 예로 보인다.
requires: [power-of-a-real-number, prime-number, p-adic-integers, p-adic-numbers, polynomial-ring, evaluation-homomorphism, formal-derivative, sequence-in-a-space, taylor-lemma-for-p-adic-polynomials, recursion-theorem, geometric-sequence-limit, comparison-with-null-sequence, ultrametric-space, completeness-of-p-adic-numbers, cauchy-sequences-in-ultrametric-space, continuity-of-field-operations, limit-is-unique, limits-preserve-inequalities, non-archimedean-absolute-value]
proof: full
sources:
  - ref: caruso-p-adic-computations
    loc: "1.2.1절 Hensel's Lemma, Theorem 1.6 (p.10)과 그 증명 (p.10–11), Remark 1.8 (p.11); 3.2.3절 Newton iteration, Corollary 3.32 와 증명 (p.68)"
    checked: original
    note: "Theorem 1.6 이 (1)의 존재와 유일성, (3)의 수열과 z 까지의 거리의 어림이다. 출처의 수열은 번호 0 부터 시작하므로 이 항목의 n 번째 항이 출처의 n − 1 번째 항이다. 증명은 도함수의 크기가 그대로이고 값의 크기가 제곱으로 줄어든다는 귀납으로, 이 항목과 같은 길이다. 유일성도 두 근의 차로 묶어 낸다. Remark 1.8 은 수열이 뉴턴 방법의 식을 정확히 따르지 않고 조금 벗어나도 결론이 그대로라고 적는다. Corollary 3.32 는 유한차원 ℚ_p-벡터공간 사이의 C² 함수에 대한 꼴이고, 근의 존재와 유일성, 수렴의 빠르기를 함께 적는다."
  - ref: semmes-p-adic-numbers
    loc: "p.9, 식 (53)–(60); p.10, 식 (61)–(63)"
    checked: original
    note: "p.9 앞부분은 도함수의 크기가 1 인 경우이고, 식 (59) 뒤가 (1)의 존재 부분과 같은 가정이다. 출처는 유일성과 거리의 식을 적지 않는다. 9쪽의 식 (54)는 부호가 더하기로 인쇄되어 있어 식 (53)과 맞지 않는다. 도함수의 크기가 1 인 경우의 진술은 출발점 z 가 Q_p 의 원소라고 적혀 있는데, 출발점이 p진 정수가 아니면 그 진술은 성립하지 않는다(f = pX² − X, z = 1/p 이면 f(z) = 0, f′(z) = 1 이지만 z 와의 차가 p 의 배수인 p진 정수는 없다). 식 (59)에서는 z 가 Z_p 의 원소이다."
  - ref: mathlib4-p-adic-numbers
    loc: "hensels_lemma, NumberTheory/Padics/Hensel.lean:456–463; soln_dist_to_a, 424–425; newton_seq_deriv_norm, 272–274; newton_seq_norm_le, 276–278; newton_seq_dist, 320–321"
    checked: original
    note: "hensels_lemma 가 p진 정수 안에서의 (1)과 (2)의 (ii)이고, soln_dist_to_a 가 f(a) 가 0 이 아닐 때 (2)의 (i)이다. 형식 증명은 f(a) = 0 인 경우를 따로 다룬다. newton_seq_deriv_norm 과 newton_seq_norm_le 가 (3)의 도함수의 크기와 값의 어림이고, newton_seq_dist 는 수열의 두 항 사이의 거리를 (3)의 z 까지의 거리와 같은 한계로 누른다. 파일 머리말은 Keith Conrad 의 글을 대체로 따랐다고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이고 $\widehat{\mathbb{Z}}_p$는 [[p-adic-integers|p진 정수환]], $|\cdot|_p$는 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$의 $p$진 절댓값이다. $f$는 [[polynomial-ring|다항식환]] $\widehat{\mathbb{Z}}_p[X]$의 원소이고, $\mathbb{Q}_p[X]$의 원소로도 본다. 값 $f(x)$와 근은 [[evaluation-homomorphism|대입 준동형]]의 것, $f'$는 [[formal-derivative|형식적 도함수]]이다. $a \in \widehat{\mathbb{Z}}_p$가
$$
|f(a)|_p < |f'(a)|_p^2
$$
을 만족한다고 하자. 그러면 $f'(a) \ne 0$이고 $0 < |f'(a)|_p \le 1$이다. 다음이 성립한다.

1. (근의 존재와 유일성) $f(z) = 0$이고 $|z - a|_p < |f'(a)|_p$인 $z \in \mathbb{Q}_p$가 정확히 하나 있다. 이 $z$는 $\widehat{\mathbb{Z}}_p$의 원소이고 $z \equiv a \pmod{p}$이다.
2. (근의 위치) (1)의 $z$에 대하여 다음이 성립한다.
   - (i) $|z - a|_p = \dfrac{|f(a)|_p}{|f'(a)|_p}$이다. 특히 $f(a) = 0$이면 $z = a$이다.
   - (ii) $|f'(z)|_p = |f'(a)|_p$이다.
   - (iii) $b \in \widehat{\mathbb{Z}}_p$이고 $|b - a|_p < |f'(a)|_p$이면 $|f'(b)|_p = |f'(a)|_p$이고
     $$
     |z - b|_p = \frac{|f(b)|_p}{|f'(a)|_p}
     $$
     이다.
3. (뉴턴 방법) $\widehat{\mathbb{Z}}_p$의 [[sequence-in-a-space|수열]] $(a_n)$으로서 $a_1 = a$이고 모든 자연수 $n$에서 $f'(a_n) \ne 0$이며
   $$
   a_{n+1} = a_n - \frac{f(a_n)}{f'(a_n)}
   $$
   인 것이 정확히 하나 있다. $\delta = |f(a)|_p / |f'(a)|_p^2$이라 하면 $0 \le \delta < 1$이고, 모든 자연수 $n$에서
   $$
   \begin{aligned}
   |f'(a_n)|_p &= |f'(a)|_p, \\
   |f(a_n)|_p &\le |f'(a)|_p^2\,\delta^{2^{n-1}}, \\
   |z - a_n|_p &\le |f'(a)|_p\,\delta^{2^{n-1}}
   \end{aligned}
   $$
   이다. 여기서 $z$는 (1)의 것이다. 따라서 $(a_n)$은 $z$로 수렴한다.
4. (등호이면 근이 없을 수 있다) $p = 2$, $f = X^2 - 5$, $a = 1$이면 $|f(a)|_2 = |f'(a)|_2^2 = \dfrac{1}{4}$이고, $f$는 $\widehat{\mathbb{Z}}_2$에 근을 갖지 않는다.
:::

:::english
Let $p$ be a prime number, let $\widehat{\mathbb{Z}}_p$ be the ring of $p$-adic integers and let $|\cdot|_p$ be the $p$-adic absolute value on the field $\mathbb{Q}_p$ of $p$-adic numbers. Let $f$ be an element of the polynomial ring $\widehat{\mathbb{Z}}_p[X]$, regarded also as an element of $\mathbb{Q}_p[X]$. Values $f(x)$ and roots are those defined by evaluation, and $f'$ is the formal derivative of $f$. Suppose that $a \in \widehat{\mathbb{Z}}_p$ satisfies
$$
|f(a)|_p < |f'(a)|_p^2.
$$
Then $f'(a) \ne 0$ and $0 < |f'(a)|_p \le 1$. The following hold.

1. (Existence and uniqueness of the root) There is exactly one $z \in \mathbb{Q}_p$ with $f(z) = 0$ and $|z - a|_p < |f'(a)|_p$. This $z$ lies in $\widehat{\mathbb{Z}}_p$ and $z \equiv a \pmod{p}$.
2. (Location of the root) For the $z$ of (1) the following hold.
   - (i) $|z - a|_p = \dfrac{|f(a)|_p}{|f'(a)|_p}$. In particular, if $f(a) = 0$, then $z = a$.
   - (ii) $|f'(z)|_p = |f'(a)|_p$.
   - (iii) If $b \in \widehat{\mathbb{Z}}_p$ and $|b - a|_p < |f'(a)|_p$, then $|f'(b)|_p = |f'(a)|_p$ and
     $$
     |z - b|_p = \frac{|f(b)|_p}{|f'(a)|_p}.
     $$
3. (Newton's method) There is exactly one sequence $(a_n)$ in $\widehat{\mathbb{Z}}_p$ such that $a_1 = a$ and, for every natural number $n$, $f'(a_n) \ne 0$ and
   $$
   a_{n+1} = a_n - \frac{f(a_n)}{f'(a_n)}.
   $$
   Put $\delta = |f(a)|_p / |f'(a)|_p^2$. Then $0 \le \delta < 1$, and for every natural number $n$
   $$
   \begin{aligned}
   |f'(a_n)|_p &= |f'(a)|_p, \\
   |f(a_n)|_p &\le |f'(a)|_p^2\,\delta^{2^{n-1}}, \\
   |z - a_n|_p &\le |f'(a)|_p\,\delta^{2^{n-1}}.
   \end{aligned}
   $$
   Here $z$ is that of (1). Hence $(a_n)$ converges to $z$.
4. (With equality there may be no root) If $p = 2$, $f = X^2 - 5$ and $a = 1$, then $|f(a)|_2 = |f'(a)|_2^2 = \dfrac{1}{4}$, and $f$ has no root in $\widehat{\mathbb{Z}}_2$.
:::

## 직관

근의 어림값 $a$가 하나 있으면, $f$를 $a$에서의 일차식 $f(a) + f'(a)(X - a)$로 바꾸고 그 일차식의 근을 다음 어림값으로 삼는 것이 뉴턴 방법입니다. 실수에서는 출발점이 나쁘면 이 방법이 엉뚱한 곳으로 갈 수 있습니다. $p$진 정수에서는 출발점에서 부등식 하나만 확인하면 어림값이 언제나 근으로 수렴합니다.

가정의 제곱이 어디서 오는지 봅시다. 한 번 고칠 때 움직이는 양은 $q = f(a)/f'(a)$이고, 고친 뒤의 값은 [[taylor-lemma-for-p-adic-polynomials|다항식의 이차 어림]]에 의해 $q^2$의 $p$진 정수 배입니다. 고칠수록 나아지려면 $|q|_p^2$이 $|f(a)|_p$보다 작아야 하고, $f(a) \ne 0$일 때 이것은 $|f(a)|_p < |f'(a)|_p^2$과 같은 말입니다. 같은 부등식이 $|q|_p < |f'(a)|_p$도 보장하므로, 고치는 동안 도함수의 크기가 변하지 않습니다.

한 번 고칠 때마다 (3)의 어림에서 $\delta$의 지수가 두 배가 됩니다. 어림값이 근과 몇 자리까지 같은지 보장하는 자릿수가 한 번에 두 배 가까이 늘어난다는 뜻입니다.

(2)의 (iii)은 근을 몰라도 어림값 $b$가 근에서 얼마나 떨어져 있는지 $f(b)$만 계산해서 알 수 있다는 말입니다. 어림이 아니라 등식입니다.

## 증명

:::idea
도함수의 크기가 $|f'(a)|_p$이고 값의 크기가 $|f(a)|_p$ 이하인 점을 모은 집합을 정합니다. 뉴턴 방법의 한 걸음은 이 집합의 점을 다시 이 집합의 점으로 보냅니다. 그래서 재귀 정리로 수열을 정할 수 있고, 이웃한 두 항의 거리가 $0$으로 가므로 완비성에서 극한이 나옵니다. 거리의 식과 유일성은 근에서 이차 어림을 쓰면 나옵니다.
:::

:::hint
$q = f(x)/f'(x)$라 하고 $f(x - q)$에 이차 어림을 쓰면 앞의 두 항이 지워집니다.
:::

:::hint
$0$으로 가는 것을 보이기에는 $2^{n-1} \ge n$이면 충분합니다. 비아르키메데스 절댓값에서는 이웃한 두 항의 거리가 $0$으로 가는 것만으로 코시 수열입니다.
:::

:::proof
$r = |f'(a)|_p$라 하자. $f'(a) \in \widehat{\mathbb{Z}}_p$이므로 $r \le 1$이고, $0 \le |f(a)|_p < r^2$이므로 $r \ne 0$이다. $\delta = |f(a)|_p/r^2$은 $0 \le \delta < 1$이고 $|f(a)|_p = r^2\delta$이다. [[taylor-lemma-for-p-adic-polynomials|다항식의 이차 어림]]의 (1)과 (3)을 (T1), (T3)이라 부른다.

**뉴턴 수열.** $T$를 $|f'(x)|_p = r$이고 $|f(x)|_p \le r^2\delta$인 $x \in \widehat{\mathbb{Z}}_p$ 전체의 집합이라 하자. $a \in T$이다. $x \in T$라 하고 $q = f(x)/f'(x) \in \mathbb{Q}_p$라 하자. 그러면
$$
|q|_p = \frac{|f(x)|_p}{r} \le r\delta < r \le 1
$$
이므로 $q \in \widehat{\mathbb{Z}}_p$이고 $x - q \in \widehat{\mathbb{Z}}_p$이다. (T3)에 의해 $|f'(x - q)|_p = r$이다. (T1)을 $h = -q$에 쓰면 $g \in \widehat{\mathbb{Z}}_p$가 있어
$$
\begin{aligned}
f(x - q) &= f(x) - f'(x)q + q^2 g \\
&= q^2 g
\end{aligned}
$$
이고, 따라서
$$
|f(x - q)|_p \le |q|_p^2 = \frac{|f(x)|_p^2}{r^2}
$$
이다. 이 부등식을 한 걸음의 부등식이라 부르자. 오른쪽은 $r^2\delta^2$ 이하이고 $\delta^2 \le \delta$이므로 $x - q \in T$이다. 곧 $N(x) = x - f(x)/f'(x)$로 정한 $N$은 $T$에서 $T$로 가는 함수이다. [[recursion-theorem|재귀 정리]]에 의해 $a_1 = a$이고 모든 자연수 $n$에서 $a_{n+1} = N(a_n)$인 $T$의 수열 $(a_n)$이 있다. 이 수열은 (3)의 조건을 만족한다. (3)의 조건을 만족하는 다른 수열 $(a_n')$이 있으면 $a_1' = a_1$이고, $a_n' = a_n$이면 $a_{n+1}' = a_{n+1}$이므로 귀납에 의해 두 수열은 같다.

$a_n \in T$이므로 $|f'(a_n)|_p = r$이다. $|f(a_n)|_p \le r^2\delta^{2^{n-1}}$임을 $n$에 대한 귀납으로 보인다. $n = 1$이면 $\delta$의 정의이다. $n$에서 성립하면 한 걸음의 부등식에 의해
$$
\begin{aligned}
|f(a_{n+1})|_p &\le \frac{\bigl(r^2\delta^{2^{n-1}}\bigr)^2}{r^2} \\
&= r^2\delta^{2^n}
\end{aligned}
$$
이다.

**근의 존재.** 모든 자연수 $n$에서 $2^{n-1} \ge n$이고 $0 \le \delta < 1$이므로 $\delta^{2^{n-1}} \le \delta^n$이다([[power-of-a-real-number|실수의 거듭제곱]]의 (2)와 (6)). 따라서
$$
\begin{aligned}
|a_{n+1} - a_n|_p &= \frac{|f(a_n)|_p}{r} \\
&\le r\delta^{2^{n-1}} \le r\delta^n
\end{aligned}
$$
이다. $\delta^n$은 $0$으로 수렴하므로([[geometric-sequence-limit|등비수열의 극한]]의 (1)) 왼쪽도 $0$으로 수렴한다([[comparison-with-null-sequence|0 으로 가는 수열과의 비교]]의 (3)). $\mathbb{Q}_p$는 [[ultrametric-space|초거리 공간]]이고(그 항목의 (3)) [[completeness-of-p-adic-numbers|완비]]이므로(그 항목의 (1)), [[cauchy-sequences-in-ultrametric-space|초거리 공간의 코시 수열]]의 (1)에 의해 $(a_n)$은 어떤 $z \in \mathbb{Q}_p$로 수렴한다. [[p-adic-integers|p진 정수환]]의 (7)의 (ii)에 의해 $z \in \widehat{\mathbb{Z}}_p$이다.

[[continuity-of-field-operations|절댓값과 극한]]의 (4)와 (1)에 의해 $n$번째 항이 $|f(a_n)|_p$인 실수열은 $|f(z)|_p$로 수렴한다. 한편 $|f(a_n)|_p \le r^2\delta^n$이므로 이 실수열은 $0$으로 수렴한다. [[limit-is-unique|극한은 하나뿐]]이므로 $f(z) = 0$이다.

$a_1 = a$이고 이웃한 두 항의 거리는 모두 $r\delta$ 이하이므로, 초거리 공간의 여러 걸음([[ultrametric-space|초거리 공간]]의 (5))에 의해 모든 $n$에서 $|a_n - a|_p \le r\delta$이다. $n$번째 항이 $|a_n - a|_p$인 실수열은 $|z - a|_p$로 수렴하므로 [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $|z - a|_p \le r\delta < r$이다. $r \le 1$이므로 $|z - a|_p < 1$, 곧 $z \equiv a \pmod{p}$이다([[p-adic-numbers|p진수체]]의 (3)의 (iii)).

**(2)의 증명.** (T3)을 $a$와 $z$에 쓰면 $|f'(z)|_p = r$이다. $b \in \widehat{\mathbb{Z}}_p$이고 $|b - a|_p < r$이면 (T3)에 의해 $|f'(b)|_p = r$이다. $h = b - z$라 하면
$$
\begin{aligned}
|h|_p &= |(b - a) - (z - a)|_p \\
&\le \max\{|b - a|_p, |z - a|_p\} < r
\end{aligned}
$$
이다. (T1)을 $z$와 $h$에 쓰면 $f(z) = 0$이므로 $g \in \widehat{\mathbb{Z}}_p$가 있어 $f(b) = h\bigl(f'(z) + hg\bigr)$이다. $|hg|_p \le |h|_p < r = |f'(z)|_p$이므로 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (i)에 의해 괄호의 절댓값은 $r$이다. 따라서 $|f(b)|_p = r|b - z|_p$이고 (iii)이 나온다. (i)은 $b = a$인 경우이다.

**(1)의 유일성.** $z' \in \mathbb{Q}_p$가 $f(z') = 0$이고 $|z' - a|_p < r$이라 하자. $|z' - a|_p < 1$이고 $a \in \widehat{\mathbb{Z}}_p$이므로 $z' = a + (z' - a) \in \widehat{\mathbb{Z}}_p$이다. (iii)을 $b = z'$에 쓰면 $|z - z'|_p = |f(z')|_p/r = 0$이므로 $z' = z$이다.

**(3)의 나머지.** 모든 $n$에서 $|a_n - a|_p \le r\delta < r$이므로 (iii)을 $b = a_n$에 쓰면
$$
|z - a_n|_p = \frac{|f(a_n)|_p}{r} \le r\delta^{2^{n-1}}
$$
이다.

**(4)의 증명.** $f(1) = -4$이고 $f'(1) = 2$이므로 $|f(1)|_2 = \dfrac{1}{4} = |f'(1)|_2^2$이다. $x \in \widehat{\mathbb{Z}}_2$가 $x^2 = 5$를 만족한다고 하자. [[p-adic-integers|p진 정수환]]의 (5)의 환 준동형 $\operatorname{red}_3 : \widehat{\mathbb{Z}}_2 \to \mathbb{Z}_8$을 쓰면 $\operatorname{red}_3(x)^2 = [5]_8$이다. 그런데 $0, 1, \dots, 7$의 제곱을 법 $8$로 줄이면 차례로 $0, 1, 4, 1, 0, 1, 4, 1$이므로 $\mathbb{Z}_8$에서 제곱이 $[5]_8$인 원소는 없다. 모순이다.
:::

## 예시와 반례

:::example[5진 정수에서 X² + 1 의 뉴턴 수열]
$p = 5$, $f = X^2 + 1$, $a = 2$이면 $f(a) = 5$, $f'(a) = 4$이고 $\dfrac{1}{5} < 1$이므로 가정이 성립합니다. $\delta = \dfrac{1}{5}$입니다. 뉴턴 수열은
$$
\begin{aligned}
a_2 &= 2 - \frac{5}{4} = \frac{3}{4}, \\
a_3 &= \frac{3}{4} - \frac{25/16}{3/2} = -\frac{7}{24}
\end{aligned}
$$
이고, $f(a_2) = \dfrac{25}{16}$, $f(a_3) = \dfrac{625}{576}$입니다. 값의 크기가 $5^{-1}$, $5^{-2}$, $5^{-4}$으로 줄어듭니다. 제곱하면 $-1$이 되는 $5$진 정수가 있고, 그것은 $-\dfrac{7}{24}$과 법 $5^4$으로 합동입니다.
:::

:::example[2진 정수에서 X² − 17 의 뉴턴 수열]
$p = 2$, $f = X^2 - 17$, $a = 1$이면 $f(a) = -16$, $f'(a) = 2$입니다. $|f(a)|_2 = \dfrac{1}{16}$이 $|f'(a)|_2^2 = \dfrac{1}{4}$보다 작으므로 가정이 성립하고 $\delta = \dfrac{1}{4}$입니다. $a_2 = 1 + 8 = 9$, $a_3 = 9 - \dfrac{64}{18} = \dfrac{49}{9}$이고
$$
f(a_2) = 64, \qquad f(a_3) = \frac{1024}{81}
$$
입니다. 값의 크기 $2^{-4}$, $2^{-6}$, $2^{-10}$은 (3)의 어림 $|f'(a)|_2^2\,\delta^{2^{n-1}}$과 정확히 같습니다. 도함수의 크기가 $1$이 아니어도 정리를 쓸 수 있습니다.
:::

:::counterexample[근이 있지만 가정을 만족하는 a 가 없는 X²]
$f = X^2$의 근은 $0$입니다. 그런데 어떤 $a \in \widehat{\mathbb{Z}}_p$에서도
$$
|f'(a)|_p^2 = |2a|_p^2 \le |a|_p^2 = |f(a)|_p
$$
이므로 가정이 성립하지 않습니다. 가정은 근이 있기 위한 충분조건이지 필요조건이 아닙니다. (2)의 (ii)에 의해 이 정리로 찾은 근에서는 도함수의 값이 $0$이 아닙니다.
:::

:::counterexample[거리가 꼭 |f′(a)| 인 다른 근]
$p = 2$, $f = X^2 - 1$, $a = 1$이면 $f(a) = 0$이고 $|f'(a)|_2 = |2|_2 = \dfrac{1}{2}$입니다. (1)의 근은 $1$ 자신입니다. 다른 근 $-1$은 $|-1 - 1|_2 = \dfrac{1}{2}$만큼 떨어져 있습니다. (1)의 부등식 $|z - a|_p < |f'(a)|_p$를 $\le$로 바꾸면 근이 둘이 됩니다.
:::

## 확인 질문

:::check[X² − 17 에서 a = 3 으로 시작하면 어떤 2진 근을 얻는가?]
$f(3) = -8$, $f'(3) = 6$이고 $\dfrac{1}{8} < \dfrac{1}{4}$이므로 가정이 성립합니다. $a = 1$에서 얻는 근을 $z$라 하면 (2)의 (i)에 의해 $|z - 1|_2 = \dfrac{1/16}{1/2} = \dfrac{1}{8}$이고, $a = 3$에서 얻는 근 $w$는 $|w - 3|_2 = \dfrac{1/8}{1/2} = \dfrac{1}{4}$입니다. $w \equiv 3 \pmod{4}$이고 $z \equiv 1 \pmod{4}$이므로 둘은 다릅니다. $-z$는 $f$의 근이고 $-z \equiv 3 \pmod{4}$이므로 $|-z - 3|_2 \le \dfrac{1}{4} < \dfrac{1}{2}$입니다. (1)의 유일성에 의해 $w = -z$입니다.
:::

:::check[f 가 상수 다항식이면 이 정리는 무엇을 말하는가?]
아무것도 말하지 않습니다. $f' = 0$이므로 가정은 $|f(a)|_p < 0$이 되어 성립할 수 없습니다. $f = 0$이면 모든 $p$진 정수가 근이고 $f$가 $0$이 아닌 상수이면 근이 없는데, 두 경우 모두 정리의 가정 밖에 있습니다.
:::
