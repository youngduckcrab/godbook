---
title: 처음 돌아오는 치환
title_en: First-Return Permutation
aliases: [처음 돌아오는 시각, 부분집합으로 내린 치환, first-return permutation, induced permutation on a subset]
kind: theorem
field: group-theory
msc: ["20B30"]
level: undergrad
summary: 유한집합 X의 치환 σ와 부분집합 A에서, A의 원소 x마다 σ를 거듭 적용해 처음으로 A에 돌아온 원소를 대응시키면 A의 치환이 된다. 그 궤도는 σ의 궤도 가운데 A와 만나는 것을 A로 자른 것이고, 두 번 내려도 한 번에 내린 것과 같다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, group, group-basic-properties, symmetric-group, power-in-a-group, laws-of-exponents, orbits-of-a-permutation, cycle-permutation, transposition-changes-orbit-count]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "5.1절 Definitions and Notation 의 소절 Cycle Notation(pp.60–63); 5.4절 Exercises, 연습문제 32(p.73)"
    checked: original
    note: "출처 연습문제 5.32(p.73)는 치환 σ ∈ S_X 의 궤도 O_{x,σ} 를 정의하고 그것이 동치류라는 것을 보이게 한다. 이 사이트에서는 orbits-of-a-permutation 의 O_σ(x) 이다. 처음 돌아오는 치환과 (1)–(5)는 출처에 없다. 검색어 'first'(5장 11줄, 모두 'first and then', 'first vertex', 아직 쓰지 않은 'first integer' 같은 다른 뜻), 'return'(5장 0건, 책 전체 3건으로 모두 다른 뜻), 'induced'(책 전체 0건), 'restrict'(5장 0건)를 찾았고, 5.4절 연습문제 1–37 을 처음부터 읽었다. 예시와 반례의 치환은 출처 5.1절 소절 Cycle Notation(pp.60–63)의 순환치환 표기로 적었다. 예시 'A와 만나지 않는 궤도가 사라지는 예'의 σ = (1 2 3)(4 5) ∈ S_5 는 연습문제 5.32(b)가 궤도를 구하게 하는 β = (1 2 3)(4 5) 와 같은 치환이고, 궤도 {1, 2, 3}, {4, 5} 를 쓰는 것도 같다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "책 전체 검색 (g.txt)"
    checked: original
    note: "이 강의의 그래프 쪽 출처에서도 처음 돌아오는 치환을 찾았다. 검색어 'first return'(0건), 'induced permutation'(0건), 'dart'(1건, 참고문헌의 'dartmouth'), 'rotation'(6건, 모두 순환을 돌려 적는 뜻이나 그래프의 자기동형)이다. 이 항목은 회전계와 면의 증명이 쓰도록 이 사이트가 세운 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 평면성은 회전계로 정의하고 이 강의에서는 그림과의 동치를 증명하지 않는다"
added: 2026-12-15
---

