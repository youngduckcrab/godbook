---
title: 다섯 점과 볼록 사각형
title_en: Five Points and a Convex Quadrilateral
aliases: [볼록 사각형 정리, 다섯 점 정리, 해피 엔딩 문제, happy ending problem, convex quadrilateral among five points]
kind: theorem
field: combinatorics
msc: ["52C10", "05D10"]
level: undergrad
summary: "평면에서 어느 세 점도 한 직선 위에 있지 않은 다섯 점 이상의 유한집합에는 볼록 위치에 있는 네 점이 있다. 네 점으로는 모자란다."
requires: [number-of-elements-is-unique, order-properties-of-reals, compact-space, convex-hull-of-a-set, convex-hull-of-compact-set, extreme-point, krein-milman-theorem-in-rn, convex-position]
proof: full
sources:
  - ref: suk-erdos-szekeres-convex-polygon
    loc: "1 Introduction, p.1"
    checked: original
    note: "출처는 모든 n ≥ 3 에 대하여 볼록 위치에 있는 n 점을 보장하는 가장 작은 개수 ES(n) 을 정하고 ES(n) ≥ 2^{n−2} + 1 이 보여졌다고 적는다. n = 4 이면 이 하한이 5 이다. 다섯 점이면 충분하다는 (1)의 증명과 (2)의 네 점은 이 사이트가 썼다."
  - ref: moshkovitz-shapira-erdos-szekeres
    loc: "1.1 Some historical background, p.2"
    checked: original
    note: "볼록 위치에 있는 n 점을 보장하는 유한한 개수가 있다는 사실이 'Happy Ending Theorem' 이라는 이름을 얻었다고 적는다. 별칭 '해피 엔딩 문제' 는 이 이름에서 온 것이다. 이 항목은 n = 4 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
일반 위치와 볼록 위치는 [[convex-position|일반 위치와 볼록 위치]]의 것이고, 원소의 개수 $|P|$는 [[number-of-elements-is-unique]]의 것이다. 다음이 성립한다.

1. (다섯 점이면 충분하다) $P$가 $\mathbb{R}^2$의 유한 부분집합이고 일반 위치에 있으며 $|P| \ge 5$이면, 볼록 위치에 있고 $|Q| = 4$인 $Q \subseteq P$가 있다.
2. (네 점으로는 모자란다) $\{(-1, -1), (1, -1), (0, 2), (0, 0)\}$은 일반 위치에 있고 원소를 $4$개 갖지만 볼록 위치에 있지 않다. 따라서 이 집합에는 볼록 위치에 있고 원소가 $4$개인 부분집합이 없다.
:::

:::english
General position and convex position are as in the entry on general position and convex position, and the number of elements $|P|$ is as in the entry on the uniqueness of the number of elements. The following hold.

1. (Five points suffice) If $P$ is a finite subset of $\mathbb{R}^2$ in general position with $|P| \ge 5$, then there is $Q \subseteq P$ in convex position with $|Q| = 4$.
2. (Four points do not suffice) The set $\{(-1, -1), (1, -1), (0, 2), (0, 0)\}$ is in general position and has $4$ elements, but it is not in convex position. Hence it has no subset with $4$ elements in convex position.
:::

## 직관

점들을 고무줄로 둘러쌉니다. 고무줄이 네 곳 이상에서 꺾이면 꺾이는 점 가운데 넷을 고르면 됩니다. 세 점이 한 줄로 서지 않으므로 고무줄은 적어도 세 곳에서 꺾입니다. 남는 경우는 정확히 세 곳에서 꺾이는 경우, 곧 삼각형 안에 나머지 점이 모두 들어 있는 경우입니다.

삼각형 안의 두 점 $d$, $e$를 지나는 직선을 긋습니다. 이 직선은 꼭짓점을 지나지 않으므로 세 꼭짓점이 직선의 두 쪽으로 나뉘고, 어느 한쪽에는 꼭짓점이 둘 이상 있습니다. 같은 쪽에 있는 두 꼭짓점과 $d$, $e$가 볼록 사각형을 이룹니다. 그 두 꼭짓점은 큰 삼각형에서도 모서리였으니 사각형에서도 모서리입니다. $d$와 $e$는 다른 두 점이 모두 직선의 한쪽에 있어서 안으로 들어갈 수 없습니다.

안에 점이 하나뿐이면 직선을 그을 두 점이 없습니다. (2)의 예가 바로 그 모양입니다.

## 증명

:::idea
볼록 껍질의 극점이 넷 이상이면 그 가운데 넷을 고른다. 셋이면 안쪽의 두 점을 지나는 직선에 대하여 같은 쪽에 있는 두 극점과 안쪽의 두 점을 고른다.
:::

:::hint
$\operatorname{conv} P$의 극점이 둘 이하이면 $P$의 점들은 어디에 놓입니까? [[krein-milman-theorem-in-rn|크레인–밀만 정리]]를 써 보세요.
:::

