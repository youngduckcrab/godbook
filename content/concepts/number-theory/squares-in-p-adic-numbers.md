---
title: 홀수인 p 의 제곱수
title_en: Squares in the p-adic Numbers for Odd p
aliases: [홀수인 소수의 p진수체의 제곱, p진수의 제곱 판정, 제곱인 p진수, squares in Q_p for odd p, square p-adic numbers]
kind: theorem
field: number-theory
msc: ["11S05", "11A15"]
level: undergrad
summary: p 가 홀수인 소수일 때 어떤 p진수가 제곱인지 판정한다. 0 이 아닌 p진수가 제곱인 것은 p 의 지수가 짝수이고 나머지 가역원이 법 p 로 제곱인 것이다. 정수에서는 르장드르 기호로 읽을 수 있다. 0 이 아닌 p진수는 제곱을 곱하는 것을 빼면 네 종류뿐이고, 0 이 아닌 제곱 가까이의 수는 모두 제곱이다.
requires: [prime-number, p-adic-numbers, p-adic-integers, integers-modulo-n, quadratic-residue, legendre-symbol, open-set-in-metric-space, non-archimedean-absolute-value, absolute-value-on-a-field, hensel-lemma-examples]
proof: full
sources:
  - ref: caruso-p-adic-computations
    loc: "1.2.3절 Square roots in Q_p (p.12)"
    checked: original
    note: "출처는 p 의 지수가 홀수이면 제곱이 아니라는 것, 지수가 짝수이면 가역원의 문제로 바뀐다는 것, p > 2 이면 가역원 c 의 제곱근은 유한체 F_p 에서 c 의 제곱근을 찾는 데서 시작하고 그곳에 없으면 Q_p 에도 없다는 것을 설명한다. (1)의 (i)이 그 내용이다. 출처의 Z_p 는 이 사이트의 p진 정수환이다."
  - ref: semmes-p-adic-numbers
    loc: "p.10, 식 (64) 앞의 문단과 식 (65)–(68); p.11 첫 문단"
    checked: original
    note: "출처는 소수 q 가 p − 1 을 나눌 때, 절댓값이 1 인 a 가 q제곱인 것이 법 p 로 q제곱인 것과 같다는 것을 헨젤 보조정리로 적는다. q = 2 이면 (1)의 (i)에서 k = 0 인 경우이다. 식 (64) 앞의 문단은 n제곱인 수의 절댓값이 p^{ln} 꼴이라는 것과 지수를 0 으로 옮기는 방법을 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 홀수인 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$와 $|\cdot|_p$, $p$진수에서 $p$의 지수, 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이다. $\widehat{\mathbb{Z}}_p$와 그 가역원의 군 $\widehat{\mathbb{Z}}_p^{\times}$, 합동, $\operatorname{red}_1 : \widehat{\mathbb{Z}}_p \to \mathbb{Z}_p$는 [[p-adic-integers|p진 정수환]]의 것이고, $\mathbb{Z}_p$는 [[integers-modulo-n|법 p의 정수]]의 체이다. 이차비잉여는 [[quadratic-residue|이차잉여]], $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]의 것이다.

$x \in \mathbb{Q}_p$가 **$\mathbb{Q}_p$의 제곱**(square in $\mathbb{Q}_p$)인 것은 정확히 $x = y^2$인 $y \in \mathbb{Q}_p$가 있을 때이다. $0 = 0^2$은 제곱이다. 다음이 성립한다.

1. (판정) $x \in \mathbb{Q}_p$이고 $x \ne 0$이며, $x = p^k u$($k$는 정수, $u \in \widehat{\mathbb{Z}}_p^{\times}$)라 하자.
   - (i) $x$가 $\mathbb{Q}_p$의 제곱인 것은 정확히 $k$가 짝수이고 $\operatorname{red}_1(u) = c^2$인 $c \in \mathbb{Z}_p$가 있을 때이다. 그때 $u = z^2$인 $z \in \widehat{\mathbb{Z}}_p^{\times}$가 있다.
   - (ii) $v \in \widehat{\mathbb{Z}}_p$이고 $v \equiv 1 \pmod{p}$이면 $v$는 $\widehat{\mathbb{Z}}_p^{\times}$의 어떤 원소의 제곱이다.
   - (iii) $y \in \mathbb{Q}_p$이고 $y^2 = x$이면 $y \ne -y$이고, 제곱이 $x$인 $p$진수는 $y$와 $-y$뿐이다.
