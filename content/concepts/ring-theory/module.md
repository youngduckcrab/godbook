---
title: 가군
title_en: Module
aliases: [R-가군, 환 위의 가군, 영가군, module, R-module, module over a ring, zero module]
kind: definition
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위의 가군을 덧셈에 관한 아벨군과 스칼라배의 네 조건으로 정의한다. 영과 부호, 정수배에 관한 기본 성질, 스칼라배와 합을 계산하는 규칙을 보이고, R 자신, Rⁿ, 행렬의 집합, 원소가 하나인 영가군이 R-가군이라는 것을 보인다.
requires: [set, cartesian-product, function, binary-operation, recursion-theorem, finite-set, group, group-basic-properties, number-groups, power-in-a-group, group-homomorphism, finite-sums-in-a-ring, ring, ring-basic-properties, ring-examples, integers-modulo-n, matrix-over-a-ring, vector-space-over-a-field]
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Modules and Algebras 절의 Modules 소절: 'Module'(def-module), source/main.ptx:13245–13321; 'Arithmetic in Modules'(lem-module-arithmetic), 13364–13441; 'Examples of Modules'(ex-modules), 13443–13481; 번호 없는 연습문제, 13483–13489. Restriction of Scalars and Algebras 소절: 'Rings Have Unique Structure as ℤ-algebra'(ex-rings-have-unique-structure-as-z-algebra), 13760–13766"
    checked: original
    note: "출처는 1 을 갖는 환 R(가환이 아니어도 된다)에 대하여 왼쪽 R-가군을 '아벨군 (M, +) 와 쌍 R × M → M, (r, m) ↦ rm' 으로서 (r + s)m = rm + sm, (rs)m = r(sm), r(m + n) = rm + rn, 1m = m 을 만족하는 것으로 정의하고(13253–13275), 오른쪽 가군을 같은 꼴로 따로 정의한다(13282–13304). 이 항목은 R 을 단위원을 갖는 가환환으로 두고 'R-가군' 하나만 둔다. 출처의 연습문제 'Modules in Commutative Rings'(exe-lr-modules, 13339–13346)가 가환환에서는 왼쪽 가군을 mr = rm 으로 오른쪽 가군으로 볼 수 있다고 한다. 네 조건은 출처와 같고, 순서는 체 위의 벡터공간 항목의 순서(출처의 둘째, 첫째, 셋째, 넷째)를 따랐다. 출처는 환의 원소를 스칼라라 하고 네 규칙을 R-작용(R-action)이라 부른다(13313). 출처의 환은 1 = 0 인 영환을 허락하고(10155, 10204–10214) 영환 위의 가군은 영가군뿐이라고 적는다(13979). 이 사이트의 단위원을 갖는 환은 1 ≠ 0 이므로 이 항목에 영환 위의 가군은 없다. (1)의 (i)은 'Arithmetic in Modules' 의 (1)(2), (ii)의 (−r)x = −(rx) 와 (−1)x = −x 는 그 보조정리의 (4)와 (3)이다. 출처의 증명은 0_R m = (0_R + 0_R)m = 0_R m + 0_R m 에서 소거하는 것이고 이 항목의 (1)의 (i)도 같은 계산이다. 출처는 (3)을 (−r)m = ((−1_R)r)m = (−1_R)(rm) 으로 증명하고, 이 항목은 두 함수 r ↦ rx, x ↦ rx 가 덧셈군의 준동형이라는 것으로 (ii)를 한꺼번에 얻는다. (3)의 (i)은 'Examples of Modules' 의 둘째 예(환 R 은 환의 곱셈으로 자기 자신 위의 가군, 13452)와 같다. (3)의 (ii)는 같은 블록의 마지막 예인 '표준 자유 가군' Rⁿ(13469–13475)과 같은 연산이다. 출처의 Rⁿ 은 0 이상의 정수 n 에 대한 세로 열의 집합이고, 이 항목의 Rⁿ 은 자연수 n 에 대한 함수 {1, …, n} → R 의 집합이다. (4)의 영가군은 같은 블록의 첫째 예(0 = {0}, r0 = 0, 13447)이고, 그 뒤의 연습문제(13483–13489)는 R-가군 M 이 영가군인 것은 M 위의 영사상과 항등사상이 같을 때라고 증명하게 한다. (1)의 (iv)의 (q · 1)x = q · x 와 같은 n ↦ n · 1_R 은 'Rings Have Unique Structure as ℤ-algebra'(13763)가 환 준동형 ℤ → R 로 쓴다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 [[ring|환]]의 뜻에서 **단위원을 갖는 가환환**이라 하자(따라서 $R$는 영환이 아니고 $0 \ne 1$이다). $R$의 원소 $0$, $1$, 합 $r + s$, 곱 $rs$, 덧셈의 역원 $-r$, $r - s$, 정수배 $q \cdot r$는 [[ring|환]]의 표기이다.

