---
title: 연립 합동식이 정하는 격자
title_en: Lattices Defined by Linear Congruences
aliases: [q 진 격자, SIS 격자, LWE 격자, q-ary lattice, parity-check lattice]
kind: theorem
field: computer-science
msc: ["11H06", "94A60"]
level: undergrad
summary: "법 q 의 연립 합동식 Az ≡ 0 의 정수해 전체는 격자이고 그 여부피는 Az 가 가질 수 있는 나머지의 개수이다. A 의 행들의 정수 계수 일차결합과 법 q 로 합동인 정수벡터 전체는 이 격자의 쌍대 격자를 q 배 한 것이다."
proof: full
requires: [congruence-modulo-n, lattice-in-rn, dual-lattice, transpose, minkowski-theorem-examples, congruence-arithmetic]
sources:
  - ref: peikert-lattices-in-cryptography
    loc: "lec12, SIS Lattices 절, lec12 - SIS Lattices & Applications.tex:25–67"
    checked: original
    note: "출처는 A 의 성분을 법 q 의 나머지로 둔다. (1)의 여부피의 식은 출처의 Determinant 문단에 있고, 출처는 A 의 열이 나머지 전체를 생성할 때 등호가 성립한다고 적는다."
  - ref: peikert-lattices-in-cryptography
    loc: "lec13, LWE as a Lattice Problem 절, lec13 - Learning With Errors.tex:133–155"
    checked: original
    note: "둘째 격자의 정의와 쌍대의 등식, 그 증명이 있다. (2)의 증명은 출처와 같은 내적의 계산을 쓰고, 둘째 격자의 쌍대를 먼저 구한 뒤 쌍대를 한 번 더 취하는 순서로 적었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$, $q$는 자연수이고 $A$는 성분이 모두 정수인 $n \times m$ 행렬이다. 합동은 [[congruence-modulo-n|법 q 합동]]이고, 같은 길이의 두 정수벡터 $v$, $w$가 $v \equiv w \pmod q$라는 것은 모든 자리에서 합동이라는 뜻이다. $\mathbb{R}^m$의 격자, 여부피 $\operatorname{covol}$은 [[lattice-in-rn|ℝⁿ 의 격자]]의 것이고, $\mathfrak{L}^{*}$는 [[dual-lattice|쌍대 격자]]이다. $A^T$는 [[transpose|전치행렬]]이다.

**두 격자.**
$$
\begin{aligned}
\mathfrak{L}_q^{\perp}(A) &= \{z \in \mathbb{Z}^m : \\
&\qquad Az \equiv 0 \!\!\pmod q\}, \\
\mathfrak{L}_q(A) &= \{y \in \mathbb{Z}^m : \\
&\qquad y \equiv A^Ts \!\!\pmod q \\
&\qquad \text{인 } s \in \mathbb{Z}^n \text{가 있다}\}
\end{aligned}
$$
로 둔다. $z \in \mathbb{Z}^m$에 대하여 $Az$의 각 성분을 $q$로 나눈 나머지를 늘어놓은 벡터를 $f_A(z) \in \{0, 1, \dots, q - 1\}^n$으로 쓰고, $f_A(z)$($z \in \mathbb{Z}^m$)로 나타나는 벡터의 개수를 $h$라 하자.

다음이 성립한다.

1. (합동식의 해) $\mathfrak{L}_q^{\perp}(A)$는 $\mathbb{R}^m$의 격자이고 $q\mathbb{Z}^m \subseteq \mathfrak{L}_q^{\perp}(A) \subseteq \mathbb{Z}^m$이며
   $$
   \operatorname{covol}(\mathfrak{L}_q^{\perp}(A)) = h \le q^n
   $$
   이다. $z, z' \in \mathbb{Z}^m$일 때 $f_A(z) = f_A(z')$인 것은 정확히 $z - z' \in \mathfrak{L}_q^{\perp}(A)$일 때이다.
