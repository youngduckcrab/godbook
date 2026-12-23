---
title: 린드–라이하르트 방정식
title_en: The Lind–Reichardt Equation
aliases: ["x⁴ − 17y⁴ = 2z²", 국소–대역 원리의 반례, 린드와 라이하르트의 반례, "Lind–Reichardt equation", "counterexample to the Hasse principle"]
kind: theorem
field: number-theory
msc: ["11D25", "11D88"]
level: undergrad
summary: "방정식 x⁴ − 17y⁴ = 2z² 은 실수체와 모든 p진수체에서 (0, 0, 0) 이 아닌 해를 갖지만 유리수체에서는 갖지 않는다. p진수체의 해는 법 p 의 해를 네제곱에 가까운 수의 판정으로 올려서 얻고, 유리수해가 없다는 것은 이차 상호법칙으로 2 가 법 17 의 네제곱이 되어야 함을 보여 증명한다."
requires: [prime-number, divisibility, greatest-common-divisor, congruence-modulo-n, congruence-arithmetic, even-square-implies-even, euclids-lemma, fermats-little-theorem, prime-factorization-exists, rational-numbers-field, square-root-exists, exponent-of-a-prime-in-a-rational-number, integers-modulo-n, quadratic-residue, legendre-symbol, legendre-symbol-of-two, quadratic-reciprocity, p-adic-numbers, p-adic-integers, hensel-lemma-examples, local-solvability, quartic-congruence-lemma]
proof: full
sources:
  - ref: aitken-lemmermeyer-hasse
    loc: "2. Background, 식 (4), (5)와 그 둘레의 문단, p.4; 6. Counterexamples to the Hasse principle, Proposition 3, p.11, Lemma 6, p.11–12, Theorem 4 와 Example 3, p.12; 7. Further Issues, Lemma 11, p.14"
    checked: original
    note: "출처는 연립방정식 U² − 17W² = 2Z², UW = V² 을 다루고(Example 3), 이것이 식 (5) X⁴ − 17Y⁴ = 2Z² 으로 옮겨진다고 적는다(옮기는 식은 Lemma 11). 출처의 진술은 0 이 아닌 정수해가 없고 모든 소수의 거듭제곱을 법으로 하는 원시해와 실수해가 있다는 것이며, 17 과 2 대신 조건을 만족하는 소수 q 와 정수 d 에 대한 정리(Theorem 4)의 한 경우이다. 이 항목은 네제곱 방정식 하나를 바로 다루고 p진수체의 해로 말한다. 유리수해가 없다는 증명은 Lemma 6 의 생각이다: z 의 소인수가 모두 17 의 이차잉여이므로 2 가 법 17 의 네제곱이어야 한다. 출처는 u² 과 w² 이 네제곱수라는 것을 서로소인 두 수의 곱에서 얻지만, 이 항목에서는 처음부터 x⁴ 과 y⁴ 이다."
  - ref: aitken-lemmermeyer-hasse
    loc: "5. Solutions modulo prime powers, Proposition 1 과 Theorem 2, p.9–10, Proposition 2 와 Theorem 3, p.10; Appendix A, Proposition 4, p.15"
    checked: original
    note: "출처는 법 p 의 해를 모든 pᵏ 로 올릴 때 p 가 홀수이면 Proposition 1, p = 2 이면 법 16 으로 1 인 수가 모든 2ᵏ 을 법으로 네제곱이라는 Proposition 2 를 쓴다. 이 항목은 네제곱에 가까운 수가 네제곱이라는 판정을 두 경우에 함께 쓴다. 법 pᵏ 의 해와 p진수해의 관계는 Proposition 4 이다."
  - ref: stein-algebraic-number-theory
    loc: "14.2.4절 The Local-to-Global Principle of Hasse and Minkowski, Theorem 14.2.14 와 그 뒤, p.153"
    checked: original
    note: "역사와 맥락 절에 적은 하세–민코프스키 정리의 진술과 셀머의 방정식 3x³ + 4y³ + 5z³ = 0 은 이 쪽의 것이다. 출처는 둘 다 다른 책의 증명을 가리킨다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
방정식
$$
x^4 - 17y^4 = 2z^2
$$
을 생각한다. "풀린다"와 "모든 곳에서 국소에서 풀린다"는 [[local-solvability|국소에서 풀린다는 것]]의 뜻이다. 곧 $(0, 0, 0)$이 아닌 해가 있는지를 묻는다. $\mathbb{Q}_p$는 [[p-adic-numbers|p진수체]]이다.