**정의.** $M$이 [[set|집합]]이고 $+$가 $M$ 위의 [[binary-operation|이항연산]]이며, [[cartesian-product|곱집합]] $R \times M$에서 $M$으로의 [[function|함수]]가 하나 주어졌다고 하자. 이 함수의 $(r, x)$에서의 값을 $rx$로 쓰고, 이 함수를 **스칼라배**(scalar multiplication)라 한다. $M$이 (이 두 연산에 관한) **$R$-가군**($R$-module), 또는 **$R$ 위의 가군**인 것은 정확히 다음이 모두 성립할 때이다.

- (덧셈) $(M, +)$가 [[group|아벨군]]이다.
- (**스칼라배의 조건**) 모든 $r, s \in R$와 모든 $x, y \in M$에 대하여 다음 (i)–(iv)가 성립한다.
  - (i) $r(sx) = (rs)x$이다.
  - (ii) $(r + s)x = rx + sx$이다.
  - (iii) $r(x + y) = rx + ry$이다.
  - (iv) $1x = x$이다.

아벨군 $(M, +)$가 주어져 있을 때, $M$을 $R$-가군으로 만드는 스칼라배 $R \times M \to M$을 $(M, +)$ 위의 **$R$-가군 구조**라 한다.

**표기.** $R$의 원소를 **스칼라**(scalar)라 한다. 아벨군 $(M, +)$에는 [[number-groups|수로 이루어진 군]]의 덧셈 표기를 쓴다. 곧 그 항등원을 $0_M$으로 쓰고(문맥이 분명하면 $0$), $x$의 역원을 $-x$로 쓰며, $x + (-y)$를 $x - y$로 쓴다. 정수 $q$에 대한 $q \cdot x$는 군 $(M, +)$에서의 [[power-in-a-group|군의 거듭제곱]]의 (4)의 $q$배이다. 스칼라배를 덧셈보다 먼저 계산한다. 곧 $rx + sy$는 $(rx) + (sy)$를 뜻하고, $rx$의 덧셈의 역원은 괄호를 쳐 $-(rx)$로 쓴다. 조건 (i)–(iv)의 각 등식에서 스칼라끼리의 합과 곱은 $R$의 것이고 $M$의 원소끼리의 합은 $M$의 것이다. 스칼라배 $rx$에는 가운뎃점을 붙이지 않고, 정수배 $q \cdot x$에는 언제나 가운뎃점을 붙인다.

**열과 합.** $M$의 원소의 열과 $R$의 원소의 열, 열의 합, 합의 기호 $\sum_{k=m}^{n}$은 덧셈군 $(M, +)$와 $(R, +)$에서의 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. $m - 1 \le n$인 정수 $m$, $n$과, $m \le k \le n$인 번호 $k$마다 정해진 스칼라 $r_k$와 $x_k \in M$에 대하여 $\sum_{k=m}^{n} r_k x_k$는 항이 $r_k x_k$인 합이다.

다음이 성립한다. (1), (2)에서 $M$은 $R$-가군이고 $x$, $y$는 $M$의 원소, $r$, $s$, $t$는 $R$의 원소이다.

1. (기본 성질)
   - (i) $0x = 0_M$이고 $r 0_M = 0_M$이다. (앞의 $0$은 $R$의 원소이다.)
   - (ii) $(-r)x = -(rx) = r(-x)$이다. 특히 $(-1)x = -x$이다.
   - (iii) $r(x - y) = rx - ry$이고 $(r - s)x = rx - sx$이다.
   - (iv) 정수 $q$에 대하여 $(q \cdot r)x = q \cdot (rx) = r(q \cdot x)$이다. 특히 $(q \cdot 1)x = q \cdot x$이다.
   - (v) $r(sx) = s(rx)$이다.
