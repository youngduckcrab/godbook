---
title: 왼쪽 가군
title_en: Left Modules over a Ring
aliases: [비가환환 위의 가군, 오른쪽 가군, 왼쪽 가군의 부분가군, 왼쪽 가군의 몫가군, 왼쪽 아이디얼과 부분가군의 곱, 아이디얼의 거듭제곱, left module, right module, modules over noncommutative rings, annihilator]
kind: definition
field: ring-theory
msc: ["16D10"]
level: undergrad
summary: 가환이 아니어도 되는 환 위의 왼쪽 가군을 정의하고, 부분가군과 몫가군, 유한생성, 소멸 아이디얼, 스칼라의 제한, 왼쪽 아이디얼과 부분가군의 곱을 정한다. 가환환에서는 앞의 가군과 같다. 환 자신의 부분가군은 왼쪽 아이디얼이고, 체 위의 대수의 가군은 대수에서 선형사상의 대수로 가는 준동형과 같은 것이다.
requires: [ring, center-and-opposite-ring, finite-sums-in-a-ring, group, module, modules-vector-spaces-and-abelian-groups, group-homomorphism, sum-and-intersection-of-submodules, product-of-ideals, tensor-algebra, vector-space-over-a-field, matrices-and-linear-maps-over-a-field, finite-preimages-lemma, quotient-ring, matrix-product-over-a-ring, cyclic-module-and-annihilator]
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "1.3 Representations, Definition 1.9 와 그다음의 오른쪽 가군, p.7; Example 1.10, Definition 1.11, p.8; 1.4 Ideals, p.10; 1.5 Quotients, p.11; Theorem 2.6 의 증명, p.24"
    checked: original
    note: "출처는 대수 A 의 표현을 벡터공간 V 와 준동형 A → End V 로 정의하고 이것을 왼쪽 A-가군이라고도 부른다. (10)의 (ii)가 이 대응이다. 1.4절은 왼쪽 아이디얼이 정칙 표현의 부분표현과 같다고 적는다. (4)가 이것이다. 출처는 체 위의 대수에서 쓰고, 이 항목은 단위원을 갖는 환에서 정의한다. 1.4절은 오른쪽 아이디얼이 A^op 의 정칙 표현의 부분표현이라는 것도 적으며, 확인 질문 '$R$의 오른쪽 아이디얼은 어떤 가군의 부분가군인가?'의 답과 같다. 1.5절의 몫표현 V/W 는 (5)의 몫가군이다. 예시 '행렬환이 열벡터에 작용하는 가군'은 Theorem 2.6 의 열벡터의 표현에서 크기가 2 인 경우이다."
  - ref: bresar-wedderburn-artin
    loc: "2절의 왼쪽 아이디얼과 RS, IJ 의 정의, p.2"
    checked: original
    note: "출처는 두 왼쪽 아이디얼의 곱 IJ 를 uv 꼴의 원소의 합 전체로 정하고 다시 왼쪽 아이디얼이라고 적는다. (9)의 (iii)이 이것이고, 부분가군과의 곱 LN 도 같은 식으로 정했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1$을 갖는 [[ring|환]]이라 하자. $R$은 가환환이 아니어도 된다. 왼쪽 아이디얼, 양쪽 아이디얼, 반대환 $R^{\mathrm{op}}$, $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이고, 합의 기호 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다.

**왼쪽 가군.** $(M, +)$가 [[group|아벨군]]이고 함수 $R \times M \to M$이 주어졌다고 하자. $(r, x)$에서의 값을 $rx$로 쓰고 이 함수를 스칼라배라 한다. $M$이 (이 두 연산으로) **왼쪽 $R$-가군**(left $R$-module)인 것은 정확히 모든 $r, s \in R$과 $x, y \in M$에서 다음이 성립할 때이다.

- (i) $r(sx) = (rs)x$
- (ii) $(r + s)x = rx + sx$
- (iii) $r(x + y) = rx + ry$
- (iv) $1x = x$

$R$이 가환환이면 왼쪽 $R$-가군은 정확히 [[module|가군]]의 $R$-가군이다. $M$의 영원 $0_M$은 문맥이 분명하면 $0$으로 쓰고, 원소가 하나인 왼쪽 가군을 영가군이라 하며 $\{0\}$으로 쓴다. **오른쪽 $R$-가군**은 왼쪽 $R^{\mathrm{op}}$-가군이고, 그 스칼라배 $rx$를 $xr$로 쓴다. 그러면 (i)은 $(xs)r = x(sr)$이 된다.

**부분가군.** 왼쪽 $R$-가군 $M$의 부분집합 $N$이 $M$의 **부분가군**인 것은 정확히 $N$이 $(M, +)$의 부분군이고 모든 $r \in R$, $x \in N$에서 $rx \in N$일 때이다.

**소멸 아이디얼.** $x \in M$에 대하여 $Rx = \{rx : r \in R\}$, $\operatorname{Ann}_R(x) = \{r \in R : rx = 0\}$으로 쓰고, 모든 $x \in M$에서 $rx = 0$인 $r \in R$ 전체의 집합을 $\operatorname{Ann}_R(M)$으로 쓴다.

**아이디얼과 부분가군의 곱.** $L$이 $R$의 왼쪽 아이디얼이고 $N$이 $M$의 부분가군일 때, $0$ 이상인 정수 $n$과 $a_1, \dots, a_n \in L$, $x_1, \dots, x_n \in N$으로 쓰이는 합 $\sum_{i=1}^{n} a_i x_i$ 전체의 집합을 $LN$으로 쓴다. $x \in M$이면 $Lx = \{ax : a \in L\}$로 쓴다.

