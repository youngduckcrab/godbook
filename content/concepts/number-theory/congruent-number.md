---
title: 합동수
title_en: Congruent Number
aliases: [congruent number, 합동수 문제, congruent number problem]
kind: definition
field: number-theory
msc: ["11D09", "11G05"]
level: undergrad
summary: 세 변의 길이가 모두 유리수인 직각삼각형의 넓이가 되는 자연수를 합동수라 한다. 자연수 n 이 합동수인 것은 넓이가 n 의 제곱수배인 정수 변의 직각삼각형이 있을 때이고, 공차가 n 인 등차수열을 이루는 유리수의 제곱 세 개가 있을 때이기도 하다. n 과 n 에 자연수의 제곱을 곱한 수는 함께 합동수이거나 함께 합동수가 아니다.
requires: [rational-and-irrational-numbers, rational-numbers-field, real-number-arithmetic, order-properties-of-reals, absolute-value, irrationality-of-square-root-of-nonsquare, squarefree-number]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.5.3절 The Congruent Number Problem, Definition 6.5.6 과 그 뒤의 예와 목록, p.142, Proposition 6.5.7, p.143, Example 6.5.11, p.144, SAGE Example 6.5.13, pp.144–145"
    checked: original
    note: "출처는 0 이 아닌 유리수 n 에 대하여 ±n 이 유리수 변의 직각삼각형의 넓이이면 합동수라 한다. 이 항목은 자연수 n 에 대해서만 정의한다. 출처의 정의에 붙은 연립방정식은 변의 부호를 묻지 않으며, 이것이 (1)의 조건과 같은 꼴이다. Proposition 6.5.7 은 (4)의 한 방향(합동수이면 A − n, A, A + n 이 유리수의 제곱)이고 A = (c/2)² 이다. 넓이가 6 인 (3, 4, 5)와 넓이가 5 인 (3/2, 20/3, 41/6)은 출처의 정의 뒤의 예이고, 7, 20, 24 는 같은 자리의 50 이하의 합동수 목록에 있다. SAGE Example 6.5.13 은 넓이가 6 과 5 인 같은 두 삼각형을 계산해 낸다. 확인 질문 '(4)의 방법으로 공차가 $5$인 등차수열을 이루는 유리수의 제곱 세 개를 찾아보세요.'의 가운데 제곱 1681/144 는 Example 6.5.11 이 2(−4, −6) 의 x좌표로 얻는 수와 같다."
  - ref: dalawat-congruent-numbers
    loc: "§1 Congruent numbers 의 첫 문단, Definition 1 과 그 뒤의 두 문단, p.2–3, Proposition 2 뒤의 목록 (2), p.4"
    checked: original
    note: "출처는 제곱 인수가 없는 양의 정수에 대해서만 합동수를 정의하고, 그 앞에서 α 가 유리수 직각삼각형의 넓이이면 0 이 아닌 유리수 β 에 대하여 αβ² 도 그렇다는 것을 보인다. 이 항목의 (3)은 자연수 n 과 nk² 에 대한 같은 사실이다. (4)의 두 방향은 Definition 1 뒤의 문단에 있다. 출처는 이름 'congruent' 가 이 공차를 뜻하는 라틴어 congruum 에서 왔다고 적는다."
  - ref: halbeisen-hungerbuhler-congruent
    loc: "1절 Introduction 의 첫 두 문단, p.1, 대응 (1), (2) 와 그 뒤의 문단, p.2"
    checked: original
    note: "출처는 양의 정수 A 가 세 변이 유리수인 직각삼각형의 넓이이면 합동수라 하며, 이것이 이 항목의 정의와 같다. 넓이가 7 인 (24/5, 35/12, 337/60)은 이 출처의 예이다. 출처는 p.2 에서 a, b, c 가 음수인 것도 허락하고 |a|, |b|, |c| 가 직각삼각형의 변의 길이라고 적으며, 이것이 (1)에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
유리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, 유리수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다. $x^2 = xx$이다.

**정의.** 자연수 $n$이 **합동수**(congruent number)인 것은 정확히
$$
\alpha^2 + \beta^2 = \gamma^2, \qquad \alpha\beta = 2n
$$
인 양의 유리수 $\alpha$, $\beta$, $\gamma$가 있을 때이다. 곧 직각을 낀 두 변의 길이가 $\alpha$, $\beta$이고 빗변의 길이가 $\gamma$인 직각삼각형으로서, 세 변의 길이가 모두 유리수이고 넓이 $\alpha\beta/2$가 $n$인 것이 있을 때이다. 도형의 말은 이 두 등식을 읽는 방법일 뿐이고, 증명에는 등식만 쓴다. "합동수"는 한 낱말이며, 정수의 합동 $a \equiv b \pmod n$과는 다른 말이다.

