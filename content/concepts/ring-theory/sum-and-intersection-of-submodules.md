---
title: 부분가군의 합과 교집합
title_en: Sums and Intersections of Submodules
aliases: [부분가군의 합, 부분가군의 교집합, 부분가군의 스칼라배, rM, sum of submodules, intersection of submodules]
kind: theorem
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: R-가군의 두 부분가군의 교집합과 합, 유한 개의 부분가군의 합과 교집합, 스칼라 r 를 곱한 rN 이 모두 부분가군이고 합은 가장 작은, 교집합은 가장 큰 부분가군이라는 것을 보인다. rᵏM 이 k 가 커질수록 줄어든다는 것과 R 의 경우 아이디얼의 합·교집합과 같다는 것을 함께 보인다.
requires: [subset, set-operations, power-set, function, finite-product-in-a-group, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, ring, field, ideal, ideal-generated-by-finitely-many-elements, greatest-common-divisor, least-common-multiple, divisibility, integers-modulo-n, module, modules-vector-spaces-and-abelian-groups, submodule]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Modules and Algebras 절의 Modules 소절: 'Closure Properties of Modules'(thm-mod-closure), source/main.ptx:13491–13516; Module Homomorphisms 절: 'Second Isomorphism Theorem for Modules'(sit-module), 14245–14250와 그 증명의 첫 문장, 14303"
    checked: original
    note: "출처 연습문제 'Closure Properties of Modules'(13491–13516)는 R-가군 M, N 에 대하여 M + N 과 M ∩ N 이 R-가군이라고 적고, 풀이(13513)는 둘 다 덧셈에 관한 부분군이고 스칼라배에 닫혀 있다는 것으로 확인한다. 출처는 이 블록에서 M, N 이 어떤 가군의 부분가군인지 밝히지 않는다. 'Second Isomorphism Theorem for Modules'(14245–14250)는 M 의 부분가군 A, B 에 대하여 A + B = {a + b | a ∈ A, b ∈ B} 로 정하고 A + B 가 M 의 부분가군, A ∩ B 가 A 의 부분가군이라고 적으며, 그 증명(14303)은 이것을 'Closure Properties of Modules' 에서 가져온다. 이 항목의 (1)의 (i)(ii)가 이 내용이다. (1)의 '가장 작다', '가장 크다'는 출처의 이 두 블록에 없다(두 블록을 처음부터 끝까지 읽었다). (2)의 유한 개의 부분가군의 합과 (3)의 rN 은 출처의 이 두 블록에 없다. 출처 원본 전체를 검색어 'N_1 +', 'sum of submodules', 'intersection of submodules', 'largest submodule', 'rM' 으로 찾았을 때 앞의 넷은 0건이고 'rM' 은 낱말로 0건이었다. 부분가군에 원소가 아닌 것을 곱한 꼴은 아이디얼 I 에 대한 IM 으로 나온다(예 'Submodules' 의 13604–13605, 몫 M/IM 의 15876–15884와 그 반복 25948–25956, 32494–32502, 연습문제 30040). (4)는 이 항목이 아이디얼 쪽의 항목들(ideal, ideal-generated-by-finitely-many-elements)과 잇는 것이다. 출처 Ideals and Quotient Rings 장 Ideals 절의 'Combinations of Ideals'(thm-properties-of-ideals, 11661–11696)는 아이디얼 I, J 에 대하여 I + J 와 I ∩ J 가 아이디얼이고, 아이디얼 전체의 격자에서 두 아이디얼의 상한이 I + J, 하한이 I ∩ J 라고 적는다(11692–11693). (1)의 '가장 작다', '가장 크다'를 R 자신에서 본 것과 같은 내용이다. 같은 절의 연습문제 'Union of Ideals Need not be an Ideal'(11698–11702)은 직관에서 두 부분가군의 합집합이 부분가군이 아닐 수 있다고 하는 것과 같은 발상이다. 예시 '$\\mathbb{Z}$-가군 $\\mathbb{Z}$의 $4\\mathbb{Z}$와 $6\\mathbb{Z}$'의 합은 아이디얼 항목 (8)의 (iii)의 경우이고, 출처 'Generated Ideals and ℤ'(exe-generated-ideals-and-z, 11829–11849)의 ⟨2, 4⟩ = ⟨2⟩ = 2ℤ, 2 = gcd(2, 4) 와 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$이 [[module|가군]]의 뜻에서 $R$-가군이라 하자. 스칼라배, $0_M$, $-x$, 합 $\sum$은 그 항목의 것이고, 부분가군은 [[submodule|부분가군]]의 뜻이다. $M$의 원소의 열, 처음 몇 개, 이어 붙인 열은 [[finite-product-in-a-group|군의 유한 곱]]의 것을 덧셈군 $(M, +)$에 쓴 것이고, 열의 합 $x_1 + \cdots + x_n$과 빈 합 $0_M$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. 가역원은 [[field|체]]의 것이고, 거듭제곱 $r^k$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다.

