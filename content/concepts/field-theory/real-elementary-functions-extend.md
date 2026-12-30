---
title: 구간을 줄이면 정칙인 초등함수이다
title_en: Real Elementary Functions Extend Holomorphically After Shrinking the Interval
aliases: [실초등함수의 정칙 확장, 실변수 초등함수와 복소 초등함수, 실원시함수에서 복소 원시함수로, holomorphic extension of real elementary functions]
kind: theorem
field: field-theory
msc: ["12H05", "26A09", "30B40"]
level: undergrad
summary: 구간 위의 초등함수는 어떤 작은 구간에서 원판 위의 정칙인 초등함수의 값과 같고, 그런 작은 구간은 어느 구간 안에서나 찾을 수 있다. 그래서 정칙함수로 이어지는 실함수가 초등함수인 원시함수를 가지면, 이어진 정칙함수도 작은 원판에서 초등함수인 원시함수를 갖는다.
requires: [continuity-of-complex-operations, real-elementary-function, elementary-function-on-a-region, field-of-meromorphic-functions, zero-derivative-on-a-region, complex-derivative, complex-derivative-rules, identity-theorem, principal-logarithm, holomorphic-logarithm-and-roots, complex-exponential-function, cosine-and-sine, inverse-cosine, natural-logarithm, exponential-function, real-power, nth-root, square-root-exists, intermediate-value-theorem, continuous-function, complex-field, complex-plane-as-metric-space, limit-of-complex-function, interval, open-set-in-metric-space, derivative, antiderivative-and-integral-of-power]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.2.4절 Classes of functions and operations on multivalued functions, pp.6–7; 2.2.5절 Generalized elementary functions, Lemma 2.3, p.7"
    checked: original
    note: "Lemma 2.3 은 기본 초등함수를 지수와 로그로 적을 수 있다는 것이고 출처는 증명을 다른 문헌에 미룬다. 출처는 여러 값 함수의 연산을 해석접속으로 정한다. 이 항목은 실함수에서 출발해 구간을 줄여 가며 한 값 함수만 쓰고, 단계마다의 확장을 주 로그로 직접 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 계산과 인용 번호를 다시 대조하고, 앞 단원에 있는 아크탄젠트의 정의가 겹치지 않게 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
