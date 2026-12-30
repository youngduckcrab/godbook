---
title: 왼쪽 가군의 조성열과 조르당–횔더 정리
title_en: Composition Series of a Left Module and the Jordan–Hölder Theorem
aliases: [왼쪽 가군의 조성열, 가군의 조르당–횔더 정리, 왼쪽 가군의 길이, 조성 인자의 중복도, 왼쪽 가군의 극대 조건, 왼쪽 가군의 극소 조건, composition series, Jordan–Hölder theorem for modules, length of a left module, composition factors, maximal and minimal conditions]
kind: theorem
field: ring-theory
msc: ["16D70", "16P20", "16P40"]
level: undergrad
summary: 부분가군이 둘뿐인 단순가군과, 이웃한 몫이 모두 단순가군인 조성열을 정의한다. 왼쪽 가군의 두 조성열은 길이가 같고 단순가군마다 그것과 동형인 몫이 나오는 횟수도 같다. 길이와 이 횟수는 부분가군과 몫가군으로 나눌 때 더해지고, 조성열이 있는 것은 극대 조건과 극소 조건을 모두 갖는 것과 같다.
requires: [ring, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, center-and-opposite-ring, composition-series-of-a-module, length-of-a-module, maximal-condition-on-submodules, finite-length-criterion, bounds-in-a-partially-ordered-set, well-ordering-principle, dimension-over-a-field, basis-extension-over-a-field, modules-vector-spaces-and-abelian-groups]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Lemma 2.8, p.25; Theorem 2.18 과 그 아래의 길이의 정의, p.28–29"
    checked: original
    note: "출처는 체 위의 대수의 유한차원 표현에서 조르당–횔더 정리를 두 가지로 증명한다. 첫째는 표수가 0 일 때 지표를 쓰는 것이고, 둘째는 차원에 관한 귀납으로 두 열의 첫 항을 견주는 것이다. (2)는 아무 환 위의 조성열이 있는 가군에서 조성열의 길이에 관한 귀납으로 증명하고, 두 열의 끝 바로 앞 항을 견준다. Lemma 2.8 은 유한차원 표현에 조성열이 있다는 것이고 (5)에 해당한다. 출처는 이 정리로 표현의 길이를 정하고, 길이가 부분표현의 열의 최대 길이라는 것을 적는다. (3)의 (ii)에 해당한다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/Basic.lean:62"
    checked: original
    note: "단순가군을 부분가군의 격자가 단순인 가군, 곧 부분가군이 꼭 둘인 가군으로 정의한다. 이 항목의 정의와 같은 뜻이다."
  - ref: bresar-wedderburn-artin
    loc: "Examples 2.5 (c), p.3; Example 2.13, p.5"
    checked: original
    note: "출처는 정수환이 왼쪽 아르틴 환이 아니라는 것과 극소 왼쪽 아이디얼을 갖지 않는다는 것을 적고, 뒤의 것은 2nZ 가 nZ 보다 작다는 것으로 보인다. 반례 '극대 조건만으로는 유한 길이가 아닐 수 있다'와 같은 대상이고 까닭도 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|환]]이고 $M$이 왼쪽 $R$-가군이라 하자. [[left-module|왼쪽 가군]]의 부분가군, 몫가군, 유한생성, 스칼라의 제한과 [[homomorphism-of-left-modules|왼쪽 가군의 준동형]], 동형사상, $\cong$을 쓴다. 내부 직합은 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 것이고, 극대 원소와 극소 원소는 포함 관계에 관한 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)의 것이다.

**단순가군.** $M$이 **단순가군**(simple module)인 것은 정확히 $M \ne \{0\}$이고 $M$의 부분가군이 $\{0\}$과 $M$뿐일 때이다.

**조성열.** $n$이 $0$ 이상인 정수라 하자. $M$의 부분가군의 열 $M_0, M_1, \dots, M_n$이 $M_0 = \{0\}$, $M_n = M$이고 $1 \le i \le n$인 모든 $i$에서 $M_{i-1} \subseteq M_i$이며 $M_i/M_{i-1}$이 단순가군일 때, 이 열을 $M$의 길이 $n$인 **조성열**(composition series)이라 하고 $M_i/M_{i-1}$을 그 **조성 인자**(composition factor)라 한다. 조성열을 갖는 가군을 **유한 길이인 가군**(module of finite length)이라 한다.

**두 조건.** $M$이 **극대 조건**(maximal condition)을 갖는 것은 정확히 $M$의 부분가군으로 이루어진 공집합이 아닌 모든 집합이 극대 원소를 가질 때이고, **극소 조건**(minimal condition)을 갖는 것은 정확히 그런 모든 집합이 극소 원소를 가질 때이다.