다음이 성립한다. $M$은 왼쪽 $R$-가군이고 $x, y \in M$, $r, s \in R$이다.

1. (덧셈군과 기본 계산) $(M, +)$를 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 본다. $0x = 0_M$, $r0_M = 0_M$, $(-r)x = -(rx) = r(-x)$, $(r - s)x = rx - sx$, $r(x - y) = rx - ry$이다. $n$이 $0$ 이상인 정수이고 $x_i \in M$, $r_i \in R$이면 $r\sum_{i=1}^{n} x_i = \sum_{i=1}^{n} rx_i$이고 $\bigl(\sum_{i=1}^{n} r_i\bigr)x = \sum_{i=1}^{n} r_i x$이다.
2. (환 준동형으로 본 가군) $(G, +)$가 원소가 둘 이상인 아벨군이라 하자. $G$에서 $G$로의 [[group-homomorphism|군 준동형]] 전체의 집합 $\operatorname{End}(G, +)$는 값마다의 덧셈과 합성을 곱셈으로 하여, 항등함수 $i_G$를 단위원으로 갖는 환이다. $G$ 위의 왼쪽 $R$-가군 구조마다 $\lambda(r)(x) = rx$로 정한 함수 $\lambda : R \to \operatorname{End}(G, +)$는 $1$을 $1$로 보내는 환 준동형이고, 거꾸로 $1$을 $1$로 보내는 환 준동형 $\lambda : R \to \operatorname{End}(G, +)$마다 $rx = \lambda(r)(x)$는 $G$ 위의 왼쪽 $R$-가군 구조이다. 이 둘은 서로 역인 대응이다.
3. (부분가군)
   - (i) $M$의 부분집합 $N$이 부분가군인 것은 정확히 $N \ne \emptyset$이고 모든 $r \in R$, $x, y \in N$에서 $rx + y \in N$일 때이다. 부분가군은 제한한 연산으로 왼쪽 $R$-가군이고, 그 부분가군은 정확히 $N$에 포함되는 $M$의 부분가군이다. $\{0_M\}$과 $M$은 부분가군이다.
   - (ii) $n$이 $0$ 이상인 정수이고 $N_1, \dots, N_n$이 $M$의 부분가군의 열이면, $\mathbb{Z}$-가군 $M$의 부분가군의 열로서 만든 [[sum-and-intersection-of-submodules|합과 교집합]] $N_1 + \cdots + N_n$과 ($n \ge 1$일 때) $N_1 \cap \cdots \cap N_n$은 왼쪽 $R$-가군 $M$의 부분가군이다. 부분가군 $Q$에 대하여 $N_1 + \cdots + N_n \subseteq Q$인 것은 정확히 모든 $i$에서 $N_i \subseteq Q$일 때이다.
   - (iii) (모듈러 법칙) $N$, $P$, $Q$가 $M$의 부분가군이고 $N \subseteq P$이면 $P \cap (N + Q) = N + (P \cap Q)$이다.
4. ($R$ 자신) $R$은 $R$의 곱셈을 스칼라배로 하여 왼쪽 $R$-가군이고, 그 부분가군은 정확히 $R$의 왼쪽 아이디얼이다. 앞으로 $R$을 왼쪽 가군으로 볼 때는 언제나 이 구조로 본다.
5. (몫가군) $N$이 $M$의 부분가군이면 몫군 $M/N$에서 $r(x + N) = rx + N$은 $x + N$의 대표 $x$에 상관없이 정해지고, 이 스칼라배로 $M/N$은 왼쪽 $R$-가군이다. 이것을 $M$의 $N$에 대한 **몫가군**이라 한다. $\pi_N : M \to M/N$은 $x$를 $x + N$으로 보내는 함수이다.
6. (생성) $n$이 $0$ 이상인 정수이고 $x_1, \dots, x_n \in M$이라 하자. 합 $\sum_{i=1}^{n} r_i x_i$($r_i \in R$) 전체의 집합은 $Rx_1 + \cdots + Rx_n$이고, 모든 $x_i$를 원소로 갖는 가장 작은 부분가군이다. $M = Rx_1 + \cdots + Rx_n$일 때 $x_1, \dots, x_n$이 $M$을 **생성한다**고 하고, 이런 유한 열이 있을 때 $M$이 **유한생성**이라 한다. $M$이 유한생성이면 모든 몫가군 $M/N$도 유한생성이고, $N$과 $M/N$이 유한생성이면 $M$도 유한생성이다. $N$, $P$가 유한생성인 부분가군이면 $N + P$도 유한생성이다.
7. (소멸) $\operatorname{Ann}_R(x)$는 $R$의 왼쪽 아이디얼이고 $\operatorname{Ann}_R(M)$은 $R$의 양쪽 아이디얼이다. $\operatorname{Ann}_R(x) = R$인 것은 정확히 $x = 0_M$일 때이고, $\operatorname{Ann}_R(M) = R$인 것은 정확히 $M$이 영가군일 때이다.
8. (스칼라의 제한)
   - (i) $R'$이 단위원을 갖는 환이고 $\theta : R' \to R$이 $\theta(1) = 1$인 환 준동형이면, $M$은 $r'x = \theta(r')x$로 왼쪽 $R'$-가군이다. $M$의 $R$-부분가군은 $R'$-부분가군이고, $\theta$가 전사이면 거꾸로도 그렇다.
   - (ii) $I$가 $R$의 진아이디얼(양쪽)이고 $I \subseteq \operatorname{Ann}_R(M)$이면, $M$은 $(r + I)x = rx$로 왼쪽 $R/I$-가군이고 $R$-부분가군과 $R/I$-부분가군은 같다. 모든 왼쪽 $R/I$-가군은 표준 준동형 $R \to R/I$로 스칼라를 제한한 왼쪽 $R$-가군에서 이렇게 얻어진다.