2. (정수) $k$가 $0$ 이상인 정수이고 $b$가 $p \nmid b$인 정수라 하자. 정수 $p^k b$가 $\mathbb{Q}_p$의 제곱인 것은 정확히 $k$가 짝수이고 $\left(\frac{b}{p}\right) = 1$일 때이다. 특히 정수 $a$에 대하여 다음이 성립한다.
   - (i) $p \nmid a$이면, $a$가 $\mathbb{Q}_p$의 제곱인 것은 정확히 $\left(\frac{a}{p}\right) = 1$일 때이다.
   - (ii) $p \mid a$이고 $p^2 \nmid a$이면 $a$는 $\mathbb{Q}_p$의 제곱이 아니다.
3. (네 종류) $\varepsilon$이 법 $p$의 이차비잉여인 정수라 하자. $0$이 아닌 모든 $x \in \mathbb{Q}_p$에 대하여, $x = cy^2$인 $y \in \mathbb{Q}_p$가 있는 $c$가 네 수 $1$, $\varepsilon$, $p$, $\varepsilon p$ 가운데 정확히 하나 있다.
4. (제곱 가까이의 수) $x, x' \in \mathbb{Q}_p$이고 $|x' - x|_p < |x|_p$이면, $x'$이 $\mathbb{Q}_p$의 제곱인 것은 정확히 $x$가 $\mathbb{Q}_p$의 제곱일 때이다. 따라서 $0$이 아닌 제곱 전체의 집합과, 제곱이 아닌 $p$진수 전체의 집합은 둘 다 $\mathbb{Q}_p$의 [[open-set-in-metric-space|열린집합]]이다.
:::

:::english
Let $p$ be an odd prime number. The field $\mathbb{Q}_p$, the absolute value $|\cdot|_p$, the exponent of $p$ in a $p$-adic number, and the convention for reading rational numbers as elements of $\mathbb{Q}_p$ are those of the entry on $p$-adic numbers. The ring $\widehat{\mathbb{Z}}_p$, its group of units $\widehat{\mathbb{Z}}_p^{\times}$, congruences, and $\operatorname{red}_1 : \widehat{\mathbb{Z}}_p \to \mathbb{Z}_p$ are those of the entry on $p$-adic integers, and $\mathbb{Z}_p$ is the field of integers modulo $p$. Quadratic nonresidues are those of the entry on quadratic residues, and $\left(\frac{a}{p}\right)$ is the Legendre symbol.

An element $x \in \mathbb{Q}_p$ is a **square in $\mathbb{Q}_p$** if and only if there is $y \in \mathbb{Q}_p$ with $x = y^2$. The element $0 = 0^2$ is a square. The following hold.

1. (Criterion) Let $x \in \mathbb{Q}_p$ with $x \ne 0$, and write $x = p^k u$ with $k$ an integer and $u \in \widehat{\mathbb{Z}}_p^{\times}$.
   - (i) $x$ is a square in $\mathbb{Q}_p$ if and only if $k$ is even and there is $c \in \mathbb{Z}_p$ with $\operatorname{red}_1(u) = c^2$. In that case there is $z \in \widehat{\mathbb{Z}}_p^{\times}$ with $u = z^2$.
   - (ii) If $v \in \widehat{\mathbb{Z}}_p$ and $v \equiv 1 \pmod{p}$, then $v$ is the square of an element of $\widehat{\mathbb{Z}}_p^{\times}$.
   - (iii) If $y \in \mathbb{Q}_p$ and $y^2 = x$, then $y \ne -y$, and the only $p$-adic numbers whose square is $x$ are $y$ and $-y$.
2. (Integers) Let $k$ be a nonnegative integer and let $b$ be an integer with $p \nmid b$. The integer $p^k b$ is a square in $\mathbb{Q}_p$ if and only if $k$ is even and $\left(\frac{b}{p}\right) = 1$. In particular, for an integer $a$ the following hold.
   - (i) If $p \nmid a$, then $a$ is a square in $\mathbb{Q}_p$ if and only if $\left(\frac{a}{p}\right) = 1$.
   - (ii) If $p \mid a$ and $p^2 \nmid a$, then $a$ is not a square in $\mathbb{Q}_p$.