2. (스칼라배와 합의 계산) $m$, $n$은 $m - 1 \le n$인 정수이고, $m \le k \le n$인 번호 $k$마다 스칼라 $r_k$, $s_k$와 $x_k \in M$이 정해져 있다고 하자.
   - (i) $t \sum_{k=m}^{n} x_k = \sum_{k=m}^{n} t x_k$이다.
   - (ii) $\Bigl(\sum_{k=m}^{n} r_k\Bigr) x = \sum_{k=m}^{n} r_k x$이다. 왼쪽의 합은 $R$에서의 합이다.
   - (iii) $\sum_{k=m}^{n} r_k x_k + \sum_{k=m}^{n} s_k x_k = \sum_{k=m}^{n} (r_k + s_k) x_k$이고 $\sum_{k=m}^{n} r_k x_k - \sum_{k=m}^{n} s_k x_k = \sum_{k=m}^{n} (r_k - s_k) x_k$이다.
   - (iv) $t \sum_{k=m}^{n} r_k x_k = \sum_{k=m}^{n} (t r_k) x_k$이다.
   - (v) 모든 $k$에서 $r_k = 0$이면 $\sum_{k=m}^{n} r_k x_k = 0_M$이다. $m \le l \le n$인 번호 $l$이 있어 $l$과 다른 모든 번호 $k$에서 $r_k = 0$이면 $\sum_{k=m}^{n} r_k x_k = r_l x_l$이다.
3. ($R$ 자신, $R^n$, 행렬)
   - (i) $R$ 자신은 $R$의 덧셈을 덧셈으로, $R$의 곱셈 $R \times R \to R$를 스칼라배로 하여 $R$-가군이다. 그 영원은 $0$이고, 덧셈의 역원과 정수배는 환 $R$의 것과 같다. 앞으로 $R$를 $R$-가군으로 볼 때는 언제나 이 연산들로 본다.
   - (ii) $n$이 자연수이면 $R^n$은 [[matrix-over-a-ring|가환환 위의 행렬]]의 덧셈과 스칼라배로 $R$-가군이다. 그 영원은 $(0, \dots, 0)$이고, $x$의 덧셈의 역원은 $(-x_1, \dots, -x_n)$이다. $R^1$은 $\{1\}$에서 $R$로의 함수 전체의 집합이고, $R$와 같은 집합으로 보지 않는다.
   - (iii) $m$, $n$이 자연수이면 $M_{m \times n}(R)$는 [[matrix-over-a-ring|가환환 위의 행렬]]의 덧셈과 스칼라배로 $R$-가군이다. 그 영원은 영행렬 $O$이고, $A$의 덧셈의 역원은 $-A$이다.
4. (영가군) $z$가 대상이면 집합 $\{z\}$ 위의 이항연산은 $z + z = z$인 것 하나뿐이고, $R \times \{z\}$에서 $\{z\}$로의 함수는 모든 값이 $z$인 것 하나뿐이다. 이 두 연산으로 $\{z\}$는 $R$-가군이고, 그 영원은 $z$이다. 원소가 하나인 $R$-가군을 **영가군**(zero module)이라 하고, 그 원소가 영원이므로 $\{0\}$으로 쓴다. $R$-가군 $M$은 언제나 $0_M$을 원소로 가지므로 공집합이 아니고, $M$이 영가군인 것은 정확히 $M = \{0_M\}$일 때이다.
:::

:::english
Let $R$ be a **commutative ring with unity** in the sense of the entry on rings (so $R$ is not the zero ring and $0 \ne 1$). The elements $0$, $1$, sums $r + s$, products $rs$, additive inverses $-r$, differences $r - s$ and integer multiples $q \cdot r$ in $R$ are written as in the entry on rings.

