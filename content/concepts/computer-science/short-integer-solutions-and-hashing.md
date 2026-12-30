---
title: 짧은 정수해와 해시 함수
title_en: Short Integer Solutions and Hashing
aliases: [SIS 문제, 짧은 정수해 문제, 격자 해시 함수, 아이타이 해시 함수, short integer solution problem, Ajtai hash function]
kind: theorem
field: computer-science
msc: ["94A60", "11H06"]
level: undergrad
summary: "미지수가 충분히 많으면 연립 합동식 Az ≡ 0 에는 성분이 −1, 0, 1 뿐인 0 이 아닌 해가 있다. 0 과 1 로 된 벡터 x 를 Ax 의 나머지로 보내는 함수에서 값이 같은 두 벡터를 찾는 일은 그런 해를 찾는 일과 같다."
proof: full
requires: [lattices-from-linear-congruences, lll-reduced-basis, pigeonhole-principle]
sources:
  - ref: peikert-lattices-in-cryptography
    loc: "lec12, SIS 문제의 정의와 Collision-Resistant Hashing 절, lec12 - SIS Lattices & Applications.tex:32–39, 75, 136–177; lec11, The SIS Problem 절, lec11 - Worst- to Average-Case Reductions.tex:53–62"
    checked: original
    note: "출처는 A 를 무작위로 고르고, 짧은 해를 찾기 어렵다고 가정하면 값이 같은 두 벡터를 찾기 어렵다는 꼴로 적는다. 이 항목은 어렵다는 말을 쓰지 않고, 값이 같은 두 벡터와 짧은 해를 서로 바꾸는 식만 적는다. 출처의 증명은 두 벡터의 차를 쓰는 것이다. (1)의 b = 1 인 경우와 그 비둘기집 논법은 lec11 에 있다."
  - ref: peikert-lattices-in-cryptography
    loc: "lec02, lec02 - SVP, Gram--Schmidt, LLL.tex:326–372"
    checked: original
    note: "(3)이 쓰는 LLL 축소 기저의 성질이 있는 곳이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$, $q$는 자연수이고 $A$는 성분이 모두 정수인 $n \times m$ 행렬이다. 격자 $\mathfrak{L}_q^{\perp}(A) = \{z \in \mathbb{Z}^m : Az \equiv 0 \pmod q\}$와, $z \in \mathbb{Z}^m$을 $Az$의 성분을 $q$로 나눈 나머지의 벡터로 보내는 함수 $f_A$는 [[lattices-from-linear-congruences|연립 합동식이 정하는 격자]]의 것이다.

**짧은 정수해.** $\beta > 0$이 실수일 때, $0$이 아니고 $\lVert z \rVert \le \beta$인 $z \in \mathfrak{L}_q^{\perp}(A)$를 $A$의 (법 $q$와 한도 $\beta$에 대한) **짧은 정수해**(short integer solution, SIS)라 한다.

**충돌.** $f_A$를 $\{0, 1\}^m$에서 $\{0, 1, \dots, q - 1\}^n$으로 가는 함수로 볼 때, $x \ne x'$이고 $f_A(x) = f_A(x')$인 $x, x' \in \{0, 1\}^m$의 쌍 $(x, x')$을 $f_A$의 **충돌**(collision)이라 한다.

다음이 성립한다.

1. (짧은 해가 있다) $b$가 자연수이고 $(b + 1)^m > q^n$이면, $0$이 아니고 모든 성분의 절댓값이 $b$ 이하인 $z \in \mathfrak{L}_q^{\perp}(A)$가 있다. 특히 $2^m > q^n$이면 성분이 모두 $-1$, $0$, $1$ 가운데 하나인 $0$이 아닌 $z \in \mathfrak{L}_q^{\perp}(A)$가 있고, 이 $z$는 한도 $\sqrt{m}$에 대한 짧은 정수해이다.
2. (충돌과 짧은 해)
   - (i) $(x, x')$이 $f_A$의 충돌이면 $z = x - x'$은 $0$이 아닌 $\mathfrak{L}_q^{\perp}(A)$의 원소이고 성분이 모두 $-1$, $0$, $1$ 가운데 하나이다.
   - (ii) 거꾸로 $z$가 $0$이 아닌 $\mathfrak{L}_q^{\perp}(A)$의 원소이고 성분이 모두 $-1$, $0$, $1$ 가운데 하나라 하자. $z_i = 1$이면 $x_i = 1$, 아니면 $x_i = 0$으로, $z_i = -1$이면 $x'_i = 1$, 아니면 $x'_i = 0$으로 정한 $x$, $x'$에서 $(x, x')$은 $f_A$의 충돌이고 $x - x' = z$이다.
   - (iii) $2^m > q^n$이면 $f_A$에는 충돌이 있다.
