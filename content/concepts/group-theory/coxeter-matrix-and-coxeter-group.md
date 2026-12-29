---
title: 콕세터 행렬과 콕세터 군
title_en: Coxeter Matrices and Coxeter Groups
aliases: [콕세터 행렬, 콕세터 군, 표준 생성원, 땋임 관계, 번갈은 곱, 콕세터 관계, Coxeter matrix, Coxeter group, Coxeter relations, braid relation, sign homomorphism]
kind: definition
field: group-theory
msc: ["20F55", "20F05"]
level: undergrad
summary: "두 생성원의 곱의 지수만 적은 대칭인 표가 콕세터 행렬이고, 그 표의 관계로 정한 군이 콕세터 군이다. 이 군에서 나가는 준동형을 만드는 법과 부호 준동형을 얻고, 관계를 두 번갈은 곱의 등식으로 고쳐 쓰며, 생성원이 둘 이하인 경우를 모두 구한다."
requires: [set, function, mathematical-induction, even-and-odd, group, group-basic-properties, subgroup-examples, laws-of-exponents, order-of-an-element, group-homomorphism, group-isomorphism, external-direct-product, symmetric-group, cycle-permutation, dihedral-group, finite-product-in-a-group, free-group, group-presentation, changing-a-presentation, presentations-of-dihedral-and-quaternion-groups, infinite-dihedral-group]
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1 Coxeter groups, 1.1, p.10–11"
    checked: original
    note: "출처는 유한집합 S 로 첨자를 붙인 행렬로 콕세터 행렬을 정하고, 같은 관계로 군을 정하며, 생성원을 모두 −1 로 보내는 준동형 sgn 을 둔다. 이 항목은 첨자를 1, …, n 으로 붙이고 n = 0 을 허용하며, sgn 을 치환의 부호와 구별해 ε 로 쓴다. sgn 이 있으므로 생성원이 항등원이 아니라는 논법은 출처와 같다."
  - ref: geck-malle-reflection-groups
    loc: "2.1, p.10"
    checked: original
    note: "출처는 관계를 두 번갈은 곱의 등식으로 쓸 수 있다고 적는다. (4)는 그 까닭을 증명한다. 출처의 S 는 공집합이 아니다. 예 '이웃한 호환 셋' 은 출처가 든 대칭군과 그 생성원에서 원소가 넷인 경우이다."
  - ref: mathlib4-coxeter-groups
    loc: "CoxeterMatrix, Mathlib/GroupTheory/Coxeter/Matrix.lean:67; CoxeterMatrix.relation, Mathlib/GroupTheory/Coxeter/Basic.lean:100; CoxeterMatrix.reindexGroupEquiv, Mathlib/GroupTheory/Coxeter/Basic.lean:125; CoxeterSystem.wordProd_braidWord_eq, Mathlib/GroupTheory/Coxeter/Basic.lean:506; CoxeterSystem.lengthParity, Mathlib/GroupTheory/Coxeter/Length.lean:128"
    checked: original
    note: "출처는 관계가 없음을 0 으로 적고 첨자의 집합이 무한해도 된다. (6)은 reindexGroupEquiv 와 같은 내용이다. 길이의 홀짝을 주는 준동형 lengthParity 는 (3)의 ε 과 같은 것을 덧셈으로 적은 것이고, wordProd_braidWord_eq 는 (4)에서 관계로부터 두 번갈은 곱의 등식을 얻는 쪽이다."
  - ref: singla-finite-coxeter-groups
    loc: "1.2절, Example 1.12, Definition 1.15 p.4; 1.4절, 첫 문단 p.6"
    checked: original
    note: "출처는 콕세터 행렬을 콕세터 계에서 읽어 낸 위수의 행렬로 정하고, 이 항목은 행렬을 먼저 두고 군을 만든다. 생성원이 둘이면 이면체군이라는 것을 (5)처럼 적는다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.1 Coxeter Systems, p.13"
    checked: original
    note: "행렬을 먼저 두고 같은 관계로 군을 정하는 순서가 이 항목과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 기하 표현과 충실성의 증명을 줄마다 다시 따지고 작은 군에서 부호와 길이를 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