:::hint
극점이 $a$, $b$, $c$ 셋이고 $d$, $e$가 $P$의 다른 두 점일 때, 직선 $de$ 위에서 $0$이 되는 일차식 $h$의 $a$, $b$, $c$에서의 부호를 보세요.
:::

:::proof
"볼록 위치의 (n)"은 [[convex-position|일반 위치와 볼록 위치]]의 번호이고, "극점의 (n)"은 [[extreme-point|볼록집합의 극점]]의 번호이다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]을 쓴다.

**(1)의 증명.** $K = \operatorname{conv} P$로 두자. $P$는 [[compact-space]]의 (8)의 (ii)에 의해 콤팩트이고, [[convex-hull-of-compact-set|콤팩트 집합과 열린집합의 볼록 껍질]]의 (1)에 의해 $K$는 콤팩트이며, [[convex-hull-of-a-set|볼록 껍질]]의 (2)의 (i)에 의해 $K$는 볼록이고 $P \subseteq K$이다. $E = \operatorname{ext} K$로 두면 극점의 (5)의 (i)에 의해 $E \subseteq P$이고, [[krein-milman-theorem-in-rn|크레인–밀만 정리]]의 (1)에 의해 $K = \operatorname{conv} E$이다. 따라서 $\operatorname{ext}(\operatorname{conv} E) = \operatorname{ext} K = E$이고, 곧 $E$는 볼록 위치에 있다.

*$|E| \ge 3$이다.* $K \ne \emptyset$이므로 $E \ne \emptyset$이다. $|E| = 1$이면 $K = \operatorname{conv} E$가 한 점 집합이고 $P \subseteq K$이므로 $|P| \le 1$이 되어 어긋난다. $E = \{a, b\}$, $a \ne b$이면 $|P| \ge 5$이므로 $a$, $b$와 다른 $c \in P$가 있고, $c \in \operatorname{conv}\{a, b\}$이므로 볼록 껍질의 (1)의 (ii)에 의해 $c = (1 - t)a + tb$인 실수 $t$가 있다. 볼록 위치의 (1)에 의해 $a$, $b$, $c$가 한 직선 위에 있게 되어 $P$가 일반 위치에 있다는 것에 어긋난다.

*$|E| \ge 4$인 경우.* 원소가 $4$개인 $Q \subseteq E$를 하나 잡는다. 볼록 위치의 (3)에 의해 $Q$는 볼록 위치에 있다.

*$|E| = 3$인 경우.* $|P| \ge 5$이므로 $P - E$에 서로 다른 두 점 $d$, $e$가 있다. $x \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
h(x) &= (e_1 - d_1)(x_2 - d_2) \\
&\quad - (e_2 - d_2)(x_1 - d_1)
\end{aligned}
$$
로 두자. 볼록 위치의 (1)의 (b)에 의해 $h(x) = 0$인 것은 정확히 $d$, $e$, $x$가 한 직선 위에 있을 때이다. $h(d) = h(e) = 0$이고, $P$가 일반 위치에 있으므로 $E$의 세 점에서 $h$의 값은 $0$이 아니다. 그 세 값은 저마다 양수이거나 음수이므로 부호가 같은 두 점 $a, b \in E$, $a \ne b$가 있다. $h$를 $-h$로 바꾸어도 위의 성질은 그대로이므로 $h(a) > 0$, $h(b) > 0$이라 해도 된다.

$h$는 $\alpha x_1 + \beta x_2 + \kappa$($\alpha$, $\beta$, $\kappa$는 실수)의 꼴이다. 그러므로 $p, q, r \in \mathbb{R}^2$이고 $t_1 + t_2 + t_3 = 1$이면
$$
\begin{aligned}
&h(t_1p + t_2q + t_3r) \\
&\quad = t_1h(p) + t_2h(q) + t_3h(r)
\end{aligned}
$$
이다. $\kappa = (t_1 + t_2 + t_3)\kappa$이기 때문이다.

$Q = \{a, b, d, e\}$로 두자. $a, b \in E$, $d, e \notin E$이므로 $|Q| = 4$이다. $Q$가 볼록 위치에 있음을 볼록 위치의 (2)로 보인다.