1. (국소) 이 방정식은 모든 곳에서 국소에서 풀린다. 곧 $\mathbb{R}$에서 풀리고, 모든 [[prime-number|소수]] $p$에 대하여 $\mathbb{Q}_p$에서 풀린다.
2. (대역) 이 방정식은 $\mathbb{Q}$에서 풀리지 않는다. 곧 $x$, $y$, $z$가 유리수이고 $x^4 - 17y^4 = 2z^2$이면 $x = y = z = 0$이다.
:::

:::english
Consider the equation
$$
x^4 - 17y^4 = 2z^2.
$$
"Solvable" and "everywhere locally solvable" are meant in the sense of the entry on local solvability, that is, we ask for solutions other than $(0, 0, 0)$. The field $\mathbb{Q}_p$ is the field of $p$-adic numbers.

1. (Local) This equation is everywhere locally solvable. That is, it is solvable in $\mathbb{R}$, and it is solvable in $\mathbb{Q}_p$ for every prime $p$.
2. (Global) This equation is not solvable in $\mathbb{Q}$. That is, if $x$, $y$, $z$ are rational numbers with $x^4 - 17y^4 = 2z^2$, then $x = y = z = 0$.
:::

## 직관

어떤 방정식에 유리수해가 없음을 보이는 쉬운 방법은 실수체나 어느 $p$진수체에서 해가 없음을 보이는 것입니다. 이 방정식에는 그 방법이 통하지 않습니다. 실수에서도, 어느 소수에서도 막히지 않습니다. 그런데도 유리수해는 없습니다.

(1)은 네 경우로 나누어 봅니다. $\mathbb{R}$와 $\mathbb{Q}_{17}$에서는 $y = 0$으로 두고 $2$의 제곱근을 찾으면 됩니다. $\mathbb{Q}_2$에서는 $z = 0$으로 두고 $17$의 네제곱근을 찾습니다. $17$이 $3^4$에 $2$진수로 충분히 가까워서 가능한 일입니다. 나머지 소수는 끝없이 많지만 한꺼번에 처리합니다. [[quartic-congruence-lemma|네제곱이 든 합동식의 보조정리]]가 법 $p$의 해를 주고, 그 해를 고쳐 $p$진수체의 해를 얻습니다.

(2)의 까닭은 소수들 사이의 관계에 있습니다. 서로소인 정수 $x$, $y$로 된 해가 있다고 합시다. $z$를 나누는 홀수인 소수 $p$마다 $17$은 법 $p$의 이차잉여입니다. 이차 상호법칙은 이것을 뒤집어 $p$가 법 $17$의 이차잉여라고 말해 줍니다. $2$도 법 $17$의 이차잉여이므로, $z$의 소인수가 모두 그러하고 $z$ 자신이 법 $17$에서 제곱과 합동입니다. 그러면 $z^2$은 네제곱과 합동이고, $x^4 \equiv 2z^2 \pmod{17}$에서 $2$도 네제곱과 합동이어야 합니다. 그런데 $2$는 법 $17$에서 제곱과는 합동이어도 네제곱과는 합동이 아닙니다.

소수 $p$에서 얻은 정보가 상호법칙을 거쳐 소수 $17$의 정보로 옮겨 갔습니다. (1)처럼 $p$진수체를 하나씩 따로 볼 때는 쓰지 않는 관계입니다.

## 증명

:::idea
(1)은 $\mathbb{R}$, $\mathbb{Q}_2$, $\mathbb{Q}_{17}$, 나머지 $\mathbb{Q}_p$로 나누어, 두 좌표를 정하고 남은 좌표의 제곱이나 네제곱이 될 수가 정말 제곱이나 네제곱임을 쓴다. (2)는 서로소인 정수해로 옮긴 뒤 이차 상호법칙으로 $z$가 법 $17$에서 제곱과 합동임을 보이고, 네제곱해서 페르마의 소정리와 비교한다.
:::

:::hint
$3^4 = 81$이고 $17 - 81 = -64$입니다. $-64$의 $2$진 절댓값은 얼마입니까?
:::

:::hint
$x^4 - 17y^4 = 2z^2$이고 $p$가 $z$를 나누는 홀수인 소수이면, $17y^4$은 법 $p$에서 무엇의 제곱과 합동입니까?
:::

:::hint
$x^4 \equiv 2t^4 \pmod{17}$의 양변을 네제곱하면 $x^{16}$과 $t^{16}$이 나옵니다.
:::