3. (LLL 이 주는 해) $\mathfrak{L}_q^{\perp}(A)$의 모든 [[lll-reduced-basis|LLL 축소 기저]]에서 첫 벡터 $b_1$은
   $$
   \lVert b_1 \rVert^{2m} \le 2^{m(m-1)/2}q^{2n}
   $$
   을 만족한다. 곧 $b_1$은 한도 $2^{(m-1)/4}q^{n/m}$에 대한 짧은 정수해이다.
:::

:::english
$n$, $m$, $q$ are natural numbers and $A$ is an $n \times m$ matrix with integer entries. The lattice $\mathfrak{L}_q^{\perp}(A) = \{z \in \mathbb{Z}^m : Az \equiv 0 \pmod q\}$ and the function $f_A$ sending $z \in \mathbb{Z}^m$ to the vector of remainders of the entries of $Az$ on division by $q$ are as in the entry on lattices defined by linear congruences.

**Short integer solutions.** For a real number $\beta > 0$, a nonzero $z \in \mathfrak{L}_q^{\perp}(A)$ with $\lVert z \rVert \le \beta$ is called a **short integer solution** (SIS) of $A$ (for the modulus $q$ and the bound $\beta$).

**Collisions.** Regard $f_A$ as a function from $\{0, 1\}^m$ to $\{0, 1, \dots, q - 1\}^n$. A pair $(x, x')$ with $x, x' \in \{0, 1\}^m$, $x \ne x'$ and $f_A(x) = f_A(x')$ is called a **collision** of $f_A$.

The following hold.