9. (아이디얼과 부분가군의 곱) $L$, $L'$이 $R$의 왼쪽 아이디얼이고 $N$, $P$가 $M$의 부분가군이라 하자.
   - (i) $LN$과 $Lx$는 $M$의 부분가군이고 $LN \subseteq N$이다. $LN \subseteq P$인 것은 정확히 모든 $a \in L$, $y \in N$에서 $ay \in P$일 때이다. $RN = N$이다.
   - (ii) $L(N + P) = LN + LP$이고 $(L + L')N = LN + L'N$이다.
   - (iii) (4)로 본 $R$에서 $LL'$은 왼쪽 아이디얼이고, $(LL')N = L(L'N)$이다. $L'$이 양쪽 아이디얼이면 $LL'$도 양쪽 아이디얼이다. $R$이 가환환이면 $LL'$은 [[product-of-ideals|아이디얼의 곱]]이다.
   - (iv) $L^1 = L$, $n \ge 1$이면 $L^{n+1} = L^n L$로 왼쪽 아이디얼 $L^n$을 정한다. $m, n \ge 1$이면 $L^m L^n = L^{m+n}$이다. $L^n = \{0\}$인 것은 정확히 모든 $a_1, \dots, a_n \in L$에서 [[tensor-algebra|유한 곱]] $a_1 \cdots a_n$이 $0$일 때이다.
   - (v) $L$이 진아이디얼(양쪽)이면 $L \subseteq \operatorname{Ann}_R(M/LM)$이고, 따라서 $M/LM$은 왼쪽 $R/L$-가군이다.
10. (체 위의 대수) $k$가 체이고 $A$가 $k$-대수라 하자.
    - (i) 왼쪽 $A$-가군 $V$는 $c \in k \subseteq A$의 스칼라배로 $k$ 위의 [[vector-space-over-a-field|벡터공간]]이다. $a \in A$, $c \in k$, $v \in V$이면 $a(cv) = (ca)v = c(av)$이므로, $v$를 $av$로 보내는 함수는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 $L(V, V)$의 원소이다. $A$-부분가군은 부분공간이다.
    - (ii) $V$가 $k$ 위의 벡터공간이고, 함수 $\rho : A \to L(V, V)$가 모든 $a, b \in A$, $c \in k$에서 $\rho(a + b) = \rho(a) + \rho(b)$, $\rho(ca) = c\rho(a)$, $\rho(ab) = \rho(a) \circ \rho(b)$, $\rho(1) = i_V$를 만족하면, $av = \rho(a)(v)$로 $V$는 왼쪽 $A$-가군이고 (i)의 벡터공간 구조는 처음의 것이다. 모든 왼쪽 $A$-가군은 이렇게 얻어진다. $V \ne \{0\}$이면 $L(V, V)$는 합성을 곱셈으로 하고 $c$를 $c\,i_V$로 보내는 함수를 구조 사상으로 하는 $k$-대수이고, 이런 $\rho$는 정확히 $k$-대수 준동형 $A \to L(V, V)$이다.
    - (iii) $A$가 유한차원이라 하자. 왼쪽 $A$-가군 $V$가 유한생성인 것은 정확히 $k$ 위에서 유한차원일 때이다.
:::

:::english
Let $R$ be a ring with identity $1$. $R$ need not be commutative. Left ideals, two-sided ideals, the opposite ring $R^{\mathrm{op}}$ and the conventions on $k$-algebras are those of the entry on centers and opposite rings, and the summation sign $\sum$ is that of the entry on finite sums in a ring.

**Left modules.** Let $(M, +)$ be an abelian group and let a function $R \times M \to M$ be given. Its value at $(r, x)$ is written $rx$, and the function is called scalar multiplication. $M$ is a **left $R$-module** (with these two operations) exactly when, for all $r, s \in R$ and $x, y \in M$: (i) $r(sx) = (rs)x$; (ii) $(r + s)x = rx + sx$; (iii) $r(x + y) = rx + ry$; (iv) $1x = x$. If $R$ is commutative, a left $R$-module is exactly an $R$-module of the entry on modules. The zero $0_M$ of $M$ is written $0$ when the context is clear, and a left module with one element is called a zero module and written $\{0\}$. A **right $R$-module** is a left $R^{\mathrm{op}}$-module, with its scalar multiplication $rx$ written $xr$. Then (i) becomes $(xs)r = x(sr)$.

**Submodules.** A subset $N$ of a left $R$-module $M$ is a **submodule** of $M$ exactly when $N$ is a subgroup of $(M, +)$ and $rx \in N$ for all $r \in R$, $x \in N$.

**Annihilators.** For $x \in M$ write $Rx = \{rx : r \in R\}$ and $\operatorname{Ann}_R(x) = \{r \in R : rx = 0\}$, and write $\operatorname{Ann}_R(M)$ for the set of $r \in R$ with $rx = 0$ for all $x \in M$.

**Products of ideals and submodules.** If $L$ is a left ideal of $R$ and $N$ a submodule of $M$, then $LN$ is the set of all sums $\sum_{i=1}^{n} a_i x_i$ with $n \ge 0$ an integer, $a_1, \dots, a_n \in L$ and $x_1, \dots, x_n \in N$. For $x \in M$ write $Lx = \{ax : a \in L\}$.

The following hold. $M$ is a left $R$-module, $x, y \in M$ and $r, s \in R$.

1. (The additive group and basic computations) $(M, +)$ is regarded as a $\mathbb{Z}$-module by (2) of the entry on modules, vector spaces and abelian groups. $0x = 0_M$, $r0_M = 0_M$, $(-r)x = -(rx) = r(-x)$, $(r - s)x = rx - sx$, $r(x - y) = rx - ry$. If $n \ge 0$ is an integer, $x_i \in M$ and $r_i \in R$, then $r\sum_{i=1}^{n} x_i = \sum_{i=1}^{n} rx_i$ and $\bigl(\sum_{i=1}^{n} r_i\bigr)x = \sum_{i=1}^{n} r_i x$.
2. (Modules as ring homomorphisms) Let $(G, +)$ be an abelian group with at least two elements. The set $\operatorname{End}(G, +)$ of all group homomorphisms from $G$ to $G$ is a ring under pointwise addition and with composition as multiplication, and its identity is the identity function $i_G$. For each left $R$-module structure on $G$, the function $\lambda : R \to \operatorname{End}(G, +)$ with $\lambda(r)(x) = rx$ is a ring homomorphism sending $1$ to $1$; conversely, for each ring homomorphism $\lambda : R \to \operatorname{End}(G, +)$ sending $1$ to $1$, $rx = \lambda(r)(x)$ is a left $R$-module structure on $G$. These two correspondences are inverse to each other.
3. (Submodules)
   - (i) A subset $N$ of $M$ is a submodule exactly when $N \ne \emptyset$ and $rx + y \in N$ for all $r \in R$, $x, y \in N$. A submodule is a left $R$-module with the restricted operations, and its submodules are exactly the submodules of $M$ contained in $N$. $\{0_M\}$ and $M$ are submodules.
   - (ii) If $n \ge 0$ is an integer and $N_1, \dots, N_n$ are submodules of $M$, then the sum $N_1 + \cdots + N_n$ and (for $n \ge 1$) the intersection $N_1 \cap \cdots \cap N_n$, formed as for submodules of the $\mathbb{Z}$-module $M$, are submodules of the left $R$-module $M$. For a submodule $Q$, $N_1 + \cdots + N_n \subseteq Q$ exactly when $N_i \subseteq Q$ for all $i$.
   - (iii) (Modular law) If $N$, $P$, $Q$ are submodules of $M$ and $N \subseteq P$, then $P \cap (N + Q) = N + (P \cap Q)$.
4. ($R$ itself) $R$ is a left $R$-module with its own multiplication as scalar multiplication, and its submodules are exactly the left ideals of $R$. From now on, whenever $R$ is regarded as a left module, it is with this structure.
5. (Quotient modules) If $N$ is a submodule of $M$, then in the quotient group $M/N$ the element $r(x + N) = rx + N$ does not depend on the representative $x$ of $x + N$, and with this scalar multiplication $M/N$ is a left $R$-module. It is called the **quotient module** of $M$ by $N$. $\pi_N : M \to M/N$ is the function sending $x$ to $x + N$.
6. (Generation) Let $n \ge 0$ be an integer and $x_1, \dots, x_n \in M$. The set of all sums $\sum_{i=1}^{n} r_i x_i$ ($r_i \in R$) is $Rx_1 + \cdots + Rx_n$, and it is the smallest submodule containing all $x_i$. If $M = Rx_1 + \cdots + Rx_n$, we say that $x_1, \dots, x_n$ **generate** $M$, and $M$ is **finitely generated** if there is such a finite sequence. If $M$ is finitely generated, so is every quotient module $M/N$; if $N$ and $M/N$ are finitely generated, so is $M$. If $N$ and $P$ are finitely generated submodules, so is $N + P$.
7. (Annihilators) $\operatorname{Ann}_R(x)$ is a left ideal of $R$, and $\operatorname{Ann}_R(M)$ is a two-sided ideal of $R$. $\operatorname{Ann}_R(x) = R$ exactly when $x = 0_M$, and $\operatorname{Ann}_R(M) = R$ exactly when $M$ is a zero module.
8. (Restriction of scalars)
   - (i) If $R'$ is a ring with identity and $\theta : R' \to R$ a ring homomorphism with $\theta(1) = 1$, then $M$ is a left $R'$-module by $r'x = \theta(r')x$. $R$-submodules of $M$ are $R'$-submodules, and conversely if $\theta$ is surjective.
   - (ii) If $I$ is a proper (two-sided) ideal of $R$ and $I \subseteq \operatorname{Ann}_R(M)$, then $M$ is a left $R/I$-module by $(r + I)x = rx$, and its $R$-submodules and $R/I$-submodules are the same. Every left $R/I$-module is obtained in this way from the left $R$-module given by restricting scalars along the canonical homomorphism $R \to R/I$.
9. (Products of ideals and submodules) Let $L$, $L'$ be left ideals of $R$ and $N$, $P$ submodules of $M$.
   - (i) $LN$ and $Lx$ are submodules of $M$, and $LN \subseteq N$. $LN \subseteq P$ exactly when $ay \in P$ for all $a \in L$, $y \in N$. $RN = N$.
   - (ii) $L(N + P) = LN + LP$ and $(L + L')N = LN + L'N$.
   - (iii) In $R$, regarded as in (4), $LL'$ is a left ideal, and $(LL')N = L(L'N)$. If $L'$ is a two-sided ideal, so is $LL'$. If $R$ is commutative, $LL'$ is the product of ideals of the entry on products of ideals.
   - (iv) Define left ideals $L^n$ by $L^1 = L$ and $L^{n+1} = L^n L$ for $n \ge 1$. If $m, n \ge 1$, then $L^m L^n = L^{m+n}$. $L^n = \{0\}$ exactly when the finite product $a_1 \cdots a_n$ is $0$ for all $a_1, \dots, a_n \in L$.
   - (v) If $L$ is a proper (two-sided) ideal, then $L \subseteq \operatorname{Ann}_R(M/LM)$, and hence $M/LM$ is a left $R/L$-module.
10. (Algebras over a field) Let $k$ be a field and $A$ a $k$-algebra.
    - (i) A left $A$-module $V$ is a vector space over $k$ by the scalar multiplication of $c \in k \subseteq A$. For $a \in A$, $c \in k$, $v \in V$ we have $a(cv) = (ca)v = c(av)$, so the function sending $v$ to $av$ is an element of the $L(V, V)$ of the entry on matrices and linear maps over a field. $A$-submodules are subspaces.
    - (ii) Let $V$ be a vector space over $k$, and let a function $\rho : A \to L(V, V)$ satisfy $\rho(a + b) = \rho(a) + \rho(b)$, $\rho(ca) = c\rho(a)$, $\rho(ab) = \rho(a) \circ \rho(b)$, $\rho(1) = i_V$ for all $a, b \in A$, $c \in k$. Then $V$ is a left $A$-module by $av = \rho(a)(v)$, and the vector space structure of (i) is the original one. Every left $A$-module is obtained in this way. If $V \ne \{0\}$, then $L(V, V)$ is a $k$-algebra with composition as multiplication and structure map sending $c$ to $c\,i_V$, and such $\rho$ are exactly the $k$-algebra homomorphisms $A \to L(V, V)$.
    - (iii) Let $A$ be finite-dimensional. A left $A$-module $V$ is finitely generated exactly when it is finite-dimensional over $k$.
:::

## 직관

왼쪽 가군은 환의 원소가 아벨군에 "작용"하는 것입니다. (2)는 이 말을 그대로 적은 것으로, 환의 원소 하나하나가 덧셈을 보존하는 함수가 되고 환의 곱은 함수의 합성이 됩니다. 조건 $r(sx) = (rs)x$는 $rs$로 곱하는 것이 "먼저 $s$, 다음 $r$"이라는 뜻입니다. 순서를 거꾸로 읽는 것이 오른쪽 가군이고, 환이 가환이면 둘의 차이가 없습니다.

가환환 위의 가군에서 배운 부분가군, 몫가군, 생성은 거의 그대로입니다. 그 증명들이 곱의 순서를 바꾸는 일이 없기 때문입니다. 달라지는 곳은 $\operatorname{Ann}_R(x)$입니다. $rx = 0$이어도 $(rs)x = r(sx)$는 $0$이 아닐 수 있으므로 원소 하나의 소멸 아이디얼은 왼쪽 아이디얼이지만 양쪽 아이디얼은 아닐 수 있습니다. 모든 원소를 한꺼번에 지우는 $\operatorname{Ann}_R(M)$은 언제나 양쪽 아이디얼입니다.

$LN$은 $L$의 원소를 $N$에 곱해서 나오는 것을 모두 모아 만든 부분가군입니다. 원소끼리의 곱만 모으면 덧셈에 닫히지 않을 수 있어 유한 합을 모두 넣습니다. 체 위의 대수에서는 (10)에 의해 왼쪽 가군이 "벡터공간과, 대수의 원소마다 정해진 선형사상"이고, 선형대수의 도구를 모두 쓸 수 있습니다.

## 증명

:::idea
덧셈에 관한 것은 $\mathbb{Z}$-가군, 곧 아벨군의 결과를 쓰고, 스칼라배로 닫혀 있는지만 따로 본다. $LN$에 관한 등식은 유한 합을 펼쳐서 $(ab)x = a(bx)$를 항마다 쓰면 나온다.
:::

:::hint
(3)의 (iii)에서 $x \in P \cap (N + Q)$를 $x = y + z$($y \in N$, $z \in Q$)로 쓰면 $z = x - y$는 $P$에도 속한다.
:::

:::hint
(9)의 (iv)의 마지막 문장은, $L^n$의 원소가 $a_1 \cdots a_n$ 꼴의 원소의 유한 합이라는 것을 $n$에 대한 귀납법으로 먼저 보인다.
:::

:::proof
**1의 증명.** $0x = (0 + 0)x = 0x + 0x$이므로 $0x = 0_M$이고, $r0_M = r(0_M + 0_M) = r0_M + r0_M$이므로 $r0_M = 0_M$이다. $rx + (-r)x = (r + (-r))x = 0_M$, $rx + r(-x) = r(x + (-x)) = 0_M$이므로 부호에 관한 등식이 성립하고, 뺄셈에 관한 두 등식이 따른다. 조건 (iii)과 (ii)에 의해 $x$를 $rx$로 보내는 함수와 $r$을 $rx$로 보내는 함수는 덧셈군의 준동형이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (7)에 의해 합에 관한 등식이 성립한다.

**2의 증명.** $\varphi, \psi \in \operatorname{End}(G, +)$이면 $G$가 아벨군이므로 $\varphi + \psi$는 준동형이고, 값마다의 덧셈으로 $\operatorname{End}(G, +)$는 아벨군이다. 준동형의 합성은 준동형이고 합성은 결합법칙을 만족한다. $\varphi \circ (\psi + \psi') = \varphi \circ \psi + \varphi \circ \psi'$은 $\varphi$가 준동형이라는 것이고, $(\varphi + \varphi') \circ \psi = \varphi \circ \psi + \varphi' \circ \psi$는 값의 정의이다. $i_G$는 항등원이고, $G$에 $0$이 아닌 원소가 있으므로 모든 값이 $0$인 함수와 다르다.

왼쪽 $R$-가군 구조에서 조건 (iii)은 $\lambda(r) \in \operatorname{End}(G, +)$라는 것이고, (ii)는 $\lambda(r + s) = \lambda(r) + \lambda(s)$, (i)은 $\lambda(rs) = \lambda(r) \circ \lambda(s)$, (iv)는 $\lambda(1) = i_G$라는 것이다. 거꾸로 읽으면 $\lambda$에서 가군 구조가 나오고, 두 대응은 같은 식 $rx = \lambda(r)(x)$로 정해지므로 서로 역이다.

**3의 증명.** (i) 부분가군은 $0_M$을 원소로 갖고 $rx + y \in N$을 만족한다. 거꾸로 조건이 성립하면 $x \in N$에 대하여 $(-1)x + x = 0_M \in N$이고, $rx = rx + 0_M \in N$이며, $x - y = (-1)y + x \in N$이므로 $N$은 부분가군이다. 제한한 연산으로 네 조건이 성립하고, $N$의 부분집합이 부분가군이라는 조건은 $N$에서 보든 $M$에서 보든 같다. $r0_M = 0_M$이므로 $\{0_M\}$은 부분가군이다.

(ii) [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (2)를 $\mathbb{Z}$-가군 $M$에 쓰면 합과 교집합은 $(M, +)$의 부분군이고 포함 관계에 관한 문장이 성립한다. (1)에 의해 $r(x_1 + \cdots + x_n) = rx_1 + \cdots + rx_n$이고 모든 $rx_i \in N_i$이므로 합은 스칼라배에 닫혀 있다. 교집합은 분명하다.

(iii) $N \subseteq P$이므로 $N + (P \cap Q) \subseteq P \cap (N + Q)$이다. 거꾸로 $x \in P$이고 $x = y + z$, $y \in N$, $z \in Q$이면 $z = x - y \in P$이므로 $z \in P \cap Q$이고 $x \in N + (P \cap Q)$이다.

**4의 증명.** 네 조건은 환의 곱셈의 결합법칙, 분배법칙과 $1x = x$이다. 부분가군의 정의를 $M = R$에 쓴 것이 왼쪽 아이디얼의 정의이다.

**5의 증명.** $x + N = x' + N$이면 $x - x' \in N$이고 $rx - rx' = r(x - x') \in N$이므로 $rx + N = rx' + N$이다. 네 조건은 $M$에서 성립하는 등식을 잉여류로 옮긴 것이다. 예컨대 $r(s(x + N)) = r(sx) + N = (rs)x + N = (rs)(x + N)$이다.

**6의 증명.** $rx_i - sx_i = (r - s)x_i$, $s(rx_i) = (sr)x_i$이므로 $Rx_i$는 부분가군이고, 합의 정의에 의해 $Rx_1 + \cdots + Rx_n$은 진술의 집합이다. $x_i = 1x_i$이므로 이것은 모든 $x_i$를 원소로 갖고, 모든 $x_i$를 원소로 갖는 부분가군은 모든 $Rx_i$를 포함하므로 (3)의 (ii)에 의해 이것을 포함한다.

$x_1, \dots, x_n$이 $M$을 생성하면 $\sum_i r_ix_i + N = \sum_i r_i(x_i + N)$이므로 $x_1 + N, \dots, x_n + N$이 $M/N$을 생성한다. $y_1, \dots, y_m$이 $N$을, $T_1, \dots, T_n$이 $M/N$을 생성한다고 하자. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)에 의해 모든 $i$에서 $T_i = x_i + N$인 열 $x_1, \dots, x_n$이 있다. $x \in M$이면 $x + N = \sum_i r_iT_i$인 $r_i$가 있고 $x - \sum_i r_ix_i \in N$이므로 $x$는 $x_1, \dots, x_n, y_1, \dots, y_m$이 생성한 부분가군에 속한다. $N$과 $P$의 생성원을 이어 붙인 열은 $N + P$를 생성한다.

**7의 증명.** $ax = 0$, $bx = 0$이면 $(a - b)x = 0$이고 $(ra)x = r(ax) = 0$이므로 $\operatorname{Ann}_R(x)$는 왼쪽 아이디얼이다. $\operatorname{Ann}_R(M)$도 같은 계산으로 왼쪽 아이디얼이고, $a \in \operatorname{Ann}_R(M)$이면 모든 $x$에서 $rx \in M$이므로 $(ar)x = a(rx) = 0$이다. 따라서 양쪽 아이디얼이다. $1x = x$이므로 $1 \in \operatorname{Ann}_R(x)$인 것은 정확히 $x = 0_M$일 때이고, 왼쪽 아이디얼은 $1$을 원소로 가지면 $R$이다. $M$에 대한 문장도 같다.

**8의 증명.** (i) $\theta(r's') = \theta(r')\theta(s')$, $\theta(r' + s') = \theta(r') + \theta(s')$, $\theta(1) = 1$이므로 네 조건이 성립한다. $R$의 스칼라배에 닫혀 있으면 $\theta(r')$의 스칼라배에도 닫혀 있다. $\theta$가 전사이면 모든 $r \in R$이 $\theta(r')$ 꼴이므로 거꾸로도 성립한다.

(ii) $r + I = r' + I$이면 $r - r' \in I \subseteq \operatorname{Ann}_R(M)$이므로 $rx = r'x$이다. [[quotient-ring|몫환]]의 (4)의 (ii)에 의해 $R/I$는 단위원 $1 + I$를 갖는 환이고, 네 조건은 $R$의 것에서 나온다. 부분가군이 같다는 것은 두 스칼라배가 같은 원소를 준다는 것에서 나온다. $M$이 왼쪽 $R/I$-가군이면 (i)로 스칼라를 제한한 $R$-가군에서 $a \in I$는 $ax = (a + I)x = 0$이고, 거기서 다시 만든 $(r + I)x = rx$는 처음의 것이다.

**9의 증명.** (i) $LN$은 빈 합 $0$을 원소로 갖고, 두 합을 이어 붙인 것도 이런 합이며, $r\sum_i a_ix_i = \sum_i (ra_i)x_i$이고 $ra_i \in L$이다. $-\sum_i a_ix_i = \sum_i (-a_i)x_i$이므로 $LN$은 부분가군이다. $ax - bx = (a - b)x$, $r(ax) = (ra)x$이므로 $Lx$도 부분가군이다. $a_ix_i \in N$이므로 $LN \subseteq N$이다. 모든 $ay \in P$이면 그 유한 합도 $P$에 속하고, 거꾸로 $ay \in LN$이다. $y = 1y$이므로 $N \subseteq RN$이다.

(ii) $N \subseteq N + P$이므로 $LN \subseteq L(N + P)$이고 $LP$도 그러하다. 따라서 $LN + LP \subseteq L(N + P)$이다. 거꾸로 $a \in L$, $y \in N$, $z \in P$이면 $a(y + z) = ay + az \in LN + LP$이므로 (i)에 의해 $L(N + P) \subseteq LN + LP$이다. 둘째 등식은 $(a + a')y = ay + a'y$로 같은 방법으로 보인다.

(iii) (4)와 (i)에 의해 $LL'$은 $R$의 부분가군, 곧 왼쪽 아이디얼이다. $c = \sum_i a_ib_i \in LL'$($a_i \in L$, $b_i \in L'$)이고 $y \in N$이면 $cy = \sum_i a_i(b_iy) \in L(L'N)$이므로 (i)에 의해 $(LL')N \subseteq L(L'N)$이다. 거꾸로 $a \in L$이고 $z = \sum_j b_jy_j \in L'N$이면 $az = \sum_j (ab_j)y_j \in (LL')N$이다. $L'$이 양쪽 아이디얼이면 $\bigl(\sum_i a_ib_i\bigr)r = \sum_i a_i(b_ir) \in LL'$이다. $R$이 가환환이면 $LL'$의 정의는 [[product-of-ideals|아이디얼의 곱]]의 정의와 같은 식이다.

(iv) $n$에 대한 귀납법을 쓴다. $n = 1$이면 정의이다. $L^mL^n = L^{m+n}$이면 (iii)에 의해 $L^mL^{n+1} = L^m(L^nL) = (L^mL^n)L = L^{m+n}L = L^{m+n+1}$이다. $n$에 대한 귀납법으로 $L^n$은 $a_1 \cdots a_n$($a_i \in L$) 꼴의 원소의 유한 합 전체이다. $n = 1$이면 분명하다. $n$에서 성립하면 $L^{n+1}$의 원소는 $\sum_i b_ic_i$($b_i \in L^n$, $c_i \in L$)이고, $b_i$를 $a_1 \cdots a_n$ 꼴의 합으로 쓰면 $b_ic_i$는 $a_1 \cdots a_nc_i$ 꼴의 합이다. 거꾸로 $a_1 \cdots a_{n+1} = (a_1 \cdots a_n)a_{n+1} \in L^nL$이다. 따라서 $L^n = \{0\}$인 것은 정확히 이런 곱이 모두 $0$일 때이다.

(v) $a \in L$이면 $a(x + LM) = ax + LM = LM$이다. (8)의 (ii)를 $M/LM$에 쓴다.

**10의 증명.** (i) 구조 사상 $\eta : k \to A$로 (8)의 (i)을 쓰면 $V$는 $k$-가군이고, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 $k$ 위의 벡터공간이다. $c$는 $A$의 중심에 속하므로 $a(cv) = (ac)v = (ca)v = c(av)$이다. $A$-부분가군은 (8)의 (i)에 의해 $k$-부분가군, 곧 부분공간이다.

(ii) $\rho(a)$가 덧셈을 보존하므로 조건 (iii)이, 나머지 등식에서 (ii), (i), (iv)가 나온다. $c \in k$이면 $\rho(c1) = c\rho(1) = c\,i_V$이므로 (i)의 스칼라배는 처음의 것이다. 거꾸로 왼쪽 $A$-가군 $V$에서 $\rho(a)(v) = av$로 두면 (i)에 의해 $\rho(a) \in L(V, V)$이고 $(ca)v = c(av)$이므로 네 등식이 성립한다.

$V \ne \{0\}$이면 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (1), (2)에 의해 $L(V, V)$는 단위원 $i_V \ne o$를 갖는 환이고 $(cS) \circ T = c(S \circ T) = S \circ (cT)$이다. [[tensor-algebra|텐서 대수]]의 (1)의 (ii)에 의해 $c$를 $c\,i_V$로 보내는 함수를 구조 사상으로 하는 $k$-대수이고, 같은 번호의 (iii)에 의해 네 등식은 $\rho$가 $k$-대수 준동형이라는 것과 같다.

(iii) $V$가 $k$ 위에서 유한차원이면 그 기저 $v_1, \dots, v_n$에 대하여 $V$의 원소는 $\sum_i c_iv_i$($c_i \in k \subseteq A$)이므로 $V$는 $A$ 위에서 유한생성이다. 거꾸로 $V = Av_1 + \cdots + Av_n$이고 $a_1, \dots, a_d$가 $A$의 기저이면, $a = \sum_j c_ja_j$에 대하여 $av_i = \sum_j c_j(a_jv_i)$이므로 $a_jv_i$($1 \le j \le d$, $1 \le i \le n$) 전체가 $k$ 위에서 $V$를 생성한다. 따라서 $V$는 유한차원이다.
:::

## 예시와 반례

:::example[행렬환이 열벡터에 작용하는 가군]
$k$가 체이고 $R = M_{2 \times 2}(k)$라 하겠습니다. $k^2$은 행렬과 열의 곱 $Ax$를 스칼라배로 하여 왼쪽 $R$-가군입니다. 네 조건은 $A(Bx) = (AB)x$, $(A + B)x = Ax + Bx$, $A(x + y) = Ax + Ay$, $I_2x = x$이고 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1)–(3)에서 나옵니다. (10)의 (ii)의 $\rho$는 행렬 $A$를 선형사상 $T_A$로 보내는 함수입니다.

$x \in k^2$이 $0$이 아니면 $Rx = k^2$입니다. $x$의 $j$번째 성분 $x_j$가 $0$이 아니면 임의의 $y \in k^2$에 대하여 $j$번째 열이 $x_j^{-1}y$이고 다른 열이 $0$인 행렬 $A$에서 $Ax = y$이기 때문입니다. 따라서 이 가군의 부분가군은 $\{0\}$과 $k^2$뿐입니다. $k$ 위의 부분공간은 더 있습니다. $(1, 0)$의 스칼라배 전체가 그 하나입니다.
:::

:::example[아이디얼과 부분가군의 곱]
$k$가 체이고 $R$이 $k$ 위의 위삼각행렬 $\begin{pmatrix} a & b \\ 0 & d \end{pmatrix}$ 전체의 환이라 하겠습니다. $k^2$은 앞의 예의 스칼라배를 제한하여 왼쪽 $R$-가군입니다. 대각성분이 $0$인 행렬 전체 $L$은 $R$의 양쪽 아이디얼이고
$$
\begin{pmatrix} 0 & b \\ 0 & 0 \end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \end{pmatrix}
=
\begin{pmatrix} bx_2 \\ 0 \end{pmatrix}
$$
이므로 $Lk^2 = \{(x_1, 0) : x_1 \in k\}$입니다. 여기에 다시 $L$을 곱하면 $L(Lk^2) = \{0\}$이고, 이것은 $L^2 = \{0\}$과 (9)의 (iii)에서도 나옵니다.
:::

:::counterexample[원소의 소멸 아이디얼은 양쪽 아이디얼이 아닐 수 있다]
첫 예의 가군 $k^2$에서 $e_1 = (1, 0)$이라 하겠습니다. $Ae_1$은 $A$의 첫째 열이므로 $\operatorname{Ann}_R(e_1)$은 첫째 열이 $0$인 행렬 전체입니다. 이것은 왼쪽 아이디얼이지만, $E_{1,2} \in \operatorname{Ann}_R(e_1)$이고 $E_{1,2}E_{2,1} = E_{1,1} \notin \operatorname{Ann}_R(e_1)$이므로 오른쪽 아이디얼이 아닙니다.

또 $Re_1 = k^2$이고 $\operatorname{Ann}_R(k^2) = \{O\}$이므로 $\operatorname{Ann}_R(Re_1) \ne \operatorname{Ann}_R(e_1)$입니다. 가환환에서는 $M = Rx$이면 $\operatorname{Ann}_R(M) = \operatorname{Ann}_R(x)$였습니다([[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (2)).
:::

## 확인 질문

:::check[$R$의 오른쪽 아이디얼은 어떤 가군의 부분가군인가?]
$R$을 곱셈으로 왼쪽 $R^{\mathrm{op}}$-가군으로 본 것, 곧 오른쪽 $R$-가군 $R$의 부분가군입니다. (4)를 $R^{\mathrm{op}}$에 쓰면 부분가군은 $R^{\mathrm{op}}$의 왼쪽 아이디얼이고, [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (3)의 (iii)에 의해 $R$의 오른쪽 아이디얼입니다.
:::

:::check[나눗셈환 $D$ 위의 왼쪽 가군에서 $rx = 0$이면 $r = 0$이거나 $x = 0$인가?]
그렇습니다. $r \ne 0$이면 $x = 1x = (r^{-1}r)x = r^{-1}(rx) = 0$입니다. 곧 $x \ne 0$이면 $\operatorname{Ann}_D(x) = \{0\}$입니다. 이 계산은 $D$가 가환이 아니어도 됩니다.
:::