:::statement
$X$가 [[finite-set|유한집합]]이고 $\sigma \in S_X$이며 $A \subseteq X$라 하자. $S_X$와 그 곱(합성), 항등치환 $i_X$는 [[symmetric-group|대칭군]]의 것이고, 거듭제곱 $\sigma^n$은 [[power-in-a-group|군의 거듭제곱]], 궤도 $O_\sigma(x)$는 [[orbits-of-a-permutation|치환의 궤도]], 궤도 전체의 집합 $\operatorname{Orb}(\sigma)$와 궤도의 개수 $|\operatorname{Orb}(\sigma)|$는 [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 것이다. 원소의 개수 $|B|$는 [[number-of-elements-is-unique|원소의 개수]]의 뜻이고, $\mathbb{N} = \{1, 2, 3, \dots\}$이다.

**처음 돌아오는 시각과 치환.** $x \in A$에 대하여
$$
N_A(x) = \{n \in \mathbb{N} : \sigma^n(x) \in A\}
$$
로 둔다. 아래 (1)에 의해 $N_A(x)$는 최소 원소를 갖는다. 그 최소 원소를 $x$가 $A$로 **처음 돌아오는 시각**이라 하고 $t_A(x)$로 쓴다($N_A(x)$와 $t_A(x)$는 $\sigma$에 따라 정해지며, 이 항목 안에서 쓰는 이름이다). $A$의 각 원소 $x$에 $\sigma^{t_A(x)}(x)$를 대응시키는 함수를 $\sigma_{\downarrow A}$로 쓰고, $\sigma$의 $A$로의 **처음 돌아오는 치환**(first-return permutation)이라 한다. $A = \emptyset$이면 $\sigma_{\downarrow \emptyset}$은 공집합 위의 함수 $i_\emptyset$이다.

다음이 성립한다.

1. (정의가 된다) $x \in A$라 하자.
   - (i) $k = |O_\sigma(x)|$는 자연수이고 $k \in N_A(x)$이다. 따라서 $N_A(x)$는 $\mathbb{N}$의 공집합이 아닌 부분집합이고 최소 원소 $t_A(x)$를 가지며 $1 \le t_A(x) \le k$이다.
   - (ii) $\sigma_{\downarrow A}(x) \in A \cap O_\sigma(x)$이고, $1 \le n < t_A(x)$인 모든 정수 $n$에서 $\sigma^n(x) \notin A$이다.
   - (iii) 거꾸로 자연수 $m$이 $\sigma^m(x) \in A$를 만족하고 $1 \le n < m$인 모든 정수 $n$에서 $\sigma^n(x) \notin A$이면 $m = t_A(x)$이고 $\sigma_{\downarrow A}(x) = \sigma^m(x)$이다.
   - (iv) $\sigma(x) \in A$이면 $t_A(x) = 1$이고 $\sigma_{\downarrow A}(x) = \sigma(x)$이다. 특히 $\sigma_{\downarrow X} = \sigma$이다.
2. (치환이다) $\sigma_{\downarrow A}$는 $A$에서 $A$로의 전단사, 곧 $\sigma_{\downarrow A} \in S_A$이고, 그 역치환은 $(\sigma^{-1})_{\downarrow A}$이다.
3. (거듭제곱) $x \in A$이고 $i$가 자연수이면, 정수 $s \ge i$로서
   $$
   \begin{gathered}
   (\sigma_{\downarrow A})^i(x) = \sigma^s(x), \\
   \{\sigma^n(x) : 1 \le n \le s\} \cap A \\
   = \{(\sigma_{\downarrow A})^j(x) : 1 \le j \le i\}
   \end{gathered}
   $$
   인 것이 있다. 여기서 $(\sigma_{\downarrow A})^i$는 $S_A$에서의 거듭제곱이고, $n$과 $j$는 정수이다.
4. (궤도) $x \in A$이면 $O_{\sigma_{\downarrow A}}(x) = O_\sigma(x) \cap A$이다. $A$와 만나는 $\sigma$의 궤도 전체의 집합을 $\mathcal{O}_A = \{O \in \operatorname{Orb}(\sigma) : O \cap A \ne \emptyset\}$이라 하면, 각 $O \in \mathcal{O}_A$에 $O \cap A$를 대응시키는 함수는 $\mathcal{O}_A$에서 $\operatorname{Orb}(\sigma_{\downarrow A})$로의 전단사이다. 따라서
   $$
   \begin{aligned}
   |\operatorname{Orb}(\sigma_{\downarrow A})| &= |\mathcal{O}_A| \\
   &= |\operatorname{Orb}(\sigma)| \\
   &\qquad - \bigl|\{O \in \operatorname{Orb}(\sigma) : \\
   &\qquad\qquad O \subseteq X - A\}\bigr|
   \end{aligned}
   $$
   이다.
5. (두 번 내리기) $B \subseteq A$이면 $(\sigma_{\downarrow A})_{\downarrow B} = \sigma_{\downarrow B}$이다. 왼쪽은 유한집합 $A$의 치환 $\sigma_{\downarrow A}$의 $B$로의 처음 돌아오는 치환이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Let $X$ be a finite set, $\sigma \in S_X$ and $A \subseteq X$. The symmetric group $S_X$ with composition as product and the identity $i_X$, the powers $\sigma^n$, the orbits $O_\sigma(x)$, the set of orbits $\operatorname{Orb}(\sigma)$ and the number of orbits $|\operatorname{Orb}(\sigma)|$ are as before. $|B|$ is the number of elements and $\mathbb{N} = \{1, 2, 3, \dots\}$.

**First-return time and permutation.** For $x \in A$ put
$$
N_A(x) = \{n \in \mathbb{N} : \sigma^n(x) \in A\}.
$$
By (1) below, $N_A(x)$ has a least element. It is called the **first-return time** of $x$ to $A$ and is written $t_A(x)$ (both $N_A(x)$ and $t_A(x)$ depend on $\sigma$; these names are used only in this entry). The function sending each $x \in A$ to $\sigma^{t_A(x)}(x)$ is written $\sigma_{\downarrow A}$ and is called the **first-return permutation** of $\sigma$ on $A$. If $A = \emptyset$, then $\sigma_{\downarrow \emptyset}$ is the function $i_\emptyset$ on the empty set.

The following hold.

1. (Well defined) Let $x \in A$.
   - (i) $k = |O_\sigma(x)|$ is a natural number and $k \in N_A(x)$. Hence $N_A(x)$ is a nonempty subset of $\mathbb{N}$, it has a least element $t_A(x)$, and $1 \le t_A(x) \le k$.
   - (ii) $\sigma_{\downarrow A}(x) \in A \cap O_\sigma(x)$, and $\sigma^n(x) \notin A$ for every integer $n$ with $1 \le n < t_A(x)$.
   - (iii) Conversely, if a natural number $m$ satisfies $\sigma^m(x) \in A$ and $\sigma^n(x) \notin A$ for every integer $n$ with $1 \le n < m$, then $m = t_A(x)$ and $\sigma_{\downarrow A}(x) = \sigma^m(x)$.
   - (iv) If $\sigma(x) \in A$, then $t_A(x) = 1$ and $\sigma_{\downarrow A}(x) = \sigma(x)$. In particular $\sigma_{\downarrow X} = \sigma$.
2. (A permutation) $\sigma_{\downarrow A}$ is a bijection from $A$ to $A$, that is, $\sigma_{\downarrow A} \in S_A$, and its inverse is $(\sigma^{-1})_{\downarrow A}$.
3. (Powers) If $x \in A$ and $i$ is a natural number, then there is an integer $s \ge i$ with
   $$
   \begin{gathered}
   (\sigma_{\downarrow A})^i(x) = \sigma^s(x), \\
   \{\sigma^n(x) : 1 \le n \le s\} \cap A \\
   = \{(\sigma_{\downarrow A})^j(x) : 1 \le j \le i\}.
   \end{gathered}
   $$
   Here $(\sigma_{\downarrow A})^i$ is the power in $S_A$, and $n$ and $j$ are integers.
4. (Orbits) If $x \in A$, then $O_{\sigma_{\downarrow A}}(x) = O_\sigma(x) \cap A$. Let $\mathcal{O}_A = \{O \in \operatorname{Orb}(\sigma) : O \cap A \ne \emptyset\}$ be the set of orbits of $\sigma$ that meet $A$. The function sending each $O \in \mathcal{O}_A$ to $O \cap A$ is a bijection from $\mathcal{O}_A$ onto $\operatorname{Orb}(\sigma_{\downarrow A})$. Hence
   $$
   \begin{aligned}
   |\operatorname{Orb}(\sigma_{\downarrow A})| &= |\mathcal{O}_A| \\
   &= |\operatorname{Orb}(\sigma)| \\
   &\qquad - \bigl|\{O \in \operatorname{Orb}(\sigma) : \\
   &\qquad\qquad O \subseteq X - A\}\bigr|.
   \end{aligned}
   $$
5. (Restricting twice) If $B \subseteq A$, then $(\sigma_{\downarrow A})_{\downarrow B} = \sigma_{\downarrow B}$. The left side is the first-return permutation on $B$ of the permutation $\sigma_{\downarrow A}$ of the finite set $A$.

The proof uses, for the arithmetic and order of integers, (Z1) and the arithmetic laws, (Z5)–(Z7) and (L1)–(L3) accepted in the well-ordering principle entry, and the fact that sums and differences of integers are integers.
:::

## 직관

원탁 하나에 손님들이 둘러앉아 있고, 그 가운데 몇 사람만 빨간 모자를 썼다고 해 봅시다. $\sigma$는 모두를 한 자리씩 옆으로 옮기는 규칙입니다. 빨간 모자를 쓴 사람에서 출발해 옆으로 한 칸씩 가다가 처음 만나는 빨간 모자의 사람을 짝지으면, 모자 쓴 사람들만의 작은 원탁이 생깁니다. 모자를 쓰지 않은 사람은 건너뛸 뿐입니다. 이것이 처음 돌아오는 치환 $\sigma_{\downarrow A}$이고, $A$가 빨간 모자를 쓴 사람의 집합입니다.

비유가 정의에 맞는 곳은 이렇습니다. "한 칸씩 가다가"가 $\sigma(x), \sigma^2(x), \dots$를 차례로 보는 것이고, "처음 만나는"이 $N_A(x)$의 최소 원소 $t_A(x)$입니다. 원탁이 한 바퀴 돌면 제자리에 오므로(궤도가 유한하다는 것) 언젠가는 빨간 모자를 만납니다. 적어도 출발한 사람 자신을 다시 만나기 때문입니다((1)).

원탁이 여러 개이면 탁자마다 따로 일어납니다. 빨간 모자가 한 명도 없는 탁자는 사라지고, 빨간 모자가 있는 탁자는 모자 쓴 사람만 남은 탁자가 됩니다. 그래서 $\sigma_{\downarrow A}$의 궤도의 개수는 $\sigma$의 궤도 가운데 $A$와 만나는 것의 개수입니다((4)). 빨간 모자를 쓴 사람 가운데 몇 사람이 다시 파란 리본을 달았다면, 빨간 모자의 원탁에서 파란 리본을 찾아가든 처음부터 파란 리본을 찾아가든 같은 사람을 만납니다((5)).

## 증명

:::idea
(1)은 궤도가 유한하므로 $\sigma^k(x) = x \in A$라는 것과 정렬 원리이다. (2)는 거꾸로 가는 $\sigma^{-1}$의 처음 돌아오는 치환이 역함수라는 것이다. (3)은 $i$에 대한 귀납법으로 "$s$까지 지난 원소 가운데 $A$에 든 것"을 따라가고, (4)와 (5)는 (3)에서 나온다.
:::

:::hint
(2)에서 $y = \sigma_{\downarrow A}(x) = \sigma^t(x)$이면 $\sigma^{-1}$을 $n$번 적용한 $\sigma^{-n}(y)$는 $\sigma^{t - n}(x)$입니다. $1 \le n < t$일 때 이것이 $A$에 들지 않는다는 것을 (1)의 (ii)에서 읽습니다.
:::

:::hint
(3)의 귀납 단계에서 $z = (\sigma_{\downarrow A})^i(x) = \sigma^s(x)$로 두면 $(\sigma_{\downarrow A})^{i+1}(x) = \sigma^{s + t_A(z)}(x)$입니다. $s < n < s + t_A(z)$인 $n$에서 $\sigma^n(x) = \sigma^{n - s}(z)$가 $A$에 들지 않습니다.
:::

:::proof
$X$가 유한집합이고 $A \subseteq X$이므로 $A$는 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). [[symmetric-group|대칭군]]의 (1)에 의해 $S_X$의 곱은 합성이므로, 정수 $m$, $n$과 $y \in X$에서 [[laws-of-exponents|지수법칙]]의 (1)에 의해 $\sigma^m(\sigma^n(y)) = (\sigma^m\sigma^n)(y) = \sigma^{m+n}(y)$이다. 이것을 (가)라 부른다.