표시 $\langle S \mid R \rangle$과 류 $\overline{g}$, "관계를 지킨다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이고, 군의 원소의 열과 그 곱은 [[finite-product-in-a-group|군의 유한 곱]], 위수는 [[order-of-an-element|원소의 위수]]의 것이다. 군의 항등원은 $1$로 쓴다. $\{1, -1\}$은 [[subgroup-examples|부분군의 예]]의 (3)의 군이고 그 연산은 실수의 곱셈이다. 이 항목에서 $n$은 $0$ 이상인 정수이다.

**콕세터 행렬.** $\infty$는 수가 아닌 기호 하나이다. $1$ 이상 $n$ 이하인 정수의 순서쌍 $(i, j)$마다 자연수이거나 $\infty$인 값 $m(i, j)$를 정한 함수 $M$이 크기가 $n$인 **콕세터 행렬**(Coxeter matrix)인 것은 정확히 다음 두 조건이 성립할 때이다.

- 모든 $i$에서 $m(i, i) = 1$이다.
- $i \ne j$이면 $m(i, j) = m(j, i)$이고 $m(i, j) \ne 1$이다.

곧 $i \ne j$이면 $m(i, j)$는 $2$ 이상인 정수이거나 $\infty$이다. $m(i, j)$가 자연수인 것을 $m(i, j)$가 **유한하다**고 한다. $n = 0$이면 콕세터 행렬은 하나뿐이다.

**콕세터 군.** $M$이 크기가 $n$인 콕세터 행렬이고 $a_1, \dots, a_n$이 서로 다른 글자라 하자. $m(i, j)$가 유한한 모든 $(i, j)$에 대한 관계 $(a_i a_j)^{m(i,j)} = 1$ 전체로 정한 군
$$
\begin{aligned}
W(M) = \langle &a_1, \dots, a_n \mid \\
&(a_i a_j)^{m(i,j)} = 1 \\
&(m(i, j) \text{가 유한}) \rangle
\end{aligned}
$$
를 $M$의 **콕세터 군**(Coxeter group)이라 하고, $\overline{a_1}, \dots, \overline{a_n}$을 $W(M)$의 **표준 생성원**이라 한다. $i = j$인 관계는 $a_i^2 = 1$이다. $m(i, j) = \infty$인 쌍에는 관계를 두지 않는다. 아래에서 $s_i = \overline{a_i}$로 쓴다.

**번갈은 곱.** $g$, $h$가 군의 원소이고 $q$가 $0$ 이상인 정수일 때, $g$로 시작해 $g$와 $h$가 번갈아 나오는 길이 $q$인 열, 곧 홀수 번째 항이 $g$이고 짝수 번째 항이 $h$인 열의 곱을 $\operatorname{alt}_q(g, h)$로 쓴다. $\operatorname{alt}_0(g, h) = 1$, $\operatorname{alt}_1(g, h) = g$, $\operatorname{alt}_2(g, h) = gh$, $\operatorname{alt}_3(g, h) = ghg$이다.

다음이 성립한다.