**정의.** $N$, $P$가 $M$의 부분가군이고 $r \in R$일 때
$$
\begin{aligned}
N + P &= \{x + y : x \in N,\ y \in P\}, \\
rN &= \{rx : x \in N\}
\end{aligned}
$$
로 정하고, $N + P$를 $N$과 $P$의 **합**(sum)이라 한다. $rN$은 $N$의 모든 원소에 $r$를 곱한 것 전체이다. $N \cap P$는 [[set-operations|집합의 연산]]의 교집합이다. $n$이 $0$ 이상인 정수일 때, $\{1, \dots, n\}$에서 [[power-set|멱집합]] $\mathscr{P}(M)$으로의 [[function|함수]]로서 값이 모두 $M$의 부분가군인 것을 $M$의 **부분가군의 열**이라 하고, $k$에서의 값을 $N_k$로 써서 $N_1, \dots, N_n$으로 나타낸다. 처음 몇 개는 원소의 열과 같은 뜻이다. 부분가군의 열 $N_1, \dots, N_n$에 대하여

- $N_1 + \cdots + N_n$은 $M$의 원소의 열 $x_1, \dots, x_n$ 가운데 $1 \le k \le n$인 모든 $k$에서 $x_k \in N_k$인 것의 합 $x_1 + \cdots + x_n$ 전체의 집합이고, 부분가군의 열의 **합**이라 한다.
- $n \ge 1$일 때 $N_1 \cap \cdots \cap N_n = \{x \in M : 1 \le k \le n$인 모든 $k$에서 $x \in N_k\}$이고, 부분가군의 열의 **교집합**이라 한다.

다음이 성립한다. 아래에서 $N$, $P$, $Q$는 $M$의 부분가군이고 $r, s \in R$이다.

1. (두 부분가군)
   - (i) (교집합) $N \cap P$는 $M$의 부분가군이고 $N \cap P \subseteq N$, $N \cap P \subseteq P$이다. $M$의 부분집합 $K$가 $K \subseteq N$이고 $K \subseteq P$이면 $K \subseteq N \cap P$이다. 곧 $N \cap P$는 $N$과 $P$에 모두 포함되는 가장 큰 부분가군이다.
   - (ii) (합) $N + P$는 $M$의 부분가군이고 $N \subseteq N + P$, $P \subseteq N + P$이다. $N + P \subseteq Q$인 것은 정확히 $N \subseteq Q$이고 $P \subseteq Q$일 때이다. 곧 $N + P$는 $N$과 $P$를 모두 포함하는 가장 작은 부분가군이다.
   - (iii) (계산 규칙) $N + P = P + N$, $(N + P) + Q = N + (P + Q)$, $N + \{0_M\} = N$, $N + N = N$이다. $N \subseteq P$인 것은 정확히 $N + P = P$일 때이고, 또 정확히 $N \cap P = N$일 때이다.