구간 위의 초등함수와 초등적인 구성열은 [[real-elementary-function|구간 위의 초등함수]]의 것이고, 영역 위의 초등함수와 $\operatorname{Elem}(G)$는 [[elementary-function-on-a-region|영역 위의 초등함수]]의 것이다. 단사 $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]], 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 정칙함수는 [[complex-derivative|복소 미분]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. 실함수의 원시함수는 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 것이다.

$I$는 $\mathbb{R}$의 열린집합인 구간이다. 실수 $c$와 $r > 0$에 대하여 $\iota(x) \in B(\iota(c), r)$인 것은 정확히 $x \in (c - r, c + r)$일 때이다.

1. (**정칙인 확장**) $g_1, \dots, g_m$이 $I$ 위의 초등적인 구성열이고 $I_0 \subseteq I$가 열린집합인 구간이라 하자. $(c - r, c + r) \subseteq I_0$인 실수 $c$와 $r > 0$, 그리고 $B(\iota(c), r)$에서 정칙인 $h_1, \dots, h_m \in \operatorname{Elem}(B(\iota(c), r))$이 있어, 모든 $k = 1, \dots, m$과 모든 $x \in (c - r, c + r)$에서
   $$
   h_k(\iota(x)) = \iota(g_k(x))
   $$
   이다.
2. (**미분가능한 곳**) $g$가 $I$ 위의 초등함수이고 $I_0 \subseteq I$가 열린집합인 구간이면, 열린구간 $J \subseteq I_0$이 있어 $g|_J$는 미분가능한 함수이고 그 도함수는 $J$ 위의 연속함수이다.
3. (**원시함수**) $f, F : I \to \mathbb{R}$가 실함수이고 $F$가 $f$의 원시함수이며 $I$ 위의 초등함수라 하자. $G$가 영역이고 $h : G \to \mathbb{C}$가 정칙함수이며, 열린집합인 구간 $J \subseteq I$가 있어 모든 $x \in J$에서 $\iota(x) \in G$이고 $h(\iota(x)) = \iota(f(x))$라 하자. 그러면 $(c - r, c + r) \subseteq J$이고 $B(\iota(c), r) \subseteq G$인 실수 $c$와 $r > 0$, 그리고 $B(\iota(c), r)$에서 정칙인 $H \in \operatorname{Elem}(B(\iota(c), r))$가 있어 $B(\iota(c), r)$의 모든 점에서 $H' = h$이다.
:::

:::english
Elementary functions on an interval and elementary construction sequences are those of the item on elementary functions on an interval, and elementary functions on a region and $\operatorname{Elem}(G)$ are those of the item on elementary functions on a region. $\iota : \mathbb{R} \to \mathbb{C}$ is the injection sending a real number to the corresponding complex number. Open balls $B(a, r)$, holomorphic functions, regions and antiderivatives of real-valued functions have their usual meaning on this site.

$I$ is an interval which is an open subset of $\mathbb{R}$. For a real number $c$ and $r > 0$ we have $\iota(x) \in B(\iota(c), r)$ exactly when $x \in (c - r, c + r)$.

1. (**Holomorphic extension**) Let $g_1, \dots, g_m$ be an elementary construction sequence on $I$ and $I_0 \subseteq I$ an interval which is an open set. There are a real number $c$ and $r > 0$ with $(c - r, c + r) \subseteq I_0$, and $h_1, \dots, h_m \in \operatorname{Elem}(B(\iota(c), r))$ holomorphic on $B(\iota(c), r)$, such that for every $k = 1, \dots, m$ and every $x \in (c - r, c + r)$
   $$
   h_k(\iota(x)) = \iota(g_k(x)).
   $$
2. (**Where the function is differentiable**) If $g$ is an elementary function on $I$ and $I_0 \subseteq I$ is an interval which is an open set, then there is an open interval $J \subseteq I_0$ such that $g|_J$ is a differentiable function whose derivative is continuous on $J$.
3. (**Antiderivatives**) Let $f, F : I \to \mathbb{R}$ be real-valued functions, where $F$ is an antiderivative of $f$ and an elementary function on $I$. Let $G$ be a region and $h : G \to \mathbb{C}$ a holomorphic function, and suppose that there is an interval $J \subseteq I$ which is an open set such that $\iota(x) \in G$ and $h(\iota(x)) = \iota(f(x))$ for every $x \in J$. Then there are a real number $c$ and $r > 0$ with $(c - r, c + r) \subseteq J$ and $B(\iota(c), r) \subseteq G$, and $H \in \operatorname{Elem}(B(\iota(c), r))$ holomorphic on $B(\iota(c), r)$, such that $H' = h$ at every point of $B(\iota(c), r)$.
:::

## 직관

구간 위의 초등함수에는 다루기 까다로운 점이 섞여 있을 수 있습니다. $|x| = \sqrt{x^2}$은 $0$에서 꺾이고, $\arccos x$의 그래프는 끝점에서 수직이 됩니다. 그런데 이런 점은 어느 작은 구간 안에서도 피해 갈 수 있습니다. 나쁜 점을 피하고 나면 남은 식은 모두 지수, 로그, 사칙연산으로 다시 적을 수 있고, 그런 식에는 실수 대신 복소수를 넣어도 됩니다.

예를 들어 제곱근 속의 함수가 어떤 점에서 양수이면 그 가까이에서 $\sqrt{u} = \exp\bigl(\tfrac{1}{2}\ln u\bigr)$입니다. 양수인 점이 하나도 없으면 그 구간에서 $u$는 $0$뿐이므로 제곱근도 상수함수 $0$입니다. 두 경우 모두 문제가 없습니다. 아크코사인에서는 값이 $\pm 1$이 아닌 점이 있는지 묻고, 있으면 $\cos\theta + i\sin\theta = \exp(i\theta)$를 거꾸로 풀어 로그로 적습니다.

줄이는 일은 함수마다 따로 할 수 없습니다. 식 하나에는 중간 결과가 여럿 있고, 그것들이 모두 한 원판에서 정칙이어야 다음 단계를 밟을 수 있습니다. 그래서 (1)은 구성열의 모든 항을 한꺼번에 다룹니다. 원판을 줄일 때마다 이미 얻은 확장은 모두 새 원판으로 제한해 가져갑니다.

(3)은 실함수의 물음을 미분체의 물음으로 옮기는 다리입니다. 실함수 $f$에 초등함수인 원시함수가 있으면 복소평면의 어떤 원판에도 있습니다. 거꾸로 읽으면, 어떤 원판에서도 $h$에 초등함수인 원시함수가 없을 때 $f$에도 초등함수인 원시함수가 없습니다.

## 증명

"초등 (n)"은 [[elementary-function-on-a-region|영역 위의 초등함수]]의 번호이고 "주 로그 (n)"은 [[principal-logarithm|주 로그]]의 번호이다. $\Omega$와 $\operatorname{Log}$는 거기의 것이고, $\operatorname{Re} z > 0$이면 $z \in \Omega$이며 $\operatorname{Im} z > 0$이어도 $z \in \Omega$이다. 원판 $B(\iota(c), r)$를 $B(c, r)$로 줄여 쓴다. (가)–(바)는 초등적인 구성열의 조건이다.

:::idea
구성열의 길이에 대한 귀납법이다. 귀납 가정은 "어느 구간 $I_0$ 안에서나, 앞의 항 전부를 한꺼번에 확장하는 원판이 있다"이다. 새 항 하나를 확장하려면 앞의 항이 좋은 값을 갖는 점으로 옮겨 원판을 더 줄이면 된다. 좋은 점이 없으면 새 항은 상수함수이다.
:::

:::hint
원판 $B(c, r)$를 그 안의 실수 $c_1$을 중심으로 하는 더 작은 원판으로 바꾸어도 앞의 확장은 제한해서 그대로 쓸 수 있습니다. 무엇 때문에 제한이 여전히 초등함수입니까?
:::

:::hint
$|y| < 1$이고 $\theta = \arccos y$이면 $y + i\sqrt{1 - y^2} = \exp(i\theta)$이고 $0 < \theta < \pi$입니다.
:::

:::hint
(3)에서는 $F$의 확장 $H$의 도함수와 $h$가 실수인 점에서 같다는 것을 보이고 일치 정리를 쓰세요.
:::

:::proof
**1의 증명.** $k = 0, 1, \dots, m$에 대한 다음 주장 $P(k)$를 $k$에 대한 귀납법으로 보인다.

> 열린집합인 모든 구간 $I_0 \subseteq I$에 대하여, $(c - r, c + r) \subseteq I_0$인 실수 $c$와 $r > 0$, 그리고 $B(c, r)$에서 정칙인 $h_1, \dots, h_k \in \operatorname{Elem}(B(c, r))$이 있어, $1 \le j \le k$인 모든 $j$와 모든 $x \in (c - r, c + r)$에서 $h_j(\iota(x)) = \iota(g_j(x))$이다.

$P(m)$이 (1)이다. $P(0)$은 $I_0$이 열린집합이고 비어 있지 않다는 것이다. $k \ge 1$이고 $P(k - 1)$이 성립한다고 하자. $I_0$이 주어졌을 때 $P(k - 1)$이 주는 $c$, $r$, $h_1, \dots, h_{k-1}$을 하나 잡는다.

*줄이기.* $c_1 \in (c - r, c + r)$이고 $0 < r_1 \le r - |c_1 - c|$이면 $B(c_1, r_1) \subseteq B(c, r)$이고 $(c_1 - r_1, c_1 + r_1) \subseteq (c - r, c + r) \subseteq I_0$이다. 초등 (3)에 의해 $h_1, \dots, h_{k-1}$을 모두 $B(c_1, r_1)$로 제한한 것은 거기서 정칙인 초등함수이고, 실수인 점에서의 등식은 그대로이다. 따라서 $c$, $r$, $h_1, \dots, h_{k-1}$을 $c_1$, $r_1$과 제한한 함수들로 바꾸어도 $P(k - 1)$의 결론이 성립한다. 이렇게 바꾸는 것을 "$c_1$로 옮겨 줄인다"고 하고, $c_1 = c$이면 "줄인다"고 한다. $c_1$에서 연속인 유한 개의 함수에 대한 $\operatorname{Re} > 0$, $\operatorname{Im} > 0$, $\ne 0$ 꼴의 조건이 $\iota(c_1)$에서 성립하면, $r_1$을 작게 잡아 새 원판의 모든 점에서 성립하게 할 수 있다. 바꾼 뒤에도 같은 글자 $c$, $r$, $h_j$를 쓴다.

이제 $g_k$의 꼴에 따라 필요하면 줄이고 $h_k$를 정한다. $B = B(c, r)$는 언제나 지금의 원판이고, 아래에서 $x$는 $(c - r, c + r)$의 원소이다. $B$는 비어 있지 않은 영역이다.

*(가)* $g_k$가 값이 $a$인 상수함수이면 $h_k = \iota(a)$, $g_k(x) = x$이면 $h_k$는 좌표함수이다. 둘 다 $\mathbb{C}(z) \subseteq \operatorname{Elem}(B)$의 원소이다.

*(나)* 합과 곱에서는 $h_k = h_i + h_j$, $h_k = h_ih_j$이다. $g_k = g_i/g_j$이면 $g_j(c) \ne 0$이므로 $h_j(\iota(c)) \ne 0$이다. 줄여서 $h_j$가 $B$에서 값 $0$을 갖지 않게 하고 $h_k = h_i/h_j$로 둔다. 초등 (1)의 (ii)에 의해 모두 초등함수이다.

*(다)* $\exp \circ g_j$이면 $h_k = \exp \circ h_j$이다. 초등 (2)의 (i)에 의해 초등함수이고, [[complex-exponential-function|복소 지수함수]]의 (2)에 의해 $\iota(x)$에서의 값은 $\iota(\exp(g_j(x)))$이다. $\cos \circ g_j$와 $\sin \circ g_j$이면 각각
$$
\begin{aligned}
&\frac{\exp(ih_j) + \exp(-ih_j)}{2}, \\
&\frac{\exp(ih_j) - \exp(-ih_j)}{2i}
\end{aligned}
$$
로 둔다. 같은 까닭으로 초등함수이고, 실수 $y$에서 $\exp(iy) = \cos y + i\sin y$, $\exp(-iy) = \cos y - i\sin y$이므로([[cosine-and-sine|코사인과 사인]]의 (1), (3)) 값도 맞다.

*(라)* $g_j(c) > 0$이므로 $\operatorname{Re} h_j(\iota(c)) > 0$이다. 줄여서 $B$에서 $\operatorname{Re} h_j > 0$이게 한다. $h_j$의 값은 $\Omega$에 속하고 $\operatorname{Log} \circ h_j$는 주 로그 (2), (3)과 [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 $h_j$의 정칙 로그이다. 초등 (2)의 (ii)에 의해 $\operatorname{Log} \circ h_j \in \operatorname{Elem}(B)$이고, 주 로그 (6)에 의해 $\iota(x)$에서의 값은 $\iota(\ln g_j(x))$이다. $\ln \circ g_j$이면 $h_k = \operatorname{Log} \circ h_j$이다. 실수 지수 $a$의 거듭제곱이면 $h_k = \exp(a\operatorname{Log} \circ h_j)$로 둔다. $a\operatorname{Log} \circ h_j$가 정칙인 초등함수이므로 $h_k$도 그렇고, 값은 $\iota(\exp(a\ln g_j(x))) = \iota(g_j(x)^a)$이다.

*(마)* 두 경우로 나눈다. 먼저 $|g_j(c_1)| < 1$인 $c_1 \in (c - r, c + r)$가 있다고 하자. $c_1$로 옮긴다. $u = 1 - h_j^2$은 $\iota(c)$에서 값이 $1 - g_j(c)^2 > 0$이므로, 줄여서 $B$에서 $\operatorname{Re} u > 0$이게 한다. (라)에서와 같이 $s = \exp\bigl(\tfrac{1}{2}\operatorname{Log} \circ u\bigr)$는 $B$에서 정칙인 초등함수이다. $\iota(x)$에서 $u$의 값은 $1 - g_j(x)^2$이고 그 실수부가 양수이므로 $|g_j(x)| < 1$이며, $s$의 값은 양수 $\bigl(1 - g_j(x)^2\bigr)^{1/2} = \sqrt{1 - g_j(x)^2}$이다(실수 거듭제곱의 (3)). $v = h_j + is$로 두자. $v(\iota(c))$의 허수부는 $\sqrt{1 - g_j(c)^2} > 0$이므로, 다시 줄여서 $B$에서 $\operatorname{Im} v > 0$이게 한다. $v$의 값은 $\Omega$에 속하고 (라)에서와 같이 $\operatorname{Log} \circ v \in \operatorname{Elem}(B)$이다.
$$
h_k = -i\operatorname{Log} \circ v
$$
로 둔다. $\theta = \arccos g_j(x)$라 하자. $|g_j(x)| < 1$이므로 $0 < \theta < \pi$이고, [[inverse-cosine|아크코사인]]의 (2)와 (4)의 (i)에 의해
$$
\begin{aligned}
v(\iota(x)) &= g_j(x) + i\sqrt{1 - g_j(x)^2} \\
&= \cos\theta + i\sin\theta = \exp(i\theta)
\end{aligned}
$$
이다. 주 로그 (4)에 의해 $\operatorname{Log} v(\iota(x)) = i\theta$이고 $h_k(\iota(x)) = \iota(\theta)$이다.

이제 그런 $c_1$이 없다고 하자. $(c - r, c + r)$의 모든 점에서 $g_j$의 값은 $1$이거나 $-1$이다. $g_j$는 구간 위의 초등함수의 (1)에 의해 연속이므로, 두 값을 모두 가지면 [[intermediate-value-theorem|사잇값 정리]]에 의해 값 $0$을 갖게 되어 모순이다. 따라서 $g_j$는 $(c - r, c + r)$에서 상수함수이고 $\arccos \circ g_j$도 그렇다. $h_k$를 그 값의 상수함수로 둔다.

*(바)* $g_k(x) = \sqrt[n]{g_j(x)}$이다. $(c - r, c + r)$에서 $g_j$가 $0$뿐이면 $g_k$도 $0$뿐이고 $h_k = 0$으로 둔다. $g_j(c_1) \ne 0$인 $c_1 \in (c - r, c + r)$가 있으면 $c_1$로 옮긴다. $g_j(c) > 0$이면 줄여서 $B$에서 $\operatorname{Re} h_j > 0$이게 하고 $h_k = \exp\bigl(\tfrac{1}{n}\operatorname{Log} \circ h_j\bigr)$로 둔다. (라)에서와 같이 초등함수이고, 값은 $g_j(x)^{1/n} = \sqrt[n]{g_j(x)}$이다([[nth-root|n제곱근]]의 (3)의 (iii)). $g_j(c) < 0$이면 $n$은 홀수이다. 줄여서 $B$에서 $\operatorname{Re}(-h_j) > 0$이게 하고 $h_k = -\exp\bigl(\tfrac{1}{n}\operatorname{Log} \circ (-h_j)\bigr)$로 둔다. 값은 $-\sqrt[n]{-g_j(x)} = \sqrt[n]{g_j(x)}$이다.

어느 경우에나 지금의 $c$, $r$과 $h_1, \dots, h_k$가 $P(k)$의 결론을 만족한다. $I_0$은 아무것이나였으므로 $P(k)$가 성립한다. 한 단계에서 줄이는 것은 많아야 세 번이고 단계는 $m$개이다. 그래서 점과 반지름을 잡는 것은 "그런 것이 있다"는 명제를 유한 번 쓰는 것이고, 무한히 많은 선택을 한꺼번에 하지 않는다.

**2의 증명.** 마지막 항이 $g$인 구성열에 (1)을 쓰고 $J = (c - r, c + r)$, $H = h_m$이라 하자. 복소 미분의 (6)에 의해 모든 $x \in J$에서 $g|_J$는 $x$에서 미분가능하고 $H'(\iota(x)) = \iota((g|_J)'(x))$이다. $H$의 극의 집합이 공집합이므로 $H'$의 극의 집합도 공집합이고([[field-of-meromorphic-functions|유리형 함수의 체]]의 (2)), 정칙함수 $H'$은 연속이다. 따라서 $(g|_J)'(x) = \operatorname{Re} H'(\iota(x))$는 $x$에 대해 연속이다([[continuity-of-complex-operations|복소수 연산의 연속]]의 (2)).

**3의 증명.** $c_0 \in J$를 하나 잡는다. $J$와 $G$가 열린집합이므로 $(c_0 - r_0, c_0 + r_0) \subseteq J$이고 $B(c_0, r_0) \subseteq G$인 $r_0 > 0$이 있다. $F$의 구성열과 $I_0 = (c_0 - r_0, c_0 + r_0)$에 (1)을 써서 $(c - r, c + r) \subseteq I_0$과 $F$의 확장 $H \in \operatorname{Elem}(B(c, r))$를 얻는다. $c_0 - r_0 \le c - r$이고 $c + r \le c_0 + r_0$이므로 $|c - c_0| + r \le r_0$이고 $B(c, r) \subseteq B(c_0, r_0) \subseteq G$이다. $x \in (c - r, c + r)$이면 복소 미분의 (6)에 의해
$$
\begin{aligned}
H'(\iota(x)) &= \iota(F'(x)) \\
&= \iota(f(x)) = h(\iota(x))
\end{aligned}
$$
이다. $\iota(c)$는 이런 점들의 집합의 집적점이고([[limit-of-complex-function|복소함수의 극한]]의 (1)의 (iii)) $H'$과 $h$는 영역 $B(c, r)$에서 정칙이므로, [[identity-theorem|일치 정리]]의 (2)에 의해 $B(c, r)$에서 $H' = h$이다.
:::