- $a \notin \operatorname{conv}\{b, d, e\}$이다. $a \in \operatorname{conv}\{b, d, e\}$라 하면 $\{b, d, e\}$ 위의 볼록 계수 $t$에 대하여 $a = t(b)b + t(d)d + t(e)e$이다. 세 계수의 합이 $1$이므로 어느 하나는 양수이고, $a$는 $K$의 극점이며 $b, d, e \in K$이므로 극점의 (3)에 의해 $b$, $d$, $e$ 가운데 하나가 $a$와 같다. 이것은 모순이다.
- 같은 까닭으로 $b \notin \operatorname{conv}\{a, d, e\}$이다.
- $d \notin \operatorname{conv}\{a, b, e\}$이다. $d = t_1a + t_2b + t_3e$이고 $t_1, t_2, t_3 \ge 0$, $t_1 + t_2 + t_3 = 1$이라 하면
  $$
  \begin{aligned}
  0 &= h(d) \\
  &= t_1h(a) + t_2h(b) + t_3h(e) \\
  &= t_1h(a) + t_2h(b)
  \end{aligned}
  $$
  이다. $h(a), h(b) > 0$이고 $t_1, t_2 \ge 0$이므로 $t_1 = t_2 = 0$이고 $t_3 = 1$이다. 따라서 $d = e$가 되어 어긋난다.
- $d$와 $e$를 바꾸면 $e \notin \operatorname{conv}\{a, b, d\}$이다.

**(2)의 증명.** 네 점을 차례로 $a$, $b$, $c$, $o$라 하자. 볼록 위치의 (1)의 (b)에서 양변의 차 $D(p, q, r) = (q_1 - p_1)(r_2 - p_2) - (q_2 - p_2)(r_1 - p_1)$을 계산하면
$$
\begin{gathered}
D(a, b, c) = 6, \\
D(a, b, o) = 2, \\
D(b, c, o) = 2, \\
D(a, c, o) = -2
\end{gathered}
$$
로 모두 $0$이 아니다. 따라서 네 점은 서로 다르고(두 점이 같으면 그 둘을 품는 $D$의 값이 $0$이다) 일반 위치에 있다. 그런데 $\frac{1}{3}a + \frac{1}{3}b + \frac{1}{3}c = (0, 0) = o$이므로 $o \in \operatorname{conv}\{a, b, c\}$이고, 볼록 위치의 (2)에 의해 이 집합은 볼록 위치에 있지 않다. 원소가 $4$개인 부분집합은 이 집합 자신뿐이다.
:::

## 예시와 반례

:::example[삼각형 안에 두 점이 있는 경우]
$P = \{(0, 0), (6, 0), (0, 6), (1, 1), (2, 1)\}$이라 합시다. 볼록 껍질은 처음 세 점을 꼭짓점으로 하는 삼각형입니다. $d = (1, 1)$, $e = (2, 1)$이면 $h(x) = x_2 - 1$이고, $(0, 0)$과 $(6, 0)$에서 $-1$, $(0, 6)$에서 $5$입니다. 부호가 같은 두 꼭짓점은 $(0, 0)$과 $(6, 0)$이고, $\{(0, 0), (6, 0), (1, 1), (2, 1)\}$이 볼록 위치에 있습니다.
:::

:::counterexample[일반 위치라는 가정을 뺀 다섯 점]
$\{(0, 0), (1, 0), (2, 0), (3, 0), (4, 0)\}$에서는 어느 세 점도 볼록 위치에 있지 않습니다. 볼록 위치에 있는 집합은 일반 위치에 있기 때문입니다([[convex-position|일반 위치와 볼록 위치]]의 (4)의 (ii)). 그러므로 볼록 위치에 있는 네 점도 없습니다.
:::

## 역사와 맥락

Moshkovitz 와 Shapira 는 볼록 위치에 있는 $n$점을 보장하는 유한한 개수가 있다는 정리가 뒤에 Happy Ending Theorem 이라 불리게 되었다고 적습니다. 이 항목은 $n = 4$인 경우입니다.

## 확인 질문

:::check[증명에서 E 의 원소가 셋일 때 셋째 극점 c 는 어디에 쓰이는가?]
부호가 같은 두 점을 고를 때만 쓰입니다. 극점이 셋이어서 부호가 같은 둘이 반드시 있습니다. 고른 뒤에는 $c$의 부호가 무엇이든 상관없습니다.
:::

:::check[안쪽의 두 점을 지나는 직선과 반대쪽에 있는 두 꼭짓점을 고르면 어떻게 되는가?]
볼록 위치가 아닐 수 있습니다. 위의 예시에서 $(0, 0)$과 $(0, 6)$을 고르면 $\{(0, 0), (0, 6), (1, 1), (2, 1)\}$인데,
$$
\begin{aligned}
(1, 1) &= \tfrac{5}{12}(0, 0) + \tfrac{1}{12}(0, 6) \\
&\quad + \tfrac{1}{2}(2, 1)
\end{aligned}
$$
이므로 볼록 위치에 있지 않습니다.
:::

:::check[볼록 껍질의 극점이 다섯이면 다섯 점 가운데 어느 네 점을 골라야 하는가?]
아무 네 점이나 됩니다. 이때 다섯 점 전체가 볼록 위치에 있고, 볼록 위치에 있는 집합의 부분집합은 볼록 위치에 있습니다.
:::