2. (부분가군의 열) $N_1, \dots, N_n$이 $M$의 부분가군의 열이라 하자.
   - (i) (합) $N_1 + \cdots + N_n$은 $M$의 부분가군이고 모든 $k$에서 $N_k \subseteq N_1 + \cdots + N_n$이다. $N_1 + \cdots + N_n \subseteq Q$인 것은 정확히 모든 $k$에서 $N_k \subseteq Q$일 때이다. $n = 0$이면 합은 $\{0_M\}$, $n = 1$이면 $N_1$이고, $n = 2$이면 (1)의 (ii)의 $N_1 + N_2$와 같은 집합이다.
   - (ii) (끝항 떼기) 길이 $n + 1$인 부분가군의 열에 대하여 $(N_1 + \cdots + N_n) + N_{n+1} = N_1 + \cdots + N_{n+1}$이다. 왼쪽의 $N_1 + \cdots + N_n$은 처음 $n$개의 합이고, 바깥의 $+$는 (1)의 (ii)의 합이다.
   - (iii) (교집합) $n \ge 1$이면 $N_1 \cap \cdots \cap N_n$은 $M$의 부분가군이고 모든 $k$에서 $N_1 \cap \cdots \cap N_n \subseteq N_k$이다. $M$의 부분집합 $K$가 모든 $k$에서 $K \subseteq N_k$이면 $K \subseteq N_1 \cap \cdots \cap N_n$이다. $n = 1$이면 교집합은 $N_1$, $n = 2$이면 $N_1 \cap N_2$이다. 길이 $n + 1$인 부분가군의 열에 대하여 $(N_1 \cap \cdots \cap N_n) \cap N_{n+1} = N_1 \cap \cdots \cap N_{n+1}$이다.
3. (스칼라배 $rN$)
   - (i) $rN$은 $M$의 부분가군이고 $rN \subseteq N$이다. $N \subseteq P$이면 $rN \subseteq rP$이다.
   - (ii) $r(sN) = (rs)N$이다. $0N = \{0_M\}$이고 $1N = N$이다. $r$가 $R$의 가역원이면 $rN = N$이다.
   - (iii) (거듭제곱) $k$가 $0$ 이상인 정수이면 $r^0N = N$이고 $r^{k+1}N = r(r^kN) \subseteq r^kN$이다. 따라서 $0 \le j \le k$인 정수 $j$, $k$에 대하여 $r^kN \subseteq r^jN$이다.
   - (iv) ($N = M$) 특히 $rM$은 $M$의 부분가군이고, $0$ 이상인 정수 $k$마다 $r^{k+1}M \subseteq r^kM$이다. $R$를 [[module|가군]]의 (3)의 (i)로 $R$-가군으로 보면 $rR$는 [[ideal|아이디얼]]의 (6)의 주 아이디얼 $rR$와 같은 집합이다.
4. (아이디얼과의 일치) $R$를 [[module|가군]]의 (3)의 (i)로 $R$-가군으로 보면, 부분가군은 [[submodule|부분가군]]의 (6)에 의해 정확히 $R$의 아이디얼이다. 이때 두 부분가군의 합과 교집합은 [[ideal|아이디얼]]의 (8)의 합 $I + J$와 교집합 $I \cap J$와 같은 집합이고, 부분가군의 열의 합과 교집합은 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (4)의 아이디얼의 열의 합과 교집합과 같은 집합이다.
5. (부분가군 안에서 계산) $Q$가 $M$의 부분가군이고 $N, P \subseteq Q$이면, [[submodule|부분가군]]의 (5)에 의해 $N$, $P$는 (그 항목의 (2)로 본) $R$-가군 $Q$의 부분가군이고, $Q$에서 만든 $N + P$, $N \cap P$, $rN$은 $M$에서 만든 것과 같은 집합이다. 부분가군의 열의 합과 교집합도 마찬가지이다.
:::

:::english
Let $R$ be a commutative ring with unity and $M$ an $R$-module in the sense of the entry on modules. Scalar multiplication, $0_M$, $-x$ and sums $\sum$ are those of that entry, and submodules are in the sense of the entry on submodules. Sequences of elements of $M$, their initial segments and concatenations are those of the entry on finite products in a group applied to the additive group $(M, +)$, and the sum $x_1 + \cdots + x_n$ of a sequence and the empty sum $0_M$ are those of the entry on finite sums in a ring. Units are those of the entry on fields, and powers $r^k$ are those of the entry on finite products and powers in a commutative ring.

**Definition.** For submodules $N$, $P$ of $M$ and $r \in R$ we set
$$
\begin{aligned}
N + P &= \{x + y : x \in N,\ y \in P\}, \\
rN &= \{rx : x \in N\},
\end{aligned}
$$
and call $N + P$ the **sum** of $N$ and $P$. The set $rN$ consists of all elements of $N$ multiplied by $r$. $N \cap P$ is the intersection of the entry on set operations. For an integer $n \ge 0$, a function from $\{1, \dots, n\}$ to the power set $\mathscr{P}(M)$ all of whose values are submodules of $M$ is called a **sequence of submodules** of $M$; writing its value at $k$ as $N_k$ we denote it $N_1, \dots, N_n$. Initial segments are meant as for sequences of elements. For a sequence of submodules $N_1, \dots, N_n$:

- $N_1 + \cdots + N_n$ is the set of all sums $x_1 + \cdots + x_n$ of sequences $x_1, \dots, x_n$ of elements of $M$ with $x_k \in N_k$ for all $1 \le k \le n$; it is called the **sum** of the sequence of submodules.
- For $n \ge 1$, $N_1 \cap \cdots \cap N_n = \{x \in M : x \in N_k$ for all $1 \le k \le n\}$; it is called the **intersection** of the sequence of submodules.

The following hold. Below, $N$, $P$, $Q$ are submodules of $M$ and $r, s \in R$.

1. (Two submodules)
   - (i) (Intersection) $N \cap P$ is a submodule of $M$ with $N \cap P \subseteq N$ and $N \cap P \subseteq P$. If a subset $K$ of $M$ satisfies $K \subseteq N$ and $K \subseteq P$, then $K \subseteq N \cap P$. That is, $N \cap P$ is the largest submodule contained in both $N$ and $P$.
   - (ii) (Sum) $N + P$ is a submodule of $M$ with $N \subseteq N + P$ and $P \subseteq N + P$. Moreover $N + P \subseteq Q$ exactly when $N \subseteq Q$ and $P \subseteq Q$. That is, $N + P$ is the smallest submodule containing both $N$ and $P$.
   - (iii) (Rules) $N + P = P + N$, $(N + P) + Q = N + (P + Q)$, $N + \{0_M\} = N$ and $N + N = N$. Also $N \subseteq P$ exactly when $N + P = P$, and exactly when $N \cap P = N$.
2. (Sequences of submodules) Let $N_1, \dots, N_n$ be a sequence of submodules of $M$.
   - (i) (Sum) $N_1 + \cdots + N_n$ is a submodule of $M$ and $N_k \subseteq N_1 + \cdots + N_n$ for all $k$. Moreover $N_1 + \cdots + N_n \subseteq Q$ exactly when $N_k \subseteq Q$ for all $k$. For $n = 0$ the sum is $\{0_M\}$, for $n = 1$ it is $N_1$, and for $n = 2$ it is the same set as $N_1 + N_2$ of (1)(ii).
   - (ii) (Splitting off the last term) For a sequence of submodules of length $n + 1$, $(N_1 + \cdots + N_n) + N_{n+1} = N_1 + \cdots + N_{n+1}$. On the left, $N_1 + \cdots + N_n$ is the sum of the first $n$ terms, and the outer $+$ is the sum of (1)(ii).
   - (iii) (Intersection) If $n \ge 1$, then $N_1 \cap \cdots \cap N_n$ is a submodule of $M$ and $N_1 \cap \cdots \cap N_n \subseteq N_k$ for all $k$. If a subset $K$ of $M$ satisfies $K \subseteq N_k$ for all $k$, then $K \subseteq N_1 \cap \cdots \cap N_n$. For $n = 1$ the intersection is $N_1$, and for $n = 2$ it is $N_1 \cap N_2$. For a sequence of submodules of length $n + 1$, $(N_1 \cap \cdots \cap N_n) \cap N_{n+1} = N_1 \cap \cdots \cap N_{n+1}$.
3. (Scalar multiples $rN$)
   - (i) $rN$ is a submodule of $M$ and $rN \subseteq N$. If $N \subseteq P$, then $rN \subseteq rP$.
   - (ii) $r(sN) = (rs)N$. Also $0N = \{0_M\}$ and $1N = N$. If $r$ is a unit of $R$, then $rN = N$.
   - (iii) (Powers) For an integer $k \ge 0$, $r^0N = N$ and $r^{k+1}N = r(r^kN) \subseteq r^kN$. Hence $r^kN \subseteq r^jN$ for integers $0 \le j \le k$.
   - (iv) ($N = M$) In particular $rM$ is a submodule of $M$, and $r^{k+1}M \subseteq r^kM$ for every integer $k \ge 0$. If $R$ is regarded as an $R$-module by (3)(i) of the entry on modules, then $rR$ is the same set as the principal ideal $rR$ of (6) of the entry on ideals.