1. (Short solutions exist) If $b$ is a natural number and $(b + 1)^m > q^n$, there is a nonzero $z \in \mathfrak{L}_q^{\perp}(A)$ all of whose entries have absolute value at most $b$. In particular, if $2^m > q^n$, there is a nonzero $z \in \mathfrak{L}_q^{\perp}(A)$ with all entries among $-1$, $0$, $1$, and this $z$ is a short integer solution for the bound $\sqrt{m}$.
2. (Collisions and short solutions)
   - (i) If $(x, x')$ is a collision of $f_A$, then $z = x - x'$ is a nonzero element of $\mathfrak{L}_q^{\perp}(A)$ with all entries among $-1$, $0$, $1$.
   - (ii) Conversely, let $z$ be a nonzero element of $\mathfrak{L}_q^{\perp}(A)$ with all entries among $-1$, $0$, $1$. Define $x_i = 1$ if $z_i = 1$ and $x_i = 0$ otherwise, and $x'_i = 1$ if $z_i = -1$ and $x'_i = 0$ otherwise. Then $(x, x')$ is a collision of $f_A$ and $x - x' = z$.
   - (iii) If $2^m > q^n$, then $f_A$ has a collision.
3. (Solutions from LLL) For every LLL-reduced basis of $\mathfrak{L}_q^{\perp}(A)$ the first vector $b_1$ satisfies
   $$
   \lVert b_1 \rVert^{2m} \le 2^{m(m-1)/2}q^{2n}.
   $$
   That is, $b_1$ is a short integer solution for the bound $2^{(m-1)/4}q^{n/m}$.
:::

## 직관

해시 함수는 긴 자료를 짧은 값으로 줄이는 함수입니다. 자료가 값보다 많으므로 값이 같은 두 자료가 반드시 있습니다. 쓸모 있는 해시 함수에서는 그런 두 자료가 있기는 하지만 찾기는 어려워야 합니다.

$f_A$는 $0$과 $1$로 된 $m$자리 자료를 나머지 $n$개로 줄입니다. 행렬을 한 번 곱하는 것이 전부입니다. (2)는 충돌을 찾는 일이 격자 $\mathfrak{L}_q^{\perp}(A)$에서 성분이 $-1$, $0$, $1$인 벡터를 찾는 일과 같다고 말합니다. 그래서 이 함수의 충돌이 찾기 어려운지는 격자의 짧은 벡터가 찾기 어려운지에 달려 있습니다.

이 항목은 충돌을 찾기 어렵다고 주장하지 않습니다. (1)은 해가 있다는 것만 말하고 찾는 법은 주지 않습니다. (3)은 찾는 법을 주지만, $m$이 크면 한도가 $\sqrt{m}$보다 훨씬 커서 충돌로 바꿀 수 없을 때가 많습니다.

## 증명

:::idea
$0$ 이상 $b$ 이하인 정수로 된 벡터는 $(b + 1)^m$개이고 나머지의 벡터는 $q^n$개입니다. 비둘기집 원리를 쓰고 차를 봅니다.
:::

:::hint
$0$ 이상 $b$ 이하인 두 정수의 차의 절댓값은 얼마 이하입니까?
:::

:::proof
**1의 증명.** 모든 성분이 $0$ 이상 $b$ 이하인 정수벡터는 $(b + 1)^m$개이고, $f_A$의 값은 $q^n$개의 벡터 가운데 있다. [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 그런 벡터 $x \ne x'$이 있어 $f_A(x) = f_A(x')$이다. 연립 합동식이 정하는 격자의 (1)에 의해 $z = x - x'$은 $0$이 아닌 $\mathfrak{L}_q^{\perp}(A)$의 원소이고, 성분은 $0$ 이상 $b$ 이하인 두 정수의 차이므로 절댓값이 $b$ 이하이다. $b = 1$이면 $\lVert z \rVert^2$은 $1$ 이하인 수 $m$개의 합이므로 $m$ 이하이다.

**2의 증명.** (i) 1의 증명과 같다. (ii) 정한 방법에 의해 모든 $i$에서 $x_i - x'_i = z_i$이다. $z \ne 0$이므로 $x \ne x'$이고, $x - x' = z \in \mathfrak{L}_q^{\perp}(A)$이므로 연립 합동식이 정하는 격자의 (1)에 의해 $f_A(x) = f_A(x')$이다. (iii) (1)의 $z$에 (ii)를 쓴다.

**3의 증명.** $\mathfrak{L}_q^{\perp}(A)$는 $\mathbb{R}^m$의 격자이고 여부피가 $q^n$ 이하이다(연립 합동식이 정하는 격자의 (1)). LLL 축소 기저의 (2)의 둘째 부등식에 $k = m$을 넣으면 된다. 양변의 $2m$제곱근을 취하면 마지막 문장이다.
:::

## 예시와 반례

:::example[$q = 7$, $A = (1\ \ 2\ \ 4)$]
$2^3 = 8 > 7$이므로 충돌이 있습니다. $f_A(0, 0, 0) = 0$이고 $f_A(1, 1, 1)$은 $7$을 $7$로 나눈 나머지 $0$이므로 둘은 충돌입니다. 차는 $(1, 1, 1)$이고 $1 + 2 + 4 = 7$입니다. 다른 여섯 벡터에서는 값이 $1, 2, 3, 4, 5, 6$으로 모두 다릅니다.
:::

:::counterexample[$2^m = q^n$인 $q = 8$, $A = (1\ \ 2\ \ 4)$]
$x \in \{0, 1\}^3$에서 $x_1 + 2x_2 + 4x_3$은 $0$부터 $7$까지의 수를 한 번씩 값으로 가집니다. 그래서 $f_A$는 단사이고 충돌이 없습니다. (1)의 부등호를 $\ge$로 바꿀 수 없습니다. (2)에 의해 성분이 $-1$, $0$, $1$인 $0$이 아닌 해도 없습니다.
:::

## 확인 질문

:::check[$x$, $x'$, $x + x'$이 모두 $\{0, 1\}^m$에 속하면 $f_A(x + x')$을 $f_A(x)$와 $f_A(x')$에서 알 수 있는가?]
알 수 있습니다. $A(x + x') = Ax + Ax'$이므로 두 벡터를 더하고 자리마다 $q$로 나눈 나머지를 잡으면 됩니다. 값이 자료와 아무 관계가 없어 보이기를 바라는 곳에는 이 함수를 그대로 쓸 수 없습니다.
:::

:::check[$n = 1$, $q = 1000$일 때 (1)로 성분이 $-1$, $0$, $1$인 해가 있다고 말하려면 $m$은 얼마 이상이어야 하는가?]
$2^m > 1000$이어야 하므로 $m \ge 10$입니다. $2^9 = 512$이고 $2^{10} = 1024$입니다.
:::