**(1)** $x \in A$라 하자. (i) $X$가 유한집합이므로 [[orbits-of-a-permutation|치환의 궤도]]의 (5)에 의해 $O_\sigma(x)$는 유한집합이고, 같은 항목의 (6)에 의해 $k = |O_\sigma(x)|$는 자연수이며 $\sigma^k(x) = x$이다. $x \in A$이므로 $k \in N_A(x)$이다. 따라서 $N_A(x)$는 $\mathbb{N}$의 공집합이 아닌 부분집합이고, [[well-ordering-principle|정렬 원리]]의 2에 의해 최소 원소 $t_A(x)$를 가지며, 최소 원소의 정의에 의해 $t_A(x) \le k$이다. $t_A(x) \in \mathbb{N}$이므로 $1 \le t_A(x)$이다.

(ii) $t = t_A(x)$로 두면 $t \in N_A(x)$이므로 $\sigma_{\downarrow A}(x) = \sigma^t(x) \in A$이고, 치환의 궤도의 (2)에 의해 $\sigma^t(x) \in O_\sigma(x)$이다. $n$이 $1 \le n < t$인 정수라 하자. $\sigma^n(x) \in A$라면 $n \in N_A(x)$이므로 $t \le n$이고, 이것은 $n < t$와 함께 성립할 수 없다((L1)). 따라서 $\sigma^n(x) \notin A$이다.