4. (Agreement with ideals) If $R$ is regarded as an $R$-module by (3)(i) of the entry on modules, its submodules are exactly the ideals of $R$ by (6) of the entry on submodules. Then the sum and intersection of two submodules are the same sets as the sum $I + J$ and intersection $I \cap J$ of (8) of the entry on ideals, and the sum and intersection of a sequence of submodules are the same sets as the sum and intersection of a sequence of ideals in (4) of the entry on ideals generated by finitely many elements.
5. (Computing inside a submodule) If $Q$ is a submodule of $M$ and $N, P \subseteq Q$, then by (5) of the entry on submodules $N$ and $P$ are submodules of the $R$-module $Q$ (in the sense of (2) of that entry), and $N + P$, $N \cap P$ and $rN$ formed in $Q$ are the same sets as those formed in $M$. The same holds for sums and intersections of sequences of submodules.
:::

## 직관

두 부분가군을 합집합으로 합치면 부분가군이 되지 않을 수 있습니다([[submodule|부분가군]]의 반례 '두 좌표축의 합집합'). 합집합에 빠진 것은 "서로 다른 쪽의 원소를 더한 것"이고, 그것까지 모두 넣은 것이 합 $N + P$입니다. 그래서 $N + P$는 둘을 품는 가장 작은 부분가군이 됩니다. 교집합은 처음부터 덧셈과 스칼라배에 닫혀 있어 그대로 부분가군입니다.

$rN$은 $N$의 모든 원소에 같은 스칼라 $r$를 곱한 것입니다. $r$를 거듭 곱할수록 집합은 커지지 않습니다. 그러나 줄어든다는 보장도 없습니다. $r$가 가역원이면 $rN = N$이고, 아래 반례처럼 $\mathbb{Z}$-가군 $\mathbb{Z}_3$에서는 가역원이 아닌 정수 $2$를 곱해도 $2\mathbb{Z}_3 = \mathbb{Z}_3$입니다. 집합이 실제로 줄어드는지는 스칼라와 가군 둘 다에 달려 있습니다.

## 증명

:::idea
모두 [[submodule|부분가군]]의 (1)의 판정법 (c)로 확인한다. "가장 작다"는 부분가군이 합에 닫혀 있다는 것((3))에서, "가장 크다"는 교집합의 정의에서 나온다. $rN$에서는 스칼라를 서로 바꾸는 $s(rx) = r(sx)$가 열쇠이다.
:::

:::hint
$rN$이 판정법 (c)를 만족하는지 보려면 $s(rx) + ry$를 $r(\,\cdot\,)$ 꼴로 묶는다.
:::

:::proof
**1의 증명.** (i) $0_M \in N$이고 $0_M \in P$이므로([[submodule|부분가군]]의 (1)) $N \cap P \ne \emptyset$이다. $r \in R$, $x, y \in N \cap P$이면 $N$과 $P$가 각각 판정법 (c)를 만족하므로 $rx + y \in N$이고 $rx + y \in P$이다. 판정법 (c)에 의해 $N \cap P$는 부분가군이다. 포함 관계는 교집합의 정의이다.

(ii) $0_M = 0_M + 0_M \in N + P$이다. $r \in R$이고 $x + y$, $x' + y'$이 $N + P$의 원소($x, x' \in N$, $y, y' \in P$)이면, 가군의 조건 (iii)과 덧셈의 결합법칙·교환법칙에 의해
$$
\begin{aligned}
&r(x + y) + (x' + y') \\
&\quad = (rx + x') + (ry + y')
\end{aligned}
$$
이고, 판정법 (c)에 의해 $rx + x' \in N$, $ry + y' \in P$이므로 이 원소는 $N + P$에 속한다. 따라서 $N + P$는 부분가군이다. $x \in N$이면 $x = x + 0_M \in N + P$이고, $y \in P$이면 $y = 0_M + y \in N + P$이다. $N + P \subseteq Q$이면 $N \subseteq N + P \subseteq Q$이고 $P \subseteq Q$이다. 거꾸로 $N, P \subseteq Q$이면 $x \in N$, $y \in P$에서 $x, y \in Q$이고 $Q$가 덧셈에 닫혀 있으므로 $x + y \in Q$이다.