**Definition.** Let $M$ be a set, $+$ a binary operation on $M$, and suppose a function from the Cartesian product $R \times M$ to $M$ is given. Its value at $(r, x)$ is written $rx$, and this function is called **scalar multiplication**. $M$ is an **$R$-module** (with respect to these two operations), or a **module over $R$**, exactly when all of the following hold.

- (Addition) $(M, +)$ is an abelian group.
- (**Conditions on scalar multiplication**) For all $r, s \in R$ and all $x, y \in M$ the following (i)–(iv) hold.
  - (i) $r(sx) = (rs)x$.
  - (ii) $(r + s)x = rx + sx$.
  - (iii) $r(x + y) = rx + ry$.
  - (iv) $1x = x$.

Given an abelian group $(M, +)$, a scalar multiplication $R \times M \to M$ that makes $M$ an $R$-module is called an **$R$-module structure** on $(M, +)$.

**Notation.** Elements of $R$ are called **scalars**. The abelian group $(M, +)$ is written additively as in the entry on groups of numbers: its identity is written $0_M$ ($0$ when the context is clear), the inverse of $x$ is written $-x$, and $x + (-y)$ is written $x - y$. For an integer $q$, $q \cdot x$ is the $q$-th multiple of $x$ in the group $(M, +)$ as in (4) of the entry on powers in a group. Scalar multiplication is performed before addition: $rx + sy$ means $(rx) + (sy)$, and the additive inverse of $rx$ is written with parentheses as $-(rx)$. In each equation of (i)–(iv), sums and products of scalars are taken in $R$ and sums of elements of $M$ in $M$. A scalar multiple $rx$ is written without a dot, and an integer multiple $q \cdot x$ is always written with a dot.

**Sequences and sums.** Sequences of elements of $M$ and of $R$, sums of sequences, and the summation sign $\sum_{k=m}^{n}$ are those of the entry on finite sums in a ring, applied to the additive groups $(M, +)$ and $(R, +)$. For integers $m$, $n$ with $m - 1 \le n$ and a scalar $r_k$ and an element $x_k \in M$ given for each index $k$ with $m \le k \le n$, $\sum_{k=m}^{n} r_k x_k$ is the sum with terms $r_k x_k$.

The following hold. In (1) and (2), $M$ is an $R$-module, $x$, $y$ are elements of $M$, and $r$, $s$, $t$ are elements of $R$.

1. (Basic properties)
   - (i) $0x = 0_M$ and $r 0_M = 0_M$. (The first $0$ is an element of $R$.)
   - (ii) $(-r)x = -(rx) = r(-x)$. In particular $(-1)x = -x$.
   - (iii) $r(x - y) = rx - ry$ and $(r - s)x = rx - sx$.
   - (iv) For an integer $q$, $(q \cdot r)x = q \cdot (rx) = r(q \cdot x)$. In particular $(q \cdot 1)x = q \cdot x$.
   - (v) $r(sx) = s(rx)$.
2. (Computing with scalar multiples and sums) Let $m$, $n$ be integers with $m - 1 \le n$, and let scalars $r_k$, $s_k$ and $x_k \in M$ be given for each index $k$ with $m \le k \le n$.
   - (i) $t \sum_{k=m}^{n} x_k = \sum_{k=m}^{n} t x_k$.
   - (ii) $\Bigl(\sum_{k=m}^{n} r_k\Bigr) x = \sum_{k=m}^{n} r_k x$, where the sum on the left is taken in $R$.
   - (iii) $\sum_{k=m}^{n} r_k x_k + \sum_{k=m}^{n} s_k x_k = \sum_{k=m}^{n} (r_k + s_k) x_k$ and $\sum_{k=m}^{n} r_k x_k - \sum_{k=m}^{n} s_k x_k = \sum_{k=m}^{n} (r_k - s_k) x_k$.
   - (iv) $t \sum_{k=m}^{n} r_k x_k = \sum_{k=m}^{n} (t r_k) x_k$.
   - (v) If $r_k = 0$ for every $k$, then $\sum_{k=m}^{n} r_k x_k = 0_M$. If there is an index $l$ with $m \le l \le n$ such that $r_k = 0$ for every index $k$ other than $l$, then $\sum_{k=m}^{n} r_k x_k = r_l x_l$.