1. (관계 줄이기) 모든 $i$에서 $s_i^2 = 1$이고, $W(M)$의 모든 원소는 $0$ 이상인 정수 $k$와 $1$ 이상 $n$ 이하인 정수의 열 $i_1, \dots, i_k$에 대한 곱 $s_{i_1} \cdots s_{i_k}$이다. $(a_i a_j)^{m(i,j)} = 1$ 가운데 $i > j$인 것을 모두 빼고 정한 군도 $W(M)$과 같은 군이다.
2. (보편 성질) $G$가 군이고 $g_1, \dots, g_n \in G$라 하자. 모든 $i$에서 $f(s_i) = g_i$인 준동형 $f : W(M) \to G$가 있는 것은 정확히, 모든 $i$에서 $g_i^2 = 1$이고 $i < j$이며 $m(i, j)$가 유한한 모든 $i$, $j$에서 $(g_i g_j)^{m(i,j)} = 1$일 때이다. 그때 이런 $f$는 하나뿐이다.
3. (부호) 모든 $i$에서 $\varepsilon(s_i) = -1$인 준동형 $\varepsilon : W(M) \to \{1, -1\}$이 정확히 하나 있고, $\varepsilon(s_{i_1} \cdots s_{i_k}) = (-1)^k$이다. 따라서 모든 $i$에서 $s_i \ne 1$이고 $\operatorname{ord}(s_i) = 2$이다. 이 $\varepsilon$을 $W(M)$의 **부호 준동형**이라 한다.
4. (땋임 관계) $g$, $h$가 군 $G$의 원소이고 $g^2 = h^2 = 1$이면 $0$ 이상인 모든 정수 $q$에서
   $$
   (gh)^q = \operatorname{alt}_q(g, h)\,\operatorname{alt}_q(h, g)^{-1}
   $$
   이다. 따라서 $(gh)^q = 1$인 것은 정확히 $\operatorname{alt}_q(g, h) = \operatorname{alt}_q(h, g)$일 때이다. 특히 (2)에서 조건 $(g_i g_j)^{m(i,j)} = 1$은 $\operatorname{alt}_{m(i,j)}(g_i, g_j) = \operatorname{alt}_{m(i,j)}(g_j, g_i)$로 바꾸어도 된다. 이 등식을 $i$와 $j$의 **땋임 관계**(braid relation)라 한다.
5. (생성원이 둘 이하인 경우)
   - (i) $n = 0$이면 $W(M) = \{1\}$이다.
   - (ii) $n = 1$이면 $W(M) = \{1, s_1\}$이고 원소는 정확히 $2$개이다.
   - (iii) $n = 2$이고 $m = m(1, 2)$가 유한하면 $W(M)$의 원소는 정확히 $2m$개이다. $m \ge 3$이면 $s_1$을 $rs$로, $s_2$를 $s$로 보내는 $W(M)$에서 [[dihedral-group|이면체군]] $D_m$으로의 동형사상이 있다. $m = 2$이면 $W(M) \cong \mathbb{Z}_2 \times \mathbb{Z}_2$이다.
   - (iv) $n = 2$이고 $m(1, 2) = \infty$이면 $s_1$을 $\tau\sigma$로, $s_2$를 $\sigma$로 보내는 $W(M)$에서 [[infinite-dihedral-group|무한 이면체군]] $\operatorname{D}_\infty$로의 동형사상이 있다. 특히 $W(M)$은 무한군이다.