:::proof
**(1)의 증명.** *$\mathbb{R}$.* $x = z = \sqrt{2}$([[square-root-exists|제곱근의 존재]]의 (1)), $y = 0$이면 $x^4 = 4 = 2z^2$이다.

*$\mathbb{Q}_2$.* $17 - 3^4 = -64 = -2^6$이므로 $|17 - 3^4|_2 = \dfrac{1}{64}$이고, 이것은 $|4|_2^2 = \dfrac{1}{16}$보다 작다. $|3|_2 = 1$이므로 [[hensel-lemma-examples|헨젤 보조정리의 예]]의 (4)를 $n = 4$, $u = 17$, $w = 3$에 써서 $x^4 = 17$인 $x \in \widehat{\mathbb{Z}}_2$를 얻는다. $(x, 1, 0)$이 해이다.

*$\mathbb{Q}_{17}$.* $6^2 = 36 \equiv 2 \pmod{17}$이고 $17 \nmid 2$, $17 \nmid 6$이므로, 같은 (4)의 (ii)에 의해 $x^2 = 2$인 $x \in \widehat{\mathbb{Z}}_{17}$이 있다. $x^4 = 4 = 2x^2$이므로 $(x, 0, x)$가 해이고 $x \ne 0$이다.

*$p$가 $2$도 $17$도 아닐 때.* $p$는 홀수이고 $1$, $-17$, $2$를 나누지 않는다. [[quartic-congruence-lemma|네제곱이 든 합동식의 보조정리]]의 (2)를 [[integers-modulo-n|법 p의 정수]]의 원소 $a = [1]$, $c = [-17]$, $d = [2]$에 쓰면 다음 두 경우 가운데 적어도 하나가 성립하는 정수 $s$, $z$가 있다.

첫째, $1 - 17s^4 \equiv 2z^2 \pmod p$인 경우. $u = 17s^4 + 2z^2$이라 하면 $u$는 정수이고 $u \equiv 1^4 \pmod p$이다. $p \nmid 4$이므로 [[hensel-lemma-examples|헨젤 보조정리의 예]]의 (4)의 (ii)에 의해 $x^4 = u$인 $x \in \widehat{\mathbb{Z}}_p$가 있다. $x^4 - 17s^4 = 2z^2$이므로 $(x, s, z)$가 해이다. $u \ne 0$이므로 $x \ne 0$이다.

둘째, $s^4 - 17 \equiv 2z^2 \pmod p$인 경우. $p \nmid 17$이므로 $17$은 $\widehat{\mathbb{Z}}_p$의 가역원이고([[p-adic-integers|p진 정수환]]의 (2)의 (iv)), $u = (s^4 - 2z^2)/17$은 $\widehat{\mathbb{Z}}_p$의 원소이다. $17(u - 1) = s^4 - 2z^2 - 17$이 $p\widehat{\mathbb{Z}}_p$의 원소이므로 $17$의 역원을 곱하면 $u \equiv 1^4 \pmod p$이다. 첫째 경우와 같이 $y^4 = u$인 $y \in \widehat{\mathbb{Z}}_p$가 있다. $s^4 - 17y^4 = 2z^2$이므로 $(s, y, z)$가 해이고, $u \ne 0$이므로 $y \ne 0$이다.

**(2)의 증명.** $17$은 소수이다. $5^2 > 17$이고 $2$, $3$, $4$가 모두 $17$을 나누지 않기 때문이다([[quadratic-residue|이차잉여]]의 (8)). $(0, 0, 0)$이 아닌 유리수해 $(x, y, z)$가 있다고 하자.

*서로소인 정수로.* $x = y = 0$이면 $2z^2 = 0$이어서 $z = 0$이므로, $x$, $y$는 둘 다 $0$은 아니다. $0$이 아닌 유리수 $\lambda$에 대하여 $(\lambda x, \lambda y, \lambda^2 z)$도 $(0, 0, 0)$이 아닌 해이다. [[rational-numbers-field|유리수체]]의 (3)에 의해 $\lambda x$, $\lambda y$가 정수인 자연수 $\lambda$가 있으므로 $x$, $y$가 정수라 해도 된다. 다시 $\lambda = 1/\gcd(x, y)$로 옮겨 $x$, $y$가 서로소인([[greatest-common-divisor|최대공약수]]가 $1$인) 정수라 해도 된다. 두 수를 모두 나누는 자연수 $e$가 옮긴 뒤에도 있으면 $e\gcd(x, y)$가 처음 두 수의 공약수이므로 $e = 1$이기 때문이다.