2. (쌍대) $\mathfrak{L}_q(A)$는 $\mathbb{R}^m$의 격자이고 $q\mathbb{Z}^m \subseteq \mathfrak{L}_q(A) \subseteq \mathbb{Z}^m$이며
   $$
   \begin{aligned}
   \mathfrak{L}_q(A) &= q\,\mathfrak{L}_q^{\perp}(A)^{*}, \\
   \mathfrak{L}_q^{\perp}(A) &= q\,\mathfrak{L}_q(A)^{*}, \\
   \operatorname{covol}(\mathfrak{L}_q(A)) &= \frac{q^m}{h}
   \end{aligned}
   $$
   이다.
3. ($n = 1$, $m = 2$) $u$가 정수이면 [[minkowski-theorem-examples|합동식이 정하는 격자]] $\mathfrak{L}_{q,u} = \{x \in \mathbb{Z}^2 : x_1 \equiv ux_2 \pmod q\}$는 $\mathfrak{L}_q^{\perp}\bigl((1\ \ {-u})\bigr)$이고 $\mathfrak{L}_q\bigl((u\ \ 1)\bigr)$이기도 하다.
:::

:::english
$n$, $m$, $q$ are natural numbers and $A$ is an $n \times m$ matrix with integer entries. Congruences are modulo $q$, and $v \equiv w \pmod q$ for integer vectors of the same length means congruence in every coordinate. Lattices in $\mathbb{R}^m$ and the covolume $\operatorname{covol}$ are as in the entry on lattices in $\mathbb{R}^n$; $\mathfrak{L}^{*}$ is the dual lattice and $A^T$ the transpose.

**Two lattices.** Put
$$
\begin{aligned}
\mathfrak{L}_q^{\perp}(A) &= \{z \in \mathbb{Z}^m : \\
&\qquad Az \equiv 0 \!\!\pmod q\}, \\
\mathfrak{L}_q(A) &= \{y \in \mathbb{Z}^m : \\
&\qquad y \equiv A^Ts \!\!\pmod q \\
&\qquad \text{for some } s \in \mathbb{Z}^n\}.
\end{aligned}
$$
For $z \in \mathbb{Z}^m$ let $f_A(z) \in \{0, 1, \dots, q - 1\}^n$ be the vector of remainders of the entries of $Az$ on division by $q$, and let $h$ be the number of vectors of the form $f_A(z)$ ($z \in \mathbb{Z}^m$).

The following hold.

1. (Solutions of congruences) $\mathfrak{L}_q^{\perp}(A)$ is a lattice in $\mathbb{R}^m$, $q\mathbb{Z}^m \subseteq \mathfrak{L}_q^{\perp}(A) \subseteq \mathbb{Z}^m$, and
   $$
   \operatorname{covol}(\mathfrak{L}_q^{\perp}(A)) = h \le q^n.
   $$
   For $z, z' \in \mathbb{Z}^m$, $f_A(z) = f_A(z')$ if and only if $z - z' \in \mathfrak{L}_q^{\perp}(A)$.
2. (Duality) $\mathfrak{L}_q(A)$ is a lattice in $\mathbb{R}^m$, $q\mathbb{Z}^m \subseteq \mathfrak{L}_q(A) \subseteq \mathbb{Z}^m$, and
   $$
   \begin{aligned}
   \mathfrak{L}_q(A) &= q\,\mathfrak{L}_q^{\perp}(A)^{*}, \\
   \mathfrak{L}_q^{\perp}(A) &= q\,\mathfrak{L}_q(A)^{*}, \\
   \operatorname{covol}(\mathfrak{L}_q(A)) &= \frac{q^m}{h}.
   \end{aligned}
   $$
3. ($n = 1$, $m = 2$) If $u$ is an integer, the lattice $\mathfrak{L}_{q,u} = \{x \in \mathbb{Z}^2 : x_1 \equiv ux_2 \pmod q\}$ is $\mathfrak{L}_q^{\perp}\bigl((1\ \ {-u})\bigr)$ and also $\mathfrak{L}_q\bigl((u\ \ 1)\bigr)$.
:::

## 직관

