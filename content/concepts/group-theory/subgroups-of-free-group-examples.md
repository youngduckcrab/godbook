---
title: 랭크 2 인 자유군의 부분군의 예
title_en: Examples of Subgroups of a Free Group of Rank Two
aliases: [자유군의 지표 2 인 부분군, 자유군의 지표 3 인 부분군, 슈라이어 대표계로 구한 자유 기저, index two subgroups of the free group on two generators]
kind: proposition
field: group-theory
msc: ["20E05", "20E07"]
level: undergrad
summary: 글자가 둘인 자유군에서 부분군 여섯의 슈라이어 대표계와 자유 기저를 구한다. 지표가 2인 부분군은 정확히 셋이고 모두 정규부분군이다. 지표가 3인 부분군에는 정규부분군인 것과 아닌 것이 있다. y의 지수의 합이 0인 원소 전체는 자유 기저가 무한집합인 부분군이다.
requires: [set, subset, injective-surjective-bijective, finite-set, even-and-odd, integers-modulo-n, group, subgroup, number-groups, group-homomorphism, homomorphism-kernel-and-image, normal-subgroup, index-two-subgroup-is-normal, symmetric-group, group-action, stabilizer-and-fixed-points, left-coset, lagrange-theorem, subgroup-generated-by-a-subset, word-and-reduced-word, free-group, universal-property-of-free-groups, free-basis-of-a-group, rank-of-a-free-group, schreier-transversal, nielsen-schreier-theorem, schreier-index-formula]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절, Example 7.16 과 Exercise 7.17, p. 24–25"
    checked: original
    note: "Example 7.16 의 첫 예 H = ⟨a², ab, b²⟩ 는 (1)의 H₃ 과 같은 부분군이다. 출처는 지표가 2 라서 정규부분군이라는 것과 랭크가 3 이라는 것을 적는다. Exercise 7.17 의 H = ⟨a², b², aba⁻¹, bab⁻¹⟩ 는 지표가 3 인 부분군으로, 잉여류 위의 두 글자의 움직임을 그리라는 문제이다. a, b 를 x, y 로 바꾸면 반례 '$C$를 켤레한 것은 $C$와 다르다'의 xCx⁻¹ 이다. (3)의 부분군도 두 글자가 잉여류를 둘씩 맞바꾸는 같은 종류의 예이다. 출처는 오른쪽 잉여류를 쓴다."
  - ref: niu-finitely-generated-free-groups
    loc: "Theorem 5 와 그 증명, p. 5–6; Theorem 6 의 증명, p. 6–7"
    checked: original
    note: "Theorem 5 는 F₂ 의 지표가 3 인 부분군을 모두 적고 저마다 자유 생성원을 적으라는 문제이다. 출처는 피복 공간의 그림으로 답하고 생성원의 목록은 글로 적지 않는다. (2)와 (3)은 지표가 3 인 부분군 가운데 둘의 자유 기저를 적은 것이다."
  - ref: kapovich-myasnikov-stallings-foldings
    loc: "Lemma 6.1 과 Figure 5, p. 12–13; Figure 7, p. 23"
    checked: original
    note: "출처는 부분군의 그래프에서 생성나무를 하나 잡고 나무 밖의 변마다 자유 기저의 원소를 읽는 방법을 그림으로 보인다. Figure 7 은 F(a, b) 의 지표가 유한한 부분군의 자유 기저를 적는다. 이 항목은 같은 계산을 대표계와 쌍의 표로 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
자유군 $F(S)$는 [[free-group|자유군]], 자유 기저와 랭크는 [[free-basis-of-a-group|자유 기저]]와 [[rank-of-a-free-group|자유군의 랭크]]의 것이고, 슈라이어 대표계 $T$와 $\operatorname{rep}_T(g)$는 [[schreier-transversal|슈라이어 대표계]], $\gamma(s, t) = \operatorname{rep}_T(st)^{-1}st$는 [[nielsen-schreier-theorem|닐센–슈라이어 정리]]의 것이다. 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이다.