## 예시와 반례

:::example[이중 근호의 확장]
$g(x) = \sqrt{1 - \sqrt{x}}$를 $(0, 1)$에서 봅시다. $x > 0$이고 $1 - \sqrt{x} > 0$이므로 어느 점 $c \in (0, 1)$에서도 줄이기만 하면 되고, 확장은
$$
\begin{gathered}
s(z) = \exp\bigl(\tfrac{1}{2}\operatorname{Log} z\bigr), \\
H(z) = \exp\bigl(\tfrac{1}{2}\operatorname{Log}(1 - s(z))\bigr)
\end{gathered}
$$
입니다. $c$를 중심으로 하는 충분히 작은 원판에서 $z$와 $1 - s(z)$의 실수부가 양수이므로 뜻이 있습니다.
:::

:::example[좋은 점이 없어서 상수함수가 되는 경우]
$\mathbb{R}$ 위의 초등함수 $\arccos\bigl((\cos x)^2 + (\sin x)^2\bigr)$에서는 아크코사인에 넣는 값이 언제나 $1$입니다. 값이 $1$보다 작은 점으로 옮길 수 없지만, 그 대신 함수가 상수함수 $0$이므로 확장도 $0$입니다. 식만 보고는 어느 경우인지 드러나지 않을 수 있고, 증명은 두 경우를 모두 다룹니다.
:::

