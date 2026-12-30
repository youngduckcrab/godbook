---
title: 에어리 방정식은 리우빌 해를 갖지 않는다
title_en: The Airy Equation Has No Liouvillian Solutions
aliases: [에어리 방정식, 에어리 방정식의 해, Airy equation]
kind: theorem
field: field-theory
msc: ["12H05", "34M15", "33C10"]
level: undergrad
summary: 해의 두 번 미분이 홀수 차수의 다항식과 해의 곱인 방정식은, 특히 에어리 방정식은 영이 아닌 리우빌 해를 갖지 않는다. 그래서 어느 영역이나 어느 구간에서도 그 영이 아닌 해는 초등함수가 아니다.
requires: [liouvillian-extension, riccati-equation-and-liouvillian-solutions, derivations-and-valuations, order-at-an-irreducible-polynomial, field-of-meromorphic-functions, elementary-function-on-a-region, real-elementary-function, real-elementary-functions-extend, primitive-and-path-integral, identity-theorem, linear-equations-on-a-disk, derivations-on-a-rational-function-field, zero-derivative-on-a-region]
proof: full
sources:
  - ref: acosta-humanez-blazquez-sanz-rational-potentials
    loc: "1.1절, p.5; 2.2절, p.14 의 첫 문단, Theorem 6, p.14–15"
    checked: original
    note: "출처의 정리는 계수가 다항식인 이계 방정식을 짝수 차수의 특별한 경우와 나머지로 나누며, 차수가 홀수인 경우는 리우빌 해가 없는 쪽에 들어간다. 출처는 홀수 차수의 경우를 코바시치가 지적한 사실로 적고 짝수 차수의 경우를 코바시치의 알고리즘으로 다룬다. p.5 에서는 에어리 함수를 리우빌 함수가 아닌 특수함수의 예로 든다. 여기서는 리카티 방정식의 유리함수 해의 무한대에서의 차수를 세어 얻는다."
  - ref: singer-differential-galois
    loc: "1.4절, Example 1.4.4, p.28; 1.5절, Proposition 1.5.9, p.44–45"
    checked: original
    note: "에어리 방정식을 예로 다루는 곳이다. 리우빌 해가 있는지를 출처는 미분 갈루아 군의 부분군으로 판정한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
리우빌 해는 [[liouvillian-extension|리우빌 확대와 리우빌 해]]의 것이고, $\operatorname{Mer}(G)$와 $\mathbb{C}(z)$는 [[field-of-meromorphic-functions|유리형 함수의 체]], 영역 $G$ 위의 초등함수는 [[elementary-function-on-a-region|영역 위의 초등함수]], 실수의 구간 위의 초등함수는 [[real-elementary-function|구간 위의 초등함수]]의 것이다.

$r \in \mathbb{C}[z]$가 $0$이 아니고 그 차수가 홀수라 하자. $r = z$일 때의 방정식
$$
y'' = zy
$$
를 **에어리 방정식**(Airy equation)이라 한다. 다음이 성립한다.

1. (**리우빌 해가 없다**) $y'' = ry$는 $\mathbb{C}(z)$ 위에서 $0$ 아닌 리우빌 해를 갖지 않는다. 특히 에어리 방정식이 그렇다.
2. (**영역에서**) $G$가 비어 있지 않은 [[zero-derivative-on-a-region|영역]]이고 $f \in \operatorname{Mer}(G)$가 $f'' = rf$를 만족하며 $f \ne 0$이면, $f$는 $G$ 위의 초등함수가 아니다.
3. (**구간에서**) $I \subseteq \mathbb{R}$이 비어 있지 않은 열린집합인 구간이고 $r$의 계수가 모두 실수라 하자. 두 번 미분가능한 $y : I \to \mathbb{R}$이 모든 $x \in I$에서 $y''(x) = r(x)y(x)$를 만족하고 영함수가 아니면, $y$는 $I$ 위의 초등함수가 아니다.
:::

:::english
Liouvillian solutions are those of the item on Liouvillian extensions, $\operatorname{Mer}(G)$ and $\mathbb{C}(z)$ are those of the field of meromorphic functions, and elementary functions on a region $G$ and on an interval of real numbers are those of the corresponding items.

Let $r \in \mathbb{C}[z]$ be nonzero of odd degree. The equation
$$
y'' = zy
$$
obtained for $r = z$ is called the **Airy equation**. The following hold.