3. (Four kinds) Let $\varepsilon$ be an integer that is a quadratic nonresidue modulo $p$. For every nonzero $x \in \mathbb{Q}_p$ there is exactly one $c$ among the four numbers $1$, $\varepsilon$, $p$, $\varepsilon p$ for which there is $y \in \mathbb{Q}_p$ with $x = cy^2$.
4. (Numbers near a square) If $x, x' \in \mathbb{Q}_p$ and $|x' - x|_p < |x|_p$, then $x'$ is a square in $\mathbb{Q}_p$ if and only if $x$ is a square in $\mathbb{Q}_p$. Hence the set of all nonzero squares and the set of all $p$-adic numbers that are not squares are both open sets in $\mathbb{Q}_p$.
:::

## 직관

실수에서 제곱인지 아닌지는 부호 하나로 정해집니다. $p$진수에서는 두 가지를 봅니다. 하나는 $p$의 지수입니다. 제곱하면 지수가 두 배가 되므로 지수가 홀수인 수는 제곱이 될 수 없습니다. 다른 하나는 $p$의 거듭제곱을 떼어 낸 뒤의 첫 자릿수입니다. 그 자릿수가 법 $p$로 제곱이면 헨젤 보조정리가 나머지 자릿수를 채워 줍니다.

무한히 많은 자릿수 가운데 첫 자릿수만 보면 된다는 것이 핵심입니다. 그래서 정수가 $\mathbb{Q}_p$에서 제곱인지는 르장드르 기호로 계산할 수 있고, $0$이 아닌 제곱을 조금 움직여도 지수와 가역원의 첫 자릿수가 그대로이므로 여전히 제곱입니다.

(3)은 두 가지 정보, 곧 지수의 짝홀과 첫 자릿수가 제곱인지 아닌지가 만드는 네 경우입니다. 실수에서는 $0$이 아닌 수가 $1$과 $-1$의 두 종류로 나뉘는 것과 비교할 수 있습니다.

$p$가 홀수라는 가정은 $X^2 - u$의 도함수 $2X$가 법 $p$로 $0$이 되지 않게 하는 데 쓰입니다. $p = 2$이면 자릿수를 더 보아야 합니다.

## 증명

:::idea
$x$를 $p^k u$로 쓰고 지수와 $u$를 따로 봅니다. 가역원 $u$가 제곱이라는 것은 $n$제곱에 가까운 수에 관한 앞 항목의 명제를 $n = 2$로 써서 얻습니다. (3)은 네 수를 차례로 곱했을 때 지수의 짝홀과 르장드르 기호가 어떻게 바뀌는지 세면 됩니다.
:::

:::hint
$|x' - x|_p < |x|_p$이면 $x'/x$는 법 $p$로 $1$과 합동입니다. (1)의 (ii)를 $x'/x$에 쓰면 (4)가 나옵니다.
:::

:::proof
**(1)의 증명.** (i) $x = y^2$이라 하자. $x \ne 0$이므로 $y \ne 0$이고, $y = p^m w$인 정수 $m$과 $w \in \widehat{\mathbb{Z}}_p^{\times}$가 있다([[p-adic-integers|p진 정수환]]의 (2)의 (ii)). $x = p^{2m}w^2$이고 $w^2 \in \widehat{\mathbb{Z}}_p^{\times}$이므로, 같은 진술의 유일성에 의해 $k = 2m$이고 $u = w^2$이다. $\operatorname{red}_1$은 환 준동형이므로 $\operatorname{red}_1(u) = \operatorname{red}_1(w)^2$이다.

거꾸로 $k = 2m$이고 $\operatorname{red}_1(u) = c^2$, $c \in \mathbb{Z}_p$라 하자. $\operatorname{red}_1$은 전사이므로 $\operatorname{red}_1(w) = c$인 $w \in \widehat{\mathbb{Z}}_p$가 있다. $u$가 가역원이므로 $c^2 = \operatorname{red}_1(u) \ne [0]_p$이고, 따라서 $c \ne [0]_p$이며 $w$는 가역원이다([[p-adic-integers|p진 정수환]]의 (5)의 (iv)). 곧 $|w|_p = 1$이다. 또 $\operatorname{red}_1(u) = \operatorname{red}_1(w^2)$이므로 $u \equiv w^2 \pmod{p}$이다. $p$는 홀수이므로 $p \nmid 2$이고, [[hensel-lemma-examples|헨젤 보조정리의 예]]의 (4)의 (ii)를 $n = 2$로 쓰면 $z^2 = u$인 $z \in \widehat{\mathbb{Z}}_p$가 있다. $|z|_p^2 = |u|_p = 1$이므로 $|z|_p = 1$이고 $z \in \widehat{\mathbb{Z}}_p^{\times}$이다. $x = p^{2m}z^2 = (p^m z)^2$은 제곱이다. $x$가 제곱이면 앞 문단에 의해 이 조건이 성립하므로 마지막 문장도 얻는다.