:::counterexample[주어진 점을 중심으로 하는 확장은 없을 수 있다]
$|x| = \sqrt{x^2}$은 $\mathbb{R}$ 위의 초등함수이지만 $0$을 포함하는 어떤 열린구간에서도 정칙함수의 값과 같을 수 없습니다. 있다면 복소 미분의 (6)에 의해 $|x|$가 $0$에서 미분가능해야 하는데 그렇지 않기 때문입니다. (1)에서 고를 수 있는 것은 구간 $I_0$이고, 중심 $c$는 결론이 정합니다.
:::

## 확인 질문

:::check[실함수의 원시함수가 초등함수이면 이어진 정칙함수는 영역 전체에서 초등함수인 원시함수를 갖는가?]
(3)은 거기까지 말하지 않습니다. $f(x) = \dfrac{1}{x}$은 $\{x : 0 < x\}$에서 초등함수인 원시함수 $\ln x$를 갖고, $\mathbb{C} - \{0\}$ 위의 정칙함수 $\dfrac{1}{z}$로 이어집니다. 그러나 $\dfrac{1}{z}$은 $\mathbb{C} - \{0\}$ 전체에서는 원시함수를 갖지 않습니다. (3)이 주는 것은 작은 원판에서의 원시함수입니다.
:::

:::check[귀납 가정을 마지막 항 하나의 확장만 있다고 약하게 두면 어디에서 막히는가?]
$g_k = g_i + g_j$에서 막힙니다. $g_i$를 확장하는 원판과 $g_j$를 확장하는 원판이 따로 있으면 두 원판이 만나지 않을 수 있습니다. 모든 구간 $I_0$에 대한 주장으로 두고 앞의 항을 한꺼번에 확장하면 두 확장이 같은 원판에 있습니다.
:::