1. (**No Liouvillian solutions**) $y'' = ry$ has no nonzero Liouvillian solution over $\mathbb{C}(z)$. In particular the Airy equation has none.
2. (**On a region**) Let $G$ be a nonempty region and let $f \in \operatorname{Mer}(G)$ satisfy $f'' = rf$ and $f \ne 0$. Then $f$ is not an elementary function on $G$.
3. (**On an interval**) Let $I \subseteq \mathbb{R}$ be a nonempty interval that is an open set, and let all coefficients of $r$ be real. If a twice differentiable $y : I \to \mathbb{R}$ satisfies $y''(x) = r(x)y(x)$ for all $x \in I$ and is not the zero function, then $y$ is not an elementary function on $I$.
:::

## 직관

$y'' = y$의 해는 $\exp(z)$이고 $y'' = -y$의 해는 사인과 코사인입니다. 계수를 상수에서 $z$로 바꾸기만 한 $y'' = zy$는 거의 똑같아 보이지만, 해를 식으로 적을 수 없습니다. 지수함수와 적분을 아무리 되풀이해도 안 됩니다.

까닭은 짝수와 홀수의 차이입니다. 로그 미분 $u = \dfrac{y'}{y}$는 $u' + u^2 = z$를 만족합니다. $z$가 아주 클 때 $u^2$이 $u'$을 압도하므로 $u^2$은 대략 $z$이고, $u$는 대략 $\sqrt{z}$여야 합니다. 그런데 앞 항목에 의해 $u$는 유리함수여야 하고, 유리함수가 자라는 빠르기는 $z$의 정수 제곱입니다. $10$의 거듭제곱만 적을 수 있는 종이에서 제곱하면 $1000$이 되는 수를 찾는 것과 같습니다. $100$은 $10$의 제곱이지만 $1000$은 어떤 $10$의 거듭제곱의 제곱도 아닙니다.

해가 없다는 뜻은 아닙니다. 계수가 정함수이므로 해는 평면 전체의 정칙함수로 있고 멱급수로 쓸 수 있습니다. 유한 번의 대수, 적분, 지수로 적는 식이 없을 뿐입니다.

## 증명

:::idea
리우빌 해가 있으면 $u' + u^2 = r$인 유리함수 $u$가 있다. 무한대의 값매김으로 보면 왼쪽은 값이 $0$ 이상이거나 음의 짝수이고 오른쪽은 음의 홀수이다. (2)는 초등 확대가 리우빌 확대라는 것에서, (3)은 실함수를 작은 원판의 정칙함수로 늘려 (2)에서 얻는다.
:::

:::hint
$u \in \mathbb{C}(z)$의 무한대의 값매김이 $k < 0$일 때 $u'$과 $u^2$의 값매김을 비교해 봅시다.
:::

:::proof
**(1)** $0$ 아닌 리우빌 해가 있다고 하자. [[riccati-equation-and-liouvillian-solutions|리카티 방정식과 리우빌 해]]의 (4)에 의해 $u' + u^2 = r$인 $u \in \mathbb{C}(z)$가 있다. $r \ne 0$이므로 $u \ne 0$이다. $v$를 $\mathbb{C}$와 $t = z$, $z' = 1$에 대한 [[derivations-and-valuations|무한대의 값매김과 미분]]의 $v$라 하자. 그 (1)에 의해 $v(r) = -\deg r$는 음의 홀수이고, $u' = 0$이거나 $v(u') \ge v(u)$이다. $k = v(u)$라 하자.

$k \ge 0$이면 $u'$과 $u^2$은 $0$이거나 값매김이 $0$ 이상이므로 $r$의 값매김도 $0$ 이상이다. 이것은 $v(r) < 0$에 모순이다. $k < 0$이면 $v(u^2) = 2k < k$이고 $u'$은 $0$이거나 $v(u') \ge k$이므로, [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (1)의 (ii)에 의해 $v(r) = v(u' + u^2) = 2k$이다. 이것은 $v(r)$이 홀수라는 것에 모순이다.