연립 합동식의 두 해를 더하거나 빼면 다시 해이고, 해에 $q$의 배수를 자리마다 더해도 해입니다. 그래서 해 전체는 $q$를 주기로 되풀이되는 규칙적인 점들입니다. 정수점 전체에서 이런 해가 얼마나 드문지는 $Az$의 나머지가 몇 가지로 나뉘는지로 셉니다. 나머지가 $h$가지이면 정수점 $h$개에 하나꼴로 해가 있고, 그것이 여부피입니다.

두 격자는 $A$를 읽는 두 가지 방법입니다. $\mathfrak{L}_q^{\perp}(A)$는 $A$의 모든 행과 내적한 값이 $q$의 배수인 벡터의 모임이고, $\mathfrak{L}_q(A)$는 $A$의 행들로 만든 벡터의 모임입니다. 부분공간과 그 직교여공간의 관계와 비슷하고, 실수의 내적 대신 "$q$의 배수"를 쓴다는 점이 다릅니다. 부호 이론의 부호와 쌍대부호의 관계도 이와 같습니다.

암호에서는 이 두 격자가 자주 나옵니다. $A$만 적으면 격자가 정해지므로 짧게 적을 수 있고, 성분을 $q$보다 작은 수로 둘 수 있기 때문입니다.

## 증명

:::idea
(1)은 나머지의 벡터가 같은 정수점이 바로 같은 잉여류의 원소라는 것입니다. (2)는 $\mathfrak{L}_q(A)$의 쌍대를 계산한 다음 쌍대를 한 번 더 취합니다.
:::

:::hint
$w$가 $\mathfrak{L}_q(A)$의 모든 원소와의 내적이 정수인 벡터라 합시다. $\mathfrak{L}_q(A)$에 $qe_1, \dots, qe_m$과 $A$의 행들이 들어 있다는 것을 쓰십시오.
:::