$x \ne y$이고 $F = F(\{x, y\})$라 하자. $\sigma_x, \sigma_y : F \to (\mathbb{Z}, +)$를
$$
\begin{gathered}
\sigma_x(x) = 1, \quad \sigma_x(y) = 0, \\
\sigma_y(x) = 0, \quad \sigma_y(y) = 1
\end{gathered}
$$
인 준동형이라 하자([[universal-property-of-free-groups|자유군의 보편 성질]]의 (1)). $\sigma_x(g)$는 $g$를 $x$, $y$와 그 역원의 곱으로 쓸 때 $x$의 지수의 합이고, $\sigma_y(g)$는 $y$의 지수의 합이다. $\sigma_x$, $\sigma_y$는 이 항목에서 쓰는 이름이다.

1. (지표가 $2$인 부분군) $F$의 지표가 $2$인 부분군은 정확히 다음 셋이고, 셋은 서로 다르다.
   $$
   \begin{aligned}
   H_1 &= \{g \in F : \sigma_x(g)\text{는 짝수}\}, \\
   H_2 &= \{g \in F : \sigma_y(g)\text{는 짝수}\}, \\
   H_3 &= \{g \in F : \sigma_x(g) + \sigma_y(g) \\
   &\qquad\qquad \text{는 짝수}\}
   \end{aligned}
   $$
   셋은 모두 $F$의 정규부분군이고 랭크가 $3$인 자유군이다. 자유 기저는 차례로 $\{x^2, y, x^{-1}yx\}$, $\{y^2, x, y^{-1}xy\}$, $\{x^2, yx, x^{-1}y\}$이다.
2. (지표가 $3$인 정규부분군) $B = \{g \in F : \sigma_x(g)\text{는 } 3\text{의 배수}\}$는 $F$의 지표가 $3$인 정규부분군이다. $\{\varepsilon, x, x^{-1}\}$은 $B$의 슈라이어 대표계이고, $\{x^3, y, x^{-1}yx, xyx^{-1}\}$은 $B$의 자유 기저이다.
3. (지표가 $3$이고 정규부분군이 아닌 부분군) $\theta : F \to S_3$을, $\theta(x)$는 $1$과 $2$를 맞바꾸고 $3$을 고정하며 $\theta(y)$는 $2$와 $3$을 맞바꾸고 $1$을 고정하는 준동형이라 하자. $C = \{g \in F : \theta(g)(1) = 1\}$은 $F$의 지표가 $3$인 부분군이고 정규부분군이 아니다. $\{\varepsilon, x, yx\}$는 $C$의 슈라이어 대표계이고,
   $$
   \{x^2,\ y,\ x^{-1}y^2x,\ x^{-1}y^{-1}xyx\}
   $$
   는 $C$의 자유 기저이다.
4. (자유 기저가 무한집합인 부분군) $D = \{g \in F : \sigma_y(g) = 0\}$은 $F$의 정규부분군이고 지표가 무한하다. $\{y^n : n \in \mathbb{Z}\}$은 $D$의 슈라이어 대표계이다. 정수 $n$에서의 값이 $y^nxy^{-n}$인 함수 $\mathbb{Z} \to D$는 단사이고 그 상 $\{y^nxy^{-n} : n \in \mathbb{Z}\}$은 $D$의 자유 기저이다. 따라서 $D$는 랭크가 유한하지 않은 자유군이고, 유한집합으로 생성되지 않는다.
:::

:::english
Free groups, free bases, rank, Schreier transversals, $\operatorname{rep}_T(g)$, $\gamma(s, t) = \operatorname{rep}_T(st)^{-1}st$ and index are as in the corresponding entries.

Let $x \ne y$ and $F = F(\{x, y\})$. Let $\sigma_x, \sigma_y : F \to (\mathbb{Z}, +)$ be the homomorphisms with $\sigma_x(x) = 1$, $\sigma_x(y) = 0$, $\sigma_y(x) = 0$, $\sigma_y(y) = 1$. Thus $\sigma_x(g)$ is the exponent sum of $x$ and $\sigma_y(g)$ the exponent sum of $y$ when $g$ is written as a product of $x$, $y$ and their inverses.

(1) The subgroups of index $2$ in $F$ are exactly the three distinct subgroups $H_1 = \{g : \sigma_x(g) \text{ even}\}$, $H_2 = \{g : \sigma_y(g) \text{ even}\}$, $H_3 = \{g : \sigma_x(g) + \sigma_y(g) \text{ even}\}$. All three are normal in $F$ and are free of rank $3$, with free bases $\{x^2, y, x^{-1}yx\}$, $\{y^2, x, y^{-1}xy\}$ and $\{x^2, yx, x^{-1}y\}$ respectively.