*$z$는 $0$이 아닌 정수이다.* $(2z)^2 = 2(x^4 - 17y^4)$은 정수이므로 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (5)의 (ii)에 의해 $2z$는 정수이다. 그 제곱이 짝수이므로 $2z$는 짝수이고([[even-square-implies-even|제곱이 짝수이면 짝수이다]]) $z$는 정수이다. $z = 0$이면 $x^4 = 17y^4$이다. $x$, $y$ 가운데 하나가 $0$이면 다른 하나도 $0$이 되므로 둘 다 $0$이 아니다. 이때 왼쪽에서 $17$의 지수는 $4$의 배수이고, 오른쪽에서 $17$의 지수는 $4$의 배수에 $1$을 더한 수이다(같은 항목의 (3)). 두 수는 같을 수 없으므로 $z \ne 0$이다. $z$를 $-z$로 바꾸어도 해이므로 $z$가 자연수라 하자.

*$17 \nmid z$이다.* $17 \mid z$라 하자. $x^4 = 17y^4 + 2z^2$이므로 $17 \mid x^4$이고 [[euclids-lemma|유클리드 보조정리]]에 의해 $17 \mid x$이다. 그러면 $17^2$이 $x^4 - 2z^2 = 17y^4$을 나누므로 $17 \mid y^4$이고 $17 \mid y$이다. $x$, $y$가 서로소라는 데 어긋난다.

*$z$를 나누는 모든 소수 $p$에 대하여 $\left(\frac{p}{17}\right) = 1$이다.* 왼쪽은 [[legendre-symbol|르장드르 기호]]이다. $17 \nmid z$이므로 $p \ne 17$이다. $p = 2$이면 $17 \equiv 1 \pmod 8$이므로 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 성립한다. $p$가 홀수라 하자. $x^4 \equiv 17y^4 \pmod p$이다. $p \mid y$이면 $p \mid x^4$이고 $p \mid x$가 되어 $x$, $y$가 서로소라는 데 어긋나므로 $p \nmid y$이다. $p \ne 17$이므로 $p \nmid 17y^4$이고, $17y^4 \equiv (x^2)^2 \pmod p$이므로 $17y^4$은 법 $p$의 이차잉여이다. $p \nmid y^2$이므로 르장드르 기호의 (5)에 의해
$$
\left(\frac{17}{p}\right) = \left(\frac{(y^2)^2 \cdot 17}{p}\right) = 1
$$
이다. $17 \equiv 1 \pmod 4$이므로 [[quadratic-reciprocity|이차 상호법칙]]의 (3)에 의해 $\left(\frac{p}{17}\right) = \left(\frac{17}{p}\right) = 1$이다.

*$z$는 법 $17$에서 제곱과 합동이다.* $z = 1$이면 $\left(\frac{z}{17}\right) = 1$이다(르장드르 기호의 (5)). $z \ge 2$이면 $z$는 소수들의 곱이고([[prime-factorization-exists|소인수분해의 존재]]) 그 소수들은 $z$를 나누므로, 르장드르 기호의 (4)를 되풀이해 써서 역시 $\left(\frac{z}{17}\right) = 1$이다. 따라서 $t^2 \equiv z \pmod{17}$인 정수 $t$가 있고, $17 \nmid z$이므로 $17 \nmid t$이다.

*모순.* 방정식을 법 $17$로 보면
$$
x^4 \equiv 2z^2 \equiv 2t^4 \pmod{17}
$$
이다. 양변을 네제곱하면([[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]]) $x^{16} \equiv 16\,t^{16} \pmod{17}$이다. [[fermats-little-theorem|페르마의 소정리]]의 1에 의해 $t^{16} \equiv 1$이므로 $x^{16} \equiv 16 \equiv -1 \pmod{17}$이다. 그러나 $17 \mid x$이면 $x^{16} \equiv 0$이고 $17 \nmid x$이면 $x^{16} \equiv 1$이다. $0$, $1$, $-1$은 법 $17$로 서로 합동이 아니므로 모순이다.
:::

## 예시와 반례

:::example[3진수체의 해]
$p = 3$에서 $s = 1$, $z = 1$이면 $1 - 17 = -16 \equiv 2 \pmod 3$이므로 증명의 첫째 경우입니다. $u = 17 + 2 = 19 \equiv 1 \pmod 3$이므로 $x^4 = 19$인 $x \in \widehat{\mathbb{Z}}_3$이 있고, $(x, 1, 1)$이 해입니다. $19 - 17 = 2$입니다. $19$는 유리수의 네제곱이 아니므로 이 해는 유리수해가 아닙니다.
:::