**(2)** $\operatorname{Mer}(G)$ 안의 $\mathbb{C}(z)$를 $K_G$라 하자. $f$가 $G$ 위의 초등함수이면 $f \in L$인 $\operatorname{Mer}(G)$의 미분 부분체 $L$로서 $K_G$의 초등 확대인 것이 있다. [[liouvillian-extension|리우빌 확대와 리우빌 해]]의 (3)에 의해 $L$은 $K_G$의 리우빌 확대이고, $f$는 $K_G$ 위에서 $y'' = ry$의 $0$ 아닌 리우빌 해이다. $\operatorname{Mer}(\mathbb{C})$ 안의 $\mathbb{C}(z)$는 제한에 의해 $K_G$와 미분체로서 동형이고 이때 $r$은 $r$로 간다([[field-of-meromorphic-functions|유리형 함수의 체]]의 (3)과 (4)). [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (2)로 $K_G$를 이 $\mathbb{C}(z)$로 바꾸고 미분을 옮기면 $\mathbb{C}(z)$의 리우빌 확대 안의 $0$ 아닌 해가 생겨 (1)에 모순이다.

**(3)** $y$가 $I$ 위의 초등함수라 하자. $y(c_0) \ne 0$인 $c_0 \in I$가 있고, $y$는 연속이므로 $c_0$을 원소로 갖고 $y$가 값 $0$을 갖지 않는 열린구간 $I_0 \subseteq I$가 있다. [[real-elementary-functions-extend|구간을 줄이면 정칙인 초등함수이다]]의 (1)을 $y$가 끝 항인 초등적인 구성열에 쓰면, $(c - \rho, c + \rho) \subseteq I_0$인 실수 $c$와 $\rho > 0$, 그리고 $B = B(\iota(c), \rho)$에서 정칙인 $B$ 위의 초등함수 $h$로서 $|x - c| < \rho$인 모든 실수 $x$에서 $h(\iota(x)) = \iota(y(x))$인 것이 있다. $h$의 값이 이 $x$들에서 $0$이 아니므로 $h \ne 0$이다.

경로를 따른 연쇄법칙([[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1))을 두 번 쓰면 $h''(\iota(x)) = \iota(y''(x)) = \iota(r(x)y(x)) = r(\iota(x))h(\iota(x))$이다. 정칙함수 $h''$과 $rh$는 $c$에 모이는 실수들에서 같으므로 [[identity-theorem|일치 정리]]의 (2)에 의해 $B$에서 $h'' = rh$이다. $h$는 $B$ 위의 초등함수이므로 (2)에 모순이다.
:::

## 예시와 반례

:::example[에어리 방정식의 멱급수 해]
[[linear-equations-on-a-disk|원판 위의 선형 미분방정식]]의 (4)의 (i)에 의해 $y(0) = 1$, $y'(0) = 0$이고 $\mathbb{C}$에서 $y'' = zy$인 정함수 $y$가 정확히 하나 있습니다. $z^k$의 계수를 $a_k$라 하면 $(k + 2)(k + 1)a_{k+2} = a_{k-1}$이고 $a_2 = 0$이므로
$$
\begin{aligned}
y = 1 &+ \frac{z^3}{2 \cdot 3} \\
&+ \frac{z^6}{2 \cdot 3 \cdot 5 \cdot 6} + \cdots
\end{aligned}
$$
로 시작합니다. (2)에 의해 이 함수를 어떤 영역으로 제한해도 초등함수가 되지 않습니다.
:::

:::counterexample[차수가 짝수이면: $r = z^2 + 1$과 $r = 1$]
$y = \exp\left(\dfrac{z^2}{2}\right)$은 $y'' = (z^2 + 1)y$를 만족하는 초등함수이고, $y = \exp(z)$는 $y'' = y$를 만족하는 초등함수입니다. 홀수라는 조건은 $v(r) = 2k$를 막는 데 쓰였습니다.
:::

:::counterexample[영함수]
영함수는 $y'' = zy$의 해이고 초등함수입니다. "$0$이 아닌"이라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$r = z$일 때 $u$가 유리함수라는 것을 쓰지 않고 $u$가 대수적이라는 것만 쓰면 같은 논법이 되는가?]
되지 않습니다. 유한 확대로 늘인 값매김 $w$에서는 $w(r) = -e$이고 $e$가 짝수일 수 있어서 $w(r) = 2w(u)$가 모순이 아닙니다. 실제로 $u$가 대략 $\sqrt{z}$인 것을 막지 못합니다. 앞 항목의 (4)가 $u$를 유리함수로 바꾸어 준 것이 여기에 쓰입니다.
:::

:::check[$y'' = zy$의 $0$ 아닌 해의 원시함수는 초등함수일 수 있는가?]
없습니다. 초등함수의 도함수는 초등함수이므로([[elementary-function-on-a-region|영역 위의 초등함수]]의 (1)의 (ii)), 원시함수가 초등함수이면 해 자신도 초등함수가 됩니다.
:::