(2) $B = \{g : \sigma_x(g) \text{ is a multiple of } 3\}$ is a normal subgroup of index $3$. The set $\{\varepsilon, x, x^{-1}\}$ is a Schreier transversal of $B$ and $\{x^3, y, x^{-1}yx, xyx^{-1}\}$ is a free basis of $B$.

(3) Let $\theta : F \to S_3$ be the homomorphism for which $\theta(x)$ interchanges $1$ and $2$ and fixes $3$, and $\theta(y)$ interchanges $2$ and $3$ and fixes $1$. Then $C = \{g : \theta(g)(1) = 1\}$ is a subgroup of index $3$ that is not normal. The set $\{\varepsilon, x, yx\}$ is a Schreier transversal of $C$ and $\{x^2, y, x^{-1}y^2x, x^{-1}y^{-1}xyx\}$ is a free basis of $C$.

(4) $D = \{g : \sigma_y(g) = 0\}$ is a normal subgroup of infinite index. The set $\{y^n : n \in \mathbb{Z}\}$ is a Schreier transversal of $D$. The function $\mathbb{Z} \to D$ with value $y^nxy^{-n}$ at $n$ is injective, and its image is a free basis of $D$. Hence $D$ is a free group of infinite rank and is not generated by a finite set.
:::

## 직관

[[nielsen-schreier-theorem|닐센–슈라이어 정리]]를 실제로 쓰는 순서는 늘 같습니다. 잉여류를 구별하는 꼬리표를 정하고, 꼬리표마다 짧은 낱말을 하나씩 뽑아 뒷부분에 닫힌 집합 $T$를 만들고, 쌍 $(s, t)$마다 $st$의 꼬리표를 읽어 대표를 찾습니다. $st$가 대표 자신이면 버리고, 아니면 $\gamma(s, t)$를 적습니다.

(1)과 (2)의 꼬리표는 지수의 합의 나머지이고, (3)의 꼬리표는 점 $1$이 옮겨 간 자리이며, (4)의 꼬리표는 $y$의 지수의 합 그대로입니다. 지표가 유한하면 표가 유한하고, (4)에서는 표가 한없이 길어져 자유 기저도 무한집합이 됩니다.

(4)의 부분군은 글자가 둘뿐인 군 안에 있으면서 글자가 무한히 많은 자유군처럼 움직입니다. $x$를 $y$로 $n$번 켤레한 $y^nxy^{-n}$들이 서로 아무 관계도 없는 글자 노릇을 하기 때문입니다.

## 증명

:::idea
$gH$를 구별하는 함수를 찾아 대표계를 확인하고, 쌍 $(s, t)$의 표를 만들어 닐센–슈라이어 정리의 (1)을 쓴다.
:::

:::hint
지표가 $2$인 부분군 $H$에서, $H$의 원소에 $1$, 나머지에 $-1$을 대응시키는 함수가 준동형임을 보이면 $x$와 $y$의 값만 보면 된다.
:::

:::hint
(3)의 왼쪽 잉여류 $gC$는 점 $\theta(g)(1)$로 구별된다.
:::

:::proof
"대표계의 ($n$)"은 [[schreier-transversal|슈라이어 대표계]], "닐센–슈라이어의 ($n$)"은 [[nielsen-schreier-theorem|닐센–슈라이어 정리]]의 번호이다.

**꼬리표.** $H$가 $F$의 부분군이고 $c$가 $F$에서 어떤 집합으로의 함수이며, 모든 $g, g' \in F$에서 $c(g) = c(g')$인 것이 $gH = g'H$인 것과 같다고 하자. 그러면 $gH$를 $c(g)$로 보내는 것은 $F/H$에서 $c(F)$로의 전단사이다. 또 $T \subseteq F$이고 $c$를 $T$로 제한한 것이 $c(F)$로의 전단사이면 $T$는 $H$의 왼쪽 대표계이고, $\operatorname{rep}_T(g)$는 $c(t) = c(g)$인 하나뿐인 $t \in T$이다.

