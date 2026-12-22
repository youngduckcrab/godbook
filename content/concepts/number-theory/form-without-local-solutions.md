---
title: x² + y² = 3z² 이 풀리는 곳과 풀리지 않는 곳
title_en: Where x² + y² = 3z² Is Solvable and Where It Is Not
aliases: [국소에서 풀리지 않는 예, 국소 방해의 예, "x² + y² = 3z²", "example of local obstruction"]
kind: proposition
field: number-theory
msc: ["11D09", "11D88"]
level: undergrad
summary: "방정식 x² + y² = 3z² 은 실수체와 5 이상인 모든 소수 p 의 p진수체에서 (0, 0, 0) 이 아닌 해를 갖지만 2진수체와 3진수체에서는 갖지 않는다. 그래서 (0, 0, 0) 이 아닌 유리수해가 없다. 2진수체에서는 법 4, 3진수체에서는 법 9 의 합동식으로 해가 없음을 보인다."
requires: [prime-number, congruence-modulo-n, even-and-odd, euclids-lemma, square-root-exists, p-adic-numbers, local-solvability, ternary-form-with-unit-coefficients, hensel-lemma-examples]
proof: full
sources:
  - ref: liu-mcosker-legendre
    loc: "4절 Examples, Example 4.2, p.7"
    checked: original
    note: "출처의 예는 이차 곡선 하나를 세 변수 대각형 3x² − 5y² + z² = 0 으로 고친 뒤, 르장드르 정리의 합동식 하나가 법 5 에서 풀리지 않는다는 것으로 유리수점이 없음을 보인다. 이 항목도 이차 방정식에 유리수해가 없음을 합동식으로 보이지만, 방정식이 다르고 르장드르 정리를 쓰지 않으며 어느 p진수체에서 풀리는지를 모두 가린다."
  - ref: aitken-lemmermeyer-hasse
    loc: "2. Background, Theorem 1 앞의 문단, p.2"
    checked: original
    note: "출처는 동차인 방정식에 해가 없음을 보이는 가장 쉬운 방법으로 실수해가 없음을 보이는 것을, 그다음으로 쉬운 방법으로 어떤 N 을 법으로 하는 원시해가 없음을 보이는 것을 든다. 이 항목은 둘째 방법을 N = 4 와 N = 9 에 쓴 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
방정식
$$
x^2 + y^2 = 3z^2
$$
을 생각한다. "풀린다"는 [[local-solvability|국소에서 풀린다는 것]]의 뜻이다. 곧 $(0, 0, 0)$이 아닌 해가 있다는 말이다. $p$진수체 $\mathbb{Q}_p$는 [[p-adic-numbers|p진수체]]의 것이다.

1. (풀리는 곳) 이 방정식은 $\mathbb{R}$에서 풀리고, $p \ge 5$인 모든 [[prime-number|소수]] $p$에 대하여 $\mathbb{Q}_p$에서 풀린다.
2. (풀리지 않는 곳) 이 방정식은 $\mathbb{Q}_2$와 $\mathbb{Q}_3$에서 풀리지 않는다. 더 자세히 말하면 다음과 같다.
   - (i) 정수 $x$, $y$, $z$가 $x^2 + y^2 \equiv 3z^2 \pmod 4$를 만족하면 $x$, $y$, $z$는 모두 $2$의 배수이다.
   - (ii) 정수 $x$, $y$, $z$가 $x^2 + y^2 \equiv 3z^2 \pmod 9$를 만족하면 $x$, $y$, $z$는 모두 $3$의 배수이다.
3. (유리수해) $x$, $y$, $z$가 유리수이고 $x^2 + y^2 = 3z^2$이면 $x = y = z = 0$이다.
:::

:::english
Consider the equation
$$
x^2 + y^2 = 3z^2.
$$
"Solvable" is meant in the sense of the entry on local solvability, that is, there is a solution other than $(0, 0, 0)$. The field $\mathbb{Q}_p$ of $p$-adic numbers is that of the entry on $p$-adic numbers.