6. (번호 바꾸기) $\rho$가 $\{1, \dots, n\}$의 치환이고 $m'(i, j) = m(\rho(i), \rho(j))$라 하자. $m'$은 콕세터 행렬 $M'$을 정하고, 모든 $i$에서 $W(M')$의 $i$번째 표준 생성원을 $W(M)$의 $\rho(i)$번째 표준 생성원으로 보내는 동형사상 $W(M') \to W(M)$이 정확히 하나 있다.
:::

:::english
The presentation $\langle S \mid R \rangle$, the class $\overline{g}$ and "respects the relations" are as in the entry on groups given by generators and relations; finite sequences in a group and their products, and the order of an element, are as in their entries. The identity of a group is written $1$. $\{1, -1\}$ is the group with multiplication of real numbers. In this entry $n$ is an integer with $n \ge 0$.

**Coxeter matrices.** Let $\infty$ be a symbol which is not a number. A function $M$ assigning to every ordered pair $(i, j)$ of integers from $1$ to $n$ a value $m(i, j)$ which is a natural number or $\infty$ is a **Coxeter matrix** of size $n$ if and only if $m(i, i) = 1$ for all $i$, and $m(i, j) = m(j, i) \ne 1$ whenever $i \ne j$. So for $i \ne j$ the value $m(i, j)$ is an integer at least $2$ or $\infty$. We say that $m(i, j)$ is **finite** if it is a natural number. For $n = 0$ there is exactly one Coxeter matrix.

**Coxeter groups.** Let $M$ be a Coxeter matrix of size $n$ and let $a_1, \dots, a_n$ be distinct letters. The group $W(M)$ with generators $a_1, \dots, a_n$ and relations $(a_i a_j)^{m(i,j)} = 1$ for all $(i, j)$ with $m(i, j)$ finite is the **Coxeter group** of $M$, and $\overline{a_1}, \dots, \overline{a_n}$ are its **standard generators**. The relation for $i = j$ is $a_i^2 = 1$. There is no relation for a pair with $m(i, j) = \infty$. Below we write $s_i = \overline{a_i}$.

**Alternating products.** For elements $g$, $h$ of a group and an integer $q \ge 0$, $\operatorname{alt}_q(g, h)$ is the product of the sequence of length $q$ whose odd-numbered terms are $g$ and whose even-numbered terms are $h$. So $\operatorname{alt}_0(g, h) = 1$, $\operatorname{alt}_1(g, h) = g$, $\operatorname{alt}_2(g, h) = gh$, $\operatorname{alt}_3(g, h) = ghg$.

The following hold.

(1) (Fewer relations) $s_i^2 = 1$ for all $i$, and every element of $W(M)$ is a product $s_{i_1} \cdots s_{i_k}$ with an integer $k \ge 0$ and a sequence $i_1, \dots, i_k$ of integers from $1$ to $n$. Omitting all relations $(a_i a_j)^{m(i,j)} = 1$ with $i > j$ gives the same group $W(M)$.

(2) (Universal property) Let $G$ be a group and $g_1, \dots, g_n \in G$. There is a homomorphism $f : W(M) \to G$ with $f(s_i) = g_i$ for all $i$ if and only if $g_i^2 = 1$ for all $i$ and $(g_i g_j)^{m(i,j)} = 1$ for all $i < j$ with $m(i, j)$ finite. In that case there is only one such $f$.

(3) (Sign) There is exactly one homomorphism $\varepsilon : W(M) \to \{1, -1\}$ with $\varepsilon(s_i) = -1$ for all $i$, and $\varepsilon(s_{i_1} \cdots s_{i_k}) = (-1)^k$. Hence $s_i \ne 1$ and $\operatorname{ord}(s_i) = 2$ for all $i$. This $\varepsilon$ is the **sign homomorphism** of $W(M)$.

(4) (Braid relations) If $g$, $h$ are elements of a group $G$ with $g^2 = h^2 = 1$, then $(gh)^q = \operatorname{alt}_q(g, h)\,\operatorname{alt}_q(h, g)^{-1}$ for every integer $q \ge 0$. Hence $(gh)^q = 1$ if and only if $\operatorname{alt}_q(g, h) = \operatorname{alt}_q(h, g)$. In particular the condition $(g_i g_j)^{m(i,j)} = 1$ in (2) may be replaced by $\operatorname{alt}_{m(i,j)}(g_i, g_j) = \operatorname{alt}_{m(i,j)}(g_j, g_i)$. This equality is called the **braid relation** of $i$ and $j$.

(5) (At most two generators) (i) If $n = 0$ then $W(M) = \{1\}$. (ii) If $n = 1$ then $W(M) = \{1, s_1\}$ has exactly $2$ elements. (iii) If $n = 2$ and $m = m(1, 2)$ is finite, then $W(M)$ has exactly $2m$ elements. If $m \ge 3$, there is an isomorphism from $W(M)$ to the dihedral group $D_m$ sending $s_1$ to $rs$ and $s_2$ to $s$. If $m = 2$, then $W(M) \cong \mathbb{Z}_2 \times \mathbb{Z}_2$. (iv) If $n = 2$ and $m(1, 2) = \infty$, there is an isomorphism from $W(M)$ to the infinite dihedral group $\operatorname{D}_\infty$ sending $s_1$ to $\tau\sigma$ and $s_2$ to $\sigma$. In particular $W(M)$ is infinite.

(6) (Renumbering) Let $\rho$ be a permutation of $\{1, \dots, n\}$ and $m'(i, j) = m(\rho(i), \rho(j))$. Then $m'$ defines a Coxeter matrix $M'$, and there is exactly one isomorphism $W(M') \to W(M)$ sending the $i$th standard generator of $W(M')$ to the $\rho(i)$th standard generator of $W(M)$ for all $i$.
:::

## 직관

거울 몇 장을 세워 놓았다고 합시다. 거울 하나에 두 번 비추면 제자리로 돌아옵니다. 두 거울에 차례로 비추면 회전이 되는데, 두 거울의 각이 $\pi$를 $m$으로 나눈 것이면 그 회전을 $m$번 해서 처음 제자리로 옵니다. 콕세터 행렬은 거울은 잊고 이 수 $m$만 적은 표이고, 콕세터 군은 그 표에 적힌 약속과 거기서 어쩔 수 없이 따라 나오는 등식만 성립하는 군입니다. 표의 $\infty$는 두 거울 사이에 아무 약속도 없다는 표시입니다.

약속을 적는 방법은 두 가지입니다. $(gh)^3 = 1$은 $ghg = hgh$와 같은 말입니다. 뒤의 꼴은 "번갈아 세 번 비출 때 어느 거울로 시작해도 같다"고 읽힙니다. (4)는 이것이 모든 길이에서 통한다는 것입니다.

표만 보고는 바로 알 수 없는 것도 있습니다. 관계에서 뜻하지 않은 등식이 따라 나올 수 있으므로, $s_i$와 $s_j$가 다른지, $s_i s_j$의 위수가 정말 $m(i, j)$인지는 따로 따져야 합니다. (3)의 부호 준동형은 $s_i$가 항등원이 아니라는 것까지는 알려 주지만, 모든 $s_i$를 같은 값으로 보내므로 $s_i$끼리는 가르지 못합니다.

## 성질의 증명

:::proof
$S = \{a_1, \dots, a_n\}$이라 하고, 표시에 관한 번호는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다.

**(1)** $m(i, i) = 1$이므로 $(a_i a_i)^1 = a_i^2$이 관계이고, 표시의 (1)에 의해 $s_i^2 = 1$이다. 따라서 $s_i^{-1} = s_i$이고, 표시의 (2)에 의해 모든 원소는 $s_{i_1} \cdots s_{i_k}$ 꼴이다. $i > j$인 관계를 뺀 나머지로 정한 군을 $W'$이라 하자. $W'$에서도 $\overline{a_i}^{\,2} = 1$이다. $i > j$이고 $m = m(i, j)$가 유한하면 $m(j, i) = m$이고 $W'$에서 $(\overline{a_j}\,\overline{a_i})^m = 1$이다. $\overline{a_i}\,\overline{a_j} = (\overline{a_j}\,\overline{a_i})^{-1}$이므로 $(\overline{a_i}\,\overline{a_j})^m = \bigl((\overline{a_j}\,\overline{a_i})^m\bigr)^{-1} = 1$이다([[laws-of-exponents|지수법칙]]의 (2), (3)). 곧 뺀 관계는 모두 남은 관계의 따름 관계이고, [[changing-a-presentation|표시를 바꾸는 방법]]의 (1)의 (i)에 의해 $W' = W(M)$이다.

**(2)** (1)의 마지막 문장에 의해 $W(M)$은 $a_i^2 = 1$과 $i < j$인 관계만으로 정한 군이다. $a_i$에서의 값이 $g_i$인 함수가 이 관계를 지킨다는 것이 바로 적힌 조건이므로 표시의 (3)에서 따른다.

**(3)** $g_i = -1$로 두면 $g_i^2 = 1$이고 $g_i g_j = 1$이므로 (2)의 조건이 성립한다. $\varepsilon$은 준동형이므로 $\varepsilon(s_{i_1} \cdots s_{i_k}) = (-1)^k$이다([[finite-product-in-a-group|군의 유한 곱]]의 (7), (6)). $\varepsilon(s_i) \ne 1 = \varepsilon(1)$이므로 $s_i \ne 1$이고, $s_i^2 = 1$이므로 $\operatorname{ord}(s_i) = 2$이다.

**(4)** $q = 0$이면 양변이 $1$이다. $q \ge 1$이라 하자. $(gh)^q$은 길이 $2q$인 열 $g, h, g, h, \dots, g, h$의 곱이고, 그 $k$번째 항은 $k$가 홀수이면 $g$, 짝수이면 $h$이다. 처음 $q$개의 곱은 $\operatorname{alt}_q(g, h)$이다. $\operatorname{alt}_q(h, g)$의 열의 $k$번째 항을 $y_k$라 하면 $y_k$는 $k$가 홀수이면 $h$, 짝수이면 $g$이다. $y_k^{-1} = y_k$이므로 $\operatorname{alt}_q(h, g)^{-1} = y_q y_{q-1} \cdots y_1$이고(군의 유한 곱의 (5)), 오른쪽 열의 $l$번째 항은 $y_{q+1-l}$이다. $q + 1 - l$이 홀수인 것은 정확히 $q + l$이 짝수일 때이므로, $y_{q+1-l}$은 길이 $2q$인 열의 $q + l$번째 항과 같다. 두 열을 이어 붙이면(군의 유한 곱의 (3)) 등식을 얻는다. 나머지는 이 등식에서 바로 나온다.

**(5)** (i) 생성원이 없으므로 표시의 (7)에 의해 원소가 하나이다. (ii) (1)에 의해 모든 원소는 $s_1$의 거듭제곱이고 $s_1^2 = 1$이므로 $1$이거나 $s_1$이며, (3)에 의해 둘은 다르다.

$n = 2$라 하자. (1)에 의해 $W(M)$은 $a_1^2 = 1$, $a_2^2 = 1$과, $m = m(1, 2)$가 유한할 때 $(a_1 a_2)^m = 1$로 정한 군이다. $a_1$, $a_2$의 이름을 $c$, $d$로 바꾼다(표시를 바꾸는 방법의 (3)).

(iii) [[presentations-of-dihedral-and-quaternion-groups|이면체군과 사원수군의 표시]]의 (5)에 의해 이 군은 그 항목의 $P_m$과 동형이고, 같은 항목의 (4)의 (iii)에 의해 원소는 정확히 $2m$개이다. $m \ge 3$이면 같은 (5)가 $c$에서 $rs$, $d$에서 $s$를 값으로 하는 함수로 $D_m$이 이 표시를 갖는다고 말한다. $m = 2$이면 같은 항목의 (4)의 (ii)에 의해 $P_2 \cong \mathbb{Z}_2 \times \mathbb{Z}_2$이다.

(iv) 무한 이면체군의 (4)의 (ii)에 의해 $\operatorname{D}_\infty$는 $c$에서 $\tau\sigma$, $d$에서 $\sigma$를 값으로 하는 함수로 표시 $\langle c, d \mid c^2 = 1,\ d^2 = 1 \rangle$을 갖고, 그 항목의 (3)에 의해 무한군이다.

**(6)** $m'(i, i) = m(\rho(i), \rho(i)) = 1$이고, $i \ne j$이면 $\rho(i) \ne \rho(j)$이므로 $m'(i, j) = m'(j, i) \ne 1$이다. $W(M')$의 표준 생성원을 $s'_i$라 하자. $s_{\rho(i)}^2 = 1$이고 $m'(i, j)$가 유한하면 $(s_{\rho(i)} s_{\rho(j)})^{m'(i,j)} = 1$이므로 (2)에 의해 $f(s'_i) = s_{\rho(i)}$인 준동형 $f : W(M') \to W(M)$이 정확히 하나 있다. $m(i, j) = m'(\rho^{-1}(i), \rho^{-1}(j))$이므로 같은 까닭으로 $f'(s_i) = s'_{\rho^{-1}(i)}$인 준동형 $f' : W(M) \to W(M')$이 있다. $f' \circ f$와 $f \circ f'$은 표준 생성원을 모두 고정하므로 (2)의 유일성에 의해 항등함수이고, $f$는 동형사상이다.
:::