3. ($R$ itself, $R^n$, matrices)
   - (i) $R$ itself is an $R$-module, with the addition of $R$ as addition and the multiplication $R \times R \to R$ of $R$ as scalar multiplication. Its zero is $0$, and its additive inverses and integer multiples are those of the ring $R$. From now on, whenever $R$ is regarded as an $R$-module, it is with these operations.
   - (ii) If $n$ is a natural number, $R^n$ is an $R$-module with the addition and scalar multiplication of the entry on matrices over a commutative ring. Its zero is $(0, \dots, 0)$, and the additive inverse of $x$ is $(-x_1, \dots, -x_n)$. $R^1$ is the set of all functions from $\{1\}$ to $R$, and it is not regarded as the same set as $R$.
   - (iii) If $m$, $n$ are natural numbers, $M_{m \times n}(R)$ is an $R$-module with the addition and scalar multiplication of the entry on matrices over a commutative ring. Its zero is the zero matrix $O$, and the additive inverse of $A$ is $-A$.
4. (The zero module) If $z$ is an object, the only binary operation on the set $\{z\}$ is the one with $z + z = z$, and the only function from $R \times \{z\}$ to $\{z\}$ is the one all of whose values are $z$. With these two operations $\{z\}$ is an $R$-module whose zero is $z$. An $R$-module with exactly one element is called a **zero module** and, since its element is its zero, is written $\{0\}$. An $R$-module $M$ always contains $0_M$, so it is not empty, and $M$ is a zero module exactly when $M = \{0_M\}$.
:::

## 직관

[[vector-space-over-a-field|체 위의 벡터공간]]은 아벨군에 체의 원소를 곱하는 스칼라배를 준 것이었습니다. 가군은 그 정의에서 체를 단위원을 갖는 가환환으로 바꾼 것입니다. 정의의 글자는 하나도 바뀌지 않습니다. 비유하자면 벡터를 늘이고 줄이는 배율표에서 "나누기"를 빼는 것입니다. 비유가 맞는 곳은 조건 (i)–(iv)가 배율끼리의 덧셈·곱셈과 원소의 덧셈이 어떻게 어울리는지만 말하고 나눗셈에 대해서는 아무 말도 하지 않는다는 점입니다.

그래서 벡터공간에서 쓰던 계산 가운데 나눗셈을 쓰지 않는 것은 그대로 남습니다. (1)의 영과 부호의 규칙, 정수배의 규칙, (2)의 합의 계산은 체 위의 벡터공간 항목의 증명과 같은 증명으로 나옵니다. 반면 체 위의 벡터공간의 (1)의 (ii), 곧 "$\alpha v = 0_V$이면 $\alpha = 0$이거나 $v = 0_V$"는 그 증명이 $\alpha^{-1}$을 곱하는 것이었으므로 가군으로 옮겨 오지 않습니다. 실제로 아래 예시처럼 $\mathbb{Z}_6$을 $\mathbb{Z}_6$-가군으로 보면 영이 아닌 스칼라 $[2]$와 영이 아닌 원소 $[3]$의 스칼라배가 영원입니다.

(3)의 (i)처럼 환 $R$ 자신이 $R$-가군이 된다는 것은 환의 곱셈을 "왼쪽 인수를 배율로, 오른쪽 인수를 늘일 대상으로" 읽은 것입니다. $R$가 가환환이므로 어느 쪽을 배율로 읽어도 같은 값이 나옵니다. (1)의 (v)는 이 교환법칙이 가군 전체로 퍼진 것입니다.

## 증명

:::idea
스칼라 하나를 고정하면 $x$를 $rx$로 보내는 함수가, 원소 하나를 고정하면 $r$을 $rx$로 보내는 함수가 덧셈군의 준동형이 된다. 부호, 정수배, 합에 관한 규칙은 모두 군 준동형의 성질과 환의 유한 합의 성질에서 나온다. 체 위의 벡터공간 항목의 증명에서 역원을 쓰지 않는 부분과 같다.
:::

:::hint
(1)의 (i)에서는 $0 + 0 = 0$에 조건 (ii)를 쓰고, 군에서 $a + a = a$이면 $a$가 항등원이라는 것을 쓴다.
:::