아래에서 쓰는 $T$의 원소가 줄인 낱말이고 첫 글자를 뗀 것이 다시 $T$에 있다는 것은 표를 보면 바로 확인된다. 대표계의 (2)의 (i)에 의해 $T$는 뒷부분에 닫혀 있고, 따라서 슈라이어 대표계이다. 표의 마지막 칸이 $\varepsilon$인 쌍이 자명한 쌍이다. 자유 기저는 닐센–슈라이어의 (1)에 의해 나머지 칸의 원소 전체이고, 랭크는 그 칸의 개수이다.

**(1)** *많아야 셋이다.* $H$가 지표가 $2$인 부분군이라 하자. [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 $H$는 정규부분군이고, 그 (1)에 의해 $H$에 속하지 않는 $g$에서 $gH = F - H$이다. $\chi : F \to \{1, -1\}$을 $g \in H$이면 $\chi(g) = 1$, 아니면 $\chi(g) = -1$로 정한다. $\{1, -1\}$은 실수의 곱셈으로 군이다. $\chi$가 준동형임을 보이자. $g, h \in F$라 하자.

- $h \in H$이면 $gh \in H$인 것은 $g \in H$인 것과 같으므로 $\chi(gh) = \chi(g)$이다.
- $h \notin H$이고 $g \in H$이면 $gh \notin H$이다.
- $h \notin H$이고 $g \notin H$이면 $g^{-1} \notin H$이므로 $h \in F - H = g^{-1}H$이고 $gh \in H$이다.

어느 경우든 $\chi(gh) = \chi(g)\chi(h)$이다. 보편 성질의 (1)에 의해 $\chi$는 $(\chi(x), \chi(y))$로 정해진다. $H \ne F$이므로 $\chi$는 자명한 준동형이 아니고, $(\chi(x), \chi(y))$는 $(-1, 1)$, $(1, -1)$, $(-1, -1)$ 가운데 하나이다. $g \in F$에서 $(-1)^{\sigma_x(g)}$, $(-1)^{\sigma_y(g)}$, $(-1)^{\sigma_x(g) + \sigma_y(g)}$를 값으로 갖는 함수는 준동형이고 $x$, $y$에서의 값이 차례로 이 셋이므로, $\chi$는 그 가운데 하나이고 $H = \{g : \chi(g) = 1\}$은 $H_1$, $H_2$, $H_3$ 가운데 하나이다.

*셋의 지표와 자유 기저.* $H_1$, $H_2$, $H_3$은 방금 적은 세 준동형 $F \to \{1, -1\}$의 핵이므로 정규부분군이다. $gH_i = g'H_i$인 것은 그 준동형의 값이 같은 것과 같고([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (2)), 값은 $1$과 $-1$이 모두 나오므로 지표는 $2$이다. $y \in H_1$, $y \notin H_2$, $y \notin H_3$이고 $x \in H_2$, $x \notin H_3$이므로 셋은 서로 다르다. 그 준동형을 꼬리표로 쓰면 $H_1$과 $H_3$에는 $T = \{\varepsilon, x\}$를 쓸 수 있다. $H_1$의 표는 다음과 같다.

| $(s, t)$ | $\operatorname{rep}_T(st)$ | $\gamma(s, t)$ |
|---|---|---|
| $(x, \varepsilon)$ | $x$ | $\varepsilon$ |
| $(x, x)$ | $\varepsilon$ | $x^2$ |
| $(y, \varepsilon)$ | $\varepsilon$ | $y$ |
| $(y, x)$ | $x$ | $x^{-1}yx$ |

$H_3$의 표는 다음과 같다.

| $(s, t)$ | $\operatorname{rep}_T(st)$ | $\gamma(s, t)$ |
|---|---|---|
| $(x, \varepsilon)$ | $x$ | $\varepsilon$ |
| $(x, x)$ | $\varepsilon$ | $x^2$ |
| $(y, \varepsilon)$ | $x$ | $x^{-1}y$ |
| $(y, x)$ | $\varepsilon$ | $yx$ |

$H_2$의 자유 기저는 $H_1$의 계산에서 $x$와 $y$의 역할을 바꾸어 얻는다. $H_3$은 짝수 길이의 원소 전체이고, 그 자유 기저는 닐센–슈라이어 정리의 확인 질문에서도 구했다.

**(2)** $\sigma_x(g)$의 법 $3$의 동치류 $[\sigma_x(g)] \in \mathbb{Z}_3$을 꼬리표로 쓴다. $g$를 $[\sigma_x(g)]$로 보내는 것은 준동형 $F \to (\mathbb{Z}_3, +)$이고 그 핵이 $B$이므로 $B$는 정규부분군이고 (1)에서처럼 꼬리표의 조건이 성립한다. $\varepsilon$, $x$, $x^{-1}$의 꼬리표는 $[0]$, $[1]$, $[-1]$이고 이것이 $\mathbb{Z}_3$의 원소 전체이다. 따라서 지표는 $3$이고 $T = \{\varepsilon, x, x^{-1}\}$은 $B$의 슈라이어 대표계이다. $[2] = [-1]$이므로 표는 다음과 같다.

| $(s, t)$ | $\operatorname{rep}_T(st)$ | $\gamma(s, t)$ |
|---|---|---|
| $(x, \varepsilon)$ | $x$ | $\varepsilon$ |
| $(x, x)$ | $x^{-1}$ | $x^3$ |
| $(x, x^{-1})$ | $\varepsilon$ | $\varepsilon$ |
| $(y, \varepsilon)$ | $\varepsilon$ | $y$ |
| $(y, x)$ | $x$ | $x^{-1}yx$ |
| $(y, x^{-1})$ | $x^{-1}$ | $xyx^{-1}$ |

**(3)** $F$는 $\{1, 2, 3\}$에 $g \cdot i = \theta(g)(i)$로 작용하고([[group-action|군의 작용]]의 (3)) $C$는 $1$의 안정자이므로 부분군이다. [[stabilizer-and-fixed-points|안정자와 고정점]]의 (2)에 의해 $gC = g'C$인 것은 $g \cdot 1 = g' \cdot 1$인 것과 같으므로 $g \cdot 1$을 꼬리표로 쓸 수 있다. $\varepsilon \cdot 1 = 1$, $x \cdot 1 = 2$, $(yx) \cdot 1 = y \cdot 2 = 3$이므로 지표는 $3$이고 $T = \{\varepsilon, x, yx\}$는 $C$의 슈라이어 대표계이다. 점 $1$, $2$, $3$을 꼬리표로 갖는 대표는 차례로 $\varepsilon$, $x$, $yx$이므로 표는 다음과 같다.

| $(s, t)$ | $(st) \cdot 1$ | $\gamma(s, t)$ |
|---|---|---|
| $(x, \varepsilon)$ | $2$ | $\varepsilon$ |
| $(x, x)$ | $1$ | $x^2$ |
| $(x, yx)$ | $3$ | $x^{-1}y^{-1}xyx$ |
| $(y, \varepsilon)$ | $1$ | $y$ |
| $(y, x)$ | $3$ | $\varepsilon$ |
| $(y, yx)$ | $2$ | $x^{-1}y^2x$ |

$y \in C$이지만 $(xyx^{-1}) \cdot 1 = (xy) \cdot 2 = x \cdot 3 = 3$이므로 $xyx^{-1} \notin C$이다. 따라서 $C$는 정규부분군이 아니다.

**(4)** $D$는 $\sigma_y$의 핵이므로 정규부분군이고, $gD = g'D$인 것은 $\sigma_y(g) = \sigma_y(g')$인 것과 같다. $\sigma_y(y^n) = n$이므로 $\sigma_y$를 꼬리표로 쓰면 $T = \{y^n : n \in \mathbb{Z}\}$은 $D$의 왼쪽 대표계이다. $y^n$은 같은 글자만 늘어선 낱말이므로([[free-group|자유군]]의 (3)의 (iii)) 첫 글자를 떼면 $y^{n-1}$이거나 $y^{n+1}$이고, $T$는 슈라이어 대표계이다. 정수 $n$과 $m$이 다르면 $y^n \ne y^m$이므로 $T$는 무한집합이고 지표는 무한하다.