다음이 성립한다. 아래에서 $n$은 자연수이다.

1. (부호 조건 없애기) $n$이 합동수인 것은 정확히 $\alpha^2 + \beta^2 = \gamma^2$이고 $\alpha\beta = 2n$인 유리수 $\alpha$, $\beta$, $\gamma$가 있을 때이다. 여기서는 세 수가 양수일 것을 요구하지 않는다.
2. (정수 변의 직각삼각형) $n$이 합동수인 것은 정확히
   $$
   a^2 + b^2 = c^2, \qquad ab = 2nk^2
   $$
   인 자연수 $a$, $b$, $c$, $k$가 있을 때이다.
3. (제곱수배)
   - (i) 자연수 $k$에 대하여, $n$이 합동수인 것은 정확히 $nk^2$이 합동수일 때이다.
   - (ii) $n = a(n)\,b(n)^2$을 [[squarefree-number|제곱 인수가 없는 수]]의 (2)의 꼴이라 하면, $n$이 합동수인 것은 정확히 제곱 인수가 없는 수 $a(n)$이 합동수일 때이다.
4. (등차수열을 이루는 세 제곱) $n$이 합동수인 것은 정확히
   $$
   v^2 - u^2 = n, \qquad w^2 - v^2 = n
   $$
   인 유리수 $u$, $v$, $w$가 있을 때이다. 곧 $t - n$, $t$, $t + n$이 모두 유리수의 제곱인 유리수 $t$가 있을 때이다.
:::

:::english
Rational numbers are as in the entry on rational and irrational numbers, and computation with rational numbers is that of the arithmetic laws of real numbers. We have $x^2 = xx$.

**Definition.** A natural number $n$ is a **congruent number** exactly when there are positive rational numbers $\alpha$, $\beta$, $\gamma$ with
$$
\alpha^2 + \beta^2 = \gamma^2, \qquad \alpha\beta = 2n.
$$
That is, there is a right triangle with legs of lengths $\alpha$, $\beta$ and hypotenuse of length $\gamma$, all three rational, whose area $\alpha\beta/2$ is $n$. The geometric words are only a way of reading the two equations, and the proofs use only the equations. "Congruent number" is a single term, different from congruence of integers $a \equiv b \pmod n$.

The following hold. Below, $n$ is a natural number.

1. (Dropping the sign condition) $n$ is a congruent number exactly when there are rational numbers $\alpha$, $\beta$, $\gamma$ with $\alpha^2 + \beta^2 = \gamma^2$ and $\alpha\beta = 2n$. Here the three numbers are not required to be positive.
2. (Right triangles with integer sides) $n$ is a congruent number exactly when there are natural numbers $a$, $b$, $c$, $k$ with
   $$
   a^2 + b^2 = c^2, \qquad ab = 2nk^2.
   $$
3. (Multiples by squares)
   - (i) For a natural number $k$, $n$ is a congruent number exactly when $nk^2$ is a congruent number.
   - (ii) If $n = a(n)\,b(n)^2$ is the form in (2) of the entry on squarefree numbers, then $n$ is a congruent number exactly when the squarefree number $a(n)$ is a congruent number.
4. (Three squares in arithmetic progression) $n$ is a congruent number exactly when there are rational numbers $u$, $v$, $w$ with
   $$
   v^2 - u^2 = n, \qquad w^2 - v^2 = n.
   $$
   That is, there is a rational number $t$ such that $t - n$, $t$, $t + n$ are all squares of rational numbers.
:::

## 직관

세 변이 $3$, $4$, $5$인 직각삼각형의 넓이는 $6$입니다. 그러면 넓이가 $5$인 직각삼각형은 어떨까요? 변의 길이로 아무 실수나 허락하면 쉽지만(두 변을 $1$과 $10$으로 하면 됩니다), 세 변이 모두 분수로 떨어지게 하려면 빗변이 말썽을 부립니다. 합동수는 이 까다로운 조건을 만족시킬 수 있는 넓이입니다.