$R$이 가환환이면 이 말들은 [[composition-series-of-a-module|단순 가군과 가군의 조성열]], [[length-of-a-module|가군의 길이]], [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]], [[finite-length-criterion|유한 길이의 판정]]의 것과 같은 뜻이다.

다음이 성립한다. $N$은 $M$의 부분가군이다.

1. (옮기기)
   - (i) $P$가 $N \subseteq P$인 $M$의 부분가군이라 하자. $P/N$이 단순가군인 것은 정확히 $N \ne P$이고, $N \subseteq Q \subseteq P$인 부분가군 $Q$가 $N$과 $P$뿐일 때이다.
   - (ii) $\varphi : M \to M'$이 동형사상이고 $M_0, \dots, M_n$이 $M$의 조성열이면, $\varphi(M_0), \dots, \varphi(M_n)$은 $M'$의 조성열이고 $\varphi(M_i)/\varphi(M_{i-1}) \cong M_i/M_{i-1}$이다. 단순가군과 동형인 가군은 단순가군이고, 두 조건도 동형인 가군으로 옮겨진다.
   - (iii) $R'$이 단위원을 갖는 환이고 $\theta : R' \to R$이 $\theta(1) = 1$인 전사 환 준동형이라 하자. $M$이 단순가군이라는 것, $M_0, \dots, M_n$이 $M$의 조성열이라는 것, $M$이 극대 조건이나 극소 조건을 갖는다는 것은 $M$을 왼쪽 $R$-가군으로 볼 때와 $\theta$로 스칼라를 제한한 왼쪽 $R'$-가군으로 볼 때가 서로 같다.
2. (조르당–횔더 정리) $M$이 유한 길이이면 $M$의 모든 조성열의 길이는 같다. 또 단순가군 $S$마다, $M_i/M_{i-1} \cong S$인 $i \in \{1, \dots, n\}$의 개수는 $M$의 모든 조성열 $M_0, \dots, M_n$에서 같다. 이 길이를 $M$의 **길이**(length)라 하고 $\operatorname{len}_R M$으로, 이 개수를 $M$에서 $S$의 **중복도**(multiplicity)라 하고 $[M : S]$로 쓴다.
   - (i) $\operatorname{len}_R M = 0$인 것은 정확히 $M = \{0\}$일 때이고, $\operatorname{len}_R M = 1$인 것은 정확히 $M$이 단순가군일 때이다.
   - (ii) $M \cong M'$이고 $S \cong S'$이면 $\operatorname{len}_R M = \operatorname{len}_R M'$이고 $[M : S] = [M' : S']$이다.
3. (더해진다)
   - (i) $M$이 유한 길이인 것은 정확히 $N$과 $M/N$이 모두 유한 길이일 때이다. 이때 모든 단순가군 $S$에서
     $$
     \begin{aligned}
     \operatorname{len}_R M &= \operatorname{len}_R N \\
     &\quad + \operatorname{len}_R(M/N), \\
     [M : S] &= [N : S] \\
     &\quad + [M/N : S]
     \end{aligned}
     $$
     이다.
   - (ii) $M$이 유한 길이이고 $N \ne M$이면 $\operatorname{len}_R N < \operatorname{len}_R M$이다. 따라서 $M$의 부분가군의 열 $N_0, \dots, N_m$이 $1 \le i \le m$인 모든 $i$에서 $N_{i-1} \subseteq N_i$, $N_{i-1} \ne N_i$이면 $m \le \operatorname{len}_R M$이다.
   - (iii) $M$이 유한 길이인 부분가군 $N_1, \dots, N_n$의 내부 직합이면 $M$은 유한 길이이고 $\operatorname{len}_R M = \sum_{i=1}^{n} \operatorname{len}_R N_i$, $[M : S] = \sum_{i=1}^{n} [N_i : S]$이다.
   - (iv) $M$과 $M'$이 유한 길이이고 $\operatorname{len}_R M = \operatorname{len}_R M'$이며 $\varphi : M \to M'$이 $R$-준동형이면, $\varphi$가 단사인 것, 전사인 것, 동형사상인 것은 서로 같다.