(iii) $x + y = y + x$이므로 $N + P = P + N$이다. $(N + P) + Q$와 $N + (P + Q)$는 둘 다 $x + y + z$($x \in N$, $y \in P$, $z \in Q$) 꼴의 원소 전체이므로 같다. $N + \{0_M\} = \{x + 0_M : x \in N\} = N$이다. $N \subseteq N + N$은 (ii)이고, $N + N \subseteq N$은 (ii)에서 $Q = N$으로 둔 것이다. $N \subseteq P$이면 (ii)에서 $Q = P$로 두어 $N + P \subseteq P$이고 $P \subseteq N + P$이므로 $N + P = P$이다. 거꾸로 $N + P = P$이면 $N \subseteq N + P = P$이다. $N \subseteq P$인 것이 정확히 $N \cap P = N$일 때라는 것은 교집합의 정의에서 나온다.

**2의 증명.** (i) 모든 항이 $0_M$인 길이 $n$인 열의 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (iv)에 의해 $0_M$이고, 모든 $k$에서 $0_M \in N_k$이므로 $0_M \in N_1 + \cdots + N_n$이다. $r \in R$이고 $x_1, \dots, x_n$과 $y_1, \dots, y_n$이 모든 $k$에서 $x_k, y_k \in N_k$인 열이면, [[module|가군]]의 (2)의 (i)과 환의 유한 합의 (6)의 (i)에 의해
$$
r\sum_{k=1}^{n} x_k + \sum_{k=1}^{n} y_k = \sum_{k=1}^{n} (r x_k + y_k)
$$
이고, 판정법 (c)에 의해 모든 $k$에서 $r x_k + y_k \in N_k$이다. 따라서 이 원소는 $N_1 + \cdots + N_n$에 속하고, 판정법 (c)에 의해 합은 부분가군이다. $1 \le l \le n$이고 $x \in N_l$이면, $l$번째 항이 $x$이고 다른 항이 $0_M$인 열은 모든 $k$에서 $k$번째 항이 $N_k$에 속하고, 환의 유한 합의 (6)의 (v)에 의해 그 합은 $x$이다. 따라서 $N_l \subseteq N_1 + \cdots + N_n$이다. 합이 $Q$에 포함되면 각 $N_k$도 $Q$에 포함된다. 거꾸로 모든 $k$에서 $N_k \subseteq Q$이면, 모든 $k$에서 $x_k \in N_k$인 열은 모든 항이 $Q$에 속하고, [[submodule|부분가군]]의 (3)(모든 $r_k$를 $1$로 둔 것과 가군의 조건 (iv))에 의해 그 합은 $Q$에 속한다. $n = 0$이면 빈 열 하나뿐이고 그 합은 $0_M$이다. $n = 1$이면 환의 유한 합의 (1)에 의해 열 $x_1$의 합은 $x_1$이므로 합은 $N_1$이고, $n = 2$이면 열 $x_1, x_2$의 합은 $x_1 + x_2$이므로 (1)의 (ii)의 $N_1 + N_2$와 같다.

(ii) $z \in N_1 + \cdots + N_{n+1}$이면 $z = x_1 + \cdots + x_{n+1}$($x_k \in N_k$)이고, 환의 유한 합의 (2)에 의해 $z = (x_1 + \cdots + x_n) + x_{n+1}$이다. 앞의 괄호는 처음 $n$개의 합에 속하므로 $z$는 왼쪽에 속한다. 거꾸로 왼쪽의 원소는 $(x_1 + \cdots + x_n) + y$($x_k \in N_k$, $y \in N_{n+1}$)이고, 열 $x_1, \dots, x_n$에 $y$를 이어 붙인 길이 $n + 1$인 열은 모든 $k$에서 $k$번째 항이 $N_k$에 속하며 같은 등식에 의해 그 합이 이 원소이다.

(iii) 모든 $k$에서 $0_M \in N_k$이므로 교집합은 공집합이 아니다. $r \in R$, $x, y$가 교집합의 원소이면 모든 $k$에서 $rx + y \in N_k$이므로 $rx + y$는 교집합에 속한다. 나머지 포함 관계는 교집합의 정의이다. $n = 1$, $n = 2$일 때와 끝항을 떼는 등식은 정의를 글자 그대로 읽은 것이다.