1. (Where it is solvable) This equation is solvable in $\mathbb{R}$, and it is solvable in $\mathbb{Q}_p$ for every prime $p$ with $p \ge 5$.
2. (Where it is not solvable) This equation is not solvable in $\mathbb{Q}_2$ or in $\mathbb{Q}_3$. In more detail, the following hold.
   - (i) If integers $x$, $y$, $z$ satisfy $x^2 + y^2 \equiv 3z^2 \pmod 4$, then $x$, $y$, $z$ are all multiples of $2$.
   - (ii) If integers $x$, $y$, $z$ satisfy $x^2 + y^2 \equiv 3z^2 \pmod 9$, then $x$, $y$, $z$ are all multiples of $3$.
3. (Rational solutions) If $x$, $y$, $z$ are rational numbers with $x^2 + y^2 = 3z^2$, then $x = y = z = 0$.
:::

## 직관

원점이 중심이고 반지름이 $\sqrt{3}$인 원 $x^2 + y^2 = 3$에는 실수 점이 끝없이 많습니다. 그 가운데 두 좌표가 모두 유리수인 점이 있을까요? 분모를 $z$로 맞추면 $x^2 + y^2 = 3z^2$의 유리수해를 묻는 것과 같습니다. (3)의 답은 "하나도 없다"입니다.

그림만 보아서는 까닭을 알 수 없습니다. 실수에서는 막히는 데가 없기 때문입니다. 방해는 소수 $2$와 $3$에 있습니다. 법 $4$에서 제곱은 $0$ 아니면 $1$이므로 $x^2 + y^2$은 $0$, $1$, $2$ 가운데 하나이고 $3z^2$은 $0$이나 $3$입니다. 둘이 같으려면 모두 $0$이어야 합니다. 그래서 $x$, $y$, $z$가 모두 짝수일 수밖에 없는데, 공통인 인수 $2$는 미리 빼 둘 수 있으므로 해가 없다는 결론이 나옵니다. 법 $9$에서도 같은 일이 일어납니다.