## 예시와 반례

:::example[모든 두 생성원이 교환하는 경우]
$n = 3$이고 $i \ne j$이면 $m(i, j) = 2$라 합시다. (4)에 의해 땋임 관계는 $s_i s_j = s_j s_i$입니다. 그래서 글자의 순서를 바꾸어 모을 수 있고, $W(M)$의 모든 원소는 $e_1, e_2, e_3 \in \{0, 1\}$에 대한 $s_1^{e_1} s_2^{e_2} s_3^{e_3}$입니다. 많아야 $8$개입니다.

이 여덟 개는 서로 다릅니다. $k = 1, 2, 3$마다 $s_k$를 $-1$로, 나머지 두 생성원을 $1$로 보내는 준동형 $\chi_k : W(M) \to \{1, -1\}$이 (2)에 의해 있고, $\chi_k$는 위의 원소를 $(-1)^{e_k}$로 보냅니다. 세 값으로 $e_1$, $e_2$, $e_3$이 정해집니다. 따라서 $W(M)$의 원소는 정확히 $8$개입니다.
:::

:::example[이웃한 호환 셋]
$m(1, 2) = m(2, 3) = 3$, $m(1, 3) = 2$라 합시다. [[symmetric-group|대칭군]] $S_4$에서 $g_1 = (1\ 2)$, $g_2 = (2\ 3)$, $g_3 = (3\ 4)$는 제곱이 모두 항등치환이고, $g_1 g_2 = (1\ 2\ 3)$과 $g_2 g_3 = (2\ 3\ 4)$의 세제곱, $g_1 g_3 = (1\ 2)(3\ 4)$의 제곱도 항등치환입니다. (2)에 의해 $s_i$를 $g_i$로 보내는 준동형 $W(M) \to S_4$가 하나 있습니다. (4)의 꼴로 쓰면 $g_1 g_2 g_1 = g_2 g_1 g_2 = (1\ 3)$입니다.