**3의 증명.** (i) $0_M = r0_M$([[module|가군]]의 (1)의 (i))이고 $0_M \in N$이므로 $0_M \in rN$이다. $s \in R$이고 $rx$, $ry$가 $rN$의 원소($x, y \in N$)이면, 가군의 (1)의 (v)와 조건 (iii)에 의해
$$
\begin{aligned}
s(rx) + ry &= r(sx) + ry \\
&= r(sx + y)
\end{aligned}
$$
이고, 판정법 (c)에 의해 $sx + y \in N$이므로 이 원소는 $rN$에 속한다. 판정법 (c)에 의해 $rN$은 부분가군이다. $x \in N$이면 조건 (ii)에 의해 $rx \in N$이므로 $rN \subseteq N$이다. $N \subseteq P$이면 $x \in N$에서 $rx \in rP$이다.

(ii) $r(sN) = \{r(sx) : x \in N\}$이고 가군의 조건 (i)에 의해 $r(sx) = (rs)x$이므로 $r(sN) = (rs)N$이다. 가군의 (1)의 (i)에 의해 모든 $x$에서 $0x = 0_M$이고 $N \ne \emptyset$이므로 $0N = \{0_M\}$이다. 조건 (iv)에 의해 $1N = N$이다. $r$가 가역원이면 $r^{-1} \in R$이고 앞의 두 결과와 (i)에 의해
$$
\begin{aligned}
N &= 1N = (rr^{-1})N \\
&= r(r^{-1}N) \subseteq rN
\end{aligned}
$$
이다. 마지막 포함은 (i)의 $r^{-1}N \subseteq N$에 (i)의 마지막 문장을 쓴 것이다. (i)에 의해 $rN \subseteq N$이므로 $rN = N$이다.