(ii) $v \equiv 1 \pmod{p}$이면 $\operatorname{red}_1(v) = [1]_p \ne [0]_p$이므로 $v \in \widehat{\mathbb{Z}}_p^{\times}$이다. $v = p^0 v$이고 $\operatorname{red}_1(v) = [1]_p^2$이므로 (i)의 마지막 문장에 의해 $v = z^2$인 $z \in \widehat{\mathbb{Z}}_p^{\times}$가 있다.

(iii) $y^2 = x \ne 0$이면 $y \ne 0$이다. $\mathbb{Q}_p$의 표수는 $0$이므로([[p-adic-numbers|p진수체]]의 (5)의 (i)) $2y \ne 0$이고 $y \ne -y$이다. $y_1^2 = x$이면 $(y_1 - y)(y_1 + y) = 0$이고, $\mathbb{Q}_p$는 체이므로 $y_1 = y$이거나 $y_1 = -y$이다. $(-y)^2 = y^2 = x$이다.

**(2)의 증명.** $p \nmid b$이므로 $b \in \widehat{\mathbb{Z}}_p^{\times}$이고([[p-adic-integers|p진 정수환]]의 (2)의 (iv)) $\operatorname{red}_1(b) = [b]_p$이다. $[b]_p = [t]_p^2$인 정수 $t$가 있다는 것은 $t^2 \equiv b \pmod{p}$인 정수 $t$가 있다는 것이고, $p \nmid b$이므로 이것은 $b$가 법 $p$의 이차잉여라는 것, 곧 $\left(\frac{b}{p}\right) = 1$이라는 것이다([[legendre-symbol|르장드르 기호]]의 (1)). (1)의 (i)을 $x = p^k b$에 쓰면 된다. (i)은 $k = 0$인 경우이다. (ii)에서는 $a = pb$로 쓰면 $p \nmid b$이고 $k = 1$은 홀수이다.

**(3)의 증명.** $c \ne 0$이면, $x = cy^2$인 $y \in \mathbb{Q}_p$가 있는 것은 정확히 $cx$가 제곱일 때이다. 실제로 $x = cy^2$이면 $cx = (cy)^2$이고, $cx = w^2$이면 $x = c(w c^{-1})^2$이다. 따라서 네 수 $x$, $\varepsilon x$, $px$, $\varepsilon p x$ 가운데 정확히 하나가 제곱임을 보이면 된다.

$x = p^k u$, $u \in \widehat{\mathbb{Z}}_p^{\times}$라 하고 $\operatorname{red}_1(u) = [b]_p$인 정수 $b$를 잡자. $p \nmid b$이다. $p \nmid \varepsilon$이므로 $\varepsilon u$도 가역원이고 $\operatorname{red}_1(\varepsilon u) = [\varepsilon b]_p$이다. (2)의 증명에서와 같이 $\operatorname{red}_1(u)$가 $\mathbb{Z}_p$의 원소의 제곱인 것은 정확히 $\left(\frac{b}{p}\right) = 1$일 때이고, $\operatorname{red}_1(\varepsilon u)$가 그런 것은 정확히 $\left(\frac{\varepsilon b}{p}\right) = 1$일 때이다. [[legendre-symbol|르장드르 기호]]의 (4)와 (1)에 의해
$$
\begin{aligned}
\left(\frac{\varepsilon b}{p}\right) &= \left(\frac{\varepsilon}{p}\right)\left(\frac{b}{p}\right) \\
&= -\left(\frac{b}{p}\right)
\end{aligned}
$$
이고 $\left(\frac{b}{p}\right)$는 $1$이나 $-1$이므로, $\operatorname{red}_1(u)$와 $\operatorname{red}_1(\varepsilon u)$ 가운데 정확히 하나가 제곱이다. $x$, $\varepsilon x$에서 $p$의 지수는 $k$이고 $px$, $\varepsilon px$에서 $p$의 지수는 $k + 1$이며, $k$와 $k + 1$ 가운데 정확히 하나가 짝수이다. (1)의 (i)에 의해 지수가 홀수인 두 수는 제곱이 아니고, 지수가 짝수인 두 수 가운데에서는 정확히 하나가 제곱이다.