삼각형을 확대하면 변은 $k$배, 넓이는 $k^2$배가 됩니다. 사진을 확대해도 모양이 그대로인 것처럼, 분모를 없앨 만큼 확대해도 직각삼각형은 직각삼각형입니다. 그래서 유리수 변의 문제는 정수 변의 문제로 바뀌고((2)), 넓이에 제곱수를 곱하거나 나누는 것은 답에 영향을 주지 않습니다((3)).

(4)는 다른 모습입니다. $(\alpha + \beta)^2$과 $(\alpha - \beta)^2$은 $\gamma^2$에서 위아래로 똑같이 $2\alpha\beta = 4n$만큼 떨어져 있습니다. 모두 $4$로 나누면 가운데가 $(\gamma/2)^2$이고 간격이 $n$인 세 제곱이 나옵니다.

## 증명

:::idea
(1)은 세 수를 절댓값으로 바꾸는 것이고, (2)와 (3)은 세 변에 같은 수를 곱하거나 나누는 것이다. (4)는 $u = (\beta - \alpha)/2$, $v = \gamma/2$, $w = (\alpha + \beta)/2$라는 변수 바꾸기이다.
:::

:::hint
(4)의 거꾸로 방향에서는 $\alpha = w - u$, $\beta = w + u$, $\gamma = 2v$로 두고 두 등식을 더하고 빼 보세요. $\alpha$나 $\beta$의 부호는 (1)이 처리합니다.
:::

:::proof
**(1)** 양의 유리수는 유리수이므로 한 방향은 분명하다. 거꾸로 유리수 $\alpha$, $\beta$, $\gamma$가 두 등식을 만족한다고 하자. $\alpha\beta = 2n > 0$이므로 $\alpha$와 $\beta$는 $0$이 아니고, [[order-properties-of-reals|실수의 순서의 성질]]의 (5)에 의해 $\gamma^2 = \alpha^2 + \beta^2 > 0$이므로 $\gamma \ne 0$이다. [[absolute-value|절댓값]]의 (4)와 (5)에 의해 $|\alpha|^2 + |\beta|^2 = |\gamma|^2$이고 $|\alpha|\,|\beta| = |2n| = 2n$이다. $|\alpha|$, $|\beta|$, $|\gamma|$는 양의 유리수이므로 $n$은 합동수이다.

**(2)** $n$이 합동수이고 $\alpha$, $\beta$, $\gamma$가 정의의 양의 유리수라 하자. [[rational-numbers-field|유리수체]]의 (3)에 의해 $a = k\alpha$, $b = k\beta$, $c = k\gamma$가 모두 정수인 자연수 $k$가 있다. 이 수들은 양수이므로 자연수이고, $a^2 + b^2 = k^2\gamma^2 = c^2$, $ab = k^2\alpha\beta = 2nk^2$이다. 거꾸로 그런 자연수 $a$, $b$, $c$, $k$가 있으면 $\alpha = a/k$, $\beta = b/k$, $\gamma = c/k$는 양의 유리수이고 $\alpha^2 + \beta^2 = c^2/k^2 = \gamma^2$, $\alpha\beta = 2nk^2/k^2 = 2n$이다.

**(3)** (i) $\alpha$, $\beta$, $\gamma$가 $n$에 대한 정의의 등식을 만족하면 $k\alpha$, $k\beta$, $k\gamma$는 양의 유리수이고 $(k\alpha)^2 + (k\beta)^2 = (k\gamma)^2$, $(k\alpha)(k\beta) = 2nk^2$이므로 $nk^2$은 합동수이다. 거꾸로 $\alpha$, $\beta$, $\gamma$가 $nk^2$에 대한 등식을 만족하면 $\alpha/k$, $\beta/k$, $\gamma/k$가 $n$에 대한 등식을 만족한다. (ii)는 (i)에서 $n$과 $k$의 자리에 $a(n)$과 $b(n)$을 넣은 것이다.