(iii) [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $r^0 = 1$이고 $r^{k+1} = r\,r^k$이다. 따라서 (ii)에 의해 $r^0N = 1N = N$이고 $r^{k+1}N = (r\,r^k)N = r(r^kN)$이다. $k$에 대한 귀납으로 $r^kN$은 부분가군이고((i)), (i)를 부분가군 $r^kN$에 쓰면 $r(r^kN) \subseteq r^kN$이다. $0 \le j \le k$이면 $k - j$에 대한 귀납으로 $r^kN \subseteq r^jN$이다. $k = j$이면 같은 집합이고, $r^{k+1}N \subseteq r^kN \subseteq r^jN$이다.

(iv) 처음 두 문장은 [[submodule|부분가군]]의 (4)에 의해 $M$이 부분가군이므로 (i), (iii)에서 $N = M$으로 둔 것이다. $R$-가군 $R$의 스칼라배는 환의 곱이므로 $rR = \{rx : x \in R\}$이고, 이것은 [[ideal|아이디얼]]의 (6)의 (i)의 $rR$이다.

**4의 증명.** $R$-가군 $R$에서 부분가군의 합 $N + P$의 정의는 [[ideal|아이디얼]]의 (8)의 (ii)의 $I + J$의 정의와 글자 그대로 같고, 교집합은 둘 다 집합의 교집합이다. 부분가군의 열의 합과 교집합의 정의도 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (4)의 (i), (ii)의 정의와 글자 그대로 같다. 두 쪽에서 열의 항이 될 수 있는 집합(부분가군, 아이디얼)이 [[submodule|부분가군]]의 (6)에 의해 같으므로, 부분가군의 열과 아이디얼의 열도 같은 함수들이다.

**5의 증명.** $Q$의 덧셈과 스칼라배는 $M$의 것을 제한한 것이고([[submodule|부분가군]]의 (2)), $N + P$, $N \cap P$, $rN$과 열의 합·교집합은 $N$, $P$, $N_k$의 원소의 합, 공통 원소, 스칼라배로만 정해진다. $N, P \subseteq Q$이므로 이 계산은 모두 $Q$의 원소끼리의 것이고 두 쪽에서 같다. 열의 합도 [[finite-sums-in-a-ring|환의 유한 합]]의 (8)에 의해 두 쪽에서 같다.
:::

## 예시와 반례

:::example[$\mathbb{Z}$-가군 $\mathbb{Z}$의 $4\mathbb{Z}$와 $6\mathbb{Z}$]
[[submodule|부분가군]]의 (8)에 의해 $4\mathbb{Z}$와 $6\mathbb{Z}$는 $\mathbb{Z}$-가군 $\mathbb{Z}$의 부분가군입니다. (4)에 의해 그 합은 아이디얼의 합이고, [[ideal|아이디얼]]의 (8)의 (iii)에 의해 $4\mathbb{Z} + 6\mathbb{Z} = \gcd(4, 6)\mathbb{Z} = 2\mathbb{Z}$입니다. 실제로 $2 = 4 \cdot (-1) + 6 \cdot 1$입니다. 교집합은 $4$와 $6$이 모두 나누는 정수 전체이고, [[least-common-multiple|최소공배수]]의 (2)에 의해 그것은 $\operatorname{lcm}\{4, 6\}$의 배수 전체입니다. 같은 항목의 (5)에서 $\operatorname{lcm}(4, 6) \cdot 2 = 24$이므로 $\operatorname{lcm}(4, 6) = 12$이고, $4\mathbb{Z} \cap 6\mathbb{Z} = 12\mathbb{Z}$입니다.

같은 가군에서 $r = 2$이면 (3)의 (iii)에 의해 $\mathbb{Z} \supseteq 2\mathbb{Z} \supseteq 4\mathbb{Z} \supseteq 8\mathbb{Z} \supseteq \cdots$이고, $2^k\mathbb{Z} = \{2^k x : x \in \mathbb{Z}\}$입니다.
:::

:::example[$\mathbb{Z}^2$의 두 좌표축]
$\mathbb{Z}$-가군 $\mathbb{Z}^2$([[module|가군]]의 (3)의 (ii))에서 $N = \{(a, 0) : a \in \mathbb{Z}\}$와 $P = \{(0, b) : b \in \mathbb{Z}\}$는 덧셈군의 부분군이므로 [[submodule|부분가군]]의 (8)에 의해 부분가군입니다. 모든 $(a, b) \in \mathbb{Z}^2$가 $(a, 0) + (0, b)$이므로 $N + P = \mathbb{Z}^2$이고, 두 축에 모두 속하는 원소는 $(0, 0)$뿐이므로 $N \cap P = \{(0, 0)\}$입니다. 두 축의 합집합은 부분가군이 아니었지만(부분가군 항목의 반례 '두 좌표축의 합집합') 합은 $\mathbb{Z}^2$ 전체입니다.
:::

:::counterexample[가역원이 아닌 스칼라를 곱해도 줄지 않는 경우]
"$r$가 가역원이 아니면 $rM$은 $M$보다 작다"는 성립하지 않습니다. $\mathbb{Z}$-가군 $\mathbb{Z}_3$에서 정수 $2$는 환 $\mathbb{Z}$의 가역원이 아니지만([[field|체]]의 (2)의 (i)에 의해 $\mathbb{Z}$의 가역원은 $1$과 $-1$뿐이다), [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (iv)에 의해
$$
\begin{aligned}
2[0] &= [0], \\
2[1] &= [2], \\
2[2] &= [4] = [1]
\end{aligned}
$$
이므로 $2\mathbb{Z}_3 = \{[0], [1], [2]\} = \mathbb{Z}_3$입니다. (3)의 (ii)의 "가역원이면 $rN = N$"의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}_{12}$에서 $3\mathbb{Z}_{12} \cap 2\mathbb{Z}_{12}$와 $3\mathbb{Z}_{12} + 2\mathbb{Z}_{12}$는?]
[[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (iv)에 의해 $q[a] = [qa]$이므로 $3\mathbb{Z}_{12} = \{[0], [3], [6], [9]\}$이고 $2\mathbb{Z}_{12} = \{[0], [2], [4], [6], [8], [10]\}$입니다. 교집합은 $\{[0], [6]\}$입니다. 합은 $[1] = [3] + [10]$을 품는 부분가군이므로 모든 $[q] = q[1]$을 품고, $\mathbb{Z}_{12}$ 전체입니다.
:::

:::check[$N \subseteq P$가 아닐 때 $N + P = P$일 수 있는가?]
없습니다. (1)의 (ii)에 의해 늘 $N \subseteq N + P$이므로 $N + P = P$이면 $N \subseteq P$입니다. 이것이 (1)의 (iii)의 둘째 문장입니다.
:::