**(4)의 증명.** $0 \le |x' - x|_p < |x|_p$이므로 $x \ne 0$이다. $|x'|_p = |x|_p$이므로([[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (ii)) $x' \ne 0$이다. $t = x'x^{-1}$이라 하면
$$
|t - 1|_p = \frac{|x' - x|_p}{|x|_p} < 1
$$
이므로 $|t - 1|_p \le p^{-1}$이다([[p-adic-numbers|p진수체]]의 (3)의 (iii)). 곧 $t \in \widehat{\mathbb{Z}}_p$이고 $t \equiv 1 \pmod{p}$이며, (1)의 (ii)에 의해 $t = s^2$인 $s \in \widehat{\mathbb{Z}}_p^{\times}$가 있다. $x = y^2$이면 $x' = tx = (sy)^2$이고, $x' = y^2$이면 $x = t^{-1}x' = (s^{-1}y)^2$이다.

$x$가 $0$이 아닌 제곱이면 열린 공 $B(x, |x|_p)$의 점은 모두 $0$이 아닌 제곱이다. $x$가 제곱이 아니면 $0$은 제곱이므로 $x \ne 0$이고, 열린 공 $B(x, |x|_p)$의 점은 모두 제곱이 아니다. 따라서 두 집합은 열린집합이다.
:::

## 예시와 반례

:::example[5진수체의 네 종류]
$p = 5$이면 법 $5$로 제곱인 것은 $0$, $1$, $4$이므로 $\varepsilon = 2$로 둘 수 있고, 네 종류의 대표는 $1$, $2$, $5$, $10$입니다. $-1 \equiv 4$는 제곱이므로 $1$의 종류입니다. $3$은 $2 \cdot 3 = 6 \equiv 1 \pmod{5}$가 제곱이므로 $2$의 종류입니다. $15 = 5 \cdot 3$은 $10 \cdot 15 = 5^2 \cdot 6$이 제곱이므로 $10$의 종류입니다.
:::

:::example[음의 정수인 제곱]
$1 - p$는 음의 정수이고 법 $p$로 $1$과 합동이므로 (1)의 (ii)에 의해 $\mathbb{Q}_p$의 제곱입니다. $p = 3$이면 $-2$, $p = 5$이면 $-4$, $p = 7$이면 $-6$입니다. 실수에서는 음수가 제곱이 될 수 없으므로 $\mathbb{Q}_p$의 제곱은 실수의 부호와 관계가 없습니다.
:::

:::counterexample[곱해도 제곱이 되지 않는 5진수 2 와 5]
$\mathbb{Q}_5$에서 $2$와 $5$는 제곱이 아니고, 곱 $10$도 지수가 $1$이므로 제곱이 아닙니다. 법 $p$의 이차비잉여는 둘을 곱하면 이차잉여가 되고 실수에서 음수는 둘을 곱하면 양수가 되지만, $\mathbb{Q}_5$의 제곱이 아닌 수에는 그런 규칙이 통하지 않습니다. 종류가 둘이 아니라 넷이기 때문입니다.
:::

:::counterexample[0 의 가까이에 있는 제곱이 아닌 수]
(4)에서 $0$을 뺀 까닭을 봅니다. $0$은 제곱이지만, $p$, $p^3$, $p^5$, … 는 지수가 홀수이므로 제곱이 아니고 $0$으로 수렴합니다. 그래서 $0$을 중심으로 하는 어떤 열린 공도 제곱만으로 이루어지지 않고, $0$을 포함한 제곱 전체의 집합은 열린집합이 아닙니다.
:::

## 확인 질문

:::check[63 과 98 은 7진수체의 제곱인가?]
법 $7$로 $0$이 아닌 제곱은 $1$, $2$, $4$입니다. $98 = 7^2 \cdot 2$는 지수가 짝수이고 $2$가 제곱이므로 $\mathbb{Q}_7$의 제곱입니다. $63 = 7 \cdot 9$는 지수가 $1$이므로 $9 = 3^2$이 제곱이어도 제곱이 아닙니다.
:::

:::check[유리수 3/7 은 5진수체의 제곱인가?]
제곱입니다. $\dfrac{3}{7} = \dfrac{21}{7^2}$이므로 $\dfrac{3}{7}$이 제곱인 것과 $21$이 제곱인 것은 같은 말이고, $21 \equiv 1 \pmod{5}$이므로 (1)의 (ii)에 의해 $21$은 제곱입니다. $3$과 $7$은 둘 다 $\mathbb{Q}_5$의 제곱이 아닙니다.
:::