나머지 소수에서는 아무 문제가 없습니다. 세 계수 $1$, $1$, $-3$을 나누는 소수는 $3$뿐이므로, $3$과 $2$를 뺀 모든 소수에서 [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (2)를 쓸 수 있습니다.

유리수해가 없다는 것을 보이는 데는 두 방해 가운데 하나만 있으면 됩니다. 그래도 둘을 모두 적은 것은 어느 곳에서 풀리고 어느 곳에서 풀리지 않는지를 이 방정식에 대해서는 빠짐없이 말할 수 있기 때문입니다.

## 증명

:::idea
풀리는 쪽은 실수에서는 해를 적고, $p \ge 5$에서는 계수가 모두 가역원임을 쓴다. 풀리지 않는 쪽은 법 $4$와 법 $9$에서 세 수가 모두 소수의 배수가 됨을 보이고 원시해와 비교한다.
:::

:::hint
정수의 제곱은 법 $4$에서도 법 $3$에서도 $0$이나 $1$과 합동입니다.
:::

:::proof
**(1)의 증명.** $(\sqrt{3}, 0, 1)$은 실수해이다([[square-root-exists|제곱근의 존재]]의 (1)). $p \ge 5$인 소수 $p$는 $1$도 $3$도 나누지 않고 홀수이다. 따라서 $a = b = 1$, $c = -3$에 [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (2)를 쓸 수 있고, 방정식은 $\mathbb{Q}_p$에서 풀린다.

**(2)의 증명.** (i) 짝수의 제곱은 $4$의 배수이고 홀수의 제곱은 $(2k + 1)^2 = 4(k^2 + k) + 1$이므로, 정수의 제곱은 짝수이면 법 $4$로 $0$, 홀수이면 $1$과 합동이다. $3z^2 \equiv -z^2 \pmod 4$이므로 가정은 $x^2 + y^2 + z^2 \equiv 0 \pmod 4$와 같다. $x$, $y$, $z$ 가운데 홀수의 개수를 $h$라 하면 $h \equiv 0 \pmod 4$이고 $0 \le h \le 3$이므로 $h = 0$이다.

(ii) $3$의 배수의 제곱은 $3$의 배수이고, $(3k \pm 1)^2 = 3(3k^2 \pm 2k) + 1$이다. 따라서 정수의 제곱은 $3$의 배수이면 법 $3$으로 $0$, 아니면 $1$과 합동이다. 가정에서 $x^2 + y^2 \equiv 0 \pmod 3$이다. $x$, $y$ 가운데 $3$의 배수가 아닌 것의 개수는 $0$ 이상 $2$ 이하이고 $3$의 배수이므로 $0$이다. 곧 $3 \mid x$이고 $3 \mid y$이다. 그러면 $9 \mid x^2 + y^2$이므로 $9 \mid 3z^2$, 곧 $3 \mid z^2$이고, [[euclids-lemma|유클리드 보조정리]]에 의해 $3 \mid z$이다.

방정식이 $\mathbb{Q}_2$에서 풀린다면 [[local-solvability|국소에서 풀린다는 것]]의 (3)의 (ii)를 $p = 2$, $n = 2$에 써서, $x^2 + y^2 \equiv 3z^2 \pmod 4$이고 적어도 하나가 $2$의 배수가 아닌 정수 $x$, $y$, $z$를 얻는다. 이것은 (i)에 어긋난다. $\mathbb{Q}_3$에서 풀린다면 $p = 3$, $n = 2$에 써서 (ii)에 어긋나는 정수를 얻는다.

**(3)의 증명.** $(0, 0, 0)$이 아닌 유리수해가 있으면 [[local-solvability|국소에서 풀린다는 것]]의 (1)에 의해 방정식은 $\mathbb{Q}_2$에서도 풀린다. 이것은 (2)에 어긋난다.
:::

(3)은 $p$진수를 쓰지 않고도 증명할 수 있습니다. 공약수를 없앤 정수해를 잡고 (i)을 쓰면 됩니다. $p$진수로 말하면 방해가 어느 소수에 있는지가 드러납니다.

## 예시와 반례

:::example[5진수체의 해 하나]
$x^2 + y^2 = 3$에 $y = 2$를 넣으면 $x^2 = -1$입니다. $\widehat{\mathbb{Z}}_5$에는 제곱이 $-1$인 $u$가 있으므로([[hensel-lemma-examples|헨젤 보조정리의 예]]의 (1)) $(u, 2, 1)$이 $\mathbb{Q}_5$에서의 해입니다. $u^2 + 4 = 3$입니다.
:::

:::example[7진수체의 해 하나]
$y = 1$을 넣으면 $x^2 = 2$이고, $\widehat{\mathbb{Z}}_7$에는 제곱이 $2$인 $v$가 있습니다([[hensel-lemma-examples|헨젤 보조정리의 예]]의 (2)). $(v, 1, 1)$이 $\mathbb{Q}_7$에서의 해입니다.
:::

:::counterexample[법 2 와 법 3 만 보고 멈추기]
$(1, 1, 0)$은 $1 + 1 \equiv 0 \pmod 2$를 만족하고, $(0, 0, 1)$은 $0 \equiv 3 \pmod 3$을 만족합니다. 모두 공통인 소인수가 없는 해입니다. 그래서 소수 $p$ 자신을 법으로 한 합동식에서는 방해가 보이지 않습니다. 법을 $4$와 $9$로 올려야 (2)의 (i)과 (ii)가 나옵니다.
:::

:::counterexample[계수를 하나 바꾼 x² + y² = 2z²]
$(1, 1, 1)$이 해이므로 이 방정식은 모든 곳에서 국소에서 풀립니다. $3$을 $2$로 바꾸었을 뿐인데 방해가 사라집니다. 법 $4$에서 $2z^2$은 $0$이나 $2$이고, $x$, $y$, $z$가 모두 홀수일 때 $1 + 1 \equiv 2$가 되기 때문에 (2)의 (i)의 논법이 통하지 않습니다.
:::

## 확인 질문

:::check[원 $x^2 + y^2 = 3$ 위에 두 좌표가 모두 유리수인 점이 없다는 것을 (3)에서 끌어내세요.]
그런 점 $(x, y)$가 있으면 $(x, y, 1)$이 $x^2 + y^2 = 3z^2$의 유리수해입니다. 셋째 좌표가 $1$이므로 $(0, 0, 0)$이 아니고, (3)에 어긋납니다.
:::

:::check[$x^2 + y^2 = 7z^2$에도 같은 방법을 쓸 수 있습니까?]
쓸 수 있습니다. $7 \equiv 3 \pmod 4$이므로 법 $4$에서는 $x^2 + y^2 \equiv 3z^2$과 같은 합동식이고, (2)의 (i)에 의해 $\mathbb{Q}_2$에서 풀리지 않습니다. 따라서 $(0, 0, 0)$이 아닌 유리수해가 없습니다.
:::