이 준동형이 단사인지는 이것만으로 알 수 없습니다. 관계가 성립하는 것과 그 관계만으로 군이 정해지는 것은 다른 일입니다.
:::

:::counterexample[대칭이 아닌 표]
$m(1, 2) = 2$, $m(2, 1) = 3$처럼 대칭이 아닌 표로 같은 꼴의 관계를 적으면 $(s_1 s_2)^2 = 1$이고 $(s_2 s_1)^3 = 1$입니다. $s_2 s_1 = (s_1 s_2)^{-1}$이므로 $(s_1 s_2)^3 = 1$이기도 하고, 둘을 합하면 $s_1 s_2 = 1$, 곧 $s_1 = s_2$가 됩니다. 두 값 가운데 어느 것도 $s_1 s_2$의 위수가 아닙니다. 콕세터 행렬에 대칭을 요구하는 까닭이 이것입니다. $i \ne j$인데 $m(i, j) = 1$로 두어도 $s_i = s_j$가 되어 생성원 하나가 군더더기가 됩니다.
:::

## 확인 질문

:::check[$m(1, 2) = 3$, $m(2, 3) = 4$, $m(1, 3) = 2$일 때 $W(M)$에서 $\{1, -1\}$로 가는 준동형은 몇 개인가?]
$4$개입니다. (2)에 의해 $g_1, g_2, g_3 \in \{1, -1\}$이 $(g_1 g_2)^3 = 1$, $(g_2 g_3)^4 = 1$, $(g_1 g_3)^2 = 1$을 만족하면 됩니다. 제곱이 모두 $1$이므로 지수가 짝수인 두 조건은 늘 성립하고, 첫 조건은 $g_1 g_2 = 1$, 곧 $g_1 = g_2$입니다. $g_2$와 $g_3$을 마음대로 고르면 되므로 $2 \cdot 2 = 4$개입니다.
:::

:::check[$n = 2$이고 $m(1, 2) = 5$일 때 $s_1 s_2 s_1 s_2 s_1 s_2 s_1$을 글자 세 개의 곱으로 쓰면?]
$s_2 s_1 s_2$입니다. (4)에 의해 처음 다섯 글자 $s_1 s_2 s_1 s_2 s_1$은 $s_2 s_1 s_2 s_1 s_2$와 같습니다. 따라서 주어진 곱은 $s_2 s_1 s_2 s_1 s_2 \cdot s_2 s_1$이고, $s_2^2 = 1$과 $s_1^2 = 1$을 차례로 쓰면 $s_2 s_1 s_2$가 남습니다.
:::