:::hint
(4)에서 걸리는 곳은 "원소가 하나인 집합 위의 연산이 하나뿐"이라는 것이다. 값이 들어갈 자리가 하나뿐이다.
:::

:::proof
**쓰는 사실.** $R$의 덧셈은 아벨군을 이루고, 곱셈은 결합법칙과 교환법칙을 만족하며, 양쪽 분배법칙이 성립하고, $1$은 곱셈의 항등원이다([[ring|환]]의 정의). 군의 성질은 [[group-basic-properties|군의 기본 성질]]을, 준동형은 [[group-homomorphism|군 준동형]]을 덧셈 표기((6))로 읽어 쓴다. 합의 성질은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호로 인용한다. 이 항목은 아벨군 $A$에 대하여 진술되어 있으므로 덧셈군 $(M, +)$에 그대로 쓸 수 있다.

**두 준동형.** $M$이 $R$-가군이라 하자. $x \in M$을 고정하면 각 $r \in R$에 $M$의 원소 $rx$가 하나씩 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 값이 $rx$인 함수 $\varphi_x : R \to M$이 있다. 조건 (ii)는 $\varphi_x(r + s) = \varphi_x(r) + \varphi_x(s)$이므로 $\varphi_x$는 군 $(R, +)$에서 군 $(M, +)$로의 준동형이다. 같은 방식으로 $r \in R$를 고정하면 값이 $rx$인 함수 $\psi_r : M \to M$이 있고, 조건 (iii)에 의해 $\psi_r$는 $(M, +)$에서 $(M, +)$로의 준동형이다.

**1의 증명.** (i) $R$에서 $0 + 0 = 0$이므로 조건 (ii)에 의해 $0x = (0 + 0)x = 0x + 0x$이다. 군 $(M, +)$에서 $a + a = a$이면 $a$는 항등원이므로(군의 기본 성질의 (9)) $0x = 0_M$이다. $0_M + 0_M = 0_M$이므로 조건 (iii)에 의해 $r 0_M = r(0_M + 0_M) = r 0_M + r 0_M$이고, 같은 이유로 $r 0_M = 0_M$이다.

(ii) 준동형은 역원을 역원으로 보내므로(군 준동형의 (2)를 (6)으로 읽은 것) $\varphi_x(-r) = -\varphi_x(r)$, 곧 $(-r)x = -(rx)$이고, $\psi_r(-x) = -\psi_r(x)$, 곧 $r(-x) = -(rx)$이다. $r = 1$로 두면 조건 (iv)에 의해 $(-1)x = -(1x) = -x$이다.

(iii) 뺄셈의 뜻과 조건 (iii), (1)의 (ii)에 의해 $r(x - y) = r(x + (-y)) = rx + r(-y) = rx + (-(ry)) = rx - ry$이다. 조건 (ii)와 (1)의 (ii)에 의해 $(r - s)x = (r + (-s))x = rx + (-s)x = rx + (-(sx)) = rx - sx$이다.

(iv) 준동형은 정수배를 정수배로 보내므로(군 준동형의 (3)을 (6)으로 읽은 것) $\varphi_x(q \cdot r) = q \cdot \varphi_x(r)$, 곧 $(q \cdot r)x = q \cdot (rx)$이고, $\psi_r(q \cdot x) = q \cdot \psi_r(x)$, 곧 $r(q \cdot x) = q \cdot (rx)$이다. $r = 1$로 두면 조건 (iv)에 의해 $(q \cdot 1)x = q \cdot (1x) = q \cdot x$이다.

(v) 조건 (i)과 곱셈의 교환법칙에 의해 $r(sx) = (rs)x = (sr)x = s(rx)$이다.

**2의 증명.** (i) 준동형 $\psi_t$와 환의 유한 합의 (7)에 의해 $t \sum_{k=m}^{n} x_k = \psi_t\bigl(\sum_{k=m}^{n} x_k\bigr) = \sum_{k=m}^{n} \psi_t(x_k) = \sum_{k=m}^{n} t x_k$이다.