4. (두 조건)
   - (i) $M$이 유한 길이인 것은 정확히 $M$이 극대 조건과 극소 조건을 모두 가질 때이다.
   - (ii) $M$이 극대 조건을 가지면 $N$과 $M/N$도 그렇다. $M$이 극소 조건을 가지면 $N$과 $M/N$도 그렇다.
   - (iii) $M$이 극대 조건을 가지면 $M$의 모든 부분가군은 유한생성이다. 이때 $N \ne M$이면, $N \subseteq P$이고 $M/P$가 단순가군인 $M$의 부분가군 $P$가 있다.
   - (iv) $M$이 극소 조건을 갖고 $M \ne \{0\}$이면 단순가군인 $M$의 부분가군이 있다.
5. (체 위의 대수) $k$가 체이고 $R$이 $k$-대수라 하자. $M$이 $k$ 위에서 [[dimension-over-a-field|유한차원]]이면 $M$은 유한 길이이고 $\operatorname{len}_R M \le \dim_k M$이다. $R = k$이면 $M$이 유한 길이인 것은 정확히 유한차원일 때이고, 그때 $\operatorname{len}_k M = \dim_k M$이다.
:::

:::english
Let $R$ be a ring with identity and $M$ a left $R$-module. We use submodules, quotient modules, finite generation and restriction of scalars from the entry on left modules, and homomorphisms, isomorphisms and $\cong$ from the entry on homomorphisms of left modules. Internal direct sums are those of the entry on finite direct sums of left modules, and maximal and minimal elements are taken with respect to inclusion, as in the entry on bounds in a partially ordered set. The conventions on $k$-algebras are those of (6) of the entry on the center and the opposite ring.

**Simple modules.** $M$ is a **simple module** exactly when $M \ne \{0\}$ and the only submodules of $M$ are $\{0\}$ and $M$.

**Composition series.** Let $n$ be an integer with $n \ge 0$. A sequence $M_0, M_1, \dots, M_n$ of submodules of $M$ with $M_0 = \{0\}$, $M_n = M$ such that $M_{i-1} \subseteq M_i$ and $M_i/M_{i-1}$ is simple for all $i$ with $1 \le i \le n$ is called a **composition series** of $M$ of length $n$, and the $M_i/M_{i-1}$ are its **composition factors**. A module that has a composition series is called a **module of finite length**.

**The two conditions.** $M$ satisfies the **maximal condition** exactly when every nonempty set of submodules of $M$ has a maximal element, and the **minimal condition** exactly when every such set has a minimal element.

If $R$ is commutative, these terms mean the same as in the entries on composition series of a module, the length of a module, the maximal condition on submodules, and the finite length criterion.

The following hold. $N$ is a submodule of $M$.

1. (Transfer)
   - (i) Let $P$ be a submodule of $M$ with $N \subseteq P$. $P/N$ is simple exactly when $N \ne P$ and the only submodules $Q$ with $N \subseteq Q \subseteq P$ are $N$ and $P$.
   - (ii) If $\varphi : M \to M'$ is an isomorphism and $M_0, \dots, M_n$ is a composition series of $M$, then $\varphi(M_0), \dots, \varphi(M_n)$ is a composition series of $M'$ and $\varphi(M_i)/\varphi(M_{i-1}) \cong M_i/M_{i-1}$. A module isomorphic to a simple module is simple, and the two conditions also pass to isomorphic modules.
   - (iii) Let $R'$ be a ring with identity and $\theta : R' \to R$ a surjective ring homomorphism with $\theta(1) = 1$. That $M$ is simple, that $M_0, \dots, M_n$ is a composition series of $M$, and that $M$ satisfies the maximal or the minimal condition mean the same for $M$ as a left $R$-module and for $M$ as a left $R'$-module by restriction of scalars along $\theta$.
2. (The Jordan–Hölder theorem) If $M$ has finite length, all composition series of $M$ have the same length. Moreover, for each simple module $S$, the number of $i \in \{1, \dots, n\}$ with $M_i/M_{i-1} \cong S$ is the same for all composition series $M_0, \dots, M_n$ of $M$. The common length is called the **length** of $M$ and written $\operatorname{len}_R M$, and this number is called the **multiplicity** of $S$ in $M$ and written $[M : S]$.
   - (i) $\operatorname{len}_R M = 0$ exactly when $M = \{0\}$, and $\operatorname{len}_R M = 1$ exactly when $M$ is simple.
   - (ii) If $M \cong M'$ and $S \cong S'$, then $\operatorname{len}_R M = \operatorname{len}_R M'$ and $[M : S] = [M' : S']$.