:::example[5진수체의 해]
$p = 5$에서는 $1 - 17s^4 \equiv 2z^2$이 풀리지 않습니다. $17 \equiv 2$이고 $s^4$은 법 $5$로 $0$이나 $1$이므로 왼쪽은 $1$이나 $4$인데, $2z^2$은 $0$, $2$, $3$ 가운데 하나입니다. 대신 $s = 0$, $z = 2$가 $s^4 - 17 \equiv 2z^2$을 만족합니다. $-17 \equiv 3 \equiv 8$입니다. $u = -\dfrac{8}{17} \equiv 1 \pmod 5$이므로 $y^4 = u$인 $y \in \widehat{\mathbb{Z}}_5$가 있고, $(0, y, 2)$가 해입니다. $-17y^4 = 8$입니다.
:::

:::counterexample[제곱만 든 x² − 17y² = 2z²]
$5^2 - 17 = 8 = 2 \cdot 2^2$이므로 $(5, 1, 2)$가 유리수해입니다. (2)는 네제곱이 들었기 때문에 생기는 일입니다. 증명의 마지막 단계도 여기서는 통하지 않습니다. $2 \equiv 6^2 \pmod{17}$이므로 $x^2 \equiv 2t^4 \pmod{17}$에는 모순이 없습니다.
:::

:::counterexample[오른쪽의 계수를 바꾼 x⁴ − 17y⁴ = −z²]
$2^4 - 17 = -1$이므로 $(2, 1, 1)$이 해입니다. 증명을 따라가면 $z$가 법 $17$에서 제곱과 합동이라는 데까지는 같고, 마지막에 $x^4 \equiv -t^4 \pmod{17}$이 나옵니다. $-1 \equiv 16 = 2^4 \pmod{17}$이므로 모순이 생기지 않습니다. $2$가 법 $17$에서 네제곱과 합동이 아니라는 사실이 (2)의 증명에서 하는 일을 볼 수 있습니다.
:::

## 역사와 맥락

Aitken 과 Lemmermeyer 에 따르면 이 방정식은 디오판토스 방정식에 관한 하세 원리의 처음 알려진 반례이고, 린드와 라이하르트가 셀머보다 몇 해 먼저 내놓았습니다. 그 글의 참고문헌에는 린드의 1940년 학위논문과 라이하르트의 1942년 논문이 올라 있습니다. 하세 원리는 국소–대역 원리라고도 하며, 어떤 종류의 방정식에서 모든 곳에서 국소에서 풀리면 유리수체에서도 풀린다는 것을 말합니다.

Stein 의 책은 하세–민코프스키 정리를 이렇게 적습니다. $0$이 아닌 유리수 $a_1, \dots, a_n$에 대한 방정식 $a_1x_1^2 + \cdots + a_nx_n^2 = 0$이 $\mathbb{Q}$에서 모두 $0$은 아닌 해를 갖는 것은 정확히 $\mathbb{R}$와 모든 $\mathbb{Q}_p$에서 해를 가질 때입니다. 세제곱이 든 방정식에서는 같은 말이 거짓이라는 예로 셀머의 $3x^3 + 4y^3 + 5z^3 = 0$을 듭니다. 여기서는 이 두 사실을 증명 없이 소개만 합니다. 앞의 것인 하세–민코프스키 정리는 강의 "이차형식과 하세–민코프스키 정리"가 증명합니다.

## 확인 질문

:::check[증명에서 $z$를 나누는 소수 가운데 $p = 2$를 따로 본 까닭은 무엇입니까?]
이차 상호법칙은 서로 다른 홀수인 소수 둘에 관한 것이라 $p = 2$에는 쓸 수 없습니다. 증명의 그 단계에서는 $z$가 홀수인지 짝수인지 모르므로 $\left(\frac{2}{17}\right) = 1$을 따로 확인합니다. $6^2 \equiv 2 \pmod{17}$으로 바로 볼 수도 있습니다.
:::

:::check[$x^4 - 17y^4 = 8z^2$은 $\mathbb{Q}$에서 풀립니까?]
풀리지 않습니다. $8z^2 = 2(2z)^2$이므로 $(x, y, z)$가 $(0, 0, 0)$이 아닌 해이면 $(x, y, 2z)$가 $x^4 - 17y^4 = 2z^2$의 $(0, 0, 0)$이 아닌 해가 되어 (2)에 어긋납니다.
:::
