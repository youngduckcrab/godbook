---
title: 부분가군
title_en: Submodule
aliases: [R-부분가군, 영부분가군, submodule, R-submodule]
kind: definition
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: R-가군 M 의 부분집합이 덧셈군의 부분군이고 스칼라배에 닫혀 있을 때 부분가군이라 한다. 판정법, 제한한 연산으로 가군이 된다는 것과 그 역, 합이 부분가군에 머문다는 것을 보이고, R 의 부분가군은 아이디얼, 체 위에서는 부분공간, ℤ-가군과 ℤₙ-가군에서는 부분군이라는 것을 보인다.
requires: [subset, function, adding-or-removing-an-element, binary-operation, group, subgroup, subgroup-criteria, number-groups, power-in-a-group, finite-sums-in-a-ring, ring, ideal, field, vector-space, subspace, vector-space-over-a-field, span-and-independence-over-a-field, ring-examples, integers-modulo-n, matrix-over-a-ring, module, modules-vector-spaces-and-abelian-groups]
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Modules and Algebras 절의 Modules 소절: 'Submodule'(def-submodule), source/main.ptx:13565–13586과 그 뒤 문단 13588–13590; 번호 없는 예 'Submodules', 13592–13619; 'Examples of Modules'(ex-modules)의 셋째 예, 13457; 예 'ℤ-modules and Quotients'(exe-z-modules-and-quotients), 14203–14208. Bases, Free Modules, Vector Spaces 장, Vector Spaces 절의 Every Vector Space has a Basis 소절: 'Basis of Subspaces Extend'(cor-basis-of-subspaces-extend)의 진술, 15501"
    checked: original
    note: "출처는 1 을 갖는 환 R 과 왼쪽 R-가군 M 에 대하여 R-부분가군을 '덧셈에 관한 M 의 부분군이고(그래서 0 ∈ N, n ∈ N 이면 −n ∈ N, n₁, n₂ ∈ N 이면 n₁ + n₂ ∈ N) 모든 r ∈ R, n ∈ N 에서 rn ∈ N 인 부분집합 N' 으로 정의한다(13569–13579). 이 항목의 정의와 같다. 정의 뒤 문단(13589)은 '같은 덧셈과 스칼라배로 R-가군인 M 의 부분집합' 으로 정의해도 같다고 말하고, 이것이 (2)의 두 방향이다. 출처는 그 동치를 증명하지 않는다. (1)의 판정법 (b)(c)를 출처는 따로 진술하지 않는다(검색어 'submodule', 'nonempty', 'non-empty', 'closed under', 'rm + n', 'criterion', 'if and only if' 로 원본 전체를 찾고 'Intro to Modules' 장의 블록을 13216 부터 처음부터 읽었다). 출처 연습문제 'Closure Properties of Modules'(thm-mod-closure, 13491–13515)의 풀이(13513)는 부분가군임을 '덧셈에 관한 부분군이고 R 의 원소의 스칼라배에 닫혀 있다' 로, 곧 정의의 두 조건으로 확인한다. (6)은 예 'Submodules' 의 첫 문장 'A subset I of a ring R is a (left) submodule of R if and only if it is a (left) ideal'(13598)과 같고, 이 항목은 가환환이므로 왼쪽·오른쪽을 나누지 않는다. 'Examples of Modules' 의 셋째 예(13457)는 왼쪽 아이디얼 I 가 왼쪽 R-가군이라고 적는다. 같은 예 'Submodules' 는 이어서 IM(13604–13605)과 {m ∈ M : 모든 a ∈ I 에서 am = 0}(13611–13613)이 부분가군이라고 적는다. (8)의 첫 문장은 예 'ℤ-modules and Quotients' 의 둘째 문장 'Submodules and quotient ℤ-modules are the same things as subgroups and quotients of abelian groups'(14206)와 같다. (7)은 출처가 'subspace (i.e., submodule)'(15501)로 체 위의 부분공간과 부분가군을 같은 말로 쓰는 것과 같고, Vector Spaces 절의 Every Vector Space has a Basis 소절의 문단(15331)도 'sub-vector space (i.e., sub-module)' 이라고 적는다. (8)의 'ℤ 의 부분가군은 nℤ' 는 Ideals and Quotient Rings 장 Ideals 절의 예(11604)의 'The ideals of ℤ are nℤ' 와 같은 결론이다. 출처 13621–13647 의 연습문제는 초른의 보조정리를 쓰므로 이 사이트는 쓰지 않는다. 예시 '$\\mathbb{Z}_6$-가군 $\\mathbb{Z}_6$의 부분가군' 은 (9)를 쓰는 계산이다. 반례 '두 좌표축의 합집합' 은 Ideals 절의 연습문제 'Union of Ideals Need not be an Ideal'(exe-the-union-of-ideals-need-not-be-an-ideal, 11698–11702)이 묻는 것과 같은 발상이다(그 연습문제는 'Give an example' 뿐이다). 확인 질문 '$\\mathbb{Z}$-가군 $\\mathbb{Z}$의 부분가군 가운데 $6$과 $15$를 모두 품는 것은?' 은 출처 'Generated Ideals and ℤ'(exe-generated-ideals-and-z, 11829–11849)가 ℤ 에서 두 원소가 생성하는 아이디얼을 gcd 로 적는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$이 [[module|가군]]의 뜻에서 $R$-가군이라 하자. $0_M$, $-x$, 스칼라배, 정수배 $q \cdot x$, 합 $\sum$은 그 항목의 것이고, 덧셈군 $(M, +)$의 부분군은 [[subgroup|부분군]]의 뜻이다.