$yy^n = y^{n+1} \in T$이므로 $(y, y^n)$은 모두 자명한 쌍이다. $\sigma_y(xy^n) = n$이므로 $\operatorname{rep}_T(xy^n) = y^n$이고
$$
\gamma(x, y^n) = y^{-n}xy^n
$$
이다. 이것은 줄인 낱말이고 $\varepsilon$이 아니므로 $(x, y^n)$은 모두 자명하지 않은 쌍이다. 곧 $\mathcal{B}_T = \{(x, y^n) : n \in \mathbb{Z}\}$이다. 닐센–슈라이어의 (1)에 의해 $n$에서의 값이 $y^{-n}xy^n$인 함수 $\mathbb{Z} \to D$는 단사이고 그 상은 $D$의 자유 기저이다. $n$을 $-n$으로 바꾸면 진술의 꼴이 된다. $\mathcal{B}_T$가 무한집합이므로 랭크는 유한하지 않고, 자유군의 랭크의 (4)의 (i)에 의해 $D$는 유한집합으로 생성되지 않는다.
:::

## 예시와 반례

:::example[$H_1$의 원소를 자유 기저로 쓰기]
$g = xyx$는 $\sigma_x(g) = 2$이므로 $H_1$의 원소입니다. 자유 기저의 원소로 쓰면 $xyx = x^2 \cdot x^{-1}yx$입니다. 길이가 $3$인 원소이므로 $H_3$에는 들지 않습니다.
:::

