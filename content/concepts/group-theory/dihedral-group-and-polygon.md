---
title: 이면체군과 정다각형의 변
title_en: The Dihedral Group and the Edges of a Polygon
aliases: [정다각형의 대칭, 변을 보존하는 치환, symmetries of a regular polygon]
kind: theorem
field: group-theory
msc: ["20"]
level: undergrad
summary: "n ≥ 3 일 때 법 n의 정수를 꼭짓점, {x, x + [1]} 꼴의 집합을 변으로 보면, 변을 모두 변으로 보내는 꼭짓점의 치환은 정확히 이면체군 D_n의 원소이고, D_n의 원소는 [0]과 [1]의 상으로 하나로 정해진다."
requires: [set, function, injective-surjective-bijective, mathematical-induction, well-ordering-principle, even-and-odd, congruence-modulo-n, integers-modulo-n, number-groups, group-basic-properties, symmetric-group, dihedral-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "5.2절 Dihedral Groups, 첫 문단(p.65), Theorem 5.21 의 증명(p.67); 3.1절 Symmetries(p.31, p.33); 3.5절 Exercises, 연습문제 5(p.41)"
    checked: original
    note: "출처 3.1절은 도형의 대칭(symmetry)을 '변과 꼭짓점의 배치와 거리, 각을 보존하는 재배열'로, 강체 운동을 대칭을 보존하는 평면에서 평면으로의 사상으로 말한다(p.31). 5.2절의 첫 문단(p.65)은 '꼭짓점 1 을 보낼 곳이 n 가지이고, 꼭짓점 1 을 k 로 보내면 꼭짓점 2 는 k + 1 이나 k − 1 로 가야 하므로 강체 운동은 2n 개'라고 세고, Theorem 5.21 의 증명(p.67)은 같은 관찰에서 강체 운동 t 가 r^k 이거나 r^k s 라고 결론짓는다. 강체 운동이 두 꼭짓점의 상으로 정해진다는 것은 두 곳 모두 증명 없이 쓴다. 이 항목은 거리와 각을 쓰지 않고, 출처의 '변과 꼭짓점의 배치를 보존한다'를 꼭짓점의 치환이 변을 변으로 보낸다는 조건으로 정의해, 그런 치환이 정확히 dihedral-group 의 D_n 의 원소이고((2)) D_n 의 원소가 [0], [1] 의 상으로 정해진다는 것((3))을 증명한다. (3)이 출처 p.65 의 셈 '첫 꼭짓점 n 가지, 둘째 꼭짓점 두 가지'에 해당한다. (2)의 ⇒ 방향은 출처 p.67 의 'If the second vertex is replaced by k + 1, then t = r^k' 에 해당하는 단계를 꼭짓점을 차례로 따라가는 귀납으로 쓴 것이다. 반례 'D₄에 들지 않는 ℤ₄ 위의 치환'은 출처 연습문제 3.5.5(p.41, '정사각형의 꼭짓점을 치환하는 방법은 몇 가지인가? 모든 치환이 정사각형의 대칭인가?')와 같은 물음이다. 예시 'n = 3에서 변을 변으로 보내는 치환'은 출처 3.1절(p.33)의 '정삼각형의 꼭짓점의 모든 치환이 대칭을 준다'와 같은 사실을 이 항목의 뜻으로 본 것이다. 예시 '꼭짓점 둘의 상으로 정해지는 D₅의 원소'는 출처 연습문제 5.4.14(p.72, D_5 의 원소를 순환 표기로 적기)와 같은 군의 원소를 다룬다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(D₄ 의 위수 2 원소 셈, 짝수 n 의 반사 이름, 틀린 부정 주장 넷을 자기 검토가 고침). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n \ge 3$인 자연수 $n$에 대하여 $\mathbb{Z}_n$, $[c]$, 덧셈 표기, $S_{\mathbb{Z}_n}$, $r$, $s$, $D_n$은 [[dihedral-group|이면체군]]의 것이다. 이 항목에서는 $\mathbb{Z}_n$의 원소를 **꼭짓점**(vertex)이라 하고,
$$E = \{\{x, x + [1]\} : x \in \mathbb{Z}_n\}$$
의 원소를 **변**(edge)이라 한다. $\sigma \in S_{\mathbb{Z}_n}$이 **변을 변으로 보낸다**는 것은 정확히 모든 $x \in \mathbb{Z}_n$에서 $\{\sigma(x), \sigma(x + [1])\} \in E$일 때이다.

1. (이웃한 꼭짓점) $x, y \in \mathbb{Z}_n$에 대하여 $\{x, y\} \in E$인 것은 정확히 $y = x + [1]$이거나 $y = x - [1]$일 때이다. 또 세 꼭짓점 $x$, $x + [1]$, $x - [1]$은 서로 다르다.
2. (판정) $\sigma \in S_{\mathbb{Z}_n}$이 변을 변으로 보내는 것은 정확히 $\sigma \in D_n$일 때이다.
3. (두 꼭짓점의 상) $a \in \mathbb{Z}_n$이고 $b$가 $a + [1]$이거나 $a - [1]$이면, $\sigma([0]) = a$이고 $\sigma([1]) = b$인 $\sigma \in D_n$이 정확히 하나 있다. 더 자세히, $a = [m]$이면 $b = a + [1]$일 때 그 원소는 $r^m$이고 $b = a - [1]$일 때 $r^m s$이다. 따라서 $\sigma, \tau \in D_n$이 $\sigma([0]) = \tau([0])$, $\sigma([1]) = \tau([1])$을 만족하면 $\sigma = \tau$이다.
:::

:::english
For a natural number $n \ge 3$, let $\mathbb{Z}_n$, $[c]$, the additive notation, $S_{\mathbb{Z}_n}$, $r$, $s$ and $D_n$ be as in the entry on the dihedral group. In this entry the elements of $\mathbb{Z}_n$ are called **vertices**, and the elements of
$$E = \{\{x, x + [1]\} : x \in \mathbb{Z}_n\}$$
are called **edges**. We say that $\sigma \in S_{\mathbb{Z}_n}$ **sends edges to edges** exactly when $\{\sigma(x), \sigma(x + [1])\} \in E$ for every $x \in \mathbb{Z}_n$.

1. (Adjacent vertices) For $x, y \in \mathbb{Z}_n$, $\{x, y\} \in E$ exactly when $y = x + [1]$ or $y = x - [1]$. Moreover the three vertices $x$, $x + [1]$ and $x - [1]$ are distinct.
2. (Criterion) $\sigma \in S_{\mathbb{Z}_n}$ sends edges to edges exactly when $\sigma \in D_n$.
3. (Images of two vertices) If $a \in \mathbb{Z}_n$ and $b$ is $a + [1]$ or $a - [1]$, there is exactly one $\sigma \in D_n$ with $\sigma([0]) = a$ and $\sigma([1]) = b$. More precisely, if $a = [m]$, this element is $r^m$ when $b = a + [1]$ and $r^m s$ when $b = a - [1]$. Hence if $\sigma, \tau \in D_n$ satisfy $\sigma([0]) = \tau([0])$ and $\sigma([1]) = \tau([1])$, then $\sigma = \tau$.
:::

## 직관

구슬 $n$개를 둥글게 꿴 팔찌를 생각해 봅시다. 구슬이 꼭짓점이고, 바로 이웃한 두 구슬의 쌍이 변입니다. 팔찌를 돌리거나 뒤집어 놓으면 구슬의 자리는 바뀌어도 "누구와 누가 이웃인가"는 그대로입니다. (2)는 거꾸로, 이웃 관계를 지키는 구슬의 재배치는 돌리기와 뒤집기뿐이라는 것입니다. 비유에서 정의와 맞아떨어지는 것은 이웃 관계 하나이고, 팔찌의 모양이나 구슬 사이의 거리는 정의에 들어 있지 않습니다.

이웃을 지키는 재배치는 구슬 하나가 간 곳과 그 이웃이 간 곳으로 정해집니다. 구슬 $[0]$이 $a$로 가고 구슬 $[1]$이 $a$의 이웃으로 가면, 구슬 $[2]$는 $[1]$이 간 곳의 이웃 가운데 $[0]$이 차지하지 않은 쪽으로 갈 수밖에 없고, 이렇게 한 바퀴를 돌면 모든 구슬의 자리가 정해집니다. $a$는 $n$가지, 이웃은 두 가지이므로 이런 재배치는 $2n$개입니다.

## 증명

:::idea
$\sigma$가 변을 변으로 보내면 $\sigma([j+2])$는 $\sigma([j+1])$의 두 이웃 가운데 하나이고, 단사이므로 이미 $\sigma([j])$가 차지한 쪽은 아니다. 그래서 $\sigma([0])$과 $\sigma([1])$이 정해지면 $j$에 대한 귀납으로 모든 $\sigma([j])$가 정해진다.
:::

:::hint
(1)에서는 두 원소의 집합 $\{x, y\}$가 $\{z, z + [1]\}$과 같을 때 $x = z$인 경우와 $x = z + [1]$인 경우로 나눈다.
:::

:::hint
(2)의 ⇒ 방향에서 $\sigma([1]) = \sigma([0]) + [\varepsilon]$인 $\varepsilon \in \{1, -1\}$을 잡고, $\sigma([j]) = \sigma([0]) + [\varepsilon j]$를 $j$와 $j + 1$에 대해 함께 귀납한다.
:::

:::proof
정수의 계산과 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓰고, $\mathbb{Z}_n$의 계산은 [[dihedral-group|이면체군]]의 (1)을 쓴다. 특히 그 (1)에 의해 $[1] \ne [-1]$이다. 또 $[1] \ne [0]$이다. $n \ge 3$이므로 [[well-ordering-principle|정렬 원리]]의 (Z7)에 의해 $0 < 1 \le n - 1$이고, [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $[0] \ne [1]$이다. $[-1] = [0]$이면 양변에 $[1]$을 더해 $[0] = [1]$이 되므로 $[-1] \ne [0]$이다.

**(1)** *세 꼭짓점이 다르다.* $x + [1] = x - [1]$이면 [[group-basic-properties|군의 기본 성질]]의 (7)로 $x$를 소거해 $[1] = -[1] = [-1]$이 되어 모순이다. $x + [1] = x$이면 같은 소거로 $[1] = [0]$, $x - [1] = x$이면 $[-1] = [0]$이 되어 모순이다.

*⇐.* $y = x + [1]$이면 $\{x, y\} = \{x, x + [1]\} \in E$이다. $y = x - [1]$이면 $z = x - [1]$로 두어 $z + [1] = x$이므로 $\{x, y\} = \{z + [1], z\} = \{z, z + [1]\} \in E$이다.

*⇒.* $\{x, y\} \in E$이면 $\{x, y\} = \{z, z + [1]\}$인 $z \in \mathbb{Z}_n$이 있다. $x \in \{z, z + [1]\}$이므로 $x = z$이거나 $x = z + [1]$이다.

- $x = z$이면 $z + [1] \in \{x, y\}$이고 위에서 $z + [1] \ne z = x$이므로 $z + [1] = y$, 곧 $y = x + [1]$이다.
- $x = z + [1]$이면 $z \in \{x, y\}$이고 $z \ne z + [1] = x$이므로 $z = y$이다. $z = x - [1]$이므로 $y = x - [1]$이다.

**(2)** *⇐.* $\sigma \in D_n$이라 하자. 이면체군의 (2)에 의해 어떤 정수 $k$에서 $\sigma = r^k$이거나 $\sigma = r^k s$이다. $x \in \mathbb{Z}_n$이면 $x = [c]$인 정수 $c$가 있다. $\sigma = r^k$이면 $\sigma(x) = [c + k]$이고 $\sigma(x + [1]) = \sigma([c + 1]) = [c + 1 + k] = \sigma(x) + [1]$이므로 (1)에 의해 $\{\sigma(x), \sigma(x + [1])\} \in E$이다. $\sigma = r^k s$이면 $\sigma(x) = [k - c]$이고 $\sigma(x + [1]) = [k - c - 1] = \sigma(x) - [1]$이므로 (1)에 의해 $\{\sigma(x), \sigma(x + [1])\} \in E$이다. 따라서 $\sigma$는 변을 변으로 보낸다.

*⇒.* $\sigma \in S_{\mathbb{Z}_n}$이 변을 변으로 보낸다고 하자. $\sigma([0]) = [m]$인 정수 $m$이 있다. 가정을 $x = [0]$에 쓰면 $\{\sigma([0]), \sigma([1])\} \in E$이므로 (1)에 의해 $\sigma([1]) = [m] + [1] = [m + 1]$이거나 $\sigma([1]) = [m] - [1] = [m - 1]$이다. 앞의 경우 $\varepsilon = 1$, 뒤의 경우 $\varepsilon = -1$로 두면 $\sigma([1]) = [m + \varepsilon]$이다.

$0$ 이상인 정수 $j$에 대한 명제 $Q_j$를 "$\sigma([j]) = [m + \varepsilon j]$이고 $\sigma([j + 1]) = [m + \varepsilon(j + 1)]$"로 두고 [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 모든 $j \ge 0$에서 $Q_j$를 보인다. $Q_0$은 위의 두 식이다. $Q_j$를 가정하자. 가정을 $x = [j + 1]$에 쓰면 $\{\sigma([j + 1]), \sigma([j + 2])\} \in E$이므로 (1)에 의해 $\sigma([j + 2])$는 $\sigma([j + 1]) + [1]$이거나 $\sigma([j + 1]) - [1]$이다. $\varepsilon$은 $1$이거나 $-1$이므로 이 두 후보는 $\sigma([j + 1]) + [\varepsilon]$과 $\sigma([j + 1]) - [\varepsilon]$이다. 그런데
$$\begin{aligned} &\sigma([j + 1]) - [\varepsilon] \\ &\quad = [m + \varepsilon(j + 1) - \varepsilon] \\ &\quad = [m + \varepsilon j] = \sigma([j]) \end{aligned}$$
이고, $[j + 2] \ne [j]$이다($[j + 2] = [j]$이면 $[j]$를 소거해 $[2] = [0]$이 되어 이면체군의 (1)에 어긋난다). $\sigma$는 [[injective-surjective-bijective|단사]]이므로 $\sigma([j + 2]) \ne \sigma([j])$이고, 따라서 $\sigma([j + 2]) = \sigma([j + 1]) + [\varepsilon] = [m + \varepsilon(j + 2)]$이다. 이것과 $Q_j$의 둘째 식이 $Q_{j+1}$이다.

이제 $c$를 정수라 하자. 법 $n$의 정수의 (1)에 의해 $[c] = [j]$인 정수 $j$가 $0 \le j \le n - 1$에서 있다. 이면체군의 (1)에 의해 $c \equiv j \pmod n$, 곧 $c - j = nt$인 정수 $t$가 있고, $(m + \varepsilon c) - (m + \varepsilon j) = n(\varepsilon t)$이므로 $m + \varepsilon c \equiv m + \varepsilon j \pmod n$이다. 따라서 $Q_j$에 의해 $\sigma([c]) = \sigma([j]) = [m + \varepsilon j] = [m + \varepsilon c]$이다. $\varepsilon = 1$이면 모든 정수 $c$에서 $\sigma([c]) = [c + m]$이고, $\varepsilon = -1$이면 모든 정수 $c$에서 $\sigma([c]) = [m - c]$이다. $\sigma \in S_{\mathbb{Z}_n}$이므로 $D_n$의 정의에 의해 $\sigma \in D_n$이다.

**(3)** $a = [m]$이라 하자. 이면체군의 (2)에 의해 $r^m([0]) = [m] = a$, $r^m([1]) = [m + 1] = a + [1]$이고 $(r^m s)([0]) = [m] = a$, $(r^m s)([1]) = [m - 1] = a - [1]$이다. 따라서 $b = a + [1]$이면 $r^m$이, $b = a - [1]$이면 $r^m s$가 조건을 만족한다.

유일성을 보인다. $\sigma \in D_n$이 $\sigma([0]) = a$, $\sigma([1]) = b$를 만족한다고 하자. 이면체군의 (2)에 의해 어떤 정수 $k$에서 $\sigma = r^k$이거나 $\sigma = r^k s$이다. 어느 경우든 $\sigma([0]) = [k]$이므로 $[k] = a = [m]$, 곧 $k \equiv m \pmod n$이다. $\sigma = r^k$이면 이면체군의 (3)에 의해 $\sigma = r^m$이고 $b = \sigma([1]) = a + [1]$이다. $\sigma = r^k s$이면 이면체군의 (3)에 의해 $\sigma = r^m s$이고 $b = a - [1]$이다. (1)에 의해 $a + [1] \ne a - [1]$이므로, $b = a + [1]$이면 $\sigma = r^m$이고 $b = a - [1]$이면 $\sigma = r^m s$이다. 곧 조건을 만족하는 원소는 하나뿐이다.

끝으로 $\sigma, \tau \in D_n$이 $\sigma([0]) = \tau([0]) = a$, $\sigma([1]) = \tau([1]) = b$를 만족한다고 하자. (2)에 의해 $\sigma$는 변을 변으로 보내므로 $\{a, b\} \in E$이고, (1)에 의해 $b$는 $a + [1]$이거나 $a - [1]$이다. 위의 유일성에 의해 $\sigma = \tau$이다.
:::

## 예시와 반례

:::example[n = 3에서 변을 변으로 보내는 치환]
$n = 3$이면 $E = \{\{[0], [1]\}, \{[1], [2]\}, \{[2], [0]\}\}$입니다. $\mathbb{Z}_3 = \{[0], [1], [2]\}$의 서로 다른 두 원소로 된 부분집합은 이 세 개뿐이므로, $E$는 그런 부분집합 전체입니다. $\sigma \in S_{\mathbb{Z}_3}$이면 $\sigma$가 단사이므로 $\sigma(x) \ne \sigma(x + [1])$이고, 따라서 $\{\sigma(x), \sigma(x + [1])\}$는 늘 변입니다. 곧 $S_{\mathbb{Z}_3}$의 모든 원소가 변을 변으로 보내고, (2)에 의해 $D_3 = S_{\mathbb{Z}_3}$입니다.
:::

:::example[꼭짓점 둘의 상으로 정해지는 D₅의 원소]
$n = 5$에서 $\sigma([0]) = [3]$, $\sigma([1]) = [2]$인 $\sigma \in D_5$를 찾아봅시다. $[2] = [3] - [1]$이므로 (3)에 의해 $\sigma = r^3 s$이고, 이면체군의 (2)에 의해 $\sigma([c]) = [3 - c]$입니다. 곧 $\sigma$는 $[0], [1], [2], [3], [4]$를 차례로 $[3], [2], [1], [0], [-1] = [4]$로 보냅니다. 두 꼭짓점의 상만 정했는데 나머지 세 꼭짓점의 상이 모두 정해졌습니다.
:::

:::counterexample[D₄에 들지 않는 ℤ₄ 위의 치환]
$n = 4$에서 $[0]$과 $[1]$을 맞바꾸고 $[2]$, $[3]$은 그대로 두는 치환 $\sigma$를 봅시다. 변 $\{[0], [1]\}$은 $\{[1], [0]\}$으로 가서 변이지만, 변 $\{[1], [2]\}$는 $\{[0], [2]\}$로 갑니다. $[0]$의 이웃은 (1)에 의해 $[1]$과 $[-1] = [3]$뿐이므로 $\{[0], [2]\}$는 변이 아닙니다. 따라서 $\sigma$는 변을 변으로 보내지 않고, (2)에 의해 $\sigma \notin D_4$입니다. $S_{\mathbb{Z}_4}$의 원소는 $24$개이고 그 가운데 $D_4$의 원소는 $8$개뿐입니다.
:::

## 확인 질문

:::check[$n = 6$에서 $\sigma([c]) = [5c]$인 함수는 변을 변으로 보내는가?]
보냅니다. 모든 정수 $c$에서 $5c - (-c) = 6c$이므로 $5c \equiv -c \pmod 6$이고, $\sigma([c]) = [-c] = s([c])$입니다. 곧 $\sigma = s \in D_6$이므로 (2)에 의해 변을 변으로 보냅니다. 직접 보아도 $\sigma([c + 1]) = [-c - 1] = \sigma([c]) - [1]$입니다.
:::

:::check[$n = 5$에서 $\sigma([c]) = [2c]$인 $\sigma$는 $D_5$의 원소인가?]
아닙니다. $\sigma$는 $[0], [1], [2], [3], [4]$를 $[0], [2], [4], [1], [3]$으로 보내므로 $S_{\mathbb{Z}_5}$의 원소입니다. 그런데 변 $\{[0], [1]\}$의 상은 $\{[0], [2]\}$이고, $[0]$의 이웃은 (1)에 의해 $[1]$과 $[4]$뿐이므로 이것은 변이 아닙니다. 따라서 (2)에 의해 $\sigma \notin D_5$입니다.
:::