(iii) 가정에서 $m \in N_A(x)$이므로 $t \le m$이다. $t < m$이라면 $1 \le t < m$이므로 가정에 의해 $\sigma^t(x) \notin A$인데, 이것은 $t \in N_A(x)$와 어긋난다. 따라서 (Z5)에 의해 $t = m$이고 $\sigma_{\downarrow A}(x) = \sigma^m(x)$이다.

(iv) $\sigma(x) \in A$이면 $m = 1$은 (iii)의 조건을 만족한다($1 \le n < 1$인 정수 $n$은 없다). 따라서 $t_A(x) = 1$이고, [[power-in-a-group|군의 거듭제곱]]의 (1)에 의해 $\sigma_{\downarrow A}(x) = \sigma^1(x) = \sigma(x)$이다. $A = X$이면 모든 $x \in X$에서 $\sigma(x) \in X$이므로 $\sigma_{\downarrow X}(x) = \sigma(x)$이고, 두 함수의 정의역과 공역이 $X$로 같으므로 $\sigma_{\downarrow X} = \sigma$이다.

**(2)** (1)의 (ii)에 의해 $\sigma_{\downarrow A}$는 $A$에서 $A$로의 함수이다. $\pi = \sigma^{-1}$로 두면 $\pi \in S_X$이므로 (1)을 $\pi$에 써서 함수 $\pi_{\downarrow A} : A \to A$를 얻는다.