(ii) 준동형 $\varphi_x$와 환의 유한 합의 (7)을 군 $(R, +)$에서 군 $(M, +)$로의 준동형에 쓰면 $\bigl(\sum_{k=m}^{n} r_k\bigr) x = \varphi_x\bigl(\sum_{k=m}^{n} r_k\bigr) = \sum_{k=m}^{n} r_k x$이다.

(iii) 조건 (ii)에 의해 모든 $k$에서 $r_k x_k + s_k x_k = (r_k + s_k) x_k$이다. 환의 유한 합의 (6)의 (i)과 (3)에 의해
$$
\begin{aligned}
&\sum_{k=m}^{n} r_k x_k + \sum_{k=m}^{n} s_k x_k \\
&= \sum_{k=m}^{n} (r_k x_k + s_k x_k) \\
&= \sum_{k=m}^{n} (r_k + s_k) x_k
\end{aligned}
$$
이다. 차는 (1)의 (iii)에 의해 모든 $k$에서 $r_k x_k - s_k x_k = (r_k - s_k) x_k$이므로, 환의 유한 합의 (6)의 (ii)와 (3)에서 같은 방식으로 나온다.

(iv) (i)과 조건 (i), 환의 유한 합의 (3)에 의해 $t \sum_{k=m}^{n} r_k x_k = \sum_{k=m}^{n} t(r_k x_k) = \sum_{k=m}^{n} (t r_k) x_k$이다.

(v) $r_k = 0$이면 (1)의 (i)에 의해 $r_k x_k = 0_M$이다. 모든 $k$에서 그러면 환의 유한 합의 (6)의 (iv)에 의해 합은 $0_M$이다. 둘째 문장은 $l$과 다른 번호에서 항 $r_k x_k$가 $0_M$이므로 환의 유한 합의 (6)의 (v)이다.

**3의 증명.** (i) $(R, +)$는 환의 정의에 의해 아벨군이다. 스칼라배의 조건 (i)은 곱셈의 결합법칙 $r(sx) = (rs)x$, (ii)는 오른쪽 분배법칙, (iii)은 왼쪽 분배법칙, (iv)는 $1$이 곱셈의 항등원이라는 것이다. 영원은 덧셈군 $(R, +)$의 항등원 $0$이다. 가군으로 본 $R$의 덧셈군은 환 $R$의 덧셈군과 같은 군이므로, 그 역원과 [[power-in-a-group|군의 거듭제곱]]의 (4)의 정수배는 환 $R$의 것과 같다.

(ii) [[matrix-over-a-ring|가환환 위의 행렬]]의 (1)의 (i)에 의해 $R^n$은 그 덧셈으로 아벨군이고, 항등원은 $(0, \dots, 0)$, $x$의 역원은 $(-x_1, \dots, -x_n)$이다. 같은 항목의 (1)의 (ii)는 모든 $c, d \in R$와 $x, y \in R^n$에서 $c(dx) = (cd)x$, $(c + d)x = cx + dx$, $c(x + y) = cx + cy$, $1x = x$라는 것이고, 이것이 스칼라배의 조건 (i)–(iv)이다. 마지막 문장: $R^1$의 원소는 정의역이 $\{1\}$인 함수이다.

(iii) [[matrix-over-a-ring|가환환 위의 행렬]]의 (2)의 (i)에 의해 $M_{m \times n}(R)$는 그 덧셈으로 아벨군이고 항등원은 $O$, $A$의 역원은 $-A$이며, 같은 곳의 네 등식이 스칼라배의 조건 (i)–(iv)이다.

**4의 증명.** [[group|군]]의 (5)에 의해 $\{z\}$ 위의 이항연산은 $z + z = z$인 것 하나뿐이고, 이 연산으로 $(\{z\}, +)$는 항등원이 $z$인 아벨군이다. $R \times \{z\}$에서 $\{z\}$로의 함수는 모든 점에서 값이 $\{z\}$의 원소, 곧 $z$이므로, 정의역이 같은 두 함수는 모든 점에서 값이 같아 같은 함수이다([[function|함수]]). 그 함수가 있다는 것은 [[recursion-theorem|재귀 정리]]의 (1)이다. 이 두 연산에서 조건 (i)–(iv)의 각 등식은 양쪽이 모두 $\{z\}$의 원소이므로 $z = z$이다. 따라서 $\{z\}$는 $R$-가군이고 그 영원은 $z$이다.