:::proof
**1의 증명.** 합동은 덧셈, 뺄셈과 양립하므로([[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]]의 (1), (4)) $\mathfrak{L}_q^{\perp}(A)$는 $\mathbb{Z}^m$의 부분군이다. $z \in \mathbb{Z}^m$이면 $A(qz) = q(Az) \equiv 0$이므로 $q\mathbb{Z}^m$을 포함한다. 두 정수의 나머지가 같은 것은 두 정수가 합동인 것과 같으므로, $f_A(z) = f_A(z')$인 것은 $Az \equiv Az'$, 곧 $A(z - z') \equiv 0$인 것과 같다. 이것이 마지막 문장이다.

그러므로 $\mathbb{Z}^m$에서 $\mathfrak{L}_q^{\perp}(A)$의 두 잉여류가 같은 것은 대표의 $f_A$의 값이 같은 것과 같고, 지표는 $h$이다. $f_A$의 값은 $q^n$개의 벡터 가운데 있으므로 $h \le q^n$이다. $\mathbb{Z}^m$은 여부피가 $1$인 격자이므로 ℝⁿ 의 격자의 (2)의 (i)에 의해 $\mathfrak{L}_q^{\perp}(A)$는 격자이고 여부피는 $h$이다.

**2의 증명.** $\mathfrak{L}_q(A)$는 $\mathbb{Z}^m$의 부분군이고, $s = 0$으로 두면 $q\mathbb{Z}^m$을 포함한다. $q\mathbb{Z}^m$은 격자이므로(ℝⁿ 의 격자의 (4)) 같은 항목의 (2)의 (i)에 의해 $\mathbb{Z}^m$에서 $q\mathbb{Z}^m$의 지표는 유한하다. 따라서 $\mathfrak{L}_q(A)$의 지표도 유한하고, ℝⁿ 의 격자의 (2)의 (i)에 의해 $\mathfrak{L}_q(A)$는 격자이다.

먼저 $\mathfrak{L}_q(A)^{*} = q^{-1}\mathfrak{L}_q^{\perp}(A)$를 보인다. $w = q^{-1}z$이고 $z \in \mathfrak{L}_q^{\perp}(A)$라 하자. $y \in \mathfrak{L}_q(A)$이면 $y = A^Ts + qv$인 $s \in \mathbb{Z}^n$, $v \in \mathbb{Z}^m$이 있고
$$
\begin{aligned}
\langle w, y \rangle &= q^{-1}\langle z, A^Ts \rangle + \langle z, v \rangle \\
&= q^{-1}\langle Az, s \rangle + \langle z, v \rangle
\end{aligned}
$$
이다. $Az$의 성분은 모두 $q$의 배수이므로 이 값은 정수이다. 거꾸로 $w \in \mathfrak{L}_q(A)^{*}$이고 $z = qw$라 하자. $qe_j \in \mathfrak{L}_q(A)$이므로 $z$의 $j$번째 성분 $\langle w, qe_j \rangle$은 정수이다. $A^Te_i \in \mathfrak{L}_q(A)$이므로 $\langle w, A^Te_i \rangle$는 정수이고, $Az$의 $i$번째 성분은 $\langle z, A^Te_i \rangle = q\langle w, A^Te_i \rangle$이므로 $q$의 배수이다. 따라서 $z \in \mathfrak{L}_q^{\perp}(A)$이다.

이로써 둘째 등식을 얻는다. 쌍대 격자의 (3)과 (4)의 (iii)에 의해
$$
\begin{aligned}
\mathfrak{L}_q(A) &= \bigl(q^{-1}\mathfrak{L}_q^{\perp}(A)\bigr)^{*} \\
&= q\,\mathfrak{L}_q^{\perp}(A)^{*}
\end{aligned}
$$
이다. 쌍대 격자의 (2)에 의해 $\mathfrak{L}_q^{\perp}(A)^{*}$의 여부피는 $\frac{1}{h}$이고, $\mathbb{R}^m$의 격자를 $q$배 하면 여부피는 $q^m$배가 되므로(ℝⁿ 의 격자의 (4)) 마지막 등식을 얻는다.

**3의 증명.** $A = (1\ \ {-u})$이면 $Ax = x_1 - ux_2$이므로 첫 문장이 성립한다. $A = (u\ \ 1)$이면 $\mathfrak{L}_q(A)$는 어떤 정수 $s$에서 $x_1 \equiv us$이고 $x_2 \equiv s$인 $x$ 전체이다. 그런 $s$가 있으면 $x_1 \equiv ux_2$이고, $x_1 \equiv ux_2$이면 $s = x_2$로 둔다.
:::

## 예시와 반례

:::example[$q = 5$, $A = (1\ \ 2)$]
$\mathfrak{L}_5^{\perp}(A)$는 $z_1 + 2z_2$가 $5$의 배수인 정수점 전체입니다. $(1, 2)$, $(-2, 1)$이 이 격자에 있고 두 벡터가 만드는 행렬식이 $5$이므로 이 둘은 $\mathbb{Z}$-기저입니다. $\mathfrak{L}_5(A)$는 $(s, 2s)$와 법 $5$로 합동인 점 전체이고, $(1, 2)$와 $(-2, 1) \equiv (3, 6)$을 품습니다. 여부피도 $\frac{5^2}{5} = 5$이므로 이 경우에는 두 격자가 같습니다.
:::

:::counterexample[$h$가 $q^n$보다 작은 $q = 6$, $A = (2\ \ 4)$]
$2z_1 + 4z_2$는 짝수이므로 $6$으로 나눈 나머지는 $0$, $2$, $4$뿐입니다. $h = 3$이고 $\mathfrak{L}_6^{\perp}(A)$의 여부피는 $6$이 아니라 $3$입니다. 합동식 $2z_1 + 4z_2 \equiv 0 \pmod 6$은 $z_1 + 2z_2 \equiv 0 \pmod 3$과 같습니다.
:::

## 확인 질문

:::check[$q = 1$이면 두 격자는 무엇인가?]
모든 정수가 법 $1$로 합동이므로 둘 다 $\mathbb{Z}^m$입니다. $h = 1$이고 여부피도 $1$입니다.
:::

:::check[$A$에 $q$의 배수로만 된 행을 하나 더하면 $\mathfrak{L}_q^{\perp}(A)$가 바뀌는가?]
바뀌지 않습니다. 새 합동식은 언제나 성립하기 때문입니다. $h$도 그대로입니다. 다만 (1)의 한계 $q^n$은 $q^{n+1}$로 나빠집니다.
:::