**(4)** $n$이 합동수이고 $\alpha$, $\beta$, $\gamma$가 정의의 수라 하자. $u = (\beta - \alpha)/2$, $v = \gamma/2$, $w = (\alpha + \beta)/2$는 유리수이고
$$
\begin{aligned}
v^2 - u^2 &= \frac{\gamma^2 - (\beta - \alpha)^2}{4} \\
&= \frac{2\alpha\beta}{4} = n, \\
w^2 - v^2 &= \frac{(\alpha + \beta)^2 - \gamma^2}{4} \\
&= \frac{2\alpha\beta}{4} = n
\end{aligned}
$$
이다. 거꾸로 $u$, $v$, $w$가 두 등식을 만족하는 유리수라 하고 $\alpha = w - u$, $\beta = w + u$, $\gamma = 2v$로 두자. 두 등식을 더하면 $w^2 - u^2 = 2n$이고, 둘째에서 첫째를 빼면 $w^2 + u^2 = 2v^2$이다. 따라서 $\alpha\beta = w^2 - u^2 = 2n$이고
$$
\alpha^2 + \beta^2 = 2(w^2 + u^2) = 4v^2 = \gamma^2
$$
이다. (1)에 의해 $n$은 합동수이다. 마지막 문장은 $t = v^2$으로 두면 된다. $t - n = u^2$, $t = v^2$, $t + n = w^2$인 유리수 $u$, $v$, $w$가 있다는 것이 두 등식과 같기 때문이다.
:::

## 예시와 반례

:::example[6 과 24 는 합동수이다]
$3^2 + 4^2 = 5^2$이고 $3 \cdot 4 = 12 = 2 \cdot 6$이므로 $6$은 합동수입니다. $24 = 6 \cdot 2^2$이므로 (3)에 의해 $24$도 합동수이고, 변이 $6$, $8$, $10$인 직각삼각형이 그 넓이를 갖습니다.
:::

:::example[5 는 합동수이다]
$9^2 + 40^2 = 81 + 1600 = 1681 = 41^2$이고 $9 \cdot 40 = 360 = 2 \cdot 5 \cdot 6^2$이므로 (2)에 의해 $5$는 합동수입니다. $6$으로 나누면 변의 길이가 $3/2$, $20/3$, $41/6$인 직각삼각형이 되고, 넓이는 $\frac{1}{2} \cdot \frac{3}{2} \cdot \frac{20}{3} = 5$입니다.
:::

:::example[7 은 합동수이다]
변의 길이가 $24/5$, $35/12$, $337/60$인 직각삼각형을 봅시다. $60$을 곱하면 $288$, $175$, $337$이고 $288^2 + 175^2 = 82944 + 30625 = 113569 = 337^2$입니다. 넓이는 $\frac{1}{2} \cdot \frac{24}{5} \cdot \frac{35}{12} = 7$입니다.
:::

:::counterexample[넓이가 5 이고 변이 정수인 직각삼각형]
정의에서 "유리수"를 "자연수"로 바꾸면 뜻이 달라집니다. $5$는 합동수이지만, 변이 자연수이고 넓이가 $5$인 직각삼각형은 없습니다. $ab = 10$인 자연수의 쌍은 순서를 빼면 $(1, 10)$과 $(2, 5)$뿐인데, $1 + 100 = 101$은 $10^2$과 $11^2$ 사이에 있고 $4 + 25 = 29$는 $5^2$과 $6^2$ 사이에 있어 제곱수가 아닙니다.
:::

:::counterexample[두 변만 유리수인 삼각형]
직각을 낀 두 변이 $3$과 $2$인 직각삼각형은 넓이가 $3$이지만, 이것으로 $3$이 합동수라고 할 수는 없습니다. 빗변의 길이가 $\sqrt{13}$이고, $3^2 < 13 < 4^2$이어서 $13$은 제곱수가 아니므로 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 $\sqrt{13}$은 무리수입니다. 정의는 빗변까지 세 변이 모두 유리수일 것을 요구합니다.
:::

## 확인 질문

:::check[$20$은 합동수일까요? 그렇다면 변의 길이를 하나 구해 보세요.]
$20 = 5 \cdot 2^2$이고 $5$가 합동수이므로 (3)에 의해 합동수입니다. $5$의 삼각형을 $2$배로 늘이면 변의 길이가 $3$, $40/3$, $41/3$이고, 넓이는 $\frac{1}{2} \cdot 3 \cdot \frac{40}{3} = 20$입니다.
:::

:::check[(4)의 방법으로 공차가 $5$인 등차수열을 이루는 유리수의 제곱 세 개를 찾아보세요.]
$\alpha = 3/2$, $\beta = 20/3$, $\gamma = 41/6$에서 $u = (\beta - \alpha)/2 = 31/12$, $v = 41/12$, $w = (\alpha + \beta)/2 = 49/12$입니다. 세 제곱은 $961/144$, $1681/144$, $2401/144$이고 이웃한 두 수의 차는 모두 $720/144 = 5$입니다.
:::