:::example[$D$의 원소를 자유 기저로 쓰기]
$a_n = y^nxy^{-n}$으로 쓰면 $a_0 = x$이고
$$
yxy^{-1}x^{-1} = a_1a_0^{-1}, \quad
yx^2y^{-1} = a_1^2
$$
입니다. $g \in D$의 낱말을 왼쪽부터 읽으면서 지금까지 나온 $y$의 지수의 합 $n$을 적어 두고, $x$를 만날 때마다 $a_n$을, $x^{-1}$을 만날 때마다 $a_n^{-1}$을 적으면 됩니다. 끝에서 지수의 합이 $0$이 되므로 남는 $y$가 없습니다.
:::

:::counterexample[지표가 같고 하나는 정규부분군, 하나는 아닌 $B$와 $C$]
$B$와 $C$는 지표가 $3$이고 랭크가 $4$여서 군으로는 동형입니다. 그런데 $B$는 $F$의 정규부분군이고 $C$는 아닙니다. 부분군을 군으로만 보아서는 $F$ 안에 어떻게 놓여 있는지 알 수 없습니다.
:::

:::counterexample[$C$를 켤레한 것은 $C$와 다르다]
$xCx^{-1}$은 점 $x \cdot 1 = 2$의 안정자입니다. $\theta(y)$는 $2$를 $3$으로 옮기므로 $y \notin xCx^{-1}$이고, $y \in C$이므로 두 부분군은 다릅니다. 지표가 $2$인 부분군에서는 이런 일이 없습니다.
:::

## 확인 질문

:::check[$xy^2x^{-1}$은 $C$의 원소인가? 그렇다면 자유 기저로 어떻게 쓰는가?]
$x^{-1} \cdot 1 = 2$이고 $y$를 두 번 적용하면 $2$로 돌아오며 $x \cdot 2 = 1$이므로 $C$의 원소입니다. $xy^2x^{-1} = x^2 \cdot x^{-1}y^2x \cdot x^{-2}$이므로, $u = x^2$, $v = x^{-1}y^2x$로 두면 $uvu^{-1}$입니다.
:::

:::check[$B$의 자유 기저의 원소가 넷이라는 것을 표를 만들지 않고 알 수 있는가?]
그렇습니다. 지표가 $3$이므로 [[schreier-index-formula|슈라이어 지표 공식]]의 (1)에 의해 랭크는 $1 + 3 \cdot (2 - 1) = 4$입니다. $C$도 같은 까닭으로 랭크가 $4$입니다. $D$는 지표가 무한하므로 이 공식을 쓸 수 없습니다.
:::

:::check[(4)에서 글자를 바꾸어 $\{x^nyx^{-n} : n \in \mathbb{Z}\}$을 생각하면 어떤 부분군의 자유 기저인가?]
$x$와 $y$의 역할을 바꾼 것이므로 $\sigma_x(g) = 0$인 원소 전체의 자유 기저입니다. 이 부분군은 $y$를 원소로 갖고 $x$를 갖지 않으므로 $D$와 다릅니다.
:::