3. (Additivity)
   - (i) $M$ has finite length exactly when both $N$ and $M/N$ have finite length. In that case, for every simple module $S$,
     $$
     \begin{aligned}
     \operatorname{len}_R M &= \operatorname{len}_R N \\
     &\quad + \operatorname{len}_R(M/N), \\
     [M : S] &= [N : S] \\
     &\quad + [M/N : S].
     \end{aligned}
     $$
   - (ii) If $M$ has finite length and $N \ne M$, then $\operatorname{len}_R N < \operatorname{len}_R M$. Hence if a sequence $N_0, \dots, N_m$ of submodules of $M$ satisfies $N_{i-1} \subseteq N_i$ and $N_{i-1} \ne N_i$ for all $i$ with $1 \le i \le m$, then $m \le \operatorname{len}_R M$.
   - (iii) If $M$ is the internal direct sum of submodules $N_1, \dots, N_n$ of finite length, then $M$ has finite length, $\operatorname{len}_R M = \sum_{i=1}^{n} \operatorname{len}_R N_i$ and $[M : S] = \sum_{i=1}^{n} [N_i : S]$.
   - (iv) If $M$ and $M'$ have finite length, $\operatorname{len}_R M = \operatorname{len}_R M'$ and $\varphi : M \to M'$ is an $R$-homomorphism, then $\varphi$ is injective exactly when it is surjective, and exactly when it is an isomorphism.
4. (The two conditions)
   - (i) $M$ has finite length exactly when $M$ satisfies both the maximal and the minimal condition.
   - (ii) If $M$ satisfies the maximal condition, so do $N$ and $M/N$. If $M$ satisfies the minimal condition, so do $N$ and $M/N$.
   - (iii) If $M$ satisfies the maximal condition, every submodule of $M$ is finitely generated. If moreover $N \ne M$, there is a submodule $P$ of $M$ such that $N \subseteq P$ and $M/P$ is simple.
   - (iv) If $M$ satisfies the minimal condition and $M \ne \{0\}$, then $M$ has a simple submodule.
5. (Algebras over a field) Let $k$ be a field and $R$ a $k$-algebra. If $M$ is finite-dimensional over $k$, then $M$ has finite length and $\operatorname{len}_R M \le \dim_k M$. If $R = k$, then $M$ has finite length exactly when it is finite-dimensional, and then $\operatorname{len}_k M = \dim_k M$.
:::

## 직관

단순가군은 더 쪼갤 수 없는 가군이고, 조성열은 가군을 단순가군이 나올 때까지 한 층씩 쌓아 올린 것입니다. 쌓는 순서는 여러 가지일 수 있습니다. 조르당–횔더 정리는 순서를 어떻게 잡아도 층의 수가 같고, 어떤 단순가군이 몇 번 쓰였는지도 같다고 말합니다. 정수를 소인수로 나누는 순서가 달라도 나오는 소수와 그 횟수가 같은 것과 비슷합니다.

그래서 유한 길이인 가군에는 두 가지 수가 붙습니다. 하나는 층의 수 $\operatorname{len}_R M$이고, 다른 하나는 단순가군 $S$마다 정해지는 횟수 $[M : S]$입니다. 부분가군 $N$을 하나 잡아 $M$을 $N$과 $M/N$으로 나누면 두 수가 모두 더해집니다. 벡터공간의 차원이 하던 일을 길이가 대신하므로, "단사이면 전사"와 같은 논법이 그대로 됩니다.

조성 인자를 모두 알아도 $M$이 정해지는 것은 아닙니다. 층의 종류와 수는 알지만 층이 어떻게 붙어 있는지는 모르기 때문입니다. $[M : S]$라는 기호는 체의 확대의 차수나 부분군의 지수를 적는 대괄호와 모양이 같지만 다른 것입니다.

## 증명

:::idea
부분가군 $N$이 있으면 조성열의 각 층은 $N$ 쪽이나 $M/N$ 쪽 가운데 정확히 한쪽으로 간다. 이것이 (3)이고, 조르당–횔더 정리의 귀납에서 필요한 조성열도 이것으로 얻는다. 두 조성열의 끝 바로 앞 항 $K'$, $K''$이 다르면 $K' \cap K''$까지 내려가 견준다.
:::

:::hint
$N \cap M_i$를 $M_i/M_{i-1}$로 보내는 준동형의 상은 무엇인가? $M_i/M_{i-1}$이 단순가군이므로 두 가지뿐이다.
:::

:::hint
$K' \ne K''$이고 $M/K'$, $M/K''$이 단순가군이면 $K' + K'' = M$이다. 제2 동형 정리를 두 번 쓴다.
:::