$R$-가군 $M$에서 $(M, +)$는 군이므로 항등원 $0_M$을 원소로 갖는다([[group|군]]의 (2)). 따라서 $M \ne \emptyset$이다. $M$이 원소를 하나만 가지면 그 원소는 $0_M$이므로 $M = \{0_M\}$이고, 거꾸로 $M = \{0_M\}$이면 $M$은 원소가 하나이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}^2$에서의 계산]
$\mathbb{Z}$는 단위원을 갖는 가환환이다([[ring-examples|환의 예]]의 (1)). (3)의 (ii)에 의해 $\mathbb{Z}^2$는 $\mathbb{Z}$-가군이다. $x = (3, -1)$, $y = (2, 5)$로 두면
$$
\begin{aligned}
4x - 2y &= (12, -4) - (4, 10) \\
&= (8, -14)
\end{aligned}
$$
이다. 조건 (ii)와 (1)의 (iii)에 의해 이것은 $2x + (2x - 2y) = 2x + 2(x - y)$와도 같아야 한다. 실제로 $2x = (6, -2)$, $x - y = (1, -6)$, $2(x - y) = (2, -12)$이고 그 합은 $(8, -14)$이다.
:::

:::example[$\mathbb{Z}_6$ 자신을 $\mathbb{Z}_6$-가군으로 볼 때]
$\mathbb{Z}_6$은 단위원을 갖는 가환환이다([[ring-examples|환의 예]]의 (3)). (3)의 (i)에 의해 $\mathbb{Z}_6$은 자기 곱셈을 스칼라배로 하여 $\mathbb{Z}_6$-가군이다. 스칼라 $[2]$와 원소 $[3]$에 대하여 스칼라배는 $[2][3] = [6] = [0]$이다. 스칼라 $[2]$도, 원소 $[3]$도 영이 아니지만 스칼라배는 영원이다. 체 위의 벡터공간의 (1)의 (ii)에 해당하는 문장은 가군에서는 성립하지 않을 수 있다.
:::

:::counterexample[둘째 조건만 깨지는 스칼라배의 예]
$\mathbb{Z}$ 자신의 덧셈군 $(\mathbb{Z}, +)$에 스칼라배를 $r \ast x = r^2 x$(오른쪽은 정수의 곱)로 주어 보자. 조건 (i)은 $r \ast (s \ast x) = r^2 s^2 x = (rs)^2 x = (rs) \ast x$로 성립하고, (iii)은 $r^2(x + y) = r^2 x + r^2 y$로 성립하며, (iv)는 $1^2 x = x$로 성립한다. 그러나 (ii)는 $r = s = x = 1$에서 $(1 + 1) \ast 1 = 4$이고 $1 \ast 1 + 1 \ast 1 = 2$이므로 깨진다. 따라서 이 스칼라배로 $\mathbb{Z}$는 $\mathbb{Z}$-가군이 아니다.
:::

## 확인 질문

:::check[$R$-가군 $M$의 원소 $x$에 대하여 $(-1)(-x)$는 무엇인가?]
$x$이다. (1)의 (ii)에 의해 $(-1)(-x) = -(-x)$이고, 군 $(M, +)$에서 역원의 역원은 자기 자신이므로([[group-basic-properties|군의 기본 성질]]의 (5)) $-(-x) = x$이다. 조건 (i)로 계산해도 $(-1)(-x) = (-1)((-1)x) = ((-1)(-1))x = 1x = x$이다([[ring-basic-properties|환의 기본 성질]]의 (6)).
:::

:::check[$R$-가군 $M$의 원소 $x$와 스칼라 $r$에 대하여 $3 \cdot (rx)$를 스칼라 하나와 $x$의 스칼라배로 쓰면?]
$(3 \cdot r)x$이다. (1)의 (iv)의 $q = 3$인 경우이다. $R = \mathbb{Z}_6$이고 $r = [4]$이면 $3 \cdot [4] = [12] = [0]$이므로([[power-in-a-group|군의 거듭제곱]]의 (7)) 모든 $x$에서 $3 \cdot ([4]x) = [0]x = 0_M$이다.
:::