**정의.** $M$의 [[subset|부분집합]] $N$이 $M$의 **부분가군**(submodule) 또는 **$R$-부분가군**인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- (i) $N$은 덧셈군 $(M, +)$의 부분군이다.
- (ii) 모든 $r \in R$와 모든 $x \in N$에 대하여 $rx \in N$이다.

"$N$은 $M$의 부분가군이다"는 기호로 줄이지 않고 말로 쓴다. 다음이 성립한다. 아래에서 $N$은 $M$의 부분집합이다.

1. (판정법) 다음 세 조건은 서로 동치이다.
   - (a) $N$은 $M$의 부분가군이다.
   - (b) $N \ne \emptyset$이고, 모든 $x, y \in N$에서 $x + y \in N$이며, 모든 $r \in R$와 $x \in N$에서 $rx \in N$이다.
   - (c) $N \ne \emptyset$이고, 모든 $r \in R$와 모든 $x, y \in N$에서 $rx + y \in N$이다.

   $N$이 부분가군이면 $0_M \in N$이고, $x \in N$이면 $-x \in N$이다.
2. (제한한 연산으로 가군) $N$이 $M$의 부분가군이면, $M$의 덧셈을 $N$으로 제한한 연산([[binary-operation|이항연산]]의 (3))과, 스칼라배를 $R \times N$으로 [[adding-or-removing-an-element|제한]]한 함수(값이 모두 $N$에 속하므로 $R \times N$에서 $N$으로의 함수로 선언한 것)로 $N$은 $R$-가군이다. 이 가군의 영원은 $0_M$이고, $x \in N$의 덧셈의 역원은 $-x$이며, 정수배 $q \cdot x$와 $N$의 원소의 합 $\sum$은 $M$에서 계산한 것과 같다. 거꾸로 $N$이 $M$의 덧셈과 스칼라배에 닫혀 있고(모든 $x, y \in N$, $r \in R$에서 $x + y \in N$, $rx \in N$) 위처럼 제한한 두 연산으로 $R$-가군이면 $N$은 $M$의 부분가군이다.
3. (합이 머문다) $N$이 $M$의 부분가군이고, $m - 1 \le n$인 정수 $m$, $n$과 $m \le k \le n$인 번호 $k$마다 $r_k \in R$와 $x_k \in N$이 정해져 있으면 $\sum_{k=m}^{n} r_k x_k \in N$이다. 특히 $n = m - 1$인 빈 합 $0_M$은 $N$에 속한다.
4. (영부분가군과 $M$ 자신) $\{0_M\}$과 $M$은 $M$의 부분가군이다. $\{0_M\}$을 $M$의 **영부분가군**(zero submodule)이라 하고 $\{0\}$으로도 쓴다. (2)로 본 가군 $\{0_M\}$은 [[module|가군]]의 (4)의 영가군이다.
5. (부분가군의 부분가군) $N$이 $M$의 부분가군이고 $P \subseteq N$이라 하자. $P$가 (2)로 본 $R$-가군 $N$의 부분가군인 것은 정확히 $P$가 $M$의 부분가군일 때이다.
6. ($R$의 부분가군) $R$를 [[module|가군]]의 (3)의 (i)로 $R$-가군으로 보면, $R$의 부분집합 $I$가 그 부분가군인 것은 정확히 $I$가 $R$의 [[ideal|아이디얼]]일 때이다.
7. (체 위의 부분가군) $F$가 [[field|체]]이고 $M$이 $F$-가군, 곧 ([[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해) $F$ 위의 벡터공간이면, $M$의 부분집합이 부분가군인 것은 정확히 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 뜻에서 부분공간일 때이다. $F = \mathbb{R}$이면 이것은 다시 정확히 [[subspace|부분공간]]의 (S1)–(S3)을 만족할 때이다.
8. ($\mathbb{Z}$-가군의 부분가군) $(G, +)$가 아벨군이고 가군과 벡터공간·아벨군의 (2)에 의해 $\mathbb{Z}$-가군으로 보면, $G$의 부분집합이 그 부분가군인 것은 정확히 덧셈군 $(G, +)$의 부분군일 때이다. 특히 $\mathbb{Z}$-가군 $\mathbb{Z}$의 부분가군은 정확히 $0$ 이상의 정수 $n$에 대한 $n\mathbb{Z}$이다([[ideal|아이디얼]]의 (7)).
9. ($\mathbb{Z}_n$-가군의 부분가군) $n \ge 2$이고 $M$이 $\mathbb{Z}_n$-가군이면, $M$의 부분집합이 그 부분가군인 것은 정확히 덧셈군 $(M, +)$의 부분군일 때이다.
:::

:::english
Let $R$ be a commutative ring with unity and $M$ an $R$-module in the sense of the entry on modules. $0_M$, $-x$, scalar multiplication, integer multiples $q \cdot x$ and sums $\sum$ are those of that entry, and subgroups of the additive group $(M, +)$ are in the sense of the entry on subgroups.

**Definition.** A subset $N$ of $M$ is a **submodule** or **$R$-submodule** of $M$ exactly when both of the following hold.

- (i) $N$ is a subgroup of the additive group $(M, +)$.
- (ii) $rx \in N$ for all $r \in R$ and all $x \in N$.

"$N$ is a submodule of $M$" is written in words, not abbreviated by a symbol. The following hold. Below, $N$ is a subset of $M$.

1. (Criteria) The following three conditions are equivalent.
   - (a) $N$ is a submodule of $M$.
   - (b) $N \ne \emptyset$, $x + y \in N$ for all $x, y \in N$, and $rx \in N$ for all $r \in R$ and $x \in N$.
   - (c) $N \ne \emptyset$ and $rx + y \in N$ for all $r \in R$ and all $x, y \in N$.

   If $N$ is a submodule, then $0_M \in N$, and $-x \in N$ whenever $x \in N$.
2. (A module under the restricted operations) If $N$ is a submodule of $M$, then $N$ is an $R$-module with the restriction of the addition of $M$ to $N$ ((3) of the entry on binary operations) and the restriction of scalar multiplication to $R \times N$ (declared as a function from $R \times N$ to $N$, since all its values lie in $N$). The zero of this module is $0_M$, the additive inverse of $x \in N$ is $-x$, and integer multiples $q \cdot x$ and sums $\sum$ of elements of $N$ are the same as computed in $M$. Conversely, if $N$ is closed under the addition and scalar multiplication of $M$ ($x + y \in N$ and $rx \in N$ for all $x, y \in N$, $r \in R$) and is an $R$-module with the two operations restricted as above, then $N$ is a submodule of $M$.
3. (Sums stay inside) If $N$ is a submodule of $M$, $m$, $n$ are integers with $m - 1 \le n$, and $r_k \in R$ and $x_k \in N$ are given for each index $k$ with $m \le k \le n$, then $\sum_{k=m}^{n} r_k x_k \in N$. In particular the empty sum $0_M$ (the case $n = m - 1$) lies in $N$.
4. (The zero submodule and $M$ itself) $\{0_M\}$ and $M$ are submodules of $M$. $\{0_M\}$ is called the **zero submodule** of $M$ and is also written $\{0\}$. The module $\{0_M\}$ in the sense of (2) is a zero module as in (4) of the entry on modules.
5. (Submodules of a submodule) Let $N$ be a submodule of $M$ and $P \subseteq N$. $P$ is a submodule of the $R$-module $N$ (in the sense of (2)) exactly when $P$ is a submodule of $M$.
6. (Submodules of $R$) If $R$ is regarded as an $R$-module by (3)(i) of the entry on modules, a subset $I$ of $R$ is a submodule exactly when $I$ is an ideal of $R$.
7. (Submodules over a field) If $F$ is a field and $M$ is an $F$-module, that is (by (1) of the entry on modules, vector spaces and abelian groups) a vector space over $F$, then a subset of $M$ is a submodule exactly when it is a subspace in the sense of the entry on span and independence over a field. If $F = \mathbb{R}$, this holds exactly when the subset satisfies (S1)–(S3) of the entry on subspaces.
8. (Submodules of $\mathbb{Z}$-modules) If $(G, +)$ is an abelian group regarded as a $\mathbb{Z}$-module by (2) of the entry on modules, vector spaces and abelian groups, a subset of $G$ is a submodule exactly when it is a subgroup of the additive group $(G, +)$. In particular the submodules of the $\mathbb{Z}$-module $\mathbb{Z}$ are exactly the sets $n\mathbb{Z}$ for integers $n \ge 0$ ((7) of the entry on ideals).
9. (Submodules of $\mathbb{Z}_n$-modules) If $n \ge 2$ and $M$ is a $\mathbb{Z}_n$-module, a subset of $M$ is a submodule exactly when it is a subgroup of the additive group $(M, +)$.
:::

## 직관

부분가군은 "$M$ 안에서 더하기와 스칼라배를 해도 빠져나가지 않는 부분"입니다. 덧셈군의 부분군이라는 조건 (i)이 덧셈 쪽을, 조건 (ii)가 스칼라배 쪽을 맡습니다. (2)는 이 두 조건이 바로 "같은 연산으로 그 자체가 가군"이 되기 위한 조건이라는 것을 말합니다.

스칼라가 무엇인지에 따라 조건 (ii)가 하는 일이 다릅니다. (8), (9)에서처럼 $\mathbb{Z}$나 $\mathbb{Z}_n$의 스칼라배는 덧셈을 되풀이한 것이므로, 덧셈에 닫힌 부분군이면 스칼라배에도 저절로 닫힙니다. 체 $\mathbb{R}$ 위에서는 조건 (ii)가 실제로 일을 합니다. 아래 반례에서 $\mathbb{R}^2$의 두 성분이 모두 정수인 원소 전체는 덧셈에 닫혀 있지만 $\tfrac12$배에 닫혀 있지 않습니다. 환 $R$ 자신에서는 조건 (ii)가 아이디얼의 흡수 조건이 되어 (6)이 나옵니다.

## 증명

:::idea
판정법은 부분군 판정법에 스칼라배 조건을 얹은 것이고, $-x = (-1)x$와 $x + y = 1x + y$가 (c)에서 덧셈과 역원을 되살린다. 일치 진술들은 두 정의의 조건을 하나씩 맞대어 본다.
:::

:::hint
(1)에서 (c)로부터 $0_M \in N$을 얻으려면 $N$의 원소 $x$ 하나를 잡아 $(-1)x + x$를 본다.
:::

:::proof
**1의 증명.** (a)에서 (b): 부분군은 공집합이 아니고 덧셈에 닫혀 있으며([[subgroup|부분군]]의 정의와 (5)), 조건 (ii)가 스칼라배에 닫혀 있음이다.

(b)에서 (c): $r \in R$, $x, y \in N$이면 $rx \in N$이고, 덧셈에 닫혀 있으므로 $rx + y \in N$이다.

(c)에서 (a): $N \ne \emptyset$이므로 $x \in N$이 있다. [[module|가군]]의 (1)의 (ii)에 의해 $(-1)x = -x$이므로 $(-1)x + x = 0_M$이고, (c)에서 $r = -1$, $y = x$로 두면 $0_M \in N$이다. $x \in N$이면 (c)에서 $r = -1$, $y = 0_M$으로 두어 $(-1)x + 0_M = -x \in N$이다. $x, y \in N$이면 가군의 조건 (iv)에 의해 $x + y = 1x + y \in N$이다. [[subgroup-criteria|부분군 판정법]]의 (3)에 의해 $N$은 $(M, +)$의 부분군이다. 또 $r \in R$, $x \in N$이면 (c)에서 $y = 0_M$으로 두어 $rx = rx + 0_M \in N$이므로 조건 (ii)가 성립한다.

마지막 문장은 [[subgroup|부분군]]의 (1), (2)이다.

**2의 증명.** $N$이 부분가군이라 하자. $N$은 $(M, +)$의 부분군이므로 제한한 덧셈으로 $(N, +)$는 군이고, $M$이 아벨군이므로 [[subgroup|부분군]]의 (7)에 의해 아벨군이다. 부분군의 (1), (2)에 의해 그 항등원은 $0_M$이고 $x$의 역원은 $-x$이다. 조건 (ii)에 의해 스칼라배를 $R \times N$으로 제한한 함수의 값은 모두 $N$에 속하므로, 그것을 $R \times N$에서 $N$으로의 함수로 선언할 수 있고 그 값은 $M$에서의 $rx$이다. 가군의 조건 (i)–(iv)의 각 등식은 $M$에서 성립하는 등식이고 양쪽이 $N$에서 계산한 것과 같은 원소이므로 $N$에서도 성립한다. 따라서 $N$은 $R$-가군이다. 정수배가 같다는 것은 [[power-in-a-group|군의 거듭제곱]]의 (5)이고, 합이 같다는 것은 [[finite-sums-in-a-ring|환의 유한 합]]의 (8)이다.

거꾸로 $N$이 두 연산에 닫혀 있고 제한한 연산으로 $R$-가군이라 하자. 그러면 $N$은 덧셈에 닫혀 있고 제한한 덧셈으로 $(N, +)$가 군이므로, 부분군의 정의에 의해 $(M, +)$의 부분군이다. 스칼라배에 닫혀 있다는 가정이 조건 (ii)이다.

**3의 증명.** 조건 (ii)에 의해 모든 $k$에서 $r_k x_k \in N$이고, $N$은 $(M, +)$의 부분군이므로 환의 유한 합의 (8)에 의해 $\sum_{k=m}^{n} r_k x_k \in N$이다.

**4의 증명.** $\{0_M\}$은 공집합이 아니고, $r \in R$이면 가군의 (1)의 (i)에 의해 $r 0_M + 0_M = 0_M + 0_M = 0_M \in \{0_M\}$이다. $M$은 가군의 (4)에 의해 공집합이 아니고, 스칼라배와 덧셈의 값이 $M$에 속한다. (1)의 (c)에 의해 둘 다 부분가군이다. $\{0_M\}$은 원소가 하나이므로 (2)로 본 가군은 가군의 (4)에 의해 영가군이다.

**5의 증명.** $P \subseteq N$이므로 $P$의 원소끼리의 $N$에서의 덧셈과 스칼라배는 $M$에서의 것과 같다. 따라서 "$P \ne \emptyset$이고 모든 $r \in R$, $x, y \in P$에서 $rx + y \in P$"라는 조건은 $N$에서 읽으나 $M$에서 읽으나 같은 조건이고, (1)의 (c)에 의해 두 쪽의 부분가군이 같다.

**6의 증명.** 가군의 (3)의 (i)에 의해 $R$-가군 $R$의 덧셈군은 환 $R$의 덧셈군이고 스칼라배 $rx$는 환의 곱이다. 따라서 부분가군의 조건은 "$I$가 덧셈군 $(R, +)$의 부분군이고 모든 $r \in R$, $a \in I$에서 $ra \in I$"이다. [[ideal|아이디얼]]의 조건은 이것에 더해 모든 $r$, $a$에서 $ar \in I$를 요구한다. $R$가 가환환이므로 $ar = ra$이고, 이 조건은 왼쪽 흡수와 같다. 따라서 두 조건은 동치이다.

**7의 증명.** [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 $M$은 같은 두 연산으로 $F$ 위의 벡터공간이고 영원과 영벡터 $0_M$은 같다. [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)의 (i)에 의해 $W \subseteq M$이 부분공간인 것은 정확히 $W \ne \emptyset$이고 덧셈과 스칼라배에 닫혀 있을 때이고, 이것은 (1)의 (b)이다. $F = \mathbb{R}$이면 같은 항목의 (6)에 의해 부분공간은 정확히 [[subspace|부분공간]]의 (S1)–(S3)을 만족하는 부분집합이다.

**8의 증명.** 부분가군은 정의의 조건 (i)에 의해 부분군이다. 거꾸로 $H$가 $(G, +)$의 부분군이면, 가군과 벡터공간·아벨군의 (2)의 (ii)에 의해 스칼라배는 $na = n \cdot a$이고, [[power-in-a-group|군의 거듭제곱]]의 (5)에 의해 $a \in H$이면 $n \cdot a \in H$이다. 따라서 조건 (ii)가 성립한다. 둘째 문장: 가군과 벡터공간·아벨군의 (2)의 (iv)에 의해 $\mathbb{Z}$-가군 $\mathbb{Z}$의 덧셈군은 $(\mathbb{Z}, +)$이므로, 첫 문장에 의해 그 부분가군은 $(\mathbb{Z}, +)$의 부분군이고, [[ideal|아이디얼]]의 (7)에 의해 이것은 정확히 $0$ 이상의 정수 $n$에 대한 $n\mathbb{Z}$이다.

**9의 증명.** 부분가군은 부분군이다. 거꾸로 $H$가 $(M, +)$의 부분군이고 $x \in H$라 하자. [[integers-modulo-n|법 n의 정수]]에 의해 $\mathbb{Z}_n$의 모든 원소는 어떤 정수 $q$의 $[q]$이고, 가군과 벡터공간·아벨군의 (3)의 (i)에 의해 $[q]x = q \cdot x$이며, 군의 거듭제곱의 (5)에 의해 $q \cdot x \in H$이다. 따라서 조건 (ii)가 성립한다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_6$-가군 $\mathbb{Z}_6$의 부분가군]
[[module|가군]]의 (3)의 (i)로 $\mathbb{Z}_6$을 $\mathbb{Z}_6$-가군으로 보자. $N = \{[0], [3]\}$은 덧셈표 $[3] + [3] = [6] = [0]$에서 덧셈에 닫혀 있고 $[0]$을 품으며 $-[3] = [3]$이므로 덧셈군의 부분군이다. (9)에 의해 $N$은 부분가군이다. 실제로 스칼라배를 직접 셈하면 $[q][3] = [3q]$는 $q$가 짝수이면 $[0]$, 홀수이면 $[3]$이어서 $N$에 머문다. (6)에 의해 $N$은 환 $\mathbb{Z}_6$의 아이디얼이기도 하다. 같은 방식으로 $\{[0], [2], [4]\}$도 부분가군이다.
:::

:::example[$\mathbb{Z}$-가군 $\mathbb{Z}^2$의 짝수 합 부분가군]
[[module|가군]]의 (3)의 (ii)의 $\mathbb{Z}$-가군 $\mathbb{Z}^2$에서 $N = \{(a, b) \in \mathbb{Z}^2 : a + b \text{는 짝수}\}$를 보자. $(0, 0) \in N$이므로 $N \ne \emptyset$이다. $r \in \mathbb{Z}$, $(a, b), (c, d) \in N$이면 $r(a, b) + (c, d) = (ra + c, rb + d)$이고 그 두 성분의 합 $r(a + b) + (c + d)$는 짝수의 정수배와 짝수의 합이므로 짝수이다. (1)의 (c)에 의해 $N$은 부분가군이다. 예컨대 $(1, 1)$, $(2, 0)$, $(3, -5)$는 $N$에 속하고 $(1, 0)$은 속하지 않는다.
:::

:::counterexample[$\mathbb{R}$-가군 $\mathbb{R}^2$ 안의 정수 성분인 원소 전체]
[[module|가군]]의 (3)의 (ii)의 $\mathbb{R}$-가군 $\mathbb{R}^2$에서 두 성분이 모두 정수인 원소 전체 $L = \{(a, b) \in \mathbb{R}^2 : a, b \in \mathbb{Z}\}$는 덧셈과 역원에 닫혀 있고 $(0, 0)$을 품으므로 덧셈군 $(\mathbb{R}^2, +)$의 부분군이다. 그러나 스칼라 $\tfrac12$과 $(1, 0) \in L$에서 $\tfrac12 (1, 0) = (\tfrac12, 0)$의 첫 성분은 정수가 아니므로 조건 (ii)가 깨진다. 따라서 $L$은 $\mathbb{R}^2$의 부분가군이 아니다. 덧셈군의 부분군이라는 것만으로는 부분가군이 되지 않는다. (8), (9)는 스칼라가 $\mathbb{Z}$나 $\mathbb{Z}_n$일 때의 사정이다.
:::

:::counterexample[두 좌표축의 합집합]
$\mathbb{Z}$-가군 $\mathbb{Z}^2$에서 $N = \{(a, 0) : a \in \mathbb{Z}\} \cup \{(0, b) : b \in \mathbb{Z}\}$는 공집합이 아니고 스칼라배에 닫혀 있다. $r(a, 0) = (ra, 0)$, $r(0, b) = (0, rb)$이기 때문이다. 그러나 $(1, 0) + (0, 1) = (1, 1) \notin N$이므로 덧셈에 닫혀 있지 않고, (1)의 (b)에 의해 부분가군이 아니다. 스칼라배에 닫혀 있다는 것만으로는 부분가군이 되지 않는다.
:::

## 확인 질문

:::check[$R$-가군 $M$의 부분가군 $N$과 $x \in N$, $r, s \in R$에 대하여 $rx - sx$는 $N$에 속하는가?]
속한다. 조건 (ii)에 의해 $rx \in N$, $sx \in N$이고, $N$은 덧셈군의 부분군이므로 (1)에 의해 $-(sx) \in N$이며 덧셈에 닫혀 있어 $rx - sx = rx + (-(sx)) \in N$이다. [[module|가군]]의 (1)의 (iii)에 의해 이 원소는 $(r - s)x$와 같으므로 조건 (ii)로 곧바로 보아도 된다.
:::

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}$의 부분가군 가운데 $6$과 $15$를 모두 품는 것은?]
$n\mathbb{Z}$ 꼴이고 $n$은 $1$ 또는 $3$이다. (8)에 의해 부분가군은 $0$ 이상의 정수 $n$에 대한 $n\mathbb{Z}$이다. $6, 15 \in n\mathbb{Z}$인 것은 정확히 $n$이 $6$과 $15$를 둘 다 나눌 때이고, $0$ 이상의 정수 가운데 그런 것은 $1$과 $3$이다($0\mathbb{Z} = \{0\}$은 $6$을 품지 않는다). 곧 $\mathbb{Z}$와 $3\mathbb{Z}$이다.
:::