:::hint
(4)의 (i)에서는 유한 길이인 부분가군 가운데 극대인 것이 $M$이 아니라고 가정하고, 한 층을 더 쌓는다.
:::

:::proof
**1의 증명.** (i) [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (5)에 의해 $P/N$의 부분가군은 $N \subseteq Q \subseteq P$인 부분가군 $Q$와 $Q/N$으로 하나씩 대응하고, $\{0\}$과 $P/N$은 $N$과 $P$에 대응한다. $P/N \ne \{0\}$인 것은 $N \ne P$라는 것이다.

(ii) $Q$를 $\varphi(Q)$로 보내는 함수는 $M$의 부분가군에서 $M'$의 부분가군으로의, 포함 관계를 보존하는 전단사이고 그 역함수는 $\varphi^{-1}$로 만든 것이다. 그래서 단순가군이라는 것과 두 조건이 옮겨진다. $\varphi$를 제한한 동형사상 $M_i \to \varphi(M_i)$는 $M_{i-1}$을 $\varphi(M_{i-1})$로 보내므로 왼쪽 가군의 준동형의 (3)의 (iii)에 의해 $M_i/M_{i-1} \cong \varphi(M_i)/\varphi(M_{i-1})$이다.

(iii) [[left-module|왼쪽 가군]]의 (8)의 (i)에 의해 $\theta$가 전사이면 $M$의 $R$-부분가군과 $R'$-부분가군은 같다. 부분가군과 몫가군의 덧셈군은 스칼라를 제한해도 그대로이므로, (i)에 의해 $M_i/M_{i-1}$이 단순가군이라는 것도 두 쪽에서 같다.

**나누기.** (2)와 (3)에 쓸 것을 먼저 보인다. $M_0, \dots, M_n$이 $M$의 조성열이라 하고 $N_i = N \cap M_i$, $Q_i = (N + M_i)/N \subseteq M/N$이라 하자. $1 \le i \le n$이라 하자. $N_i$의 원소 $x$를 $x + M_{i-1}$로 보내는 준동형 $N_i \to M_i/M_{i-1}$의 핵은 $N \cap M_{i-1} = N_{i-1}$이고 상은 $(N_i + M_{i-1})/M_{i-1}$이다. 또 $M_i$의 원소 $x$를 $(x + N) + Q_{i-1}$로 보내는 준동형 $M_i \to Q_i/Q_{i-1}$은 전사이고, 그 핵은 모듈러 법칙(왼쪽 가군의 (3)의 (iii))에 의해
$$
M_i \cap (M_{i-1} + N) = M_{i-1} + N_i
$$
이다. 제1 동형 정리에 의해
$$
\begin{aligned}
N_i/N_{i-1} &\cong (N_i + M_{i-1})/M_{i-1}, \\
Q_i/Q_{i-1} &\cong M_i/(M_{i-1} + N_i)
\end{aligned}
$$
이다. $M_i/M_{i-1}$이 단순가군이므로 (1)의 (i)에 의해 $M_{i-1} + N_i$는 $M_{i-1}$이거나 $M_i$이고, 둘 가운데 하나만 성립한다. 앞의 경우 $N_i = N_{i-1}$이고 $Q_i/Q_{i-1} \cong M_i/M_{i-1}$이다. 뒤의 경우 $N_i/N_{i-1} \cong M_i/M_{i-1}$이고 $Q_i = Q_{i-1}$이다.

그러므로 $N_i \ne N_{i-1}$인 $i$를 작은 것부터 $i_1, \dots, i_a$라 하면 $N_0, N_{i_1}, \dots, N_{i_a}$는 $N$의 길이 $a$인 조성열이고, 나머지 $n - a$개의 $i$로 만든 열은 $M/N$의 길이 $n - a$인 조성열이다. 처음 조성열의 조성 인자는 하나하나가 두 조성열 가운데 정확히 한쪽의 조성 인자와 동형이다.

**이어 붙이기.** 거꾸로 $N_0, \dots, N_a$가 $N$의 조성열이고 $L_0, \dots, L_b$가 $M/N$의 조성열이면, $N_0, \dots, N_a, \pi_N^{-1}(L_1), \dots, \pi_N^{-1}(L_b)$는 $M$의 길이 $a + b$인 조성열이다. $\pi_N^{-1}(L_0) = N$이고, 제3 동형 정리에 의해 $\pi_N^{-1}(L_j)/\pi_N^{-1}(L_{j-1}) \cong L_j/L_{j-1}$이기 때문이다.

**2의 증명.** 조성열 $\mathcal{A}$와 단순가군 $S$에 대하여 $S$와 동형인 $\mathcal{A}$의 조성 인자의 개수를 $c_S(\mathcal{A})$로 쓰자. $0$ 이상인 정수 $n$에 관한 귀납법으로 다음을 보인다: $M$이 길이 $n$인 조성열 $\mathcal{A}$를 가지면, $M$의 모든 조성열 $\mathcal{B}$의 길이는 $n$이고 모든 $S$에서 $c_S(\mathcal{A}) = c_S(\mathcal{B})$이다.

$n = 0$이면 $M = \{0\}$이다. $\{0\}$의 부분가군의 몫은 $\{0\}$뿐이고 단순가군이 아니므로 $\mathcal{B}$의 길이도 $0$이다.

$n \ge 1$이라 하고 $\mathcal{A}$를 $M_0, \dots, M_n$, $\mathcal{B}$를 $M'_0, \dots, M'_m$이라 하자. $M \ne \{0\}$이므로 $m \ge 1$이다. $K' = M_{n-1}$, $K'' = M'_{m-1}$이라 하자. 두 열에서 $M$을 뺀 열 $\mathcal{A}'$, $\mathcal{B}'$은 각각 $K'$, $K''$의 길이 $n - 1$, $m - 1$인 조성열이다.

$K' = K''$이면 귀납 가정에 의해 $m - 1 = n - 1$이고 $c_S(\mathcal{A}') = c_S(\mathcal{B}')$이다. 마지막 조성 인자는 둘 다 $M/K'$이므로 주장이 성립한다.

$K' \ne K''$이라 하자. $K' + K'' = K'$이면 $K'' \subseteq K' \ne M$이므로 $M/K''$이 단순가군이라는 것과 (1)의 (i)에서 $K' = K''$이 되어 모순이다. $K' \subseteq K' + K''$이고 $M/K'$이 단순가군이므로 $K' + K'' = M$이다. $K = K' \cap K''$이라 하면 제2 동형 정리에 의해
$$
\begin{aligned}
M/K' &\cong K''/K, \\
M/K'' &\cong K'/K
\end{aligned}
$$
이고 둘 다 단순가군이다. $K$는 $K'$의 부분가군이므로 나누기에 의해 조성열 $\mathcal{C}$를 갖는다. 그 길이를 $l$이라 하자. $\mathcal{C}$ 뒤에 $K'$을 놓은 열은 $K'$의 조성열이다. 귀납 가정을 $K'$과 $\mathcal{A}'$에 쓰면 $l + 1 = n - 1$이고, $\mathcal{C}$ 뒤에 $K''$을 놓은 열은 $K''$의 길이 $n - 1$인 조성열이므로 귀납 가정을 $K''$에 쓰면 $m - 1 = n - 1$이다. 조성 인자를 세면, 가군 $X$, $Y$가 동형일 때 $\delta(X, Y) = 1$, 아니면 $0$으로 적어
$$
\begin{aligned}
c_S(\mathcal{A}) &= c_S(\mathcal{A}') + \delta(M/K', S) \\
&= c_S(\mathcal{C}) + \delta(K'/K, S) \\
&\quad + \delta(M/K', S)
\end{aligned}
$$
이고, $c_S(\mathcal{B}) = c_S(\mathcal{C}) + \delta(K''/K, S) + \delta(M/K'', S)$이다. 위의 두 동형에 의해 둘은 같다.

(i) 길이 $0$인 조성열이 있는 것은 $M_0 = M$이라는 것이다. $\{0\}, M$이 조성열인 것은 $M/\{0\} \cong M$이 단순가군이라는 것이다. (ii)는 (1)의 (ii)이다.

**3의 증명.** (i) 나누기와 이어 붙이기이고, 두 등식은 조성열의 길이와 조성 인자를 센 것이다.

(ii) $M/N \ne \{0\}$이므로 $\operatorname{len}_R(M/N) \ge 1$이다. 열에 대해서는 $\operatorname{len}_R N_0 \ge 0$이고 길이가 한 항마다 $1$ 이상 커지므로 $\operatorname{len}_R M \ge \operatorname{len}_R N_m \ge m$이다. $N_i$는 (i)에 의해 유한 길이이다.

(iii) $n$에 관한 귀납법을 쓴다. $n = 0$이면 $M = \{0\}$이다. $n \ge 1$이고 $W = N_1 + \cdots + N_{n-1}$이라 하면 왼쪽 가군의 유한 직합의 (2)의 (iii)과 (ii)에 의해 $W$는 $N_1, \dots, N_{n-1}$의 내부 직합이고 $M/W \cong N_n$이다. (i)을 쓴다.

(iv) $\operatorname{Ran} \varphi \cong M/\operatorname{Ker} \varphi$이므로 $\operatorname{len}_R \operatorname{Ran} \varphi = \operatorname{len}_R M - \operatorname{len}_R \operatorname{Ker} \varphi$이다. $\varphi$가 단사인 것은 $\operatorname{len}_R \operatorname{Ker} \varphi = 0$, 곧 $\operatorname{len}_R \operatorname{Ran} \varphi = \operatorname{len}_R M'$이라는 것이고, (ii)에 의해 이것은 $\operatorname{Ran} \varphi = M'$이라는 것이다.

**4의 증명.** (i) $M$이 유한 길이이고 $\mathcal{S}$가 부분가군으로 이루어진 공집합이 아닌 집합이라 하자. $\mathcal{S}$의 원소의 길이는 $0$ 이상 $\operatorname{len}_R M$ 이하인 정수이므로 [[well-ordering-principle|정렬 원리]]에 의해 길이가 가장 큰 $N \in \mathcal{S}$와 가장 작은 $N' \in \mathcal{S}$가 있다. $N \subseteq L \in \mathcal{S}$이면 $\operatorname{len}_R L \le \operatorname{len}_R N$이므로 (3)의 (ii)에 의해 $L = N$이다. 곧 $N$은 극대 원소이고, 같은 논법으로 $N'$은 극소 원소이다.

거꾸로 $M$이 두 조건을 가진다고 하자. 유한 길이인 부분가군 전체의 집합은 $\{0\}$을 원소로 가지므로 극대 원소 $N$을 갖는다. $N \ne M$이라 하면 $N \subseteq P$, $N \ne P$인 부분가군 $P$ 전체의 집합은 $M$을 원소로 가지므로 극소 원소 $P$를 갖는다. $N \subseteq Q \subseteq P$이고 $Q \ne N$이면 $Q$도 이 집합에 속하므로 $Q = P$이다. (1)의 (i)에 의해 $P/N$은 단순가군이고, (3)의 (i)에 의해 $P$는 유한 길이이다. 이것은 $N$이 극대 원소라는 것에 어긋난다.

(ii) $N$의 부분가군은 $M$의 부분가군이다. $M/N$의 부분가군은 왼쪽 가군의 준동형의 (5)의 대응으로 포함 관계를 보존하며 $N$을 포함하는 $M$의 부분가군에 대응한다.

(iii) $N$의 유한생성인 부분가군 전체의 집합은 $\{0\}$을 원소로 가지므로 극대 원소 $Q$를 갖는다. $x \in N$이면 $Q + Rx$는 $N$의 유한생성인 부분가군이고 $Q$를 포함하므로 $Q + Rx = Q$, 곧 $x \in Q$이다. 그러므로 $N = Q$이다. $N \ne M$이면 $N \subseteq L$, $L \ne M$인 부분가군 $L$ 전체의 집합은 $N$을 원소로 가지므로 극대 원소 $P$를 갖는다. $P \subseteq Q \subseteq M$이고 $Q \ne M$이면 $Q$도 이 집합에 속하므로 $Q = P$이다. (1)의 (i)에 의해 $M/P$는 단순가군이다.

(iv) $\{0\}$이 아닌 부분가군 전체의 집합은 $M$을 원소로 가지므로 극소 원소 $S$를 갖는다. $S$의 $\{0\}$이 아닌 부분가군은 이 집합에 속하므로 $S$와 같다.

**5의 증명.** 왼쪽 가군의 (10)의 (i)에 의해 $M$의 부분가군은 $k$ 위의 부분공간이다. [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 부분공간 $U \subseteq W$의 차원은 $0$ 이상 $\dim_k M$ 이하이고, $\dim_k U = \dim_k W$이면 $U = W$이다. 그래서 (4)의 (i)의 증명에서 길이 자리에 차원을 넣으면 $M$은 두 조건을 갖고, (4)의 (i)에 의해 유한 길이이다. 조성열에서는 차원이 한 항마다 $1$ 이상 커지므로 $\operatorname{len}_R M \le \dim_k M$이다. $R = k$이면 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 $k$-가군은 $k$ 위의 벡터공간이고, 주장은 [[composition-series-of-a-module|단순 가군과 가군의 조성열]]의 (4)이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_{12}$의 두 조성열]
$\mathbb{Z}$-가군 $\mathbb{Z}_{12}$에서 $[a]$가 생성하는 부분가군을 $\langle a \rangle$로 쓰겠습니다.
$$
\begin{aligned}
&\{0\},\ \langle 6 \rangle,\ \langle 2 \rangle,\ \mathbb{Z}_{12}, \\
&\{0\},\ \langle 4 \rangle,\ \langle 2 \rangle,\ \mathbb{Z}_{12}
\end{aligned}
$$
는 둘 다 조성열입니다. 조성 인자의 원소의 개수는 위에서 차례로 $2, 3, 2$이고 아래에서 $3, 2, 2$입니다. 원소가 $p$개인 $\mathbb{Z}$-가군은 $p$가 소수이면 $\mathbb{Z}_p$와 동형이므로, 순서는 달라도 $\mathbb{Z}_2$가 두 번, $\mathbb{Z}_3$이 한 번 나옵니다. 곧 $\operatorname{len}_{\mathbb{Z}} \mathbb{Z}_{12} = 3$이고 $[\mathbb{Z}_{12} : \mathbb{Z}_2] = 2$, $[\mathbb{Z}_{12} : \mathbb{Z}_3] = 1$입니다.
:::

:::example[위삼각행렬의 환이 $k^2$에 작용할 때]
$k$가 체이고
$$
T = \Bigl\{ \begin{pmatrix} a & b \\ 0 & d \end{pmatrix} : a, b, d \in k \Bigr\}
$$
라 하겠습니다. $T$는 $M_{2 \times 2}(k)$의 부분대수이고 $k^2$은 행렬과 열의 곱으로 왼쪽 $T$-가군입니다. 첫째 표준기저벡터를 $e_1$이라 하면 $ke_1$은 부분가군입니다. $x \in k^2$의 둘째 성분 $x_2$가 $0$이 아니면 $E_{1,2}x = x_2e_1$이고 $E_{2,2}x = x_2e_2$이므로 $x$를 원소로 갖는 부분가군은 $k^2$뿐입니다. 따라서 조성열은 $\{0\}, ke_1, k^2$ 하나이고 길이는 $2$입니다. 두 조성 인자는 모두 $1$차원이지만 동형이 아닙니다. $E_{1,1}$이 $ke_1$에서는 항등함수로, $k^2/ke_1$에서는 영 준동형으로 작용하기 때문입니다.
:::

:::counterexample[조성 인자가 모두 같아도 동형이 아닐 수 있다]
$\mathbb{Z}$-가군 $\mathbb{Z}_4$와 $\mathbb{Z}_2 \oplus \mathbb{Z}_2$는 모두 길이가 $2$이고 $\mathbb{Z}_2$의 중복도가 $2$이며 다른 단순가군의 중복도는 $0$입니다. 그러나 $\mathbb{Z}_4$에는 $2$를 곱해 $0$이 되지 않는 원소 $[1]$이 있고 $\mathbb{Z}_2 \oplus \mathbb{Z}_2$에는 없으므로 두 가군은 동형이 아닙니다.
:::

:::counterexample[극대 조건만으로는 유한 길이가 아닐 수 있다]
$\mathbb{Z}$-가군 $\mathbb{Z}$는 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (3)의 (ii)에 의해 극대 조건을 갖습니다. 그러나 단순가군인 부분가군이 없습니다. $n \ge 1$이면 $2n\mathbb{Z}$가 $n\mathbb{Z}$보다 작고 $\{0\}$이 아닌 부분가군이기 때문입니다. (4)의 (iv)에 의해 $\mathbb{Z}$는 극소 조건을 갖지 않고, (4)의 (i)에 의해 유한 길이가 아닙니다.
:::

## 확인 질문

:::check[$M$이 단순가군 $S$와 $T$의 직합이면 $\operatorname{len}_R M$과 $[M : S]$는 얼마인가?]
(3)의 (iii)에 의해 길이는 $1 + 1 = 2$입니다. $S \cong T$이면 $[M : S] = 2$이고, 동형이 아니면 $[M : S] = [M : T] = 1$입니다.
:::

:::check[유한 길이인 가군에서 자기 자신으로 가는 전사 준동형이 단사인 것은 왜인가?]
(3)의 (iv)에서 $M' = M$으로 둔 것입니다. 상의 길이가 $\operatorname{len}_R M$이므로 핵의 길이는 $0$이고, 길이가 $0$인 가군은 $\{0\}$뿐입니다. 유한 길이가 아니면 성립하지 않을 수 있습니다. 실수의 열 전체의 벡터공간에서 첫 항을 지우고 앞으로 당기는 선형사상은 전사이지만 단사가 아닙니다.
:::