먼저 모든 $x \in A$에서 $\pi_{\downarrow A}(\sigma_{\downarrow A}(x)) = x$임을 보인다. $t = t_A(x)$, $y = \sigma^t(x)$로 두자. $1 \le n \le t$인 정수 $n$에서 지수법칙의 (3)에 의해 $\pi^n = \sigma^{-n}$이고 (가)에 의해
$$
\pi^n(y) = \sigma^{-n}(\sigma^t(x)) = \sigma^{t - n}(x)
$$
이다. $1 \le n < t$이면 (Z1)에 의해 $n + 1 \le t$이므로 $1 \le t - n$이고, $1 \le n$이므로 $t - n \le t - 1 < t$이다((Z7), (L3)). 따라서 (1)의 (ii)에 의해 $\pi^n(y) = \sigma^{t-n}(x) \notin A$이다. $n = t$이면 $\pi^t(y) = \sigma^0(x) = x \in A$이다. $y \in A$이므로 (1)의 (iii)을 $\pi$, 원소 $y$, 자연수 $m = t$에 쓰면 $\pi_{\downarrow A}(y) = \pi^t(y) = x$이다.

[[group-basic-properties|군의 기본 성질]]의 (5)에 의해 $\pi^{-1} = \sigma$이므로, 위 논법을 $\sigma$ 대신 $\pi$에 쓰면 모든 $y \in A$에서 $\sigma_{\downarrow A}(\pi_{\downarrow A}(y)) = y$이다. 이제 $\sigma_{\downarrow A}(x) = \sigma_{\downarrow A}(x')$이면 $x = \pi_{\downarrow A}(\sigma_{\downarrow A}(x)) = \pi_{\downarrow A}(\sigma_{\downarrow A}(x')) = x'$이므로 $\sigma_{\downarrow A}$는 단사이고, $y \in A$는 $\sigma_{\downarrow A}(\pi_{\downarrow A}(y))$이므로 전사이다([[injective-surjective-bijective|단사, 전사, 전단사]]). 따라서 $\sigma_{\downarrow A} \in S_A$이다. 그 역함수 $(\sigma_{\downarrow A})^{-1}$([[inverse-function|역함수]])에 대하여 $y \in A$이면 $(\sigma_{\downarrow A})^{-1}(y) = (\sigma_{\downarrow A})^{-1}(\sigma_{\downarrow A}(\pi_{\downarrow A}(y))) = \pi_{\downarrow A}(y)$이므로 역치환은 $\pi_{\downarrow A} = (\sigma^{-1})_{\downarrow A}$이다.

**(3)** 이 증명에서 $\theta = \sigma_{\downarrow A}$로 쓴다. $x \in A$를 정하고, 자연수 $i$에 대한 명제 "정수 $s \ge i$로서 $\theta^i(x) = \sigma^s(x)$이고 $\{\sigma^n(x) : 1 \le n \le s\} \cap A = \{\theta^j(x) : 1 \le j \le i\}$인 것이 있다"를 [[mathematical-induction|수학적 귀납법]]으로 보인다.

$i = 1$: $s = t_A(x)$로 두면 $s \ge 1$이고 $\theta^1(x) = \theta(x) = \sigma^s(x)$이다(군의 거듭제곱의 (1)). $1 \le n \le s$인 정수 $n$은 $n < s$이거나 $n = s$이다. $n < s$이면 (1)의 (ii)에 의해 $\sigma^n(x) \notin A$이고, $n = s$이면 $\sigma^s(x) = \theta(x) \in A$이다. 따라서 왼쪽 집합은 $\{\theta(x)\} = \{\theta^j(x) : 1 \le j \le 1\}$이다.

$i$에서 $i + 1$로: $s \ge i$가 $i$에 대한 명제의 수라 하고 $z = \theta^i(x) = \sigma^s(x)$로 두자. $z \in A$이다. $u = t_A(z)$, $s' = s + u$로 두면 군의 거듭제곱의 (2)와 (가)에 의해
$$
\begin{aligned}
\theta^{i+1}(x) &= \theta(\theta^i(x)) = \theta(z) \\
&= \sigma^u(\sigma^s(x)) = \sigma^{s'}(x)
\end{aligned}
$$
이고, $u \ge 1$이므로 $s' \ge s + 1 \ge i + 1$이다((Z7)). $1 \le n \le s'$인 정수 $n$을 셋으로 나눈다((Z5)). $n \le s$이면 $\sigma^n(x)$가 $A$에 드는지는 귀납 가정이 말한다. $s < n < s'$이면 $1 \le n - s < u$이고((Z1), (Z7)) (가)에 의해 $\sigma^n(x) = \sigma^{n - s}(z)$이므로 (1)의 (ii)를 $z$에 써서 $\sigma^n(x) \notin A$이다. $n = s'$이면 $\sigma^{s'}(x) = \theta^{i+1}(x) \in A$이다. 따라서
$$
\begin{aligned}
&\{\sigma^n(x) : 1 \le n \le s'\} \cap A \\
&= \{\theta^j(x) : 1 \le j \le i\} \cup \{\theta^{i+1}(x)\} \\
&= \{\theta^j(x) : 1 \le j \le i + 1\}
\end{aligned}
$$
이고 $s'$이 $i + 1$에 대한 명제의 수이다.

**(4)** $x \in A$라 하자. (2)에 의해 $\theta = \sigma_{\downarrow A}$는 유한집합 $A$의 치환이므로, [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 (1)을 $\theta$와 $\sigma$에 쓰면 $O_\theta(x) = \{\theta^i(x) : i \ge 0\}$이고 $O_\sigma(x) = \{\sigma^n(x) : n \ge 0\}$이다(여기서 $i$, $n$은 정수).

$O_\theta(x) \subseteq O_\sigma(x) \cap A$: $\theta^0(x) = x \in O_\sigma(x) \cap A$이다. $i \ge 1$이면 (3)의 $s$에 대하여 $\theta^i(x) = \sigma^s(x) \in O_\sigma(x)$이고, $\theta^i(x)$는 $\theta$의 값이므로 $A$에 든다.

$O_\sigma(x) \cap A \subseteq O_\theta(x)$: $y \in O_\sigma(x) \cap A$이면 정수 $n \ge 0$에서 $y = \sigma^n(x)$이다. $n = 0$이면 $y = x = \theta^0(x)$이다. $n \ge 1$이면 (3)을 $i = n$에 써서 얻은 $s \ge n$에 대하여 $y \in \{\sigma^m(x) : 1 \le m \le s\} \cap A = \{\theta^j(x) : 1 \le j \le n\}$이므로 $y \in O_\theta(x)$이다.

이제 함수를 본다. $O \in \mathcal{O}_A$이면 $x \in O \cap A$인 원소 $x$가 있고, 치환의 궤도의 (2)에 의해 $O = O_\sigma(x)$이므로 $O \cap A = O_\theta(x) \in \operatorname{Orb}(\theta)$이다. 따라서 $O$에 $O \cap A$를 대응시키는 함수 $g : \mathcal{O}_A \to \operatorname{Orb}(\theta)$가 있다. $g$는 전사이다: $\operatorname{Orb}(\theta)$의 원소는 어떤 $x \in A$에서 $O_\theta(x) = O_\sigma(x) \cap A$이고, $x \in O_\sigma(x) \cap A$이므로 $O_\sigma(x) \in \mathcal{O}_A$이며 $g(O_\sigma(x)) = O_\theta(x)$이다. $g$는 단사이다: $O \cap A = O' \cap A$이면 이 집합은 공집합이 아니므로 그 원소 $x$가 있고, $x \in O$, $x \in O'$이므로 치환의 궤도의 (2)에 의해 $O = O_\sigma(x) = O'$이다. 따라서 $g$는 전단사이고 [[number-of-elements-is-unique|원소의 개수]]의 (2)에 의해 $|\operatorname{Orb}(\theta)| = |\mathcal{O}_A|$이다.

$O \in \operatorname{Orb}(\sigma)$는 $X$의 부분집합이므로 $O \cap A = \emptyset$인 것은 정확히 $O \subseteq X - A$일 때이다. 따라서 $\operatorname{Orb}(\sigma)$는 $\mathcal{O}_A$와 $\mathcal{O}' = \{O \in \operatorname{Orb}(\sigma) : O \subseteq X - A\}$의 서로소인 합집합이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $|\operatorname{Orb}(\sigma)| = |\mathcal{O}_A| + |\mathcal{O}'|$이다. 이것이 (4)의 등식이다.

**(5)** $B \subseteq A$라 하자. $\theta = \sigma_{\downarrow A} \in S_A$이고 $A$는 유한집합이므로, $\theta$와 $B$에 대하여 처음 돌아오는 시각과 치환 $\theta_{\downarrow B}$가 정해진다((1)). $x \in B$를 정하고, $\sigma$에 대한 시각을 $m = t_B(x)$, $\theta$에 대한 시각을 $j$로 쓰자. 곧 $j$는 $\theta^j(x) \in B$인 자연수 가운데 가장 작은 것이다. $y = \sigma^m(x) = \sigma_{\downarrow B}(x)$로 두면 $y \in B$이다.

(3)을 $i = j$에 써서 $s \ge j$와 $\theta^j(x) = \sigma^s(x)$를 얻는다. $\sigma^s(x) = \theta^j(x) \in B$이고 $s \ge j \ge 1$이므로 $s$는 $\sigma$에 대한 $N_B(x)$의 원소이고, 따라서 $m \le s$이다. 그러면 $1 \le m \le s$이고 $y = \sigma^m(x) \in B \subseteq A$이므로 (3)의 집합의 등식에 의해 $y = \theta^{j'}(x)$인 정수 $j'$이 $1 \le j' \le j$에 있다. $\theta^{j'}(x) = y \in B$이므로 $j$의 최소성에 의해 $j \le j'$이고, 따라서 (L2)에 의해 $j' = j$이다. 곧 $\theta_{\downarrow B}(x) = \theta^j(x) = y = \sigma_{\downarrow B}(x)$이다. $x \in B$는 임의였고 두 함수의 정의역과 공역이 $B$이므로 $(\sigma_{\downarrow A})_{\downarrow B} = \sigma_{\downarrow B}$이다.
:::

## 예시와 반례

:::example[궤도 두 개에서 내리기]
$X = \{1, \dots, 7\}$, $\sigma = (1\ 5\ 2\ 7)(3\ 6\ 4)$, $A = \{1, 2, 3, 4\}$라 하자([[cycle-permutation|순환치환]]의 표기). $\sigma$를 따라가면 $1 \to 5 \to 2$이므로 $t_A(1) = 2$이고 $\sigma_{\downarrow A}(1) = 2$입니다. $2 \to 7 \to 1$이므로 $\sigma_{\downarrow A}(2) = 1$, $3 \to 6 \to 4$이므로 $\sigma_{\downarrow A}(3) = 4$이고, $\sigma(4) = 3 \in A$이므로 (1)의 (iv)에 의해 $\sigma_{\downarrow A}(4) = 3$입니다. 곧 $\sigma_{\downarrow A}$는 $A$ 위의 치환 $(1\ 2)(3\ 4)$입니다.

$\sigma$의 궤도는 $\{1, 2, 5, 7\}$과 $\{3, 4, 6\}$이고 둘 다 $A$와 만나므로, (4)에 의해 $\sigma_{\downarrow A}$의 궤도는 $\{1, 2\}$와 $\{3, 4\}$의 두 개입니다. 위의 계산과 맞습니다.
:::

:::example[A와 만나지 않는 궤도가 사라지는 예]
$X = \{1, \dots, 5\}$, $\sigma = (1\ 2\ 3)(4\ 5)$, $A = \{1, 3\}$이라 하자. $1 \to 2 \to 3$이므로 $\sigma_{\downarrow A}(1) = 3$이고, $\sigma(3) = 1 \in A$이므로 $\sigma_{\downarrow A}(3) = 1$입니다. $\sigma_{\downarrow A}$의 궤도는 $\{1, 3\}$ 하나입니다. $\sigma$의 궤도는 $\{1, 2, 3\}$과 $\{4, 5\}$의 두 개이고 $\{4, 5\} \subseteq X - A$이므로, (4)의 등식도 $2 - 1 = 1$을 줍니다.

$B = \{3\}$으로 더 내리면 $\sigma_{\downarrow A}$를 따라 $3 \to 1 \to 3$이므로 $(\sigma_{\downarrow A})_{\downarrow B}(3) = 3$이고, $\sigma$를 따라 $3 \to 1 \to 2 \to 3$이므로 $\sigma_{\downarrow B}(3) = 3$입니다. (5)대로 같습니다.
:::

:::counterexample[곱의 처음 돌아오는 치환]
처음 돌아오는 치환은 곱을 지키지 않습니다. $X = \{1, 2, 3\}$, $A = \{1, 2\}$, $\sigma = (1\ 3)$, $\tau = (2\ 3)$이라 하자. $1 \to 3 \to 1$이므로 $\sigma_{\downarrow A}(1) = 1$이고 $\sigma(2) = 2$이므로 $\sigma_{\downarrow A}(2) = 2$, 곧 $\sigma_{\downarrow A} = i_A$입니다. 같은 셈으로 $\tau_{\downarrow A} = i_A$이므로 $\sigma_{\downarrow A}\tau_{\downarrow A} = i_A$입니다.

한편 $(\sigma\tau)(1) = \sigma(\tau(1)) = \sigma(1) = 3$, $(\sigma\tau)(2) = \sigma(3) = 1$, $(\sigma\tau)(3) = \sigma(2) = 2$이므로 $\sigma\tau = (1\ 3\ 2)$입니다. $1 \to 3 \to 2$이므로 $(\sigma\tau)_{\downarrow A}(1) = 2$이고, $(\sigma\tau)_{\downarrow A}$는 $1$과 $2$를 맞바꾸는 치환입니다. 따라서 $(\sigma\tau)_{\downarrow A} \ne \sigma_{\downarrow A}\tau_{\downarrow A}$입니다. (2)가 말하는 것은 역치환과의 관계뿐입니다.
:::

## 확인 질문

:::check[$X = \{1, \dots, 6\}$에서 $\sigma = (1\ 2\ 3\ 4\ 5\ 6)$이고 $A = \{2, 4, 6\}$일 때 $\sigma_{\downarrow A}$는 무엇인가?]
$2 \to 3 \to 4$, $4 \to 5 \to 6$, $6 \to 1 \to 2$이므로 $\sigma_{\downarrow A}(2) = 4$, $\sigma_{\downarrow A}(4) = 6$, $\sigma_{\downarrow A}(6) = 2$입니다. 곧 $\sigma_{\downarrow A}$는 $A$ 위의 순환치환 $(2\ 4\ 6)$이고, $\sigma$의 궤도가 하나뿐이므로 (4)대로 궤도도 하나입니다.
:::

:::check[$\sigma_{\downarrow A} = i_A$인 것은 언제인가?]
$\sigma_{\downarrow A} = i_A$인 것은 정확히 $\sigma_{\downarrow A}$의 모든 궤도가 원소 하나일 때입니다([[orbits-of-a-permutation|치환의 궤도]]의 (4)). (4)에 의해 $x \in A$의 궤도는 $O_\sigma(x) \cap A$이므로, 이것은 정확히 $\sigma$의 궤도마다 $A$의 원소가 많아야 하나일 때입니다. 예를 들어 $A$가 $\sigma$의 각 궤도에서 원소를 하나씩 뽑은 집합이면 $\sigma_{\downarrow A} = i_A$입니다.
:::
